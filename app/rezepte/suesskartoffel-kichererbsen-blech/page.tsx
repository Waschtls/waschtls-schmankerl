import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Süßkartoffel-Kichererbsen-Blech mit Joghurtdip – glutenfrei',
  description: 'Ofengemüse vom Blech: Süßkartoffeln und Kichererbsen mit Kreuzkümmel und Paprika, dazu ein frischer Joghurtdip. Von Natur aus glutenfrei, wenig Aufwand, viel Geschmack.',
};

export default function SuesskartoffelKichererbsenBlechPage() {
  return (
    <RecipeLayout
      slug="suesskartoffel-kichererbsen-blech"
      title="Süßkartoffel-Kichererbsen-Blech mit Joghurtdip"
      kat="Abendessen"
      badges={[
        { type: 'mint', label: '🔥 vom Blech' },
        { type: 'golden', label: '🥣 vegetarisch' },
      ]}
      tagline="Alles auf ein Blech, Ofen an, fertig: Süßkartoffeln und Kichererbsen werden außen knusprig und innen weich, der Joghurtdip bringt Frische dazu. Ein sättigendes, von Natur aus glutenfreies Abendessen mit wenig Aufwand und kaum Abwasch."
      useCases={['Einfaches Abendessen', 'Wenig Aufwand, wenig Abwasch', 'Meal Prep für den nächsten Tag', 'Beilage zu Fleisch oder Fisch']}
      minuten={45}
      portionen={4}
      schwierigkeit="Einfach"
      infoBox="Die Kichererbsen vor dem Backen gut trocken tupfen, so werden sie knusprig. Kichererbsen aus der Dose sind in der Regel glutenfrei, die Zutatenliste trotzdem kurz prüfen. Nährwerte grob geschätzt."
      zutaten={[
        '— Blech —',
        '800 g Süßkartoffeln (ca. 2 große)',
        '2 Dosen Kichererbsen (je 400 g, abgetropft)',
        '1 rote Zwiebel',
        '1 rote Paprika',
        '3 EL Olivenöl',
        '1 TL Kreuzkümmel',
        '1 TL geräuchertes Paprikapulver',
        '1 TL Salz',
        'Pfeffer',
        'Saft einer halben Zitrone',
        '— Joghurtdip —',
        '250 g Naturjoghurt',
        '1 kleine Knoblauchzehe',
        '1 EL Zitronensaft',
        '1 EL Olivenöl',
        '½ TL Salz',
        'Frische Minze oder Petersilie',
      ]}
      zubereitung={[
        'Backofen auf 200 °C Umluft vorheizen, ein Backblech mit Backpapier belegen.',
        'Süßkartoffeln waschen und mit Schale in ca. 2 cm große Würfel schneiden. Mit 2 EL Öl, Kreuzkümmel, Paprikapulver, Salz und Pfeffer vermengen und auf dem Blech verteilen.',
        'Im Ofen 15 Minuten backen. Währenddessen Kichererbsen abspülen, sehr gut trocken tupfen, Zwiebel in Spalten und Paprika in Stücke schneiden.',
        'Kichererbsen, Zwiebel und Paprika mit dem restlichen Öl vermengen, aufs Blech geben und weitere 20–25 Minuten backen, bis die Süßkartoffeln weich und die Kichererbsen knusprig sind. Zwischendurch einmal wenden.',
        'Für den Dip Joghurt mit gepresstem Knoblauch, Zitronensaft, Öl und Salz verrühren, gehackte Kräuter unterheben.',
        'Das Blech mit Zitronensaft beträufeln und mit dem Dip servieren.',
      ]}
      naehrwerte={{ kalorien: 440, kohlenhydrate: 62, protein: 15, fett: 17, ballaststoffe: 12 }}
      tipps={[
        'Nicht zu eng aufs Blech legen, sonst dämpft das Gemüse statt zu rösten. Im Zweifel auf zwei Bleche verteilen.',
        'Für Kinder die Gewürze etwas reduzieren oder getrennt über die Erwachsenenportion streuen.',
        'Zusätzlich passen Feta, Granatapfelkerne oder geröstete Kürbiskerne gut dazu.',
        'Reste schmecken kalt im Salat oder aufgewärmt in der Pfanne. Den Dip separat im Kühlschrank aufbewahren.',
        'Vegan wird das Gericht mit Sojajoghurt oder Kokosjoghurt im Dip.',
      ]}
      prev={{ title: 'Veganes Chili', href: '/rezepte/veganes-chili' }}
      next={{ title: 'Kürbisrisotto', href: '/rezepte/kuerbisrisotto' }}
    />
  );
}
