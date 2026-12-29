import type {
  BilingualText,
  LiveShowConfig,
  TransitUpdateItem,
  VedicTipItem,
  VideoUpdateItem,
} from '../types/astrology';

/**
 * Real verified details & videos from Astro Juhi Atray's official YouTube channel:
 * https://www.youtube.com/@Astrojuhiatray01 (Channel ID: UCa_7z6tJaTty7IA_G4NZ51Q)
 */

export const CHANNEL_PROFILE = {
  name: 'Astro Juhi Atray',
  handle: '@Astrojuhiatray01',
  channelUrl: 'https://www.youtube.com/@Astrojuhiatray01',
  liveUrl: 'https://www.youtube.com/@Astrojuhiatray01/live',
  avatarPath: '/assets/images/juhi_atray_avatar.jpg',
  bannerPath: '/assets/images/juhi_atray_banner.jpg',
  subscribersLabel: { hi: '2.71K+ सब्सक्राइबर्स', en: '2.71K+ Subscribers' },
  videosCountLabel: { hi: '202+ वीडियो व शॉर्ट्स', en: '202+ Videos & Shorts' },
  tagline: {
    hi: 'सर्टिफाइड वैदिक ज्योतिषी · कुंडली विश्लेषण एवं आध्यात्मिक मार्गदर्शन',
    en: 'Certified Vedic Astrologer · Kundli Analysis & Spiritual Guidance',
  },
};

/**
 * Experience & Practice Highlights — grounded, authentic copy without fabricated awards or degrees.
 */
export const EXPERIENCE_HIGHLIGHTS: Array<{
  number: string;
  title: BilingualText;
  description: BilingualText;
}> = [
  {
    number: '01',
    title: { hi: 'कुंडली, विवाह व संतान मार्गदर्शन', en: 'Kundli, Marriage & Family' },
    description: {
      hi: 'लग्न, भाव, लक्ष्मीनारायण जैसे शुभ योग, विवाह सामंजस्य, संतान सुख और नक्षत्र-आधारित नामकरण पर सरल हिंदी में अनुभवपूर्ण दृष्टिकोण।',
      en: 'Guiding families through Lagna, houses, classical yogas, marriage harmony, and Nakshatra-based naming in warm Hindi.',
    },
  },
  {
    number: '02',
    title: { hi: 'राहु-केतु, साढ़े साती व मंगल दशा', en: 'Dasha, Sade Sati & Mars' },
    description: {
      hi: 'राहु-केतु महादशा, शनि साढ़े साती, सूर्य व मंगल प्रभाव को डर नहीं बल्कि आत्म-विकास और धैर्य की सीढ़ी के रूप में समझाने की शैली।',
      en: 'Calm, fear-free interpretation of Rahu-Ketu cycles, Shani Sade Sati, Surya vitality, and Mangal energy.',
    },
  },
  {
    number: '03',
    title: { hi: 'करियर, शिक्षा व कर्ज संतुलन', en: 'Career, Study & Debt Relief' },
    description: {
      hi: 'जॉब बनाम बिज़नेस, उच्च शिक्षा, धन योग और आर्थिक तनाव/कर्ज से मुक्ति के लिए वैदिक विवेक व व्यावहारिक योजना का मेल।',
      en: 'Practical perspective on career paths, academic focus, abundance, and structured relief from financial stress.',
    },
  },
  {
    number: '04',
    title: { hi: 'पूजा-पाठ व लाइव प्रश्नोत्तर', en: 'Puja Rituals & Live Q&A' },
    description: {
      hi: 'YouTube @Astrojuhiatray01 पर नियमित लाइव सत्र, शुद्ध मंत्र-स्तोत्र, पर्व परंपराएँ और बिना दिखावे के सरल घरेलू वैदिक उपाय।',
      en: 'Sharing sacred chants, seasonal vrat guidance, accessible remedies, and interactive live sessions with a caring community.',
    },
  },
];

export interface SocialLinkItem {
  id: 'youtube' | 'facebook' | 'instagram' | 'linkedin' | 'github' | 'x';
  label: string;
  url: string;
  handleText: string;
}

/**
 * YouTube URL is verified directly from the user.
 * Other social links are kept empty until the owner adds their real profile URLs
 * (either here or directly via the interactive Social Settings modal on the site).
 */
