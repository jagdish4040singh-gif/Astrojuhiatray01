import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Settings2,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_SOCIAL_LINKS,
  type SocialLinkItem,
} from '../data/dailyContent';
import type { Language } from '../types/astrology';

interface SocialBarProps {
  lang: Language;
  compact?: boolean;
}

const STORAGE_KEY_SOCIALS = 'astro_juhi_atray_socials_v1';

function loadSocials(): SocialLinkItem[] {
  if (typeof window === 'undefined') return DEFAULT_SOCIAL_LINKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SOCIALS);
    if (!raw) return DEFAULT_SOCIAL_LINKS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === DEFAULT_SOCIAL_LINKS.length) {
      return parsed;
    }
    return DEFAULT_SOCIAL_LINKS;
  } catch {
    return DEFAULT_SOCIAL_LINKS;
  }
}

function renderSocialIcon(id: SocialLinkItem['id']) {
  const cls = 'h-4 w-4';
  switch (id) {
    case 'youtube':
      return <Youtube className={cls} />;
    case 'facebook':
      return <Facebook className={cls} />;
    case 'instagram':
      return <Instagram className={cls} />;
    case 'linkedin':
      return <Linkedin className={cls} />;
    case 'github':
      return <Github className={cls} />;
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function SocialBar({ lang, compact = false }: SocialBarProps) {
  const [links, setLinks] = useState<SocialLinkItem[]>(loadSocials);
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState<SocialLinkItem[]>(links);

  useEffect(() => {
    if (!editorOpen) return;
    setDraft(links);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditorOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editorOpen, links]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.map((item) => ({
      ...item,
      url: item.url.trim(),
    }));
    setLinks(cleaned);
    try {
      window.localStorage.setItem(STORAGE_KEY_SOCIALS, JSON.stringify(cleaned));
    } catch {
      // Ignore storage quota issues
    }
    setEditorOpen(false);
  };

  return (
    <>
      <div className={`flex flex-wrap items-center gap-2 ${compact ? '' : 'mt-5'}`}>
        {links.map((item) => {
          const hasUrl = Boolean(item.url.trim());
          if (hasUrl) {
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} — Astro Juhi Atray`}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  item.id === 'youtube'
                    ? 'border-[#b9a000] bg-[#f1e135] text-[#2c2822] hover:bg-[#e5cf1a]'
                    : 'border-[var(--line)] bg-white text-[#2c2822] hover:border-[#d4c356] hover:bg-[#fff8cf]'
                }`}
              >
                {renderSocialIcon(item.id)}
                {!compact && <span>{item.label}</span>}
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setEditorOpen(true)}
              aria-label={`Add ${item.label} link`}
              title={
                lang === 'hi'
                  ? `${item.label} लिंक जोड़ें`
                  : `Add your ${item.label} URL`
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-dashed border-[#c9bf9e] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#615b50] transition-colors hover:border-[#8c7200] hover:bg-[#fff8cf] hover:text-[#2c2822]"
            >
              {renderSocialIcon(item.id)}
              {!compact && <span>{item.label}</span>}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setEditorOpen(true)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-[#6e5900] hover:bg-[#fff8cf]"
        >
          <Settings2 className="h-3.5 w-3.5" />
          <span>{lang === 'hi' ? 'लिंक सेट करें' : 'Edit Socials'}</span>
        </button>
      </div>

      {/* Social Links Editor Modal */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="w-full max-w-[520px] rounded-[24px] border border-[#e4d77e] bg-[#fcfbf5] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#6e5900]">
                  {lang === 'hi' ? 'सोशल मीडिया प्रोफाइल' : 'Social Media Profiles'}
                </p>
                <h3
                  id="social-modal-title"
                  className="font-display mt-0.5 text-xl font-bold text-[#2c2822]"
                >
                  {lang === 'hi'
                    ? 'अपने असली सोशल मीडिया लिंक जोड़ें'
                    : 'Connect Your Social Media Links'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close dialog'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3">
              {draft.map((item, idx) => (
                <div key={item.id}>
                  <label
                    htmlFor={`social-${item.id}`}
                    className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#433e36]"
                  >
                    {renderSocialIcon(item.id)}
                    <span>{item.label}</span>
                  </label>
                  <input
                    id={`social-${item.id}`}
                    type="url"
                    value={item.url}
                    onChange={(e) =>
                      setDraft((prev) =>
                        prev.map((row, i) =>
                          i === idx ? { ...row, url: e.target.value } : row
                        )
                      )
                    }
                    placeholder={`https://... (${item.label})`}
                    className="min-h-[40px] w-full rounded-xl border border-[#d6c989] bg-white px-3 py-2 text-xs text-[#2c2822]"
                  />
                </div>
              ))}

              <p className="pt-1 text-[11.5px] text-[#615b50]">
                {lang === 'hi'
                  ? 'YouTube पहले से जुड़ा हुआ है। बाकी लिंक आपके ब्राउज़र में तुरंत सेव होंगे (स्थायी करने हेतु आप चैट में भी भेज सकते हैं)।'
                  : 'YouTube is pre-connected. Other links save locally to your browser.'}
              </p>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="min-h-[40px] rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold text-[#433e36]"
                >
                  {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-full bg-[#2c2822] px-5 py-2 text-xs font-bold text-[#f1e135] hover:bg-[#1f1c17]"
                >
                  {lang === 'hi' ? 'सेव करें' : 'Save Links'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
