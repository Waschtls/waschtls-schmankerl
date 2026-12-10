import { MetadataRoute } from 'next';
import fs from 'node:fs';
import path from 'node:path';

// ── Sitemap ───────────────────────────────────────────────────────────────────
// Wird beim Build automatisch aus allen Seiten unter app/ erzeugt.
// Neue Seite oder neues Rezept anlegen reicht – hier muss nichts eingetragen werden.

const BASE = 'https://www.waschtls-schmankerl.de';

// Seiten, die nicht in die Sitemap sollen
const AUSGESCHLOSSEN = new Set(['impressum', 'datenschutz']);

type Eintrag = MetadataRoute.Sitemap[number];

function findeSeiten(dir: string, prefix = ''): string[] {
  const routen: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const name = e.name;
    // Interne Ordner, dynamische Segmente, private Ordner und Route-Groups überspringen
    if (['components', 'data', 'api'].includes(name)) continue;
    if (/^[_\[(@.#]/.test(name)) continue;
    const route = `${prefix}/${name}`;
    if (AUSGESCHLOSSEN.has(route.slice(1))) continue;
    const voll = path.join(dir, name);
    if (fs.existsSync(path.join(voll, 'page.tsx'))) routen.push(route);
    routen.push(...findeSeiten(voll, route));
  }
  return routen;
}

function einstufen(route: string): Pick<Eintrag, 'changeFrequency' | 'priority'> {
  if (route === '/rezepte') return { changeFrequency: 'weekly', priority: 0.9 };
  if (route === '/wissen') return { changeFrequency: 'monthly', priority: 0.8 };
  if (route === '/rezepte/alle') return { changeFrequency: 'weekly', priority: 0.8 };
  if (route.startsWith('/rezepte/')) return { changeFrequency: 'monthly', priority: 0.8 };
  if (route.startsWith('/wissen/')) return { changeFrequency: 'monthly', priority: 0.7 };
  if (route === '/aktuelles') return { changeFrequency: 'weekly', priority: 0.6 };
  if (route === '/kontakt') return { changeFrequency: 'yearly', priority: 0.4 };
  return { changeFrequency: 'monthly', priority: 0.6 };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routen = findeSeiten(path.join(process.cwd(), 'app')).sort();

  return [
    { url: BASE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    ...routen.map((route) => ({
      url: `${BASE}${route}`,
      lastModified: now,
      ...einstufen(route),
    })),
  ];
}
