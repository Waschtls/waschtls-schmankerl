import Link from 'next/link';
import type { Metadata } from 'next';
import { NEUIGKEITEN } from '@/app/data/neuigkeiten';
import { REZEPTE } from '@/app/data/rezepte';
import { WEIHNACHTEN, istWeihnachtszeit } from '@/app/data/saison';
import { NurInWeihnachtszeit, Schnee } from '@/app/components/Weihnachten';

export const metadata: Metadata = {
  title: "Waschtl's Schmankerl – Glutenfreie Rezepte aus Augsburg",
  description:
    'Glutenfreie Rezepte und ehrliche Alltagstipps von einer Augsburger Familie mit Zöliakie. Echter Alltag, echte Küche – bayerisch, bodenständig, ohne Gluten.',
};

export default function Home() {
  const weihnachten = istWeihnachtszeit();
  const weihnachtsRezepte = WEIHNACHTEN.rezepte
    .map(({ slug, hinweis }) => ({ hinweis, r: REZEPTE.find(x => x.slug === slug) }))
    .filter((x): x is { hinweis: string; r: (typeof REZEPTE)[number] } => !!x.r);

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ background: 'var(--green-deep)', padding: '3.5rem 0 3rem', position: 'relative', overflow: 'hidden' }}>
        {weihnachten && <Schnee />}
        <div className="container" style={{ maxWidth: '640px', position: 'relative' }}>
          <span style={{
            display: 'inline-block', marginBottom: '1rem',
            fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em',
            textTransform: 'uppercase', color: 'var(--mint)',
          }}>
            Eine Familie. Eine Diagnose. Kein Drama.
          </span>
          <h1 style={{
            color: 'var(--golden)',
            fontSize: 'clamp(1.75rem, 4vw, 2.6rem)',
            lineHeight: 1.2, marginBottom: '1rem',
          }}>
            Alles über das glutenfreie Leben mit Kindern.
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.72)',
            fontSize: '1rem', lineHeight: 1.8,
            marginBottom: '2rem', maxWidth: '460px',
          }}>
            Küche, Kita, Urlaub, Alltag. Tipps von einer Familie, die es selbst tagtäglich lebt.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link href="/rezepte" className="btn btn-golden">
              Alle Rezepte →
            </Link>
            <Link href="/wissen/erstdiagnose" className="btn btn-outline"
              style={{ borderColor: 'var(--mint)', color: 'var(--mint)' }}>
              Gerade diagnostiziert? →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Weihnachten (verschwindet nach dem Enddatum in app/data/saison.ts von selbst) ── */}
      {weihnachten && (
        <NurInWeihnachtszeit>
          <section style={{ background: '#fff', padding: '2.75rem 0 2.5rem', borderBottom: '3px solid var(--golden)' }}>
            <div className="container">
              <p style={{
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em',
                textTransform: 'uppercase', color: 'var(--terracotta)', margin: '0 0 0.4rem',
              }}>
                Weihnachten glutenfrei
              </p>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: 'clamp(1.35rem, 3vw, 1.75rem)' }}>
                Lebkuchen, Plätzchen und ein Festessen für alle
              </h2>
              <p style={{ margin: '0 0 1.75rem', maxWidth: '560px', fontSize: '0.92rem' }}>
                Unsere Rezepte für die Feiertage – und worauf wir achten, wenn es zu Oma geht.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {weihnachtsRezepte.map(({ r, hinweis }) => (
                  <Link key={r.slug} href={`/rezepte/${r.slug}`} className="card card-link" style={{ padding: '0.875rem' }}>
                    <img
                      src={r.image ?? `/zeichnungen/${r.slug}.webp`}
                      alt={r.image ? r.title : ''}
                      width={800}
                      height={600}
                      loading="lazy"
                      style={{ width: '100%', height: 'auto', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '8px', display: 'block', marginBottom: '0.7rem' }}
                    />
                    <span style={{ display: 'block', fontSize: '0.7rem', lineHeight: 1.35, fontWeight: 700, color: 'var(--terracotta)' }}>{hinweis}</span>
                    <h3 style={{ fontSize: '0.95rem', margin: '0.15rem 0 0' }}>{r.title}</h3>
                  </Link>
                ))}
              </div>

              <div className="grid-3" style={{ gap: '1rem' }}>
                {WEIHNACHTEN.tipps.map(t => (
                  <Link key={t.titel} href={t.href} style={{
                    display: 'block', textDecoration: 'none',
                    background: 'var(--cream-dark)', borderRadius: '10px',
                    borderLeft: '4px solid var(--terracotta)', padding: '0.9rem 1.1rem',
                  }}>
                    <strong style={{ display: 'block', color: 'var(--green-deep)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{t.titel}</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-mid)', lineHeight: 1.6 }}>{t.text}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </NurInWeihnachtszeit>
      )}

      {/* ── Neu auf der Seite ── */}
      <section style={{ background: '#fff', padding: '2.5rem 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p style={{
            fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em',
            textTransform: 'uppercase', color: 'var(--green-mid)',
            margin: '0 0 1.25rem',
          }}>
            Neu auf der Seite
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {NEUIGKEITEN.slice(0, 5).map(({ datum, typ, titel, desc, href }) => {
              const typColor: Record<string, string> = {
                Rezept: 'var(--golden)',
                Wissen: 'var(--mint)',
                Seite: 'var(--green-mid)',
              };
              return (
                <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.875rem 1.125rem',
                    background: 'var(--cream-dark)',
                    borderRadius: '10px',
                    border: '1.5px solid var(--border)',
                    transition: 'border-color 0.15s',
                  }}>
                    <span style={{
                      flexShrink: 0, fontSize: '0.65rem', fontWeight: 700,
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                      color: typColor[typ] ?? 'var(--green-mid)',
                      minWidth: '48px',
                    }}>{typ}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ margin: '0 0 0.15rem', fontWeight: 700, fontSize: '0.9rem', color: 'var(--green-deep)' }}>
                        {titel}
                      </p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-mid)', lineHeight: 1.5 }}>
                        {desc}
                      </p>
                    </div>
                    <span style={{ flexShrink: 0, fontSize: '0.78rem', color: 'var(--text-mid)', whiteSpace: 'nowrap' }}>
                      {datum}
                    </span>
                    <span style={{ flexShrink: 0, color: 'var(--green-mid)', fontWeight: 700 }}>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Story-Zeile ── */}
      <section style={{
        background: 'var(--cream-dark)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '1.5rem 0',
      }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <p style={{ flex: 1, minWidth: '200px', margin: 0, fontSize: '0.9rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>
              Wie kochen wir jetzt? Was passiert im Kindergarten? Wie gehen wir ins Restaurant? Diese Fragen haben wir uns gestellt – und stellen sie uns zum Teil immer noch. Aber wir bekommen immer mehr Routine.
            </p>
            <Link href="/ueber-uns" style={{
              flexShrink: 0, fontSize: '0.85rem',
              color: 'var(--green-mid)', fontWeight: 700,
            }}>
              Über uns →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Etwas fehlt? ── */}
      <section style={{ background: 'var(--green-deep)', padding: '2.5rem 0' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem', margin: '0 0 0.5rem' }}>💬</p>
          <h2 style={{ color: 'var(--golden)', fontSize: '1.3rem', margin: '0 0 0.6rem' }}>
            Etwas fehlt?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: 1.8, margin: '0 0 1.5rem' }}>
            Kein Rezept für deine Lieblingsküche? Eine Frage, die noch nicht beantwortet ist?
            Schreib uns – wir freuen uns über jedes Feedback und versuchen, die Lücken zu füllen.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://www.instagram.com/waschtls__schmankerl"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.6rem 1.25rem', borderRadius: '999px',
                background: 'var(--golden)', color: 'var(--green-deep)',
                fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none',
              }}
            >
              📸 Instagram
            </a>
            <Link
              href="/kontakt"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.6rem 1.25rem', borderRadius: '999px',
                border: '1.5px solid var(--mint)', color: 'var(--mint)',
                fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none',
              }}
            >
              ✉️ Kontakt
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
