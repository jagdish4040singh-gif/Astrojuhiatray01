import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language } from '../types/astrology';

interface NavbarProps {
  lang: Language;
  onNavigate: (href: string) => void;
}

const NAV_LINKS = [
  { href: '#services', hi: 'सेवाएँ', en: 'Services' },
  { href: '#kundli', hi: 'कुंडली', en: 'Kundli' },
  { href: '#rashifal', hi: 'राशिफल', en: 'Rashifal' },
  { href: '#updates', hi: 'अपडेट्स', en: 'Updates' },
  { href: '#about', hi: 'परिचय', en: 'About' },
];

export function Navbar({ lang, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/88 backdrop-blur-xl no-print">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-8 px-5 py-3">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#2c2822]"
          aria-label="Astro Juhi Atray Home"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f1e135] text-lg leading-none text-[#2c2822] shadow-[0_4px_14px_rgba(180,156,0,0.3)]"
          >
            ☼
          </span>
          <span className="font-wordmark text-[20px] font-bold tracking-[0.04em] sm:text-[22px]">
            Astro Juhi Atray
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
          className="hidden items-center gap-7 text-sm font-medium text-[#5e5b50] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#7a6600]"
            >
              {lang === 'hi' ? link.hi : link.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (+ mobile menu button) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="#kundli"
            onClick={(e) => handleLinkClick(e, '#kundli')}
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#f1e135] px-5 py-2.5 text-sm font-bold text-[#3f3d38] transition-transform duration-150 hover:-translate-y-px hover:bg-[#e8d420] sm:inline-flex"
          >
            {lang === 'hi' ? 'फ्री कुंडली' : 'Free Kundli'}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              menuOpen
                ? lang === 'hi'
                  ? 'मेनू बंद करें'
                  : 'Close menu'
                : lang === 'hi'
                  ? 'मेनू खोलें'
                  : 'Open menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[#3f3d38] transition-colors hover:bg-[#fff8c7] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile navigation'}
          className="border-t border-[var(--line)] bg-[#fffef6] px-5 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-[1160px] flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-semibold text-[#3f3d38] transition-colors hover:bg-[#fff8c7]"
              >
                {lang === 'hi' ? link.hi : link.en}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-semibold text-[#3f3d38] transition-colors hover:bg-[#fff8c7]"
            >
              {lang === 'hi' ? 'संपर्क करें' : 'Contact'}
            </a>
            <a
              href="#kundli"
              onClick={(e) => handleLinkClick(e, '#kundli')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#f1e135] px-5 py-2.5 text-sm font-bold text-[#3f3d38] hover:bg-[#e8d420]"
            >
              {lang === 'hi' ? 'फ्री कुंडली डेमो देखें' : 'Explore Free Kundli'}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
