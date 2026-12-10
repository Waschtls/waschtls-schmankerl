#!/usr/bin/env python3
"""Erzeugt die gezeichneten Rezeptbilder aus der Familienrezepte-App für die Website.

Die Zeichnungen entstehen in der App (art.js, Funktion WART.recipeScene) aus der
Rezept-ID "ws-<slug>". Dieses Skript rendert sie für jedes Rezept aus
app/data/rezepte.ts als WebP nach public/zeichnungen/<slug>.webp – so sieht ein Rezept
auf der Website genauso aus wie in der App.

Aufruf (aus dem Website-Ordner):
    python3 scripts/zeichnungen.py ../familienrezepte/art.js          # nur fehlende
    python3 scripts/zeichnungen.py ../familienrezepte/art.js --alle   # alle neu

Braucht: node, rsvg-convert (librsvg), Pillow.
Neues Rezept? In der App (art.js, Tabelle SC) eine Szene "ws-<slug>" anlegen,
dann dieses Skript laufen lassen. Ohne eigene Szene wählt die App eine nach Titel.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'zeichnungen'
BREITE, HOEHE = 800, 600

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    art = Path(sys.argv[1]).resolve()
    alle = '--alle' in sys.argv
    daten = (ROOT / 'app' / 'data' / 'rezepte.ts').read_text()
    rezepte = re.findall(r"slug: '([^']+)',\s*\n\s*title: '([^']*)'", daten)
    OUT.mkdir(parents=True, exist_ok=True)
    offen = [(s, t) for s, t in rezepte if alle or not (OUT / f'{s}.webp').exists()]
    if not offen:
        print('Alle Zeichnungen vorhanden.'); return
    js = ('require(%s);const r=%s;const o={};for(const [s,t] of r)o[s]=WART.recipeScene({id:"ws-"+s,t});'
          'process.stdout.write(JSON.stringify(o))') % (json.dumps(str(art)), json.dumps(offen))
    svgs = json.loads(subprocess.run(['node', '-e', js], check=True, capture_output=True, text=True).stdout)
    with tempfile.TemporaryDirectory() as tmp:
        for slug, svg in svgs.items():
            s, p = Path(tmp) / f'{slug}.svg', Path(tmp) / f'{slug}.png'
            s.write_text(svg)
            subprocess.run(['rsvg-convert', '-w', str(BREITE), '-h', str(HOEHE), str(s), '-o', str(p)], check=True)
            Image.open(p).convert('RGB').save(OUT / f'{slug}.webp', 'WEBP', quality=86, method=6)
            print('✓', slug)

if __name__ == '__main__':
    main()
