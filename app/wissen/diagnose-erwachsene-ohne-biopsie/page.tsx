import type { Metadata } from 'next';
import { WissenHero, EvidenzLabel, Hinweis, Quellen, Weiterlesen } from '../../components/WissenBausteine';

export const metadata: Metadata = {
  title: 'Zöliakie-Diagnose bei Erwachsenen: jetzt auch ohne Magenspiegelung',
  description:
    'Die europäische Leitlinie 2025 erlaubt erstmals bei Erwachsenen unter 45 eine Zöliakie-Diagnose ohne Biopsie. Was das für Eltern und Geschwister betroffener Kinder heißt.',
};

const voraussetzungen = [
  'Ihr seid jünger als 45 Jahre.',
  'Der Zöliakie-Antikörper (tTG-IgA) liegt mindestens beim Zehnfachen des oberen Normwerts.',
  'Ein zweiter, separater Bluttest bestätigt das Ergebnis.',
  'Es gibt keine Warnzeichen wie Blut im Stuhl, Schluckbeschwerden oder starken Gewichtsverlust.',
  'Die Entscheidung trifft eine Fachärztin oder ein Facharzt gemeinsam mit euch.',
];

export default function DiagnoseErwachsenePage() {
  return (
    <>
      <WissenHero
        crumb="Diagnose bei Erwachsenen"
        titel="Zöliakie-Diagnose bei Erwachsenen: jetzt auch ohne Magenspiegelung"
        intro="Bei Kindern ist es seit Jahren möglich, jetzt auch bei Erwachsenen: Die europäische Fachgesellschaft erlaubt unter klaren Bedingungen eine Diagnose allein über das Blut. Besonders relevant für Eltern und Geschwister von Kindern mit Zöliakie."
        stand="Dezember 2026"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Was sich geändert hat</h2>
          <div style={{ marginBottom: '0.75rem' }}><EvidenzLabel typ="offiziell" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Bisher galt bei Erwachsenen: Ohne Magen-Darm-Spiegelung mit Gewebeprobe keine sichere
            Zöliakie-Diagnose. Die European Society for the Study of Coeliac Disease (ESsCD) hat
            im September 2025 neue Leitlinien veröffentlicht. Darin empfiehlt sie zum ersten Mal,
            dass bei jüngeren Erwachsenen mit sehr hohen Antikörperwerten auf die Biopsie
            verzichtet werden <em>kann</em> – nicht muss.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Bei Kindern gibt es diesen Weg schon seit den ESPGHAN-Leitlinien von 2020. Die neue
            Regel überträgt das Prinzip vorsichtig auf Erwachsene.
          </p>

          <div className="card" style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--green-deep)', marginBottom: '0.75rem' }}>
              Wann die Diagnose ohne Biopsie in Frage kommt
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {voraussetzungen.map((v, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-mid)', lineHeight: 1.75 }}>
                  <span style={{ color: 'var(--green-mid)', fontWeight: 800, flexShrink: 0 }}>{i + 1}.</span>
                  {v}
                </div>
              ))}
            </div>
          </div>

          <Hinweis titel="Ganz wichtig: vor dem Test nicht glutenfrei essen" ton="warn">
            Der Bluttest funktioniert nur, wenn ihr in den Wochen davor normal Gluten gegessen habt.
            Viele Eltern essen zu Hause längst mit glutenfrei – dann können die Antikörper sinken
            und der Test fällt falsch negativ aus. Wer schon umgestellt hat, braucht laut Leitlinie
            eine sogenannte Gluten-Challenge: mindestens 3 g Gluten täglich über sechs Wochen,
            danach die Diagnostik. Das entspricht ungefähr ein bis zwei Scheiben normalem Brot am Tag.
          </Hinweis>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Warum das für Eltern relevant ist</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Zöliakie liegt in der Familie. Eltern und Geschwister eines betroffenen Kindes haben ein
            deutlich höheres Risiko – oft ohne typische Beschwerden. Trotzdem gibt es in Deutschland
            laut Jahresbericht des Deutschen Zöliakie-Registers kein strukturiertes Screening, auch
            nicht für Angehörige. Im Schnitt vergehen hierzulande fünf bis sieben Jahre bis zur
            Diagnose.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Das heißt praktisch: Wer sich testen lassen will, muss selbst aktiv werden. Ein
            Bluttest beim Hausarzt ist der erste Schritt. Fällt er sehr deutlich aus, kann die neue
            Leitlinie den Weg zur Diagnose verkürzen. Bei Erwachsenen über 45 oder bei
            Warnzeichen bleibt die Spiegelung Standard, weil dann andere Ursachen ausgeschlossen
            werden müssen.
          </p>

          <h3 style={{ fontSize: '1.05rem', marginTop: '1.75rem', marginBottom: '0.5rem' }}>Und nach der Diagnose?</h3>
          <div style={{ marginBottom: '0.5rem' }}><EvidenzLabel typ="studie" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Der zweite Teil der ESsCD-Leitlinie (2026) sagt: Eine Kontroll-Spiegelung ist nicht
            routinemäßig nötig. Sinnvoll ist sie vor allem, wenn Beschwerden trotz Diät bleiben,
            die Diagnose nach dem 45. Lebensjahr gestellt wurde oder die Erkrankung anfangs schwer
            verlief.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Und in Deutschland?</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Die deutsche Zöliakie-Leitlinie der DGVS war bis zum 31. Oktober 2026 gültig und wird
            gerade überarbeitet. Bis die neue Fassung erscheint, orientieren sich viele
            Gastroenterologen an der europäischen Empfehlung – aber nicht alle. Es lohnt sich,
            gezielt danach zu fragen.
          </p>

          <h3 style={{ fontSize: '1.05rem', marginTop: '1.75rem', marginBottom: '0.5rem' }}>Ausblick: Bluttest auf Immunzellen</h3>
          <div style={{ marginBottom: '0.5rem' }}><EvidenzLabel typ="vorlaeufig" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Forschende arbeiten an Bluttests, die gluten-spezifische Immunzellen erkennen. Sie
            könnten in Zukunft eine Diagnose auch bei Menschen ermöglichen, die schon glutenfrei
            essen – ohne wochenlange Gluten-Challenge. Bislang ist das Forschung, kein Routinetest.
          </p>

          <Weiterlesen
            links={[
              { href: '/wissen/diagnose-kinder', titel: 'Diagnose bei Kindern', text: 'Symptome, Ablauf und der biopsiefreie Weg bei Kindern.' },
              { href: '/wissen/zoeliakie-genetik', titel: 'Zöliakie & Genetik', text: 'Wer in der Familie ein erhöhtes Risiko hat.' },
            ]}
          />
        </div>
      </section>

      <Quellen
        liste={[
          { label: 'ESsCD-Leitlinie 2025, Teil 1: Diagnose (UEG Journal)', href: 'https://onlinelibrary.wiley.com/doi/full/10.1002/ueg2.70119' },
          { label: 'ESsCD-Leitlinie 2025, Teil 2: Management (PMC)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13097674/' },
          { label: 'Thermo Fisher – Zusammenfassung der ESsCD-Kriterien', href: 'https://www.thermofisher.com/celiac/wo/en/resources/news/2025-esscd-guidelines-in-adult-celiac-diagnosis.html' },
          { label: 'AWMF – S2k-Leitlinie Zöliakie (Gültigkeit)', href: 'https://register.awmf.org/de/leitlinien/detail/021-021' },
          { label: 'DGVS – Leitlinie Zöliakie, Aktualisierung', href: 'https://www.dgvs.de/leitlinien/oberer-gi-trakt/zoeliakie/' },
          { label: 'DZG – Zöliakie in Deutschland, Jahresbericht 2026 (GeCeR)', href: 'https://www.dzg-online.de/system/files/2026-03/Zo%CC%88liakie%20in%20Deutschland_Jahresbericht2026.pdf' },
        ]}
      />
    </>
  );
}
