import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Gemüse-Frittata – schnell, glutenfrei und ideal für Reste',
  description: 'Italienisches Omelett aus der Pfanne mit Zucchini, Paprika und Käse – von Natur aus glutenfrei, in 30 Minuten fertig und auch kalt in der Brotdose ein Hit.',
};

export default function GemueseFrittataPage() {
  return (
    <RecipeLayout
      slug="gemuese-frittata"
      title="Gemüse-Frittata"
      kat="Mittagessen"
      badges={[
        { type: 'mint', label: '🍳 Pfannengericht' },
        { type: 'golden', label: '🥚 vegetarisch' },
      ]}
      tagline="Eine Frittata ist ein dickes, italienisches Omelett: Das Gemüse brät in der Pfanne an, die Eier stocken darüber im Ofen. Sie ist von Natur aus glutenfrei, verwertet Gemüsereste und schmeckt warm wie kalt, zum Beispiel in der Brotdose."
      useCases={['Schnelles Mittagessen', 'Reste-Verwertung', 'Brotzeit und Brotdose', 'Fürs Frühstücksbuffet']}
      minuten={30}
      portionen={4}
      schwierigkeit="Einfach"
      infoBox="Du brauchst eine ofenfeste Pfanne mit ca. 26 cm Durchmesser. Ohne ofenfeste Pfanne gelingt die Frittata auch bei geschlossenem Deckel auf kleiner Flamme, das dauert etwa 10 Minuten. Nährwerte grob geschätzt."
      zutaten={[
        '— Frittata —',
        '8 Eier (Größe M)',
        '100 ml Milch',
        '1 kleine Zucchini (ca. 200 g)',
        '1 rote Paprika',
        '1 Zwiebel',
        '2 Handvoll frischer Blattspinat (oder 100 g TK, aufgetaut und ausgedrückt)',
        '60 g geriebener Parmesan oder Bergkäse',
        '2 EL Olivenöl',
        '1 TL Salz',
        'Pfeffer',
        'Frische Kräuter (Schnittlauch, Petersilie oder Basilikum)',
      ]}
      zubereitung={[
        'Backofen auf 180 °C Umluft vorheizen. Zwiebel würfeln, Zucchini und Paprika in kleine Stücke schneiden.',
        'Öl in einer ofenfesten Pfanne erhitzen. Zwiebel 2 Minuten anbraten, Paprika und Zucchini dazugeben und ca. 6 Minuten braten, bis sie weich sind. Spinat zugeben und zusammenfallen lassen.',
        'Eier mit Milch, Käse, Salz und Pfeffer verquirlen. Kräuter unterrühren.',
        'Die Eiermasse gleichmäßig über das Gemüse gießen, 2 Minuten bei mittlerer Hitze auf dem Herd anstocken lassen.',
        'Die Pfanne in den Ofen schieben und 12–15 Minuten backen, bis die Frittata in der Mitte fest ist und leicht Farbe hat.',
        'Kurz ruhen lassen, aus der Pfanne gleiten lassen oder direkt in der Pfanne in Stücke schneiden und servieren.',
      ]}
      naehrwerte={{ kalorien: 290, kohlenhydrate: 7, protein: 20, fett: 20, ballaststoffe: 2 }}
      tipps={[
        'Jedes Gemüse passt: Brokkoli, Pilze, Kartoffeln vom Vortag oder Reste vom Blech. Vorher kurz anbraten, damit es nicht wässert.',
        'Nicht zu heiß backen, sonst wird die Frittata zäh und bekommt Risse. Sie ist fertig, wenn die Mitte beim Rütteln nicht mehr wackelt.',
        'Kalt in Stücken schmeckt sie als Brotzeit mit Gurke und Tomate, in der Brotdose hält sie einen Tag im Kühlschrank.',
        'Für eine milchfreie Variante die Milch durch Wasser ersetzen und den Käse weglassen, dann etwas mehr Salz und Kräuter nehmen.',
      ]}
      prev={{ title: 'Reiberdatschi', href: '/rezepte/reiberdatschi-kartoffelpuffer' }}
      next={{ title: 'Quark-Gemüse-Fladen', href: '/rezepte/quark-gemuese-fladen' }}
    />
  );
}
