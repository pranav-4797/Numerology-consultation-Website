import type { Metadata } from 'next';
import CityLandingPage from '@/components/ui/CityLandingPage';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
const URL = `${SITE_URL}/numerologist-in-pune`;

export const metadata: Metadata = {
  title: { absolute: 'Numerologist in Pune | Name Correction & Lo Shu | Divya Urja' },
  description:
    'Book authentic Numerology consultation in Pune & PCMC — Name Correction, Career Guidance, Mobile Numerology, Marriage Compatibility & Vastu by Divya Urja.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Numerologist in Pune | Divya Urja',
    description:
      'Expert Numerology, Name Correction, Lo Shu Grid & Vastu consultation for Pune & PCMC professionals and families.',
    url: URL,
    type: 'website',
  },
};

export default function NumerologistInPunePage() {
  return (
    <CityLandingPage
      config={{
        slug: 'numerologist-in-pune',
        badge: 'Pune • PCMC • Maharashtra',
        h1Prefix: 'Numerologist & Energy Consultant in',
        h1Highlight: 'Pune',
        subtitle:
          'Clarity for IT professionals, entrepreneurs, students, and families across Pune & Pimpri-Chinchwad through Numerology, Name Correction, Lo Shu Grid & Vastu.',
        introHeading: 'Practical Numerology Consultations Designed for Pune & PCMC',
        introParagraphs: [
          'From Kothrud, Baner, Wakad, and Hinjewadi to Hadapsar, Koregaon Park, Camp, and Pimpri-Chinchwad, Pune clients consult Divya Urja for career transitions, startup brand naming, marriage compatibility, baby naming, and residential/flat Vastu guidance.',
          'Rather than vague predictions, every session gives you a structured breakdown of your birth numbers, Chaldean name vibration, missing Lo Shu energies, Personal Year cycle, and simple actionable remedies delivered with a clean PDF report.',
        ],
        serviceName: 'Numerology Consultation in Pune',
        areaName: 'Pune',
        nearbyAreas: [
          'Kothrud',
          'Baner',
          'Wakad',
          'Hinjewadi',
          'Pimpri-Chinchwad',
          'Aundh',
          'Hadapsar',
          'Kharadi',
          'Viman Nagar',
          'Camp',
          'Shivajinagar',
          'Akola',
          'Mumbai',
          'Nashik',
        ],
        highlights: [
          {
            title: 'Career & Job Change Timing',
            desc: 'Analyze Personal Year and friendly planetary cycles to plan job switches, promotions, or higher studies.',
          },
          {
            title: 'Startup & Brand Naming',
            desc: 'Chaldean vibration audits for Pune startups, agencies, clinics, cafés, and LLP/Pvt Ltd company names.',
          },
          {
            title: 'Marriage & Relationship Match',
            desc: 'Driver-Conductor compatibility review to understand harmony, communication, and remedies.',
          },
          {
            title: 'Lucky Mobile & Flat Number',
            desc: 'Check flat numbers in high-rise Pune societies and choose lucky mobile digits before buying.',
          },
          {
            title: 'Energized Remedies Store',
            desc: 'Curated Pyrite, Tiger Eye, Rudraksha, and Yantras delivered across Pune & PCMC.',
          },
          {
            title: 'Flexible Online Slots',
            desc: 'Evening & weekend consultation slots suited for busy working professionals in Pune.',
          },
        ],
        faqs: [
          {
            question: 'Do you provide online numerology consultations for Pune & PCMC?',
            answer:
              'Yes. Working professionals across Kothrud, Baner, Wakad, Hinjewadi, Hadapsar, and PCMC can book convenient phone or video consultations and receive a detailed PDF report.',
          },
          {
            question: 'Can you check a startup or business name before registration?',
            answer:
              'Yes. We review spelling variations using Chaldean compound numbers aligned with the founder’s Moolank and Bhagyank so your brand launches with supportive vibrations.',
          },
          {
            question: 'How long does a consultation take to confirm?',
            answer:
              'Once you submit your booking at divyaurja.in/book or message us on WhatsApp, our team confirms your consultation slot directly on WhatsApp/phone.',
          },
          {
            question: 'Which languages are supported?',
            answer:
              'Consultations are available in English, Hindi, and Marathi based on your preference.',
          },
        ],
        ctaText: 'Book Pune Consultation',
        whatsappMessage: 'Namaste Divya Urja, I am from Pune and would like to book a Numerology consultation.',
      }}
    />
  );
}
