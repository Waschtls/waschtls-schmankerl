'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { istWeihnachtszeit } from '@/app/data/saison';

// Blendet Inhalte nach Ende der Weihnachtszeit aus – auch wenn die Seite vorher gebaut wurde.
export function NurInWeihnachtszeit({ children }: { children: ReactNode }) {
  const [sichtbar, setSichtbar] = useState(true);
  useEffect(() => { setSichtbar(istWeihnachtszeit()); }, []);
  return sichtbar ? <>{children}</> : null;
}

// Leiser Schneefall als Dekoration im Kopfbereich. Feste Werte statt Zufall,
// damit Server und Browser dasselbe rendern. Bei „Bewegung reduzieren“ steht der Schnee still.
const FLOCKEN = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 7) % 4),
  dauer: 9 + ((i * 13) % 9),
  verzoegerung: -((i * 29) % 17),
  drift: ((i * 11) % 30) - 15,
  opacity: 0.35 + ((i * 17) % 40) / 100,
}));

export function Schnee() {
  return (
    <NurInWeihnachtszeit>
      <div aria-hidden="true" className="schnee">
        {FLOCKEN.map((f, i) => (
          <span
            key={i}
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.dauer}s`,
              animationDelay: `${f.verzoegerung}s`,
              ['--drift' as string]: `${f.drift}px`,
            }}
          />
        ))}
      </div>
    </NurInWeihnachtszeit>
  );
}
