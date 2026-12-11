// ── Inhalte der Burger-Reise ─────────────────────────────────────────────────
// Derselbe Burger läuft dreimal durch – es kommt nur aufs Brötchen an.
// Kindertext (k) ist immer sichtbar. Der Eltern-Teil (eltern) nur in der Eltern-Ansicht.

export type Szenario = 'zoeliakie-weizen' | 'zoeliakie-glutenfrei' | 'gesund-weizen';
export type Evidenz = 'studie' | 'offiziell' | 'nachschlagewerk';

export type Quelle = { label: string; href: string; evidenz: Evidenz };

export type Schritt = {
  t: string;          // Überschrift
  k: string;          // Kindertext
  h: string;          // Hinweis am Pfeil
  h2?: string;        // zweiter Hinweis (nur im letzten Schritt)
  warn?: boolean;     // Schaden-Farbe
  eltern?: string;    // Hintergrund für Eltern
  quelle?: Quelle;
};

export const SZENARIEN: { id: Szenario; titel: string; kurz: string; farbe: string }[] = [
  { id: 'zoeliakie-weizen', titel: 'Zöliakie · Weizenbrötchen', kurz: 'Zöliakie + Weizen', farbe: '#E76F51' },
  { id: 'zoeliakie-glutenfrei', titel: 'Zöliakie · glutenfreies Brötchen', kurz: 'Zöliakie + glutenfrei', farbe: '#52B788' },
  { id: 'gesund-weizen', titel: 'Ohne Zöliakie · Weizenbrötchen', kurz: 'Ohne Zöliakie', farbe: '#2D6A4F' },
];

