// ── Saison: Weihnachten ───────────────────────────────────────────────────────
// Steuert den Weihnachts-Auftritt der Startseite (Schnee im Kopfbereich + Weihnachts-Block).
// Nach dem Enddatum verschwindet alles von selbst – auch ohne neuen Build.
// Nächstes Jahr: Datum anpassen, Rezepte/Tipps prüfen.

export const WEIHNACHTEN = {
  von: '2026-11-24',
  bis: '2027-01-06',
  rezepte: [
    { slug: 'lebkuchen-glutenfrei', hinweis: 'Ganz ohne Mehl' },
    { slug: 'lebkuchen-plaetzchen', hinweis: 'Zum Ausstechen mit Kindern' },
    { slug: 'semmelknoedel', hinweis: 'Zum Festtagsbraten' },
    { slug: 'schokoladenkuchen-mandelmehl', hinweis: 'Für die Kaffeetafel' },
  ],
  tipps: [
    {
      titel: 'Oblaten unter Lebkuchen',
      text: 'Fast immer aus Weizen – auch wenn der Teig selbst ohne Mehl auskommt. Glutenfreie gibt es von Hammermühle.',
      href: '/rezepte/lebkuchen-glutenfrei',
    },
    {
      titel: 'Die Soße zum Braten',
      text: 'Wird oft mit Mehl gebunden. Mit Maisstärke klappt es genauso – am besten vorher in der Familie ansprechen.',
      href: '/wissen/gluten-versteckte-quellen',
    },
    {
      titel: 'Plätzchenbacken bei Oma',
      text: 'Mehlstaub hängt lange in der Luft und landet auf allem. Erst glutenfrei backen, dann mit Weizenmehl.',
      href: '/wissen/kreuzkontamination',
    },
  ],
};

export function istWeihnachtszeit(jetzt: Date = new Date()): boolean {
  const tag = jetzt.toISOString().slice(0, 10);
  return tag >= WEIHNACHTEN.von && tag <= WEIHNACHTEN.bis;
}
