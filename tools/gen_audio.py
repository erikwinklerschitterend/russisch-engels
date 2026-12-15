"""Maakt voor elk Engels woord/zin een mp3 met een Britse neural stem (via edge-tts).
Lesitems: Sonia (vrouw, Londen). Dialogen: Erik = Ryan, de cursist (Y) = Libby, andere vrouw = Maisie/Sonia, andere man = Thomas."""
import asyncio, hashlib, json, os, re, subprocess, sys
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.join(ROOT, "www"); OUT = os.path.join(W, "audio"); os.makedirs(OUT, exist_ok=True)
VOICE = {"E": ("en-GB-RyanNeural", "+0Hz"), "Y": ("en-GB-LibbyNeural", "+0Hz"), "F": ("en-GB-SoniaNeural", "+0Hz"), "M": ("en-GB-ThomasNeural", "+0Hz"), "I": ("en-GB-SoniaNeural", "+0Hz")}
RATE_ITEM, RATE_DIALOG = "-15%", "-10%"
def node(js):
    return json.loads(subprocess.check_output(["node", "-e", "global.window={};require(%r);console.log(JSON.stringify(%s))" % (os.path.join(W, "content.js"), js)]))
items = node("window.COURSE.units.flatMap(u=>u.items)")
lines = node("Object.values(window.DIALOGS).flatMap(d=>d.lines)")
jobs = {}
RATE_SLOW = "-45%"   # 🐢-knop: echt langzaam ingesproken, niet alleen vertraagd afgespeeld
for i in items:
    t = i.get("say") or i["en"]; jobs[t] = ("I", t, RATE_ITEM); jobs["~" + t] = ("I", t, RATE_SLOW)
for l in lines:
    t = l.get("say") or l["en"]; jobs[l["s"] + "|" + t] = (l["s"], t, RATE_DIALOG)
fname = lambda key: hashlib.sha1((("slow2|" if key.startswith("~") else "") + key).encode()).hexdigest()[:12] + ".mp3"
async def one(key, spk, text, rate, sem):
    path = os.path.join(OUT, fname(key))
    if os.path.exists(path) and os.path.getsize(path) > 1000: return
    tmp = path + ".raw.mp3"; voice, pitch = VOICE[spk]
    async with sem:
        for attempt in range(9):
            try:
                await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(tmp)
                if os.path.getsize(tmp) > 1000: break
            except Exception as e:
                print("retry", key, e, file=sys.stderr); await asyncio.sleep(3 + attempt * 6)
        else:
            raise SystemExit("Kon geen audio maken voor: " + key)
    # langzame versie: daarna nog eens 25% rekken (toonhoogte blijft gelijk), zodat ook korte woorden echt langzaam klinken
    af = ("atempo=0.75," if key.startswith("~") else "") + "adelay=100|100,apad=pad_dur=0.15,loudnorm=I=-16:TP=-1.5:LRA=11"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", af,
                    "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", path], check=True)
    os.remove(tmp)
async def main():
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*(one(k, *v, sem) for k, v in jobs.items()))
    amap = {k: fname(k) for k in sorted(jobs)}
    keep = set(amap.values())
    for f in os.listdir(OUT):
        if f.endswith(".mp3") and not f.startswith("st_") and f not in keep: os.remove(os.path.join(OUT, f))
    with open(os.path.join(OUT, "index.js"), "w", encoding="utf-8") as fh:
        fh.write("window.AUDIO_MAP = " + json.dumps(amap, ensure_ascii=False, indent=0) + ";\n")
    print(len(amap), "audiobestanden")
asyncio.run(main())
