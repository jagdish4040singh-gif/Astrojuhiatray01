import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/astrologyData';
import type { Language } from '../types/astrology';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="mx-auto max-w-[1160px] px-5 py-14 md:py-20">
      <div className="mx-auto mb-8 max-w-[680px] text-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
          {lang === 'hi' ? 'सामान्य प्रश्न' : 'Frequently Asked Questions'}
        </p>
        <h2 className="font-display mt-2 text-[clamp(1.9rem,3.3vw,2.65rem)] font-bold tracking-[-0.02em] text-[#2c2822]">
          {lang === 'hi'
            ? 'अक्सर पूछे जाने वाले सवाल'
            : 'Questions & Answers'}
        </h2>
      </div>

      <div className="mx-auto max-w-[820px] space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--line)] bg-white/85"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-[15.5px] font-bold text-[#3f3d38]">
                  {lang === 'hi' ? item.question.hi : item.question.en}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#7a6600] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="border-t border-[var(--line)] px-5 py-4 text-[14.5px] leading-[1.75] text-[#5e5a50]"
                >
                  {lang === 'hi' ? item.answer.hi : item.answer.en}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
