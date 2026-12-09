import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import { assetPath, siteConfig } from '@/data/siteConfig';
import { BookingProvider } from '@/components/BookingProvider';
import { BrandHeader } from '@/components/BrandHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { JsonLd, getGlobalSchemas } from '@/components/JsonLd';

const fraunces = localFont({
  src: './fonts/fraunces-latin.woff2',
  weight: '500 700',
  variable: '--font-fraunces',
  display: 'swap',
  preload: true,
});

const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-jakarta',
  display: 'swap',
  preload: true,
});

const devanagari = localFont({
  src: './fonts/noto-sans-devanagari.woff2',
  weight: '400 600',
  variable: '--font-devanagari',
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b2545',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia | Climate Reporting & Advisory',
    template: '%s',
  },
  description:
    'CA Rashmi Kathpal (CA, US CPA, CPA Australia) and her team in Model Town, Jalandhar—specializing in Climate Disclosure, Climate Reporting, US/Canadian/Australian accounting, Virtual CFO, and CA mentorship.',
  keywords: [
    'CA Rashmi Kathpal',
    'Chartered Accountant Jalandhar',
    'US CPA India',
    'CPA Australia',
    'Climate Disclosure',
    'Climate Reporting',
    'Sustainability Reporting',
    'Emissions Data',
    'Assurance Prep',
    'Virtual CFO',
    'Client Accounting',
    'Finance Operations',
    'Canadian Accounting Support',
    'CA Coaching Model Town Jalandhar',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.brandName,
    images: [
      {
        url: '/images/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'CA Rashmi Kathpal — Chartered Accountant, US CPA & CPA Australia Educator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-cover.png'],
  },
  other: siteConfig.gscVerification
    ? { 'google-site-verification': siteConfig.gscVerification }
    : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const globalSchemas = getGlobalSchemas();
  const hasGa = siteConfig.gaMeasurementId && !siteConfig.gaMeasurementId.includes('XXXX');

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <head>
        <link
          rel="icon"
          href={assetPath('/images/ca-rashmi-logo.png')}
          type="image/png"
        />
        {globalSchemas.map((schema, idx) => (
          <JsonLd key={idx} data={schema} />
        ))}
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <BookingProvider>
          <BrandHeader />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <MobileStickyBar />
        </BookingProvider>

        {hasGa && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.gaMeasurementId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
