import { useState } from 'react';
import { PLANET_GUIDES } from '../data/astrologyData';
import { SAMPLE_TRANSIT_UPDATES } from '../data/dailyContent';
import type { Language, PlanetGuideItem } from '../types/astrology';

interface PlanetarySectionProps {
  lang: Language;
}

export function PlanetarySection({ lang }: PlanetarySectionProps) {
  const [selectedId, setSelectedId] =
    useState<PlanetGuideItem['id']>('rahu-ketu');
  const current =
    PLANET_GUIDES.find((p) => p.id === selectedId) ?? PLANET_GUIDES[0];

  return (
    <section
      id="planets"
      className="mx-auto max-w-[1160px] px-5 py-14 md:py-20"
    >
      <div className="mx-auto mb-8 max-w-[700px] text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
          {lang === 'hi' ? 'ग्रह प्रभाव व महादशा' : 'Planetary Effects & Dasha'}
        </p>
        <h2 className="font-display mt-2 text-[clamp(1.9rem,3.3vw,2.65rem)] font-bold tracking-[-0.02em] text-[#2c2822]">
          {lang === 'hi'
            ? 'राहु-केतु महादशा और प्रमुख ग्रह'
            : 'Rahu-Ketu Mahadasha & Key Planets'}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#666156]">
          {lang === 'hi'
            ? 'सूर्य, शनि, मंगल और राहु-केतु के प्रभाव को डर नहीं बल्कि समझ और आत्म-विकास की दृष्टि से पढ़ें।'
            : 'Calm, practical perspectives on Rahu-Ketu Mahadasha, Surya, Shani, and Mangal.'}
        </p>
      </div>

      {/* Interactive Segmented Tab Bar */}
      <div
        role="tablist"
        aria-label={lang === 'hi' ? 'ग्रह चुनें' : 'Select planet guide'}
        className="mx-auto flex w-full max-w-[920px] flex-wrap justify-center gap-1.5 rounded-2xl border border-[var(--line-warm)] bg-white/85 p-1.5"
      >
        {PLANET_GUIDES.map((planet) => {
          const isActive = planet.id === selectedId;
          const shortLabel =
            planet.id === 'rahu-ketu'
              ? { hi: 'राहु-केतु महादशा', en: 'Rahu-Ketu' }
              : planet.id === 'surya'
                ? { hi: 'सूर्य (Surya)', en: 'Surya (Sun)' }
                : planet.id === 'shani'
                  ? { hi: 'शनि (Shani)', en: 'Shani (Saturn)' }
                  : planet.id === 'mangal'
                    ? { hi: 'मंगल दशा', en: 'Mangal (Mars)' }
                    : planet.id === 'sade-sati'
                      ? { hi: 'साढ़े साती व ढैय्या', en: 'Sade Sati' }
                      : { hi: 'सरल उपाय व पूजा', en: 'Remedies & Puja' };
          return (
            <button
              key={planet.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(planet.id)}
              className={`min-h-[40px] whitespace-nowrap rounded-xl px-3.5 py-2 text-[13px] font-bold transition-colors ${
                isActive
                  ? 'bg-[#3f3d38] text-[#f1e135]'
                  : 'text-[#5e5a50] hover:bg-[#fff8c7] hover:text-[#3f3d38]'
              }`}
            >
              {lang === 'hi' ? shortLabel.hi : shortLabel.en}
            </button>
          );
        })}
      </div>

      {/* Active Planet Guide Panel */}
      <div
        role="tabpanel"
        className="mt-6 rounded-[24px] border border-[var(--line)] bg-[var(--glass)] p-6 sm:p-8"
      >
        <div className="border-b border-[var(--line)] pb-5">
          <h3 className="text-2xl font-extrabold text-[#3f3d38]">
            {lang === 'hi' ? current.title.hi : current.title.en}
          </h3>
          <p className="mt-1 text-[13.5px] font-semibold text-[#7a6600]">
            {lang === 'hi' ? current.subtitle.hi : current.subtitle.en}
          </p>
          <p className="mt-4 max-w-[780px] text-[15.5px] leading-[1.75] text-[#4c4c4c]">
            {lang === 'hi' ? current.overview.hi : current.overview.en}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <h4 className="text-[14px] font-extrabold text-[#3f3d38]">
              {lang === 'hi' ? 'सकारात्मक पहलू' : 'Constructive Qualities'}
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#5e5a50]">
              {current.positiveTraits.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#7a6600]">✦</span>
                  <span>{lang === 'hi' ? item.hi : item.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-extrabold text-[#3f3d38]">
              {lang === 'hi' ? 'सावधानी व संतुलन' : 'Themes to Balance'}
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#5e5a50]">
              {current.challenges.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#7a6600]">•</span>
                  <span>{lang === 'hi' ? item.hi : item.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-extrabold text-[#3f3d38]">
              {lang === 'hi' ? 'सरल वैदिक अभ्यास' : 'Simple Practices'}
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#5e5a50]">
              {current.remedies.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#7a6600]">☼</span>
                  <span>{lang === 'hi' ? item.hi : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 border-t border-[var(--line)] pt-4 text-[13px] text-[#666156]">
          {lang === 'hi' ? current.cycleNote.hi : current.cycleNote.en}
        </p>
      </div>

      {/* Planetary Transit Updates (Editable Sample Digest) */}
      <div className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-extrabold text-[#3f3d38]">
            {lang === 'hi'
              ? 'ग्रह गोचर अपडेट्स (नमूना सूची)'
              : 'Planetary Transit Updates (Sample List)'}
          </h3>
          <span className="text-xs font-semibold text-[#666156]">
            {lang === 'hi'
              ? 'लाइव गोचर डेटा नहीं · आसानी से संपादन योग्य'
              : 'Sample entries · Not live ephemeris data'}
          </span>
        </div>

        <div className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-white/85">
          {SAMPLE_TRANSIT_UPDATES.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 px-5 py-4 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-6"
            >
              <div>
                <p className="text-[14px] font-bold text-[#3f3d38]">
                  {lang === 'hi' ? item.planet.hi : item.planet.en}
                </p>
                <p className="text-xs text-[#7a6600]">
                  {lang === 'hi' ? item.movement.hi : item.movement.en}
                </p>
              </div>
              <p className="text-[14px] leading-relaxed text-[#5e5a50]">
                {lang === 'hi' ? item.impact.hi : item.impact.en}
              </p>
              <p className="text-xs font-medium text-[#666156]">
                {lang === 'hi' ? item.timeframe.hi : item.timeframe.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
