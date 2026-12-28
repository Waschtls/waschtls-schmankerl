import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Glutenfreie Linsenbolognese – vegetarisch und sättigend',
  description: 'Bolognese mit roten Linsen statt Hack: in 35 Minuten fertig, günstig, sättigend und mit glutenfreien Spaghetti ein Familienessen, das auch gut vorzukochen ist.',
};

export default function LinsenbolognesePage() {
  return (
    <RecipeLayout
      slug="linsenbolognese"
      title="Linsenbolognese"
      kat="Abendessen"
      badges={[
        { type: 'mint', label: '🍝 Familienklassiker' },
        { type: 'golden', label: '🌱 vegan möglich' },
      ]}
      tagline="Rote Linsen zerfallen beim Kochen und werden zu einer sämigen Sauce, die man kaum von Hackfleisch unterscheidet. Günstig, sättigend, voller Ballaststoffe – und mit glutenfreien Spaghetti ein Essen, das die ganze Familie mag."
      useCases={['Familienessen unter der Woche', 'Vorkochen und Einfrieren', 'Fleischfreier Tag', 'Für Kinder und Erwachsene']}
      minuten={35}
      portionen={4}
      schwierigkeit="Einfach"
      infoBox="Rote Linsen brauchen kein Einweichen und sind nach 15–20 Minuten weich. Bei Brühe und Tomatenmark auf glutenfreie Kennzeichnung achten. Mit Parmesan ist das Gericht vegetarisch, ohne vegan. Nährwerte grob geschätzt, mit 80 g Spaghetti pro Person."
      zutaten={[
        '— Sauce —',
        '200 g rote Linsen',
        '1 Zwiebel',
        '2 Knoblauchzehen',
        '2 Karotten',
        '2 EL Olivenöl',
        '2 EL Tomatenmark',
        '1 Dose gehackte Tomaten (400 g)',
        '400 ml Gemüsebrühe (glutenfrei)',
        '1 TL Oregano',
        '1 TL Paprikapulver (edelsüß)',
        '1 TL Salz',
        'Pfeffer',
        '1 TL Balsamicoessig (optional)',
        '— Zum Servieren —',
        '320 g glutenfreie Spaghetti',
        'Parmesan oder Hefeflocken (optional)',
        'Frisches Basilikum (optional)',
      ]}
      zubereitung={[
        'Zwiebel, Knoblauch und Karotten sehr fein würfeln oder raspeln. Linsen in einem Sieb kalt abspülen.',
        'Öl in einem Topf erhitzen, Zwiebel und Karotten 5 Minuten anbraten. Knoblauch und Tomatenmark zugeben und 1 Minute mitrösten.',
        'Linsen, gehackte Tomaten, Brühe, Oregano, Paprika und Salz zugeben. Aufkochen und zugedeckt 15–20 Minuten köcheln lassen, dabei gelegentlich umrühren. Bei Bedarf etwas Wasser nachgießen.',
        'Währenddessen die Spaghetti in reichlich Salzwasser nach Packungsanleitung bissfest kochen, abgießen und kurz abtropfen lassen.',
        'Die Sauce mit Pfeffer, Balsamico und eventuell etwas mehr Salz abschmecken. Sie soll sämig sein und nicht mehr flüssig.',
        'Spaghetti mit der Sauce servieren, mit Parmesan und Basilikum bestreuen.',
      ]}
      naehrwerte={{ kalorien: 560, kohlenhydrate: 100, protein: 20, fett: 8, ballaststoffe: 9 }}
      tipps={[
        'Die Sauce lässt sich gut vorkochen und portionsweise einfrieren. Beim Aufwärmen mit einem Schluck Wasser verdünnen.',
        'Für mehr Biss zum Schluss eine halbe Dose abgetropfte Kichererbsen oder gehackte Walnüsse zugeben.',
        'Mit Selleriestange, Zucchini oder Pilzen lässt sich zusätzliches Gemüse unterschmuggeln. Alles fein würfeln.',
        'Glutenfreie Spaghetti nicht zu lange kochen, sie werden schnell weich. Nach dem Abgießen nicht kalt abspülen, sonst haftet die Sauce schlechter.',
      ]}
      affiliate={{ text: 'Bei glutenfreien Spaghetti auf Mais-Reis-Mischungen setzen: Sie bleiben beim Kochen am formstabilsten.' }}
      prev={{ title: 'Spaghetti Bolognese', href: '/rezepte/spaghetti-bolognese' }}
      next={{ title: 'Veganes Chili', href: '/rezepte/veganes-chili' }}
    />
  );
}
