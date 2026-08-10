import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://furniture.solusisurabaya.com'),
  title: {
    default: 'SinarIndahTeknik — Premium Furniture & Interior',
    template: '%s — SinarIndahTeknik'
  },
  description: 'Discover refined furniture, lighting, and interior pieces designed to bring timeless character to modern spaces.',
  openGraph: {
    title: 'SinarIndahTeknik — Premium Furniture & Interior',
    description: 'Furniture made for refined spaces.',
    type: 'website',
    locale: 'id_ID'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
