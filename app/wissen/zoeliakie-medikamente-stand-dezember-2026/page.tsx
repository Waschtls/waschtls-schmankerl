import type { Metadata } from 'next';
import {
  WissenHero, EvidenzLegende, StudienKarte, Hinweis, Quellen, Weiterlesen,
} from '../../components/WissenBausteine';

export const metadata: Metadata = {
  title: 'Zöliakie-Medikamente: Was die Studien 2026 wirklich zeigen',
  description:
    'Erstmals zwei positive Phase-2-Studien, dazu das Aus für die Enzym-Pille TAK-062: der ehrliche Forschungsstand zu Zöliakie-Medikamenten im Dezember 2026.',
};

export default function ZoeliakieMedikamente2026Page() {
  return (
    <>
      <WissenHero
        crumb="Medikamente: Stand Dezember 2026"
        titel="Zöliakie-Medikamente: Was die Studien 2026 wirklich zeigen"
        intro="2026 gab es zum ersten Mal Studien, in denen Medikamente den Darm vor Gluten-Schäden geschützt haben. Gleichzeitig ist die lang erhoffte Enzym-Pille gescheitert. Hier ist der ehrliche Stand – was belegt ist, was nur angekündigt ist und was das für Familien bedeutet."
        stand="Dezember 2026"
      />

      <section className="section" style={{ paddingBottom: '1rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Das Wichtigste vorab</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Es gibt weiterhin <strong>kein zugelassenes Medikament</strong> gegen Zöliakie. Die
            glutenfreie Ernährung bleibt die einzige Behandlung. Neu ist aber: Zwei Wirkstoffe
            haben in Phase-2-Studien ihr wichtigstes Ziel erreicht. Beide Ergebnisse stammen bisher
            aus Pressemitteilungen der Hersteller und sind noch nicht in einer Fachzeitschrift
            veröffentlicht.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Selbst wenn alles gut läuft, wäre ein solches Mittel ein <strong>Schutz bei
            versehentlichem Gluten</strong> – also gegen die Krümel aus dem Toaster oder die
            verunreinigte Pommes. Ein Freifahrtschein für Pizza und Brezen wird es nach heutigem
            Stand nicht.
          </p>
          <EvidenzLegende />
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Die zwei Lichtblicke</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            Beide Wirkstoffe sind Antikörper. Sie setzen nicht am Gluten an, sondern bremsen den
            Botenstoff Interleukin-15. Dieser Botenstoff treibt bei Zöliakie die Immunzellen an,
            die die Darmzotten angreifen.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <StudienKarte titel="TEV-'408 (Teva)" status="Phase 2a · Ziel erreicht" evidenz="firma" hervorheben>
              <p style={{ margin: '0 0 0.75rem' }}>
                In der Studie mit 50 Teilnehmenden bekamen Menschen mit Zöliakie eine einzige
                Spritze und aßen danach unter Aufsicht gezielt Gluten. Gemessen wurde, wie stark
                die Darmzotten im Verhältnis zu den Krypten schrumpfen. Nach acht Wochen war der
                Schaden mit dem Wirkstoff etwa halb so groß wie mit Placebo.
              </p>
              <p style={{ margin: 0 }}>
                Wichtig zum Einordnen: Auch mit dem Wirkstoff gab es einen Schaden – er war nur
                kleiner. Teva hat die Daten am 2. September 2026 per Pressemitteilung
                veröffentlicht. Die US-Arzneimittelbehörde FDA hat dem Programm einen beschleunigten
                Prüfstatus (Fast Track) gegeben.
              </p>
            </StudienKarte>

            <StudienKarte titel="FB102 (argenx)" status="Phase 2 · Ziel erreicht · Phase 3 geplant" evidenz="firma" hervorheben>
              <p style={{ margin: '0 0 0.75rem' }}>
                Mit 126 Teilnehmenden ist das die größere der beiden Studien. Auch hier war das
                Hauptziel der Schutz der Darmschleimhaut unter Glutenbelastung – und es wurde
                laut Hersteller statistisch signifikant erreicht. argenx hat die Ergebnisse am
                8. Oktober 2026 bekannt gegeben und plant als nächsten Schritt eine Phase-3-Studie.
              </p>
              <p style={{ margin: 0 }}>
                Die US-Patientenorganisation Celiac Disease Foundation nennt das Ergebnis
                ermutigend, betont aber, dass noch weitere Forschung nötig ist.
              </p>
            </StudienKarte>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Was gescheitert ist – und warum das wichtig ist</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            Rückschläge gehören zur Forschung. Sie sind aber genauso wichtig zu kennen wie die
            Erfolge, weil manche Hoffnungen jahrelang durch die Medien gegangen sind.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <StudienKarte titel="TAK-062 / Zamaglutenase – die „Enzym-Pille“ (Takeda)" status="Eingestellt" evidenz="studie">
              <p style={{ margin: '0 0 0.75rem' }}>
                Die Idee klang perfekt: Eine Pille zum Essen, die Gluten schon im Magen zerlegt.
                In frühen Tests baute das Enzym den allergrößten Teil des Glutens tatsächlich ab.
                In der Phase-2-Studie mit 153 Teilnehmenden half es dann aber weder gegen
                Beschwerden noch gegen den Darmschaden. Die Schleimhaut wurde in der Wirkstoffgruppe
                sogar messbar schlechter. Takeda hat die Entwicklung eingestellt.
              </p>
              <p style={{ margin: 0 }}>
                Eine Übersichtsarbeit aus 2026 kommt zu dem Schluss, dass glutenabbauende Enzyme
                in großen Studien bisher durchweg keinen verlässlichen Schutz der Darmschleimhaut
                gezeigt haben.
              </p>
            </StudienKarte>

            <StudienKarte titel="TAK-101 – Nanopartikel zur Gewöhnung (Takeda)" status="Eingestellt (Juli 2026)" evidenz="offiziell">
              <p style={{ margin: 0 }}>
                Dieser Ansatz sollte das Immunsystem mit winzigen, gluten-beladenen Partikeln an
                Gluten gewöhnen. Nach einer abgeschlossenen Phase-2-Studie hat Takeda das Programm
                im Juli 2026 beendet und keine Details zu den Gründen veröffentlicht.
              </p>
            </StudienKarte>
          </div>

          <Hinweis titel="Was das für frei verkäufliche „Gluten-Enzyme“ bedeutet" ton="warn">
            In Drogerien und online gibt es Nahrungsergänzungsmittel mit Enzymen, die beim
            Glutenabbau helfen sollen. Wenn schon ein eigens dafür entwickeltes Pharma-Enzym in
            einer kontrollierten Studie keinen Schutz zeigt, gibt es für diese Produkte bei
            Zöliakie erst recht keinen Beleg. Sie sind kein Schutz für ein Kind mit Zöliakie.
          </Hinweis>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Was noch läuft</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            Für diese Ansätze gibt es noch keine Wirksamkeitsergebnisse. Sie sind deshalb weder
            Hoffnungsträger noch abgeschrieben.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <StudienKarte titel="ZED1227 / TAK-227 (Dr. Falk Pharma, Zedira, Takeda)" status="Phase 2b · Teilnehmende gesucht" evidenz="offiziell">
              <p style={{ margin: '0 0 0.75rem' }}>
                Eine Tablette aus Deutschland, die das Enzym Transglutaminase 2 hemmt. Dieses Enzym
                verändert Gluten so, dass das Immunsystem bei Zöliakie besonders heftig darauf
                reagiert. Im ersten Teil der großen Studie verbesserte sich unter der 50-mg-Dosis
                das Gewebe, die Beschwerden aber nicht deutlich. Seit 2026 läuft der zweite Teil,
                dazu eine eigene Studie für Menschen, deren Darm trotz Diät nicht heilt.
              </p>
              <p style={{ margin: 0 }}>
                Wer selbst Zöliakie hat und trotz glutenfreier Ernährung Beschwerden: Die DZG und
                Zedira suchen Teilnehmende. Am besten mit der behandelnden Gastroenterologin
                besprechen.
              </p>
            </StudienKarte>

            <StudienKarte titel="Amlitelimab (Sanofi)" status="Phase 2 · Ergebnisse ausstehend" evidenz="offiziell">
              <p style={{ margin: 0 }}>
                Ein Antikörper, der überaktive Gedächtnis-Immunzellen bremsen soll. Die Rekrutierung
                ist abgeschlossen. Wann Ergebnisse kommen, ist unklar: Die Angaben reichen von Ende
                2026 bis 2027.
              </p>
            </StudienKarte>

            <StudienKarte titel="VTP-1000 (Barinthus) und DONQ52 (Chugai)" status="Phase 1 bzw. Phase 2" evidenz="offiziell">
              <p style={{ margin: 0 }}>
                VTP-1000 will das Immunsystem auf Toleranz gegenüber Gluten umtrainieren, erste
                Sicherheitsdaten sind angekündigt. DONQ52 blockiert gezielt die Stelle, an der das
                Immunsystem bei Zöliakie Gluten „erkennt“; nach einer sicheren Phase 1 läuft jetzt
                Phase 2.
              </p>
            </StudienKarte>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <h2 style={{ marginBottom: '0.75rem' }}>Was das für uns als Familie heißt</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Für Kinder ändert sich in den nächsten Jahren nichts. Selbst der weiteste Kandidat
            steht erst vor Phase 3, und Studien mit Kindern beginnen in der Regel erst, wenn ein
            Mittel bei Erwachsenen sicher und wirksam ist. Realistisch reden wir über viele Jahre.
          </p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.9 }}>
            Trotzdem ist 2026 ein echter Wendepunkt: Zum ersten Mal hat ein Medikament in einer
            kontrollierten Studie gezeigt, dass es den Darm unter Gluten schützen kann. Wenn
            irgendwann ein Mittel kommt, das den Stress bei Kindergeburtstag, Klassenfahrt und
            Restaurant nimmt, dann wahrscheinlich aus dieser Richtung.
          </p>
          <Weiterlesen
            links={[
              { href: '/wissen/zoeliakie-politik-kosten', titel: 'Politik & Kosten', text: 'DZG-Petition, Mehrkosten und was Italien anders macht.' },
              { href: '/wissen/neue-therapien-2026', titel: 'Therapien: Stand September 2026', text: 'Der frühere Überblick zu den Studien.' },
            ]}
          />
        </div>
      </section>

      <Quellen
        liste={[
          { label: 'Teva – Pressemitteilung zu TEV-’408, 02.09.2026', href: 'https://www.globenewswire.com/news-release/2026/09/02/3354990/0/en/teva-announces-positive-topline-results-from-phase-2a-study-in-celiac-disease-for-its-anti-il-15-antibody-further-validating-its-pipeline-in-a-product-potential.html' },
          { label: 'ClinicalTrials.gov – TEV-53408 (NCT06807463)', href: 'https://clinicaltrials.gov/study/NCT06807463' },
          { label: 'argenx – Pressemitteilung zu FB102, 08.10.2026', href: 'https://argenx.com/news/2026/press-release-3376936' },
          { label: 'Celiac Disease Foundation – Einordnung FB102', href: 'http://celiac.org/2026/10/26/argenx-announces-positive-top-line-results-from-phase-2-study-of-investigational-celiac-disease-treatment/' },
          { label: 'Celiac Disease Foundation – Future Therapies (Übersicht)', href: 'https://celiac.org/about-celiac-disease/future-therapies-for-celiac-disease/' },
          { label: 'UEG Journal 2026 – Übersicht Zöliakie-Therapien (u. a. TAK-062, ZED1227)', href: 'https://onlinelibrary.wiley.com/doi/full/10.1002/ueg2.70222' },
          { label: 'World J Gastrointest Pharmacol Ther 2026 – Review zu Glutenasen', href: 'https://f6publishing.blob.core.windows.net/287f6d2c-b854-45ab-abbf-dab8a3e56b8b/WJGPT-17-114292.pdf' },
          { label: 'Fierce Biotech – Takeda stellt TAK-101 ein', href: 'https://www.fiercebiotech.com/biotech/takeda-scraps-another-phase-2-stage-celiac-disease-therapy-one-hope-left' },
          { label: 'Zedira – Teilnehmende für ZED1227-Studie gesucht', href: 'https://zedira.com/News/Update-zur-Zoeliakie-Studie-Teilnehmer-ab-Juni-2026-gesucht_159' },
          { label: 'ClinicalTrials.gov – TAK-227 bei refraktärer Zöliakie (NCT07298343)', href: 'https://clinicaltrials.gov/study/NCT07298343' },
        ]}
      />
    </>
  );
}
