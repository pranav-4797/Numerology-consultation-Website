import type { Metadata } from 'next';
import CityLandingPage from '@/components/ui/CityLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const URL = `${SITE_URL}/numerologist-in-akola`;

export const metadata: Metadata = {
  title: { absolute: 'Numerologist in Akola | Vastu & Name Correction | Divya Urja' },
  description:
    'Consult Divya Urja for Numerology, Name Correction, Lo Shu Grid & non-demolition Vastu Shastra across Akola, Akot & Vidarbha. Available in Marathi, Hindi & English.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Numerologist in Akola | Divya Urja',
    description:
      'Trusted Numerology, Name Correction & Vastu consultation in Akola, Akot & Vidarbha — online & personalized PDF reports.',
    url: URL,
    type: 'website',
  },
};

export default function NumerologistInAkolaPage() {
  return (
    <CityLandingPage
      config={{
        slug: 'numerologist-in-akola',
        badge: 'Akola • Akot • Vidarbha',
        h1Prefix: 'Numerologist & Vastu Expert in',
        h1Highlight: 'Akola',
        subtitle:
          'Personalized Numerology, Name Correction, Lo Shu Grid Analysis, Mobile Number Selection, and Non-Demolition Vastu Shastra guidance in Marathi, Hindi & English.',
        introHeading: 'Authentic Numerology & Vastu Guidance for Akola & Vidarbha Families',
        introParagraphs: [
          'Divya Urja serves individuals, families, students, and business owners across Akola city, Akot, Telhara, Balapur, Murtizapur, and neighboring Vidarbha districts. Every consultation combines Driver-Conductor (Moolank-Bhagyank) analysis, Chaldean name vibration, Lo Shu & Vedic grids, and practical remedies tailored to your real goals.',
          'Whether you want to select an auspicious business or baby name, resolve repeated obstacles in career or marriage, check your mobile or vehicle number, or balance home/shop energy without breaking walls, you receive clear step-by-step guidance over call/video along with a structured PDF report.',
        ],
        serviceName: 'Numerology & Vastu Consultation in Akola',
        areaName: 'Akola',
        nearbyAreas: [
          'Akola City',
          'Akot',
          'Telhara',
          'Balapur',
          'Murtizapur',
          'Patur',
          'Barshitakli',
          'Amravati',
          'Buldhana',
          'Washim',
          'Yavatmal',
          'Nagpur',
          'Pune',
          'Mumbai',
        ],
        highlights: [
          {
            title: 'Moolank & Bhagyank Audit',
            desc: 'Complete birth date chart decoding strengths, timing, career direction, and relationship compatibility.',
          },
          {
            title: 'Name & Business Spelling',
            desc: 'Chaldean compound number alignment for personal names, newborns, shops, and brand names.',
          },
          {
            title: 'Mobile & Vehicle Numbers',
            desc: 'Select supportive phone digits, flat numbers, and vehicle plates aligned with friendly planets.',
          },
          {
            title: 'Non-Demolition Vastu',
            desc: 'Practical directional remedies for Akola homes, apartments, clinics, shops, and offices.',
          },
          {
            title: 'Detailed PDF Report',
            desc: 'Structured written consultation report covering lucky colors, dates, remedies, and Personal Year.',
          },
          {
            title: 'Marathi, Hindi & English',
            desc: 'Clear consultation in the language you are most comfortable with across Vidarbha & Maharashtra.',
          },
        ],
        faqs: [
          {
            question: 'How do I book a numerology consultation in Akola or Akot?',
            answer:
              'Tap "Book Consultation" on divyaurja.in/book, choose your service, enter your date of birth and contact details, or message us directly on WhatsApp (+91 98224 92488) to confirm a suitable slot.',
          },
          {
            question: 'Do you offer consultations in Marathi?',
            answer:
              'Yes. Divya Urja conducts numerology and Vastu consultations in Marathi, Hindi, and English so you can understand every chart insight and remedy comfortably.',
          },
          {
            question: 'Are Vastu remedies done without demolition?',
            answer:
              'Yes. Our focus is on practical, non-demolition elemental balancing, direction alignment, color therapy, and energized remedies tailored to homes and commercial spaces.',
          },
          {
            question: 'Can I order energized crystal bracelets or yantras to Akola?',
            answer:
              'Yes. All spiritual products in our catalogue ship across Akola, Akot, Pune, Mumbai, and all of India with standard ₹100 delivery charges.',
          },
        ],
        ctaText: 'Book Akola Consultation',
        whatsappMessage: 'Namaste Divya Urja, I am from Akola/Vidarbha and would like to book a Numerology/Vastu consultation.',
      }}
    />
  );
}
