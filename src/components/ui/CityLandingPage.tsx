import Link from 'next/link';
import {
  MapPin,
  Phone,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  BookOpen,
  MessageCircle,
  Globe,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityLandingConfig {
  slug: string;
  badge: string;
  h1Prefix: string;
  h1Highlight: string;
  subtitle: string;
  introHeading: string;
  introParagraphs: string[];
  serviceName: string;
  areaName: string;
  nearbyAreas: string[];
  highlights: { title: string; desc: string }[];
  faqs: CityFaq[];
  ctaText: string;
  whatsappMessage: string;
}

const SIBLING_LINKS = [
  { href: '/numerologist-in-akola', label: 'Akola' },
  { href: '/numerologist-in-pune', label: 'Pune' },
  { href: '/numerologist-in-mumbai', label: 'Mumbai' },
  { href: '/vastu-consultant-in-pune', label: 'Vastu Pune' },
  { href: '/online-numerology-consultation-maharashtra', label: 'All Maharashtra' },
];

export default function CityLandingPage({ config }: { config: CityLandingConfig }) {
  const canonicalUrl = `${SITE_URL}/${config.slug}`;
  const waUrl = `https://wa.me/919822492488?text=${encodeURIComponent(config.whatsappMessage)}`;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: config.serviceName,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Divya Urja Numerology & Vastu Consultancy',
      url: SITE_URL,
      telephone: '+919822492488',
    },
    areaServed: [config.areaName, 'Akola', 'Pune', 'Mumbai', 'Maharashtra', 'India'],
    url: canonicalUrl,
    description: config.subtitle,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: config.serviceName, item: canonicalUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Mobile-first Compact Hero */}
      <section className="relative py-14 sm:py-24 bg-gradient-to-br from-text via-gray-900 to-teal-950 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/35 text-secondary text-xs font-bold uppercase tracking-wider mb-5">
            <MapPin className="w-3.5 h-3.5" />
            <span>{config.badge}</span>
          </div>

          <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            {config.h1Prefix}{' '}
            <span className="text-secondary">{config.h1Highlight}</span>
          </h1>

          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed mb-8">
            {config.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
            <Link
              href="/book"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-teal-700 text-white font-bold rounded-xl shadow-lg hover:opacity-95 transition-all text-sm sm:text-base"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span>{config.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all text-sm sm:text-base"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-secondary" /> English • हिन्दी • मराठी
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" /> Private & Confidential
            </span>
            <a href="tel:+919822492488" className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="w-3.5 h-3.5 text-secondary" /> +91 98224 92488
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Intro */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-text">
              {config.introHeading}
            </h2>
            {config.introParagraphs.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-text/75 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Core Services Grid */}
          <div>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-text mb-6 text-center">
              What You Get With Divya Urja
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {config.highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col gap-2"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <h3 className="font-bold text-sm sm:text-base text-text">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-text/65 leading-relaxed pl-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Areas Served */}
          <div className="bg-gradient-to-br from-teal-50/70 to-amber-50/50 border border-primary/15 rounded-2xl p-6 sm:p-8">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-text mb-3">
              Areas We Serve Across {config.areaName} & Maharashtra
            </h2>
            <p className="text-xs sm:text-sm text-text/70 mb-4">
              Online video/phone consultations with detailed PDF reports are available across every district of Maharashtra and worldwide.
            </p>
            <div className="flex flex-wrap gap-2">
              {config.nearbyAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1.5 bg-white border border-primary/15 rounded-full text-xs font-medium text-text/80 shadow-2xs"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Internal Navigation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/services"
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-primary/40 transition-all flex items-center justify-between gap-3"
            >
              <div>
                <h3 className="font-bold text-sm text-text">Explore Services</h3>
                <p className="text-xs text-text/60 mt-0.5">Fees & consultation details</p>
              </div>
              <Sparkles className="w-5 h-5 text-primary shrink-0" />
            </Link>
            <Link
              href="/catalogue"
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-primary/40 transition-all flex items-center justify-between gap-3"
            >
              <div>
                <h3 className="font-bold text-sm text-text">Sacred Store</h3>
                <p className="text-xs text-text/60 mt-0.5">Bracelets, Yantras & Crystals</p>
              </div>
              <ShoppingBag className="w-5 h-5 text-amber-600 shrink-0" />
            </Link>
            <Link
              href="/blog"
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:border-primary/40 transition-all flex items-center justify-between gap-3"
            >
              <div>
                <h3 className="font-bold text-sm text-text">Read Guides</h3>
                <p className="text-xs text-text/60 mt-0.5">Numerology & Vastu articles</p>
              </div>
              <BookOpen className="w-5 h-5 text-teal-700 shrink-0" />
            </Link>
          </div>

          {/* Visible FAQ Accordion (Matches FAQPage JSON-LD 100%) */}
          <div>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-text mb-5">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {config.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-2xs"
                >
                  <summary className="min-h-[52px] px-5 py-4 flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-text">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-primary shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-4 text-xs sm:text-sm text-text/75 leading-relaxed border-t border-gray-100 pt-3">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Other Maharashtra Cities */}
          <div className="border-t border-gray-200/80 pt-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text/50 mb-3 text-center">
              Divya Urja Across Maharashtra
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SIBLING_LINKS.filter((l) => l.href !== `/${config.slug}`).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-text/75 hover:border-primary hover:text-primary transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
