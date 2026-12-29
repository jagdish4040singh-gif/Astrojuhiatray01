export type Language = 'hi' | 'en';

export interface BilingualText {
  hi: string;
  en: string;
}

export interface KundliFormData {
  fullName: string;
  dateOfBirth: string;
  birthTime: string;
  birthPlace: string;
  gender: '' | 'female' | 'male' | 'other' | 'prefer_not';
}

export interface KundliValidationErrors {
  fullName?: string;
  dateOfBirth?: string;
  birthTime?: string;
  birthPlace?: string;
}

export interface KundliDemoHouse {
  houseNumber: number;
  label: BilingualText;
  focus: BilingualText;
  sampleStatus: BilingualText;
}

export interface KundliDemoResult {
  isDemo: true;
  referenceId: string;
  generatedAt: string;
  input: KundliFormData;
  notice: BilingualText;
  chartSummary: {
    lagna: BilingualText;
    moonSign: BilingualText;
    sunSign: BilingualText;
    nakshatra: BilingualText;
    mahadasha: BilingualText;
  };
  houses: KundliDemoHouse[];
  integrationNote: BilingualText;
}

export interface ServiceItem {
  id: string;
  number: string;
  iconKey:
    | 'compass'
    | 'moon'
    | 'orbit'
    | 'sun'
    | 'heart'
    | 'briefcase'
    | 'flame'
    | 'hash'
    | 'sparkles'
    | 'graduation'
    | 'baby'
    | 'shield';
  title: BilingualText;
  shortDesc: BilingualText;
  detailPoints: BilingualText[];
  actionLabel: BilingualText;
  targetSection: string;
}

export interface RashifalItem {
  id: string;
  symbol: string;
  name: BilingualText;
  dateRange: BilingualText;
  element: BilingualText;
  lord: BilingualText;
  summary: BilingualText;
  love: BilingualText;
  career: BilingualText;
  money: BilingualText;
  wellness: BilingualText;
  luckyColor: BilingualText;
  luckyNumber: string;
}

export interface PlanetGuideItem {
  id: 'rahu-ketu' | 'surya' | 'shani' | 'mangal' | 'sade-sati' | 'upay';
  title: BilingualText;
  subtitle: BilingualText;
  overview: BilingualText;
  positiveTraits: BilingualText[];
  challenges: BilingualText[];
  remedies: BilingualText[];
  cycleNote: BilingualText;
}

export interface TransitUpdateItem {
  id: string;
  planet: BilingualText;
  movement: BilingualText;
  timeframe: BilingualText;
  impact: BilingualText;
}

export interface LifeGuidanceItem {
  id: 'love' | 'career' | 'money' | 'debt' | 'family' | 'puja';
  title: BilingualText;
  houses: BilingualText;
  keyPlanets: BilingualText;
  description: BilingualText;
  insights: BilingualText[];
  reflectionPrompt: BilingualText;
}

export interface NumerologyMeaning {
  number: number;
  title: BilingualText;
  ruler: BilingualText;
  traits: BilingualText;
  strengths: BilingualText[];
  advice: BilingualText;
  luckyNumbers: string;
  friendlyNumbers: string;
  luckyColor: BilingualText;
  luckyDay: BilingualText;
  remedy: BilingualText;
}

export interface VideoUpdateItem {
  id: string;
  type: 'video' | 'short';
  title: BilingualText;
  category: BilingualText;
  duration: string;
  summary: BilingualText;
  keyTakeaways: BilingualText[];
  youtubeUrl?: string;
}

export interface LiveShowConfig {
  youtubeUrl: string;
  title: BilingualText;
  scheduleNote: BilingualText;
  description: BilingualText;
  isActive: boolean;
}

export interface VedicTipItem {
  id: string;
  dayLabel: BilingualText;
  title: BilingualText;
  body: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}
