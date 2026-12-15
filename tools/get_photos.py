"""Haalt foto's van Wikimedia Commons (vrije licenties) en maakt ze klein (webp, ~480 px breed).
Invoer: tools/fotos.json  { "sleutel": "en:Wikipedia-artikel" | "File:Bestand.jpg" }
Uitvoer: www/audio/foto/<sleutel>.webp en www/audio/foto/fotos.js (window.FOTOS met maker + licentie).
Draait in GitHub Actions (daar is internet); bestaande foto's worden niet opnieuw gedownload."""
import io, json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "www", "audio", "foto"); os.makedirs(OUT, exist_ok=True)
CFG = json.load(open(os.path.join(ROOT, "tools", "fotos.json"), encoding="utf-8"))
UA = {"User-Agent": "TaalleerApp/1.0 (educatieve app; foto's met bronvermelding)"}

def get(url):
    for i in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                time.sleep(1.2)  # rustig aan: Wikimedia beperkt het aantal verzoeken
                return r.read()
        except Exception as e:
            print("  opnieuw", url[:90], e); time.sleep(5 * (2 ** i))
    raise RuntimeError("mislukt: " + url)

def api(host, **q):
    q.update(format="json", formatversion="2")
    return json.loads(get(f"https://{host}/w/api.php?" + urllib.parse.urlencode(q)))

def lead_image(spec):
    if spec.startswith("File:"): return spec[5:]
    lang, title = spec.split(":", 1)
    d = api(f"{lang}.wikipedia.org", action="query", prop="pageimages", piprop="name", titles=title, redirects=1)
    p = d["query"]["pages"][0]
    return p.get("pageimage")

def clean(html):
    t = re.sub(r"<[^>]+>", "", html or ""); t = re.sub(r"\s+", " ", t).strip()
    return t[:60]

info_path = os.path.join(OUT, "fotos.json")
info = json.load(open(info_path, encoding="utf-8")) if os.path.exists(info_path) else {}
for key, spec in CFG.items():
    path = os.path.join(OUT, key + ".webp")
    if key in info and os.path.exists(path) and info[key].get("spec") == spec:
        continue
    if key in info and info[key].get("spec") != spec:  # andere foto gekozen: oude weg, ook als de nieuwe mislukt
        info.pop(key, None)
        if os.path.exists(path): os.remove(path)
    try:
        name = lead_image(spec)
        if not name: print("geen foto voor", key, spec); continue
        d = api("commons.wikimedia.org", action="query", titles="File:" + name, prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=640)
        pg = d["query"]["pages"][0]
        if pg.get("missing") or "imageinfo" not in pg:
            print("niet op Commons (overgeslagen):", key, name); continue
        ii = pg["imageinfo"][0]; md = ii.get("extmetadata", {})
        lic = clean(md.get("LicenseShortName", {}).get("value", ""))
        if not lic or re.search(r"fair use|non-free", lic, re.I):
            print("geen vrije licentie (overgeslagen):", key, lic); continue
        im = Image.open(io.BytesIO(get(ii["thumburl"]))).convert("RGB")
        im.thumbnail((480, 360))
        im.save(path, "WEBP", quality=62, method=6)
        info[key] = {"f": "foto/" + key + ".webp", "by": clean(md.get("Artist", {}).get("value", "")) or "Wikimedia Commons", "lic": lic,
                     "src": ii.get("descriptionurl", ""), "spec": spec}
        print("ok", key, name, os.path.getsize(path) // 1024, "kB", lic)
        time.sleep(0.5)
    except Exception as e:
        print("FOUT", key, e)
for k in list(info):
    if k not in CFG: info.pop(k, None)
json.dump(info, open(info_path, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
with open(os.path.join(OUT, "fotos.js"), "w", encoding="utf-8") as fh:
    fh.write("window.FOTOS = " + json.dumps({k: {x: v[x] for x in ("f", "by", "lic", "src")} for k, v in info.items()}, ensure_ascii=False) + ";\n")
print(len(info), "foto's")
