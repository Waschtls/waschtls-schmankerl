import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Glutenfreie Gemüse-Nuggets mit Bohnen – aus dem Ofen, einfrierbar',
  description: 'Knusprige glutenfreie Gemüse-Nuggets aus weißen Bohnen, Karotte, Zucchini, Süßkartoffel und Käse. Im Ofen gebacken, roh einfrierbar und auch kalt gut für die Brotzeitbox.',
};

export default function GemueseNuggetsPage() {
  return (
    <RecipeLayout
      slug="gemuese-nuggets"
      title="Gemüse-Nuggets"
      kat="Mittagessen"
      badges={[
        { type: 'golden', label: '👶 kleinkindtauglich' },
        { type: 'mint', label: '🥕 vegetarisch' },
      ]}
      heroImage="/images/gemuese-nuggets.jpg"
      tagline="Knusprige Nuggets aus weißen Bohnen, geriebenem Gemüse und Käse – im Ofen statt in der Fritteuse. Roh eingefroren gehen sie direkt aus dem Gefrierfach aufs Blech und landen auch kalt in der Brotzeitbox."
      useCases={['Mittagessen', 'Brotzeitbox', 'Einfrieren', 'Meal Prep für die Woche']}
      minuten={45}
      portionen={24}
      einheit="Stücke"
      portionenSchritt={12}
      schwierigkeit="Einfach"
      infoBox="Zwei Zutaten muss man prüfen: Panko ist normalerweise aus Weizen, deshalb nur glutenfreies nehmen. Und gebunden wird mit Reismehl statt Weizenmehl. Reine Gewürze sind meist unproblematisch, Gewürzmischungen am Etikett prüfen."
      zutaten={[
        '— Gemüse, fein gerieben',
        '60 g Karotte (ca. 1 mittelgroße)',
        '60 g Zucchini (ca. 1 kleine)',
        '60 g Süßkartoffel (ca. ¼ kleine)',
        '— Masse',
        '240 g weiße Bohnen, abgetropft (1 Dose à 400 g)',
        '80 g Mais (optional)',
        '50 g geriebener Käse',
        '1 großes Ei',
        '40 g Reismehl, bei Bedarf mehr',
        '½ TL Zwiebelpulver',
        '½ TL Knoblauchpulver',
        '½ TL Paprikapulver edelsüß',
        'Salz und Pfeffer',
        '— Panade',
        '65 g glutenfreies Panko',
        'Olivenöl zum Bepinseln',
      ]}
      zubereitung={[
        'Ofen auf 200 °C Ober-/Unterhitze vorheizen, Blech mit Backpapier auslegen.',
        'Karotte, Zucchini und Süßkartoffel fein reiben und im Geschirrtuch kräftig ausdrücken, vor allem die Zucchini.',
        'Bohnen gründlich zerdrücken oder pürieren. Je feiner, desto besser halten die Nuggets.',
        'Gemüse, Bohnen, Mais, Käse, Ei, Reismehl, Zwiebel-, Knoblauch- und Paprikapulver mit Salz und Pfeffer zu einer leicht klebrigen Masse mischen. Zu nass? Löffelweise Reismehl dazugeben.',
        'Esslöffelgroße Portionen mit feuchten Händen zu flachen Talern formen und im Panko wälzen.',
        'Aufs Blech legen und dünn mit Olivenöl bepinseln.',
        '20–25 Minuten backen, nach der Hälfte wenden. Heißluftfritteuse: 180 °C, 10–12 Minuten.',
      ]}
      naehrwerte={{ kalorien: 47, kohlenhydrate: 6, protein: 2, fett: 1.5, ballaststoffe: 1 }}
      tipps={[
        'Einfrieren: Roh panierte Nuggets auf dem Blech vorfrieren, dann in Beutel füllen oder vakuumieren. Gefroren backen und ein paar Minuten länger im Ofen lassen.',
        'Als Hauptmahlzeit 6–8 Stück pro Kind mit Beilage rechnen.',
        'Schmecken auch kalt – gut für die Brotzeitbox.',
        'Die Idee stammt von den Veggie Nuggets von „My Kids Lick The Bowl“. Wir haben sie glutenfrei umgebaut: Reismehl statt Weizenmehl, glutenfreies Panko.',
      ]}
      warenkundeLink={{ label: 'Kreuzkontamination: Was beim Panieren und Braten gilt', href: '/wissen/kreuzkontamination' }}
      prev={{ title: 'Chicken Nuggets', href: '/rezepte/chicken-nuggets-selbstgemacht' }}
      next={{ title: 'Reiberdatschi', href: '/rezepte/reiberdatschi-kartoffelpuffer' }}
    />
  );
}
