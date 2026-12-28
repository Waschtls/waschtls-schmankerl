// ── Neuigkeiten ───────────────────────────────────────────────────────────────
// Wird auf der Startseite als "Neu auf der Seite" angezeigt (letzte 5 Einträge).
//
// Neues Rezept / Artikel / Seite veröffentlicht?
// → Hier oben einen neuen Eintrag einfügen, älteren unten rausnehmen.
// Datum: 'Monat Jahr' z.B. 'September 2026'

export type Neuigkeit = {
  datum: string;
  typ: 'Rezept' | 'Wissen' | 'Seite';
  titel: string;
  desc: string;
  href: string;
};

export const NEUIGKEITEN: Neuigkeit[] = [
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Süßkartoffel-Kichererbsen-Blech',
    desc: 'Ofengemüse mit knusprigen Kichererbsen und Joghurtdip – alles auf einem Blech.',
    href: '/rezepte/suesskartoffel-kichererbsen-blech',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Linsenbolognese',
    desc: 'Sämige Sauce aus roten Linsen zu glutenfreien Spaghetti – günstig und sättigend.',
    href: '/rezepte/linsenbolognese',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Gemüse-Frittata',
    desc: 'Dickes Pfannen-Omelett mit Gemüse, warm wie kalt ideal für Reste und Brotdose.',
    href: '/rezepte/gemuese-frittata',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Sommerrollen mit Erdnuss-Dip',
    desc: 'Frisch gerollt mit Reispapier, Gemüse und Kräutern – von Natur aus glutenfrei, mit glutenfreiem Dip.',
    href: '/rezepte/sommerrollen',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Spätzle (glutenfrei)',
    desc: 'Das Grundrezept mit Milch im Teig – Beilage zu Gulasch und Basis für Kässpatzen.',
    href: '/rezepte/spaetzle',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Wissen',
    titel: 'Zöliakie-Medikamente: Stand Dezember 2026',
    desc: 'Zwei positive Phase-2-Studien, das Aus für die Enzym-Pille – ehrlich eingeordnet.',
    href: '/wissen/zoeliakie-medikamente-stand-dezember-2026',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Wissen',
    titel: 'Diagnose bei Erwachsenen ohne Biopsie',
    desc: 'Neue europäische Leitlinie – wichtig für Eltern und Geschwister.',
    href: '/wissen/diagnose-erwachsene-ohne-biopsie',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Wissen',
    titel: 'Glutensensitivität: Ist es wirklich das Gluten?',
    desc: 'Was eine große Lancet-Übersicht zeigt – und warum sie nicht für Zöliakie gilt.',
    href: '/wissen/glutensensitivitaet-studienlage',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Wissen',
    titel: 'Politik & Kosten: Petition und Mehrkosten',
    desc: 'Glutenfreies Essen in Kita und Schule, fehlender Kostenausgleich, Blick nach Italien.',
    href: '/wissen/zoeliakie-politik-kosten',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Lebkuchen auf Oblaten',
    desc: 'Saftig nach Elisen-Art, ganz ohne Mehl – mit glutenfreien Oblaten, Kuvertüre oder Zuckerguss.',
    href: '/rezepte/lebkuchen-glutenfrei',
  },
  {
    datum: 'Dezember 2026',
    typ: 'Rezept',
    titel: 'Gemüse-Nuggets',
    desc: 'Aus Bohnen, Gemüse und Käse – im Ofen gebacken, roh einfrierbar.',
    href: '/rezepte/gemuese-nuggets',
  },
  {
    datum: 'September 2026',
    typ: 'Wissen',
    titel: 'Klassenfahrt mit Zöliakie',
    desc: 'Unterkunft kontaktieren, Lehrer-Brief, Packliste und Notfallkarte fürs Kind – Schritt für Schritt.',
    href: '/wissen/schule-kita/klassenfahrt',
  },
  {
    datum: 'September 2026',
    typ: 'Wissen',
    titel: 'Pausenbrot & Snacks für Schule und Kita',
    desc: 'Was in die Brotdose kommt, was hält, was das Kind isst – mit Wochenplan und den häufigsten Fehlern.',
    href: '/wissen/schule-kita/pausenbrot-snacks',
  },
  {
    datum: 'September 2026',
    typ: 'Wissen',
    titel: 'GdB bei Zöliakie – lohnt sich der Antrag?',
    desc: 'Was GdB 20 wirklich bringt (384€ Pauschbetrag), was nicht – und wie der Antrag beim ZBFS Bayern bei uns lief.',
    href: '/wissen/grad-der-behinderung-zoeliakie',
  },
  {
    datum: 'September 2026',
    typ: 'Rezept',
    titel: 'Pfannkuchen (klassisch)',
    desc: 'Der Samstagsklassiker – 9 Stück, hauchdünn, goldbraun. Jetzt mit Foto und überarbeiteter Zubereitung.',
    href: '/rezepte/pfannkuchen-klassisch',
  },
  {
    datum: 'September 2026',
    typ: 'Rezept',
    titel: 'Apfelküchle (glutenfrei)',
    desc: 'Apfelscheiben in Ausbackteig – goldbraun, mit Puderzucker, ohne Rum. Bayerischer Klassiker für die ganze Familie.',
    href: '/rezepte/apfelkuechle',
  },
  {
    datum: 'September 2026',
    typ: 'Rezept',
    titel: 'Blechpizza glutenfrei',
    desc: 'Teig gemeinsam gehen lassen, dann portionieren und ausrollen – 2 Bleche, kein Ooni nötig.',
    href: '/rezepte/blechpizza-glutenfrei',
  },
  {
    datum: 'September 2026',
    typ: 'Wissen',
    titel: 'Neue Therapien & Forschung 2026',
    desc: 'Was in klinischen Studien getestet wird – und eine Petition die Unterstützung braucht.',
    href: '/wissen/neue-therapien-2026',
  },
  {
    datum: 'September 2026',
    typ: 'Wissen',
    titel: 'Zöliakie & Genetik',
    desc: 'Müssen meine anderen Kinder getestet werden? Risiken, Gentests und was HLA-DQ2/DQ8 bedeutet.',
    href: '/wissen/zoeliakie-genetik',
  },
  {
    datum: 'September 2026',
    typ: 'Rezept',
    titel: 'Lachsküchler',
    desc: 'Saftig, ohne Spezialmehl – schmecken auch am nächsten Tag noch.',
    href: '/rezepte/lachskuechler',
  },
  {
    datum: 'August 2026',
    typ: 'Rezept',
    titel: 'Kokos-Schoko-Mousse',
    desc: '5 Minuten, 3 Zutaten, vegan – funktioniert auch als Frühstücks-Creme.',
    href: '/rezepte/kokos-schoko-mousse',
  },
  {
    datum: 'August 2026',
    typ: 'Rezept',
    titel: 'Bananenwaffeln mit Datteln',
    desc: 'Ohne Mehl, ohne raffinierten Zucker – die Kinder lieben sie.',
    href: '/rezepte/bananenwaffeln-datteln',
  },
  {
    datum: 'Juli 2026',
    typ: 'Rezept',
    titel: 'Schokoladen-Granola',
    desc: 'Knuspriges GF-Granola – vegan, 1 Woche haltbar, besser als jedes gekaufte.',
    href: '/rezepte/granola',
  },
  {
    datum: 'Juni 2026',
    typ: 'Wissen',
    titel: 'NCGS – Glutenunverträglichkeit ohne Zöliakie',
    desc: 'Keine Antikörper, kein Darmschaden – und trotzdem real. Was NCGS ist.',
    href: '/wissen/ncgs-glutenunvertraeglichkeit',
  },
  {
    datum: 'Juni 2026',
    typ: 'Wissen',
    titel: 'Zähne & Zahnschmelz bei Zöliakie',
    desc: '40–50 % der Kinder mit Zöliakie haben Zahnschmelzdefekte. Was der Zahnarzt wissen muss.',
    href: '/wissen/zaehne-zoeliakie',
  },
];
