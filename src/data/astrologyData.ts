import type {
  FaqItem,
  LifeGuidanceItem,
  NumerologyMeaning,
  PlanetGuideItem,
  RashifalItem,
  ServiceItem,
} from '../types/astrology';

export const BRAND_EMAIL = 'juhi.atray@gmail.com';

export const ASTROLOGY_SERVICES: ServiceItem[] = [
  {
    id: 'kundli-analysis',
    number: '01',
    iconKey: 'compass',
    title: { hi: 'कुंडली विश्लेषण', en: 'Kundli Analysis' },
    shortDesc: {
      hi: 'जन्म कुंडली, लग्न, भावों और ग्रहों की स्थिति से जुड़ी सरल वैदिक जानकारी।',
      en: 'Traditional overview of birth chart, Ascendant (Lagna), houses, and planetary placements.',
    },
    detailPoints: [
      {
        hi: 'लग्न, चंद्र राशि और सूर्य राशि का आधारभूत परिचय।',
        en: 'Core concepts of Lagna, Moon Sign, and Sun Sign in Vedic astrology.',
      },
      {
        hi: 'बारह भावों (घर) का जीवन के अलग-अलग पहलुओं से संबंध।',
        en: 'How the 12 Bhavas correspond to self, family, career, and relationships.',
      },
      {
        hi: 'वास्तविक कुंडली गणना के लिए जन्म तिथि, समय व स्थान का महत्व।',
        en: 'Why accurate birth date, time, and city matter for genuine chart calculation.',
      },
    ],
    actionLabel: { hi: 'कुंडली डेमो खोलें', en: 'Open Kundli Demo' },
    targetSection: '#kundli',
  },
  {
    id: 'daily-rashifal',
    number: '02',
    iconKey: 'moon',
    title: { hi: 'दैनिक राशिफल', en: 'Daily Rashifal' },
    shortDesc: {
      hi: 'बारह राशियों के लिए सामान्य दैनिक संकेत, प्रेम, करियर और सकारात्मक दृष्टिकोण।',
      en: 'Daily sample indications across all 12 zodiac signs for balance, work, and harmony.',
    },
    detailPoints: [
      {
        hi: 'मेष से मीन तक सभी 12 राशियों का सरल हिंदी व अंग्रेजी में सारांश।',
        en: 'Structured daily summaries for Aries through Pisces in Hindi and English.',
      },
      {
        hi: 'प्रेम, करियर, धन और दिनचर्या के लिए व्यावहारिक सुझाव।',
        en: 'Practical perspectives on relationships, work focus, finances, and wellness.',
      },
      {
        hi: 'नमूना सामग्री को समय-समय पर आसानी से अपडेट किया जा सकता है।',
        en: 'Editable sample content structure ready for daily publishing.',
      },
    ],
    actionLabel: { hi: 'राशिफल देखें', en: 'View Rashifal' },
    targetSection: '#rashifal',
  },
  {
    id: 'rahu-ketu-mahadasha',
    number: '03',
    iconKey: 'orbit',
    title: { hi: 'राहु-केतु महादशा', en: 'Rahu Ketu Mahadasha' },
    shortDesc: {
      hi: 'राहु (18 वर्ष) और केतु (7 वर्ष) की महादशा का आध्यात्मिक व कर्मगत दृष्टिकोण।',
      en: 'Calm, balanced insight into Rahu (18 yrs) and Ketu (7 yrs) planetary cycles.',
    },
    detailPoints: [
      {
        hi: 'भय के बिना राहु-केतु की ऊर्जा को समझने का सकारात्मक नजरिया।',
        en: 'A fear-free, constructive way to understand lunar node cycles.',
      },
      {
        hi: 'अनुशासन, धैर्य, ध्यान और आत्म-चिंतन की पारंपरिक भूमिका।',
        en: 'Traditional emphasis on discipline, clarity, meditation, and self-reflection.',
      },
      {
        hi: 'अंतरदशा और जीवन के बदलावों की सामान्य पहचान।',
        en: 'General context on sub-periods and periods of transition.',
      },
    ],
    actionLabel: { hi: 'महादशा समझें', en: 'Explore Mahadasha' },
    targetSection: '#planets',
  },
  {
    id: 'planetary-effects',
    number: '04',
    iconKey: 'sun',
    title: {
      hi: 'सूर्य, शनि व मंगल प्रभाव',
      en: 'Surya, Shani & Mangal Effects',
    },
    shortDesc: {
      hi: 'सूर्य का आत्मबल, शनि का अनुशासन और मंगल की ऊर्जा का संतुलित परिचय।',
      en: 'Balanced overview of Sun vitality, Saturn discipline, and Mars energy.',
    },
    detailPoints: [
      {
        hi: 'सूर्य: आत्मविश्वास, नेतृत्व क्षमता और स्पष्ट लक्ष्य।',
        en: 'Surya: confidence, leadership, purpose, and inner clarity.',
      },
      {
        hi: 'शनि: कर्म, धैर्य, परिश्रम और साढ़े साती की जागरूक समझ।',
        en: 'Shani: patience, responsibility, steady effort, and Sade Sati awareness.',
      },
      {
        hi: 'मंगल: साहस, क्रियाशीलता और क्रोध पर संतुलन के पारंपरिक संकेत।',
        en: 'Mangal: courage, drive, and constructive channelling of energy.',
      },
    ],
    actionLabel: { hi: 'ग्रह प्रभाव देखें', en: 'See Planetary Effects' },
    targetSection: '#planets',
  },
  {
    id: 'love-relationship',
    number: '05',
    iconKey: 'heart',
    title: {
      hi: 'प्रेम एवं संबंध ज्योतिष',
      en: 'Love & Relationship Astrology',
    },
    shortDesc: {
      hi: 'आपसी समझ, संवाद और सप्तम भाव व शुक्र से जुड़े वैदिक दृष्टिकोण।',
      en: 'Traditional Vedic perspective on harmony, communication, and the 7th house.',
    },
    detailPoints: [
      {
        hi: 'सप्तम भाव और शुक्र ग्रह की पारंपरिक भूमिका को समझना।',
        en: 'Understanding the symbolic role of the 7th house and Venus.',
      },
      {
        hi: 'रिश्तों में सम्मान, विश्वास और स्पष्ट संवाद का महत्व।',
        en: 'Focusing on empathy, trust, and mindful communication.',
      },
      {
        hi: 'निर्णयों को डर के बजाय परिपक्वता के साथ लेने की प्रेरणा।',
        en: 'Encouraging thoughtful, balanced relationship decisions.',
      },
    ],
    actionLabel: { hi: 'संबंध मार्गदर्शन', en: 'Read Guidance' },
    targetSection: '#life-guidance',
  },
  {
    id: 'career-money',
    number: '06',
    iconKey: 'briefcase',
    title: {
      hi: 'करियर एवं धन ज्योतिष',
      en: 'Career & Money Astrology',
    },
    shortDesc: {
      hi: 'दशम भाव (कर्म), द्वितीय व एकादश भाव (धन व लाभ) की पारंपरिक जानकारी।',
      en: 'Vedic view of vocation (10th house), savings (2nd), and long-term gains (11th).',
    },
    detailPoints: [
      {
        hi: 'कर्म और कौशल विकास के साथ ज्योतिषीय संकेतों का संतुलन।',
        en: 'Pairing traditional insight with steady effort and skill growth.',
      },
      {
        hi: 'वित्तीय अनुशासन और दीर्घकालिक योजना का महत्व।',
        en: 'Remembering financial planning requires qualified professional advice.',
      },
      {
        hi: 'कार्यक्षेत्र में सकारात्मक बदलाव के लिए आत्म-निरीक्षण।',
        en: 'Reflective questions to align career choices with strengths.',
      },
    ],
    actionLabel: { hi: 'करियर व धन', en: 'Explore Career' },
    targetSection: '#life-guidance',
  },
  {
    id: 'vedic-remedies',
    number: '07',
    iconKey: 'flame',
    title: { hi: 'वैदिक ज्योतिष उपाय', en: 'Vedic Astrology Remedies' },
    shortDesc: {
      hi: 'सरल आध्यात्मिक अभ्यास, मंत्र, दान व सकारात्मक दिनचर्या का परिचय।',
      en: 'Introduction to simple spiritual routines, mantra reflection, and mindful habits.',
    },
    detailPoints: [
      {
        hi: 'मन की शांति और सकारात्मक ऊर्जा के लिए सहज दैनिक अभ्यास।',
        en: 'Calm, accessible daily habits supporting peace of mind.',
      },
      {
        hi: 'सेवा, कृतज्ञता और अनुशासन को परंपरा में सबसे श्रेष्ठ उपाय माना गया है।',
        en: 'Compassion, gratitude, and discipline as timeless traditions.',
      },
      {
        hi: 'उपाय पारंपरिक मान्यताओं पर आधारित हैं, चमत्कारिक गारंटी नहीं।',
        en: 'Presented honestly as cultural tradition, never guaranteed outcomes.',
      },
    ],
    actionLabel: { hi: 'वैदिक टिप्स पढ़ें', en: 'View Vedic Tips' },
    targetSection: '#updates',
  },
  {
    id: 'numerology',
    number: '08',
    iconKey: 'hash',
    title: { hi: 'अंक ज्योतिष', en: 'Numerology' },
    shortDesc: {
      hi: 'जन्म तिथि से अपना मूलांक और भाग्यांक निकालें तथा उनका पारंपरिक अर्थ जानें।',
      en: 'Calculate your Mulank and Bhagyank mathematically from your date of birth.',
    },
    detailPoints: [
      {
        hi: 'शुद्ध गणित पर आधारित मूलांक (1–9) और भाग्यांक (1–9) की गणना।',
        en: 'Transparent digit-reduction calculation for Birth Day & Life Path numbers.',
      },
      {
        hi: 'प्रत्येक अंक से जुड़े ग्रह और पारंपरिक स्वभाव का परिचय।',
        en: 'Traditional ruling planets and personality themes for numbers 1–9.',
      },
      {
        hi: 'सकारात्मक आदतों और जीवन संतुलन पर उपयोगी सुझाव।',
        en: 'Constructive advice for personal clarity and balance.',
      },
    ],
    actionLabel: { hi: 'अंक निकालें', en: 'Try Calculator' },
    targetSection: '#numerology',
  },
  {
    id: 'zodiac-guidance',
    number: '09',
    iconKey: 'sparkles',
    title: { hi: 'राशि मार्गदर्शन', en: 'Zodiac Sign Guidance' },
    shortDesc: {
      hi: 'बारह राशियों के तत्व (अग्नि, पृथ्वी, वायु, जल) और स्वामी ग्रहों की समझ।',
      en: 'Understand the 12 zodiac signs, their elements, and traditional planetary rulers.',
    },
    detailPoints: [
      {
        hi: 'अग्नि, पृथ्वी, वायु और जल तत्वों के स्वभाव का सरल वर्णन।',
        en: 'Clear guide to Fire, Earth, Air, and Water elemental temperaments.',
      },
      {
        hi: 'हर राशि के स्वामी ग्रह और संतुलन बनाए रखने के सुझाव।',
        en: 'Ruling planet characteristics and everyday grounding cues.',
      },
      {
        hi: 'अपनी राशि चुनकर आज का नमूना मार्गदर्शन देखें।',
        en: 'Pick any sign directly in the interactive Rashifal section.',
      },
    ],
    actionLabel: { hi: 'राशि चुनें', en: 'Select Your Sign' },
    targetSection: '#rashifal',
  },
  {
    id: 'education-career-path',
    number: '10',
    iconKey: 'graduation',
    title: { hi: 'शिक्षा व करियर पथ', en: 'Education & Career Path' },
    shortDesc: {
      hi: 'सरकारी नौकरी, प्राइवेट जॉब, बिज़नेस या उच्च शिक्षा में कौन सी दिशा आपके अनुकूल है।',
      en: 'Guidance across study focus, job vs. business choices, and academic direction.',
    },
    detailPoints: [
      {
        hi: 'पंचम भाव (विद्या) और दशम भाव (कर्म) के संतुलन से विषय चयन की समझ।',
        en: 'Aligning study streams and skills with 5th and 10th house themes.',
      },
      {
        hi: 'जॉब, व्यापार, तकनीकी क्षेत्र या प्रशासनिक सेवा की पारंपरिक दृष्टि।',
        en: 'Traditional perspective on employment, entrepreneurship, and service roles.',
      },
      {
        hi: 'परीक्षा व इंटरव्यू के समय एकाग्रता और आत्मबल बढ़ाने के सरल नियम।',
        en: 'Practical routines supporting exam focus and steady confidence.',
      },
    ],
    actionLabel: { hi: 'करियर मार्गदर्शन', en: 'Explore Career' },
    targetSection: '#life-guidance',
  },
  {
    id: 'marriage-child-naming',
    number: '11',
    iconKey: 'baby',
    title: { hi: 'संतान व नामकरण संस्कार', en: 'Child & Naming Ceremony' },
    shortDesc: {
      hi: 'विवाह, संतान योग, जन्म नक्षत्र के अनुसार शुभ नामाक्षर व नामकरण मार्गदर्शन।',
      en: 'Traditional guidance on marriage harmony, children, Nakshatra letters, and naming.',
    },
    detailPoints: [
      {
        hi: 'जन्म नक्षत्र व चंद्र राशि के आधार पर पारंपरिक नाम के प्रथम अक्षर की जानकारी।',
        en: 'Understanding classic Nakshatra-based auspicious starting syllables.',
      },
      {
        hi: 'नवदंपत्ति और संतान के उज्ज्वल भविष्य हेतु सात्विक वैदिक परंपराएँ।',
        en: 'Warm cultural guidance supporting family harmony and blessings.',
      },
      {
        hi: 'नामकरण संस्कार के शुभ समय और पारंपरिक विधि का सरल परिचय।',
        en: 'Overview of naming ceremony customs and family prayers.',
      },
    ],
    actionLabel: { hi: 'परिवार व संतान', en: 'Family Guidance' },
    targetSection: '#life-guidance',
  },
  {
    id: 'debt-relief-puja',
    number: '12',
    iconKey: 'shield',
    title: { hi: 'कर्ज मुक्ति व पूजा-पाठ', en: 'Debt Relief & Puja Rituals' },
    shortDesc: {
      hi: 'आर्थिक दबाव से राहत के सरल वैदिक उपाय, अनुष्ठान, ग्रह शांति और गृह शुद्धि मार्गदर्शन।',
      en: 'Constructive spiritual remedies, Puja routines, and grounded debt-relief balance.',
    },
    detailPoints: [
      {
        hi: 'कर्ज व आर्थिक तनाव के समय धैर्य, योजना और पारंपरिक ऋण मुक्ति उपाय।',
        en: 'Combining disciplined repayment plans with traditional Rin Mukti reflections.',
      },
      {
        hi: 'दैनिक पूजा-पाठ, नवग्रह शांति, दीपक प्रज्वलन और व्रत परंपराएँ।',
        en: 'Accessible daily prayers, Navgraha peace chants, and seasonal vrat customs.',
      },
      {
        hi: 'घर में सकारात्मक ऊर्जा व सुख-शांति बनाए रखने की सरल दिनचर्या।',
        en: 'Simple home harmony rituals rooted in purity and calm intention.',
      },
    ],
    actionLabel: { hi: 'कर्ज व उपाय देखें', en: 'See Remedies' },
    targetSection: '#life-guidance',
  },
];

