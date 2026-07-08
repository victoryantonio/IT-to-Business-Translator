import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'BizTranslate AI | IT to Strategic Business Communication',
  description: 'Transform technical IT logs, metrics, and system alerts into clear, strategic executive communication using advanced AI.',
  keywords: ['IT Translator', 'Business Communication', 'Tech to Executive', 'A/B Testing Report', 'System Alert Translation', 'Executive Summary AI', 'Strategic Reporting'],
  authors: [{ name: 'Antonio Victory' }],
  openGraph: {
    title: 'BizTranslate AI | Bridging Tech & Management',
    description: 'The ultimate tool for IT professionals to communicate value and impact to executive stakeholders.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BizTranslate AI',
    description: 'Transform technical logs into strategic business insights.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={inter.variable}>
      <body suppressHydrationWarning className="antialiased">
        {children}
        <Script 
          src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
