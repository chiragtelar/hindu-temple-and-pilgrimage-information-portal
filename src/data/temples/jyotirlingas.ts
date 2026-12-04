import type { Temple } from "@/types/temple";
import {
  SRC_OFFICIAL,
  SRC_PURANIC,
  buildTemple,
  type CompactSeed,
  type Tri,
  wikiSource,
} from "./_shared";

const JL_SOURCES = [
  SRC_PURANIC,
  wikiSource("Jyotirlinga (overview)", "Jyotirlinga"),
  {
    title: "Shiva Purana / Dwadasha Jyotirlinga Stotra (traditional)",
    note: "The twelve Jyotirlingas are enumerated in the traditional Dwadasha Jyotirlinga Stotra attributed to Adi Shankaracharya.",
  },
  SRC_OFFICIAL,
];

const JL_TRADITION: Tri = [
  "Traditional lists name twelve Jyotirlingas, but a few sites are claimed by more than one location. This portal presents the most widely recognised location for each and does not dismiss other claims.",
  "परंपरागत सूचियों में बारह ज्योतिर्लिंग गिने जाते हैं, परंतु कुछ ज्योतिर्लिंगों के स्थान पर एक से अधिक दावे हैं। यह पोर्टल प्रत्येक के लिए सर्वाधिक मान्य स्थान दर्शाता है और अन्य मान्यताओं को अस्वीकार नहीं करता।",
  "પરંપરાગત યાદીઓમાં બાર જ્યોતિર્લિંગ ગણાય છે, પરંતુ કેટલાક જ્યોતિર્લિંગના સ્થાન અંગે એક કરતાં વધુ દાવા છે. આ પોર્ટલ દરેક માટે સૌથી વધુ માન્ય સ્થાન દર્શાવે છે અને અન્ય માન્યતાઓને નકારતું નથી.",
];

function significance(name: Tri): Tri {
  const n = typeof name === "string" ? [name] : name;
  return [
    `${n[0]} is revered as one of the twelve Jyotirlingas of Lord Shiva, described in Shaiva tradition as self-manifested columns of light. Pilgrims visit seeking blessings, spiritual merit and liberation (moksha).`,
    `${n[1] ?? n[0]} भगवान शिव के बारह ज्योतिर्लिंगों में से एक माना जाता है, जिन्हें शैव परंपरा में स्वयंभू प्रकाश-स्तंभ के रूप में वर्णित किया गया है। श्रद्धालु आशीर्वाद, पुण्य और मोक्ष की कामना से यहाँ आते हैं।`,
    `${n[2] ?? n[0]} ભગવાન શિવના બાર જ્યોતિર્લિંગોમાંનું એક ગણાય છે, જેને શૈવ પરંપરામાં સ્વયંભૂ પ્રકાશસ્તંભ તરીકે વર્ણવવામાં આવે છે. શ્રદ્ધાળુઓ આશીર્વાદ, પુણ્ય અને મોક્ષની કામનાથી અહીં આવે છે.`,
  ];
}

const MAHASHIVRATRI = [
  ["Maha Shivaratri", "Shravan month (Sawan)", "Karthik Purnima"],
  ["महाशिवरात्रि", "श्रावण (सावन) मास", "कार्तिक पूर्णिमा"],
  ["મહાશિવરાત્રિ", "શ્રાવણ માસ", "કારતક પૂર્ણિમા"],
] as const;

type JlSeed = Omit<
  CompactSeed,
  | "imageCategory"
  | "seoCategoryLabel"
  | "categories"
  | "circuits"
  | "significance"
  | "sources"
  | "festivals"
  | "traditionNotes"
> & {
  sources?: CompactSeed["sources"];
  festivals?: CompactSeed["festivals"];
  traditionNotes?: Tri;
  contested?: boolean;
};

function jl(seed: JlSeed): Temple {
  const { contested, ...rest } = seed;
  return buildTemple({
    ...rest,
    imageCategory: "jyotirlinga",
    seoCategoryLabel: "Jyotirlinga",
    categories: ["jyotirlinga", "shiva"],
    circuits: ["jyotirlinga"],
    significance: significance(seed.name),
    festivals: seed.festivals ?? [
      [...MAHASHIVRATRI[0]],
      [...MAHASHIVRATRI[1]],
      [...MAHASHIVRATRI[2]],
    ],
    traditionNotes: seed.traditionNotes ?? (contested ? JL_TRADITION : undefined),
    sources: [...JL_SOURCES, ...(seed.sources ?? [])],
  });
}

