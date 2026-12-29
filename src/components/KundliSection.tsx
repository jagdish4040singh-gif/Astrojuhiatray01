import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  BRAND_EMAIL,
  NUMEROLOGY_MEANINGS,
  RASHIFAL_LIST,
} from '../data/astrologyData';
import { DEFAULT_WHATSAPP_NUMBER } from '../data/dailyContent';
import {
  demoKundliProvider,
  formatGenderLabel,
  validateKundliForm,
} from '../services/kundliService';
import type {
  KundliDemoResult,
  KundliFormData,
  KundliValidationErrors,
  Language,
} from '../types/astrology';
import {
  calculateVedicNumerology,
  getSolarZodiacIdFromDate,
} from '../utils/numerology';
import { ZodiacLogo } from './ZodiacLogo';

interface KundliSectionProps {
  lang: Language;
  onSendDateToNumerology: (dateIso: string) => void;
}

const STORAGE_KEY_WHATSAPP = 'astro_juhi_atray_whatsapp_v2';

const INITIAL_FORM: KundliFormData = {
  fullName: '',
  dateOfBirth: '',
  birthTime: '',
  birthPlace: '',
  gender: '',
};

function loadSavedWhatsApp(): string {
  if (typeof window === 'undefined') return DEFAULT_WHATSAPP_NUMBER;
  try {
    return window.localStorage.getItem(STORAGE_KEY_WHATSAPP) || DEFAULT_WHATSAPP_NUMBER;
  } catch {
    return DEFAULT_WHATSAPP_NUMBER;
  }
}

/**
 * Clean North Indian diamond Kundli frame (structural layout only — no fabricated planets).
 */
