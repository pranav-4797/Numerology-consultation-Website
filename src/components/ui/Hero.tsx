'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  showParticles?: boolean;
}

export default function Hero({ title, subtitle, ctaText, ctaLink, showParticles = true }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[70vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-text via-gray-900 to-text">
      {/* Pure CSS decorative background — zero mobile CLS or hydration layout shifts */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Static ambient glow orbs on mobile; gentle composited animation only on md+ */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-15" />

          {/* Floating Geometric Shapes — hidden purely via CSS on mobile so SSR/hydration match 100% */}
          <div className="hidden md:block">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -24, 0],
                  opacity: [0.12, 0.28, 0.12],
                }}
                transition={{
                  duration: 6 + i * 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.5,
                }}
                className="absolute w-3 h-3 border border-secondary/30 rounded-sm will-change-transform"
                style={{
                  top: `${15 + i * 15}%`,
                  left: `${10 + i * 15}%`,
                }}
              />
            ))}
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(15,118,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,118,110,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
      )}

      {/* LCP-optimized Hero Content: immediately painted at opacity: 1 with zero stagger delay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full mb-8">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-xs text-gray-200 font-medium tracking-wider uppercase">
              {t('hero.badge')}
            </span>
          </div>

          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            {title.split(' ').map((word, i) => (
              <span key={i} className={i % 3 === 1 ? 'text-secondary' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>

          {subtitle && (
            <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
              {subtitle}
            </p>
          )}

          {ctaText && ctaLink && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-sm sm:max-w-none mx-auto">
              <Link
                href={ctaLink}
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-gradient-to-r from-primary to-primary/90 text-white font-semibold rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/50 active:scale-98 transition-all min-h-[48px]"
              >
                <span>{ctaText}</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 active:scale-98 transition-all min-h-[48px]"
              >
                <span>{t('hero.exploreServices')}</span>
              </Link>
            </div>
          )}

          {/* Social Proof Trust Bar */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-10 text-xs sm:text-sm text-gray-200 font-medium">
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">★★★★★</span>
              <span><strong>4.9/5</strong> (700+ Seekers Guided)</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">🛡️</span>
              <span>100% Confidential Vedic Sessions</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="flex items-center gap-2">
              <span className="text-secondary">✨</span>
              <span>Authentic Certified Energy Science</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
