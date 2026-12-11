import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

// Schrift lokal ausliefern (Datenschutz: keine Anfragen an Google-Server, vgl. LG München I, 20.01.2022)
const inter = localFont({
  // Latin-Teilmenge enthält ä, ö, ü und ß
  src: [{ path: './fonts/inter-latin-wght-normal.woff2', weight: '100 900', style: 'normal' }],
  variable: '--font-inter',
  display: 'swap',
});

const BASE_URL = 'https://www.waschtls-schmankerl.de';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Waschtls Schmankerl – Glutenfreie Rezepte für Familien",
    template: "%s | Waschtls Schmankerl",
  },
  description:
    'Glutenfreie Rezepte und ehrliche Tipps von einer Augsburger Familie mit Zöliakie. Bayerisch bodenständig – vom Schnitzel bis zu den Kässpatzen, alles ohne Gluten.',
  keywords: [
    'glutenfrei', 'Zöliakie', 'Kinder', 'Rezepte', 'Augsburg', 'bayerisch',
    'glutenfreie Ernährung', 'Zöliakie Kinder', 'glutenfreie Rezepte Familie',
    'glutenfrei kochen', 'Zöliakie Rezepte', 'glutenfrei backen',
  ],
  authors: [{ name: 'Waschtl', url: BASE_URL }],
  creator: "Waschtls Schmankerl",
  publisher: "Waschtls Schmankerl",
  openGraph: {
    siteName: "Waschtls Schmankerl",
    type: 'website',
    locale: 'de_DE',
    // url wird NICHT global gesetzt – jede Seite erbt ihren eigenen Pfad via metadataBase
    title: "Waschtls Schmankerl – Glutenfreie Rezepte für Familien",
    description: 'Glutenfreie Rezepte und ehrliche Tipps von einer Augsburger Familie mit Zöliakie.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Waschtls Schmankerl – Glutenfreie Rezepte für Familien",
    description: 'Glutenfreie Rezepte und ehrliche Tipps von einer Augsburger Familie mit Zöliakie.',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  // alternates.canonical wird NICHT global gesetzt – jede Seite definiert ihre eigene canonical via metadata.
  // Eine globale canonical auf BASE_URL würde alle Unterseiten als Duplikate der Startseite markieren.
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <body>
        <a href="#main-content" className="skip-link">Zum Inhalt springen</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
