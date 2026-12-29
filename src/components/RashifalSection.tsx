import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { RASHIFAL_LIST } from '../data/astrologyData';
import type { Language } from '../types/astrology';
import { ZodiacLogo } from './ZodiacLogo';

interface RashifalSectionProps {
  lang: Language;
}

const COSMIC_VIDEO_SRC = '/assets/aistudio/bbddc9af094ebebb100615deec04070f_720w_c5140ed4.mp4';

export function RashifalSection({ lang }: RashifalSectionProps) {
  const [activeId, setActiveId] = useState<string>(RASHIFAL_LIST[0].id);
  const [popKey, setPopKey] = useState<number>(0);

  const selected =
    RASHIFAL_LIST.find((item) => item.id === activeId) ?? RASHIFAL_LIST[0];

  const handleSelectSign = (id: string) => {
    setActiveId(id);
    setPopKey((prev) => prev + 1);
  };

  return (
    <section
      id="rashifal"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      {/* Seamless Cosmic Solar-System Video Window blended organically into our gold-ivory theme */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#dfd060]/80 bg-[#1a1610] px-4 py-12 shadow-[0_28px_72px_rgba(44,40,34,0.22)] sm:px-8 sm:py-16 md:px-10">
        {/* Background looping Earth & Solar System video */}
        <video
          src={COSMIC_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-center opacity-90"
        />

        {/* Multi-layer warm espresso + antique gold atmospheric blending so the video melts into the site */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(241,225,53,0.12)_0%,rgba(26,22,16,0.44)_56%,rgba(26,22,16,0.86)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1f1a12]/90 via-[#1f1a12]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1f1a12]/92 via-[#1f1a12]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-[#f1e135]/28"
        />

        {/* Floating Section Header above the cosmic scene */}
        <div className="relative z-10 mx-auto mb-10 max-w-[680px] text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] text-[#f4e456]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === 'hi'
                ? 'दैनिक राशिफल · ब्रह्मांडीय चक्र'
                : 'Daily Rashifal · Cosmic Zodiac'}
            </span>
          </p>
          <h2 className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.85rem)] font-bold tracking-[-0.02em] text-[#fffdf5] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            {lang === 'hi' ? 'अपनी राशि चुनें' : 'Select Your Zodiac Sign'}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#ece5d2]">
            {lang === 'hi'
              ? 'पृथ्वी व ग्रहों की जीवंत कक्षा में अपनी राशि के प्रतीक चिह्न (Logo) पर क्लिक करें और आज का मार्गदर्शन देखें।'
              : 'Tap your zodiac emblem floating over the solar system to reveal today’s guidance.'}
          </p>
        </div>

        {/* 12 Zodiac Sign Medallions with springy pop-up hover & click animation */}
        <div
          role="tablist"
          aria-label={lang === 'hi' ? 'बारह राशियाँ' : 'Twelve zodiac signs'}
          className="relative z-10 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5 md:grid-cols-6"
        >
          {RASHIFAL_LIST.map((sign, idx) => {
            const isActive = sign.id === activeId;
            return (
              <button
                key={sign.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectSign(sign.id)}
                style={{ animationDelay: `${idx * 35}ms` }}
                className={`group flex min-h-[92px] flex-col items-center justify-center rounded-2xl border px-2 py-3 text-center backdrop-blur-md transition-all duration-250 ease-out active:scale-95 ${
                  isActive
                    ? '-translate-y-1.5 scale-[1.05] border-[#f4e456] bg-gradient-to-b from-[#f1e135] to-[#e0c61a] text-[#221e17] shadow-[0_14px_34px_rgba(241,225,53,0.38)]'
                    : 'border-[#f1e135]/28 bg-[#1e1a13]/58 text-[#faf6ea] hover:-translate-y-1.5 hover:scale-[1.04] hover:border-[#f4e456]/80 hover:bg-[#2c2519]/78 hover:shadow-[0_12px_28px_rgba(241,225,53,0.2)]'
                }`}
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full transition-all duration-250 ${
                    isActive
                      ? 'scale-105 bg-[#242018] text-[#f4e456] shadow-md'
                      : 'bg-[#f4e456]/16 text-[#f4e456] group-hover:scale-110 group-hover:bg-[#f4e456] group-hover:text-[#242018]'
                  }`}
                >
                  <ZodiacLogo signId={sign.id} className="h-6 w-6" />
                </span>
                <span className="mt-2 whitespace-nowrap text-[13.5px] font-bold">
                  {lang === 'hi' ? sign.name.hi : sign.name.en}
                </span>
                <span
                  className={`text-[10.5px] ${
                    isActive ? 'text-[#3a3320]' : 'text-[#d9d0ba]'
                  }`}
                >
                  {lang === 'hi' ? sign.name.en : sign.name.hi}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pop-Up Rashifal Detail Card inside the Cosmic Frame */}
        <div
          key={`${selected.id}-${popKey}`}
          role="tabpanel"
          className="animate-rashi-pop relative z-10 mt-8 rounded-[24px] border border-[#f1e135]/45 bg-[#fcfbf5]/95 p-6 text-[#2c2822] shadow-[0_24px_60px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div className="flex items-center gap-3.5">
              <span className="animate-gentle-float grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#2c2822] text-[#f1e135] shadow-md">
                <ZodiacLogo signId={selected.id} className="h-8 w-8" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#2c2822]">
                  {lang === 'hi'
                    ? `${selected.name.hi} (${selected.name.en})`
                    : `${selected.name.en} (${selected.name.hi})`}
                </h3>
                <p className="mt-1 text-[13px] text-[#615b50]">
                  <span>
                    {lang === 'hi' ? 'तत्व: ' : 'Element: '}
                    <strong className="text-[#2c2822]">
                      {lang === 'hi' ? selected.element.hi : selected.element.en}
                    </strong>
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>
                    {lang === 'hi' ? 'स्वामी ग्रह: ' : 'Ruler: '}
                    <strong className="text-[#2c2822]">
                      {lang === 'hi' ? selected.lord.hi : selected.lord.en}
                    </strong>
                  </span>
                </p>
              </div>
            </div>

            <p className="text-[13px] text-[#615b50]">
              <span>
                {lang === 'hi' ? 'शुभ रंग: ' : 'Color: '}
                <strong className="text-[#2c2822]">
                  {lang === 'hi' ? selected.luckyColor.hi : selected.luckyColor.en}
                </strong>
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="tabular-nums">
                {lang === 'hi' ? 'शुभ अंक: ' : 'Lucky #: '}
                <strong className="text-[#2c2822]">{selected.luckyNumber}</strong>
              </span>
            </p>
          </div>

          <p className="mt-5 max-w-[780px] text-[16px] leading-[1.78] text-[#2c2822]">
            {lang === 'hi' ? selected.summary.hi : selected.summary.en}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: { hi: 'प्रेम व संबंध', en: 'Love & Bonds' }, text: selected.love },
              { label: { hi: 'करियर', en: 'Career' }, text: selected.career },
              { label: { hi: 'धन', en: 'Money' }, text: selected.money },
              { label: { hi: 'स्वास्थ्य व मन', en: 'Wellness' }, text: selected.wellness },
            ].map((block) => (
              <div
                key={block.label.en}
                className="rounded-2xl border border-[#e9dfa4]/70 bg-[#faf7e8] p-4"
              >
                <p className="text-xs font-extrabold text-[#6e5900]">
                  {lang === 'hi' ? block.label.hi : block.label.en}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#433e36]">
                  {lang === 'hi' ? block.text.hi : block.text.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
