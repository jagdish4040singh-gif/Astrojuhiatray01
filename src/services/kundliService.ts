import type {
  KundliDemoResult,
  KundliFormData,
  KundliValidationErrors,
  Language,
} from '../types/astrology';

/**
 * Clean provider interface so a real Vedic ephemeris / Panchang API
 * (e.g., Prokerala, AstrologyAPI, Swiss Ephemeris backend route)
 * can be connected later without changing any UI component.
 */
export interface KundliCalculationProvider {
  generateKundli(data: KundliFormData): Promise<KundliDemoResult>;
}

export function validateKundliForm(
  data: KundliFormData,
  lang: Language
): KundliValidationErrors {
  const errors: KundliValidationErrors = {};
  const trimmedName = data.fullName.trim();
  const trimmedPlace = data.birthPlace.trim();

  if (!trimmedName) {
    errors.fullName =
      lang === 'hi' ? 'कृपया पूरा नाम दर्ज करें।' : 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName =
      lang === 'hi'
        ? 'नाम कम से कम 2 अक्षरों का होना चाहिए।'
        : 'Name must be at least 2 characters.';
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth =
      lang === 'hi' ? 'कृपया जन्म तारीख चुनें।' : 'Please select your date of birth.';
  } else {
    const selected = new Date(data.dateOfBirth);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (Number.isNaN(selected.getTime()) || selected > today) {
      errors.dateOfBirth =
        lang === 'hi'
          ? 'जन्म तारीख भविष्य की नहीं हो सकती।'
          : 'Date of birth cannot be in the future.';
    } else if (selected.getFullYear() < 1900) {
      errors.dateOfBirth =
        lang === 'hi'
          ? 'कृपया 1900 के बाद की मान्य जन्म तारीख चुनें।'
          : 'Please enter a valid year after 1900.';
    }
  }

  if (!data.birthTime) {
    errors.birthTime =
      lang === 'hi' ? 'कृपया जन्म समय दर्ज करें।' : 'Please enter your birth time.';
  }

  if (!trimmedPlace) {
    errors.birthPlace =
      lang === 'hi'
        ? 'कृपया जन्म स्थान (शहर, राज्य) लिखें।'
        : 'Please enter your birth place (City, State).';
  } else if (trimmedPlace.length < 2) {
    errors.birthPlace =
      lang === 'hi'
        ? 'कृपया सही शहर या राज्य का नाम लिखें।'
        : 'Please provide a valid city or state name.';
  }

  return errors;
}

const HOUSE_TEMPLATES: KundliDemoResult['houses'] = [
  {
    houseNumber: 1,
    label: { hi: 'प्रथम भाव (लग्न)', en: '1st House (Ascendant)' },
    focus: { hi: 'स्वभाव, व्यक्तित्व व स्वास्थ्य', en: 'Self, personality & vitality' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 2,
    label: { hi: 'द्वितीय भाव (धन)', en: '2nd House (Wealth)' },
    focus: { hi: 'वाणी, परिवार व संचित धन', en: 'Family, speech & savings' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 4,
    label: { hi: 'चतुर्थ भाव (सुख)', en: '4th House (Home)' },
    focus: { hi: 'मानसिक शांति, घर व माता', en: 'Emotional peace, home & roots' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 5,
    label: { hi: 'पंचम भाव (बुद्धि)', en: '5th House (Intellect)' },
    focus: { hi: 'शिक्षा, रचनात्मकता व संतान', en: 'Learning, creativity & wisdom' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 7,
    label: { hi: 'सप्तम भाव (विवाह)', en: '7th House (Partnership)' },
    focus: { hi: 'जीवनसाथी व साझेदारी', en: 'Relationships & partnerships' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 9,
    label: { hi: 'नवम भाव (भाग्य)', en: '9th House (Dharma)' },
    focus: { hi: 'धर्म, उच्च शिक्षा व मार्गदर्शन', en: 'Purpose, ethics & guidance' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 10,
    label: { hi: 'दशम भाव (कर्म)', en: '10th House (Career)' },
    focus: { hi: 'आजीविका, प्रतिष्ठा व कार्यक्षेत्र', en: 'Career, effort & reputation' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
  {
    houseNumber: 11,
    label: { hi: 'एकादश भाव (लाभ)', en: '11th House (Gains)' },
    focus: { hi: 'आय, मित्रता व इच्छाएँ', en: 'Income, network & aspirations' },
    sampleStatus: { hi: 'API जोड़ने पर दिखेगा', en: 'Pending live API' },
  },
];

/**
 * Demo provider implementation.
 * Intentionally does NOT fabricate planetary degrees, Lagna, or Nakshatra.
 */
export const demoKundliProvider: KundliCalculationProvider = {
  async generateKundli(data: KundliFormData): Promise<KundliDemoResult> {
    await new Promise((resolve) => setTimeout(resolve, 650));

    const now = new Date();
    const shortStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(now.getDate()).padStart(2, '0')}-${String(now.getMinutes()).padStart(
      2,
      '0'
    )}${String(now.getSeconds()).padStart(2, '0')}`;

    return {
      isDemo: true,
      referenceId: `DEMO-${shortStamp}`,
      generatedAt: now.toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      input: {
        ...data,
        fullName: data.fullName.trim(),
        birthPlace: data.birthPlace.trim(),
      },
      notice: {
        hi: 'यह केवल एक डेमो प्रीव्यू है। इसमें वास्तविक ग्रह स्थिति, लग्न, राशि, नक्षत्र या दशा की गणना नहीं की गई है।',
        en: 'This is a Demo Preview only. No real planetary positions, Ascendant, Moon Sign, Nakshatra, or Dasha calculations have been performed.',
      },
      chartSummary: {
        lagna: {
          hi: 'गणना सेवा आवश्यक (Demo)',
          en: 'Calculation API required (Demo)',
        },
        moonSign: {
          hi: 'गणना सेवा आवश्यक (Demo)',
          en: 'Calculation API required (Demo)',
        },
        sunSign: {
          hi: 'गणना सेवा आवश्यक (Demo)',
          en: 'Calculation API required (Demo)',
        },
        nakshatra: {
          hi: 'गणना सेवा आवश्यक (Demo)',
          en: 'Calculation API required (Demo)',
        },
        mahadasha: {
          hi: 'गणना सेवा आवश्यक (Demo)',
          en: 'Calculation API required (Demo)',
        },
      },
      houses: HOUSE_TEMPLATES,
      integrationNote: {
        hi: 'वास्तविक कुंडली गणना जोड़ने के लिए src/services/kundliService.ts में KundliCalculationProvider को अपने प्रमाणित पंचांग / एफेमेरिस बैकएंड API से कनेक्ट करें।',
        en: 'To connect genuine birth-chart calculations later, implement KundliCalculationProvider in src/services/kundliService.ts against a verified Panchang / ephemeris backend route.',
      },
    };
  },
};

export function formatGenderLabel(
  gender: KundliFormData['gender'],
  lang: Language
): string {
  switch (gender) {
    case 'female':
      return lang === 'hi' ? 'महिला' : 'Female';
    case 'male':
      return lang === 'hi' ? 'पुरुष' : 'Male';
    case 'other':
      return lang === 'hi' ? 'अन्य' : 'Other';
    case 'prefer_not':
      return lang === 'hi' ? 'उल्लेख नहीं' : 'Prefer not to say';
    default:
      return lang === 'hi' ? 'वैकल्पिक (खाली)' : 'Optional (not provided)';
  }
}
