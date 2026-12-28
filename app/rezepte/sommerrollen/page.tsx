import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Glutenfreie Sommerrollen mit Erdnuss-Dip',
  description: 'Frische Sommerrollen mit Reispapier, Reisnudeln und Gemüse – von Natur aus ohne Gluten, mit glutenfreiem Erdnuss-Dip. Ohne Kochen, schnell gerollt, ideal für Gäste und Kinder.',
};

export default function SommerrollenPage() {
  return (
    <RecipeLayout
      slug="sommerrollen"
      title="Sommerrollen mit Erdnuss-Dip"
      kat="Mittagessen"
      badges={[
        { type: 'mint',   label: '🥢 frisch' },
        { type: 'golden', label: '🥕 vegetarisch' },
      ]}
      tagline="Reispapier, Reisnudeln, knackiges Gemüse und Kräuter – Sommerrollen sind von Natur aus glutenfrei, brauchen kaum Kochen und machen am Tisch richtig Spaß, wenn jeder seine Rolle selbst füllt. Dazu ein cremiger Erdnuss-Dip."
      useCases={['Leichtes Mittagessen', 'Fingerfood für Gäste', 'Zum Selberrollen mit Kindern', 'Mitnehmen als Brotzeit']}
      minuten={30}
      portionen={4}
      schwierigkeit="Mittel"
      infoBox="Das Rezept ergibt 12 Rollen, also drei pro Person. Reispapier und Reisnudeln sind glutenfrei, bei Sojasauce, Sweet-Chili-Sauce und Reispapier lohnt der Blick auf die Zutatenliste: Normale Sojasauce enthält Weizen, nimm Tamari mit der Kennzeichnung glutenfrei. Die Nährwerte sind grob geschätzt (ohne Garnelen)."
      zutaten={[
        '— Rollen —',
        '12 Reispapierblätter (ca. 22 cm)',
        '100 g Reisnudeln (dünne Vermicelli)',
        '2 Karotten',
        '½ Salatgurke',
        '1 rote Paprika',
        '1 Avocado (reif)',
        '8–10 Blätter Salat (z. B. Eisberg oder Römersalat)',
        '1 Handvoll frische Minze',
        '1 Handvoll Koriander oder Basilikum',
        '200 g gekochte Garnelen oder 200 g Räuchertofu (optional)',
        '— Erdnuss-Dip —',
        '3 EL Erdnussmus (ohne Zusätze)',
        '2 EL Tamari (glutenfrei)',
        '1 EL Limettensaft',
        '1 TL Honig oder Ahornsirup',
        '3–4 EL warmes Wasser',
        'Chiliflocken (optional)',
      ]}
      zubereitung={[
        'Reisnudeln nach Packungsanleitung in heißem Wasser garen oder ziehen lassen, abgießen, kalt abspülen und gut abtropfen lassen. Mit der Küchenschere ein paar Mal durchschneiden, dann lassen sie sich leichter rollen.',
        'Karotten, Gurke und Paprika in feine Streifen schneiden, Avocado in Spalten, Salatblätter vom dicken Strunk befreien, Kräuter zupfen. Garnelen oder Tofu bereitstellen.',
        'Für den Dip Erdnussmus, Tamari, Limettensaft und Honig glatt rühren, nach und nach warmes Wasser zugeben, bis eine cremige, gießbare Sauce entsteht. Nach Geschmack mit Chili würzen.',
        'Ein Reispapierblatt ca. 10 Sekunden in lauwarmes Wasser tauchen und auf ein feuchtes Brett legen. Es wird auf dem Brett noch weich, nicht zu lange einweichen.',
        'Unteres Drittel mit einem Salatblatt, etwas Nudeln, Gemüse, Avocado, Kräutern und nach Wunsch Garnelen belegen. Nicht überladen.',
        'Unteren Rand über die Füllung klappen, die Seiten einschlagen und straff aufrollen. Mit den restlichen Blättern genauso verfahren.',
        'Sofort mit dem Dip servieren, oder die Rollen nebeneinander auf einen Teller legen und mit einem feuchten Küchentuch abdecken.',
      ]}
      naehrwerte={{ kalorien: 270, kohlenhydrate: 48, protein: 6, fett: 6, ballaststoffe: 3 }}
      tipps={[
        'Reispapier nur kurz eintauchen, sonst reißt es oder klebt. Es wird beim Füllen von selbst geschmeidig.',
        'Die Rollen nicht aufeinander legen, sie kleben sonst zusammen. Mit feuchtem Tuch abgedeckt halten sie im Kühlschrank einige Stunden, am besten schmecken sie frisch.',
        'Für Kinder die fertigen Rollen in mundgerechte Stücke schneiden, Dip separat reichen.',
        'Als Tischgericht: alle Zutaten in Schalen stellen, dazu eine Schüssel mit warmem Wasser – jeder rollt seine eigenen.',
        'Ohne Erdnüsse: Dip mit Sonnenblumenkernmus statt Erdnussmus anrühren.',
      ]}
      affiliate={{ text: 'Bei Reispapier, Tamari und Sweet-Chili-Sauce auf eine glutenfreie Zutatenliste bzw. Kennzeichnung achten – bei Sojasaucen ist Weizen der häufigste Stolperstein.' }}
      prev={{ title: 'Nudeln mit Tomatensauce', href: '/rezepte/nudeln-mit-tomatensauce' }}
      next={{ title: 'Veganes Chili', href: '/rezepte/veganes-chili' }}
    />
  );
}
