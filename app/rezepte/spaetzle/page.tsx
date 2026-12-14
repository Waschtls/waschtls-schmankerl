import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Glutenfreie Spätzle – das Grundrezept',
  description: 'Glutenfreie Spätzle mit Schär Mix It und Milch – weich, bissfest und perfekt als Beilage zu Gulasch, Rahmsoße und Braten. Das Grundrezept, auch für Kässpatzen.',
};

export default function SpaetzlePage() {
  return (
    <RecipeLayout
      slug="spaetzle"
      title="Spätzle (glutenfrei)"
      kat="Grundrezepte"
      badges={[
        { type: 'mint',   label: '🧑‍🍳 Grundrezept' },
        { type: 'golden', label: '🥚 vegetarisch' },
      ]}
      tagline="Spätzle gehören zu Gulasch, Rahmsoße und Braten wie das Amen zur Kirche. Mit Schär Mix It und Milch im Teig werden sie weich, bissfest und halten in der Soße – ohne dass man ihnen das Glutenfrei anmerkt. Derselbe Teig ist die Basis für unsere Kässpatzen."
      useCases={['Beilage zu Gulasch', 'Zu Rahmsoße und Braten', 'Basis für Kässpatzen', 'Reste am nächsten Tag anbraten']}
      minuten={30}
      portionen={4}
      schwierigkeit="Leicht"
      infoBox="Spätzle brauchen einen Spätzlehobel oder eine Spätzlepresse – ohne geht es auch mit einem Brett und einem Messer, dauert aber. Der glutenfreie Teig ist etwas flüssiger als normaler Spätzleteig, das ist normal. Die Nährwerte sind grob geschätzt."
      zutaten={[
        '300 g Schär Mix It Universal (oder Mix C)',
        '4 Eier (Größe M)',
        '150 ml Milch (kalt)',
        '1 TL Salz',
        '1 Prise Muskat (optional)',
        '— Zum Kochen & Schwenken —',
        'Salzwasser (ca. 3 l Wasser mit 1 EL Salz)',
        '2 EL Butter',
        'Frische Petersilie oder Schnittlauch (optional)',
      ]}
      zubereitung={[
        'Mehl, Eier, Milch, Salz und Muskat mit dem Handrührer zu einem glatten, zähen Teig schlagen, bis er Blasen wirft. Der Teig kann sofort verarbeitet werden, Ruhezeit ist nicht nötig.',
        'Salzwasser in einem großen Topf zum Kochen bringen, dann die Hitze etwas reduzieren, sodass es nur sanft sprudelt.',
        'Teig portionsweise durch den Spätzlehobel oder die Presse direkt ins Wasser drücken.',
        'Sobald die Spätzle oben schwimmen (ca. 2–3 Min.), mit einer Schaumkelle herausnehmen und kurz abtropfen lassen.',
        'Butter in einer großen Pfanne schmelzen, die Spätzle darin kurz schwenken und mit Kräutern bestreuen. Sofort servieren.',
      ]}
      naehrwerte={{ kalorien: 400, kohlenhydrate: 59, protein: 9, fett: 11, ballaststoffe: 2 }}
      tipps={[
        'Der Teig muss nicht ruhen – gut schlagen, bis er Blasen wirft, dann gleich ins Wasser pressen.',
        'Wird der Teig beim Pressen zu zäh, einen Schluck Milch einrühren; läuft er zu stark, 1–2 EL Mehl dazu.',
        'Für Kässpatzen die fertigen Spätzle mit Bergkäse schichten und überbacken – das Rezept dazu findest du unten.',
        'Reste am nächsten Tag in Butter goldbraun anbraten, ideal mit Spiegelei und Salat.',
      ]}
      affiliate={{ text: 'Schär Mix It Universal ist das Mehl das wir für Spätzle, Pfannkuchen und Grundteige empfehlen – auf zertifiziert glutenfreies Mehl achten.' }}
      warenkundeLink={{ label: 'Welches Mehl wofür? Reismehl, Mandelmehl & Co.', href: '/wissen/welches-mehl-wofuer' }}
      prev={{ title: 'Semmelknödel', href: '/rezepte/semmelknoedel' }}
      next={{ title: 'Kässpatzen', href: '/rezepte/kaesspatzen' }}
    />
  );
}
