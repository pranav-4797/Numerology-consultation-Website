import type { Metadata } from 'next';
import CityLandingPage from '@/components/ui/CityLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const URL = `${SITE_URL}/vastu-consultant-in-pune`;

export const metadata: Metadata = {
  title: { absolute: 'Vastu Consultant in Pune | Non-Demolition Remedies | Divya Urja' },
  description:
    'Non-demolition Vastu Shastra audits for flats, homes, offices & factories in Pune, Akola, Mumbai & across Maharashtra. Book Divya Urja online today.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Vastu Consultant in Pune | Divya Urja',
    description:
      'Practical non-demolition Vastu Shastra consultation for homes, apartments, offices & factories across Pune & Maharashtra.',
    url: URL,
    type: 'website',
  },
};

export default function VastuConsultantInPunePage() {
  return (
    <CityLandingPage
      config={{
        slug: 'vastu-consultant-in-pune',
        badge: 'Non-Demolition Vastu • Pune, Akola & Mumbai',
        h1Prefix: 'Vastu Shastra Consultant in',
        h1Highlight: 'Pune',
        subtitle:
          'Balance the 5 elements of your flat, bungalow, office, shop, or factory without breaking walls — serving Pune, Akola, Mumbai & all of Maharashtra.',
        introHeading: 'Practical, Non-Demolition Vastu Audits That Fit Modern Homes',
        introParagraphs: [
          'Most modern flats and rented offices in Pune, Mumbai, and Akola cannot undergo structural demolition. Divya Urja specializes in practical elemental balancing using directional analysis, color alignment, lighting, and targeted energized remedies.',
          'Simply share your floor plan (or rough directional sketch) during your consultation to uncover root energy blockages affecting peace, finances, sleep, health, or business flow.',
        ],
        serviceName: 'Non-Demolition Vastu Shastra Consultation',
        areaName: 'Pune & Maharashtra',
        nearbyAreas: [
          'Pune & PCMC',
          'Akola & Akot',
          'Mumbai & Thane',
          'Navi Mumbai',
          'Nagpur',
          'Nashik',
          'Kolhapur',
          'Solapur',
          'Chhatrapati Sambhajinagar',
          'Amravati',
          'Satara',
          'Sangli',
        ],
        highlights: [
          {
            title: 'Flat & Apartment Vastu',
            desc: 'Pre-purchase floor plan checks and energy balancing for 1BHK, 2BHK, 3BHK, and duplex homes.',
          },
          {
            title: 'Office, Shop & Factory Vastu',
            desc: 'Cash-flow, cabin placement, entrance direction, and staff seating optimization for commercial growth.',
          },
          {
            title: 'No Structural Demolition',
            desc: 'Practical, budget-conscious remedies suitable for both owned and rented properties.',
          },
          {
            title: 'Main Door, Kitchen & Toilet Checks',
            desc: 'Clear solutions for South-facing entrances, North-East toilets, and South-East bedroom challenges.',
          },
          {
            title: 'Numerology + Vastu Synergy',
            desc: 'Combine house/flat number numerology with directional energy balancing for stronger results.',
          },
          {
            title: 'Online Floor Plan Audit',
            desc: 'Fast remote floor plan evaluation across all 36 districts of Maharashtra.',
          },
        ],
        faqs: [
          {
            question: 'Do I need to demolish walls to fix Vastu dosh?',
            answer:
              'No. Divya Urja focuses on non-demolition remedies such as directional balancing, color adjustments, element corrections, and placement changes.',
          },
          {
            question: 'Can you review a flat floor plan before I buy it?',
            answer:
              'Yes — pre-purchase floor plan Vastu checks are one of the smartest ways to pick a supportive flat or office in Pune, Mumbai, or Akola.',
          },
          {
            question: 'How do I share my floor plan for an online audit?',
            answer:
              'After booking at divyaurja.in/book, you can share a clear photo or PDF of your floor plan along with North direction on WhatsApp (+91 98224 92488).',
          },
          {
            question: 'Do you cover cities outside Pune?',
            answer:
              'Yes — our base hubs are Akola, Pune, and Mumbai, and we consult online across all 36 districts of Maharashtra and worldwide.',
          },
        ],
        ctaText: 'Book Vastu Audit',
        whatsappMessage: 'Namaste Divya Urja, I would like to book a non-demolition Vastu Shastra audit for my property.',
      }}
    />
  );
}
