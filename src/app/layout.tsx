import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Playfair_Display, Poppins } from 'next/font/google';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;
const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#0F766E',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Divya Urja | Numerology Consultation & Vastu Shastra Expert',
    template: '%s | Divya Urja',
  },
  description:
    'Book authentic Numerology consultation, Vastu Shastra audit, Name Correction, and Lo Shu Grid analysis in Akola, Pune, Mumbai & online across all of Maharashtra.',
  keywords: [
    'divya urja',
    'numerology consultation',
    'vastu shastra consultation',
    'name numerology correction',
    'loshu grid analysis',
    'numerologist in akola',
    'numerologist in pune',
    'numerologist in mumbai',
    'online numerologist maharashtra',
    'energized crystal bracelets',
  ],
  alternates: {
    canonical: SITE_URL,
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? { google: GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Divya Urja Numerology & Vastu Consultancy',
    title: 'Divya Urja | Numerology & Vastu Shastra Consultancy',
    description:
      'Authentic Numerology, Vastu Shastra, Name Correction, and energized spiritual remedies online across India.',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Divya Urja Numerology & Vastu Consultancy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divya Urja | Numerology & Vastu Shastra Guidance',
    description:
      'Expert Numerology, Vastu Shastra, Name Correction, and energized spiritual remedies.',
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  name: 'Divya Urja Numerology & Vastu Consultancy',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpg`,
  image: `${SITE_URL}/og-image.png`,
  description:
    'Numerology, Vastu Shastra, Crystal Therapy, Name Correction, and Energy Science Consultancy serving Akola, Pune, Mumbai, all 36 districts of Maharashtra, India & Worldwide online.',
  telephone: '+919822492488',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '18.5204',
    longitude: '73.8567',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '20:00',
    },
  ],
  areaServed: ['Akola', 'Pune', 'Mumbai', 'Nagpur', 'Nashik', 'Maharashtra', 'India'],
  knowsAbout: [
    'Numerology',
    'Vastu Shastra',
    'Loshu Grid Analysis',
    'Name Numerology Correction',
    'Crystal Remedies',
    'Mobile Numerology',
    'Energy Science',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Consultancy Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Numerology Consultation',
          description: 'Comprehensive Driver-Conductor, Loshu Grid & Name Correction audit.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Vastu Shastra Audit',
          description: 'Non-demolition elemental energy balancing for residential and commercial spaces.',
        },
      },
    ],
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Divya Urja',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/catalogue?search={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://firestore.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://firebaseinstallations.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://apis.google.com" crossOrigin="anonymous" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-poppins antialiased bg-background text-text">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="ga4-init" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              style: {
                fontFamily: 'var(--font-poppins)',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
