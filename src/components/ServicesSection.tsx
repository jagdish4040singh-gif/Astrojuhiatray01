import {
  ArrowUpRight,
  Baby,
  Briefcase,
  Compass,
  Flame,
  GraduationCap,
  Hash,
  Heart,
  Moon,
  Orbit,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ASTROLOGY_SERVICES } from '../data/astrologyData';
import type { Language, ServiceItem } from '../types/astrology';

interface ServicesSectionProps {
  lang: Language;
  onNavigate: (href: string) => void;
}

const SERVICES_VIDEO_SRC =
  '/assets/aistudio/bbddc9af094ebebb100615deec04070f_720w__1__c5140ed4.mp4';

type FilterGroup = 'all' | 'chart' | 'life' | 'remedy';

const FILTER_TABS: Array<{ id: FilterGroup; hi: string; en: string }> = [
  { id: 'all', hi: 'सभी विषय', en: 'All Topics' },
  { id: 'chart', hi: 'कुंडली व ग्रह', en: 'Chart & Planets' },
  { id: 'life', hi: 'जीवन व परिवार', en: 'Life & Family' },
  { id: 'remedy', hi: 'उपाय व अंक', en: 'Remedies & Numbers' },
];

const SERVICE_GROUP_MAP: Record<string, Exclude<FilterGroup, 'all'>> = {
  'kundli-analysis': 'chart',
  'daily-rashifal': 'chart',
  'rahu-ketu-mahadasha': 'chart',
  'planetary-effects': 'chart',
  'zodiac-guidance': 'chart',
  'love-relationship': 'life',
  'career-money': 'life',
  'education-career-path': 'life',
  'marriage-child-naming': 'life',
  'vedic-remedies': 'remedy',
  numerology: 'remedy',
  'debt-relief-puja': 'remedy',
};

function renderServiceIcon(
  iconKey: ServiceItem['iconKey'],
  className = 'h-5 w-5 text-[#5e4e00]'
) {
  switch (iconKey) {
    case 'compass':
      return <Compass className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'orbit':
      return <Orbit className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'hash':
      return <Hash className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'baby':
      return <Baby className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
  }
}