export const RASHIFAL_LIST: RashifalItem[] = [
  {
    id: 'aries',
    symbol: '♈',
    name: { hi: 'मेष', en: 'Aries' },
    dateRange: { hi: 'अग्नि तत्व', en: 'Fire Element' },
    element: { hi: 'अग्नि', en: 'Fire' },
    lord: { hi: 'मंगल', en: 'Mars' },
    summary: {
      hi: 'आज ऊर्जा और उत्साह बना रह सकता है। किसी भी नए निर्णय से पहले थोड़ी शांति से योजना बनाना लाभकारी रहेगा।',
      en: 'Energy and initiative may feel steady today. Taking a calm pause to outline priorities helps turn momentum into results.',
    },
    love: {
      hi: 'सीधी और सौम्य बातचीत से गलतफहमी दूर होगी।',
      en: 'Warm, direct conversation keeps understanding clear.',
    },
    career: {
      hi: 'अधूरे कार्यों को पूरा करने के लिए अच्छा दिन है।',
      en: 'Good focus for finishing pending tasks methodically.',
    },
    money: {
      hi: 'जल्दबाजी में खर्च करने से बचें, बजट पर ध्यान दें।',
      en: 'Pause before impulse spending; review your plan.',
    },
    wellness: {
      hi: 'हल्की सैर और पर्याप्त पानी मन को संतुलित रखेगा।',
      en: 'Light movement and hydration keep energy grounded.',
    },
    luckyColor: { hi: 'केसरिया / हल्का लाल', en: 'Saffron / Coral' },
    luckyNumber: '9',
  },
  {
    id: 'taurus',
    symbol: '♉',
    name: { hi: 'वृषभ', en: 'Taurus' },
    dateRange: { hi: 'पृथ्वी तत्व', en: 'Earth Element' },
    element: { hi: 'पृथ्वी', en: 'Earth' },
    lord: { hi: 'शुक्र', en: 'Venus' },
    summary: {
      hi: 'स्थिरता और धैर्य आपकी सबसे बड़ी शक्ति रहेंगे। परिवार और दैनिक व्यवस्थाओं में समय देने से संतोष मिलेगा।',
      en: 'Steadiness and patience are your strengths today. Tending to home routines and long-term plans brings quiet clarity.',
    },
    love: {
      hi: 'छोटी-छोटी बातों की सराहना रिश्तों में मिठास बढ़ाएगी।',
      en: 'Expressing appreciation deepens warmth and trust.',
    },
    career: {
      hi: 'रचनात्मक सोच और गुणवत्ता पर ध्यान सराहा जाएगा।',
      en: 'Attention to quality and steady pacing stand out.',
    },
    money: {
      hi: 'बचत और नियमित खर्चों की समीक्षा के लिए उपयुक्त समय।',
      en: 'Helpful day to organize savings and recurring expenses.',
    },
    wellness: {
      hi: 'आरामदायक नींद और सात्विक भोजन को प्राथमिकता दें।',
      en: 'Prioritize restful sleep and balanced meals.',
    },
    luckyColor: { hi: 'क्रीम / सफेद', en: 'Cream / White' },
    luckyNumber: '6',
  },
  {
    id: 'gemini',
    symbol: '♊',
    name: { hi: 'मिथुन', en: 'Gemini' },
    dateRange: { hi: 'वायु तत्व', en: 'Air Element' },
    element: { hi: 'वायु', en: 'Air' },
    lord: { hi: 'बुध', en: 'Mercury' },
    summary: {
      hi: 'विचारों की स्पष्टता और संवाद क्षमता बेहतर रहेगी। एक समय में बहुत सारे काम करने के बजाय मुख्य काम चुनें।',
      en: 'Communication flows easily today. Choosing one or two key priorities prevents scattered attention.',
    },
    love: {
      hi: 'मन की बात सहजता से साझा करने का अनुकूल समय।',
      en: 'Honest, lighthearted dialogue strengthens bonds.',
    },
    career: {
      hi: 'लेखन, अध्ययन और टीम चर्चा में सफलता के संकेत।',
      en: 'Favorable for writing, learning, and team collaboration.',
    },
    money: {
      hi: 'दस्तावेज़ और लेन-देन ध्यान से जांचकर आगे बढ़ें।',
      en: 'Double-check details before confirming transactions.',
    },
    wellness: {
      hi: 'स्क्रीन समय थोड़ा कम करके गहरी सांस लें।',
      en: 'Short screen breaks and deep breathing calm the mind.',
    },
    luckyColor: { hi: 'हल्का हरा', en: 'Soft Green' },
    luckyNumber: '5',
  },
  {
    id: 'cancer',
    symbol: '♋',
    name: { hi: 'कर्क', en: 'Cancer' },
    dateRange: { hi: 'जल तत्व', en: 'Water Element' },
    element: { hi: 'जल', en: 'Water' },
    lord: { hi: 'चंद्रमा', en: 'Moon' },
    summary: {
      hi: 'मन भावुक और संवेदनशील रह सकता है। शांत वातावरण, अपनों का साथ और सकारात्मक चिंतन राहत देंगे।',
      en: 'Feelings may run deep today. Quiet surroundings, supportive company, and reflection restore balance.',
    },
    love: {
      hi: 'सुनने और समझने की भावना रिश्तों को मजबूत करेगी।',
      en: 'Empathy and patient listening nurture closeness.',
    },
    career: {
      hi: 'सहकर्मियों के साथ विनम्र तालमेल काम आसान करेगा।',
      en: 'Gentle cooperation smooths workplace responsibilities.',
    },
    money: {
      hi: 'घरेलू आवश्यकताओं के लिए संतुलित बजट रखें।',
      en: 'Keep household spending mindful and structured.',
    },
    wellness: {
      hi: 'शाम को ध्यान या संगीत से मानसिक शांति मिलेगी।',
      en: 'Evening calm or soothing music eases tension.',
    },
    luckyColor: { hi: 'मोती सफेद', en: 'Pearl White' },
    luckyNumber: '2',
  },
  {
    id: 'leo',
    symbol: '♌',
    name: { hi: 'सिंह', en: 'Leo' },
    dateRange: { hi: 'अग्नि तत्व', en: 'Fire Element' },
    element: { hi: 'अग्नि', en: 'Fire' },
    lord: { hi: 'सूर्य', en: 'Sun' },
    summary: {
      hi: 'आत्मविश्वास के साथ विनम्रता का संतुलन आज विशेष परिणाम दे सकता है। अपनी क्षमताओं को सकारात्मक दिशा में लगाएं।',
      en: 'Confidence paired with humility serves you well today. Channel leadership energy toward constructive goals.',
    },
    love: {
      hi: 'अपनी अपेक्षाएँ प्यार से रखें, अहं से बचें।',
      en: 'Share expectations warmly and leave room for dialogue.',
    },
    career: {
      hi: 'नई ज़िम्मेदारी लेने से पहले समय प्रबंधन तय करें।',
      en: 'Structure your schedule before taking on extra tasks.',
    },
    money: {
      hi: 'दिखावे के बजाय उपयोगी निवेश व बचत सोचें।',
      en: 'Focus on lasting value rather than flashy purchases.',
    },
    wellness: {
      hi: 'सुबह की धूप और नियमित व्यायाम ऊर्जा बढ़ाएंगे।',
      en: 'Morning sunlight and light exercise lift vitality.',
    },
    luckyColor: { hi: 'सुनहरा पीला', en: 'Golden Yellow' },
    luckyNumber: '1',
  },
  {
    id: 'virgo',
    symbol: '♍',
    name: { hi: 'कन्या', en: 'Virgo' },
    dateRange: { hi: 'पृथ्वी तत्व', en: 'Earth Element' },
    element: { hi: 'पृथ्वी', en: 'Earth' },
    lord: { hi: 'बुध', en: 'Mercury' },
    summary: {
      hi: 'व्यवस्थित सोच और सूक्ष्म समझ से कठिन कार्य भी सहज लगेंगे। खुद पर अनावश्यक दबाव न डालें।',
      en: 'Organization and attention to detail simplify complex tasks. Remember to be gentle with yourself as well.',
    },
    love: {
      hi: 'कमियाँ खोजने की जगह अच्छे प्रयासों को सराहें।',
      en: 'Notice positive efforts instead of focusing on perfection.',
    },
    career: {
      hi: 'योजनाबद्ध तरीके से कार्य करने पर स्पष्ट प्रगति होगी।',
      en: 'Step-by-step checklists bring tangible progress.',
    },
    money: {
      hi: 'पुराने खर्चों का लेखा-जोखा स्पष्ट करने के लिए अच्छा दिन।',
      en: 'Great day for clarifying budgets and small expenses.',
    },
    wellness: {
      hi: 'नियमित भोजन समय और हल्का प्राणायाम लाभदायक रहेगा।',
      en: 'Consistent meal timings and gentle breathing help.',
    },
    luckyColor: { hi: 'हल्का पीला / हरा', en: 'Soft Olive' },
    luckyNumber: '4',
  },
  {
    id: 'libra',
    symbol: '♎',
    name: { hi: 'तुला', en: 'Libra' },
    dateRange: { hi: 'वायु तत्व', en: 'Air Element' },
    element: { hi: 'वायु', en: 'Air' },
    lord: { hi: 'शुक्र', en: 'Venus' },
    summary: {
      hi: 'जीवन में संतुलन और सौंदर्य बनाए रखने का मन करेगा। निर्णयों को लंबे समय तक टालने के बजाय स्पष्ट दृष्टिकोण अपनाएं।',
      en: 'Balance and harmony feel important today. Clarity comes when you gently weigh options and decide.',
    },
    love: {
      hi: 'साझेदारी में समानता और सम्मान से सामंजस्य बढ़ेगा।',
      en: 'Mutual respect creates ease in close relationships.',
    },
    career: {
      hi: 'संपर्क और साझेदारी से जुड़े विषयों में सकारात्मक संकेत।',
      en: 'Helpful atmosphere for partnerships and creative ideas.',
    },
    money: {
      hi: 'आवश्यक और अनावश्यक खर्च में स्पष्ट अंतर रखें।',
      en: 'Distinguish essentials from nice-to-have purchases.',
    },
    wellness: {
      hi: 'कार्य और विश्राम के बीच समय का संतुलन रखें।',
      en: 'Balance effort with deliberate moments of rest.',
    },
    luckyColor: { hi: 'हल्का नीला / क्रीम', en: 'Sky Blue / Cream' },
    luckyNumber: '6',
  },
  {
    id: 'scorpio',
    symbol: '♏',
    name: { hi: 'वृश्चिक', en: 'Scorpio' },
    dateRange: { hi: 'जल तत्व', en: 'Water Element' },
    element: { hi: 'जल', en: 'Water' },
    lord: { hi: 'मंगल', en: 'Mars' },
    summary: {
      hi: 'गहरी एकाग्रता और आंतरिक समझ आपका साथ दे सकती है। पुरानी बातों को पकड़कर रखने से बेहतर है आगे बढ़ना।',
      en: 'Focus and insight are strong today. Releasing old frustrations frees energy for what truly matters.',
    },
    love: {
      hi: 'विश्वास और धैर्य से संबंध अधिक गहरे होंगे।',
      en: 'Patience and openness foster lasting trust.',
    },
    career: {
      hi: 'शोध, विश्लेषण और कठिन समस्या हल करने के लिए उपयुक्त समय।',
      en: 'Well suited for research, strategy, and deep work.',
    },
    money: {
      hi: 'वित्तीय निर्णय शांत मन से और पूरी जानकारी लेकर करें।',
      en: 'Gather full facts before making financial commitments.',
    },
    wellness: {
      hi: 'डायरी लेखन या ध्यान से मन हल्का महसूस होगा।',
      en: 'Journaling or stillness helps clear mental clutter.',
    },
    luckyColor: { hi: 'मैरून / हल्का पीला', en: 'Muted Maroon' },
    luckyNumber: '9',
  },
  {
    id: 'sagittarius',
    symbol: '♐',
    name: { hi: 'धनु', en: 'Sagittarius' },
    dateRange: { hi: 'अग्नि तत्व', en: 'Fire Element' },
    element: { hi: 'अग्नि', en: 'Fire' },
    lord: { hi: 'गुरु (बृहस्पति)', en: 'Jupiter' },
    summary: {
      hi: 'सीखने की इच्छा और सकारात्मक सोच आज नई प्रेरणा देंगे। बड़ों या अनुभवी लोगों के विचारों से लाभ मिल सकता है।',
      en: 'Curiosity and optimism bring fresh perspective today. Conversations with mentors can spark useful ideas.',
    },
    love: {
      hi: 'खुलापन और सम्मान रिश्ते को सहज बनाए रखेगा।',
      en: 'Honesty and good humor keep relationships airy.',
    },
    career: {
      hi: 'शिक्षा, मार्गदर्शन और विस्तार की योजनाओं में गति।',
      en: 'Encouraging energy for teaching, study, and planning ahead.',
    },
    money: {
      hi: 'दीर्घकालिक लक्ष्यों के अनुसार व्यय निर्धारित करें।',
      en: 'Align today’s choices with longer-term priorities.',
    },
    wellness: {
      hi: 'खुली हवा में समय बिताना उत्साह बढ़ाएगा।',
      en: 'Time outdoors refreshes both mood and focus.',
    },
    luckyColor: { hi: 'पीला / केसरिया', en: 'Saffron Yellow' },
    luckyNumber: '3',
  },
  {
    id: 'capricorn',
    symbol: '♑',
    name: { hi: 'मकर', en: 'Capricorn' },
    dateRange: { hi: 'पृथ्वी तत्व', en: 'Earth Element' },
    element: { hi: 'पृथ्वी', en: 'Earth' },
    lord: { hi: 'शनि', en: 'Saturn' },
    summary: {
      hi: 'मेहनत, अनुशासन और जिम्मेदारी आज आपके मार्गदर्शक रहेंगे। छोटे-छोटे ठोस कदम बड़े लक्ष्य की ओर ले जाते हैं।',
      en: 'Discipline and steady follow-through guide today well. Small consistent steps build durable progress.',
    },
    love: {
      hi: 'काम के साथ परिवार के लिए भी थोड़ा समय निकालें।',
      en: 'Make intentional time for loved ones alongside duties.',
    },
    career: {
      hi: 'लगातार प्रयास से भरोसेमंद परिणाम मिलने के संकेत।',
      en: 'Reliable effort reinforces trust with colleagues.',
    },
    money: {
      hi: 'व्यावहारिक योजना और स्थिर बचत को बढ़ावा दें।',
      en: 'Stay grounded in practical budgeting and patience.',
    },
    wellness: {
      hi: 'शरीर की जकड़न दूर करने के लिए हल्की स्ट्रेचिंग करें।',
      en: 'Gentle stretching offsets long seated hours.',
    },
    luckyColor: { hi: 'स्लेटी / हल्का भूरा', en: 'Warm Slate' },
    luckyNumber: '8',
  },
  {
    id: 'aquarius',
    symbol: '♒',
    name: { hi: 'कुंभ', en: 'Aquarius' },
    dateRange: { hi: 'वायु तत्व', en: 'Air Element' },
    element: { hi: 'वायु', en: 'Air' },
    lord: { hi: 'शनि', en: 'Saturn' },
    summary: {
      hi: 'नए विचार और समाजोपयोगी दृष्टिकोण आज उभर सकते हैं। कल्पनाओं को सरल कार्ययोजना में बदलना उपयोगी रहेगा।',
      en: 'Fresh ideas and thoughtful perspectives stand out. Turning concepts into clear next steps keeps progress real.',
    },
    love: {
      hi: 'मित्रतापूर्ण व्यवहार और समझदारी रिश्तों को सहज बनाएगी।',
      en: 'Friendship and shared respect keep connections strong.',
    },
    career: {
      hi: 'तकनीकी कार्य, नवाचार और सामूहिक प्रयास में अनुकूलता।',
      en: 'Well aligned for problem-solving and community work.',
    },
    money: {
      hi: 'नए प्रयोग से पहले सुरक्षित सीमा तय कर लें।',
      en: 'Test new ideas within a comfortable, cautious limit.',
    },
    wellness: {
      hi: 'नींद और नियमित दिनचर्या पर ध्यान देना आवश्यक है।',
      en: 'Consistent sleep patterns anchor mental clarity.',
    },
    luckyColor: { hi: 'आसमानी / स्लेट', en: 'Muted Sky' },
    luckyNumber: '8',
  },
  {
    id: 'pisces',
    symbol: '♓',
    name: { hi: 'मीन', en: 'Pisces' },
    dateRange: { hi: 'जल तत्व', en: 'Water Element' },
    element: { hi: 'जल', en: 'Water' },
    lord: { hi: 'गुरु (बृहस्पति)', en: 'Jupiter' },
    summary: {
      hi: 'कल्पनाशीलता, करुणा और आध्यात्मिक झुकाव प्रबल रहेंगे। भावनाओं के साथ व्यावहारिकता का संतुलन बनाए रखें।',
      en: 'Compassion, creativity, and reflection flow naturally today. Balance intuition with practical structure.',
    },
    love: {
      hi: 'विनम्रता और समर्पण से संबंधों में अपनापन बढ़ेगा।',
      en: 'Kindness and patience foster heartfelt harmony.',
    },
    career: {
      hi: 'कला, सेवा और रचनात्मक कामों में संतोष मिल सकता है।',
      en: 'Fulfilling energy for creative or helping professions.',
    },
    money: {
      hi: 'किसी पर भी अत्यधिक भरोसा करने से पहले नियम स्पष्ट कर लें।',
      en: 'Keep expectations and agreements clear in financial matters.',
    },
    wellness: {
      hi: 'शांत ध्यान और प्रकृति के करीब समय बिताना शुभ रहेगा।',
      en: 'Quiet meditation or time near nature restores calm.',
    },
    luckyColor: { hi: 'हल्का पीला', en: 'Soft Saffron' },
    luckyNumber: '3',
  },
];

