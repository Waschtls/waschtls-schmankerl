'use client';

// Lädt three.js und die 3D-Szene. Wird nur im Browser und erst bei Bedarf geladen (next/dynamic, ssr: false).
import { useEffect, useRef } from 'react';
import { starteSzene } from './szene';
import type { Szenario } from './inhalt';

type Hinweis = { h: string; h2?: string; warn?: boolean };
type Steuerung = { setZustand: (z: { schritt?: number; szenario?: Szenario; hinweis?: Hinweis }) => void; destroy: () => void };

export default function Szene3D({ schritt, szenario, hinweis, onZoom, onBereit, onFehler }: {
  schritt: number; szenario: Szenario; hinweis: Hinweis;
  onZoom: (aktiv: boolean) => void; onBereit: () => void; onFehler: () => void;
}) {
  const flaeche = useRef<HTMLDivElement>(null);
  const szene = useRef<Steuerung | null>(null);
  const zoomRef = useRef(onZoom);
  useEffect(() => { zoomRef.current = onZoom; });

  useEffect(() => {
    if (!flaeche.current) return;
    try {
      szene.current = starteSzene(flaeche.current, { onZoom: (a: boolean) => zoomRef.current(a) }) as Steuerung;
      onBereit();
    } catch {
      onFehler();
    }
    return () => { szene.current?.destroy(); szene.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { szene.current?.setZustand({ schritt, szenario, hinweis }); }, [schritt, szenario, hinweis]);

  return <div ref={flaeche} className="br-szene-flaeche" />;
}