export const DEFAULT_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@Astrojuhiatray01',
    handleText: '@Astrojuhiatray01',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: '',
    handleText: 'Add link',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: '',
    handleText: 'Add link',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: '',
    handleText: 'Add link',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: '',
    handleText: 'Add link',
  },
  {
    id: 'x',
    label: 'X / Twitter',
    url: '',
    handleText: 'Add link',
  },
];

/**
 * Verified official WhatsApp number for Astro Juhi Atray consultations.
 */
export const DEFAULT_WHATSAPP_NUMBER = '917987758095';
export const DISPLAY_WHATSAPP_NUMBER = '+91 79877 58095';

export const DEFAULT_LIVE_SHOW: LiveShowConfig = {
  youtubeUrl: 'https://www.youtube.com/live/DaQvAhQ3H8g',
  title: {
    hi: 'FREE KUNDLI LIVE — जन्म कुंडली, करियर, विवाह, प्रेम व भविष्य मार्गदर्शन',
    en: 'FREE KUNDLI LIVE — Career, Marriage, Love & Future Guidance',
  },
  scheduleNote: {
    hi: 'YouTube @Astrojuhiatray01 · लाइव कुंडली सत्र',
    en: 'YouTube @Astrojuhiatray01 · Live Kundli Sessions',
  },
  description: {
    hi: 'Astro Juhi Atray के नवीनतम लाइव कुंडली विश्लेषण सत्र सीधे यहाँ ऑटो-प्ले के साथ देखें। नया लाइव शुरू होने पर "लिंक बदलें / जोड़ें" से उसका लिंक तुरंत अपडेट करें।',
    en: 'Watch Astro Juhi Atray’s Free Kundli Live sessions with instant playback directly inside the studio.',
  },
  isActive: true,
};

export const PAST_LIVE_SESSIONS: Array<{
  id: string;
  youtubeUrl: string;
  title: BilingualText;
  label: BilingualText;
}> = [
  {
    id: 'live-1',
    youtubeUrl: 'https://www.youtube.com/live/DaQvAhQ3H8g',
    title: {
      hi: 'FREE KUNDLI LIVE | करियर, विवाह, प्रेम और भविष्य मार्गदर्शन',
      en: 'FREE KUNDLI LIVE | Career, Marriage, Love & Future',
    },
    label: { hi: 'लाइव सत्र 01', en: 'Live Session 01' },
  },
  {
    id: 'live-2',
    youtubeUrl: 'https://www.youtube.com/live/XiPc-bTKyWo',
    title: {
      hi: 'LIVE Kundli Analysis | करियर • विवाह • अपनी कुंडली का राज जानें',
      en: 'LIVE Kundli Analysis | Career & Marriage Insights',
    },
    label: { hi: 'लाइव सत्र 02', en: 'Live Session 02' },
  },
  {
    id: 'live-3',
    youtubeUrl: 'https://www.youtube.com/live/9Zg8nr6-sqc',
    title: {
      hi: 'FREE KUNDLI LIVE | प्रश्नोत्तर एवं जन्म कुंडली विश्लेषण',
      en: 'FREE KUNDLI LIVE | Interactive Q&A Session',
    },
    label: { hi: 'लाइव सत्र 03', en: 'Live Session 03' },
  },
  {
    id: 'live-4',
    youtubeUrl: 'https://www.youtube.com/live/6_CBQ7hF4Uc',
    title: {
      hi: 'LIVE Kundli Analysis | विवाह, करियर व भविष्य प्रश्नोत्तर',
      en: 'LIVE Kundli Analysis | Marriage & Career Q&A',
    },
    label: { hi: 'लाइव सत्र 04', en: 'Live Session 04' },
  },
  {
    id: 'live-5',
    youtubeUrl: 'https://www.youtube.com/live/n0fMvyHycQI',
    title: {
      hi: 'FREE KUNDLI LIVE | करियर, लव, विवाह व संपूर्ण भविष्य मार्गदर्शन',
      en: 'FREE KUNDLI LIVE | Career, Love & Future Reading',
    },
    label: { hi: 'लाइव सत्र 05', en: 'Live Session 05' },
  },
  {
    id: 'live-6',
    youtubeUrl: 'https://www.youtube.com/live/-ZlZD-0ry34',
    title: {
      hi: 'LIVE Kundli Analysis | ग्रहों की स्थिति व जीवन मार्गदर्शन',
      en: 'LIVE Kundli Analysis | Planetary Placements & Guidance',
    },
    label: { hi: 'लाइव सत्र 06', en: 'Live Session 06' },
  },
  {
    id: 'live-7',
    youtubeUrl: 'https://www.youtube.com/live/I2j6o11eSMo',
    title: {
      hi: 'LIVE Kundli Analysis | सर्टिफाइड एस्ट्रो जूही अत्रे लाइव सत्र',
      en: 'LIVE Kundli Analysis | Certified Astro Juhi Atray Live',
    },
    label: { hi: 'लाइव सत्र 07', en: 'Live Session 07' },
  },
];