export const PLANET_GUIDES: PlanetGuideItem[] = [
  {
    id: 'rahu-ketu',
    title: { hi: 'राहु-केतु महादशा', en: 'Rahu-Ketu Mahadasha' },
    subtitle: {
      hi: 'राहु (18 वर्ष) · केतु (7 वर्ष) — कर्म और जागरूकता के छाया ग्रह',
      en: 'Rahu (18 yrs) · Ketu (7 yrs) — Lunar nodes of growth & reflection',
    },
    overview: {
      hi: 'वैदिक ज्योतिष में राहु और केतु को छाया ग्रह माना जाता है। इन्हें डर का विषय नहीं, बल्कि जीवन में बदलाव, नई सीख और आत्म-जागरूकता के चरण के रूप में देखा जाता है। राहु नई महत्वाकांक्षा और अनुभव की ओर ले जाता है, जबकि केतु वैराग्य, सूक्ष्म समझ और आत्म-चिंतन की प्रेरणा देता है।',
      en: 'In Vedic astrology, Rahu and Ketu are shadow nodes viewed as phases of transformation and self-awareness rather than fear. Rahu encourages exploration and growth, while Ketu invites reflection, discernment, and inner clarity.',
    },
    positiveTraits: [
      {
        hi: 'राहु: नई तकनीक, विदेश या नवाचार से जुड़े अवसरों की समझ।',
        en: 'Rahu: adaptability, modern thinking, and bold learning.',
      },
      {
        hi: 'केतु: गहन शोध, ध्यान, आध्यात्मिक रुचि और एकाग्रता।',
        en: 'Ketu: deep research, intuition, and spiritual insight.',
      },
    ],
    challenges: [
      {
        hi: 'अति-विचार, भ्रम या जल्दबाजी में बड़े निर्णय लेने की प्रवृत्ति।',
        en: 'Overthinking, impatience, or acting without clear grounding.',
      },
      {
        hi: 'नियमित दिनचर्या और नींद में असंतुलन।',
        en: 'Inconsistent routines or restlessness.',
      },
    ],
    remedies: [
      {
        hi: 'प्रतिदिन शांत बैठकर ध्यान व श्वास अभ्यास करें।',
        en: 'Daily stillness, breathwork, and mindful journaling.',
      },
      {
        hi: 'स्पष्ट व ईमानदार संवाद रखें और अनावश्यक विवादों से बचें।',
        en: 'Practice transparent communication and avoid impulsive conflict.',
      },
      {
        hi: 'पारंपरिक रूप से सेवा, दान और अनुशासित दिनचर्या का महत्व माना गया है।',
        en: 'Traditional emphasis on selfless service, charity, and routine.',
      },
    ],
    cycleNote: {
      hi: 'दशा के वास्तविक फल व्यक्ति की संपूर्ण जन्म कुंडली के अनुसार ही समझे जाते हैं।',
      en: 'Personal Dasha interpretations always depend on the complete verified birth chart.',
    },
  },
  {
    id: 'surya',
    title: { hi: 'सूर्य ग्रह का प्रभाव', en: 'Surya (Sun) Effects' },
    subtitle: {
      hi: 'आत्मविश्वास · नेतृत्व · जीवन ऊर्जा · पिता का प्रतीक',
      en: 'Confidence · Leadership · Vitality · Sense of purpose',
    },
    overview: {
      hi: 'वैदिक परंपरा में सूर्य को आत्मा, मान-सम्मान और आत्मबल का कारक माना जाता है। संतुलित सूर्य जीवन में स्पष्टता, नियमितता और सकारात्मक नेतृत्व क्षमता प्रदान करता है।',
      en: 'Surya represents self-confidence, clarity, vitality, and personal integrity in Vedic tradition. A balanced Sun reflects steady leadership and healthy routine.',
    },
    positiveTraits: [
      {
        hi: 'आत्मविश्वास, समयपालन और निर्णय क्षमता।',
        en: 'Confidence, punctuality, and clear decision-making.',
      },
      {
        hi: 'जिम्मेदारी लेने की सकारात्मक भावना।',
        en: 'Willingness to carry responsibility with dignity.',
      },
    ],
    challenges: [
      {
        hi: 'अधिक अहंकार या दूसरों की बात न सुनने का स्वभाव।',
        en: 'Stubborn pride or overlooking others’ perspectives.',
      },
      {
        hi: 'थकान या अनियमित सुबह की दिनचर्या।',
        en: 'Low vitality from inconsistent morning routines.',
      },
    ],
    remedies: [
      {
        hi: 'सुबह सूर्योदय के आसपास उठना और हल्की धूप लेना।',
        en: 'Waking early and welcoming calm morning sunlight.',
      },
      {
        hi: 'माता-पिता व बड़ों का सम्मान और विनम्र व्यवहार।',
        en: 'Respecting elders and cultivating quiet humility.',
      },
    ],
    cycleNote: {
      hi: 'सूर्य लगभग हर महीने राशि बदलता है (सूर्य संक्रांति)।',
      en: 'The Sun transitions into a new zodiac sign roughly every month (Sankranti).',
    },
  },
  {
    id: 'shani',
    title: { hi: 'शनि ग्रह का प्रभाव', en: 'Shani (Saturn) Effects' },
    subtitle: {
      hi: 'कर्म · धैर्य · अनुशासन · साढ़े साती की समझ',
      en: 'Karma · Patience · Discipline · Sade Sati awareness',
    },
    overview: {
      hi: 'शनि को न्याय और कर्म का ग्रह माना जाता है। वैदिक दृष्टि से शनि दंड देने वाले नहीं, बल्कि धैर्य, परिश्रम और ईमानदारी से जीवन को मजबूत बनाने वाले शिक्षक के रूप में देखे जाते हैं।',
      en: 'Saturn is traditionally seen as the teacher of patience, ethics, and persistence rather than fear. Its lessons emphasize steady effort and accountability.',
    },
    positiveTraits: [
      {
        hi: 'दीर्घकालिक स्थिरता, धैर्य और व्यावहारिक सोच।',
        en: 'Long-term stability, resilience, and practical wisdom.',
      },
      {
        hi: 'कठिन परिस्थितियों में भी निरंतर आगे बढ़ने की क्षमता।',
        en: 'Consistency and composure during demanding phases.',
      },
    ],
    challenges: [
      {
        hi: 'कार्यों में देरी का अहसास या निराशा।',
        en: 'Feeling slowed down or overly self-critical.',
      },
      {
        hi: 'आलस्य अथवा कार्य टालने की आदत।',
        en: 'Procrastination when tasks feel heavy.',
      },
    ],
    remedies: [
      {
        hi: 'नियमित परिश्रम, समयबद्ध जीवन और ईमानदार व्यवहार।',
        en: 'Steady discipline, honesty, and keeping commitments.',
      },
      {
        hi: 'जरूरतमंद लोगों की यथासंभव सहायता और विनम्रता।',
        en: 'Helping those in need with humility and patience.',
      },
    ],
    cycleNote: {
      hi: 'शनि एक राशि में लगभग ढाई वर्ष तक रहते हैं।',
      en: 'Saturn spends approximately 2.5 years in each zodiac sign.',
    },
  },
  {
    id: 'mangal',
    title: { hi: 'मंगल ग्रह का प्रभाव', en: 'Mangal (Mars) Effects' },
    subtitle: {
      hi: 'साहस · ऊर्जा · कार्यक्षमता · संतुलित स्वभाव',
      en: 'Courage · Action · Drive · Emotional balance',
    },
    overview: {
      hi: 'मंगल साहस, शारीरिक ऊर्जा और लक्ष्य के प्रति लगन का प्रतीक हैं। जब इस ऊर्जा को सकारात्मक काम, व्यायाम और रचनात्मक प्रयासों में लगाया जाता है तो उत्कृष्ट परिणाम मिल सकते हैं।',
      en: 'Mars symbolizes vitality, courage, and determination. Directed constructively through focus and movement, it strengthens resilience.',
    },
    positiveTraits: [
      {
        hi: 'कठिन चुनौतियों का सामना करने का आत्मबल।',
        en: 'Courage to act decisively when needed.',
      },
      {
        hi: 'तेज कार्यक्षमता और खेल/व्यायाम में रुचि।',
        en: 'Active energy suited for sports and hands-on goals.',
      },
    ],
    challenges: [
      {
        hi: 'जल्दबाजी, क्रोध या आवेश में प्रतिक्रिया देना।',
        en: 'Impatience, frustration, or reactive speech.',
      },
    ],
    remedies: [
      {
        hi: 'नियमित शारीरिक गतिविधि और श्वास नियंत्रण।',
        en: 'Consistent exercise and calming breath practices.',
      },
      {
        hi: 'क्रोध आने पर बोलने से पहले कुछ क्षण शांत रहें।',
        en: 'Pausing briefly before responding during tension.',
      },
    ],
    cycleNote: {
      hi: 'मांगलिक विचार जैसी पारंपरिक मान्यताओं पर संतुलित व योग्य सलाह लें।',
      en: 'Traditional topics like Mangal Dosh deserve calm, balanced context.',
    },
  },
  {
    id: 'sade-sati',
    title: { hi: 'शनि साढ़े साती व ढैय्या', en: 'Shani Sade Sati & Dhaiya' },
    subtitle: {
      hi: 'साढ़े सात वर्ष का कर्म-निर्माण चरण · धैर्य, स्थिरता और आत्मबल',
      en: '7.5-year phase of maturity · Discipline, resilience & inner growth',
    },
    overview: {
      hi: 'जब गोचर में शनि चंद्र राशि से बारहवें, प्रथम और द्वितीय भाव से गुजरते हैं, तब उसे शनि की साढ़े साती कहा जाता है। यह डराने वाला समय नहीं, बल्कि अनावश्यक आदतें छोड़कर जीवन को मजबूत, अनुशासित और वास्तविक बनाने का अवसर माना जाता है।',
      en: 'Sade Sati occurs when transiting Saturn moves across the 12th, 1st, and 2nd houses from the natal Moon. Traditionally it is viewed not as punishment, but as a chapter of maturity, patience, and solid foundations.',
    },
    positiveTraits: [
      {
        hi: 'कठिन समय में धैर्य और वास्तविक मित्रों की पहचान।',
        en: 'Develops deep resilience and clarity in relationships.',
      },
      {
        hi: 'लंबे समय तक टिकने वाली सफलता और परिपक्वता।',
        en: 'Builds durable careers and grounded life choices.',
      },
    ],
    challenges: [
      {
        hi: 'काम में देरी, अधिक जिम्मेदारी या मानसिक थकान महसूस होना।',
        en: 'Occasional delays, heavier duties, or fatigue.',
      },
      {
        hi: 'जल्दबाजी या गलत सलाह से आर्थिक निर्णय लेने से बचें।',
        en: 'Avoid rushing commitments without full verification.',
      },
    ],
    remedies: [
      {
        hi: 'हर शनिवार जरूरतमंद व्यक्ति की सेवा व शांत मन से दान।',
        en: 'Acts of quiet service and kindness on Saturdays.',
      },
      {
        hi: 'प्रतिदिन हनुमान चालीसा या शांति पाठ व नियमित दिनचर्या।',
        en: 'Regular calming chants, structured sleep, and honest work.',
      },
      {
        hi: 'बड़ों, श्रमिकों व अपने से छोटे लोगों के प्रति विनम्र व्यवहार।',
        en: 'Treating elders, staff, and helpers with genuine respect.',
      },
    ],
    cycleNote: {
      hi: 'साढ़े साती के फल व्यक्ति की जन्म कुंडली में शनि की स्थिति के अनुसार बदलते हैं।',
      en: 'Actual experience depends on Saturn’s placement in your complete birth chart.',
    },
  },
  {
    id: 'upay',
    title: { hi: 'सरल वैदिक उपाय व पूजा-पाठ', en: 'Simple Vedic Remedies & Puja' },
    subtitle: {
      hi: 'बिना भय व बिना महंगे कर्मकांड के — दैनिक जीवन में शांति के शुद्ध उपाय',
      en: 'Practical, fear-free spiritual routines for peace and clarity',
    },
    overview: {
      hi: 'Astro Juhi Atray का मानना है कि सबसे प्रभावशाली उपाय वही है जो श्रद्धा, शुद्ध आचरण, अनुशासन और दया के साथ किया जाए। छोटे-छोटे सात्विक अभ्यास मन की अशांति दूर करके जीवन को सकारात्मक दिशा देते हैं।',
      en: 'The most meaningful remedies are grounded in devotion, pure conduct, discipline, and kindness. Gentle daily habits restore calm and positivity without fear or extravagance.',
    },
    positiveTraits: [
      {
        hi: 'सुबह सूर्य को जल और शांत दीपक प्रज्वलन से सकारात्मक ऊर्जा।',
        en: 'Morning sunlight gratitude and lighting a calm evening diya.',
      },
      {
        hi: 'स्वच्छ घर, सात्विक भोजन और मीठी वाणी से परिवार में सुख।',
        en: 'Clean surroundings, mindful meals, and gentle speech at home.',
      },
    ],
    challenges: [
      {
        hi: 'डर में आकर बिना समझे जटिल या महंगे उपाय न अपनाएं।',
        en: 'Avoid fear-driven or overly complex rituals without clear understanding.',
      },
    ],
    remedies: [
      {
        hi: 'कर्ज और आर्थिक शांति के लिए नियमित बजट + श्रद्धा से लक्ष्मी-गणेश पूजन।',
        en: 'Pair mindful budgeting with sincere prayer for steady abundance.',
      },
      {
        hi: 'सप्ताह में एक दिन मौन, ध्यान और जरूरतमंद को अन्न-जल दान।',
        en: 'Dedicate one day weekly to reflection, stillness, and food charity.',
      },
      {
        hi: 'माता-पिता के चरण स्पर्श और कृतज्ञता को सर्वोत्तम उपाय मानें।',
        en: 'Honoring parents and practicing daily gratitude.',
      },
    ],
    cycleNote: {
      hi: 'उपाय आध्यात्मिक शांति और सकारात्मक दृष्टिकोण हेतु हैं; हमेशा व्यावहारिक प्रयास भी जारी रखें।',
      en: 'Remedies complement real-world effort, planning, and balanced decisions.',
    },
  },
];

