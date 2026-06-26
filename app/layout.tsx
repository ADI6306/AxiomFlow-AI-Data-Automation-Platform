import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'AxiomFlow | AI Data Automation Platform',
  description: 'Automate ingestion, cleansing, governance, and activation with a next-gen AI data automation platform.',
  alternates: { canonical: 'https://axiomflow.example.com' },
  openGraph: {
    title: 'AxiomFlow | AI Data Automation Platform',
    description: 'Automate ingestion, cleansing, governance, and activation with a next-gen AI data automation platform.',
    url: 'https://axiomflow.example.com',
    type: 'website',
    images: [{ url: 'https://axiomflow.example.com/og-image.png' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AxiomFlow | AI Data Automation Platform',
    description: 'Automate ingestion, cleansing, governance, and activation with a next-gen AI data automation platform.'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'AxiomFlow',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              description: 'Next-gen AI data automation platform for modern teams.',
              offers: {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: '29'
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