export const QUELLEN = {
  catassi: { label: 'Catassi et al., Am J Clin Nutr 2007 – Glutenmengen bei Zöliakie (10 vs. 50 mg/Tag)', href: 'https://pubmed.ncbi.nlm.nih.gov/17209192/', evidenz: 'studie' },
  goel: { label: 'Goel et al., Science Advances 2019 – Immunreaktion nach einer Glutenportion', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6685723', evidenz: 'studie' },
  shan: { label: 'Shan et al., Science 2002 – verdauungsresistentes Gliadin-Stück', href: 'https://pubmed.ncbi.nlm.nih.gov/12351792/', evidenz: 'studie' },
  helander: { label: 'Helander & Fändriks, Scand J Gastroenterol 2014 – Oberfläche des Darms', href: 'https://pubmed.ncbi.nlm.nih.gov/24694282/', evidenz: 'studie' },
  eu: { label: 'Durchführungsverordnung (EU) Nr. 828/2014 – Angabe „glutenfrei“', href: 'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014R0828', evidenz: 'offiziell' },
  msd: { label: 'MSD Manual (Ausgabe für Patienten) – Zöliakie', href: 'https://www.msdmanuals.com/de/heim/verdauungsstörungen/malabsorption/zöliakie', evidenz: 'nachschlagewerk' },
} satisfies Record<string, Quelle>;

const W = 'zoeliakie-weizen', GF = 'zoeliakie-glutenfrei', G = 'gesund-weizen';

// Schritt-Texte je Szenario. Schritte 2 (Schlucken) sind in allen gleich.
export const SCHRITTE: Record<Szenario, Schritt[]> = {
  [W]: [
    { t: 'Mmh, ein Burger!', k: 'Dieser Burger hat ein Brötchen aus Weizen. Im Weizen steckt Gluten. Mal sehen, wohin der Bissen wandert!', h: 'Mund',
      eltern: 'Für Menschen mit Zöliakie zählt schon ein kleiner Bruchteil eines Weizenbrötchens. Welche Mengen wie wirken, steht in Schritt 6 und 7.' },
    { t: 'Hamm – und runter damit!', k: 'Der Bissen rutscht durch einen langen Schlauch nach unten. Der heißt Speiseröhre.', h: 'Speiseröhre',
      eltern: 'Die Speiseröhre schiebt den Bissen mit wellenförmigen Muskelbewegungen in den Magen – das klappt sogar im Liegen.' },
    { t: 'Im Magen wird gematscht', k: 'Im Magen wird das Essen zu einem Brei gematscht – das sind die braunen Krümel. Nur das Gluten ist so zäh, dass davon kleine Stückchen übrig bleiben. Das sind die goldenen.', h: 'Magen',
      eltern: 'Gluten enthält besonders viele der Eiweißbausteine Prolin und Glutamin und wird deshalb bei allen Menschen nicht vollständig abgebaut. Ein bekanntes Beispiel ist ein 33 Bausteine langes Gliadin-Stück, das die Verdauung praktisch unbeschadet übersteht.', quelle: QUELLEN.shan },
    { t: 'Ab in den Dünndarm', k: 'Der ganze Brei wandert weiter in den Dünndarm – und die goldenen Gluten-Stückchen mitten drin. Der Dünndarm ist ein ganz langer Schlauch, der in vielen Schlaufen in deinem Bauch liegt.', h: 'Dünndarm',
      eltern: 'Der Dünndarm ist mehrere Meter lang. Hier wird der Speisebrei weiter zerlegt, und die Nährstoffe werden ins Blut aufgenommen. Bei Zöliakie ist vor allem sein oberer Teil betroffen – deshalb werden Gewebeproben aus dem Zwölffingerdarm entnommen.' },
    { t: 'Wir zoomen in den Dünndarm', k: 'Jetzt zoomen wir ganz nah in den Dünndarm hinein: Er ist innen voller winziger Zotten – die sehen aus wie ganz viele kleine Finger. Sie holen sich das Gute aus dem Brei, die blauen Kügelchen. Und jetzt landen auch die Gluten-Stückchen darauf.', h: 'Darmzotten',
      eltern: 'Wir verwenden bewusst den richtigen Begriff Darmzotten – den hören Kinder auch bei Arzt und Diagnose. Die Zotten sind etwa 0,5 bis 1 Millimeter lang; zusammen mit den Falten vergrößern sie die Oberfläche des Dünndarms auf rund 30 Quadratmeter.', quelle: QUELLEN.helander },
    { t: 'Fehlalarm!', k: 'Die Körperpolizei ist dein Immunsystem. Normalerweise jagt sie Krankheitserreger wie Bakterien und Viren. Bei Zöliakie hält sie das Gluten aber fälschlich für einen Eindringling: Sie schickt ihre Abwehrzellen – die grünen Kugeln – und die sprühen Alarmstoffe. Davon wird die Darmschleimhaut rot und wund.', h: 'Körperpolizei', warn: true,
      eltern: 'Ein körpereigenes Enzym (Gewebstransglutaminase) verändert die Gluten-Bruchstücke; Immunzellen mit den Merkmalen HLA-DQ2 oder HLA-DQ8 erkennen sie dann als fremd. Aktivierte T-Zellen schütten Botenstoffe wie Interleukin-2 aus, die eine Entzündung der Darmschleimhaut auslösen; zusätzlich bildet der Körper Antikörper gegen die Gewebstransglutaminase – die misst der Bluttest. Schon eine einzelne Glutenportion löst innerhalb weniger Stunden eine messbare Immunreaktion aus – das erklärt Beschwerden kurz nach einem Ausrutscher.', quelle: QUELLEN.goel },
    { t: 'Die Zotten werden platt', k: 'Wenn immer wieder Gluten kommt, hört der Alarm nicht auf. Die Alarmstoffe der Körperpolizei machen die Zotten nach und nach kaputt, bis sie ganz platt sind.', h: 'Platte Zotten', warn: true,
      eltern: 'Messbare Zottenschäden entstehen durch regelmäßiges Gluten, nicht durch einen einzelnen Ausrutscher: In einer kontrollierten Studie schrumpften die Zotten bei täglich 50 mg Gluten über drei Monate deutlich, bei täglich 10 mg im Mittel nicht. Ein einmaliger Fehler ist also kein Grund zur Panik – dauerhafte Spuren im Alltag aber schon.', quelle: QUELLEN.catassi },
    { t: 'Wenn das lange so geht', k: 'Mit platten Zotten rauscht das Gute aus dem Essen einfach vorbei. Dann fehlt dem Körper Kraft zum Wachsen, Lernen und Toben.', h: 'Das Gute rauscht vorbei', warn: true,
      eltern: 'Bleibt die Schleimhaut lange geschädigt, nimmt der Körper Nährstoffe wie Eisen, Kalzium und Vitamine schlechter auf. Mit konsequent glutenfreier Ernährung kann sich der Darm erholen.' },
    { t: 'Was man dann merkt', k: 'Wenn der Darm lange krank ist, spürt man das: Der Bauch tut weh und ist dick und gebläht. Man liegt lieber, hält sich den Bauch und ist müde und schlapp, weil dem Körper die Kraft aus dem Essen fehlt.', h: 'Bauchweh', h2: 'Müde und schlapp', warn: true,
      eltern: 'Typisch bei Kindern sind Bauchschmerzen und schmerzhafte Blähungen, ein geblähter Bauch, auffälliger Stuhl sowie Müdigkeit, Schwäche und Blässe – oft durch Eisenmangel. Viele Kinder wachsen nicht normal, manche haben aber nur leichte Beschwerden. Bei Verdacht deshalb einen Bluttest machen lassen, solange noch Gluten gegessen wird.', quelle: QUELLEN.msd },
  ],
  [GF]: [
    { t: 'Mmh, ein Burger!', k: 'Dieser Burger hat ein glutenfreies Brötchen. Alles andere ist genau gleich: Fleisch, Käse, Salat und Tomate. Mal sehen, wohin der Bissen wandert!', h: 'Mund',
      eltern: 'In der EU darf „glutenfrei“ nur heißen, was höchstens 20 mg Gluten pro Kilogramm enthält.', quelle: QUELLEN.eu },
    { t: 'Hamm – und runter damit!', k: 'Der Bissen rutscht durch einen langen Schlauch nach unten. Der heißt Speiseröhre.', h: 'Speiseröhre',
      eltern: 'Die Speiseröhre schiebt den Bissen mit wellenförmigen Muskelbewegungen in den Magen – das klappt sogar im Liegen.' },
    { t: 'Im Magen wird gematscht', k: 'Im Magen wird das Essen zu einem Brei gematscht – das sind die braunen Krümel. Diesmal ist kein Gluten dabei, also gibt es auch keine goldenen Stückchen.', h: 'Magen',
      eltern: 'Der Magen zerkleinert die Nahrung genauso wie immer. Ohne Gluten bleiben keine der zähen Gluten-Bruchstücke übrig, auf die das Immunsystem bei Zöliakie reagiert.' },
    { t: 'Ab in den Dünndarm', k: 'Der ganze Brei wandert weiter in den Dünndarm. Der Dünndarm ist ein ganz langer Schlauch, der in vielen Schlaufen in deinem Bauch liegt.', h: 'Dünndarm',
      eltern: 'Der Dünndarm ist mehrere Meter lang. Hier wird der Speisebrei weiter zerlegt, und die Nährstoffe werden ins Blut aufgenommen.' },
    { t: 'Wir zoomen in den Dünndarm', k: 'Jetzt zoomen wir ganz nah in den Dünndarm hinein: Er ist innen voller winziger Zotten – die sehen aus wie ganz viele kleine Finger. Sie holen sich das Gute aus dem Brei, die blauen Kügelchen.', h: 'Darmzotten',
      eltern: 'Darmzotten sind etwa 0,5 bis 1 Millimeter lang; zusammen mit den Falten vergrößern sie die Oberfläche des Dünndarms auf rund 30 Quadratmeter.', quelle: QUELLEN.helander },
    { t: 'Alles ruhig', k: 'Die Körperpolizei – dein Immunsystem – passt auf, dass keine Krankheitserreger in den Körper kommen. Ohne Gluten gibt es auch mit Zöliakie keinen Fehlalarm: Sie bleibt ganz ruhig.', h: 'Alles ruhig',
      eltern: 'Die Immunreaktion bei Zöliakie wird durch Gluten ausgelöst. Fehlt es, bleibt die Reaktion aus – deshalb ist die glutenfreie Ernährung die wirksame Behandlung.' },
    { t: 'Die Zotten bleiben fit', k: 'Die Zotten bleiben lang und holen sich weiter alles Gute aus dem Essen.', h: 'Lange Zotten',
      eltern: 'Unter konsequent glutenfreier Ernährung kann die geschädigte Schleimhaut abheilen, und die Zotten wachsen wieder nach.' },
    { t: 'Auch nach vielen Jahren', k: 'Mit glutenfreiem Essen bleiben die Zotten gesund – auch mit Zöliakie, auch nach vielen Jahren.', h: 'Das Gute wird geschnappt',
      eltern: 'Mit konsequent glutenfreier Ernährung kann sich die Schleimhaut erholen, und die Zotten nehmen Nährstoffe wieder gut auf.' },
    { t: 'Burger essen geht!', k: 'Mit glutenfreiem Brötchen bleibt der Bauch ruhig und die Kraft-Batterie voll – zum Springen, Toben und Sport machen. Burger essen geht – es kommt nur aufs Brötchen an.', h: 'Volle Kraft',
      eltern: 'Wichtig ist neben dem Brötchen auch alles andere auf dem Teller: Saucen, Panaden und Gewürzmischungen können Gluten enthalten, und beim Grillen oder Toasten sollte nichts Weizenhaltiges dieselbe Fläche berühren.' },
  ],
  [G]: [
    { t: 'Mmh, ein Burger!', k: 'Dieser Burger hat ein Brötchen aus Weizen. Im Weizen steckt Gluten. Diesmal isst ihn ein Kind ohne Zöliakie. Mal sehen, wohin der Bissen wandert!', h: 'Mund' },
    { t: 'Hamm – und runter damit!', k: 'Der Bissen rutscht durch einen langen Schlauch nach unten. Der heißt Speiseröhre.', h: 'Speiseröhre',
      eltern: 'Die Speiseröhre schiebt den Bissen mit wellenförmigen Muskelbewegungen in den Magen – das klappt sogar im Liegen.' },
    { t: 'Im Magen wird gematscht', k: 'Im Magen wird das Essen zu einem Brei gematscht – das sind die braunen Krümel. Auch hier bleiben ein paar zähe Gluten-Stückchen übrig, die goldenen. Das ist bei jedem Menschen so.', h: 'Magen',
      eltern: 'Gluten wird bei allen Menschen nicht vollständig abgebaut – auch ohne Zöliakie. Der Unterschied entsteht erst im Dünndarm, durch die Reaktion des Immunsystems.', quelle: QUELLEN.shan },
    { t: 'Ab in den Dünndarm', k: 'Der ganze Brei wandert weiter in den Dünndarm – mit den goldenen Gluten-Stückchen. Der Dünndarm ist ein ganz langer Schlauch, der in vielen Schlaufen in deinem Bauch liegt.', h: 'Dünndarm',
      eltern: 'Der Dünndarm ist mehrere Meter lang. Hier wird der Speisebrei weiter zerlegt, und die Nährstoffe werden ins Blut aufgenommen.' },
    { t: 'Wir zoomen in den Dünndarm', k: 'Jetzt zoomen wir ganz nah in den Dünndarm hinein: Er ist innen voller winziger Zotten – die sehen aus wie ganz viele kleine Finger. Sie holen sich das Gute aus dem Brei, die blauen Kügelchen. Und die Gluten-Stückchen landen darauf.', h: 'Darmzotten',
      eltern: 'Darmzotten sind etwa 0,5 bis 1 Millimeter lang; zusammen mit den Falten vergrößern sie die Oberfläche des Dünndarms auf rund 30 Quadratmeter.', quelle: QUELLEN.helander },
    { t: 'Alles ruhig', k: 'Die Körperpolizei – dein Immunsystem – passt auf, dass keine Krankheitserreger in den Körper kommen. Gluten erkennt sie als ganz normales Essen und lässt es in Ruhe. Es wird einfach weiterverdaut.', h: 'Gluten wird weiterverdaut',
      eltern: 'Für Menschen ohne Zöliakie oder Weizenallergie ist Gluten ein normales Nahrungseiweiß. Die Reste werden weiter abgebaut oder ausgeschieden, ohne dass das Immunsystem reagiert.' },
    { t: 'Die Zotten bleiben fit', k: 'Die Zotten bleiben lang und holen sich weiter alles Gute aus dem Essen.', h: 'Lange Zotten',
      eltern: 'Ohne Zöliakie bleibt die Darmschleimhaut auch bei regelmäßigem Glutenverzehr unverändert.' },
    { t: 'Auch nach vielen Jahren', k: 'Ohne Zöliakie bleibt der Darm gesund – auch wenn man jahrelang Brot, Nudeln und Burger isst.', h: 'Das Gute wird geschnappt',
      eltern: 'Gut zu wissen für Familien: Geschwister und Eltern von Kindern mit Zöliakie haben ein erhöhtes Risiko und können sich per Bluttest untersuchen lassen – solange sie noch Gluten essen.' },
    { t: 'Fit und munter', k: 'Ohne Zöliakie hat der Bauch mit Gluten kein Problem. Die Kraft-Batterie bleibt voll – zum Springen, Toben und Sport machen.', h: 'Volle Kraft',
      eltern: 'Bei Kindern ohne Zöliakie oder Weizenallergie verursacht Gluten keine Beschwerden. Bauchweh oder Müdigkeit können natürlich trotzdem andere Ursachen haben.' },
  ],
};

export const ANZAHL_SCHRITTE = 9;

// Fachliche Prüfung: eintragen, sobald geprüft – dann erscheint der Hinweis auf der Seite.
// Beispiel: { name: 'Dr. med. Max Muster', rolle: 'Kinder-Gastroenterologe, Augsburg', datum: 'Januar 2027' }
export const FACHLICH_GEPRUEFT: { name: string; rolle: string; datum: string } | null = null;
