import type { Metadata } from 'next';
import { WissenHero, EvidenzLabel, Hinweis, Quellen, Weiterlesen } from '../../components/WissenBausteine';

export const metadata: Metadata = {
  title: 'Zöliakie & Politik: Petition, Mehrkosten und was andere Länder anders machen',
  description:
    'Die DZG-Petition für glutenfreies Essen in Kita, Schule und Klinik ist eingereicht. Dazu: Warum Familien die Mehrkosten in Deutschland allein tragen – und wie Italien das regelt.',
};

export default function ZoeliakiePolitikKostenPage() {
  return (
    <>
      <WissenHero
        crumb="Politik & Kosten"
        titel="Zöliakie & Politik: Petition, Mehrkosten und der Blick nach Italien"
        intro="Während die Forschung an Medikamenten arbeitet, geht es politisch um ganz praktische Fragen: Bekommt ein Kind in der Kita sicheres Essen? Und wer zahlt die Mehrkosten? Der Stand im Dezember 2026."
        stand="Dezember 2026"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Die DZG-Petition: sicheres Essen in Kita, Schule und Klinik</h2>
          <div style={{ marginBottom: '0.75rem' }}><EvidenzLabel typ="offiziell" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Die Deutsche Zöliakie-Gesellschaft (DZG) hat eine Petition beim Petitionsausschuss des
            Bundestags eingereicht. Sie fordert gesetzliche Rahmenbedingungen, damit es in der
            Gemeinschaftsverpflegung verlässlich glutenfreie Alternativen gibt – also in Kitas,
            Schulen, Krankenhäusern und Heimen.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Wer ein Kind mit Zöliakie hat, weiß, warum das wichtig ist: Heute hängt es vom
            Engagement der einzelnen Kita oder des Caterers ab, ob das Kind mitessen kann oder
            jeden Tag eine eigene Box braucht.
          </p>

          <div className="grid-2" style={{ margin: '1.5rem 0' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-deep)' }}>126.334</div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.875rem', color: 'var(--text-mid)' }}>
                Unterschriften laut DZG
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--green-deep)', lineHeight: 1.4, paddingTop: '0.4rem' }}>eingereicht, in Bearbeitung</div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.875rem', color: 'var(--text-mid)' }}>
                beim Petitionsausschuss des Bundestags
              </p>
            </div>
          </div>

          <Hinweis titel="So könnt ihr jetzt noch mitmachen">
            Online mitzeichnen geht erst, wenn der Bundestag die Petition veröffentlicht – dann
            habt ihr sechs Wochen Zeit. Bis dahin sammelt die DZG weiter Unterschriften auf
            Papierlisten. Achtung: Unterschriften auf privaten Plattformen wie change.org zählen
            für den Petitionsausschuss nicht.
          </Hinweis>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Die Mehrkosten: in Deutschland Privatsache</h2>
          <div style={{ marginBottom: '0.75rem' }}><EvidenzLabel typ="offiziell" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Glutenfreie Spezialprodukte wie Brot, Nudeln oder Mehl kosten laut Jahresbericht des
            Deutschen Zöliakie-Registers teils das Drei- bis Vierfache. Einen Ausgleich gibt es in
            Deutschland nicht – weder von der Krankenkasse noch vom Staat.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Auch steuerlich hilft es nicht: Das Einkommensteuergesetz schließt Kosten für
            Diätverpflegung ausdrücklich als außergewöhnliche Belastung aus (§ 33 Abs. 2 Satz 3
            EStG). Was manchen Familien hilft, ist ein anerkannter Grad der Behinderung – dazu
            haben wir einen eigenen Artikel.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Eine aktuelle, unabhängige Preiserhebung für Deutschland gibt es nicht. Die DZG hat
            für 2026 eine neue Mehrkostenstudie mit einer Hochschule angekündigt. Ergebnisse
            liegen noch nicht vor.
          </p>

          <div className="card" style={{ marginTop: '1.5rem', borderLeft: '4px solid var(--golden)' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--green-deep)', marginBottom: '0.6rem' }}>Der Blick nach Italien</h3>
            <p style={{ margin: '0 0 0.6rem', fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-mid)' }}>
              In Italien bekommen Menschen mit Zöliakie vom Gesundheitssystem ein monatliches
              Budget für glutenfreie Lebensmittel. Erwachsene zwischen 18 und 59 Jahren erhalten
              90 Euro (Frauen) bzw. 110 Euro (Männer) im Monat, über alle Altersgruppen reicht die
              Spanne von 56 bis 124 Euro. Grundlage ist ein Dekret des Gesundheitsministeriums
              von 2018.
            </p>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-mid)' }}>
              Auch in Südtirol gilt diese Regel. Die dortige Verbraucherzentrale hat schon 2019
              ermittelt, dass ein glutenfreier Supermarkt-Warenkorb rund 150 Prozent mehr kostete.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Warum das zusammengehört</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Laut Zöliakie-Register dauert es in Deutschland im Schnitt fünf bis sieben Jahre bis zur
            Diagnose, und es gibt kein strukturiertes Screening – nicht einmal für Angehörige von
            Betroffenen. Dazu fehlen klare Vorgaben für Schulen und Kitas, und viele Restaurants
            bieten zwar Glutenfreies an, wissen aber wenig über Kreuzkontamination.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Die Petition setzt genau an der Stelle an, die Familien im Alltag am meisten trifft:
            dem Essen außer Haus. Ob der Bundestag sie aufgreift, ist offen. Je mehr Menschen
            mitzeichnen, sobald sie online ist, desto schwerer lässt sie sich übergehen.
          </p>

          <Weiterlesen
            links={[
              { href: '/wissen/grad-der-behinderung-zoeliakie', titel: 'GdB bei Zöliakie', text: 'Lohnt sich der Antrag – und wie läuft er ab?' },
              { href: '/wissen/schule-kita', titel: 'Schule & Kita', text: 'Was ihr heute schon tun könnt, ohne auf Gesetze zu warten.' },
            ]}
          />
        </div>
      </section>

      <Quellen
        liste={[
          { label: 'DZG – Petition für glutenfreie Gemeinschaftsverpflegung', href: 'https://dzg-online.de/dzg-petition' },
          { label: 'DZG – Mitmachen: unsere Petition an den Bundestag', href: 'https://www.dzg-online.de/aktuelles/mitmachen-unsere-petition-den-bundestag' },
          { label: 'DZG – Wir machen Zöliakie sichtbar (u. a. Mehrkostenstudie)', href: 'https://dzg-online.de/aktuelles/wir-machen-zoeliakie-sichtbar' },
          { label: 'DZG – Zöliakie in Deutschland, Jahresbericht 2026 (GeCeR)', href: 'https://www.dzg-online.de/system/files/2026-03/Zo%CC%88liakie%20in%20Deutschland_Jahresbericht2026.pdf' },
          { label: 'Gesetze im Internet – § 33 EStG', href: 'https://www.gesetze-im-internet.de/estg/__33.html' },
          { label: 'Verbraucherzentrale Südtirol – glutenfreie Produkte', href: 'https://www.consumer.bz.it/de/kostenlose-glutenfreie-produkte-fuer-menschen-mit-zoeliakie' },
        ]}
      />
    </>
  );
}
