import type { Metadata } from 'next';
import CityLandingPage from '@/components/ui/CityLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const URL = `${SITE_URL}/numerologist-in-mumbai`;

export const metadata: Metadata = {
  title: { absolute: 'Numerologist in Mumbai | Business, Name & Vastu | Divya Urja' },
  description:
    'Consult Divya Urja across Mumbai, Thane & Navi Mumbai for Business Name Numerology, Career Guidance, Mobile Numerology & Non-Demolition Vastu remedies.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Numerologist in Mumbai | Divya Urja',
    description:
      'Authentic Numerology, Name Correction & Vastu guidance for Mumbai, Thane & Navi Mumbai.',
    url: URL,
    type: 'website',
  },
};

export default function NumerologistInMumbaiPage() {
  return (
    <CityLandingPage
      config={{
        slug: 'numerologist-in-mumbai',
        badge: 'Mumbai • Thane • Navi Mumbai',
        h1Prefix: 'Numerologist & Vastu Consultant in',
        h1Highlight: 'Mumbai',
        subtitle:
          'Fast, practical Numerology, Brand Name Correction, Flat Vastu & Mobile Number audits for Mumbai, Thane, Kalyan-Dombivli, and Navi Mumbai.',
        introHeading: 'Focused Numerology & Apartment Vastu for Mumbai’s Fast Pace',
        introParagraphs: [
          'Mumbai clients reach out to Divya Urja for high-stakes business naming, film/creative name spelling alignment, job/finance timing, marriage compatibility, and compact apartment Vastu balancing — all without structural demolition.',
          'Online video/phone sessions save hours of Mumbai commute while delivering a personalized, actionable PDF consultation report in English, Hindi, or Marathi.',
        ],
        serviceName: 'Numerology & Vastu Consultation in Mumbai',
        areaName: 'Mumbai',
        nearbyAreas: [
          'Andheri',
          'Bandra',
          'Dadar',
          'Borivali',
          'Malad',
          'Powai',
          'Thane',
          'Navi Mumbai',
          'Vashi',
          'Kalyan-Dombivli',
          'Panvel',
          'Palghar',
          'Pune',
          'Akola',
        ],
        highlights: [
          {
            title: 'Business & Brand Alignment',
            desc: 'Optimize business names, trading brands, Instagram handles, and launch dates using Chaldean science.',
          },
          {
            title: 'Compact Flat Vastu',
            desc: 'Non-demolition remedies tailored for 1BHK, 2BHK, and high-rise apartments in Mumbai & Thane.',
          },
          {
            title: 'Mobile Number Selection',
            desc: 'Attract better business leads and communication clarity by aligning phone digits with your birth chart.',
          },
          {
            title: 'Personal & Baby Name Correction',
            desc: 'Balanced name vibrations for children, professionals, and creative artists without legal hassle.',
          },
          {
            title: 'Lo Shu & Vedic Grid Audit',
            desc: 'Identify missing planetary numbers, active planes, and practical daily balancing habits.',
          },
          {
            title: 'Fast India-Wide Delivery',
            desc: 'Energized bracelets, crystals, and Yantras shipped safely across Mumbai, Thane & Navi Mumbai.',
          },
        ],
        faqs: [
          {
            question: 'How does an online consultation work for Mumbai & Thane clients?',
            answer:
              'Book at divyaurja.in/book with your date of birth and focus area. Our consultant connects via phone or video call at your confirmed slot and shares a detailed PDF report.',
          },
          {
            question: 'Can Vastu remedies work in rented Mumbai apartments?',
            answer:
              'Yes. We recommend non-demolition, landlord-friendly placement, color, and elemental energy remedies that work even in rented homes and compact offices.',
          },
          {
            question: 'Do you help with both personal and company name corrections?',
            answer:
              'Yes — we analyze personal names, baby names, startup brands, shops, and partner compatibility using Chaldean compound numbers.',
          },
          {
            question: 'Can I speak in Marathi or Hindi?',
            answer:
              'Yes, consultations are comfortably available in Marathi, Hindi, and English.',
          },
        ],
        ctaText: 'Book Mumbai Consultation',
        whatsappMessage: 'Namaste Divya Urja, I am from Mumbai/Thane and would like to book a Numerology/Vastu consultation.',
      }}
    />
  );
}