export const jyotirlingas: Temple[] = [
  jl({
    slug: "somnath",
    name: ["Somnath Temple", "सोमनाथ मंदिर", "સોમનાથ મંદિર"],
    alt: [["Somnath Jyotirlinga", "Prabhas Patan Temple"], ["सोमनाथ ज्योतिर्लिंग"], ["સોમનાથ જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Somnath)", "भगवान शिव (सोमनाथ)", "ભગવાન શિવ (સોમનાથ)"],
    state: "gujarat",
    city: ["Veraval (Prabhas Patan)", "वेरावल (प्रभास पाटन)", "વેરાવળ (પ્રભાસ પાટણ)"],
    address: [
      "Prabhas Patan, near Veraval, Gir Somnath district, Gujarat",
      "प्रभास पाटन, वेरावल के पास, गिर सोमनाथ जिला, गुजरात",
      "પ્રભાસ પાટણ, વેરાવળ પાસે, ગીર સોમનાથ જિલ્લો, ગુજરાત",
    ],
    coords: [20.888, 70.4012],
    short: [
      "Somnath on the Arabian Sea coast is traditionally counted as the first of the twelve Jyotirlingas.",
      "अरब सागर के तट पर स्थित सोमनाथ को परंपरा में बारह ज्योतिर्लिंगों में प्रथम माना जाता है।",
      "અરબી સમુદ્રના કિનારે આવેલું સોમનાથ પરંપરામાં બાર જ્યોતિર્લિંગોમાં પ્રથમ ગણાય છે.",
    ],
    overview: [
      "Somnath stands at Prabhas Patan near Veraval, where the temple faces the open sea. Known as the 'Shrine Eternal' in popular accounts, it has been rebuilt several times and today draws devotees and travellers throughout the year.",
      "सोमनाथ वेरावल के निकट प्रभास पाटन में स्थित है, जहाँ मंदिर खुले समुद्र के सामने खड़ा है। लोकप्रिय वर्णनों में इसे 'शाश्वत तीर्थ' कहा जाता है; यह कई बार पुनर्निर्मित हुआ है और आज वर्ष भर श्रद्धालुओं को आकर्षित करता है।",
      "સોમનાથ વેરાવળ પાસે પ્રભાસ પાટણમાં આવેલું છે, જ્યાં મંદિર ખુલ્લા સમુદ્ર સામે ઊભું છે. લોકપ્રિય વર્ણનોમાં તેને 'શાશ્વત તીર્થ' કહેવાય છે; તેનું અનેક વખત પુનર્નિર્માણ થયું છે અને આજે આખું વર્ષ શ્રદ્ધાળુઓને આકર્ષે છે.",
    ],
    history:
      "Historical accounts describe the Somnath site as a major shrine that was damaged and rebuilt multiple times across the medieval period. The present temple was reconstructed in the modern era after Independence in the Chalukya (Kailash Mahameru Prasad) style. Exact dates of earlier structures are debated and are not stated here.",
    architecture:
      "The current temple follows the Chalukya style of Gujarat with a tall shikhara, an ornate mandapa and a sea-facing setting. A well-known pillar on the seaward side is traditionally described as pointing towards the southern ocean.",
    mythology:
      "Shaiva tradition links Somnath to Chandra (the Moon god), who is said to have worshipped Shiva here to be relieved of a curse, giving the shrine the name 'Lord of the Moon'. The nearby Prabhas region is also associated with the end of Krishna's earthly life in Puranic narratives.",
    festivals: [
      ["Maha Shivaratri", "Kartik Purnima fair", "Shravan month (Sawan)"],
      ["महाशिवरात्रि", "कार्तिक पूर्णिमा मेला", "श्रावण (सावन) मास"],
      ["મહાશિવરાત્રિ", "કારતક પૂર્ણિમા મેળો", "શ્રાવણ માસ"],
    ],
    travel: {
      railway: "Veraval Junction (a short road transfer from the temple)",
      airport: "Diu Airport or Rajkot Airport (road transfer required)",
      road: "Well connected by road to Veraval, Junagadh and Dwarka.",
    },
    nearby: [
      { name: "Triveni Sangam (Prabhas)", desc: "Riverside confluence area associated with Puranic Prabhas Kshetra." },
      { name: "Bhalka Tirth", desc: "Site traditionally associated with the end of Krishna's earthly life." },
    ],
    related: ["nageshwar", "dwarka", "chandrabhaga"],
    featured: true,
    historicalPeriod: ["Ancient origins; rebuilt in several eras", "प्राचीन उत्पत्ति; कई युगों में पुनर्निर्मित", "પ્રાચીન મૂળ; અનેક યુગોમાં પુનર્નિર્મિત"],
  }),

  jl({
    slug: "mallikarjuna",
    name: ["Mallikarjuna Swamy Temple, Srisailam", "मल्लिकार्जुन स्वामी मंदिर, श्रीशैलम", "મલ્લિકાર્જુન સ્વામી મંદિર, શ્રીશૈલમ"],
    alt: [["Srisailam Jyotirlinga", "Sri Parvatam"], ["श्रीशैलम ज्योतिर्लिंग"], ["શ્રીશૈલમ જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Mallikarjuna) and Goddess Bhramaramba", "भगवान शिव (मल्लिकार्जुन) और देवी भ्रमरांबा", "ભગવાન શિવ (મલ્લિકાર્જુન) અને દેવી ભ્રમરાંબા"],
    state: "andhraPradesh",
    city: ["Srisailam", "श्रीशैलम", "શ્રીશૈલમ"],
    address: [
      "Srisailam, Nandyal district, Andhra Pradesh (Nallamala Hills, on the Krishna River)",
      "श्रीशैलम, नांद्याल जिला, आंध्र प्रदेश (नल्लमला पहाड़ियाँ, कृष्णा नदी के किनारे)",
      "શ્રીશૈલમ, નંદ્યાલ જિલ્લો, આંધ્ર પ્રદેશ (નલ્લમલા ટેકરીઓ, કૃષ્ણા નદી કિનારે)",
    ],
    coords: [16.0742, 78.8688],
    short: [
      "Srisailam in the Nallamala Hills is both a Jyotirlinga and a Shakti Peetha, a rare combined shrine.",
      "नल्लमला पहाड़ियों में स्थित श्रीशैलम ज्योतिर्लिंग और शक्तिपीठ दोनों है, जो एक दुर्लभ संयुक्त तीर्थ है।",
      "નલ્લમલા ટેકરીઓમાં આવેલું શ્રીશૈલમ જ્યોતિર્લિંગ અને શક્તિપીઠ બંને છે, જે એક દુર્લભ સંયુક્ત તીર્થ છે.",
    ],
    overview: [
      "Mallikarjuna Swamy Temple crowns the Srisailam hill above the Krishna River. The complex houses the Jyotirlinga of Mallikarjuna alongside the shrine of Bhramaramba Devi, venerated within the Shakti Peetha tradition.",
      "मल्लिकार्जुन स्वामी मंदिर कृष्णा नदी के ऊपर श्रीशैलम पहाड़ी पर स्थित है। परिसर में मल्लिकार्जुन ज्योतिर्लिंग के साथ भ्रमरांबा देवी का मंदिर है, जो शक्तिपीठ परंपरा में पूजित है।",
      "મલ્લિકાર્જુન સ્વામી મંદિર કૃષ્ણા નદીની ઉપર શ્રીશૈલમ ટેકરી પર આવેલું છે. સંકુલમાં મલ્લિકાર્જુન જ્યોતિર્લિંગ સાથે ભ્રમરાંબા દેવીનું મંદિર છે, જે શક્તિપીઠ પરંપરામાં પૂજાય છે.",
    ],
    history:
      "The Srisailam kshetra is mentioned in classical Sanskrit and regional literature, and inscriptions suggest patronage by several South Indian dynasties over many centuries. Specific founding dates are not reliably documented; consult the temple trust or state archaeology records.",
    architecture:
      "The complex has high fortified outer walls with carved sculpted panels, mandapas and a Dravidian-influenced layout. Several gopuras and subsidiary shrines are spread across the hilltop precinct.",
    mythology:
      "Tradition recounts that Shiva and Parvati came to the hill in the forms of Mallikarjuna and Bhramaramba after their son Kartikeya withdrew to Krauncha mountain. The name Mallikarjuna is explained as 'Mallika' (jasmine) offered to Arjuna (a name of Shiva) in devotional retellings.",
    festivals: [
      ["Maha Shivaratri Brahmotsavam", "Ugadi celebrations", "Dasara / Navratri"],
      ["महाशिवरात्रि ब्रह्मोत्सव", "उगादी उत्सव", "दशहरा / नवरात्रि"],
      ["મહાશિવરાત્રિ બ્રહ્મોત્સવ", "ઉગાદી ઉજવણી", "દશેરા / નવરાત્રિ"],
    ],
    travel: {
      railway: "Markapur Road (nearest major railhead; onward road travel)",
      airport: "Hyderabad (Rajiv Gandhi International Airport), several hours by road",
      road: "Reached via ghat road through Nallamala forest; forest-area travel rules may apply.",
    },
    nearby: [
      { name: "Srisailam Dam", desc: "Large dam on the Krishna River with scenic views." },
      { name: "Bhramaramba Devi Temple", desc: "Shakti Peetha shrine within the temple complex.", slug: "bhramaramba" },
    ],
    related: ["bhramaramba", "shri-shail"],
    featured: true,
    traditionNotes: [
      "Srisailam is unique in being listed both among the twelve Jyotirlingas and in Shakti Peetha lists (Bhramaramba). Do not confuse it with the 'Shri Shail' peetha entry in some 51-peetha lists, which is placed in Sylhet, Bangladesh.",
      "श्रीशैलम बारह ज्योतिर्लिंगों और शक्तिपीठ सूचियों (भ्रमरांबा) दोनों में गिना जाने वाला अनूठा स्थान है। इसे कुछ 51 शक्तिपीठ सूचियों में वर्णित 'श्री शैल' पीठ से न मिलाएँ, जिसे सिलहट, बांग्लादेश में माना जाता है।",
      "શ્રીશૈલમ બાર જ્યોતિર્લિંગ અને શક્તિપીઠની યાદીઓ (ભ્રમરાંબા) બંનેમાં ગણાતું અનોખું સ્થાન છે. તેને કેટલીક 51 શક્તિપીઠ યાદીઓમાં વર્ણવેલા 'શ્રી શૈલ' પીઠ સાથે ગૂંચવશો નહીં, જેને સિલહટ, બાંગ્લાદેશમાં માનવામાં આવે છે.",
    ],
  }),

  jl({
    slug: "mahakaleshwar",
    name: ["Mahakaleshwar Jyotirlinga, Ujjain", "महाकालेश्वर ज्योतिर्लिंग, उज्जैन", "મહાકાલેશ્વર જ્યોતિર્લિંગ, ઉજ્જૈન"],
    alt: [["Mahakal Temple", "Mahakaleshwar Mandir"], ["महाकाल मंदिर"], ["મહાકાલ મંદિર"]],
    deity: ["Lord Shiva (Mahakaleshwar)", "भगवान शिव (महाकालेश्वर)", "ભગવાન શિવ (મહાકાલેશ્વર)"],
    state: "madhyaPradesh",
    city: ["Ujjain", "उज्जैन", "ઉજ્જૈન"],
    address: [
      "Near Rudra Sagar Lake, Ujjain, Madhya Pradesh (on the Shipra River city)",
      "रुद्र सागर झील के पास, उज्जैन, मध्य प्रदेश (शिप्रा नदी का नगर)",
      "રુદ્ર સાગર તળાવ પાસે, ઉજ્જૈન, મધ્ય પ્રદેશ (શિપ્રા નદીનું નગર)",
    ],
    coords: [23.1828, 75.7683],
    short: [
      "Mahakaleshwar in ancient Ujjain is the only Jyotirlinga traditionally described as south-facing (Dakshinamukhi).",
      "प्राचीन उज्जैन का महाकालेश्वर एकमात्र ऐसा ज्योतिर्लिंग है जिसे परंपरा में दक्षिणमुखी बताया गया है।",
      "પ્રાચીન ઉજ્જૈનનું મહાકાલેશ્વર એકમાત્ર એવું જ્યોતિર્લિંગ છે જેને પરંપરામાં દક્ષિણમુખી વર્ણવવામાં આવ્યું છે.",
    ],
    overview: [
      "Mahakaleshwar is the presiding Shiva of Ujjain, one of the seven Moksha-puri cities and a Kumbh (Simhastha) host. The temple is known for its early-morning Bhasma Aarti, for which visitors should check current entry arrangements.",
      "महाकालेश्वर उज्जैन के अधिष्ठाता शिव हैं; उज्जैन सात मोक्षदायिनी पुरियों में से एक और सिंहस्थ कुंभ की मेज़बान नगरी है। मंदिर अपनी प्रातःकालीन भस्म आरती के लिए प्रसिद्ध है, जिसके लिए वर्तमान प्रवेश व्यवस्था की जानकारी लें।",
      "મહાકાલેશ્વર ઉજ્જૈનના અધિષ્ઠાતા શિવ છે; ઉજ્જૈન સાત મોક્ષદાયિની પુરીઓમાંનું એક અને સિંહસ્થ કુંભનું યજમાન નગર છે. મંદિર તેની વહેલી સવારની ભસ્મ આરતી માટે જાણીતું છે, જેના માટે વર્તમાન પ્રવેશ વ્યવસ્થાની માહિતી મેળવો.",
    ],
    history:
      "Ujjain (Avantika) has been a major religious and cultural centre since antiquity and Mahakala is mentioned in classical Sanskrit literature. The present temple complex reflects reconstruction in later centuries, with continued expansion and improvement works in recent times. Exact dates are not stated here.",
    architecture:
      "The temple blends Bhumija, Chalukya and Maratha architectural influences, with a multi-tiered shikhara and the sanctum placed below ground level. Ongoing corridor and facility developments have changed the surroundings in recent years.",
    mythology:
      "Traditional accounts say Shiva appeared as Mahakala to protect the devotee-king Chandrasena and the people of Avantika from a demon. Ujjain is also linked with Kal (time) in Hindu thought, and Mahakala is regarded as the lord of time.",
    festivals: [
      ["Maha Shivaratri", "Mahakal Sawari (Shravan–Bhadrapada processions)", "Simhastha Kumbh"],
      ["महाशिवरात्रि", "महाकाल की सवारी (श्रावण–भाद्रपद)", "सिंहस्थ कुंभ"],
      ["મહાશિવરાત્રિ", "મહાકાલની સવારી (શ્રાવણ–ભાદ્રપદ)", "સિંહસ્થ કુંભ"],
    ],
    travel: {
      railway: "Ujjain Junction",
      airport: "Indore (Devi Ahilya Bai Holkar Airport), roughly a couple of hours by road",
      road: "Well connected to Indore, Bhopal and other cities in central India.",
    },
    nearby: [
      { name: "Harsiddhi Temple", desc: "Shakti Peetha shrine in Ujjain.", slug: "harsiddhi" },
      { name: "Ram Ghat on the Shipra", desc: "Principal bathing ghat during Simhastha." },
    ],
    related: ["omkareshwar", "harsiddhi"],
    featured: true,
  }),

  jl({
    slug: "omkareshwar",
    name: ["Omkareshwar Temple", "ओंकारेश्वर मंदिर", "ઓમકારેશ્વર મંદિર"],
    alt: [["Omkareshwar-Mamleshwar Jyotirlinga"], ["ओंकारेश्वर-ममलेश्वर ज्योतिर्लिंग"], ["ઓમકારેશ્વર-મમલેશ્વર જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Omkareshwar)", "भगवान शिव (ओंकारेश्वर)", "ભગવાન શિવ (ઓમકારેશ્વર)"],
    state: "madhyaPradesh",
    city: ["Omkareshwar (Khandwa)", "ओंकारेश्वर (खंडवा)", "ઓમકારેશ્વર (ખંડવા)"],
    address: [
      "Mandhata island on the Narmada River, Khandwa district, Madhya Pradesh",
      "नर्मदा नदी पर मांधाता द्वीप, खंडवा जिला, मध्य प्रदेश",
      "નર્મદા નદી પર માંધાતા ટાપુ, ખંડવા જિલ્લો, મધ્ય પ્રદેશ",
    ],
    coords: [22.2447, 76.1503],
    short: [
      "Omkareshwar rests on an island in the Narmada whose shape is traditionally likened to the sacred syllable Om.",
      "ओंकारेश्वर नर्मदा के एक द्वीप पर स्थित है, जिसका आकार परंपरा में पवित्र ॐ से मिलता-जुलता बताया जाता है।",
      "ઓમકારેશ્વર નર્મદાના એક ટાપુ પર આવેલું છે, જેનો આકાર પરંપરામાં પવિત્ર ॐ જેવો ગણાવાય છે.",
    ],
    overview: [
      "Omkareshwar is on Mandhata (Shivapuri) island, reached by bridges over the Narmada. Pilgrims often combine darshan with the Narmada parikrama tradition and a visit to the nearby Mamleshwar shrine on the southern bank.",
      "ओंकारेश्वर मांधाता (शिवपुरी) द्वीप पर है, जहाँ नर्मदा पर बने पुलों से पहुँचा जाता है। श्रद्धालु अक्सर दर्शन के साथ नर्मदा परिक्रमा परंपरा और दक्षिणी तट पर ममलेश्वर मंदिर के दर्शन करते हैं।",
      "ઓમકારેશ્વર માંધાતા (શિવપુરી) ટાપુ પર છે, જ્યાં નર્મદા પરના પુલો દ્વારા પહોંચાય છે. શ્રદ્ધાળુઓ ઘણીવાર દર્શન સાથે નર્મદા પરિક્રમા પરંપરા અને દક્ષિણ કિનારે મમલેશ્વર મંદિરની મુલાકાત લે છે.",
    ],
    history:
      "The island is associated in tradition with the legendary king Mandhata. The existing temple reflects centuries of reconstruction and patronage in the medieval and later periods. Exact construction dates are not reliably documented and are not stated here.",
    architecture:
      "A stone temple in Nagara-influenced style stands on the island with a tall shikhara and carved pillars. The Narmada ghats and the suspension and road bridges form a distinctive riverine setting.",
    mythology:
      "A popular account says Shiva appeared here as Omkareshwar after the Vindhya mountain worshipped him. Some traditions describe the Jyotirlinga as present in two forms, Omkareshwar on the island and Mamleshwar (Amareshwar) on the southern bank.",
    travel: {
      railway: "Omkareshwar Road (Mortakka) station; Khandwa and Indore are larger railheads",
      airport: "Indore (Devi Ahilya Bai Holkar Airport)",
      road: "Well linked by road to Indore, Khandwa and Ujjain.",
    },
    nearby: [
      { name: "Mamleshwar Temple", desc: "Shiva shrine on the southern bank, associated with the same Jyotirlinga tradition." },
      { name: "Narmada Parikrama paths", desc: "Pilgrimage route circumambulating the Narmada." },
    ],
    related: ["mahakaleshwar"],
    featured: true,
  }),

  jl({
    slug: "kedarnath",
    name: ["Kedarnath Temple", "केदारनाथ मंदिर", "કેદારનાથ મંદિર"],
    alt: [["Kedarnath Jyotirlinga", "Kedarnath Dham"], ["केदारनाथ धाम"], ["કેદારનાથ ધામ"]],
    deity: ["Lord Shiva (Kedarnath)", "भगवान शिव (केदारनाथ)", "ભગવાન શિવ (કેદારનાથ)"],
    state: "uttarakhand",
    city: ["Kedarnath (Rudraprayag)", "केदारनाथ (रुद्रप्रयाग)", "કેદારનાથ (રુદ્રપ્રયાગ)"],
    address: [
      "Kedarnath, Rudraprayag district, Uttarakhand (Garhwal Himalaya, near the Mandakini River)",
      "केदारनाथ, रुद्रप्रयाग जिला, उत्तराखंड (गढ़वाल हिमालय, मंदाकिनी नदी के निकट)",
      "કેદારનાથ, રુદ્રપ્રયાગ જિલ્લો, ઉત્તરાખંડ (ગઢવાલ હિમાલય, મંદાકિની નદી પાસે)",
    ],
    coords: [30.7352, 79.0669],
    short: [
      "Kedarnath, high in the Garhwal Himalaya, is the northernmost Jyotirlinga and a key stop of the Chota Char Dham.",
      "गढ़वाल हिमालय में ऊँचाई पर स्थित केदारनाथ सबसे उत्तरी ज्योतिर्लिंग है और छोटा चार धाम का प्रमुख पड़ाव है।",
      "ગઢવાલ હિમાલયમાં ઊંચાઈએ આવેલું કેદારનાથ સૌથી ઉત્તરનું જ્યોતિર્લિંગ છે અને છોટા ચાર ધામનું મુખ્ય પડાવ છે.",
    ],
    overview: [
      "Kedarnath Temple stands amid snow peaks near the Mandakini River and is open only in the warmer months, usually from spring to around the festival of Diwali, as decided each year. The shrine is reached by a trek from the road head, with limited helicopter services also operating.",
      "केदारनाथ मंदिर मंदाकिनी नदी के निकट हिमशिखरों के बीच स्थित है और प्रायः केवल गर्म महीनों में, वसंत से दीपावली के आसपास तक खुलता है; तिथियाँ प्रतिवर्ष तय होती हैं। मंदिर तक सड़क-शीर्ष से पैदल यात्रा होती है और सीमित हेलीकॉप्टर सेवा भी उपलब्ध रहती है।",
      "કેદારનાથ મંદિર મંદાકિની નદી પાસે હિમશિખરો વચ્ચે આવેલું છે અને સામાન્ય રીતે માત્ર ગરમ મહિનાઓમાં, વસંતથી દિવાળીની આસપાસ સુધી ખુલે છે; તારીખો દર વર્ષે નક્કી થાય છે. મંદિર સુધી રોડ-હેડથી પગપાળા યાત્રા થાય છે અને મર્યાદિત હેલિકોપ્ટર સેવા પણ ચાલે છે.",
    ],
    history:
      "Traditional accounts link the temple to the Pandavas, and later tradition associates its restoration or renewal with Adi Shankaracharya. The stone structure has survived major Himalayan weather events. Exact construction dates are not stated; consult the Badrinath-Kedarnath Temple Committee and archaeological references.",
    architecture:
      "A massive stone temple with a conical roof, built of large interlocking grey stone slabs, faces the Himalayan peaks. A Nandi statue stands in front, and the sanctum houses a pyramid-shaped rock worshipped as Shiva.",
    mythology:
      "The Mahabharata-linked tradition says the Pandavas sought Shiva to atone for the war; Shiva took the form of a bull and sank into the ground, with his hump remaining at Kedarnath. The other body parts are traditionally associated with the Panch Kedar shrines.",
    festivals: [
      ["Opening and closing ceremonies of the Dham", "Maha Shivaratri (at Ukhimath winter seat)", "Shravan month"],
      ["धाम के कपाट खुलने और बंद होने के उत्सव", "महाशिवरात्रि (शीतकालीन गद्दी ऊखीमठ में)", "श्रावण मास"],
      ["ધામના કપાટ ખુલવા અને બંધ થવાના ઉત્સવ", "મહાશિવરાત્રિ (શિયાળુ ગાદી ઉખીમઠમાં)", "શ્રાવણ માસ"],
    ],
    travel: {
      railway: "Rishikesh or Haridwar (then long road journey to Gaurikund)",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Motor road to Gaurikund, then trek or authorised services; conditions depend on weather and administration orders.",
      best: [
        "Generally from late spring to early autumn as per the yearly opening schedule; monsoon travel can be hazardous due to landslides.",
        "आम तौर पर वार्षिक कपाट कार्यक्रम के अनुसार देर वसंत से प्रारंभिक शरद तक; मानसून में भूस्खलन के कारण यात्रा जोखिमभरी हो सकती है।",
        "સામાન્ય રીતે વાર્ષિક કપાટ કાર્યક્રમ મુજબ મોડા વસંતથી શરૂઆતના પાનખર સુધી; ચોમાસામાં ભૂસ્ખલનને કારણે મુસાફરી જોખમી હોઈ શકે.",
      ],
    },
    nearby: [
      { name: "Gaurikund", desc: "Traditional starting point of the trek to Kedarnath." },
      { name: "Vasuki Tal", desc: "High-altitude lake reached by a challenging trek." },
    ],
    related: ["chota-kedarnath", "chota-badrinath", "badrinath"],
    featured: true,
    traditionNotes: [
      "Kedarnath is both a Jyotirlinga and a station of the Chota Char Dham. The portal keeps separate pages for each circuit (see 'chota-kedarnath').",
      "केदारनाथ ज्योतिर्लिंग भी है और छोटा चार धाम का एक पड़ाव भी। पोर्टल पर प्रत्येक यात्रा-परिपथ के लिए अलग पृष्ठ रखे गए हैं ('chota-kedarnath' देखें)।",
      "કેદારનાથ જ્યોતિર્લિંગ પણ છે અને છોટા ચાર ધામનું એક સ્થાન પણ. પોર્ટલ પર દરેક યાત્રા-પથ માટે અલગ પૃષ્ઠ રાખ્યા છે ('chota-kedarnath' જુઓ).",
    ],
  }),

  jl({
    slug: "bhimashankar",
    name: ["Bhimashankar Temple", "भीमाशंकर मंदिर", "ભીમાશંકર મંદિર"],
    alt: [["Bhimashankar Jyotirlinga"], ["भीमाशंकर ज्योतिर्लिंग"], ["ભીમાશંકર જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Bhimashankar)", "भगवान शिव (भीमाशंकर)", "ભગવાન શિવ (ભીમાશંકર)"],
    state: "maharashtra",
    city: ["Bhimashankar (Pune district)", "भीमाशंकर (पुणे जिला)", "ભીમાશંકર (પુણે જિલ્લો)"],
    address: [
      "Bhorgiri village, Khed taluka, Pune district, Maharashtra (Sahyadri hills)",
      "भोरगिरी गाँव, खेड़ तालुका, पुणे जिला, महाराष्ट्र (सह्याद्रि पहाड़ियाँ)",
      "ભોરગિરી ગામ, ખેડ તાલુકો, પુણે જિલ્લો, મહારાષ્ટ્ર (સહ્યાદ્રિ ટેકરીઓ)",
    ],
    coords: [19.072, 73.5353],
    short: [
      "Bhimashankar sits in the forested Sahyadri range, near the origin of the Bhima River.",
      "भीमाशंकर वनाच्छादित सह्याद्रि पर्वतमाला में, भीमा नदी के उद्गम के निकट स्थित है।",
      "ભીમાશંકર વનાચ્છાદિત સહ્યાદ્રિ પર્વતમાળામાં, ભીમા નદીના ઉદ્ગમ પાસે આવેલું છે.",
    ],
    overview: [
      "Bhimashankar is a hill shrine within a wildlife sanctuary known for biodiversity, including the Indian giant squirrel. Visitors typically reach the temple by road and then a flight of steps; monsoon months bring lush scenery along with crowds.",
      "भीमाशंकर एक वन्यजीव अभयारण्य के भीतर स्थित पहाड़ी तीर्थ है, जो जैव विविधता और भारतीय विशालकाय गिलहरी के लिए जाना जाता है। श्रद्धालु सामान्यतः सड़क से और फिर सीढ़ियों से मंदिर पहुँचते हैं; मानसून में हरियाली के साथ भीड़ भी रहती है।",
      "ભીમાશંકર વન્યજીવ અભયારણ્યની અંદર આવેલું ટેકરી પરનું તીર્થ છે, જે જૈવવિવિધતા અને ભારતીય વિશાળ ખિસકોલી માટે જાણીતું છે. શ્રદ્ધાળુઓ સામાન્ય રીતે રોડ અને પછી પગથિયાં દ્વારા મંદિર પહોંચે છે; ચોમાસામાં હરિયાળી સાથે ભીડ પણ રહે છે.",
    ],
    history:
      "The temple is associated with medieval Maratha-era patronage and reconstruction, while the sacred site itself is traditionally much older. Specific dates of construction and rebuilding are not reliably documented here.",
    architecture:
      "The temple blends Nagara-style elements with a Hemadpanthi-influenced structure, featuring a modest shikhara and carved stonework. A large temple bell is a noted feature of the precinct.",
    mythology:
      "According to the Shiva Purana narrative, Shiva manifested to destroy the demon Bhima (Tripurasura's lineage in some retellings) who harassed devotees; the sweat of Shiva's battle is said to have formed the Bhima River.",
    traditionNotes: JL_TRADITION,
    travel: {
      railway: "Pune Junction and Karjat are the main railheads, with onward road travel",
      airport: "Pune Airport",
      road: "Reached by road from Pune and Mumbai region; forest-area visiting rules apply.",
    },
    nearby: [
      { name: "Bhimashankar Wildlife Sanctuary", desc: "Protected Sahyadri forest known for the Indian giant squirrel." },
    ],
    related: ["trimbakeshwar", "grishneshwar"],
    featured: true,
    contested: true,
  }),

  jl({
    slug: "kashi-vishwanath",
    name: ["Kashi Vishwanath Temple", "काशी विश्वनाथ मंदिर", "કાશી વિશ્વનાથ મંદિર"],
    alt: [["Vishweshwar Jyotirlinga", "Golden Temple of Varanasi"], ["विश्वेश्वर ज्योतिर्लिंग"], ["વિશ્વેશ્વર જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Vishwanath / Vishweshwar)", "भगवान शिव (विश्वनाथ / विश्वेश्वर)", "ભગવાન શિવ (વિશ્વનાથ / વિશ્વેશ્વર)"],
    state: "uttarPradesh",
    city: ["Varanasi", "वाराणसी", "વારાણસી"],
    address: [
      "Lahori Tola, near Dashashwamedh Ghat, Varanasi, Uttar Pradesh",
      "लाहौरी टोला, दशाश्वमेध घाट के निकट, वाराणसी, उत्तर प्रदेश",
      "લાહોરી ટોલા, દશાશ્વમેધ ઘાટ પાસે, વારાણસી, ઉત્તર પ્રદેશ",
    ],
    coords: [25.3109, 83.0107],
    short: [
      "Kashi Vishwanath on the Ganga in Varanasi is among the most revered Shiva shrines in the Hindu world.",
      "वाराणसी में गंगा तट पर स्थित काशी विश्वनाथ हिंदू जगत के सर्वाधिक पूजनीय शिव मंदिरों में से एक है।",
      "વારાણસીમાં ગંગા કિનારે આવેલું કાશી વિશ્વનાથ હિંદુ જગતના સૌથી પૂજનીય શિવ મંદિરોમાંનું એક છે.",
    ],
    overview: [
      "Kashi Vishwanath is the heart of Kashi (Varanasi), the city traditionally seen as Shiva's own abode and a gateway to liberation. A modern corridor links the temple area directly to the Ganga ghats, and security-regulated entry is usual.",
      "काशी विश्वनाथ काशी (वाराणसी) का हृदय है, जिसे परंपरा में शिव का निवास और मुक्ति का द्वार माना जाता है। आधुनिक गलियारा मंदिर क्षेत्र को सीधे गंगा घाटों से जोड़ता है और सामान्यतः सुरक्षा-नियंत्रित प्रवेश होता है।",
      "કાશી વિશ્વનાથ કાશી (વારાણસી)નું હૃદય છે, જેને પરંપરામાં શિવનું નિવાસસ્થાન અને મુક્તિનું દ્વાર ગણવામાં આવે છે. આધુનિક કોરિડોર મંદિર વિસ્તારને સીધો ગંગા ઘાટ સાથે જોડે છે અને સામાન્ય રીતે સુરક્ષા-નિયંત્રિત પ્રવેશ હોય છે.",
    ],
    history:
      "Kashi's Shaiva importance is referenced in Puranic literature and the shrine has been destroyed and rebuilt several times across history. The present temple structure dates to the 18th-century Maratha-era patronage associated with Ahilyabai Holkar, with later gilding of the domes. Verify details with official sources.",
    architecture:
      "The compact temple features gold-plated spires, a sanctum with a silver-clad Jyotirlinga on a silver base, and an adjoining complex shaped by the modern Kashi Vishwanath Dham corridor with open courtyards and ghat access.",
    mythology:
      "Puranic tradition says Kashi was never abandoned by Shiva even at the dissolution of the universe. Dying in Kashi is traditionally believed to bring moksha as Shiva whispers the Taraka mantra to the departing soul.",
    festivals: [
      ["Maha Shivaratri", "Dev Deepawali", "Shravan month (Sawan)", "Rangbhari Ekadashi"],
      ["महाशिवरात्रि", "देव दीपावली", "श्रावण (सावन) मास", "रंगभरी एकादशी"],
      ["મહાશિવરાત્રિ", "દેવ દિવાળી", "શ્રાવણ માસ", "રંગભરી એકાદશી"],
    ],
    travel: {
      railway: "Varanasi Junction and Banaras (Manduadih) stations",
      airport: "Lal Bahadur Shastri International Airport, Varanasi",
      road: "Old city lanes are narrow; pedestrian or e-rickshaw access near the temple.",
    },
    nearby: [
      { name: "Dashashwamedh Ghat", desc: "Main ghat known for the evening Ganga Aarti." },
      { name: "Annapurna Devi Temple", desc: "Shrine of the goddess of nourishment in Kashi.", slug: "annapurna" },
      { name: "Sankat Mochan Hanuman Temple", desc: "Well-known Hanuman shrine in Varanasi." },
    ],
    related: ["vishalakshi", "annapurna"],
  }),

  jl({
    slug: "trimbakeshwar",
    name: ["Trimbakeshwar Temple", "त्र्यंबकेश्वर मंदिर", "ત્ર્યંબકેશ્વર મંદિર"],
    alt: [["Trimbakeshwar Jyotirlinga", "Trimbak Temple"], ["त्र्यंबकेश्वर ज्योतिर्लिंग"], ["ત્ર્યંબકેશ્વર જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Trimbakeshwar)", "भगवान शिव (त्र्यंबकेश्वर)", "ભગવાન શિવ (ત્ર્યંબકેશ્વર)"],
    state: "maharashtra",
    city: ["Trimbak (Nashik)", "त्र्यंबक (नाशिक)", "ત્ર્યંબક (નાશિક)"],
    address: [
      "Trimbak, Nashik district, Maharashtra (at the foot of the Brahmagiri hills)",
      "त्र्यंबक, नाशिक जिला, महाराष्ट्र (ब्रह्मगिरि पहाड़ियों की तलहटी में)",
      "ત્ર્યંબક, નાશિક જિલ્લો, મહારાષ્ટ્ર (બ્રહ્મગિરિ ટેકરીઓની તળેટીમાં)",
    ],
    coords: [19.9322, 73.5308],
    short: [
      "Trimbakeshwar near Nashik is a Jyotirlinga at the source of the Godavari and a Nashik Kumbh site.",
      "नाशिक के निकट त्र्यंबकेश्वर गोदावरी के उद्गम पर स्थित ज्योतिर्लिंग है और नाशिक कुंभ का स्थल है।",
      "નાશિક પાસે ત્ર્યંબકેશ્વર ગોદાવરીના ઉદ્ગમ સ્થાને આવેલું જ્યોતિર્લિંગ છે અને નાશિક કુંભનું સ્થળ છે.",
    ],
    overview: [
      "The temple lies at the base of the Brahmagiri hill, regarded as the origin of the Godavari. Its Linga is distinctive for three small faces or forms, traditionally representing Brahma, Vishnu and Shiva. Trimbak is also associated with Narayan Nagbali and other pitru-related rites performed under priestly guidance.",
      "यह मंदिर ब्रह्मगिरि पहाड़ी की तलहटी में है, जिसे गोदावरी का उद्गम माना जाता है। इसका लिंग तीन छोटे मुखों या रूपों के लिए विशिष्ट है, जो परंपरा में ब्रह्मा, विष्णु और शिव का प्रतिनिधित्व करते हैं। त्र्यंबक नारायण नागबली और अन्य पितृ-संबंधी अनुष्ठानों से भी जुड़ा है, जो पुरोहित मार्गदर्शन में किए जाते हैं।",
      "આ મંદિર બ્રહ્મગિરિ ટેકરીની તળેટીમાં છે, જેને ગોદાવરીનું ઉદ્ગમ ગણવામાં આવે છે. તેનું લિંગ ત્રણ નાનાં મુખો અથવા સ્વરૂપો માટે વિશિષ્ટ છે, જે પરંપરામાં બ્રહ્મા, વિષ્ણુ અને શિવનું પ્રતિનિધિત્વ કરે છે. ત્ર્યંબક નારાયણ નાગબલિ અને અન્ય પિતૃ-સંબંધી વિધિઓ સાથે પણ જોડાયેલું છે, જે પુરોહિતના માર્ગદર્શનમાં થાય છે.",
    ],
    history:
      "The present stone temple is generally attributed to Maratha-era construction in the 18th century, replacing earlier structures. Details of earlier shrines are not reliably documented and are not stated here.",
    architecture:
      "A black stone temple in the Hemadpanti/Nagara tradition with an intricately carved shikhara and a sanctum where the Linga sits in a hollow with a perpetual trickle of water.",
    mythology:
      "Tradition links the site to sage Gautama, whose penance brought the Godavari (Gautami Ganga) down from Brahmagiri; Shiva is said to have remained here as Trimbakeshwar at the request of Gautama and the river.",
    festivals: [
      ["Maha Shivaratri", "Kartik Purnima", "Nashik–Trimbakeshwar Simhastha Kumbh Mela"],
      ["महाशिवरात्रि", "कार्तिक पूर्णिमा", "नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला"],
      ["મહાશિવરાત્રિ", "કારતક પૂર્ણિમા", "નાશિક–ત્ર્યંબકેશ્વર સિંહસ્થ કુંભ મેળો"],
    ],
    travel: {
      railway: "Nashik Road station, then road to Trimbak",
      airport: "Nashik (Ozar) Airport or Mumbai/Pune with onward road travel",
      road: "Regular road connectivity from Nashik city.",
    },
    nearby: [
      { name: "Kushavarta Kund", desc: "Sacred tank associated with the Godavari." },
      { name: "Brahmagiri Hill", desc: "Hill associated with the Godavari's origin." },
    ],
    related: ["bhimashankar", "grishneshwar"],
  }),

  jl({
    slug: "vaidyanath",
    name: ["Baidyanath Dham (Vaidyanath)", "वैद्यनाथ धाम (बैद्यनाथ)", "વૈદ્યનાથ ધામ (બૈદ્યનાથ)"],
    alt: [["Baba Baidyanath Dham", "Deoghar Jyotirlinga"], ["बाबा बैद्यनाथ धाम"], ["બાબા બૈદ્યનાથ ધામ"]],
    deity: ["Lord Shiva (Vaidyanath, 'Lord of Physicians')", "भगवान शिव (वैद्यनाथ)", "ભગવાન શિવ (વૈદ્યનાથ)"],
    state: "jharkhand",
    city: ["Deoghar", "देवघर", "દેવઘર"],
    address: [
      "Deoghar, Jharkhand",
      "देवघर, झारखंड",
      "દેવઘર, ઝારખંડ",
    ],
    coords: [24.4925, 86.7001],
    short: [
      "Baidyanath Dham at Deoghar is among the most widely recognised locations for the Vaidyanath Jyotirlinga.",
      "देवघर का बैद्यनाथ धाम वैद्यनाथ ज्योतिर्लिंग के सर्वाधिक मान्य स्थानों में से एक है।",
      "દેવઘરનું બૈદ્યનાથ ધામ વૈદ્યનાથ જ્યોતિર્લિંગના સૌથી વધુ માન્ય સ્થાનોમાંનું એક છે.",
    ],
    overview: [
      "Baidyanath Dham draws large numbers of Kanwar pilgrims during Shravan, who carry water from the Ganga at Sultanganj to offer at the Linga. The complex also houses a Shakti Peetha tradition (Jaya Durga) and many subsidiary shrines.",
      "बैद्यनाथ धाम में श्रावण मास में बड़ी संख्या में कांवड़िये सुल्तानगंज की गंगा का जल लेकर लिंग पर चढ़ाने आते हैं। परिसर में शक्तिपीठ परंपरा (जय दुर्गा) और कई उप-मंदिर भी हैं।",
      "બૈદ્યનાથ ધામમાં શ્રાવણ મહિનામાં મોટી સંખ્યામાં કાવડિયાઓ સુલતાનગંજની ગંગાનું જળ લઈને લિંગ પર અર્પણ કરવા આવે છે. સંકુલમાં શક્તિપીઠ પરંપરા (જય દુર્ગા) અને અનેક પેટા-મંદિરો પણ છે.",
    ],
    history:
      "The Deoghar shrine has been revered for centuries with regional patronage and caretaking by the local priestly community. Precise historical dates for the temple's construction are not reliably documented and are not stated here.",
    architecture:
      "A complex of numerous temples around a principal sanctum with a tall tapering shikhara in the regional Nagara tradition; the main and Parvati temples are famously tied together by sacred red cords during certain rituals.",
    mythology:
      "A well-known story relates that Ravana, while carrying a Shiva Linga to Lanka, was tricked into placing it on the ground at this spot, where it became fixed. The name 'Vaidyanath' recalls Shiva as the divine healer.",
    traditionNotes: JL_TRADITION,
    festivals: [
      ["Shravani Mela (Shravan month)", "Maha Shivaratri", "Basant Panchami"],
      ["श्रावणी मेला (श्रावण मास)", "महाशिवरात्रि", "बसंत पंचमी"],
      ["શ્રાવણી મેળો (શ્રાવણ માસ)", "મહાશિવરાત્રિ", "વસંત પંચમી"],
    ],
    travel: {
      railway: "Jasidih Junction (about a short drive); Deoghar station is also available",
      airport: "Deoghar Airport; Ranchi and Patna as larger options",
      road: "Accessible by road from Dumka, Bhagalpur and Ranchi.",
    },
    nearby: [
      { name: "Basukinath Temple", desc: "Another important Shiva shrine, often combined in pilgrimages to Deoghar." },
      { name: "Naulakha Mandir", desc: "Local temple in Deoghar known for its architecture." },
    ],
    related: ["nageshwar", "grishneshwar"],
    contested: true,
  }),

  jl({
    slug: "nageshwar",
    name: ["Nageshwar Jyotirlinga, Dwarka", "नागेश्वर ज्योतिर्लिंग, द्वारका", "નાગેશ્વર જ્યોતિર્લિંગ, દ્વારકા"],
    alt: [["Nageshwar Mahadev Temple"], ["नागेश्वर महादेव मंदिर"], ["નાગેશ્વર મહાદેવ મંદિર"]],
    deity: ["Lord Shiva (Nageshwar)", "भगवान शिव (नागेश्वर)", "ભગવાન શિવ (નાગેશ્વર)"],
    state: "gujarat",
    city: ["Dwarka (Devbhumi Dwarka)", "द्वारका (देवभूमि द्वारका)", "દ્વારકા (દેવભૂમિ દ્વારકા)"],
    address: [
      "On the Dwarka–Bet Dwarka route, Devbhumi Dwarka district, Gujarat",
      "द्वारका–बेट द्वारका मार्ग पर, देवभूमि द्वारका जिला, गुजरात",
      "દ્વારકા–બેટ દ્વારકા માર્ગ પર, દેવભૂમિ દ્વારકા જિલ્લો, ગુજરાત",
    ],
    coords: [22.3363, 69.0866],
    short: [
      "Nageshwar near Dwarka is one of the widely accepted sites for the Nageshwar Jyotirlinga.",
      "द्वारका के निकट नागेश्वर, नागेश्वर ज्योतिर्लिंग के व्यापक रूप से मान्य स्थलों में से एक है।",
      "દ્વારકા પાસે નાગેશ્વર, નાગેશ્વર જ્યોતિર્લિંગના વ્યાપક રીતે માન્ય સ્થળોમાંનું એક છે.",
    ],
    overview: [
      "The temple is on the road between Dwarka town and Bet Dwarka and is notable for a large modern Shiva statue near its entrance. Pilgrims often combine it with Dwarkadhish and Bet Dwarka darshan in a single day.",
      "यह मंदिर द्वारका नगर और बेट द्वारका के मार्ग पर स्थित है और प्रवेश के निकट विशाल आधुनिक शिव प्रतिमा के लिए प्रसिद्ध है। श्रद्धालु प्रायः एक ही दिन में द्वारकाधीश और बेट द्वारका के दर्शन के साथ इसे जोड़ते हैं।",
      "આ મંદિર દ્વારકા શહેર અને બેટ દ્વારકા વચ્ચેના માર્ગ પર આવેલું છે અને પ્રવેશ પાસેની વિશાળ આધુનિક શિવ પ્રતિમા માટે જાણીતું છે. શ્રદ્ધાળુઓ ઘણીવાર એક જ દિવસમાં દ્વારકાધીશ અને બેટ દ્વારકાના દર્શન સાથે તેને જોડે છે.",
    ],
    history:
      "The shrine is mentioned in traditional lists of the twelve Jyotirlingas under the name Nageshwar in the 'Daruka forest' region. Its present form reflects modern renovation; earlier historical details are not reliably documented and are not stated here.",
    architecture:
      "A modest temple with a domed sanctum is set in a landscaped complex; the large seated Shiva figure and gardens are modern additions.",
    mythology:
      "A traditional story speaks of the devotee Supriya, imprisoned by the demon Daruka, whose steadfast Shiva worship brought Shiva to protect her and the faithful, establishing the Nageshwar Jyotirlinga.",
    traditionNotes: [
      "Besides Nageshwar near Dwarka, Gujarat, other sites—notably Aundha Nagnath in Maharashtra and Jageshwar in Uttarakhand—are claimed in regional traditions as the Nageshwar Jyotirlinga. This portal lists the Dwarka site as the most widely recognised and respects other claims.",
      "द्वारका (गुजरात) के नागेश्वर के अतिरिक्त महाराष्ट्र का औंढा नागनाथ और उत्तराखंड का जागेश्वर जैसे अन्य स्थल भी क्षेत्रीय परंपराओं में नागेश्वर ज्योतिर्लिंग के रूप में माने जाते हैं। यह पोर्टल द्वारका को सर्वाधिक मान्य स्थल के रूप में दर्शाता है और अन्य मान्यताओं का सम्मान करता है।",
      "દ્વારકા (ગુજરાત) પાસેના નાગેશ્વર ઉપરાંત મહારાષ્ટ્રનું ઔંઢા નાગનાથ અને ઉત્તરાખંડનું જાગેશ્વર જેવા અન્ય સ્થળો પણ પ્રાદેશિક પરંપરાઓમાં નાગેશ્વર જ્યોતિર્લિંગ તરીકે મનાય છે. આ પોર્ટલ દ્વારકાને સૌથી વધુ માન્ય સ્થળ તરીકે દર્શાવે છે અને અન્ય માન્યતાઓનો આદર કરે છે.",
    ],
    travel: {
      railway: "Dwarka railway station (short road distance)",
      airport: "Jamnagar Airport, road transfer of a couple of hours",
      road: "Regular road connections from Dwarka and Okha.",
    },
    nearby: [
      { name: "Dwarkadhish Temple", desc: "Char Dham shrine of Krishna in Dwarka.", slug: "dwarka" },
      { name: "Bet Dwarka", desc: "Island shrine reached by ferry, associated with Krishna's residence." },
    ],
    related: ["dwarka", "somnath"],
    contested: true,
  }),

  jl({
    slug: "rameshwaram",
    name: ["Ramanathaswamy Temple, Rameswaram", "रामनाथस्वामी मंदिर, रामेश्वरम", "રામનાથસ્વામી મંદિર, રામેશ્વરમ"],
    alt: [["Rameshwaram Jyotirlinga", "Ramalingeswarar Temple"], ["रामेश्वरम ज्योतिर्लिंग"], ["રામેશ્વરમ જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Ramanathaswamy)", "भगवान शिव (रामनाथस्वामी)", "ભગવાન શિવ (રામનાથસ્વામી)"],
    state: "tamilNadu",
    city: ["Rameswaram", "रामेश्वरम", "રામેશ્વરમ"],
    address: [
      "Rameswaram island, Ramanathapuram district, Tamil Nadu",
      "रामेश्वरम द्वीप, रामनाथपुरम जिला, तमिलनाडु",
      "રામેશ્વરમ ટાપુ, રામનાથપુરમ જિલ્લો, તમિલનાડુ",
    ],
    coords: [9.2881, 79.3174],
    short: [
      "Rameswaram, the southern Jyotirlinga, is also one of the four Char Dham shrines in Adi Shankaracharya's scheme.",
      "दक्षिण का ज्योतिर्लिंग रामेश्वरम, आदि शंकराचार्य की व्यवस्था में चार धामों में से भी एक है।",
      "દક્ષિણનું જ્યોતિર્લિંગ રામેશ્વરમ, આદિ શંકરાચાર્યની વ્યવસ્થામાં ચાર ધામોમાંનું એક પણ છે.",
    ],
    overview: [
      "The Ramanathaswamy Temple is known for its long corridors of carved pillars and 22 holy tirthams (wells) within the complex, in which pilgrims traditionally bathe before darshan. The island is connected to the mainland by the Pamban bridges.",
      "रामनाथस्वामी मंदिर नक्काशीदार खंभों के लंबे गलियारों और परिसर के 22 पवित्र तीर्थम् (कुओं) के लिए प्रसिद्ध है, जिनमें श्रद्धालु परंपरागत रूप से दर्शन से पहले स्नान करते हैं। द्वीप पंबन पुलों से मुख्य भूमि से जुड़ा है।",
      "રામનાથસ્વામી મંદિર કોતરણીવાળા થાંભલાઓના લાંબા કોરિડોર અને સંકુલના 22 પવિત્ર તીર્થમ્ (કૂવા) માટે જાણીતું છે, જેમાં શ્રદ્ધાળુઓ પરંપરાગત રીતે દર્શન પહેલાં સ્નાન કરે છે. ટાપુ પંબન પુલો દ્વારા મુખ્ય ભૂમિ સાથે જોડાયેલો છે.",
    ],
    history:
      "Regional dynasties including the Pandya, Sethupathi and later rulers are associated with building and expanding the temple over many centuries. Precise dates of construction phases are not stated here; consult the temple administration and ASI/state records.",
    architecture:
      "A Dravidian temple with towering gopurams and one of the longest pillared corridors among Indian temples, with richly sculpted columns and a large outer enclosure.",
    mythology:
      "Tradition says Rama worshipped Shiva here, installing a Linga of sand made by Sita after the Lanka war, seeking absolution; Hanuman's separately brought Linga is also venerated in the complex. The name Ramanathaswamy means 'Lord of Rama'.",
    festivals: [
      ["Maha Shivaratri", "Brahmotsavam", "Thirukalyanam", "Aadi Amavasya"],
      ["महाशिवरात्रि", "ब्रह्मोत्सव", "तिरुकल्याणम", "आदि अमावस्या"],
      ["મહાશિવરાત્રિ", "બ્રહ્મોત્સવ", "તિરુકલ્યાણમ", "આદિ અમાવસ્યા"],
    ],
    travel: {
      railway: "Rameswaram railway station",
      airport: "Madurai Airport (several hours by road)",
      road: "Reached via the Pamban road bridge from Mandapam.",
    },
    nearby: [
      { name: "Dhanushkodi", desc: "Ruined coastal village at the island's southeastern tip." },
      { name: "Pamban Bridge", desc: "Iconic sea bridge linking the island to the mainland." },
    ],
    related: ["rameswaram-char-dham", "madurai-meenakshi"],
    recentlyAdded: true,
    traditionNotes: [
      "Rameswaram is both a Jyotirlinga and a Char Dham site. See the separate Char Dham page ('rameswaram-char-dham') for the Adi Shankaracharya Char Dham perspective.",
      "रामेश्वरम ज्योतिर्लिंग और चार धाम दोनों है। आदि शंकराचार्य के चार धाम दृष्टिकोण के लिए अलग चार धाम पृष्ठ ('rameswaram-char-dham') देखें।",
      "રામેશ્વરમ જ્યોતિર્લિંગ અને ચાર ધામ બંને છે. આદિ શંકરાચાર્યના ચાર ધામ દૃષ્ટિકોણ માટે અલગ ચાર ધામ પૃષ્ઠ ('rameswaram-char-dham') જુઓ.",
    ],
  }),

  jl({
    slug: "grishneshwar",
    name: ["Grishneshwar Temple, Verul", "घृष्णेश्वर मंदिर, वेरुळ", "ઘૃષ્ણેશ્વર મંદિર, વેરુળ"],
    alt: [["Ghushmeshwar Jyotirlinga", "Grushneshwar Temple"], ["घुश्मेश्वर ज्योतिर्लिंग"], ["ઘુશ્મેશ્વર જ્યોતિર્લિંગ"]],
    deity: ["Lord Shiva (Grishneshwar)", "भगवान शिव (घृष्णेश्वर)", "ભગવાન શિવ (ઘૃષ્ણેશ્વર)"],
    state: "maharashtra",
    city: ["Verul (near Ellora)", "वेरुळ (एलोरा के निकट)", "વેરુળ (ઇલોરા પાસે)"],
    address: [
      "Verul village, near Ellora Caves, Chhatrapati Sambhajinagar (Aurangabad) district, Maharashtra",
      "वेरुळ गाँव, एलोरा गुफाओं के निकट, छत्रपति संभाजीनगर (औरंगाबाद) जिला, महाराष्ट्र",
      "વેરુળ ગામ, ઇલોરા ગુફાઓ પાસે, છત્રપતિ સંભાજીનગર (ઔરંગાબાદ) જિલ્લો, મહારાષ્ટ્ર",
    ],
    coords: [20.0258, 75.1802],
    short: [
      "Grishneshwar at Verul, beside the Ellora Caves, is traditionally the last of the twelve Jyotirlingas.",
      "एलोरा गुफाओं के पास वेरुळ में स्थित घृष्णेश्वर को परंपरा में बारह ज्योतिर्लिंगों में अंतिम माना जाता है।",
      "ઇલોરા ગુફાઓ પાસે વેરુળમાં આવેલું ઘૃષ્ણેશ્વર પરંપરામાં બાર જ્યોતિર્લિંગોમાં છેલ્લું ગણાય છે.",
    ],
    overview: [
      "Grishneshwar is a compact red-stone temple close to the UNESCO-listed Ellora Caves, making it easy to combine spiritual and heritage travel. Male visitors are traditionally asked to remove upper garments in the sanctum area; verify current dress norms locally.",
      "घृष्णेश्वर यूनेस्को सूचीबद्ध एलोरा गुफाओं के निकट एक छोटा लाल पत्थर का मंदिर है, जिससे आध्यात्मिक और विरासत यात्रा को जोड़ना सरल होता है। गर्भगृह क्षेत्र में पुरुष दर्शनार्थियों से परंपरागत रूप से ऊपरी वस्त्र उतारने को कहा जाता है; स्थानीय वर्तमान नियम जाँच लें।",
      "ઘૃષ્ણેશ્વર યુનેસ્કો-સૂચિબદ્ધ ઇલોરા ગુફાઓ પાસે એક નાનું લાલ પથ્થરનું મંદિર છે, જેથી આધ્યાત્મિક અને વારસા પ્રવાસને જોડવું સરળ બને છે. ગર્ભગૃહ વિસ્તારમાં પુરુષ દર્શનાર્થીઓને પરંપરાગત રીતે ઉપરનાં વસ્ત્રો કાઢવા કહેવાય છે; સ્થાનિક વર્તમાન નિયમો ચકાસો.",
    ],
    history:
      "The present temple is commonly attributed to 18th-century rebuilding sponsored by Ahilyabai Holkar of Indore, following earlier damage and restorations. Earlier history is not reliably documented and is not stated here.",
    architecture:
      "A five-tiered shikhara, red volcanic basalt stone walls, intricate carvings of deities and a mandapa with carved pillars; the complex is relatively small compared to other major temples.",
    mythology:
      "The tradition tells of Ghushma, a devoted Shiva worshipper whose son was restored to life through her faith; Shiva is said to have remained at the site as Ghushmeshwar (Grishneshwar) at her request.",
    traditionNotes: JL_TRADITION,
    travel: {
      railway: "Chhatrapati Sambhajinagar (Aurangabad) Railway Station",
      airport: "Chhatrapati Sambhajinagar Airport",
      road: "Short drive from Ellora Caves and about 30 km from the city.",
    },
    nearby: [
      { name: "Ellora Caves", desc: "UNESCO World Heritage rock-cut Buddhist, Hindu and Jain caves, including the Kailasa temple." },
    ],
    related: ["trimbakeshwar", "bhimashankar"],
    recentlyAdded: true,
    contested: true,
  }),
];
