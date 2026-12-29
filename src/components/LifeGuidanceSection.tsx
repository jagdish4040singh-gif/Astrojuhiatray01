import { AlertCircle, Calculator } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  LIFE_GUIDANCE_ITEMS,
  NUMEROLOGY_MEANINGS,
} from '../data/astrologyData';
import type { Language, LifeGuidanceItem } from '../types/astrology';
import {
  calculateVedicNumerology,
  type NumerologyCalculation,
} from '../utils/numerology';

interface LifeGuidanceSectionProps {
  lang: Language;
  prefilledDate?: string;
}

const TOPIC_TAB_LABELS: Record<LifeGuidanceItem['id'], { hi: string; en: string }> = {
  love: { hi: 'प्रेम व संबंध', en: 'Love' },
  career: { hi: 'करियर व शिक्षा', en: 'Career' },
  money: { hi: 'धन व व्यापार', en: 'Money' },
  debt: { hi: 'कर्ज मुक्ति', en: 'Debt Relief' },
  family: { hi: 'विवाह व संतान', en: 'Family & Naming' },
  puja: { hi: 'पूजा व दिनचर्या', en: 'Puja & Routine' },
};

export function LifeGuidanceSection({
  lang,
  prefilledDate,
}: LifeGuidanceSectionProps) {
  const [activeTopic, setActiveTopic] =
    useState<LifeGuidanceItem['id']>('love');
  const [birthDate, setBirthDate] = useState<string>(prefilledDate || '');
  const [fullName, setFullName] = useState<string>('');
  const [numError, setNumError] = useState<string | null>(null);
  const [calcResult, setCalcResult] = useState<NumerologyCalculation | null>(
    null
  );

  useEffect(() => {
    if (prefilledDate) {
      setBirthDate(prefilledDate);
      const computed = calculateVedicNumerology(prefilledDate, fullName);
      if (computed) {
        setCalcResult(computed);
        setNumError(null);
      }
    }
  }, [prefilledDate, fullName]);

  const currentTopic =
    LIFE_GUIDANCE_ITEMS.find((t) => t.id === activeTopic) ??
    LIFE_GUIDANCE_ITEMS[0];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) {
      setNumError(
        lang === 'hi'
          ? 'कृपया अपनी जन्म तिथि चुनें।'
          : 'Please choose your date of birth.'
      );
      return;
    }

    const parsed = calculateVedicNumerology(birthDate, fullName);
    if (!parsed) {
      setNumError(
        lang === 'hi'
          ? 'कृपया मान्य जन्म तिथि दर्ज करें।'
          : 'Please enter a valid date of birth.'
      );
      return;
    }

    setNumError(null);
    setCalcResult(parsed);
  };

  const mulankInfo = calcResult ? NUMEROLOGY_MEANINGS[calcResult.mulank] : null;
  const bhagyankInfo = calcResult
    ? NUMEROLOGY_MEANINGS[calcResult.bhagyank]
    : null;
  const luckyInfo = calcResult ? NUMEROLOGY_MEANINGS[calcResult.luckyNumber] : null;

  return (
    <section
      id="life-guidance"
      className="mx-auto max-w-[1160px] px-5 py-14 md:py-20"
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* Left: Expanded Life Astrology Topics */}
        <div className="flex flex-col rounded-[24px] border border-[var(--line)] bg-[var(--glass)] p-6 sm:p-8">
          <p className="text-xs font-extrabold tracking-[0.14em] text-[#7a6600]">
            {lang === 'hi'
              ? 'जीवन के प्रमुख विषय'
              : 'Life Astrology Perspectives'}
          </p>
          <h2 className="font-display mt-2 text-[26px] font-bold tracking-[-0.02em] text-[#2c2822]">
            {lang === 'hi'
              ? 'प्रेम, करियर, धन, कर्ज मुक्ति व पूजा'
              : 'Love, Career, Debt Relief & Family'}
          </h2>

          {/* Interactive Wrap-Friendly Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'hi' ? 'जीवन विषय' : 'Life topics'}
            className="mt-5 flex flex-wrap gap-1.5 rounded-xl border border-[var(--line-warm)] bg-[#fffef6] p-1.5"
          >
            {LIFE_GUIDANCE_ITEMS.map((item) => {
              const isActive = item.id === activeTopic;
              const shortText = TOPIC_TAB_LABELS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTopic(item.id)}
                  className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-bold transition-colors ${
                    isActive
                      ? 'bg-[#f1e135] text-[#2f2d27] shadow-xs'
                      : 'text-[#5e5a50] hover:bg-[#fff8cf] hover:text-[#3f3d38]'
                  }`}
                >
                  {lang === 'hi' ? shortText.hi : shortText.en}
                </button>
              );
            })}
          </div>

          <div key={currentTopic.id} role="tabpanel" className="animate-rashi-pop mt-6 flex-1">
            <p className="text-xs font-semibold text-[#666156]">
              <span>{lang === 'hi' ? currentTopic.houses.hi : currentTopic.houses.en}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>
                {lang === 'hi'
                  ? currentTopic.keyPlanets.hi
                  : currentTopic.keyPlanets.en}
              </span>
            </p>
            <h3 className="font-display mt-1.5 text-xl font-bold text-[#2c2822]">
              {lang === 'hi' ? currentTopic.title.hi : currentTopic.title.en}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4c4c4c]">
              {lang === 'hi'
                ? currentTopic.description.hi
                : currentTopic.description.en}
            </p>

            <ul className="mt-5 space-y-2.5">
              {currentTopic.insights.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#5e5a50]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-[#7a6600]">✦</span>
                  <span>{lang === 'hi' ? pt.hi : pt.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl bg-[#fff8c7]/70 p-4">
            <p className="text-xs font-bold text-[#6b5900]">
              {lang === 'hi' ? 'आज का चिंतन प्रश्न' : 'Daily Reflection'}
            </p>
            <p className="mt-1 text-[14px] font-medium text-[#3f3d38]">
              {lang === 'hi'
                ? currentTopic.reflectionPrompt.hi
                : currentTopic.reflectionPrompt.en}
            </p>
          </div>
        </div>

        {/* Right: Upgraded Mulank, Bhagyank, Lucky Number & Name Number Calculator */}
        <div
          id="numerology"
          className="flex flex-col rounded-[24px] border border-[#e7db78] bg-[#fffdf0] p-6 sm:p-8"
        >
          <p className="text-xs font-extrabold tracking-[0.14em] text-[#7a6600]">
            {lang === 'hi'
              ? 'अंक ज्योतिष · शुद्ध गणितीय गणना'
              : 'Numerology · Pure Math Calculator'}
          </p>
          <h2 className="font-display mt-2 text-[26px] font-bold tracking-[-0.02em] text-[#2c2822]">
            {lang === 'hi'
              ? 'मूलांक, भाग्यांक व लकी नंबर जानें'
              : 'Mulank, Bhagyank & Lucky Number'}
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#5e5a50]">
            {lang === 'hi'
              ? 'अपनी जन्म तिथि (और वैकल्पिक नाम) डालकर तुरंत मूलांक, भाग्यांक, नामांक, लकी नंबर, शुभ रंग, शुभ दिन और सरल उपाय निकालें।'
              : 'Enter your birth date (and optional name) to calculate Mulank, Bhagyank, Name Number, Lucky Number, color, day, and remedy.'}
          </p>

          <form onSubmit={handleCalculate} className="mt-5 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="num-dob"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म तारीख *' : 'Date of Birth *'}
                </label>
                <input
                  id="num-dob"
                  type="date"
                  value={birthDate}
                  onChange={(e) => {
                    setBirthDate(e.target.value);
                    setNumError(null);
                  }}
                  className="tabular-nums min-h-[44px] w-full rounded-[12px] border border-[#ddd6a8] bg-white px-3.5 py-2 text-[14.5px] text-[#3f3d38]"
                />
              </div>

              <div>
                <label
                  htmlFor="num-name"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'आपका नाम (वैकल्पिक — नामांक हेतु)' : 'Full Name (optional)'}
                </label>
                <input
                  id="num-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'hi' ? 'जैसे: Rahul Sharma' : 'e.g. Priya Verma'}
                  className="min-h-[44px] w-full rounded-[12px] border border-[#ddd6a8] bg-white px-3.5 py-2 text-[14.5px] text-[#3f3d38]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2c2822] px-6 py-2.5 text-sm font-bold text-[#f1e135] hover:bg-[#1f1c17]"
            >
              <Calculator className="h-4 w-4" />
              <span>
                {lang === 'hi'
                  ? 'मूलांक, भाग्यांक व लकी नंबर निकालें'
                  : 'Calculate All Numbers'}
              </span>
            </button>
          </form>

          {numError && (
            <p
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{numError}</span>
            </p>
          )}

          {calcResult && mulankInfo && bhagyankInfo && luckyInfo ? (
            <div className="animate-rashi-pop mt-5 flex-1 space-y-3.5">
              {/* Primary Number Cards */}
              <div
                className={`grid gap-2.5 ${
                  calcResult.nameNumber ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
                }`}
              >
                <div className="rounded-2xl border border-[#e7db78] bg-white p-3.5 text-center">
                  <p className="text-[11px] font-bold text-[#7a6600]">
                    {lang === 'hi' ? 'मूलांक' : 'Mulank'}
                  </p>
                  <p className="tabular-nums mt-1 text-3xl font-extrabold text-[#2c2822]">
                    {calcResult.mulank}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[#666156]">
                    {calcResult.mulankSteps}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e7db78] bg-white p-3.5 text-center">
                  <p className="text-[11px] font-bold text-[#7a6600]">
                    {lang === 'hi' ? 'भाग्यांक' : 'Bhagyank'}
                  </p>
                  <p className="tabular-nums mt-1 text-3xl font-extrabold text-[#2c2822]">
                    {calcResult.bhagyank}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[#666156]">
                    {lang === 'hi' ? bhagyankInfo.ruler.hi : bhagyankInfo.ruler.en}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#d4c356] bg-[#fff5a8] p-3.5 text-center">
                  <p className="text-[11px] font-bold text-[#5e4e00]">
                    {lang === 'hi' ? 'लकी नंबर' : 'Lucky #'}
                  </p>
                  <p className="tabular-nums mt-1 text-3xl font-extrabold text-[#2c2822]">
                    {calcResult.luckyNumber}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold text-[#5e4e00]">
                    {mulankInfo.luckyNumbers}
                  </p>
                </div>

                {calcResult.nameNumber && (
                  <div className="rounded-2xl border border-[#e7db78] bg-white p-3.5 text-center">
                    <p className="text-[11px] font-bold text-[#7a6600]">
                      {lang === 'hi' ? 'नामांक' : 'Name #'}
                    </p>
                    <p className="tabular-nums mt-1 text-3xl font-extrabold text-[#2c2822]">
                      {calcResult.nameNumber}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#666156]">
                      {calcResult.nameSteps}
                    </p>
                  </div>
                )}
              </div>

              {/* Lucky Details Row */}
              <div className="grid grid-cols-1 gap-2 rounded-2xl border border-[#e7db78] bg-white p-4 text-[13px] sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-bold text-[#7a6600]">
                    {lang === 'hi' ? 'शुभ रंग' : 'Lucky Color'}
                  </p>
                  <p className="mt-0.5 font-semibold text-[#2c2822]">
                    {lang === 'hi' ? mulankInfo.luckyColor.hi : mulankInfo.luckyColor.en}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#7a6600]">
                    {lang === 'hi' ? 'शुभ दिन' : 'Lucky Day'}
                  </p>
                  <p className="mt-0.5 font-semibold text-[#2c2822]">
                    {lang === 'hi' ? mulankInfo.luckyDay.hi : mulankInfo.luckyDay.en}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#7a6600]">
                    {lang === 'hi' ? 'मित्र अंक' : 'Friendly Numbers'}
                  </p>
                  <p className="tabular-nums mt-0.5 font-semibold text-[#2c2822]">
                    {mulankInfo.friendlyNumbers}
                  </p>
                </div>
              </div>

              {/* Meaning & Simple Remedy */}
              <div className="rounded-2xl bg-[#fff8c7]/70 p-4 text-[13.5px] leading-relaxed text-[#3f3d38]">
                <p className="font-bold text-[#2c2822]">
                  {lang === 'hi'
                    ? `मूलांक ${mulankInfo.number}: ${mulankInfo.title.hi} (${mulankInfo.ruler.hi})`
                    : `Mulank ${mulankInfo.number}: ${mulankInfo.title.en} (${mulankInfo.ruler.en})`}
                </p>
                <p className="mt-1 text-[#4c4c4c]">
                  {lang === 'hi' ? mulankInfo.traits.hi : mulankInfo.traits.en}
                </p>
                <p className="mt-2 text-xs font-semibold text-[#6b5900]">
                  {lang === 'hi' ? 'सरल उपाय: ' : 'Simple Remedy: '}
                  {lang === 'hi' ? mulankInfo.remedy.hi : mulankInfo.remedy.en}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 grid flex-1 place-items-center rounded-2xl border border-dashed border-[#d8c95a] bg-white/60 p-6 text-center text-[14px] text-[#666156]">
              <div>
                <p className="font-bold text-[#3f3d38]">
                  {lang === 'hi'
                    ? 'अपनी जन्म तिथि चुनकर तुरंत जानें'
                    : 'Choose your birth date to calculate'}
                </p>
                <p className="mt-1 text-xs">
                  {lang === 'hi'
                    ? 'मूलांक, भाग्यांक, नामांक, लकी नंबर, शुभ रंग, शुभ दिन और वैदिक उपाय।'
                    : 'Instant Mulank, Bhagyank, Name Number, Lucky Number, color, day & remedy.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