export const LIFE_GUIDANCE_ITEMS: LifeGuidanceItem[] = [
  {
    id: 'love',
    title: { hi: 'प्रेम और संबंध', en: 'Love & Relationships' },
    houses: { hi: 'सप्तम व पंचम भाव', en: '5th & 7th Houses' },
    keyPlanets: { hi: 'शुक्र · चंद्रमा · गुरु', en: 'Venus · Moon · Jupiter' },
    description: {
      hi: 'वैदिक ज्योतिष में प्रेम और वैवाहिक जीवन को केवल ग्रह मिलान नहीं, बल्कि आपसी सम्मान, संवाद, धैर्य और भावनात्मक समझ के रूप में देखा जाता है।',
      en: 'Vedic tradition views relationships through harmony, emotional empathy, and honest dialogue alongside the 5th and 7th houses.',
    },
    insights: [
      {
        hi: 'सुनने की कला और विनम्र शब्द किसी भी रिश्ते को मजबूत बनाते हैं।',
        en: 'Patient listening and gentle speech nurture lasting bonds.',
      },
      {
        hi: 'ज्योतिषीय संकेत डरने के लिए नहीं, बल्कि स्वभाव को बेहतर समझने के लिए हैं।',
        en: 'Chart themes encourage understanding rather than anxiety.',
      },
    ],
    reflectionPrompt: {
      hi: 'आज आप अपने प्रियजन की किस एक अच्छी आदत के लिए आभार जता सकते हैं?',
      en: 'What is one small kindness in a loved one you can appreciate today?',
    },
  },
  {
    id: 'career',
    title: { hi: 'करियर और कार्यक्षेत्र', en: 'Career & Purpose' },
    houses: { hi: 'दशम व षष्ठ भाव', en: '6th & 10th Houses' },
    keyPlanets: { hi: 'शनि · सूर्य · बुध', en: 'Saturn · Sun · Mercury' },
    description: {
      hi: 'दशम भाव कर्म और सामाजिक योगदान से जुड़ा है। नियमित कौशल विकास, स्पष्ट लक्ष्य और समय प्रबंधन हर दौर में करियर को आगे बढ़ाने की कुंजी माने गए हैं।',
      en: 'The 10th house symbolizes effort, craft, and contribution. Consistent skill building and disciplined habits support steady progress.',
    },
    insights: [
      {
        hi: 'बड़े परिवर्तन से पहले तैयारी और अनुभव संचित करना उपयोगी रहता है।',
        en: 'Steady preparation makes career transitions smoother.',
      },
      {
        hi: 'अपनी स्वाभाविक रुचि और व्यावहारिक क्षमता का संतुलन बनाएं।',
        en: 'Blend personal strengths with practical market needs.',
      },
    ],
    reflectionPrompt: {
      hi: 'कौन सा एक कौशल अगले 30 दिनों में आपके काम को बेहतर बना सकता है?',
      en: 'Which single skill could make your work stronger over the next 30 days?',
    },
  },
  {
    id: 'money',
    title: { hi: 'धन और आर्थिक संतुलन', en: 'Money & Financial Balance' },
    houses: { hi: 'द्वितीय व एकादश भाव', en: '2nd & 11th Houses' },
    keyPlanets: { hi: 'गुरु · शुक्र · बुध', en: 'Jupiter · Venus · Mercury' },
    description: {
      hi: 'वैदिक दर्शन में संचित धन (द्वितीय भाव) और आय (एकादश भाव) के साथ संतोष, ईमानदारी और सोच-समझकर किए गए निर्णय को प्राथमिकता दी जाती है।',
      en: 'Alongside traditional ideas of the 2nd and 11th houses, mindful spending, honesty, and structured saving anchor financial stability.',
    },
    insights: [
      {
        hi: 'महत्वपूर्ण वित्तीय या निवेश निर्णयों के लिए हमेशा योग्य वित्त विशेषज्ञ से परामर्श लें।',
        en: 'Always consult a qualified financial advisor for real investment decisions.',
      },
      {
        hi: 'आवश्यकता और इच्छा में स्पष्ट अंतर रखने से मानसिक शांति बनी रहती है।',
        en: 'Separating needs from impulses supports long-term peace of mind.',
      },
    ],
    reflectionPrompt: {
      hi: 'क्या आपके इस माह के बजट में बचत और आकस्मिक जरूरत दोनों शामिल हैं?',
      en: 'Does your monthly plan balance both essentials and steady savings?',
    },
  },
  {
    id: 'debt',
    title: { hi: 'कर्ज मुक्ति और आर्थिक स्थिरता', en: 'Debt Relief & Financial Stability' },
    houses: { hi: 'षष्ठ, द्वितीय व एकादश भाव', en: '6th, 2nd & 11th Houses' },
    keyPlanets: { hi: 'मंगल · गुरु · शनि', en: 'Mars · Jupiter · Saturn' },
    description: {
      hi: 'कर्ज का बोझ केवल आर्थिक नहीं, मानसिक चिंता भी बढ़ाता है। वैदिक दृष्टि में इसे छठे भाव (ऋण), अनुशासित धन योजना और धैर्यपूर्ण प्रयासों के संतुलन से दूर किया जा सकता है।',
      en: 'Debt creates both financial and emotional stress. Alongside practical repayment discipline, traditional wisdom links the 6th house with patience, honest planning, and steady relief.',
    },
    insights: [
      {
        hi: 'सबसे पहले छोटे या उच्च ब्याज वाले कर्ज की स्पष्ट सूची बनाकर क्रमबद्ध योजना बनाएं।',
        en: 'List debts by interest priority and commit to a steady monthly payoff plan.',
      },
      {
        hi: 'मंगलवार को ऋण मोचन मंगल स्तोत्र या शांत प्रार्थना से मानसिक बल मिलता है।',
        en: 'Traditional Tuesday prayers and gratitude practices reinforce calm resolve.',
      },
      {
        hi: 'नया उधार लेने से पहले वास्तविक आवश्यकता और अपनी क्षमता का आकलन करें।',
        en: 'Pause before new borrowing and always seek certified financial guidance when needed.',
      },
    ],
    reflectionPrompt: {
      hi: 'आज कौन सा एक अनावश्यक खर्च कम करके आप कर्ज मुक्ति की ओर पहला कदम बढ़ा सकते हैं?',
      en: 'Which one non-essential expense can you trim today toward lasting freedom?',
    },
  },
  {
    id: 'family',
    title: { hi: 'विवाह, संतान व नामकरण', en: 'Marriage, Children & Naming' },
    houses: { hi: 'पंचम, सप्तम व नवम भाव', en: '5th, 7th & 9th Houses' },
    keyPlanets: { hi: 'गुरु · शुक्र · चंद्रमा', en: 'Jupiter · Venus · Moon' },
    description: {
      hi: 'विवाह का सही समय, पारिवारिक सामंजस्य, संतान सुख और नवजात शिशु का नक्षत्र-आधारित नामकरण — ये सभी जीवन के सबसे शुभ व संवेदनशील पड़ाव हैं।',
      en: 'Marriage harmony, welcoming children, and traditional Nakshatra-based naming are among life’s most cherished milestones.',
    },
    insights: [
      {
        hi: 'विवाह में केवल गुण संख्या नहीं, बल्कि संस्कार, संवाद और स्वभाव की समानता भी देखें।',
        en: 'Look beyond numbers toward shared values, respect, and emotional compatibility.',
      },
      {
        hi: 'संतान के नामकरण हेतु जन्म नक्षत्र के प्रथम अक्षर के साथ सुंदर अर्थ भी चुनें।',
        en: 'Pair auspicious Nakshatra starting sounds with joyful, meaningful names.',
      },
    ],
    reflectionPrompt: {
      hi: 'परिवार में आपसी प्रेम और शांति बढ़ाने के लिए आज किसके साथ थोड़ा समय बिताया जाए?',
      en: 'Who in your family would feel uplifted by a few unhurried minutes together today?',
    },
  },
  {
    id: 'puja',
    title: { hi: 'पूजा-पाठ व शुभ दिनचर्या', en: 'Puja, Rituals & Daily Routine' },
    houses: { hi: 'नवम, द्वादश व लग्न भाव', en: '9th, 12th & 1st Houses' },
    keyPlanets: { hi: 'सूर्य · गुरु · चंद्रमा', en: 'Sun · Jupiter · Moon' },
    description: {
      hi: 'एक सही प्रातःकालीन शुरुआत पूरे दिन की ऊर्जा बदल देती है। सरल पूजा-पाठ, मंत्र स्मरण और गृह शुद्धि से मन एकाग्र और परिवार में सकारात्मकता बनी रहती है।',
      en: 'A peaceful morning rhythm sets the tone for the entire day. Simple prayers, gratitude, and calm home rituals invite clarity and warmth.',
    },
    insights: [
      {
        hi: 'सुबह स्नान के बाद दो मिनट शांत बैठकर सूर्य को नमन व इष्ट देव का स्मरण करें।',
        en: 'Offer two quiet morning minutes to sunlight gratitude and your personal prayer.',
      },
      {
        hi: 'शाम को गोधूलि बेला में घर के मुख्य स्थान पर एक दीपक जलाने की परंपरा मन को शांत करती है।',
        en: 'Lighting a gentle evening diya invites stillness after a busy day.',
      },
    ],
    reflectionPrompt: {
      hi: 'कल सुबह की शुरुआत आप किस एक शांतिपूर्ण आदत से करना चाहेंगे?',
      en: 'Which one peaceful habit will you begin tomorrow morning with?',
    },
  },
];

