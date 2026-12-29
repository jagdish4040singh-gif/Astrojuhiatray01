import { ExternalLink } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/astrologyData';
import {
  CHANNEL_PROFILE,
  EXPERIENCE_HIGHLIGHTS,
} from '../data/dailyContent';
import type { Language } from '../types/astrology';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      <div className="overflow-hidden rounded-[26px] border border-[#e4d77e] bg-white/95">
        {/* Authentic Channel Banner */}
        <div className="w-full overflow-hidden border-b border-[#e4d77e]/60 bg-[#140e06]">
          <img
            src={CHANNEL_PROFILE.bannerPath}
            alt="Astro Juhi Atray — Vedic Astrology | Kundli Analysis"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          {/* Portrait Card */}
          <div className="mx-auto w-full max-w-[300px] lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-[#e4d77e] bg-[#e9dcc9]">
              <img
                src={CHANNEL_PROFILE.avatarPath}
                alt="Astro Juhi Atray"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <div className="mt-4 text-center lg:text-left">
              <p className="font-wordmark text-2xl font-bold text-[#2c2822]">
                {CHANNEL_PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#6e5900]">
                {CHANNEL_PROFILE.handle} ·{' '}
                {lang === 'hi'
                  ? CHANNEL_PROFILE.subscribersLabel.hi
                  : CHANNEL_PROFILE.subscribersLabel.en}
              </p>
            </div>
          </div>

          {/* Exact Requested Bio & Quote */}
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
              {lang === 'hi' ? 'परिचय एवं अनुभव' : 'About & Experience'}
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.8rem,3vw,2.45rem)] font-bold tracking-[-0.02em] text-[#2c2822]">
              {ABOUT_CONTENT.welcome}
            </h2>

            <p className="mt-4 text-[16px] leading-[1.82] text-[#4c463c]">
              {lang === 'hi' ? ABOUT_CONTENT.para1.hi : ABOUT_CONTENT.para1.en}
            </p>
            <p className="mt-3 text-[16px] leading-[1.82] text-[#4c463c]">
              {lang === 'hi' ? ABOUT_CONTENT.para2.hi : ABOUT_CONTENT.para2.en}
            </p>

            <blockquote className="font-display mt-6 border-y border-[#e4d77e] py-5 text-[clamp(1.1rem,2vw,1.35rem)] leading-[1.6] font-semibold italic text-[#2c2822]">
              {lang === 'hi' ? ABOUT_CONTENT.quote.hi : ABOUT_CONTENT.quote.en}
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CHANNEL_PROFILE.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2c2822] px-6 py-2.5 text-sm font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                <span>
                  {lang === 'hi'
                    ? 'YouTube चैनल देखें'
                    : 'Visit YouTube Channel'}
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <span className="tabular-nums text-xs font-semibold text-[#615b50]">
                {lang === 'hi'
                  ? CHANNEL_PROFILE.videosCountLabel.hi
                  : CHANNEL_PROFILE.videosCountLabel.en}
              </span>
            </div>
          </div>
        </div>

        {/* 4-Column Experience & Guidance Focus Strip */}
        <div className="grid grid-cols-1 gap-5 border-t border-[#e4d77e]/70 bg-[#faf7e8]/75 p-6 sm:grid-cols-2 sm:p-9 lg:grid-cols-4">
          {EXPERIENCE_HIGHLIGHTS.map((item) => (
            <div key={item.number}>
              <span className="tabular-nums text-xs font-bold text-[#6e5900]">
                {item.number}
              </span>
              <h3 className="font-display mt-1.5 text-[17px] font-bold text-[#2c2822]">
                {lang === 'hi' ? item.title.hi : item.title.en}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#5c564b]">
                {lang === 'hi' ? item.description.hi : item.description.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
