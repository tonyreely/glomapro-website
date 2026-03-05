import type { Metadata } from 'next';
import { Manrope, Rubik, Roboto } from 'next/font/google';
import { LenisProvider } from '@/lib/lenis-provider';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '700', '800'],
  display: 'swap',
});

const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik',
  weight: ['400', '500', '700', '800'],
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gloma Pro - Digital Marketing Agency',
  description: 'Crește vânzările fără stresul de a ghici ce reclame funcționează. Campanii video cu un singur scop: să-ți aducă clienți noi.',
  openGraph: {
    title: 'Gloma Pro - Digital Marketing Agency',
    description: 'Campanii video care vând. Rezultate măsurabile.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${manrope.variable} ${rubik.variable} ${roboto.variable}`}>
      <body className="antialiased">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
