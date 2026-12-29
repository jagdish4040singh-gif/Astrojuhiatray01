import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  LocateFixed,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { BRAND_EMAIL } from '../data/astrologyData';
import {
  DEFAULT_WHATSAPP_NUMBER,
  DISPLAY_WHATSAPP_NUMBER,
} from '../data/dailyContent';
import type { Language } from '../types/astrology';

interface ContactSectionProps {
  lang: Language;
}

const CONSULT_TOPICS = [
  { value: 'kundli', hi: 'संपूर्ण जन्म कुंडली विश्लेषण', en: 'Full Birth Chart (Kundli) Analysis' },
  { value: 'career', hi: 'करियर, जॉब या बिज़नेस मार्गदर्शन', en: 'Career, Job or Business Guidance' },
  { value: 'education', hi: 'शिक्षा व परीक्षा सफलता', en: 'Education & Academic Path' },
  { value: 'marriage', hi: 'प्रेम, विवाह व गुण मिलान', en: 'Love, Marriage & Compatibility' },
  { value: 'child', hi: 'संतान सुख व नामकरण संस्कार', en: 'Children & Naming Ceremony' },
  { value: 'dasha', hi: 'राहु-केतु, साढ़े साती व मंगल दशा', en: 'Rahu-Ketu, Sade Sati & Mangal Dasha' },
  { value: 'debt', hi: 'कर्ज मुक्ति व आर्थिक संतुलन', en: 'Debt Relief & Financial Stability' },
  { value: 'puja', hi: 'पूजा-पाठ, शांति अनुष्ठान व उपाय', en: 'Puja, Shanti Rituals & Remedies' },
  { value: 'numerology', hi: 'अंक ज्योतिष (मूलांक / भाग्यांक / नाम)', en: 'Numerology (Mulank / Name Correction)' },
  { value: 'other', hi: 'अन्य व्यक्तिगत प्रश्न', en: 'Other Personal Question' },
];