export const SAMPLE_TRANSIT_UPDATES: TransitUpdateItem[] = [
  {
    id: 'transit-1',
    planet: { hi: 'चंद्रमा (Chandra)', en: 'Moon (Chandra)' },
    movement: { hi: 'दैनिक गोचर — सामान्य मार्गदर्शन', en: 'Daily transit — sample note' },
    timeframe: { hi: 'अपडेट करने योग्य', en: 'Editable slot' },
    impact: {
      hi: 'मन की स्थिति और दिन की प्राथमिकताओं में सहजता व संतुलन बनाए रखने का समय।',
      en: 'Placeholder note reflecting calm focus, emotional balance, and everyday routines.',
    },
  },
  {
    id: 'transit-2',
    planet: { hi: 'सूर्य (Surya)', en: 'Sun (Surya)' },
    movement: { hi: 'मासिक संक्रांति — सामान्य मार्गदर्शन', en: 'Monthly ingress — sample note' },
    timeframe: { hi: 'अपडेट करने योग्य', en: 'Editable slot' },
    impact: {
      hi: 'आत्मविश्वास, समयपालन और सकारात्मक नेतृत्व को दैनिक कार्यों में लागू करें।',
      en: 'Placeholder note for monthly Surya Sankranti updates once connected to a Panchang.',
    },
  },
  {
    id: 'transit-3',
    planet: { hi: 'शनि (Shani)', en: 'Saturn (Shani)' },
    movement: { hi: 'दीर्घकालिक गोचर — सामान्य मार्गदर्शन', en: 'Long-term transit — sample note' },
    timeframe: { hi: 'अपडेट करने योग्य', en: 'Editable slot' },
    impact: {
      hi: 'धैर्य, ईमानदार परिश्रम और व्यावहारिक योजना से स्थिर प्रगति पर बल।',
      en: 'Placeholder note highlighting patience, steady habits, and ethical effort.',
    },
  },
];

