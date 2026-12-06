"""Télécharge les photos choisies (Wikimedia Commons) et écrit credits.json.
Usage : python3 -I download-photos.py <dossier_recherche> <dossier_sortie>"""
import json, os, sys, time, urllib.error, urllib.request

UA = "SiteBuilder/1.0 (https://github.com/; generic research client) curl/8"
SRC, OUT = sys.argv[1], sys.argv[2]
# nom final : (recherche, index, largeur)
PICKS = {
    "hero": ("handmade-soap", 0, 1920), "savon-argan": ("handmade-soap", 11, 1280),
    "savon-nigelle": ("handmade-soap", 5, 1280), "savon-oranger": ("handmade-soap", 10, 1280),
    "bougie-ambre": ("soy-candle", 4, 1280), "bougie-menthe": ("scented-candle", 6, 1280),
    "bougie-oranger": ("scented-candle", 5, 1280), "argan": ("argan-oil", 1, 1280),
    "atelier": ("argan-oil", 7, 1280), "fleurs": ("dried-flowers", 5, 1280), "riad": ("moroccan-riad", 2, 1280),
}

def fetch(url):
    for attempt in range(8):
        time.sleep(2)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            wait = int(e.headers.get("Retry-After") or 0) or 20 * (attempt + 1)
            print("  attente", wait, "s", flush=True); time.sleep(min(wait, 90))
        except Exception as e:
            print("  erreur", e, flush=True); time.sleep(5)
    return None

os.makedirs(OUT, exist_ok=True)
credits = {}
for name, (q, i, width) in PICKS.items():
    c = json.load(open(os.path.join(SRC, q, "candidates.json")))[i]
    dest = os.path.join(OUT, name + ".jpg")
    if not os.path.exists(dest):
        url = c["thumb"].replace("/1280px-", f"/{width}px-")
        data = fetch(url) or (fetch(c["thumb"]) if width != 1280 else None)
        if not data:
            print("ÉCHEC", name, flush=True); continue
        open(dest, "wb").write(data)
    credits[name] = {"title": c["title"].replace("File:", ""), "author": c["author"], "license": c["license"], "page": c["page"]}
    print("ok", name, os.path.getsize(dest) // 1024, "Ko", flush=True)
json.dump(credits, open(os.path.join(OUT, "credits.json"), "w"), indent=1, ensure_ascii=False)
print("FIN", flush=True)
