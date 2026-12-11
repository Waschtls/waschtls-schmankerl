'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SCHRITTE, SZENARIEN, ANZAHL_SCHRITTE, type Szenario } from './inhalt';
import { useModus } from './ReiseKontext';
import { EvidenzLabel } from '../../components/WissenBausteine';
import './burger-reise.css';

// three.js + Szene erst laden, wenn die Reise im Bild ist – und nie auf dem Server
const Szene3D = dynamic(() => import('./Szene3D'), { ssr: false });

const DAUER = [3, 5.2, 5, 5, 4.8, 4, 3.4, 3.6, 6];       // Sekunden je Schritt
const bildPfad = (sz: Szenario, i: number) => `/images/burger-reise/${sz}-${i + 1}.webp`;

const IconPlay = () => <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1 L9 5 L2 9 z" /></svg>;
const IconPause = () => <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.6" height="8" rx="1" /><rect x="5.9" y="1" width="2.6" height="8" rx="1" /></svg>;
const IconStopp = () => <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="1" width="8" height="8" rx="1.6" /></svg>;
const IconVollbild = ({ an }: { an: boolean }) => <svg viewBox="0 0 10 10" aria-hidden="true"><path d={an ? 'M3.5 1 V3.5 H1 M6.5 1 V3.5 H9 M3.5 9 V6.5 H1 M6.5 9 V6.5 H9' : 'M1 3.5 V1 H3.5 M9 3.5 V1 H6.5 M1 6.5 V9 H3.5 M9 6.5 V9 H6.5'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Pfeil = ({ r }: { r?: boolean }) => <svg viewBox="0 0 10 10" aria-hidden="true"><path d={r ? 'M3 1 L7 5 L3 9' : 'M7 1 L3 5 L7 9'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// Ob das Gerät die 3D-Ansicht gut schafft – sonst statische Bilder
function pruefeGeraet(): '3d' | 'bilder' {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'bilder';
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if ((nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData) return 'bilder';
    const c = document.createElement('canvas');
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return 'bilder';
    return '3d';
  } catch { return 'bilder'; }
}

export default function BurgerReise() {
  const { modus, setModus } = useModus();
  const [szenario, setSzenario] = useState<Szenario>('zoeliakie-weizen');
  const [schritt, setSchritt] = useState(0);
  const [spielt, setSpielt] = useState(false);
  const [darstellung, setDarstellung] = useState<'3d' | 'bilder' | null>(null);
  const [imBild, setImBild] = useState(false);
  const [szeneBereit, setSzeneBereit] = useState(false);
  const [meldung, setMeldung] = useState('');
  const [vollbild, setVollbild] = useState(false);
  const huelle = useRef<HTMLDivElement>(null);
  const buehne = useRef<HTMLDivElement>(null);
  const balken = useRef<HTMLSpanElement[]>([]);
  const zoomAktiv = useRef(false);
  const lauf = useRef({ zeit: 0 });

  const s = SCHRITTE[szenario][schritt];
  const hinweis = useMemo(() => ({ h: s.h, h2: s.h2, warn: s.warn }), [s]);

  // Gerät erst im Browser prüfen (nach dem ersten Rendern, damit Server- und Client-HTML gleich sind)
  useEffect(() => { const id = requestAnimationFrame(() => setDarstellung(pruefeGeraet())); return () => cancelAnimationFrame(id); }, []);

  // Erst laden, wenn die Bühne in die Nähe des sichtbaren Bereichs kommt
  useEffect(() => {
    if (!buehne.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setImBild(true); io.disconnect(); } }, { rootMargin: '200px' });
    io.observe(buehne.current);
    return () => io.disconnect();
  }, []);

  const geheZu = useCallback((i: number) => { setSchritt(Math.max(0, Math.min(ANZAHL_SCHRITTE - 1, i))); lauf.current.zeit = 0; }, []);

  // Automatischer Durchlauf; pausiert, solange der Zoom-Flug läuft
  useEffect(() => {
    if (!spielt) return;
    let id = 0, letzte = performance.now();
    const tick = (jetzt: number) => {
      const dt = Math.min(0.1, (jetzt - letzte) / 1000); letzte = jetzt;
      if (!zoomAktiv.current) lauf.current.zeit += dt;
      const b = balken.current[schritt];
      if (b) b.style.width = Math.min(100, lauf.current.zeit / DAUER[schritt] * 100).toFixed(1) + '%';
      if (lauf.current.zeit >= DAUER[schritt]) {
        if (schritt < ANZAHL_SCHRITTE - 1) geheZu(schritt + 1); else { setSpielt(false); lauf.current.zeit = 0; }
        return;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [spielt, schritt, geheZu]);

  // Story-Balken ohne Abspielen: erledigte voll, aktueller voll
  useEffect(() => {
    balken.current.forEach((b, i) => { if (b && !(spielt && i === schritt)) b.style.width = i <= schritt ? '100%' : '0%'; });
  }, [schritt, spielt]);

  const abspielen = () => {
    if (spielt) { setSpielt(false); return; }
    if (schritt === ANZAHL_SCHRITTE - 1) geheZu(0); else if (schritt === 0) geheZu(1); else lauf.current.zeit = 0;
    setSpielt(true);
  };
  const stopp = () => { setSpielt(false); geheZu(0); };
  const manuell = (i: number) => { setSpielt(false); geheZu(i); };

  const weiterschicken = async () => {
    const url = `${window.location.origin}${window.location.pathname}?modus=kinder`;
    const daten = { title: 'Die Reise vom Burger-Bissen', text: 'Was im Bauch passiert – kindgerecht erklärt, mit und ohne Zöliakie.', url };
    try {
      if (navigator.share) { await navigator.share(daten); return; }
      await navigator.clipboard.writeText(url); setMeldung('Link kopiert – öffnet direkt die Kinder-Ansicht.');
    } catch { setMeldung(url); }
    window.setTimeout(() => setMeldung(''), 5000);
  };

  // Vollbild: echtes Vollbild, wo der Browser es kann – sonst füllt die Ansicht das Fenster (z. B. iPhone)
  const umschaltenVollbild = async () => {
    const el = huelle.current; if (!el) return;
    if (!vollbild) {
      setVollbild(true);
      try { if (el.requestFullscreen && !document.fullscreenElement) await el.requestFullscreen(); } catch { /* Fenster-Variante reicht */ }
    } else {
      setVollbild(false);
      try { if (document.fullscreenElement) await document.exitFullscreen(); } catch { /* ignorieren */ }
    }
  };
  useEffect(() => {
    if (!vollbild) return;
    const vorher = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const taste = (e: KeyboardEvent) => { if (e.key === 'Escape') setVollbild(false); };
    const raus = () => { if (!document.fullscreenElement) setVollbild(false); };
    window.addEventListener('keydown', taste); document.addEventListener('fullscreenchange', raus);
    return () => { document.body.style.overflow = vorher; window.removeEventListener('keydown', taste); document.removeEventListener('fullscreenchange', raus); };
  }, [vollbild]);

  const zeige3D = darstellung === '3d' && imBild;

  return (
    <div className="br-wrap">
      <div className="br-leiste-oben">
        <div className="br-segment" role="group" aria-label="Ansicht">
          <button type="button" aria-pressed={modus === 'kinder'} onClick={() => setModus('kinder')}>Für Kinder</button>
          <button type="button" aria-pressed={modus === 'eltern'} onClick={() => setModus('eltern')}>Für Eltern</button>
        </div>
        <button type="button" className="br-knopf" onClick={weiterschicken}>Zum Weiterschicken (Kinder-Ansicht)</button>
      </div>
      {meldung && <p className="br-meldung" role="status">{meldung}</p>}

      <div className="br-segment br-szenarien" role="group" aria-label="Wer isst den Burger?">
        {SZENARIEN.map(z => (
          <button key={z.id} type="button" aria-pressed={szenario === z.id} onClick={() => setSzenario(z.id)}>
            <span><i style={{ background: z.farbe }} /> {z.id === 'gesund-weizen' ? 'Ohne Zöliakie' : 'Zöliakie'}<small>{z.id === 'zoeliakie-glutenfrei' ? 'glutenfreies Brötchen' : 'Weizenbrötchen'}</small></span>
          </button>
        ))}
      </div>

      <div className="br-app">
        <div className={`br-huelle${vollbild ? ' vollbild' : ''}`} ref={huelle}>
        <div className="br-buehne" ref={buehne}>
          {/* Standbild: Fallback und Platzhalter, bis das 3D-Modell bereit ist */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="br-bild" src={bildPfad(szenario, schritt)} alt={`Schritt ${schritt + 1}: ${s.t}`}
            style={{ opacity: zeige3D && szeneBereit ? 0 : 1 }} />
          {zeige3D && (
            <Szene3D schritt={schritt} szenario={szenario} hinweis={hinweis}
              onZoom={a => { zoomAktiv.current = a; }} onBereit={() => setSzeneBereit(true)} onFehler={() => setDarstellung('bilder')} />
          )}
          <div className="br-story">
            {Array.from({ length: ANZAHL_SCHRITTE }, (_, i) => (
              <button key={i} type="button" aria-label={`Schritt ${i + 1}`} className={i === schritt ? 'aktiv' : ''} onClick={() => manuell(i)}>
                <span ref={el => { if (el) balken.current[i] = el; }} />
              </button>
            ))}
          </div>
        </div>
        {vollbild && (
          <div className="br-vb-text" aria-live="polite"><b>{s.t}</b> {s.k}</div>
        )}
          <nav className="br-steuerung" aria-label="Steuerung der Reise">
            <button type="button" aria-label="Schritt zurück" disabled={schritt === 0} onClick={() => manuell(schritt - 1)}><Pfeil /></button>
            <button type="button" className="br-play" aria-label={spielt ? 'Pause' : 'Abspielen'} onClick={abspielen}>
              {spielt ? <IconPause /> : <IconPlay />}<span>{spielt ? 'Pause' : 'Abspielen'}</span>
            </button>
            <button type="button" aria-label="Stopp" onClick={stopp}><IconStopp /></button>
            <span className="br-trenner" />
            <button type="button" aria-label="Schritt vor" disabled={schritt === ANZAHL_SCHRITTE - 1} onClick={() => manuell(schritt + 1)}><Pfeil r /></button>
            <span className="br-trenner" />
            <button type="button" aria-label={vollbild ? 'Vollbild beenden' : 'Vollbild'} onClick={umschaltenVollbild}><IconVollbild an={vollbild} /></button>
          </nav>
        </div>

        <article className={`br-karte${s.warn ? ' warn' : ''}`} aria-live="polite">
          <span className="br-nr">Schritt {schritt + 1} von {ANZAHL_SCHRITTE}</span>
          <h2>{s.t}</h2>
          <p className="br-kurz">{s.k}</p>
          {modus === 'eltern' && s.eltern && (
            <div className="br-eltern">
              <strong>Für Eltern</strong>
              <p>{s.eltern}</p>
              {s.quelle && (
                <div className="br-quelle"><EvidenzLabel typ={s.quelle.evidenz} /><a href={s.quelle.href} target="_blank" rel="noopener noreferrer">{s.quelle.label}</a></div>
              )}
            </div>
          )}
          <div className="br-kartenfuss">
            {darstellung === '3d' && <button type="button" className="br-knopf" onClick={() => setDarstellung('bilder')}>Ohne Animation ansehen</button>}
            {darstellung === 'bilder' && <button type="button" className="br-knopf" onClick={() => { setSzeneBereit(false); setDarstellung('3d'); }}>3D-Modell laden</button>}
          </div>
        </article>
      </div>
    </div>
  );
}