export function ServicesSection({ lang, onNavigate }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [spotlightId, setSpotlightId] = useState<string>(
    ASTROLOGY_SERVICES[0].id
  );
  const [tapKey, setTapKey] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const spotlightRef = useRef<HTMLDivElement>(null);

  const visibleServices =
    activeFilter === 'all'
      ? ASTROLOGY_SERVICES
      : ASTROLOGY_SERVICES.filter(
          (s) => SERVICE_GROUP_MAP[s.id] === activeFilter
        );

  const spotlight =
    ASTROLOGY_SERVICES.find((s) => s.id === spotlightId) ??
    visibleServices[0] ??
    ASTROLOGY_SERVICES[0];

  const handleTapService = (service: ServiceItem, scrollToVideo = true) => {
    setSpotlightId(service.id);
    setTapKey((prev) => prev + 1);
    if (scrollToVideo && spotlightRef.current) {
      const rect = spotlightRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.45) {
        spotlightRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  };

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section
      id="services"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-9 max-w-[700px] text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
          {lang === 'hi' ? 'ज्योतिष सेवाएँ' : 'Astrology Services'}
        </p>
        <h2 className="font-display mt-2 text-[clamp(1.9rem,3.3vw,2.65rem)] font-bold tracking-[-0.02em] text-[#2c2822]">
          {lang === 'hi'
            ? 'ज्योतिष के विभिन्न पहलू'
            : 'Explore Vedic Guidance'}
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#666156]">
          {lang === 'hi'
            ? 'नीचे किसी भी विषय पर टैप करें — ऊपर इस मुख्य ब्रह्मांडीय डिस्प्ले में उसका विवरण एनिमेशन के साथ खुल जाएगा।'
            : 'Tap any service below to animate its details inside the full-width cosmic spotlight above.'}
        </p>
      </div>

      {/* Outer Warm Container holding Full-Width Video Spotlight + Below Grid on BOTH Mobile & Desktop */}
      <div className="space-y-6 rounded-[30px] border border-[#e4d77e] bg-gradient-to-br from-[#fffdf4] via-[#faf4dc] to-[#f4e9cc] p-4 shadow-[0_24px_60px_rgba(44,40,34,0.1)] sm:p-6 md:p-7">
        {/* TOP: Full-Width Straight Display Cosmic Video Showcase (Exact look requested on Mobile & Desktop) */}
        <div
          ref={spotlightRef}
          className="relative flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#dfd060]/85 bg-[#16120c] p-6 text-white shadow-[0_20px_54px_rgba(22,18,12,0.3)] sm:min-h-[460px] sm:p-9 md:min-h-[480px] md:p-11"
        >
          {/* Crisp native-sharpness looping background video */}
          <video
            src={SERVICES_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Balanced dark-gold readability veil keeping the sun & planets crystal clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_64%_42%,rgba(241,225,53,0.06)_0%,rgba(20,16,10,0.44)_58%,rgba(16,13,8,0.82)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#120f0a]/92 via-[#120f0a]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-[#f1e135]/30"
          />

          {/* Top Bar inside Full-Width Video */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f1e135]/45 bg-[#1e1a12]/65 px-3.5 py-1.5 text-[11.5px] font-bold tracking-wide text-[#f4e456] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'चयनित विषय' : 'Selected Focus'}</span>
            </span>
            <span className="tabular-nums text-sm font-extrabold text-[#f4e456] drop-shadow">
              {spotlight.number}
            </span>
          </div>

          {/* Animated Pop-Up Spotlight Content */}
          <div
            key={`${spotlight.id}-${tapKey}`}
            className="animate-rashi-pop relative z-10 mt-10 max-w-[760px]"
          >
            <span className="animate-gentle-float mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#f1e135] text-[#221e17] shadow-[0_12px_28px_rgba(241,225,53,0.35)]">
              {renderServiceIcon(
                spotlight.iconKey,
                'h-7 w-7 text-[#221e17]'
              )}
            </span>

            <h3 className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.15] font-bold text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
              {lang === 'hi' ? spotlight.title.hi : spotlight.title.en}
            </h3>

            <p className="mt-2.5 max-w-[660px] text-[15px] leading-relaxed text-[#f0e9d4] sm:text-[16px]">
              {lang === 'hi'
                ? spotlight.shortDesc.hi
                : spotlight.shortDesc.en}
            </p>

            <ul className="mt-5 space-y-2 border-t border-white/20 pt-4">
              {spotlight.detailPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#faf4e4] sm:text-[14px]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-[#f1e135]">
                    ✦
                  </span>
                  <span>{lang === 'hi' ? pt.hi : pt.en}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(spotlight.targetSection)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f1e135] px-6 py-2.5 text-[13px] font-extrabold text-[#221e17] shadow-md transition-transform duration-150 hover:scale-[1.03] active:scale-95"
              >
                <span>
                  {lang === 'hi'
                    ? spotlight.actionLabel.hi
                    : spotlight.actionLabel.en}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedService(spotlight)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#f1e135]/50 bg-[#1a1610]/55 px-5 py-2.5 text-[13px] font-bold text-[#fffdf5] backdrop-blur-sm transition-colors hover:bg-white/20 active:scale-95"
              >
                {lang === 'hi' ? 'पूरा विवरण' : 'Full Details'}
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM: Filter Tabs + Full-Width 3-Column Tap-to-Animate Service Cards */}
        <div>
          <div
            role="tablist"
            aria-label={
              lang === 'hi' ? 'सेवा श्रेणी चुनें' : 'Filter astrology topics'
            }
            className="mb-4 flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#e4d77e] bg-white/80 p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-xl px-4 py-1.5 text-[13px] font-bold transition-all active:scale-95 ${
                    isActive
                      ? 'bg-[#2c2822] text-[#f1e135] shadow-xs'
                      : 'text-[#5e5a50] hover:bg-[#fff8cf] hover:text-[#2c2822]'
                  }`}
                >
                  {lang === 'hi' ? tab.hi : tab.en}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => {
              const isSelected = service.id === spotlight.id;
              return (
                <div
                  key={service.id}
                  onClick={() => handleTapService(service)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTapService(service);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col rounded-[20px] border p-5 text-left transition-all duration-200 ease-out active:scale-[0.97] ${
                    isSelected
                      ? '-translate-y-0.5 border-[#c4ad14] bg-gradient-to-br from-[#fff9c4] to-[#fff39e] shadow-[0_12px_28px_rgba(180,156,0,0.22)] ring-2 ring-[#f1e135]/75'
                      : 'border-[#e4d77e]/75 bg-white/95 hover:-translate-y-1 hover:border-[#d4c356] hover:bg-[#fffef4] hover:shadow-[0_12px_22px_rgba(44,40,34,0.08)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] transition-all duration-200 ${
                        isSelected
                          ? 'scale-105 bg-[#2c2822] text-[#f1e135]'
                          : 'bg-[#fff5a8] text-[#5e4e00] group-hover:scale-110'
                      }`}
                    >
                      {renderServiceIcon(
                        service.iconKey,
                        `h-5 w-5 ${
                          isSelected ? 'text-[#f1e135]' : 'text-[#5e4e00]'
                        }`
                      )}
                    </span>
                    <span
                      className={`tabular-nums text-xs font-bold ${
                        isSelected ? 'text-[#4e4000]' : 'text-[#87773c]'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[16.5px] font-bold leading-snug text-[#2c2822]">
                    {lang === 'hi' ? service.title.hi : service.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13.5px] leading-[1.6] text-[#5f594d]">
                    {lang === 'hi'
                      ? service.shortDesc.hi
                      : service.shortDesc.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#e4d77e]/55 pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(service.targetSection);
                      }}
                      className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#3f3d38] hover:text-[#6e5900]"
                    >
                      <span>
                        {lang === 'hi'
                          ? service.actionLabel.hi
                          : service.actionLabel.en}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTapService(service, false);
                        setSelectedService(service);
                      }}
                      className="text-[12px] font-semibold text-[#6e5900] hover:underline"
                    >
                      {lang === 'hi' ? 'विवरण' : 'Details'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="animate-rashi-pop w-full max-w-[540px] rounded-[24px] border border-[#e7db78] bg-[#fffef6] p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#2c2822] text-[#f1e135]">
                  {renderServiceIcon(
                    selectedService.iconKey,
                    'h-5 w-5 text-[#f1e135]'
                  )}
                </div>
                <div>
                  <p className="tabular-nums text-xs font-bold text-[#7a6600]">
                    {selectedService.number} ·{' '}
                    {lang === 'hi' ? 'वैदिक विषय' : 'Vedic Topic'}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-xl font-bold text-[#2c2822]"
                  >
                    {lang === 'hi'
                      ? selectedService.title.hi
                      : selectedService.title.en}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close dialog'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[#3f3d38] hover:bg-[#fff8c7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#5e5a50]">
              {lang === 'hi'
                ? selectedService.shortDesc.hi
                : selectedService.shortDesc.en}
            </p>

            <ul className="mt-5 space-y-2.5">
              {selectedService.detailPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-[#fff8c7]/60 px-3.5 py-2.5 text-[14px] leading-relaxed text-[#3f3d38]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-xs font-bold text-[#7a6600]"
                  >
                    ✦
                  </span>
                  <span>{lang === 'hi' ? pt.hi : pt.en}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="min-h-[42px] rounded-full border border-[var(--line)] bg-white px-5 py-2 text-sm font-semibold text-[#3f3d38] hover:bg-[#f7f4e4]"
              >
                {lang === 'hi' ? 'बंद करें' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedService.targetSection;
                  setSelectedService(null);
                  onNavigate(target);
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#2c2822] px-5 py-2 text-sm font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                <span>
                  {lang === 'hi'
                    ? selectedService.actionLabel.hi
                    : selectedService.actionLabel.en}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
