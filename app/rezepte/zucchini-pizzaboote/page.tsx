import RecipeLayout from '@/app/components/RecipeLayout';

export const metadata = {
  title: 'Glutenfreie Zucchini-Pizzaboote – mit Reis-Variante, ohne Teig',
  description: 'Ausgehöhlte Zucchini, im Ofen überbacken: als Pizzaboot mit Tomatensauce und Mozzarella (optional Salami, Thunfisch oder Champignons) oder gefüllt mit Reis vom Vortag. Ganz ohne Teig, von Natur aus glutenfrei.',
};

export default function ZucchiniPizzabootePage() {
  return (
    <RecipeLayout
      slug="zucchini-pizzaboote"
      title="Zucchini-Pizzaboote"
      kat="Abendessen"
      badges={[
        { type: 'golden', label: '👶 kleinkindtauglich' },
        { type: 'mint', label: '🥒 ohne Teig' },
      ]}
      heroImage="/images/zucchini-pizzaboote.jpg"
      tagline="Ausgehöhlte Zucchini mit Tomatensauce und Käse, ganz ohne Teig. Als Pizzaboot mit Salami, Thunfisch oder Champignons, oder gefüllt mit Reis vom Vortag. Beilage oder leichtes Abendessen, auch kalt gut für die Brotzeitbox."
      useCases={['Abendessen', 'Reste vom Vortag', 'Brotzeitbox', 'Schnell nach Feierabend']}
      minuten={35}
      portionen={8}
      einheit="Hälften"
      portionenSchritt={2}
      schwierigkeit="Einfach"
      infoBox="Zwei Dinge prüfen: Fertige Pizzasauce kann Gluten enthalten, passierte Tomaten mit Oregano sind die sichere Wahl. Bei Salami und Thunfisch aus der Dose Würzungen, Aromen und Eiweißhydrolysate am Etikett prüfen. Reis, Zucchini und Käse sind von Natur aus glutenfrei."
      zutaten={[
        '— Zucchini-Boote',
        '4 Zucchini (ergibt 8 Hälften)',
        '40 ml Olivenöl',
        '½ TL Knoblauchpulver',
        '½ TL Paprikapulver edelsüß',
        'Salz und Pfeffer',
        '— Belag für beide Varianten',
        '190 ml Pizzasauce oder passierte Tomaten mit Oregano',
        '100 g geriebener Mozzarella',
        'Frisches Basilikum',
        '— Pizza-Variante, zusätzlich',
        '40 g Salami oder 1 kleine Dose Thunfisch (ca. 80 g abgetropft)',
        '½ kleine rote Zwiebel, fein gewürfelt (optional, am besten vorher andünsten)',
        '100 g Champignons in Scheiben (optional, vorher andünsten)',
        '1 EL Olivenöl zum Andünsten (nur mit Zwiebel oder Champignons)',
        '— Reis-Variante, Füllung',
        '250 g gekochter Reis (gern vom Vortag)',
        '1 TL getrockneter Oregano',
      ]}
      zubereitung={[
        'Ofen auf 200 °C Ober-/Unterhitze vorheizen, Blech mit Backpapier auslegen.',
        'Zucchini längs halbieren, unten eine dünne Scheibe abschneiden, damit sie stabil liegen. Etwa ½ cm Fruchtfleisch herausschaben.',
        'Olivenöl mit Knoblauchpulver und Paprikapulver verrühren, die Boote damit bepinseln, salzen und pfeffern.',
        '5–10 Minuten vorbacken, damit die Zucchini nicht wässrig wird.',
        'Pizza-Variante: Zwiebel und Champignons, falls verwendet, in einer Pfanne mit 1 EL Olivenöl weich andünsten.',
        'Pizza-Variante: Die vorgebackenen Boote mit der Hälfte der Pizzasauce bestreichen, Zwiebel, Champignons und Salami oder Thunfisch verteilen, mit Mozzarella bestreuen und 10 Minuten weiterbacken.',
        'Reis-Variante: Reis mit Oregano und der Hälfte der Pizzasauce mischen und in die vorgebackenen Boote füllen. Restliche Sauce darauf geben, mit Mozzarella bestreuen und 10–15 Minuten überbacken, bis der Käse goldbraun ist.',
        'Mit frischem Basilikum bestreuen.',
      ]}
      naehrwerte={{ kalorien: 130, kohlenhydrate: 6, protein: 6, fett: 9, ballaststoffe: 2 }}
      tipps={[
        'Nährwerte pro Hälfte, geschätzt, für die Pizza-Variante mit Salami. Mit Reis kommen etwa 9 g Kohlenhydrate pro Hälfte dazu.',
        'Zwiebeln und Champignons vorher in der Pfanne andünsten, dann geben sie kein Wasser mehr ab und schmecken milder.',
        'Das herausgeschabte Fruchtfleisch passt zu den Champignons in die Pfanne oder in die Sauce.',
        'Nicht einfrieren, die Zucchini wird wässrig. Reste halten 2–3 Tage im Kühlschrank und schmecken auch kalt.',
        'Im Winter geht auch Aubergine statt Zucchini.',
        'Die Idee stammt von den Zucchini Pizza Boats von „My Kids Lick The Bowl“. Wir haben Zwiebel und Champignons optional gemacht und die Reis-Variante ergänzt.',
      ]}
      warenkundeLink={{ label: 'Versteckte Glutenquellen: Worauf beim Einkauf achten', href: '/wissen/gluten-versteckte-quellen' }}
      prev={{ title: 'Gemüse-Nuggets', href: '/rezepte/gemuese-nuggets' }}
      next={{ title: 'Blechpizza glutenfrei', href: '/rezepte/blechpizza-glutenfrei' }}
    />
  );
}
