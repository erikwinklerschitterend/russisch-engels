"""Verhaaltjes: maakt per verhaal één mp3 (edge-tts) plus de precieze tijd van elk woord (voor de karaoke).

Werkwijze:
1. edge-tts levert de audio én een 'WordBoundary' per woord (begin + duur, in 100 ns).
2. De audio wordt genormaliseerd (ffmpeg loudnorm) en opnieuw als mp3 opgeslagen.
3. We meten in het eindbestand waar de spraak écht begint en eindigt (energie), en schuiven
   de woordtijden zo dat ze exact op het eindbestand passen (mp3-encodervertraging e.d.).
4. Elk woord op het scherm (zin.split(" ")) krijgt een [begin, eind] in seconden.
Resultaat: www/audio/st_<hash>.mp3 en www/audio/stories.js (window.STORY_AUDIO).
"""
import asyncio, hashlib, json, os, re, subprocess, sys
import numpy as np
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.join(ROOT, "www"); OUT = os.path.join(W, "audio"); os.makedirs(OUT, exist_ok=True)
CFG = json.load(open(os.path.join(ROOT, "tools", "stories.config.json"), encoding="utf-8"))
VOICES, RATE = CFG["voices"], CFG["rate"]

stories = json.loads(subprocess.check_output(["node", "-e", "global.window={};require(%r);console.log(JSON.stringify(window.STORIES))" % os.path.join(W, "stories.js")]))

def norm(s):
    s = s.lower().replace("œ", "oe").replace("’", "'")
    return re.sub(r"[^\w]", "", s)

def decode(path, sr=16000):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32), sr

def speech_span(path):
    """Begin en eind van de spraak in het bestand (zoals een decoder het afspeelt), via 10 ms-energievensters."""
    x, sr = decode(path)
    hop = sr // 100
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms / (rms.max() + 1e-12))
    on = np.where(db > -32)[0]
    return on[0] / 100.0, (on[-1] + 1) / 100.0, len(x) / sr

def align(tokens, bounds):
    """Koppel de woordgrenzen van de stem aan de woorden op het scherm."""
    nt = [norm(t) for t in tokens]
    times = [None] * len(tokens)
    j, acc, start = 0, "", None
    for b_start, b_end, b_text in bounds:
        b = norm(b_text)
        if not b: continue
        while j < len(tokens) and not nt[j]: j += 1          # leestekens zonder woord overslaan
        if j >= len(tokens): break
        if not acc and not nt[j].startswith(b):
            # stem sloeg iets over of deelde anders op: zoek het woord iets verderop
            for k in range(j + 1, min(j + 4, len(tokens))):
                if nt[k].startswith(b): j = k; break
        if not acc: start = b_start
        acc += b
        if len(acc) >= len(nt[j]) or not nt[j].startswith(acc):
            times[j] = [start, b_end]; j += 1; acc = ""
    # woorden zonder tijd (alleen leestekens, of overgeslagen) krijgen een tijd tussen hun buren in
    for i in range(len(times)):
        if times[i] is None:
            prev = next((times[k][1] for k in range(i - 1, -1, -1) if times[k]), 0.0)
            nxt = next((times[k][0] for k in range(i + 1, len(times)) if times[k]), prev)
            times[i] = [prev, max(prev, nxt)]
    return times

def make_comm(text, voice):
    try:
        return edge_tts.Communicate(text, voice, rate=RATE, boundary="WordBoundary")
    except TypeError:  # oudere edge-tts: woordgrenzen zijn standaard
        return edge_tts.Communicate(text, voice, rate=RATE)

