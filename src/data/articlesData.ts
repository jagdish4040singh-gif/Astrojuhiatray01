import type { BilingualText } from '../types/astrology';

export interface AstrologyArticle {
  id: string;
  number: string;
  category: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  paragraphs: BilingualText[];
  keyInsight: BilingualText;
}

export const ASTROLOGY_ARTICLES: AstrologyArticle[] = [
  {
    id: 'art-rahu-ketu',
    number: '01',
    category: { hi: 'महादशा चिंतन', en: 'Mahadasha Insight' },
    readTime: { hi: '3 मिनट पठन', en: '3 min read' },
    title: {
      hi: 'राहु-केतु महादशा: भय नहीं, आत्म-जागरूकता का समय',
      en: 'Rahu-Ketu Mahadasha: A Phase of Awareness, Not Fear',
    },
    excerpt: {
      hi: 'वैदिक ज्योतिष में राहु और केतु को अक्सर डर से जोड़ दिया जाता है, जबकि वास्तव में वे जीवन में संतुलन, विवेक और नई समझ का संकेत देते हैं।',
      en: 'While lunar nodes are often surrounded by myths, Vedic wisdom frames them as cycles of growth, discernment, and calm self-inquiry.',
    },
    paragraphs: [
      {
        hi: 'वैदिक परंपरा में राहु और केतु को छाया ग्रह कहा गया है। जहाँ राहु नई आकांक्षाओं, बदलाव और आधुनिक अनुभवों की ओर मन को प्रेरित करता है, वहीं केतु गहराई, आत्म-निरीक्षण और सादगी का मार्ग दिखाता है।',
        en: 'In Vedic philosophy, Rahu and Ketu are shadow nodes. Rahu sparks curiosity, ambition, and unconventional learning, while Ketu invites stillness, discernment, and inward clarity.',
      },
      {
        hi: 'जब व्यक्ति राहु की 18 वर्ष या केतु की 7 वर्ष की महादशा से गुजरता है, तो सबसे महत्वपूर्ण सूत्र डरना नहीं बल्कि अपनी दिनचर्या, निर्णयों और संवाद में स्पष्टता रखना है। जल्दबाजी के बजाय धैर्य से सोचने पर यही समय बहुत बड़ी समझ देकर जाता है।',
        en: 'During Rahu’s 18-year or Ketu’s 7-year period, grounded habits matter most. Rather than reacting to anxiety, cultivating steady sleep, honesty, and mindful reflection transforms transition into maturity.',
      },
      {
        hi: 'प्रातः शांत बैठकर ध्यान, सेवा भाव और अनावश्यक विवादों से दूरी—ये सरल वैदिक अभ्यास मन को स्थिर रखने में सदैव सहायक माने गए हैं।',
        en: 'Simple practices like morning breathwork, selfless service, and clear speech remain timeless anchors for emotional balance.',
      },
    ],
    keyInsight: {
      hi: 'राहु-केतु का वास्तविक फल हमेशा संपूर्ण जन्म कुंडली की स्थिति और व्यक्ति के कर्मों के समन्वय से देखा जाता है।',
      en: 'True Mahadasha interpretation always depends on the full verified birth chart combined with conscious effort.',
    },
  },
  {
    id: 'art-surya-shani',
    number: '02',
    category: { hi: 'ग्रह संतुलन', en: 'Planetary Balance' },
    readTime: { hi: '4 मिनट पठन', en: '4 min read' },
    title: {
      hi: 'सूर्य और शनि: आत्मविश्वास व अनुशासन का अद्भुत संगम',
      en: 'Surya & Shani: Balancing Confidence With Discipline',
    },
    excerpt: {
      hi: 'सूर्य हमें स्पष्ट लक्ष्य और ऊर्जा देता है, और शनि सिखाता है कि धैर्य व निरंतर मेहनत से उस लक्ष्य तक कैसे पहुँचा जाए।',
      en: 'Surya illuminates direction and vitality, while Shani teaches the patience and integrity required to sustain progress.',
    },
    paragraphs: [
      {
        hi: 'अक्सर लोग सूर्य और शनि को एक-दूसरे के विपरीत मान लेते हैं, लेकिन जीवन में दोनों का संतुलन ही स्थायी सफलता की नींव रखता है। सूर्य आत्मा और आत्मविश्वास का प्रतीक है—यह हमें बताता है कि हम क्या करना चाहते हैं।',
        en: 'Sun and Saturn are often framed as opposites, yet together they create durable growth. The Sun symbolizes vitality and purpose—showing where we wish to shine.',
      },
      {
        hi: 'दूसरी ओर शनि कर्म, समयपालन और ईमानदारी के शिक्षक हैं। साढ़े साती या शनि की दशा के समय व्यक्ति जो धैर्य, जिम्मेदारी और कार्यक्षमता सीखता है, वह पूरे जीवन काम आती है।',
        en: 'Saturn symbolizes structure, responsibility, and patience. Lessons learned during demanding Saturn cycles build lasting resilience and character.',
      },
      {
        hi: 'सूर्योदय के समय जागना, माता-पिता व बड़ों का सम्मान करना और अपने काम को पूरी निष्ठा से निभाना—ये दोनों ग्रहों को संतुलित रखने के सबसे सरल व व्यावहारिक सूत्र हैं।',
        en: 'Rising early, honoring elders, and honoring commitments consistently harmonize both solar and saturnine qualities.',
      },
    ],
    keyInsight: {
      hi: 'केवल आत्मविश्वास बिना अनुशासन अधूरा है, और केवल मेहनत बिना स्पष्ट लक्ष्य दिशाहीन हो सकती है।',
      en: 'Confidence without discipline fades, while steady effort aligned with clear purpose endures.',
    },
  },
  {
    id: 'art-lakshmi-narayan',
    number: '03',
    category: { hi: 'कुंडली योग', en: 'Kundli Yogas' },
    readTime: { hi: '3 मिनट पठन', en: '3 min read' },
    title: {
      hi: 'लक्ष्मीनारायण योग: बुद्धि, सौंदर्य और समृद्धि का संकेत',
      en: 'Lakshmi Narayan Yoga: Harmony of Intellect & Prosperity',
    },
    excerpt: {
      hi: 'जब जन्म कुंडली के एक ही भाव में बुध और शुक्र साथ स्थित हों, तो पारंपरिक ज्योतिष में इसे शुभ लक्ष्मीनारायण योग कहा जाता है।',
      en: 'Formed when Mercury (Budh) and Venus (Shukra) share a house, this classical yoga highlights communication, creativity, and grace.',
    },
    paragraphs: [
      {
        hi: 'बुध को तर्कशक्ति, लेखन, वाणी और व्यापारिक समझ का ग्रह माना जाता है, जबकि शुक्र सौंदर्य, कला, संबंधों और सुख-सुविधाओं का कारक है। जब इन दोनों का सुंदर मिलन होता है तो व्यक्ति विचारों को सहज और आकर्षक ढंग से प्रस्तुत कर पाता है।',
        en: 'Mercury governs speech, clarity, and analytical skill, while Venus reflects art, diplomacy, and ease. Together they foster articulate expression and thoughtful relationships.',
      },
      {
        hi: 'हालाँकि कोई भी योग केवल कुंडली में देखकर अंतिम परिणाम नहीं माना जाना चाहिए। ग्रहों की डिग्री, भाव, दृष्टि और दशा का संतुलित विश्लेषण ही सही तस्वीर दिखाता है।',
        en: 'Even auspicious yogas depend on house placement, aspects, planetary strength, and active Dasha periods—never a single line read in isolation.',
      },
    ],
    keyInsight: {
      hi: 'मीठी वाणी, कलात्मक सोच और निरंतर कौशल विकास जीवन में समृद्धि को सदैव निमंत्रण देते हैं।',
      en: 'Clear communication, refined craft, and ethical effort naturally strengthen creative prosperity.',
    },
  },
  {
    id: 'art-12-houses',
    number: '04',
    category: { hi: 'वैदिक मूलभूत ज्ञान', en: 'Vedic Basics' },
    readTime: { hi: '4 मिनट पठन', en: '4 min read' },
    title: {
      hi: 'कुंडली के 12 भाव: जीवन की पूरी यात्रा का मानचित्र',
      en: 'The 12 Houses of a Kundli: Mapping Life’s Journey',
    },
    excerpt: {
      hi: 'प्रथम भाव (लग्न) से लेकर द्वादश भाव तक हर घर जीवन के एक विशेष पहलू—व्यक्तित्व, परिवार, कर्म, संबंध और शांति—को दर्शाता है।',
      en: 'From the 1st house Ascendant to the 12th house of reflection, each Bhava frames a distinct chapter of everyday life.',
    },
    paragraphs: [
      {
        hi: 'जन्म कुंडली को बारह हिस्सों या भावों (Bhavas) में बाँटा जाता है। प्रथम भाव हमारे स्वभाव और स्वास्थ्य को बताता है, द्वितीय भाव वाणी व संचित धन से जुड़ा है, और चतुर्थ भाव घर व मानसिक शांति का दर्पण है।',
        en: 'A Vedic chart organizes experience into twelve Bhavas. The 1st reflects self and vitality, the 2nd speech and family savings, and the 4th emotional peace and home.',
      },
      {
        hi: 'पंचम भाव शिक्षा और रचनात्मकता, सप्तम भाव जीवनसाथी व साझेदारी, नवम भाव धर्म व भाग्य, दशम भाव कर्म व करियर, तथा एकादश भाव लाभ और मित्रों को इंगित करता है।',
        en: 'The 5th speaks to learning and creativity, the 7th to partnership, the 9th to ethics and mentorship, the 10th to career effort, and the 11th to gains and community.',
      },
      {
        hi: 'इन बारह भावों को समझकर व्यक्ति अपने जीवन के मजबूत पहलुओं को और निखार सकता है तथा चुनौतियों का सामना समझदारी के साथ कर सकता है।',
        en: 'Seeing these twelve rooms as a connected whole encourages balanced reflection instead of narrow worry.',
      },
    ],
    keyInsight: {
      hi: 'कुंडली किसी बंद भविष्य की घोषणा नहीं, बल्कि स्वयं को समझने और बेहतर निर्णय लेने का एक दर्पण है।',
      en: 'A birth chart is best read as a reflective mirror for thoughtful choices, not a rigid verdict.',
    },
  },
];
