import type { Metadata } from 'next';
import Link from 'next/link';
import { WissenHero, EvidenzLabel } from '../../components/WissenBausteine';
import BurgerReise from './BurgerReise';
import { ReiseKontext, NurEltern } from './ReiseKontext';
import { SCHRITTE, SZENARIEN, QUELLEN, FACHLICH_GEPRUEFT } from './inhalt';
import './burger-reise.css';

export const metadata: Metadata = {
  title: 'Die Reise vom Burger-Bissen – Zöliakie für Kinder erklärt',
  description:
    'Ein Burger, dreimal durch den Bauch: mit Zöliakie und Weizenbrötchen, mit Zöliakie und glutenfreiem Brötchen, ohne Zöliakie. Interaktives 3D-Modell, kindgerecht erklärt – mit Hintergrund und Zahlen für Eltern.',
  alternates: { canonical: '/wissen/burger-reise' },
};

const QUELLEN_LISTE = [QUELLEN.shan, QUELLEN.goel, QUELLEN.catassi, QUELLEN.helander, QUELLEN.eu, QUELLEN.msd];

export default function BurgerReiseSeite() {
  return (
    <ReiseKontext>
      <WissenHero
        crumb="Die Reise vom Burger-Bissen"
        titel="Die Reise vom Burger-Bissen"
        intro="Derselbe Burger, dreimal durch den Bauch: mit Zöliakie und Weizenbrötchen, mit Zöliakie und glutenfreiem Brötchen und bei einem Kind ohne Zöliakie. Die Botschaft: Burger essen geht – es kommt nur aufs Brötchen an."
        stand="Dezember 2026"
      />

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container" style={{ maxWidth: '1080px' }}>
          <BurgerReise />
          <p className="br-botschaft">Burger essen geht – <span>es kommt nur aufs Brötchen an.</span> Mit Zöliakie macht das glutenfreie Brötchen den ganzen Unterschied.</p>
        </div>
      </section>

      {/* ── Hintergrund zu Ausrutschern: nur in der Eltern-Ansicht ── */}
      <NurEltern>
        <section className="section br-wrap" style={{ background: 'var(--cream-dark)' }} aria-labelledby="langzeit">
          <div className="container" style={{ maxWidth: '1080px' }}>
            <h2 id="langzeit" style={{ marginBottom: '.6rem' }}>Für Eltern: Wenn doch mal Gluten dabei war</h2>
            <div className="br-zahl" style={{ marginTop: '1.25rem' }}>
              <div className="gross">Ein Ausrutscher ist kein Drama</div>
              <p>
                Eine einzelne Glutenportion löst bei Zöliakie innerhalb weniger Stunden eine messbare Immunreaktion aus – das
                erklärt Beschwerden nach einem Versehen. Messbare Schäden an den Zotten entstanden in einer kontrollierten Studie
                aber erst bei <strong>regelmäßig 50 mg Gluten täglich über drei Monate</strong>; bei 10 mg täglich im Mittel nicht.
                Worauf es ankommt, ist also der Alltag – nicht der eine Fehler.
              </p>
              <div className="br-quelle"><EvidenzLabel typ="studie" /><a href={QUELLEN.goel.href} target="_blank" rel="noopener noreferrer">Goel et al. 2019</a> · <a href={QUELLEN.catassi.href} target="_blank" rel="noopener noreferrer">Catassi et al. 2007</a></div>
            </div>

          </div>
        </section>
      </NurEltern>

      {/* ── Alle Texte als normales HTML zum Nachlesen ── */}
      <section className="section br-wrap br-nachlesen" aria-labelledby="nachlesen">
        <div className="container" style={{ maxWidth: '860px' }}>
          <h2 id="nachlesen" style={{ marginBottom: '1rem' }}>Die ganze Reise zum Nachlesen</h2>
          {SZENARIEN.map(z => (
            <details key={z.id}>
              <summary>{z.titel}</summary>
              <ol>
                {SCHRITTE[z.id].map((st, i) => (
                  <li key={i}>
                    <b>{st.t}:</b> {st.k}
                    {st.eltern && <NurEltern><span className="eltern-zeile">Für Eltern: {st.eltern}</span></NurEltern>}
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      {/* ── Wie geht es weiter ── */}
      <section className="section br-wrap" style={{ background: 'var(--cream-dark)' }} aria-labelledby="weiter">
        <div className="container" style={{ maxWidth: '1080px' }}>
          <h2 id="weiter">Wie geht es weiter?</h2>
          <div className="br-ziele">
            <Link href="/wissen/vorlagen" className="br-ziel">
              <strong>Notfallkarte fürs Kind</strong>
              <span>Zum Ausdrucken – für Kita, Schule, Großeltern und Ausflüge.</span>
            </Link>
            <div className="br-ziel" aria-disabled="true">
              <strong>Newsletter</strong>
              <span>Neue glutenfreie Rezepte und Wissen für Familien – kurz und ohne Werbung.</span>
              <em>kommt bald</em>
            </div>
            <Link href="/wissen/erstdiagnose" className="br-ziel">
              <strong>Erstdiagnose-Paket</strong>
              <span>Alles für die ersten Wochen nach der Diagnose. Bis das Paket fertig ist: unser Erstdiagnose-Ratgeber.</span>
              <em>in Vorbereitung</em>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Quellen, Prüfung, Hinweis ── */}
      <section className="section br-wrap" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          {FACHLICH_GEPRUEFT && (
            <p style={{ fontSize: '.85rem', color: 'var(--text-mid)', marginBottom: '1rem' }}>
              Fachlich geprüft von {FACHLICH_GEPRUEFT.name}, {FACHLICH_GEPRUEFT.rolle} ({FACHLICH_GEPRUEFT.datum}).
            </p>
          )}
          <h3 style={{ fontSize: '.85rem', color: 'var(--text-light)', marginBottom: '.6rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Quellen</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
            {QUELLEN_LISTE.map(q => (
              <li key={q.href} className="br-quelle" style={{ marginTop: 0 }}>
                <EvidenzLabel typ={q.evidenz} />
                <a href={q.href} target="_blank" rel="noopener noreferrer">{q.label}</a>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: '.78rem', color: 'var(--text-light)', marginTop: '1.25rem', lineHeight: 1.7 }}>
            Vereinfachte Darstellung – echte Darmzotten sind nur etwa einen Millimeter lang. Diese Seite erklärt Zusammenhänge
            verständlich und ersetzt keine ärztliche Beratung. Fragen zu Diagnose und Behandlung bitte immer mit eurer Kinderärztin
            oder eurem Kinder-Gastroenterologen klären.
          </p>
        </div>
      </section>
    </ReiseKontext>
  );
}
