import type { Metadata } from 'next';
import RecipeLayout from '../../components/RecipeLayout';

export const metadata: Metadata = {
  title: 'Glutenfreie Lebkuchen auf Oblaten – ganz ohne Mehl',
  description: 'Saftige Lebkuchen aus Mandeln und Haselnüssen auf glutenfreien Oblaten, mit Zartbitter-Kuvertüre oder Zuckerguss. Ganz ohne Mehl – ca. 50 Stück.',
};

const AMAZON_TAG = 'waschtls-schmankerl-21';

export default function LebkuchenGlutenfrei() {
  return (
    <RecipeLayout
      slug="lebkuchen-glutenfrei"
      title="Lebkuchen (glutenfrei)"
      kat="Backen"
      badges={[
        { type: 'mint', label: '🎄 Weihnachten' },
        { type: 'mint', label: '🌰 ganz ohne Mehl' },
      ]}
      heroImage="/images/lebkuchen-glutenfrei.jpg"
      publishDate="2026-12-10"
      tagline="Saftige Lebkuchen nach Elisen-Art: Der Teig besteht nur aus Mandeln, Haselnüssen, Eiern und Gewürzen – Mehl braucht es gar nicht. Glutenfrei werden sie mit den richtigen Oblaten."
      useCases={['🎄 Weihnachten', '🎁 Verschenken', '🍪 Plätzchendose', '🌰 Ohne Mehl']}
      minuten={90}
      portionen={50}
      einheit="Stücke"
      portionenSchritt={10}
      schwierigkeit="Einfach"
      zeitplan={[
        { label: 'Vorbereitung', value: '30 Min.', icon: '🥣' },
        { label: 'Backzeit', value: '15–20 Min.', icon: '🔥' },
        { label: 'Abkühlen & Glasieren', value: 'ca. 40 Min.', icon: '🍫' },
        { label: 'Gesamt', value: 'ca. 1,5 Std.', icon: '⏱' },
      ]}
      warum="Der Teig kommt ganz ohne Mehl aus – Mandeln und Haselnüsse tragen ihn. Das Glutenrisiko steckt nur in den Oblaten, und dafür gibt es eine sichere Lösung."
      infoBox="Normale Back-Oblaten sind aus Weizen. Unbedingt glutenfreie nehmen – wir verwenden die von Hammermühle (50 mm, DZG-zertifiziert, aus Kartoffel- und Maisstärke). Außerdem am Etikett prüfen: Kuvertüre, gehackte Nüsse und fertiger Zitronen-/Orangenabrieb aus dem Päckchen."
      zutaten={[
        '— Teig',
        '100 g Birkenzucker (oder normaler Zucker)',
        '500 g gemahlene Mandeln (bei zu flüssigem Teig etwas mehr)',
        '200 g gehackte Haselnüsse',
        '5 Eier (Größe L)',
        'Abrieb von 1 Bio-Zitrone (oder 1 Päckchen Zitronenabrieb)',
        'Abrieb von 2 Bio-Orangen und Saft von 1 Orange (oder 2 Päckchen Orangenabrieb)',
        '1 gestrichener TL Zimt',
        '5 Gewürznelken, gemörsert',
        '⅛ Muskatnuss, frisch gerieben',
        '— Boden',
        '50 glutenfreie Backoblaten (50 mm)',
        '— Überzug',
        '400 g Zartbitter-Kuvertüre (reicht für ca. 30 Stück)',
        '1 TL Butterschmalz oder Kokosfett',
        '100 g Puderzucker + 2 EL Wasser (reicht für ca. 20 Stück)',
      ]}
      zubereitung={[
        'Ofen auf 160 °C Umluft vorheizen, Blech mit Backpapier auslegen.',
        'Alle Teigzutaten in einer Schüssel gut verrühren und kurz stehen lassen, damit die Mandeln Flüssigkeit aufnehmen. Ist der Teig dann noch zu nass, etwas mehr gemahlene Mandeln unterrühren.',
        'Den Teig auf die Oblaten streichen, zur Mitte hin leicht gewölbt – oder mit einer Lebkuchenglocke formen – und aufs Blech setzen.',
        '15–20 Minuten backen. Sobald die Lebkuchen oben braun werden, herausholen.',
        'Vollständig abkühlen lassen, erst dann kommt der Überzug drauf.',
        'Kuvertüre mit dem Butterschmalz oder Kokosfett schmelzen, dabei nicht über 55 °C erhitzen. Lebkuchen damit bestreichen oder kopfüber eintauchen.',
        'Für den Zuckerguss Puderzucker mit Wasser glatt rühren und die übrigen Lebkuchen bestreichen. Fest werden lassen und in einer Blechdose aufbewahren.',
      ]}
      naehrwerte={{ kalorien: 160, kohlenhydrate: 9, protein: 4, fett: 11, ballaststoffe: 2 }}
      tipps={[
        'Glanz: Das bisschen Fett in der Kuvertüre sorgt für Glanz. Wird die Schokolade zu heiß, trocknet sie grau und matt an.',
        'Birkenzucker (Xylit) kann in größeren Mengen abführend wirken – bei Kindern lieber bei ein, zwei Lebkuchen bleiben. Und: Xylit ist für Hunde giftig, die Dose also nicht in Hundenähe stehen lassen.',
        'Die Nährwerte sind pro Stück geschätzt, gerechnet mit normalem Zucker und gemischtem Überzug.',
      ]}
      affiliate={{
        text: 'Die glutenfreien Backoblaten von Hammermühle (50 mm) gibt es bei Rewe, in Reformhäusern und online.',
        link: `https://www.amazon.de/s?k=hammerm%C3%BChle+backoblaten+glutenfrei&tag=${AMAZON_TAG}`,
        linkLabel: 'Oblaten ansehen',
      }}
      warenkundeLink={{ label: 'Versteckte Glutenquellen: Worauf beim Einkauf achten', href: '/wissen/gluten-versteckte-quellen' }}
      relatedRecipes={[
        { title: 'Lebkuchen-Plätzchen', slug: 'lebkuchen-plaetzchen', emoji: '🎄', time: '4 Std.' },
        { title: 'Schokoladenkuchen mit Mandelmehl', slug: 'schokoladenkuchen-mandelmehl', emoji: '🍫', time: '50 Min.' },
        { title: 'Brownies', slug: 'brownies-schokolade', emoji: '🍫', time: '40 Min.' },
      ]}
    />
  );
}
