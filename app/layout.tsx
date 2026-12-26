import type { ReactNode } from 'react';
import Link from 'next/link';
import { Poppins, Unbounded } from 'next/font/google';
import { FundBadge } from '@/components/Fund';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import './polish.css';

const body = Poppins({ subsets: ['latin'], weight: ['400', '600'], variable: '--body' });
const display = Unbounded({ subsets: ['latin'], weight: ['700'], variable: '--display' });

export const metadata = {
  metadataBase: new URL('https://www.webcircuituk.com'),
  title: { default: 'webCircuitUK | Web design in Clevedon and Bristol', template: '%s | webCircuitUK' },
  description: 'Websites built in Clevedon for businesses across North Somerset and Bristol. Free demo and free hosting.',
  openGraph: { type: 'website', locale: 'en_GB', siteName: 'webCircuitUK' },
};

// Tells search engines who and where you are.
const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'webCircuitUK',
  url: 'https://www.webcircuituk.com',
  logo: 'https://www.webcircuituk.com/logo.jpg',
  address: { '@type': 'PostalAddress', addressLocality: 'Clevedon', addressCountry: 'GB' },
  areaServed: ['Clevedon', 'North Somerset', 'Bristol'],
  sameAs: ['https://www.facebook.com/webcircuituk/'],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${body.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
        <header>
          <Link href="/" className="brand"><img src="/logo.jpg" alt="" />web<b>Circuit</b>UK</Link>
          <nav><Link href="/services">Services</Link><Link href="/showcase">Our work</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/pay-it-forward">Pay it forward</Link><Link href="/contact">Contact</Link></nav>
        </header>
        <main id="content">{children}</main>
        <a className="cta-bar" href="https://www.facebook.com/webcircuituk/" target="_blank" rel="noopener noreferrer">Get your free demo</a>
        <footer>
          <FundBadge />
          <span>© {new Date().getFullYear()} webCircuitUK, Clevedon</span>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/refunds">Refunds</Link>
          <Link href="/legal/privacy">Privacy</Link>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