export const NUMEROLOGY_MEANINGS: Record<number, NumerologyMeaning> = {
  1: {
    number: 1,
    title: { hi: 'नेतृत्व और पहल', en: 'Leadership & Initiative' },
    ruler: { hi: 'सूर्य (Sun)', en: 'Sun (Surya)' },
    traits: {
      hi: 'स्वतंत्र सोच, आत्मविश्वास और नई शुरुआत करने की प्रेरणा।',
      en: 'Independent thinking, initiative, and self-reliance.',
    },
    strengths: [
      { hi: 'स्पष्ट लक्ष्य और निर्णय लेने की क्षमता', en: 'Clear focus and initiative' },
      { hi: 'सकारात्मक नेतृत्व', en: 'Constructive leadership' },
    ],
    advice: {
      hi: 'आत्मविश्वास के साथ दूसरों के विचारों का भी सम्मान करें।',
      en: 'Pair confidence with patient listening.',
    },
    luckyNumbers: '1, 2, 3, 9',
    friendlyNumbers: '1, 5, 9',
    luckyColor: { hi: 'सुनहरा पीला / केसरिया', en: 'Golden Yellow / Saffron' },
    luckyDay: { hi: 'रविवार (Sunday)', en: 'Sunday' },
    remedy: {
      hi: 'सुबह सूर्योदय के समय सूर्य को प्रणाम व जल अर्पित करें।',
      en: 'Greet morning sunlight calmly with gratitude.',
    },
  },
  2: {
    number: 2,
    title: { hi: 'सहयोग और संवेदनशीलता', en: 'Harmony & Empathy' },
    ruler: { hi: 'चंद्रमा (Moon)', en: 'Moon (Chandra)' },
    traits: {
      hi: 'सौम्य स्वभाव, कल्पनाशीलता और संबंधों में सामंजस्य की भावना।',
      en: 'Gentle presence, intuition, and cooperative nature.',
    },
    strengths: [
      { hi: 'टीमवर्क और समझदारी', en: 'Diplomacy and teamwork' },
      { hi: 'भावनात्मक गहराई', en: 'Emotional awareness' },
    ],
    advice: {
      hi: 'अपने निर्णयों में स्थिरता रखें और अनावश्यक चिंता से बचें।',
      en: 'Trust your calm judgment and protect quiet boundaries.',
    },
    luckyNumbers: '2, 1, 7',
    friendlyNumbers: '1, 5',
    luckyColor: { hi: 'मोती सफेद / क्रीम', en: 'Pearl White / Cream' },
    luckyDay: { hi: 'सोमवार (Monday)', en: 'Monday' },
    remedy: {
      hi: 'सोमवार को शांत ध्यान करें और माता का आशीर्वाद लें।',
      en: 'Practice Monday stillness and honor maternal elders.',
    },
  },
  3: {
    number: 3,
    title: { hi: 'ज्ञान और रचनात्मकता', en: 'Wisdom & Creativity' },
    ruler: { hi: 'बृहस्पति (Jupiter)', en: 'Jupiter (Guru)' },
    traits: {
      hi: 'सीखने की ललक, आशावादी दृष्टिकोण और विचारों को साझा करने की क्षमता।',
      en: 'Optimism, curiosity, and love for teaching or expression.',
    },
    strengths: [
      { hi: 'प्रेरक संवाद और मार्गदर्शन', en: 'Inspiring expression' },
      { hi: 'अनुशासन के साथ विस्तार', en: 'Structured creativity' },
    ],
    advice: {
      hi: 'एक समय में एक प्रमुख लक्ष्य पर ध्यान केंद्रित करें।',
      en: 'Focus scattered creativity into one finished project at a time.',
    },
    luckyNumbers: '3, 1, 9',
    friendlyNumbers: '1, 2, 9',
    luckyColor: { hi: 'हल्का पीला / केसरिया', en: 'Warm Yellow / Saffron' },
    luckyDay: { hi: 'गुरुवार (Thursday)', en: 'Thursday' },
    remedy: {
      hi: 'गुरुजनों का सम्मान करें और गुरुवार को सकारात्मक स्वाध्याय करें।',
      en: 'Honor teachers and read uplifting wisdom on Thursdays.',
    },
  },
  4: {
    number: 4,
    title: { hi: 'व्यावहारिकता और व्यवस्था', en: 'Structure & Practicality' },
    ruler: { hi: 'राहु (Rahu)', en: 'Rahu (Traditional)' },
    traits: {
      hi: 'नियमबद्ध सोच, अलग दृष्टिकोण और कठिन मेहनत से आधार बनाने की शक्ति।',
      en: 'Orderly thinking, originality, and steady dependability.',
    },
    strengths: [
      { hi: 'योजनाबद्ध कार्यप्रणाली', en: 'Methodical planning' },
      { hi: 'समस्याओं का तार्किक समाधान', en: 'Practical problem solving' },
    ],
    advice: {
      hi: 'नए विचारों और लचीलेपन के लिए मन खुला रखें।',
      en: 'Leave room for flexibility alongside strong routines.',
    },
    luckyNumbers: '4, 6, 7',
    friendlyNumbers: '5, 6, 8',
    luckyColor: { hi: 'नीला / हल्का स्लेटी', en: 'Soft Blue / Slate' },
    luckyDay: { hi: 'शनिवार (Saturday)', en: 'Saturday' },
    remedy: {
      hi: 'दैनिक कार्यस्थान को स्वच्छ रखें और भ्रम के समय शांत श्वास अभ्यास करें।',
      en: 'Keep your workspace tidy and practice grounding breathwork.',
    },
  },
  5: {
    number: 5,
    title: { hi: 'संवाद और अनुकूलनशीलता', en: 'Curiosity & Adaptability' },
    ruler: { hi: 'बुध (Mercury)', en: 'Mercury (Budh)' },
    traits: {
      hi: 'तेज़ समझ, बदलाव के प्रति सहजता और विविध विषयों में रुचि।',
      en: 'Quick learning, lively communication, and adaptability.',
    },
    strengths: [
      { hi: 'तर्कशक्ति और लेखन कौशल', en: 'Sharp intellect and communication' },
      { hi: 'सक्रिय सामाजिक तालमेल', en: 'Easy rapport with people' },
    ],
    advice: {
      hi: 'लगातार ध्यान व निरंतरता से बड़े परिणाम प्राप्त होते हैं।',
      en: 'Consistency helps turn bright ideas into lasting results.',
    },
    luckyNumbers: '5, 1, 6',
    friendlyNumbers: '1, 4, 6',
    luckyColor: { hi: 'हल्का हरा / क्रीम', en: 'Soft Green / Cream' },
    luckyDay: { hi: 'बुधवार (Wednesday)', en: 'Wednesday' },
    remedy: {
      hi: 'बुधवार को मीठी वाणी बोलें और श्री गणेश का स्मरण करें।',
      en: 'Speak mindfully on Wednesdays and offer quiet prayer to Ganesh.',
    },
  },
  6: {
    number: 6,
    title: { hi: 'सौंदर्य और जिम्मेदारी', en: 'Balance & Care' },
    ruler: { hi: 'शुक्र (Venus)', en: 'Venus (Shukra)' },
    traits: {
      hi: 'परिवार के प्रति लगाव, कलात्मक रुचि और संतुलित वातावरण बनाने की चाह।',
      en: 'Warmth, sense of beauty, and commitment to loved ones.',
    },
    strengths: [
      { hi: 'विश्वासपात्र और सहयोगी स्वभाव', en: 'Dependable and nurturing' },
      { hi: 'कला और सौंदर्यबोध', en: 'Refined aesthetic sense' },
    ],
    advice: {
      hi: 'दूसरों की देखभाल के साथ अपने आराम व समय का भी ध्यान रखें।',
      en: 'Balance caring for others with caring for yourself.',
    },
    luckyNumbers: '6, 5, 9',
    friendlyNumbers: '4, 5, 8',
    luckyColor: { hi: 'सफेद / हल्का गुलाबी', en: 'Ivory White / Soft Blush' },
    luckyDay: { hi: 'शुक्रवार (Friday)', en: 'Friday' },
    remedy: {
      hi: 'शुक्रवार को घर में स्वच्छता, सुगंध व माँ लक्ष्मी स्मरण रखें।',
      en: 'Keep Friday evenings serene, clean, and filled with gratitude.',
    },
  },
  7: {
    number: 7,
    title: { hi: 'चिंतन और अध्यात्म', en: 'Reflection & Insight' },
    ruler: { hi: 'केतु (Ketu)', en: 'Ketu (Traditional)' },
    traits: {
      hi: 'गहरी खोज, एकांत प्रेम और जीवन के वास्तविक अर्थ को समझने की प्रवृत्ति।',
      en: 'Thoughtfulness, research mindset, and spiritual curiosity.',
    },
    strengths: [
      { hi: 'विश्लेषणात्मक क्षमता', en: 'Deep analytical insight' },
      { hi: 'शांत और जागरूक मन', en: 'Contemplative clarity' },
    ],
    advice: {
      hi: 'अपने विचारों को विश्वसनीय मित्रों व परिवार के साथ साझा करें।',
      en: 'Stay connected with grounded voices while reflecting deeply.',
    },
    luckyNumbers: '7, 2, 4',
    friendlyNumbers: '2, 5, 6',
    luckyColor: { hi: 'हल्का पीला / सफेद', en: 'Soft Cream / White' },
    luckyDay: { hi: 'सोमवार / गुरुवार', en: 'Monday / Thursday' },
    remedy: {
      hi: 'नियमित ध्यान और डायरी लेखन से मन में गहरी स्पष्टता आती है।',
      en: 'Daily meditation and calm journaling bring steady focus.',
    },
  },
  8: {
    number: 8,
    title: { hi: 'धैर्य और कर्मठता', en: 'Discipline & Resilience' },
    ruler: { hi: 'शनि (Saturn)', en: 'Saturn (Shani)' },
    traits: {
      hi: 'गंभीर सोच, जिम्मेदारी निभाने की क्षमता और दीर्घकालिक लक्ष्य साधने की शक्ति।',
      en: 'Persistence, responsibility, and organizational strength.',
    },
    strengths: [
      { hi: 'संघर्ष में स्थिर रहने की क्षमता', en: 'Steady under pressure' },
      { hi: 'व्यावहारिक प्रबंधन', en: 'Grounded execution' },
    ],
    advice: {
      hi: 'कड़ी मेहनत के साथ मन में कोमलता और कृतज्ञता बनाए रखें।',
      en: 'Soften high standards with gratitude and patience.',
    },
    luckyNumbers: '8, 4, 6',
    friendlyNumbers: '4, 5, 6',
    luckyColor: { hi: 'गहरा नीला / स्लेटी', en: 'Muted Blue / Slate' },
    luckyDay: { hi: 'शनिवार (Saturday)', en: 'Saturday' },
    remedy: {
      hi: 'शनिवार को सेवा भाव व जरूरतमंद की सहायता करें।',
      en: 'Practice humility, timely effort, and Saturday charity.',
    },
  },
  9: {
    number: 9,
    title: { hi: 'करुणा और उत्साह', en: 'Compassion & Courage' },
    ruler: { hi: 'मंगल (Mars)', en: 'Mars (Mangal)' },
    traits: {
      hi: 'सहायता करने का भाव, ऊँची ऊर्जा और न्याय के प्रति जागरूकता।',
      en: 'Generous spirit, courage, and broad-hearted focus.',
    },
    strengths: [
      { hi: 'साहसिक और प्रेरक ऊर्जा', en: 'Energetic and generous' },
      { hi: 'सेवा और सामाजिक समझ', en: 'Care for collective well-being' },
    ],
    advice: {
      hi: 'उत्साह को धैर्य और शांति के साथ संतुलित रखें।',
      en: 'Channel passion steadily instead of rushing.',
    },
    luckyNumbers: '9, 1, 3',
    friendlyNumbers: '1, 2, 3',
    luckyColor: { hi: 'केसरिया / हल्का लाल', en: 'Saffron / Muted Coral' },
    luckyDay: { hi: 'मंगलवार (Tuesday)', en: 'Tuesday' },
    remedy: {
      hi: 'मंगलवार को हनुमान चालीसा पाठ और क्रोध पर शांत नियंत्रण रखें।',
      en: 'Channel courage with exercise, breath control, and calm prayer.',
    },
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-real-kundli',
    question: {
      hi: 'क्या यह वेबसाइट वास्तविक जन्म कुंडली बनाती है?',
      en: 'Does this website calculate a real birth chart?',
    },
    answer: {
      hi: 'नहीं। अभी यह एक डेमो इंटरफेस है जिसमें फॉर्म सत्यापन (validation) और नॉर्थ इंडियन चार्ट का नमूना दिखाया जाता है। वास्तविक लग्न, ग्रह स्थिति, नक्षत्र और दशा गणना के लिए src/services/kundliService.ts को किसी प्रमाणित पंचांग/एफेमेरिस API से जोड़ना होगा।',
      en: 'No. This is currently a transparent Demo Preview showcasing form validation and a North Indian chart layout. Connecting a verified ephemeris/Panchang API via src/services/kundliService.ts will enable genuine astronomical calculations.',
    },
  },
  {
    id: 'faq-numerology',
    question: {
      hi: 'क्या अंक ज्योतिष कैलकुलेटर असली गणित पर काम करता है?',
      en: 'Does the Numerology calculator use real math?',
    },
    answer: {
      hi: 'हाँ। मूलांक (जन्म दिवस के अंकों का योग) और भाग्यांक (पूरी जन्म तिथि के अंकों का योग) शुद्ध गणितीय विधि से गणना करके दिखाए जाते हैं। उनके अर्थ पारंपरिक ज्योतिषीय मान्यताओं पर आधारित हैं।',
      en: 'Yes. Mulank (birth day digit sum) and Bhagyank (full birth date digit sum) are computed with exact arithmetic, paired with traditional Vedic interpretations.',
    },
  },
  {
    id: 'faq-remedies',
    question: {
      hi: 'क्या ज्योतिषीय उपाय निश्चित परिणाम देते हैं?',
      en: 'Do astrology remedies guarantee results?',
    },
    answer: {
      hi: 'ज्योतिष और वैदिक उपाय पारंपरिक विश्वासों और आध्यात्मिक परंपराओं पर आधारित हैं। इनके परिणाम निश्चित या वैज्ञानिक रूप से सुनिश्चित नहीं माने जाने चाहिए। महत्वपूर्ण चिकित्सा, कानूनी या वित्तीय निर्णयों के लिए योग्य विशेषज्ञ से परामर्श लें।',
      en: 'Astrology and remedies are based on cultural and spiritual traditions, not guaranteed outcomes. For medical, legal, or financial matters, please consult qualified professionals.',
    },
  },
  {
    id: 'faq-daily-updates',
    question: {
      hi: 'राशिफल, वीडियो और टिप्स को कैसे अपडेट किया जा सकता है?',
      en: 'How can daily Rashifal, videos, and tips be updated?',
    },
    answer: {
      hi: 'सभी दैनिक सामग्री, राशिफल, वीडियो कार्ड और टिप्स को अलग डेटा फाइलों (src/data/astrologyData.ts और src/data/dailyContent.ts) में रखा गया है ताकि भविष्य में बिना डिज़ाइन बदले आसानी से अपडेट किया जा सके।',
      en: 'All sample horoscopes, transit notes, video outlines, and Vedic tips live cleanly in src/data/astrologyData.ts and src/data/dailyContent.ts for effortless editing.',
    },
  },
  {
    id: 'faq-contact',
    question: {
      hi: 'Astro Juhi Atray से कैसे संपर्क करें?',
      en: 'How can I contact Astro Juhi Atray?',
    },
    answer: {
      hi: 'व्यक्तिगत कुंडली विश्लेषण व परामर्श के लिए नीचे दिए गए कनेक्ट फॉर्म के माध्यम से सीधे WhatsApp (+91 79877 58095) पर जुड़ें, या सामान्य पूछताछ हेतु ईमेल करें: juhi.atray@gmail.com।',
      en: 'Connect directly on WhatsApp (+91 79877 58095) via the consultation form below, or email juhi.atray@gmail.com for general inquiries.',
    },
  },
];