async def one(sid, st, sem):
    sents = [z[0] for z in st["z"]]
    text = " ".join(sents)
    voice = VOICES[st["s"]]
    h = hashlib.sha1(("v3|" + voice + "|" + RATE + "|" + text).encode()).hexdigest()[:12]
    mp3, meta = os.path.join(OUT, f"st_{h}.mp3"), os.path.join(OUT, f"st_{h}.json")
    if os.path.exists(mp3) and os.path.exists(meta):
        return sid, json.load(open(meta, encoding="utf-8"))
    async with sem:
        for attempt in range(8):
            try:
                audio, bounds = bytearray(), []
                async for ch in make_comm(text, voice).stream():
                    if ch["type"] == "audio": audio += ch["data"]
                    elif ch["type"] == "WordBoundary":
                        bounds.append((ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7, ch["text"]))
                if len(audio) > 2000 and bounds: break
            except Exception as e:
                print("opnieuw", sid, e, file=sys.stderr)
            await asyncio.sleep(3 + attempt * 6)
        else:
            print("WAARSCHUWING: nog geen audio voor", sid, "(volgende keer opnieuw)", file=sys.stderr)
            return sid, None
    raw = mp3 + ".raw.mp3"
    open(raw, "wb").write(audio)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                    "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "64k", mp3], check=True)
    # Tijdas van het eindbestand bepalen: waar begint/eindigt de spraak écht?
    r_on, r_off, _ = speech_span(raw)
    f_on, f_off, dur = speech_span(mp3)
    os.remove(raw)
    shift = f_on - r_on                      # verschuiving door hercodering (encodervertraging)
    # Woordgrenzen zijn relatief aan de ruwe stroom; de ruwe stroom decodeert met zijn eigen vertraging.
    # Daarom ijken we op de eerste en laatste woordgrens tegenover de gemeten spraak in het ruwe bestand.
    b0, b1 = bounds[0][0], bounds[-1][1]
    base = r_on - b0                         # vertraging van de ruwe stroom t.o.v. de woordgrenzen
    off = base + shift
    tokens, owner = [], []
    for si, s in enumerate(sents):
        for t in s.split(" "):
            tokens.append(t); owner.append(si)
    tt = align(tokens, bounds)
    w = [[round(a + off, 3), round(b + off, 3)] for a, b in tt]
    info = {"f": f"st_{h}.mp3", "d": round(dur, 3), "w": w,
            "check": {"spraak_begin": round(f_on, 3), "spraak_eind": round(f_off, 3),
                      "eerste_woord": w[0][0], "laatste_woord": w[-1][1], "ruw_eind_vs_grens": round(r_off - (b1 + base), 3)}}
    json.dump(info, open(meta, "w", encoding="utf-8"), ensure_ascii=False)
    return sid, info

def snap_to_sound(sid, info):
    """Fijnafstelling op het geluid zelf: begint een woord direct na een stilte (pauze tussen zinnen of na
    een komma), dan laten we het oplichten op het moment dat het geluid écht weer begint (gemeten per 5 ms)."""
    x, sr = decode(os.path.join(OUT, info["f"]))
    hop = sr // 200; n = len(x) // hop
    db = 20 * np.log10(np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12) / (np.abs(x).max() + 1e-12))
    sil = db < -38; ends, i = [], 0
    while i < n:
        if sil[i]:
            j = i
            while j < n and sil[j]: j += 1
            if (j - i) * 0.005 >= 0.12 and j < n: ends.append(j * 0.005)
            i = j
        else: i += 1
    w = [list(t) for t in info["w"]]
    for k in range(len(w)):
        near = [e for e in ends if abs(e - w[k][0]) <= 0.4]
        if not near: continue
        e = min(near, key=lambda e: abs(e - w[k][0]))
        if k and e - 0.03 < w[k - 1][0] + 0.05: continue          # niet vóór het vorige woord springen
        w[k][0] = round(max(0.0, e - 0.03), 3)                    # 30 ms voorsprong: oplichten mét de klank
        if k: w[k - 1][1] = min(w[k - 1][1], w[k][0])
        if w[k][1] < w[k][0]: w[k][1] = w[k][0] + 0.05
    return w

async def main():
    sem = asyncio.Semaphore(2)
    res = await asyncio.gather(*(one(k, v, sem) for k, v in stories.items()))
    out = {k: {"f": v["f"], "d": v["d"], "w": snap_to_sound(k, v)} for k, v in res if v}
    keep = {v["f"] for v in out.values()} | {v["f"].replace(".mp3", ".json") for v in out.values()}
    for f in os.listdir(OUT):
        if f.startswith("st_") and f not in keep: os.remove(os.path.join(OUT, f))
    with open(os.path.join(OUT, "stories.js"), "w", encoding="utf-8") as fh:
        fh.write("window.STORY_AUDIO = " + json.dumps(out, ensure_ascii=False) + ";\n")
    print(len(out), "van", len(stories), "verhaaltjes met woordtijden")

asyncio.run(main())
