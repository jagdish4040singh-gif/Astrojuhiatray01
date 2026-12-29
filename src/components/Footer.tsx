import { BRAND_EMAIL } from '../data/astrologyData';
import type { Language } from '../types/astrology';
import { SocialBar } from './SocialBar';

interface FooterProps {
  lang: Language;
  onNavigate: (href: string) => void;
}

const FOOTER_LINKS = [
  { href: '#home', hi: 'होम', en: 'Home' },
  { href: '#services', hi: 'सेवाएँ', en: 'Services' },
  { href: '#kundli', hi: 'फ्री कुंडली', en: 'Free Kundli' },
  { href: '#rashifal', hi: 'राशिफल', en: 'Rashifal' },
  { href: '#articles', hi: 'लेख', en: 'Articles' },
  { href: '#updates', hi: 'वीडियो व लाइव', en: 'Videos & Live' },
  { href: '#about', hi: 'परिचय', en: 'About' },
  { href: '#contact', hi: 'संपर्क', en: 'Contact' },
];

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] bg-[#fffef6]/90 no-print">
      <div className="mx-auto max-w-[1160px] px-5 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-full bg-[#f1e135] text-base text-[#2c2822]"
            >
              ☼
            </span>
            <span className="font-wordmark text-[20px] font-bold tracking-[0.04em] text-[#2c2822]">
              Astro Juhi Atray
            </span>
          </div>

          <nav
            aria-label={lang === 'hi' ? 'फुटर लिंक' : 'Footer navigation'}
            className="flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] font-medium text-[#5e5b50]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="transition-colors hover:text-[#6e5900]"
              >
                {lang === 'hi' ? link.hi : link.en}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${BRAND_EMAIL}`}
            className="text-[13.5px] font-semibold text-[#2c2822] hover:text-[#6e5900]"
          >
            {BRAND_EMAIL}
          </a>
        </div>

        <div className="mt-6 border-t border-[var(--line)] pt-5 text-[12px] leading-[1.7] text-[#666156]">
          <p className="max-w-[920px]">
            {lang === 'hi'
              ? 'Disclaimer: यह वेबसाइट ज्योतिष, धार्मिक परंपराओं और आध्यात्मिक विषयों पर शैक्षिक एवं सामान्य जानकारी के लिए है। सामग्री पारंपरिक मान्यताओं पर आधारित है और परिणाम अलग-अलग हो सकते हैं। महत्वपूर्ण चिकित्सा, कानूनी, वित्तीय या व्यक्तिगत निर्णयों के लिए संबंधित योग्य विशेषज्ञ से सलाह लें। इस सामग्री का उद्देश्य किसी की भावना को ठेस पहुँचाना नहीं है। पाठक अपने निर्णयों के लिए स्वयं जिम्मेदार हैं।'
              : 'Disclaimer: This website provides educational and general information on Vedic astrology, cultural traditions, and spiritual topics. Content reflects traditional beliefs and outcomes may vary. Always consult qualified professionals for medical, legal, financial, or major personal decisions.'}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-5 md:flex-row md:items-center">
          <p className="text-[12px] font-semibold text-[#5e5a50]">
            © 2026 Astro Juhi Atray ·{' '}
            {lang === 'hi'
              ? 'वैदिक ज्योतिष एवं आध्यात्मिक मार्गदर्शन।'
              : 'Vedic Astrology & Spiritual Guidance.'}
          </p>
          <SocialBar lang={lang} compact />
        </div>
      </div>
    </footer>
  );
}
