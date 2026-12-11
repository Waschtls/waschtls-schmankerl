import Link from 'next/link';
import type { ReactNode } from 'react';

// ── Bausteine für Wissensartikel ──────────────────────────────────────────────
// Gemeinsame Teile der Studien-/Update-Artikel (Hero, Evidenz-Label, Hinweisbox,
// Quellenliste), damit alle Artikel gleich aussehen.

export function WissenHero({
  crumb,
  titel,
  intro,
  stand,
}: {
  crumb: string;
  titel: string;
  intro: string;
  stand: string;
}) {
  return (
    <section style={{ background: 'var(--green-deep)', padding: '3.5rem 0 3rem' }}>
      <div className="container">
        <div className="breadcrumb" style={{ color: 'var(--mint)' }}>
          <Link href="/" style={{ color: 'var(--mint)' }}>Startseite</Link> ›{' '}
          <Link href="/wissen" style={{ color: 'var(--mint)' }}>Wissen</Link> › {crumb}
        </div>
        <h1 style={{ color: 'var(--golden)', marginBottom: '0.75rem' }}>{titel}</h1>
        <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: '640px', fontSize: '1.05rem', lineHeight: 1.8 }}>
          {intro}
        </p>
        <div
          style={{
            marginTop: '1rem', display: 'inline-block', padding: '0.3rem 0.8rem',
            background: 'rgba(233,196,106,0.15)', border: '1px solid rgba(233,196,106,0.4)',
            borderRadius: '999px', fontSize: '0.75rem', color: 'var(--golden)', fontWeight: 600,
          }}
        >
          Stand: {stand}
        </div>
      </div>
    </section>
  );
}

export type Evidenz = 'studie' | 'offiziell' | 'firma' | 'vorlaeufig' | 'nachschlagewerk';

const EVIDENZ: Record<Evidenz, { label: string; bg: string; color: string }> = {
  studie:     { label: 'Peer-reviewte Studie', bg: 'var(--mint)', color: 'var(--green-deep)' },
  offiziell:  { label: 'Fachgesellschaft / Behörde', bg: 'rgba(149,213,178,0.35)', color: 'var(--green-deep)' },
  firma:      { label: 'Firmenangabe, noch nicht begutachtet', bg: 'rgba(233,196,106,0.35)', color: 'var(--green-deep)' },
  vorlaeufig: { label: 'Vorläufig', bg: 'rgba(231,111,81,0.15)', color: 'var(--terracotta)' },
  nachschlagewerk: { label: 'Medizinisches Nachschlagewerk', bg: 'rgba(149,213,178,0.25)', color: 'var(--green-deep)' },
};

export function EvidenzLabel({ typ }: { typ: Evidenz }) {
  const e = EVIDENZ[typ];
  return (
    <span
      style={{
        padding: '0.2rem 0.65rem', background: e.bg, color: e.color, borderRadius: '999px',
        fontSize: '0.7rem', fontWeight: 700, whiteSpace: 'nowrap',
      }}
    >
      {e.label}
    </span>
  );
}

export function EvidenzLegende() {
  return (
    <div className="card" style={{ background: 'var(--cream-dark)', marginBottom: '2rem' }}>
      <p style={{ margin: '0 0 0.6rem', fontWeight: 700, fontSize: '0.9rem', color: 'var(--green-deep)' }}>
        Wie belastbar ist das? So lest ihr die Labels
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>
        <div><EvidenzLabel typ="studie" /> in einer Fachzeitschrift erschienen und von unabhängigen Fachleuten geprüft</div>
        <div><EvidenzLabel typ="offiziell" /> Leitlinie, Studienregister oder Patientenorganisation</div>
        <div><EvidenzLabel typ="firma" /> Pressemitteilung des Herstellers – noch nicht unabhängig geprüft</div>
      </div>
    </div>
  );
}

export function StudienKarte({
  titel,
  status,
  evidenz,
  children,
  hervorheben = false,
}: {
  titel: string;
  status: string;
  evidenz: Evidenz;
  children: ReactNode;
  hervorheben?: boolean;
}) {
  return (
    <div
      className="card"
      style={hervorheben ? { border: '2px solid rgba(233,196,106,0.5)', background: 'rgba(233,196,106,0.05)' } : undefined}
    >
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem', color: 'var(--green-deep)' }}>{titel}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
        <span
          style={{
            padding: '0.2rem 0.65rem', background: 'var(--green-deep)', color: 'var(--golden)',
            borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700,
          }}
        >
          {status}
        </span>
        <EvidenzLabel typ={evidenz} />
      </div>
      <div style={{ fontSize: '0.9rem', lineHeight: 1.85, color: 'var(--text-mid)' }}>{children}</div>
    </div>
  );
}

export function Hinweis({ titel, children, ton = 'gruen' }: { titel: string; children: ReactNode; ton?: 'gruen' | 'warn' }) {
  const stil =
    ton === 'warn'
      ? { background: 'rgba(231,111,81,0.06)', border: '1.5px solid rgba(231,111,81,0.3)', farbe: 'var(--terracotta)' }
      : { background: 'rgba(149,213,178,0.15)', border: '1.5px solid var(--mint)', farbe: 'var(--green-mid)' };
  return (
    <div style={{ background: stil.background, border: stil.border, borderRadius: '12px', padding: '1.25rem 1.5rem', margin: '1.5rem 0' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 700, color: stil.farbe, fontSize: '0.95rem' }}>{titel}</p>
      <div style={{ fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-mid)' }}>{children}</div>
    </div>
  );
}

export function Quellen({ liste }: { liste: { label: string; href: string }[] }) {
  return (
    <section className="section" style={{ paddingTop: '1.5rem', paddingBottom: '2rem' }}>
      <div className="container" style={{ maxWidth: '740px' }}>
        <h3 style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Quellen
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {liste.map(q => (
            <a key={q.href} href={q.href} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--green-mid)' }}>
              {q.label}
            </a>
          ))}
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '1rem', lineHeight: 1.7 }}>
          Dieser Artikel fasst Studien und Leitlinien verständlich zusammen und ersetzt keine ärztliche Beratung.
          Fragen zu Diagnose und Behandlung bitte immer mit eurer Ärztin oder eurem Arzt klären.
        </p>
      </div>
    </section>
  );
}

export function Weiterlesen({ links }: { links: { href: string; titel: string; text: string }[] }) {
  return (
    <div className="grid-2" style={{ marginTop: '2rem' }}>
      {links.map((l, i) => (
        <Link
          key={l.href}
          href={l.href}
          className="card card-link"
          style={{ borderLeft: `4px solid ${i % 2 === 0 ? 'var(--golden)' : 'var(--green-light)'}` }}
        >
          <strong>{l.titel}</strong>
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.875rem' }}>{l.text}</p>
        </Link>
      ))}
    </div>
  );
}
