import type { Metadata } from 'next';
import CityLandingPage from '@/components/ui/CityLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const URL = `${SITE_URL}/online-numerology-consultation-maharashtra`;

export const metadata: Metadata = {
  title: { absolute: 'Online Numerology Consultation Maharashtra | Divya Urja' },
  description:
    'Online Numerology & Vastu consultation across all 36 districts of Maharashtra — Akola, Pune, Mumbai, Nagpur, Nashik, Kolhapur & more in Marathi, Hindi & English.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Online Numerology Consultation Across Maharashtra | Divya Urja',
    description:
      'Personalized Numerology, Name Correction, Lo Shu Grid & Vastu consultations across all 36 districts of Maharashtra.',
    url: URL,
    type: 'website',
  },
};

export default function OnlineMaharashtraPage() {
  return (
    <CityLandingPage
      config={{
        slug: 'online-numerology-consultation-maharashtra',
        badge: 'All 36 Districts • Maharashtra',
        h1Prefix: 'Online Numerology & Vastu Across',
        h1Highlight: 'Maharashtra',
        subtitle:
          'Trusted from Akola, Pune & Mumbai to every district of Maharashtra — clear guidance, PDF consultation reports, and remedies in Marathi, Hindi & English.',
        introHeading: 'One Trusted Consultancy Serving Every District of Maharashtra',
        introParagraphs: [
          'With base cities in Akola, Pune, and Mumbai, Divya Urja connects with clients across Vidarbha, Marathwada, Konkan, Western Maharashtra, and North Maharashtra via convenient phone/video consultations.',
          'Whether you are searching for career clarity, baby naming, business name spelling correction, mobile number selection, marriage compatibility, or non-demolition Vastu remedies, every session is private, practical, and backed by structured PDF documentation.',
        ],
        serviceName: 'Online Numerology & Vastu Consultation Maharashtra',
        areaName: 'Maharashtra',
        nearbyAreas: [
          'Akola', 'Pune', 'Mumbai', 'Nagpur', 'Nashik', 'Thane', 'Chhatrapati Sambhajinagar',
          'Amravati', 'Solapur', 'Kolhapur', 'Nanded', 'Sangli', 'Jalgaon', 'Latur', 'Dhule',
          'Ahilyanagar', 'Chandrapur', 'Parbhani', 'Jalna', 'Satara', 'Beed', 'Yavatmal',
          'Gondia', 'Buldhana', 'Washim', 'Wardha', 'Bhandara', 'Gadchiroli', 'Hingoli',
          'Dharashiv', 'Nandurbar', 'Palghar', 'Ratnagiri', 'Sindhudurg', 'Raigad',
        ],
        highlights: [
          {
            title: 'Full Birth Chart & Grid Audit',
            desc: 'Moolank, Bhagyank, Kua, Lo Shu Grid, Vedic Grid, and Personal Year timing insights.',
          },
          {
            title: 'Chaldean Name Correction',
            desc: 'Tailored name adjustments for individuals, newborns, startups, shops, and creators.',
          },
          {
            title: 'Mobile, Vehicle & House Checks',
            desc: 'Align everyday numbers with your friendly planets for smoother flow and growth.',
          },
          {
            title: 'Non-Demolition Vastu',
            desc: 'Online floor plan analysis for homes, flats, shops, clinics, and offices anywhere in Maharashtra.',
          },
          {
            title: 'Pan-Maharashtra Store Shipping',
            desc: 'Order authentic crystal bracelets, Rudraksha, and Yantras delivered to your pincode.',
          },
          {
            title: '3 Languages Supported',
            desc: 'Consultations delivered comfortably in Marathi (मराठी), Hindi (हिन्दी), and English.',
          },
        ],
        faqs: [
          {
            question: 'Which cities in Maharashtra do you serve?',
            answer:
              'We serve all 36 districts online — including Akola, Pune, Mumbai, Nagpur, Nashik, Thane, Kolhapur, Solapur, Chhatrapati Sambhajinagar, Amravati, Sangli, Satara, Latur, Nanded, Jalgaon, and more.',
          },
          {
            question: 'Do you consult in Marathi?',
            answer:
              'Yes — Marathi, Hindi, and English are all supported for both phone/video consultations and remedy explanations.',
          },
          {
            question: 'How do I get started?',
            answer:
              'Tap "Book Consultation" at divyaurja.in/book or send us a WhatsApp message on +91 98224 92488 with your preferred service and language.',
          },
          {
            question: 'Do you ship spiritual products across Maharashtra?',
            answer:
              'Yes, energized bracelets, crystals, Rudraksha, and Yantras ship across every district in Maharashtra and India for a flat ₹100 standard delivery fee.',
          },
        ],
        ctaText: 'Book Online Consultation',
        whatsappMessage: 'Namaste Divya Urja, I would like to book an online Numerology/Vastu consultation in Maharashtra.',
      }}
    />
  );
}
