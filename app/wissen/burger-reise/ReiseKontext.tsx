'use client';

// Ansicht „Eltern“ oder „Kinder“ – über ?modus=kinder direkt verlinkbar (zum Weiterschicken).
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Modus = 'eltern' | 'kinder';
const Kontext = createContext<{ modus: Modus; setModus: (m: Modus) => void }>({ modus: 'eltern', setModus: () => {} });

export function ReiseKontext({ children }: { children: ReactNode }) {
  const [modus, setModusState] = useState<Modus>('eltern');
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (new URLSearchParams(window.location.search).get('modus') === 'kinder') setModusState('kinder');
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const setModus = (m: Modus) => {
    setModusState(m);
    const url = new URL(window.location.href);
    if (m === 'kinder') url.searchParams.set('modus', 'kinder'); else url.searchParams.delete('modus');
    window.history.replaceState(null, '', url);
  };
  return <Kontext.Provider value={{ modus, setModus }}>{children}</Kontext.Provider>;
}

export const useModus = () => useContext(Kontext);

// Inhalte, die nur Eltern sehen (z. B. Hintergrund für Eltern). Im HTML stehen sie trotzdem – für Suchmaschinen und Screenreader in der Eltern-Ansicht.
export function NurEltern({ children }: { children: ReactNode }) {
  const { modus } = useModus();
  return <div hidden={modus === 'kinder'}>{children}</div>;
}