export const SAMPLE_VIDEO_UPDATES: VideoUpdateItem[] = [
  {
    id: 'vid-slot-1',
    type: 'video',
    title: {
      hi: 'FREE KUNDLI LIVE | करियर, विवाह, प्रेम और भविष्य मार्गदर्शन',
      en: 'FREE KUNDLI LIVE | Career, Marriage, Love & Future',
    },
    category: { hi: 'लाइव सत्र 01', en: 'Live Session 01' },
    duration: 'Live',
    youtubeUrl: 'https://www.youtube.com/live/DaQvAhQ3H8g',
    summary: {
      hi: 'जन्म कुंडली, करियर, विवाह व प्रेम से जुड़े प्रश्नों पर Astro Juhi Atray का लाइव विश्लेषण सत्र।',
      en: 'Live birth-chart analysis session covering career, marriage, and love questions.',
    },
    keyTakeaways: [
      { hi: 'लाइव कुंडली विश्लेषण', en: 'Live Kundli analysis' },
      { hi: 'करियर और विवाह मार्गदर्शन', en: 'Career & marriage guidance' },
    ],
  },
  {
    id: 'vid-slot-2',
    type: 'video',
    title: {
      hi: 'LIVE Kundli Analysis | करियर • विवाह • अपनी कुंडली का राज जानें',
      en: 'LIVE Kundli Analysis | Career & Marriage Insights',
    },
    category: { hi: 'लाइव सत्र 02', en: 'Live Session 02' },
    duration: 'Live',
    youtubeUrl: 'https://www.youtube.com/live/XiPc-bTKyWo',
    summary: {
      hi: 'सर्टिफाइड एस्ट्रो जूही अत्रे द्वारा करियर, विवाह व ग्रहों की स्थिति का लाइव सत्र।',
      en: 'Interactive Kundli reading session with Certified Astro Juhi Atray.',
    },
    keyTakeaways: [
      { hi: 'ग्रहों की स्थिति का सरल अर्थ', en: 'Simple planetary meanings' },
      { hi: 'सकारात्मक उपाय व सलाह', en: 'Practical remedies & clarity' },
    ],
  },
  {
    id: 'vid-slot-3',
    type: 'video',
    title: {
      hi: 'FREE KUNDLI LIVE | प्रश्नोत्तर एवं जन्म कुंडली विश्लेषण',
      en: 'FREE KUNDLI LIVE | Interactive Q&A Session',
    },
    category: { hi: 'लाइव सत्र 03', en: 'Live Session 03' },
    duration: 'Live',
    youtubeUrl: 'https://www.youtube.com/live/9Zg8nr6-sqc',
    summary: {
      hi: 'दर्शकों के वास्तविक प्रश्नों पर आधारित जन्म कुंडली मार्गदर्शन व विश्लेषण।',
      en: 'Live interactive astrology Q&A addressing viewer birth charts.',
    },
    keyTakeaways: [
      { hi: 'राशि व दशा संबंधी प्रश्नोत्तर', en: 'Dasha & sign Q&A' },
      { hi: 'सरल हिंदी में समाधान', en: 'Clear Hindi explanation' },
    ],
  },
  {
    id: 'vid-slot-4',
    type: 'video',
    title: {
      hi: 'LIVE Kundli Analysis | विवाह, करियर व भविष्य प्रश्नोत्तर',
      en: 'LIVE Kundli Analysis | Marriage & Career Q&A',
    },
    category: { hi: 'लाइव सत्र 04', en: 'Live Session 04' },
    duration: 'Live',
    youtubeUrl: 'https://www.youtube.com/live/6_CBQ7hF4Uc',
    summary: {
      hi: 'विवाह, कार्यक्षेत्र और दशा परिवर्तन को समझने हेतु विशेष लाइव विश्लेषण।',
      en: 'Focused live stream exploring career, marriage, and Dasha timing.',
    },
    keyTakeaways: [
      { hi: 'सप्तम व दशम भाव विश्लेषण', en: '7th & 10th house insight' },
      { hi: 'सकारात्मक दृष्टिकोण', en: 'Constructive mindset' },
    ],
  },
  {
    id: 'vid-slot-5',
    type: 'video',
    title: {
      hi: 'FREE KUNDLI LIVE | करियर, लव, विवाह व संपूर्ण भविष्य मार्गदर्शन',
      en: 'FREE KUNDLI LIVE | Career, Love & Future Reading',
    },
    category: { hi: 'लाइव सत्र 05', en: 'Live Session 05' },
    duration: 'Live',
    youtubeUrl: 'https://www.youtube.com/live/n0fMvyHycQI',
    summary: {
      hi: 'जीवन के प्रमुख विषयों पर Astro Juhi Atray का विस्तारित लाइव कुंडली विश्लेषण सत्र।',
      en: 'Extended Free Kundli Live session covering love, career, and future outlook.',
    },
    keyTakeaways: [
      { hi: 'संपूर्ण प्रश्नोत्तर सत्र', en: 'Comprehensive Q&A session' },
      { hi: 'सरल वैदिक मार्गदर्शन', en: 'Calm Vedic perspective' },
    ],
  },
];

