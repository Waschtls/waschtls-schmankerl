import type { Metadata } from 'next';
import { WissenHero, EvidenzLabel, Hinweis, Quellen, Weiterlesen } from '../../components/WissenBausteine';

export const metadata: Metadata = {
  title: 'Glutensensitivität: Ist es wirklich das Gluten?',
  description:
    'Eine große Übersichtsarbeit im Lancet zeigt: Nur ein kleiner Teil der Menschen mit Glutensensitivität reagiert in Blindtests wirklich auf Gluten. Was das bedeutet – und warum es für Zöliakie nicht gilt.',
};

export default function GlutensensitivitaetStudienlagePage() {
  return (
    <>
      <WissenHero
        crumb="Glutensensitivität: Studienlage"
        titel="Glutensensitivität: Ist es wirklich das Gluten?"
        intro="Viele Menschen fühlen sich ohne Weizen besser. Eine große Auswertung im Fachjournal The Lancet zeigt: Bei den meisten ist nicht das Gluten selbst der Auslöser. Für Zöliakie gilt das ausdrücklich nicht."
        stand="Dezember 2026"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '740px' }}>
          <Hinweis titel="Bevor es losgeht: Das hier betrifft NICHT Zöliakie" ton="warn">
            Zöliakie ist eine Autoimmunerkrankung mit messbaren Antikörpern und Darmschäden. Schon
            kleinste Glutenmengen schaden. Alles, was in diesem Artikel steht, gilt nur für die
            sogenannte Glutensensitivität ohne Zöliakie (NCGS). Wer Zöliakie hat, muss weiterhin
            strikt glutenfrei essen.
          </Hinweis>

          <h2 style={{ marginBottom: '0.75rem' }}>Was die Übersichtsarbeit gemacht hat</h2>
          <div style={{ marginBottom: '0.75rem' }}><EvidenzLabel typ="studie" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Ein internationales Forschungsteam um Jessica Biesiekierski hat im
            Oktober 2025 im Lancet den Forschungsstand zur Glutensensitivität zusammengefasst.
            Grundlage sind vor allem Studien mit sogenannten verblindeten Provokationstests: Die
            Teilnehmenden bekommen abwechselnd Gluten oder ein Placebo, ohne zu wissen, was gerade
            drin ist.
          </p>

          <div className="grid-2" style={{ margin: '1.5rem 0' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-deep)' }}>ca. 10 %</div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.875rem', color: 'var(--text-mid)' }}>
                der Erwachsenen weltweit geben an, Gluten oder Weizen nicht zu vertragen
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--terracotta)' }}>16–30 %</div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.875rem', color: 'var(--text-mid)' }}>
                davon reagieren im Blindtest tatsächlich gezielt auf Gluten
              </p>
            </div>
          </div>

          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Die Beschwerden selbst sind echt – Bauchschmerzen, Blähungen, Müdigkeit bilden sich
            niemand ein. Die Frage ist nur, was sie auslöst.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '1rem' }}>Was stattdessen dahinterstecken kann</h2>

          <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>1. FODMAPs, vor allem Fruktane</h3>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Weizen enthält nicht nur Gluten, sondern auch Fruktane. Das sind Kohlenhydrate, die im
            Dünndarm schlecht aufgenommen und im Dickdarm vergoren werden. Bei empfindlichen
            Menschen führt das zu Blähungen und Schmerzen. Wer Weizen weglässt, lässt automatisch
            auch die Fruktane weg – und schreibt die Besserung dem Gluten zu.
          </p>

          <h3 style={{ fontSize: '1.05rem', marginTop: '1.25rem', marginBottom: '0.4rem' }}>2. Der Nocebo-Effekt</h3>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Wer erwartet, dass ein Essen schadet, bekommt eher Beschwerden – auch bei Placebo. Das
            ist keine Einbildung, sondern ein gut belegter Effekt der Verbindung zwischen Darm und
            Gehirn. Die Lancet-Autorinnen und -Autoren ordnen Glutensensitivität deshalb in die
            Nähe des Reizdarmsyndroms ein, also zu den Störungen der Darm-Hirn-Achse.
          </p>

          <h3 style={{ fontSize: '1.05rem', marginTop: '1.25rem', marginBottom: '0.4rem' }}>3. Gluten – bei einer Minderheit</h3>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Bei einem kleineren Teil der Betroffenen löst Gluten selbst die Beschwerden aus. Einen
            Labortest dafür gibt es bis heute nicht. Die Diagnose bleibt ein Ausschlussverfahren.
          </p>

          <Hinweis titel="Kritisch eingeordnet">
            Die Arbeit ist eine Übersicht über viele Studien und keine neue Einzelstudie. Die
            Autorinnen und Autoren hinterfragen außerdem offen, wie stark der Markt für
            glutenfreie Produkte das Bild von Glutensensitivität in der Öffentlichkeit prägt.
          </Hinweis>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Was das für uns als Zöliakie-Familie bedeutet</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Die Studie ist zweischneidig. Einerseits hilft sie, Glutenfrei als Trend-Diät ehrlich
            einzuordnen. Andererseits kennen viele von uns den Satz „Ach, ein bisschen wird schon
            nicht schaden“. Genau diese Verharmlosung beklagt das Deutsche Zöliakie-Register in
            seinem Jahresbericht als Quelle von Stigmatisierung.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Unsere Haltung: Wer ohne Zöliakie Beschwerden hat, sollte nicht auf eigene Faust
            dauerhaft glutenfrei essen, sondern zuerst ärztlich auf Zöliakie testen lassen –
            solange noch Gluten auf dem Speiseplan steht. Und wer Zöliakie hat, kann diesen Artikel
            jedem zeigen, der Glutensensitivität und Zöliakie in einen Topf wirft.
          </p>

          <h3 style={{ fontSize: '1.05rem', marginTop: '1.75rem', marginBottom: '0.5rem' }}>Nebenbei: Ist moderner Weizen „überzüchtet“?</h3>
          <div style={{ marginBottom: '0.5rem' }}><EvidenzLabel typ="studie" /></div>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Ein verbreiteter Mythos ist, dass heutiger Weizen viel mehr Gluten enthält als früher.
            Deutsche Forschungsprojekte haben verbreitete Weizensorten von 1890 bis 2010 verglichen
            und keinen gestiegenen Glutengehalt gefunden. Und auch Dinkel, Emmer und Einkorn
            enthalten die Eiweißbausteine, die bei Zöliakie die Reaktion auslösen. Urgetreide ist
            für Menschen mit Zöliakie also kein Ausweg.
          </p>

          <Weiterlesen
            links={[
              { href: '/wissen/ncgs-glutenunvertraeglichkeit', titel: 'NCGS: die Grundlagen', text: 'Zöliakie, Glutensensitivität und Weizenallergie im Vergleich.' },
              { href: '/wissen/was-ist-zoeliakie', titel: 'Was ist Zöliakie?', text: 'Warum schon Spuren bei Zöliakie schaden.' },
            ]}
          />
        </div>
      </section>

      <Quellen
        liste={[
          { label: 'Biesiekierski et al., The Lancet 2025 – Non-coeliac gluten sensitivity (Abstract)', href: 'https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(25)01533-8/abstract' },
          { label: 'Medical Xpress – Zusammenfassung der Lancet-Arbeit', href: 'https://medicalxpress.com/news/2025-10-gluten-sensitivity-linked-gutbrain-interaction.html' },
          { label: 'DZG – Zöliakie in Deutschland, Jahresbericht 2026 (u. a. Weizensorten-Analysen)', href: 'https://www.dzg-online.de/system/files/2026-03/Zo%CC%88liakie%20in%20Deutschland_Jahresbericht2026.pdf' },
        ]}
      />
    </>
  );
}