export function ContactSection({ lang }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [gender, setGender] = useState('');
  const [topic, setTopic] = useState('kundli');

  // Structured Current Address + Live GPS
  const [stateName, setStateName] = useState('');
  const [cityName, setCityName] = useState('');
  const [villageColony, setVillageColony] = useState('');
  const [pincode, setPincode] = useState('');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [question, setQuestion] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [waLaunched, setWaLaunched] = useState(false);

  const fullAddressParts = [
    villageColony.trim(),
    cityName.trim(),
    stateName.trim(),
    pincode.trim() ? `PIN: ${pincode.trim()}` : '',
  ].filter(Boolean);
  const assembledAddress = fullAddressParts.join(', ');

  const handleDetectGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus({
        type: 'err',
        text:
          lang === 'hi'
            ? 'आपके ब्राउज़र में लाइव GPS सुविधा उपलब्ध नहीं है। कृपया पता हाथ से भरें।'
            : 'Geolocation is not supported in this browser. Please enter your address manually.',
      });
      return;
    }

    setGpsLoading(true);
    setGpsStatus(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        setGpsCoords({ lat, lng });

        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
            {
              headers: {
                Accept: 'application/json',
              },
            }
          );

          if (resp.ok) {
            const data = await resp.json();
            const addr = data?.address || {};
            const detectedState = addr.state || '';
            const detectedCity =
              addr.city ||
              addr.town ||
              addr.county ||
              addr.state_district ||
              addr.district ||
              '';
            const detectedVillage =
              addr.village ||
              addr.suburb ||
              addr.neighbourhood ||
              addr.residential ||
              addr.road ||
              addr.hamlet ||
              '';
            const detectedPin = addr.postcode || '';

            if (detectedState) setStateName(detectedState);
            if (detectedCity) setCityName(detectedCity);
            if (detectedVillage) setVillageColony(detectedVillage);
            if (detectedPin) setPincode(detectedPin);

            setGpsStatus({
              type: 'ok',
              text:
                lang === 'hi'
                  ? `लाइव लोकेशन मिल गई (${lat}, ${lng})। कृपया पता जांच लें या गाँव/कॉलोनी जोड़ें।`
                  : `Live location captured (${lat}, ${lng}). Review or refine village/colony below.`,
            });
          } else {
            setGpsStatus({
              type: 'ok',
              text:
                lang === 'hi'
                  ? `GPS निर्देशांक मिल गए (${lat}, ${lng})। कृपया राज्य/शहर/पिनकोड लिखें।`
                  : `GPS coordinates captured (${lat}, ${lng}). Please complete state/city/pincode.`,
            });
          }
        } catch {
          setGpsStatus({
            type: 'ok',
            text:
              lang === 'hi'
                ? `GPS निर्देशांक मिल गए (${lat}, ${lng})। कृपया राज्य/शहर/पिनकोड लिखें।`
                : `GPS coordinates captured (${lat}, ${lng}). Please complete address fields.`,
          });
        } finally {
          setGpsLoading(false);
        }
      },
      (error) => {
        setGpsLoading(false);
        const deniedMsg =
          error.code === error.PERMISSION_DENIED
            ? lang === 'hi'
              ? 'लोकेशन अनुमति बंद है। ब्राउज़र में Allow करें या पता स्वयं लिखें।'
              : 'Location permission denied. Allow access or type your address manually.'
            : lang === 'hi'
              ? 'लाइव लोकेशन नहीं मिल सकी। कृपया राज्य, शहर, गाँव/कॉलोनी और पिनकोड हाथ से भरें।'
              : 'Could not detect live location. Please enter your address manually.';
        setGpsStatus({ type: 'err', text: deniedMsg });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const selectedTopicObj =
    CONSULT_TOPICS.find((t) => t.value === topic) ?? CONSULT_TOPICS[0];

  const buildWhatsAppMessage = () => {
    const mapLink = gpsCoords
      ? `https://maps.google.com/?q=${gpsCoords.lat},${gpsCoords.lng}`
      : '';

    const lines = [
      'नमस्ते Astro Juhi Atray जी,',
      'मैं विस्तृत कुंडली विश्लेषण / ज्योतिष परामर्श के लिए जुड़ना चाहता/चाहती हूँ।',
      '',
      '— जन्म व व्यक्तिगत विवरण —',
      `• पूरा नाम: ${fullName.trim() || '-'}`,
      phone.trim() ? `• संपर्क नंबर: ${phone.trim()}` : null,
      `• जन्म तारीख: ${dob || '-'}`,
      `• जन्म समय: ${birthTime || '-'}`,
      `• जन्म स्थान: ${birthPlace.trim() || '-'}`,
      gender ? `• लिंग: ${gender}` : null,
      `• परामर्श विषय: ${selectedTopicObj.hi}`,
      '',
      '— वर्तमान पता व लोकेशन —',
      stateName.trim() ? `• राज्य: ${stateName.trim()}` : null,
      cityName.trim() ? `• शहर / जिला: ${cityName.trim()}` : null,
      villageColony.trim() ? `• गाँव / कॉलोनी: ${villageColony.trim()}` : null,
      pincode.trim() ? `• पिन कोड: ${pincode.trim()}` : null,
      assembledAddress ? `• पूरा पता: ${assembledAddress}` : null,
      gpsCoords ? `• लाइव GPS लोकेशन: ${gpsCoords.lat}, ${gpsCoords.lng}` : null,
      mapLink ? `• मैप लिंक: ${mapLink}` : null,
      question.trim() ? `\n• मेरा प्रश्न / डाउट:\n${question.trim()}` : null,
      '',
      'कृपया परामर्श समय और शुल्क (Fees) की जानकारी प्रदान करें। धन्यवाद!',
    ];

    return lines.filter((line): line is string => Boolean(line)).join('\n');
  };

  const handleConnectWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !dob || !birthTime || !birthPlace.trim()) {
      setFormError(
        lang === 'hi'
          ? 'कृपया पूरा नाम, जन्म तारीख, जन्म समय और जन्म स्थान अवश्य भरें।'
          : 'Please enter your Full Name, Date of Birth, Birth Time, and Birth Place.'
      );
      return;
    }

    setFormError(null);
    const messageText = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageText
    )}`;
    setWaLaunched(true);

    // Open WhatsApp cleanly without using window.alert
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2500);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1160px] px-5 pt-10 pb-16 md:pb-24"
    >
      <div className="rounded-[28px] border border-[#e4d77e] bg-gradient-to-br from-[#fffdf2] via-[#fff8cf] to-[#f8eebe] p-5 shadow-[0_24px_60px_rgba(140,114,0,0.12)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.38fr] lg:items-start">
          {/* Left Column: Paid Consultation Policy + Direct Contacts */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
                {lang === 'hi'
                  ? 'कनेक्ट करें · व्यक्तिगत परामर्श'
                  : 'Connect · Personal Consultation'}
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3.2vw,2.5rem)] leading-tight font-bold tracking-[-0.02em] text-[#2c2822]">
                {lang === 'hi'
                  ? 'सीधे WhatsApp पर जुड़ें'
                  : 'Connect Directly on WhatsApp'}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#524d43]">
                {lang === 'hi'
                  ? 'अपनी जन्म जानकारी और वर्तमान पता/लाइव लोकेशन भरें। बटन दबाते ही आपका पूरा विवरण सीधे हमारे आधिकारिक WhatsApp नंबर पर पहले से लिखकर खुल जाएगा।'
                  : 'Enter your birth details and current address / live GPS location. One tap opens our official WhatsApp chat with your complete intake form pre-filled.'}
              </p>
            </div>

            {/* Honest Paid Consultation & Custom Fee Notice (Strictly before Connect button) */}
            <div className="rounded-2xl border border-[#197a41]/30 bg-[#eef8f1] p-5 text-[#184c2c]">
              <p className="flex items-center gap-2 text-sm font-extrabold text-[#124d29]">
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'परामर्श एवं शुल्क (Fees) संबंधी आवश्यक सूचना'
                    : 'Important Fee & Consultation Notice'}
                </span>
              </p>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-[#225836]">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="font-bold">•</span>
                  <span>
                    {lang === 'hi'
                      ? 'WhatsApp पर व्यक्तिगत परामर्श के लिए शुल्क (Fees) लागू है।'
                      : 'Personal consultation on WhatsApp is a paid service.'}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="font-bold">•</span>
                  <span>
                    {lang === 'hi'
                      ? 'इसमें आपकी पूरी जन्म कुंडली का गहराई से विश्लेषण किया जाएगा और आपके सभी सवालों व डाउट्स का स्पष्ट समाधान बताया जाएगा।'
                      : 'Includes complete birth-chart analysis and clear answers to all your doubts.'}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="font-bold">•</span>
                  <span>
                    {lang === 'hi'
                      ? 'हम वेबसाइट पर पेमेंट/फीस शो नहीं करते, क्योंकि हर सेवा और विषय का शुल्क अलग-अलग होता है। WhatsApp पर जुड़ने के बाद आपको सही शुल्क व समय बताया जाएगा।'
                      : 'We do not display prices on the website because fees vary by service. Exact details are shared on WhatsApp after you connect.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Official Verified Contact Details */}
            <div className="space-y-3 rounded-2xl border border-[#e4d77e] bg-white/85 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#197a41] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#6e5900]">
                    {lang === 'hi' ? 'आधिकारिक WhatsApp नंबर' : 'Official WhatsApp'}
                  </p>
                  <a
                    href={`https://wa.me/${DEFAULT_WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-[16px] font-extrabold text-[#165931] hover:underline"
                  >
                    {DISPLAY_WHATSAPP_NUMBER}
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fff5a8] text-[#5e4e00]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#6e5900]">
                      {lang === 'hi' ? 'ईमेल संपर्क' : 'Email Support'}
                    </p>
                    <a
                      href={`mailto:${BRAND_EMAIL}`}
                      className="block truncate text-[14.5px] font-bold text-[#2c2822] hover:text-[#6e5900]"
                    >
                      {BRAND_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[#d6c989] bg-white px-3 py-1 text-[11px] font-bold text-[#2c2822] hover:bg-[#fff8cf]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2e6b1e]" />
                      <span>{lang === 'hi' ? 'कॉपी' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'hi' ? 'कॉपी' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Complete Astrologer Intake + Live GPS Address Form */}
          <form
            onSubmit={handleConnectWhatsApp}
            noValidate
            className="rounded-[24px] border border-[#e4d77e] bg-white/95 p-5 shadow-[0_14px_38px_rgba(44,40,34,0.08)] sm:p-7"
          >
            <div className="mb-5 border-b border-[var(--line)] pb-4">
              <h3 className="font-display text-2xl font-bold text-[#2c2822]">
                {lang === 'hi'
                  ? 'कुंडली परामर्श कनेक्ट फॉर्म'
                  : 'WhatsApp Consultation Intake Form'}
              </h3>
              <p className="mt-1 text-xs text-[#615b50]">
                {lang === 'hi'
                  ? 'कृपया सही जन्म विवरण और वर्तमान पता भरें ताकि आपका संदेश तुरंत WhatsApp पर भेजा जा सके।'
                  : 'Fill accurate birth details and current location to send directly to WhatsApp.'}
              </p>
            </div>

            {/* Section 1: Birth & Personal Details */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="wa-fullname"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'पूरा नाम (Full Name)' : 'Full Name'} *
                </label>
                <input
                  id="wa-fullname"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setFormError(null);
                  }}
                  placeholder={lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Enter your full name'}
                  className="min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-dob"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म तारीख (Date of Birth)' : 'Date of Birth'} *
                </label>
                <input
                  id="wa-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => {
                    setDob(e.target.value);
                    setFormError(null);
                  }}
                  className="tabular-nums min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-time"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म समय (Birth Time)' : 'Birth Time'} *
                </label>
                <input
                  id="wa-time"
                  type="time"
                  value={birthTime}
                  onChange={(e) => {
                    setBirthTime(e.target.value);
                    setFormError(null);
                  }}
                  className="tabular-nums min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-birthplace"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'जन्म स्थान (Birth Place)' : 'Birth Place'} *
                </label>
                <input
                  id="wa-birthplace"
                  type="text"
                  value={birthPlace}
                  onChange={(e) => {
                    setBirthPlace(e.target.value);
                    setFormError(null);
                  }}
                  placeholder={lang === 'hi' ? 'जैसे: इंदौर, मध्य प्रदेश' : 'e.g. Indore, MP'}
                  className="min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-phone"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'मोबाइल नंबर (वैकल्पिक)' : 'Phone Number (Optional)'}
                </label>
                <input
                  id="wa-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="tabular-nums min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-gender"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'लिंग (वैकल्पिक)' : 'Gender (Optional)'}
                </label>
                <select
                  id="wa-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                >
                  <option value="">{lang === 'hi' ? 'चुनें' : 'Select'}</option>
                  <option value="महिला">{lang === 'hi' ? 'महिला' : 'Female'}</option>
                  <option value="पुरुष">{lang === 'hi' ? 'पुरुष' : 'Male'}</option>
                  <option value="अन्य">{lang === 'hi' ? 'अन्य' : 'Other'}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="wa-topic"
                  className="mb-1 block text-xs font-bold text-[#433e36]"
                >
                  {lang === 'hi' ? 'परामर्श का विषय' : 'Consultation Topic'}
                </label>
                <select
                  id="wa-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
                >
                  {CONSULT_TOPICS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {lang === 'hi' ? item.hi : item.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Section 2: Current Address + One-Click Live GPS */}
            <div className="mt-5 rounded-2xl border border-[#e4d77e] bg-[#faf7e8] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#433e36]">
                  <MapPin className="h-4 w-4 text-[#6e5900]" />
                  <span>
                    {lang === 'hi'
                      ? 'वर्तमान पता एवं लाइव GPS लोकेशन'
                      : 'Current Address & Live GPS'}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={handleDetectGps}
                  disabled={gpsLoading}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#c4ad14] bg-[#f1e135] px-3.5 py-1.5 text-xs font-bold text-[#2c2822] transition-transform hover:bg-[#e5cf1a] active:scale-95 disabled:opacity-70"
                >
                  {gpsLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>{lang === 'hi' ? 'खोज रहा है...' : 'Detecting...'}</span>
                    </>
                  ) : (
                    <>
                      <LocateFixed className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'hi'
                          ? 'लाइव GPS लोकेशन पकड़ें'
                          : 'Use Live GPS'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {gpsStatus && (
                <p
                  className={`mt-2.5 flex items-start gap-1.5 text-xs font-semibold ${
                    gpsStatus.type === 'ok' ? 'text-[#255d2b]' : 'text-[#9a2b2b]'
                  }`}
                >
                  {gpsStatus.type === 'ok' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{gpsStatus.text}</span>
                </p>
              )}

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wa-state"
                    className="mb-1 block text-[11.5px] font-bold text-[#4c463c]"
                  >
                    {lang === 'hi' ? 'राज्य (State)' : 'State'}
                  </label>
                  <input
                    id="wa-state"
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: मध्य प्रदेश' : 'e.g. Madhya Pradesh'}
                    className="min-h-[40px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-city"
                    className="mb-1 block text-[11.5px] font-bold text-[#4c463c]"
                  >
                    {lang === 'hi' ? 'शहर / जिला (City)' : 'City / District'}
                  </label>
                  <input
                    id="wa-city"
                    type="text"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: भोपाल' : 'e.g. Bhopal'}
                    className="min-h-[40px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-village"
                    className="mb-1 block text-[11.5px] font-bold text-[#4c463c]"
                  >
                    {lang === 'hi'
                      ? 'गाँव / कॉलोनी / मोहल्ला'
                      : 'Village / Colony / Area'}
                  </label>
                  <input
                    id="wa-village"
                    type="text"
                    value={villageColony}
                    onChange={(e) => setVillageColony(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'अपना गाँव या कॉलोनी लिखें'
                        : 'Enter village or colony'
                    }
                    className="min-h-[40px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-pin"
                    className="mb-1 block text-[11.5px] font-bold text-[#4c463c]"
                  >
                    {lang === 'hi' ? 'पिन कोड (Pincode)' : 'Pincode'}
                  </label>
                  <input
                    id="wa-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="462001"
                    className="tabular-nums min-h-[40px] w-full rounded-xl border border-[#d8cf9c] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                  />
                </div>
              </div>

              {(assembledAddress || gpsCoords) && (
                <div className="mt-3 rounded-xl border border-[#dfd060] bg-white/90 px-3.5 py-2.5 text-[12px] text-[#2c2822]">
                  <p className="font-bold text-[#6e5900]">
                    {lang === 'hi' ? 'तैयार पूरा पता:' : 'Full Address Preview:'}
                  </p>
                  {assembledAddress && <p className="mt-0.5">{assembledAddress}</p>}
                  {gpsCoords && (
                    <a
                      href={`https://maps.google.com/?q=${gpsCoords.lat},${gpsCoords.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular-nums mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#197a41] underline"
                    >
                      <LocateFixed className="h-3 w-3" />
                      <span>
                        GPS: {gpsCoords.lat}, {gpsCoords.lng} (
                        {lang === 'hi' ? 'मैप देखें' : 'View Map'})
                      </span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Section 3: Question / Doubt */}
            <div className="mt-4">
              <label
                htmlFor="wa-question"
                className="mb-1 block text-xs font-bold text-[#433e36]"
              >
                {lang === 'hi'
                  ? 'आपका प्रश्न / डाउट (वैकल्पिक)'
                  : 'Your Question or Doubt (Optional)'}
              </label>
              <textarea
                id="wa-question"
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'जैसे: करियर, विवाह, कर्ज मुक्ति या महादशा के बारे में पूछना है...'
                    : 'e.g. Questions regarding career, marriage, debt relief or Dasha...'
                }
                className="w-full rounded-xl border border-[#d8cf9c] bg-white px-3.5 py-2 text-sm text-[#2c2822]"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#9a2b2b]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            {waLaunched && (
              <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#165931]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'आपका संदेश WhatsApp में तैयार कर दिया गया है — बस Send दबाएँ।'
                    : 'Your message is ready inside WhatsApp — just tap Send.'}
                </span>
              </p>
            )}

            {/* Pre-Button Reminder */}
            <p className="mt-4 text-[11.5px] font-semibold text-[#6e5900]">
              {lang === 'hi'
                ? '※ ध्यान दें: व्यक्तिगत परामर्श सशुल्क (Paid) है। हर विषय का शुल्क अलग होता है, जो WhatsApp पर बताया जाएगा।'
                : '※ Note: Personal consultation is paid; exact fee is shared on WhatsApp based on your query.'}
            </p>

            {/* Primary WhatsApp Connect Actions */}
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#197a41] px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:-translate-y-px hover:bg-[#136032] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === 'hi'
                    ? 'WhatsApp पर भेजें व कनेक्ट करें'
                    : 'Send & Connect on WhatsApp'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-[#d6c989] bg-white px-4 py-2.5 text-xs font-bold text-[#2c2822] hover:bg-[#fff8cf]"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-4 w-4 text-[#2e6b1e]" />
                    <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#6e5900]" />
                    <span>{lang === 'hi' ? 'मैसेज कॉपी करें' : 'Copy Text'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
