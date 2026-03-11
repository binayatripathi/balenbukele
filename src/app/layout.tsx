import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BalenTheBukele 🇳🇵🔥 | Nepal\'s Bukele',
  description: 'Tracking PM Balen Shah\'s transformation into Nepal\'s Bukele — anti-corruption, crypto, clean sweep. Fan movement.',
  openGraph: {
    title: 'BalenTheBukele — Nepal\'s Bukele Era Starts Now',
    description: 'Track the Bukele Similarity Meter, sign the petition, and demand full Bukele Mode from Nepal\'s new PM.',
    type: 'website',
  },
  keywords: ['Balen Shah', 'Nepal Bukele', 'BalenBukele', 'Nepal election 2026', 'Balen PM', 'RSP Nepal', 'crypto Nepal'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