export const SAMPLE_SHORTS_UPDATES: VideoUpdateItem[] = [
  {
    id: 'short-laxmi-stotram',
    type: 'short',
    title: {
      hi: 'माँ लक्ष्मी स्तोत्रम् | धन-वैभव और सुख-समृद्धि का दिव्य पाठ',
      en: 'Maa Lakshmi Stotram — Sacred Chant for Prosperity',
    },
    category: { hi: 'मंत्र व स्तोत्र', en: 'Sacred Chant' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/jllqmgjNPDY',
    summary: {
      hi: 'सुख-समृद्धि और मानसिक शांति के लिए पारंपरिक माँ लक्ष्मी स्तोत्रम्।',
      en: 'Traditional Maa Lakshmi Stotram directly from @Astrojuhiatray01.',
    },
    keyTakeaways: [
      { hi: 'श्रद्धा और शांत मन से श्रवण', en: 'Listen with calm devotion' },
    ],
  },
  {
    id: 'short-surya-ketu',
    type: 'short',
    title: {
      hi: 'सूर्य-केतु युति का सच | सूर्य ग्रहण योग क्या होता है?',
      en: 'Surya Ketu Conjunction & Grahan Yog Explained',
    },
    category: { hi: 'सूर्य-केतु युति', en: 'Grahan Yog' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/X5y2YpaYrhc',
    summary: {
      hi: 'कुंडली में सूर्य और केतु की युति व ग्रहण योग की स्पष्ट और भयमुक्त व्याख्या।',
      en: 'Clear, fear-free explanation of Sun-Ketu conjunction in a birth chart.',
    },
    keyTakeaways: [
      { hi: 'ग्रहण योग को सही रूप में समझें', en: 'Understand Grahan Yog calmly' },
    ],
  },
  {
    id: 'short-lucky-number',
    type: 'short',
    title: {
      hi: 'क्या आप भी जानना चाहते हैं अपना Lucky Number?',
      en: 'Discover Your Lucky Number — Numerology Short',
    },
    category: { hi: 'अंक ज्योतिष', en: 'Numerology' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/uWFmRRoYXq0',
    summary: {
      hi: 'Astro Juhi Atray द्वारा अपने शुभ अंक (Lucky Number) को समझने की सरल विधि।',
      en: 'Quick numerology insight on discovering your lucky number.',
    },
    keyTakeaways: [
      { hi: 'मूलांक व शुभ अंक का परिचय', en: 'Intro to Mulank & lucky digits' },
    ],
  },
  {
    id: 'short-rahu-3-ketu-9',
    type: 'short',
    title: {
      hi: 'राहु तीसरे भाव और केतु नवम भाव में: क्या होता है प्रभाव?',
      en: 'Rahu in 3rd House & Ketu in 9th House Effects',
    },
    category: { hi: 'राहु-केतु भाव', en: 'Rahu-Ketu' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/jzjzNviLqcU',
    summary: {
      hi: 'कुंडली में राहु 3rd और केतु 9th भाव के पारंपरिक फल व सकारात्मक समझ।',
      en: 'Traditional placement overview for Rahu in 3rd & Ketu in 9th house.',
    },
    keyTakeaways: [
      { hi: 'साहस, यात्रा और आध्यात्मिक झुकाव', en: 'Courage, travel & reflection' },
    ],
  },
  {
    id: 'short-rahu-6-ketu-12',
    type: 'short',
    title: {
      hi: 'राहु छठे भाव और केतु बारहवें भाव में — कुंडली विश्लेषण',
      en: 'Rahu in 6th House & Ketu in 12th House Insight',
    },
    category: { hi: 'कुंडली विश्लेषण', en: 'Kundli Analysis' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/OUJj92jXLiI',
    summary: {
      hi: 'छठे भाव में राहु और बारहवें भाव में केतु के प्रभाव की सरल जानकारी।',
      en: 'Concise analysis of Rahu in 6th house & Ketu in 12th house.',
    },
    keyTakeaways: [
      { hi: 'संघर्ष पर धैर्य व आत्म-नियंत्रण', en: 'Steady patience & discernment' },
    ],
  },
  {
    id: 'short-surya-upay',
    type: 'short',
    title: {
      hi: 'कुंडली में सूर्य नीच का है? जानिए सूर्य को मजबूत करने के दान',
      en: 'Weak Sun in Kundli? Simple Donations to Strengthen Surya',
    },
    category: { hi: 'सूर्य उपाय', en: 'Surya Remedy' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/6rCAHqAQlq4',
    summary: {
      hi: 'सूर्य को संतुलित रखने के लिए पारंपरिक दान और प्रातःकालीन उपाय।',
      en: 'Traditional remedies to balance Surya in your chart.',
    },
    keyTakeaways: [
      { hi: 'आत्मबल और नियमबद्ध दिनचर्या', en: 'Confidence & morning rhythm' },
    ],
  },
  {
    id: 'short-lakshmi-narayan',
    type: 'short',
    title: {
      hi: 'क्या आपकी कुंडली में है लक्ष्मीनारायण योग? जानिए इसका रहस्य',
      en: 'Lakshmi Narayan Yoga in Your Birth Chart',
    },
    category: { hi: 'शुभ योग', en: 'Auspicious Yoga' },
    duration: 'Short',
    youtubeUrl: 'https://youtube.com/shorts/GLSb86bp4MU',
    summary: {
      hi: 'बुध व शुक्र की युति से बनने वाले शुभ लक्ष्मीनारायण योग की सरल जानकारी।',
      en: 'Classic Mercury-Venus Lakshmi Narayan Yoga explained simply.',
    },
    keyTakeaways: [
      { hi: 'वाणी, कला और समृद्धि योग', en: 'Speech, craft & prosperity' },
    ],
  },
];

export const VEDIC_TIPS: VedicTipItem[] = [
  {
    id: 'tip-debt',
    dayLabel: { hi: 'लोकप्रिय विषय · आर्थिक शांति', en: 'Popular · Debt Relief' },
    title: {
      hi: 'कर्ज से मुक्ति कैसे पाएं? सरल वैदिक व व्यावहारिक कदम',
      en: 'How to Work Toward Debt Relief Calmly',
    },
    body: {
      hi: 'छोटे से लेकर बड़े कर्ज की सूची बनाकर नियमित भुगतान तय करें, नया अनावश्यक उधार रोकें और मंगलवार को शांत मन से ऋण मोचन मंगल स्तोत्र या प्रार्थना करें।',
      en: 'Prioritize debts systematically, pause non-essential borrowing, and reinforce calm discipline with sincere Tuesday prayers.',
    },
  },
  {
    id: 'tip-career',
    dayLabel: { hi: 'लोकप्रिय विषय · करियर दिशा', en: 'Popular · Career Path' },
    title: {
      hi: 'करियर में सही रास्ता कैसे चुनें — जॉब या बिज़नेस?',
      en: 'Choosing Your Career Path — Job vs. Business',
    },
    body: {
      hi: 'दशम भाव, शनि और बुध के संकेत बताते हैं कि अनुभव और कौशल पहले बनाएं। जल्दबाजी में बड़ा बदलाव करने के बजाय तैयारी के साथ कदम बढ़ाएं।',
      en: 'Build skills and experience steadily before major transitions; align your path with patience and genuine strengths.',
    },
  },
  {
    id: 'tip-morning',
    dayLabel: { hi: 'लोकप्रिय विषय · शुभ शुरुआत', en: 'Popular · Morning Routine' },
    title: {
      hi: 'दिन की शुभ शुरुआत कैसे करें? प्रातःकालीन नियम',
      en: 'How to Begin Your Day Positively',
    },
    body: {
      hi: 'उठकर पहले अपने हाथों को देखें, कृतज्ञता व्यक्त करें, दो मिनट गहरी सांस लें और सुबह की हल्की धूप में सूर्य देव को नमन करें।',
      en: 'Greet each morning with quiet gratitude, slow breathing, and calm exposure to early sunlight before checking screens.',
    },
  },
  {
    id: 'tip-marriage',
    dayLabel: { hi: 'लोकप्रिय विषय · विवाह व संबंध', en: 'Popular · Marriage' },
    title: {
      hi: 'विवाह में देरी या मनमुटाव हो तो क्या ध्यान रखें?',
      en: 'Patience & Harmony in Marriage Decisions',
    },
    body: {
      hi: 'रिश्तों में अहंकार से ऊपर उठकर संवाद और सम्मान को प्राथमिकता दें। कुंडली मिलान के साथ स्वभाव व संस्कार की समझ भी उतनी ही जरूरी है।',
      en: 'Nurture open dialogue and mutual respect; pair traditional chart matching with real understanding of shared values.',
    },
  },
  {
    id: 'tip-study',
    dayLabel: { hi: 'लोकप्रिय विषय · शिक्षा व परीक्षा', en: 'Popular · Education' },
    title: {
      hi: 'पढ़ाई में एकाग्रता व स्मरण शक्ति बढ़ाने के उपाय',
      en: 'Improving Study Focus & Exam Calm',
    },
    body: {
      hi: 'पूर्व या उत्तर दिशा की ओर मुख करके स्वच्छ मेज पर अध्ययन करें। मोबाइल दूर रखकर छोटे अंतराल में रिवीजन व पर्याप्त नींद लें।',
      en: 'Study at a clean, distraction-free desk facing east or north, pairing structured revision blocks with restful sleep.',
    },
  },
  {
    id: 'tip-home',
    dayLabel: { hi: 'लोकप्रिय विषय · गृह शांति', en: 'Popular · Home Peace' },
    title: {
      hi: 'घर में सकारात्मक ऊर्जा व सुख-शांति कैसे बनाए रखें?',
      en: 'Inviting Calm Positive Energy at Home',
    },
    body: {
      hi: 'मुख्य द्वार स्वच्छ रखें, शाम को शांत दीपक प्रज्वलित करें और परिवार में कटु शब्दों के बजाय प्रेम व धैर्य से संवाद करें।',
      en: 'Keep entryways bright and tidy, light a gentle evening diya, and make kind speech the habit of your home.',
    },
  },
];
