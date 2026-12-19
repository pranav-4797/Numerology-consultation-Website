import type { Metadata } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Special & Festive Offers on Crystals, Yantras & Consultations',
  description:
    'Discover limited-time festive discounts on energized crystal bracelets, Shree Yantra, Rudraksha, and Numerology & Vastu consultations at Divya Urja.',
  alternates: {
    canonical: `${SITE_URL}/offers`,
  },
  openGraph: {
    title: 'Special & Festive Offers | Divya Urja',
    description:
      'Limited-time discounts on energized spiritual remedies and Numerology/Vastu consultations.',
    url: `${SITE_URL}/offers`,
    type: 'website',
  },
};

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