function NorthIndianChartTemplate({ lang }: { lang: Language }) {
  return (
    <div className="mx-auto w-full max-w-[290px]">
      <svg
        viewBox="0 0 300 300"
        className="h-auto w-full rounded-2xl border border-[#d8c95a] bg-[#fffaf0]"
        role="img"
        aria-label={
          lang === 'hi'
            ? 'उत्तरी भारतीय जन्म कुंडली डेमो खाका (1 से 12 भाव)'
            : 'North Indian Kundli structural demo layout showing houses 1 to 12'
        }
      >
        <rect
          x="10"
          y="10"
          width="280"
          height="280"
          fill="#fffdf0"
          stroke="#8c7200"
          strokeWidth="1.6"
        />
        <line x1="10" y1="10" x2="290" y2="290" stroke="#8c7200" strokeWidth="1.2" />
        <line x1="290" y1="10" x2="10" y2="290" stroke="#8c7200" strokeWidth="1.2" />
        <polygon
          points="150,10 290,150 150,290 10,150"
          fill="none"
          stroke="#8c7200"
          strokeWidth="1.35"
        />

        <g
          fill="#5e4e00"
          fontSize="12"
          fontWeight="700"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
        >
          <text x="150" y="72">1</text>
          <text x="80" y="42">2</text>
          <text x="42" y="84">3</text>
          <text x="74" y="154">4</text>
          <text x="42" y="226">5</text>
          <text x="80" y="266">6</text>
          <text x="150" y="232">7</text>
          <text x="220" y="266">8</text>
          <text x="258" y="226">9</text>
          <text x="226" y="154">10</text>
          <text x="258" y="84">11</text>
          <text x="220" y="42">12</text>
        </g>

        <g
          fill="#6e5900"
          fontSize="9.5"
          fontWeight="700"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
        >
          <text x="150" y="92">{lang === 'hi' ? 'लग्न (परामर्श पर)' : 'Lagna (On Consult)'}</text>
          <text x="150" y="154">
            {lang === 'hi' ? 'विस्तृत चार्ट हेतु WhatsApp करें' : 'Full Chart via Consult'}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function KundliSection({
  lang,
  onSendDateToNumerology,
}: KundliSectionProps) {
  const [formData, setFormData] = useState<KundliFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<KundliValidationErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [result, setResult] = useState<KundliDemoResult | null>(null);
  const [whatsappNumber, setWhatsappNumber] = useState<string>(loadSavedWhatsApp);
  const [showNumberInput, setShowNumberInput] = useState(false);
  const [numberDraft, setNumberDraft] = useState<string>(loadSavedWhatsApp);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleFieldChange = (field: keyof KundliFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateKundliForm(formData, lang);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setApiError(null);
    setIsLoading(true);

    try {
      const demoResponse = await demoKundliProvider.generateKundli(formData);
      setResult(demoResponse);
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } catch {
      setApiError(
        lang === 'hi'
          ? 'प्रीव्यू तैयार करते समय समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Could not generate the preview right now. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setApiError(null);
    setResult(null);
    setCopiedSummary(false);
  };

  // Real mathematical public data calculated from user's Date of Birth
  const publicInsight = useMemo(() => {
    if (!result) return null;
    const numerology = calculateVedicNumerology(result.input.dateOfBirth);
    const solarId = getSolarZodiacIdFromDate(result.input.dateOfBirth);
    const solarSign = solarId
      ? RASHIFAL_LIST.find((r) => r.id === solarId) ?? null
      : null;
    const mulankMeaning = numerology
      ? NUMEROLOGY_MEANINGS[numerology.mulank]
      : null;
    const bhagyankMeaning = numerology
      ? NUMEROLOGY_MEANINGS[numerology.bhagyank]
      : null;

    return { numerology, solarSign, mulankMeaning, bhagyankMeaning };
  }, [result]);

  const buildConsultationMessage = () => {
    if (!result) return '';
    const solarText = publicInsight?.solarSign
      ? `${publicInsight.solarSign.name.hi} (${publicInsight.solarSign.name.en})`
      : 'N/A';
    const numText = publicInsight?.numerology
      ? `मूलांक ${publicInsight.numerology.mulank}, भाग्यांक ${publicInsight.numerology.bhagyank}`
      : 'N/A';

    return [
      'नमस्ते Astro Juhi Atray जी,',
      'मैं अपनी विस्तृत वैदिक जन्म कुंडली का विश्लेषण कराना चाहता/चाहती हूँ:',
      `• नाम: ${result.input.fullName}`,
      `• जन्म तारीख: ${result.input.dateOfBirth}`,
      `• जन्म समय: ${result.input.birthTime}`,
      `• जन्म स्थान: ${result.input.birthPlace}`,
      `• लिंग: ${formatGenderLabel(result.input.gender, 'hi')}`,
      `• सायन सूर्य राशि (Public Preview): ${solarText}`,
      `• अंक ज्योतिष: ${numText}`,
      'कृपया विस्तृत कुंडली विश्लेषण व समय की जानकारी दें। धन्यवाद!',
    ].join('\n');
  };

  const cleanWaDigits = whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = cleanWaDigits
    ? `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
        buildConsultationMessage()
      )}`
    : null;

  const handleSaveWhatsAppNumber = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = numberDraft.trim();
    setWhatsappNumber(cleaned);
    try {
      window.localStorage.setItem(STORAGE_KEY_WHATSAPP, cleaned);
    } catch {
      // Ignore storage error
    }
    setShowNumberInput(false);
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(buildConsultationMessage());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="kundli"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      <div className="rounded-[26px] border border-[#e4d77e] bg-[#fffdf0] p-6 shadow-[0_15px_40px_rgba(142,126,23,0.08)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Left Explanatory Column */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
                {lang === 'hi'
                  ? 'फ्री कुंडली डेमो + WhatsApp परामर्श'
                  : 'Free Kundli Preview + WhatsApp Connect'}
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.85rem,3vw,2.4rem)] leading-tight font-bold tracking-[-0.02em] text-[#2c2822]">
                {lang === 'hi'
                  ? 'अपनी जन्म जानकारी भरें'
                  : 'Enter Your Birth Details'}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.72] text-[#524d43]">
                {lang === 'hi'
                  ? 'विवरण भरते ही आपको अपनी जन्म तिथि के आधार पर तुरंत सामान्य सार्वजनिक जानकारी (सूर्य राशि, मूलांक, भाग्यांक और सामान्य मार्गदर्शन) दिखाई जाएगी। सटीक लग्न, चंद्र राशि, दशा व संपूर्ण व्यक्तिगत विश्लेषण के लिए नीचे WhatsApp पर संपर्क करें।'
                  : 'Submit your details to immediately view a genuine public profile (Solar Sign, Mulank, Bhagyank & general guidance) computed from your date of birth, then connect on WhatsApp for a detailed personal reading.'}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-[#e4d77e]/70 pt-5 text-[14px] text-[#524d43]">
                <p>
                  <span className="font-bold text-[#2c2822]">✦ </span>
                  {lang === 'hi'
                    ? 'तुरंत दिखने वाला डेटा: सायन सूर्य राशि, मूलांक, भाग्यांक और सामान्य राशि मार्गदर्शन।'
                    : 'Shown instantly: Solar Sign, Mulank, Bhagyank & general trait overview.'}
                </p>
                <p>
                  <span className="font-bold text-[#2c2822]">✦ </span>
                  {lang === 'hi'
                    ? 'विस्तृत कुंडली विश्लेषण: सटीक लग्न, ग्रह अंश, नक्षत्र व महादशा हेतु सीधे WhatsApp / ईमेल से जुड़ें।'
                    : 'Detailed reading: exact Lagna, Nakshatra, Dasha & remedies via WhatsApp / Email.'}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#fff8cf]/80 p-4 text-[13px] leading-relaxed text-[#5e4e00]">
              <p className="font-bold">
                {lang === 'hi' ? 'पारदर्शी सूचना' : 'Honest Notice'}
              </p>
              <p className="mt-1">
                {lang === 'hi'
                  ? 'हम किसी भी काल्पनिक ग्रह डिग्री या मनगढ़ंत लग्न को वास्तविक गणना के रूप में नहीं दिखाते।'
                  : 'We never present fabricated planetary degrees or mock Lagna as real calculations.'}
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <label
                  htmlFor="kundli-fullName"
                  className="mb-1.5 block text-[13px] font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'पूरा नाम' : 'Full Name'}{' '}
                  <span className="text-[#8a5500]" aria-hidden="true">*</span>
                </label>
                <input
                  id="kundli-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder={
                    lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Enter your full name'
                  }
                  aria-invalid={Boolean(errors.fullName)}
                  className={`min-h-[46px] w-full rounded-[12px] border bg-white px-3.5 py-2.5 text-[15px] text-[#2c2822] placeholder:text-[#8c8676] ${
                    errors.fullName ? 'border-[#b33a3a]' : 'border-[#d8cf9c]'
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kundli-dob"
                  className="mb-1.5 block text-[13px] font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म तारीख' : 'Date of Birth'}{' '}
                  <span className="text-[#8a5500]" aria-hidden="true">*</span>
                </label>
                <input
                  id="kundli-dob"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleFieldChange('dateOfBirth', e.target.value)}
                  aria-invalid={Boolean(errors.dateOfBirth)}
                  className={`tabular-nums min-h-[46px] w-full rounded-[12px] border bg-white px-3.5 py-2.5 text-[15px] text-[#2c2822] ${
                    errors.dateOfBirth ? 'border-[#b33a3a]' : 'border-[#d8cf9c]'
                  }`}
                />
                {errors.dateOfBirth && (
                  <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.dateOfBirth}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kundli-time"
                  className="mb-1.5 block text-[13px] font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म समय' : 'Birth Time'}{' '}
                  <span className="text-[#8a5500]" aria-hidden="true">*</span>
                </label>
                <input
                  id="kundli-time"
                  name="birthTime"
                  type="time"
                  value={formData.birthTime}
                  onChange={(e) => handleFieldChange('birthTime', e.target.value)}
                  aria-invalid={Boolean(errors.birthTime)}
                  className={`tabular-nums min-h-[46px] w-full rounded-[12px] border bg-white px-3.5 py-2.5 text-[15px] text-[#2c2822] ${
                    errors.birthTime ? 'border-[#b33a3a]' : 'border-[#d8cf9c]'
                  }`}
                />
                {errors.birthTime && (
                  <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.birthTime}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kundli-place"
                  className="mb-1.5 block text-[13px] font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म स्थान' : 'Birth Place'}{' '}
                  <span className="text-[#8a5500]" aria-hidden="true">*</span>
                </label>
                <input
                  id="kundli-place"
                  name="birthPlace"
                  type="text"
                  value={formData.birthPlace}
                  onChange={(e) => handleFieldChange('birthPlace', e.target.value)}
                  placeholder={lang === 'hi' ? 'शहर, राज्य' : 'City, State'}
                  aria-invalid={Boolean(errors.birthPlace)}
                  className={`min-h-[46px] w-full rounded-[12px] border bg-white px-3.5 py-2.5 text-[15px] text-[#2c2822] placeholder:text-[#8c8676] ${
                    errors.birthPlace ? 'border-[#b33a3a]' : 'border-[#d8cf9c]'
                  }`}
                />
                {errors.birthPlace && (
                  <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.birthPlace}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kundli-gender"
                  className="mb-1.5 block text-[13px] font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'लिंग (वैकल्पिक)' : 'Gender (Optional)'}
                </label>
                <select
                  id="kundli-gender"
                  name="gender"
                  value={formData.gender}
                  onChange={(e) => handleFieldChange('gender', e.target.value)}
                  className="min-h-[46px] w-full rounded-[12px] border border-[#d8cf9c] bg-white px-3.5 py-2.5 text-[15px] text-[#2c2822]"
                >
                  <option value="">
                    {lang === 'hi' ? 'चुनें (वैकल्पिक)' : 'Select (Optional)'}
                  </option>
                  <option value="female">{lang === 'hi' ? 'महिला' : 'Female'}</option>
                  <option value="male">{lang === 'hi' ? 'पुरुष' : 'Male'}</option>
                  <option value="other">{lang === 'hi' ? 'अन्य' : 'Other'}</option>
                  <option value="prefer_not">
                    {lang === 'hi' ? 'उल्लेख नहीं करना चाहते' : 'Prefer not to say'}
                  </option>
                </select>
              </div>

              {apiError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-[#e0b2b2] bg-[#fff3f3] p-3 text-sm font-medium text-[#8a2626] sm:col-span-2"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{apiError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2c2822] px-6 py-3 text-sm font-bold text-[#f1e135] transition-transform duration-150 hover:-translate-y-px hover:bg-[#1f1c17] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>
                        {lang === 'hi' ? 'तैयार हो रहा है...' : 'Preparing preview...'}
                      </span>
                    </>
                  ) : (
                    <span>
                      {lang === 'hi'
                        ? 'फ्री पब्लिक रिपोर्ट देखें'
                        : 'Show Free Public Profile'}
                    </span>
                  )}
                </button>

                {(formData.fullName ||
                  formData.dateOfBirth ||
                  formData.birthTime ||
                  formData.birthPlace ||
                  result) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#d4c356] bg-white px-5 py-2.5 text-sm font-semibold text-[#2c2822] hover:bg-[#fff8cf]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{lang === 'hi' ? 'रीसेट करें' : 'Reset'}</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Personalized Public Data Preview + WhatsApp Consultation Flow */}
        {result && publicInsight && (
          <div ref={resultRef} className="mt-8 border-t border-[#e4d77e] pt-8">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#bfd69e] bg-[#f3f7eb] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#356622]" />
                <div>
                  <p className="text-[15px] font-extrabold text-[#254917]">
                    {lang === 'hi'
                      ? `${result.input.fullName} जी, आपकी प्रारंभिक सार्वजनिक प्रोफाइल तैयार है`
                      : `${result.input.fullName}, your public birth-date profile is ready`}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#365928]">
                    {lang === 'hi'
                      ? 'नीचे दिख रही सूर्य राशि, मूलांक और भाग्यांक आपकी जन्म तिथि से गणितीय रूप से निकाले गए हैं। सटीक लग्न, चंद्र राशि, दशा व संपूर्ण व्यक्तिगत कुंडली हेतु कृपया WhatsApp पर संपर्क करें।'
                      : 'The Solar Sign, Mulank, and Bhagyank below are derived mathematically from your birth date. Connect via WhatsApp for a full personalized Vedic reading.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#a9c785] bg-white px-4 py-1.5 text-xs font-bold text-[#254917] hover:bg-[#eaf4d8]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{lang === 'hi' ? 'प्रिंट करें' : 'Print'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSendDateToNumerology(result.input.dateOfBirth)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#2c2822] px-4 py-1.5 text-xs font-bold text-[#f1e135] hover:bg-[#1f1c17]"
                >
                  <span>
                    {lang === 'hi' ? 'पूरा अंक ज्योतिष देखें' : 'Full Numerology'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              {/* Left: Chart Template + Entered Details */}
              <div className="space-y-5">
                <NorthIndianChartTemplate lang={lang} />

                <dl className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-white p-4 text-[14px]">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#615b50]">{lang === 'hi' ? 'नाम' : 'Name'}</dt>
                    <dd className="text-right font-bold text-[#2c2822]">{result.input.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#615b50]">{lang === 'hi' ? 'जन्म तारीख' : 'Date of Birth'}</dt>
                    <dd className="tabular-nums text-right font-bold text-[#2c2822]">{result.input.dateOfBirth}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#615b50]">{lang === 'hi' ? 'जन्म समय' : 'Birth Time'}</dt>
                    <dd className="tabular-nums text-right font-bold text-[#2c2822]">{result.input.birthTime}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#615b50]">{lang === 'hi' ? 'जन्म स्थान' : 'Birth Place'}</dt>
                    <dd className="text-right font-bold text-[#2c2822]">{result.input.birthPlace}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#615b50]">{lang === 'hi' ? 'लिंग' : 'Gender'}</dt>
                    <dd className="text-right font-semibold text-[#2c2822]">
                      {formatGenderLabel(result.input.gender, lang)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right: Instant Public Data Cards + WhatsApp CTA */}
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {publicInsight.solarSign && (
                    <div className="rounded-2xl border border-[#e4d77e] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-[#6e5900]">
                          {lang === 'hi' ? 'सूर्य राशि (सायन)' : 'Solar Sun Sign'}
                        </p>
                        <span className="text-[#6e5900]">
                          <ZodiacLogo signId={publicInsight.solarSign.id} className="h-6 w-6" />
                        </span>
                      </div>
                      <p className="font-display mt-1.5 text-xl font-bold text-[#2c2822]">
                        {lang === 'hi'
                          ? publicInsight.solarSign.name.hi
                          : publicInsight.solarSign.name.en}
                      </p>
                      <p className="mt-1 text-xs text-[#615b50]">
                        {lang === 'hi'
                          ? `${publicInsight.solarSign.element.hi} तत्व · ${publicInsight.solarSign.lord.hi}`
                          : `${publicInsight.solarSign.element.en} · ${publicInsight.solarSign.lord.en}`}
                      </p>
                    </div>
                  )}

                  {publicInsight.numerology && publicInsight.mulankMeaning && (
                    <div className="rounded-2xl border border-[#e4d77e] bg-white p-4">
                      <p className="text-[11px] font-bold text-[#6e5900]">
                        {lang === 'hi' ? 'मूलांक (Birth Day)' : 'Mulank (Birth Day)'}
                      </p>
                      <p className="tabular-nums font-display mt-1 text-3xl font-bold text-[#2c2822]">
                        {publicInsight.numerology.mulank}
                      </p>
                      <p className="mt-0.5 text-xs text-[#615b50]">
                        {lang === 'hi'
                          ? publicInsight.mulankMeaning.ruler.hi
                          : publicInsight.mulankMeaning.ruler.en}
                      </p>
                    </div>
                  )}

                  {publicInsight.numerology && publicInsight.bhagyankMeaning && (
                    <div className="rounded-2xl border border-[#e4d77e] bg-white p-4">
                      <p className="text-[11px] font-bold text-[#6e5900]">
                        {lang === 'hi' ? 'भाग्यांक (Life Path)' : 'Bhagyank (Life Path)'}
                      </p>
                      <p className="tabular-nums font-display mt-1 text-3xl font-bold text-[#2c2822]">
                        {publicInsight.numerology.bhagyank}
                      </p>
                      <p className="mt-0.5 text-xs text-[#615b50]">
                        {lang === 'hi'
                          ? publicInsight.bhagyankMeaning.ruler.hi
                          : publicInsight.bhagyankMeaning.ruler.en}
                      </p>
                    </div>
                  )}
                </div>

                {/* General Public Guidance from Solar Sign + Numerology */}
                {publicInsight.solarSign && publicInsight.mulankMeaning && (
                  <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                    <h3 className="font-display text-lg font-bold text-[#2c2822]">
                      {lang === 'hi'
                        ? 'प्रारंभिक सार्वजनिक मार्गदर्शन'
                        : 'Public Personality & Guidance Summary'}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#433e36]">
                      {lang === 'hi'
                        ? publicInsight.solarSign.summary.hi
                        : publicInsight.solarSign.summary.en}
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5c564b]">
                      <strong className="text-[#2c2822]">
                        {lang === 'hi'
                          ? `मूलांक ${publicInsight.mulankMeaning.number} सुझाव: `
                          : `Number ${publicInsight.mulankMeaning.number} note: `}
                      </strong>
                      {lang === 'hi'
                        ? publicInsight.mulankMeaning.advice.hi
                        : publicInsight.mulankMeaning.advice.en}
                    </p>
                    <p className="mt-2.5 text-xs font-semibold text-[#6e5900]">
                      {lang === 'hi'
                        ? 'लग्न, चंद्र राशि, नक्षत्र, योग व महादशा की सटीक गणना हेतु विस्तृत व्यक्तिगत परामर्श आवश्यक है।'
                        : 'Exact Ascendant, Moon Sign, Nakshatra & Dasha periods require a full personalized reading.'}
                    </p>
                  </div>
                )}

                {/* WhatsApp Detailed Consultation Card */}
                <div className="rounded-2xl border border-[#1f7a44]/30 bg-[#eef8f1] p-5 no-print">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#165931]">
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'hi'
                            ? 'विस्तृत कुंडली विश्लेषण के लिए WhatsApp पर संपर्क करें'
                            : 'Connect on WhatsApp for Full Kundli Reading'}
                        </span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#295c3c]">
                        {lang === 'hi'
                          ? 'ध्यान दें: WhatsApp पर व्यक्तिगत कुंडली विश्लेषण सशुल्क (Paid) है — इसमें आपकी पूरी कुंडली का विश्लेषण और सभी डाउट्स क्लियर किए जाते हैं। हर सेवा की फीस अलग होने के कारण भुगतान वेबसाइट पर नहीं दिखाया जाता।'
                          : 'Note: Personal Kundli analysis on WhatsApp is a paid consultation covering full chart review and Q&A. Fees vary by service and are shared directly on WhatsApp.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setNumberDraft(whatsappNumber);
                        setShowNumberInput((prev) => !prev);
                      }}
                      className="text-[11px] font-bold text-[#165931] underline underline-offset-2 hover:text-[#0d3b1f]"
                    >
                      {whatsappNumber
                        ? lang === 'hi'
                          ? 'नंबर बदलें'
                          : 'Edit Number'
                        : lang === 'hi'
                          ? 'WhatsApp नंबर सेट करें'
                          : 'Set WhatsApp Number'}
                    </button>
                  </div>

                  {showNumberInput && (
                    <form
                      onSubmit={handleSaveWhatsAppNumber}
                      className="mt-3 flex flex-col gap-2 sm:flex-row"
                    >
                      <input
                        type="tel"
                        value={numberDraft}
                        onChange={(e) => setNumberDraft(e.target.value)}
                        placeholder="9198XXXXXXXX"
                        className="tabular-nums min-h-[40px] flex-1 rounded-xl border border-[#8ecaa5] bg-white px-3 py-1.5 text-sm text-[#2c2822]"
                      />
                      <button
                        type="submit"
                        className="min-h-[40px] rounded-full bg-[#165931] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#104525]"
                      >
                        {lang === 'hi' ? 'सेव करें' : 'Save'}
                      </button>
                    </form>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#197a41] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#136032]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'hi'
                            ? 'WhatsApp पर भेजें'
                            : 'Send on WhatsApp'}
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowNumberInput(true)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#197a41] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#136032]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'hi'
                            ? 'WhatsApp नंबर जोड़कर भेजें'
                            : 'Add Number to Chat'}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#8ecaa5] bg-white px-4 py-2 text-xs font-bold text-[#165931] hover:bg-[#e1f3e7]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>{lang === 'hi' ? 'विवरण कॉपी हुआ' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{lang === 'hi' ? 'विवरण कॉपी करें' : 'Copy Details'}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(
                        `Kundli Reading Request — ${result.input.fullName}`
                      )}&body=${encodeURIComponent(buildConsultationMessage())}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-bold text-[#2c2822] hover:bg-[#fff8cf]"
                    >
                      <Mail className="h-4 w-4 text-[#6e5900]" />
                      <span>{lang === 'hi' ? 'ईमेल भेजें' : 'Email'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