export const ABOUT_CONTENT = {
  welcome: 'Welcome to Astro Juhi Atray.',
  para1: {
    hi: 'Astro Juhi Atray एक शांत, विश्वसनीय और संवेदनशील वैदिक ज्योतिष मंच है जहाँ हर प्रश्न को सम्मान, गहराई और सकारात्मक दृष्टिकोण के साथ सुना जाता है। यहाँ आपको कुंडली विश्लेषण, करियर और शिक्षा, विवाह व संतान, नामकरण, पूजा-पाठ, राहु-केतु महादशा, शनि साढ़े साती, मंगल दशा, कर्ज मुक्ति संतुलन और अंक ज्योतिष से जुड़ी स्पष्ट जानकारी सरल हिंदी में मिलती है।',
    en: 'Astro Juhi Atray is a warm, trusted Vedic astrology platform where every question is approached with empathy, depth, and positivity — covering Kundli analysis, career & education, marriage & naming, puja rituals, Rahu-Ketu Mahadasha, Shani Sade Sati, Mangal Dasha, financial balance, and numerology.',
  },
  para2: {
    hi: 'जूही अत्रे जी की सबसे बड़ी विशेषता यही है कि वे ज्योतिष को भय का कारण नहीं, बल्कि आत्म-समझ, धैर्य और जीवन के निर्णयों में प्रकाश दिखाने वाला मार्ग मानती हैं। हर परिवार और साधक को बिना जटिल भाषा के व्यावहारिक, शुद्ध और सरल वैदिक उपाय साझा करना उनका मुख्य संकल्प है।',
    en: 'What makes Juhi Atray’s guidance truly special is her calm, fear-free voice — turning complex Vedic wisdom into practical, everyday clarity and gentle spiritual habits that empower families to move forward with confidence.',
  },
  quote: {
    hi: '“सच्चा ज्योतिष डर दिखाकर रोकता नहीं, बल्कि सही समझ और सकारात्मक कर्म के साथ जीवन को उजाले की ओर ले जाता है।”',
    en: '“True astrology never holds you back with fear; it lights the path ahead with understanding, patience, and positive action.”',
  },
};
