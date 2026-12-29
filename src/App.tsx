/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KundliSection } from './components/KundliSection';
import { LifeGuidanceSection } from './components/LifeGuidanceSection';
import { Navbar } from './components/Navbar';
import { PlanetarySection } from './components/PlanetarySection';
import { RashifalSection } from './components/RashifalSection';
import { ServicesSection } from './components/ServicesSection';
import { UpdatesSection } from './components/UpdatesSection';
import type { Language } from './types/astrology';

export default function App() {
  const [lang, setLang] = useState<Language>('hi');
  const [numerologyDate, setNumerologyDate] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavigate = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSendDateToNumerology = useCallback((dateIso: string) => {
    setNumerologyDate(dateIso);
    const el = document.getElementById('numerology');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen text-[#2c2822]">
      <Navbar lang={lang} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          lang={lang}
          onLanguageChange={setLang}
          onNavigate={handleNavigate}
        />
        <ServicesSection lang={lang} onNavigate={handleNavigate} />
        <KundliSection
          lang={lang}
          onSendDateToNumerology={handleSendDateToNumerology}
        />
        <RashifalSection lang={lang} />
        <PlanetarySection lang={lang} />
        <ArticlesSection lang={lang} />
        <LifeGuidanceSection lang={lang} prefilledDate={numerologyDate} />
        <UpdatesSection lang={lang} onNavigate={handleNavigate} />
        <AboutSection lang={lang} />
        <FaqSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
