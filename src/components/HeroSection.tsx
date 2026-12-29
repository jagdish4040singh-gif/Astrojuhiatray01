import { ArrowRight } from 'lucide-react';
import { CHANNEL_PROFILE } from '../data/dailyContent';
import type { Language } from '../types/astrology';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (href: string) => void;
}

const TRUST_ITEMS = [
  {
    title: { hi: '2.71K+ सदस्य', en: '2.71K+ Subscribers' },
    sub: { hi: 'YouTube परिवार', en: 'Official community' },
  },
  {
    title: { hi: '202+ वीडियो', en: '202+ Uploads' },
    sub: { hi: 'वीडियो व Shorts', en: 'Regular Vedic content' },
  },
  {
    title: { hi: 'लाइव कुंडली सत्र', en: 'Live Sessions' },
    sub: { hi: 'प्रश्नोत्तर व मार्गदर्शन', en: 'Interactive Kundli Q&A' },
  },
  {
    title: { hi: 'सरल हिंदी', en: 'Clear Guidance' },
    sub: { hi: 'भयमुक्त वैदिक दृष्टि', en: 'Calm, positive perspective' },
  },
];

export function HeroSection({
  lang,
  onLanguageChange,
  onNavigate,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="mx-auto max-w-[1160px] px-5 pt-6 pb-10 md:pt-8 md:pb-14"
    >
      {/* Animated Luxury Portrait Banner (Sharp native aspect ratio, zero text overlap) */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#dfd060] bg-gradient-to-br from-[#ece0c8] via-[#f7f1e3] to-[#e4d2b2] px-6 py-8 shadow-[0_24px_58px_rgba(44,40,34,0.12)] sm:py-10 md:py-12">
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,250,214,0.82)_0%,rgba(241,225,53,0.12)_38%,transparent_72%)]"
        />

        {/* Animated flanking concentric antique-gold orbital rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="animate-slow-orbit h-[440px] w-[440px] rounded-full border border-dashed border-[#8c7200]/30 sm:h-[520px] sm:w-[520px] md:h-[600px] md:w-[600px]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="animate-counter-orbit h-[540px] w-[540px] rounded-full border border-[#b59700]/22 sm:h-[680px] sm:w-[680px] md:h-[820px] md:w-[820px]" />
        </div>

        {/* Crisp native-square portrait frame */}
        <div className="relative z-10 mx-auto aspect-square w-full max-w-[290px] overflow-hidden rounded-[22px] border-2 border-[#d4c356]/80 bg-[#e9dcc9] shadow-[0_20px_50px_rgba(44,40,34,0.22)] ring-8 ring-white/40 sm:max-w-[350px] md:max-w-[400px]">
          <img
            src={CHANNEL_PROFILE.avatarPath}
            alt={
              lang === 'hi'
                ? 'Astro Juhi Atray — वैदिक ज्योतिष एवं कुंडली विशेषज्ञ'
                : 'Astro Juhi Atray — Certified Vedic Astrologer'
            }
            referrerPolicy="no-referrer"
            className="animate-hero-drift h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* All Hero Text Cleanly BELOW the Animated Banner */}
      <div className="animate-editorial-rise mt-8 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[700px]">
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-[13px] font-bold tracking-wide text-[#6e5900]">
              {lang === 'hi'
                ? CHANNEL_PROFILE.tagline.hi
                : CHANNEL_PROFILE.tagline.en}
            </p>

            {/* Clean interactive language switcher */}
            <div
              role="group"
              aria-label={lang === 'hi' ? 'भाषा चुनें' : 'Select language'}
              className="inline-flex items-center rounded-lg border border-[var(--line-warm)] bg-white/85 p-0.5"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                  lang === 'hi'
                    ? 'bg-[#f1e135] text-[#2c2822]'
                    : 'text-[#615b50] hover:text-[#2c2822]'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-bold transition-colors ${
                  lang === 'en'
                    ? 'bg-[#f1e135] text-[#2c2822]'
                    : 'text-[#615b50] hover:text-[#2c2822]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <h1 className="font-display mt-4 text-[clamp(2.2rem,4.6vw,3.85rem)] leading-[1.14] font-bold tracking-[-0.02em] text-[#2c2822]">
            {lang === 'hi' ? (
              <>
                सितारों को समझें,{' '}
                <span className="bg-gradient-to-r from-[#6e5900] via-[#8c7200] to-[#b59700] bg-clip-text text-transparent">
                  खुद को जानें।
                </span>
              </>
            ) : (
              <>
                Understand the stars,{' '}
                <span className="bg-gradient-to-r from-[#6e5900] via-[#8c7200] to-[#b59700] bg-clip-text text-transparent">
                  know yourself better.
                </span>
              </>
            )}
          </h1>

          <p className="mt-4 max-w-[650px] text-[16px] leading-[1.82] text-[#524d43] sm:text-[17px]">
            {lang === 'hi'
              ? 'Astro Juhi Atray में आपका स्वागत है। यहाँ आपको सरल हिंदी में वैदिक ज्योतिष, कुंडली विश्लेषण, राहु-केतु महादशा, सूर्य-शनि-मंगल के प्रभाव, दैनिक राशिफल, लेख और लाइव कुंडली मार्गदर्शन मिलता है।'
              : 'Welcome to Astro Juhi Atray — sharing Vedic astrology, Kundli analysis, Rahu-Ketu Mahadasha, planetary effects, daily Rashifal, thoughtful articles, and live guidance in clear Hindi and English.'}
          </p>
        </div>

        {/* Primary Action Cluster */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href="#updates"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#updates');
            }}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2c2822] px-6 py-3 text-sm font-bold text-[#f1e135] transition-transform duration-150 hover:-translate-y-px hover:bg-[#1f1c17]"
          >
            <span>
              {lang === 'hi' ? 'वीडियो व लाइव शो' : 'Videos & Live Shows'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#kundli"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#kundli');
            }}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#d4c356] bg-white/90 px-6 py-3 text-sm font-bold text-[#2c2822] transition-colors duration-150 hover:bg-[#fff8cf]"
          >
            {lang === 'hi' ? 'फ्री कुंडली डेमो' : 'Try Kundli Demo'}
          </a>
        </div>
      </div>

      {/* 4-Column Verified Channel Highlights Strip */}
      <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-6 md:grid-cols-4 md:gap-6">
        {TRUST_ITEMS.map((item) => (
          <div key={item.title.en}>
            <p className="tabular-nums text-[16px] font-extrabold text-[#2c2822]">
              {lang === 'hi' ? item.title.hi : item.title.en}
            </p>
            <p className="mt-0.5 text-[13px] text-[#615b50]">
              {lang === 'hi' ? item.sub.hi : item.sub.en}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
