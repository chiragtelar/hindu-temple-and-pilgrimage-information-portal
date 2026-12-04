import type { Temple } from "@/types/temple";
import {
  SRC_OFFICIAL,
  SRC_PURANIC,
  buildTemple,
  type CompactSeed,
  type Tri,
  wikiSource,
} from "./_shared";

const CCD_SOURCES = [
  wikiSource("Chota Char Dham (overview)", "Chota_Char_Dham"),
  SRC_PURANIC,
  {
    title: "Uttarakhand tourism / Char Dham registration information",
    note: "Registration, opening dates and yatra rules are set by Uttarakhand authorities and change from year to year. Visitors should verify current guidance on official channels before travelling.",
  },
  SRC_OFFICIAL,
];

const CCD_TRADITION: Tri = [
  "The Chota Char Dham is the Himalayan circuit of Uttarakhand — Yamunotri, Gangotri, Kedarnath and Badrinath — traditionally visited in that west-to-east order. It is different from the 'Char Dham' of Adi Shankaracharya (Badrinath, Dwarka, Puri, Rameswaram). Kedarnath is also a Jyotirlinga and Badrinath is also in the traditional Char Dham; this portal keeps separate pages for each circuit.",
  "छोटा चार धाम उत्तराखंड का हिमालयी परिपथ है — यमुनोत्री, गंगोत्री, केदारनाथ और बद्रीनाथ — जिसे परंपरागत रूप से इसी पश्चिम-से-पूर्व क्रम में किया जाता है। यह आदि शंकराचार्य के 'चार धाम' (बद्रीनाथ, द्वारका, पुरी, रामेश्वरम) से भिन्न है। केदारनाथ ज्योतिर्लिंग भी है और बद्रीनाथ पारंपरिक चार धाम में भी है; इस पोर्टल पर प्रत्येक परिपथ के लिए अलग पृष्ठ हैं।",
  "છોટા ચાર ધામ ઉત્તરાખંડનું હિમાલયી પરિપથ છે — યમુનોત્રી, ગંગોત્રી, કેદારનાથ અને બદ્રીનાથ — જે પરંપરાગત રીતે આ પશ્ચિમથી પૂર્વના ક્રમમાં કરાય છે. તે આદિ શંકરાચાર્યના 'ચાર ધામ' (બદ્રીનાથ, દ્વારકા, પુરી, રામેશ્વરમ)થી અલગ છે. કેદારનાથ જ્યોતિર્લિંગ પણ છે અને બદ્રીનાથ પરંપરાગત ચાર ધામમાં પણ છે; આ પોર્ટલ પર દરેક પરિપથ માટે અલગ પૃષ્ઠ છે.",
];

function significance(): Tri {
  return [
    "As a station of the Chota Char Dham, this shrine is part of the Himalayan pilgrimage believed to cleanse sins and bring spiritual merit. The yatra is traditionally undertaken in the order Yamunotri, Gangotri, Kedarnath, Badrinath.",
    "छोटा चार धाम के एक पड़ाव के रूप में यह तीर्थ उस हिमालयी यात्रा का हिस्सा है जिसे पापों का शमन और पुण्य देने वाला माना जाता है। यात्रा परंपरागत रूप से यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ के क्रम में की जाती है।",
    "છોટા ચાર ધામના એક પડાવ તરીકે આ તીર્થ તે હિમાલયી યાત્રાનો ભાગ છે જે પાપોનું શમન અને પુણ્ય આપનારી મનાય છે. યાત્રા પરંપરાગત રીતે યમુનોત્રી, ગંગોત્રી, કેદારનાથ, બદ્રીનાથના ક્રમમાં થાય છે.",
  ];
}

type CcdSeed = Omit<
  CompactSeed,
  | "imageCategory"
  | "seoCategoryLabel"
  | "circuits"
  | "significance"
  | "sources"
  | "traditionNotes"
  | "categories"
> & { sources?: CompactSeed["sources"]; traditionNotes?: Tri };

function ccd(seed: CcdSeed): Temple {
  return buildTemple({
    ...seed,
    imageCategory: "chota-char-dham",
    seoCategoryLabel: "Chota Char Dham",
    categories: ["chota-char-dham"],
    circuits: ["chota-char-dham"],
    significance: significance(),
    traditionNotes: seed.traditionNotes ?? CCD_TRADITION,
    sources: [...CCD_SOURCES, ...(seed.sources ?? [])],
  });
}

const CCD_BEST: Tri = [
  "Generally from late spring (May–June) and early autumn (September–October) as per the yearly opening schedule; monsoon brings landslide risk and winter closes the shrines.",
  "आम तौर पर वार्षिक कपाट कार्यक्रम के अनुसार देर वसंत (मई–जून) और प्रारंभिक शरद (सितंबर–अक्टूबर); मानसून में भूस्खलन का जोखिम रहता है और शीतकाल में मंदिर बंद रहते हैं।",
  "સામાન્ય રીતે વાર્ષિક કપાટ કાર્યક્રમ મુજબ મોડા વસંત (મે–જૂન) અને શરૂઆતના પાનખર (સપ્ટેમ્બર–ઓક્ટોબર); ચોમાસામાં ભૂસ્ખલનનું જોખમ રહે છે અને શિયાળામાં મંદિરો બંધ રહે છે.",
];

export const chotaCharDhamTemples: Temple[] = [
  ccd({
    slug: "yamunotri",
    name: ["Yamunotri Temple", "यमुनोत्री मंदिर", "યમુનોત્રી મંદિર"],
    alt: [["Yamunotri Dham"], ["यमुनोत्री धाम"], ["યમુનોત્રી ધામ"]],
    deity: ["Goddess Yamuna", "देवी यमुना", "દેવી યમુના"],
    state: "uttarakhand",
    city: ["Yamunotri (Uttarkashi)", "यमुनोत्री (उत्तरकाशी)", "યમુનોત્રી (ઉત્તરકાશી)"],
    address: [
      "Yamunotri, Uttarkashi district, Uttarakhand (near the Yamuna's glacial source, Bandarpoonch range)",
      "यमुनोत्री, उत्तरकाशी जिला, उत्तराखंड (यमुना के हिमनद स्रोत के निकट, बंदरपूँछ श्रेणी)",
      "યમુનોત્રી, ઉત્તરકાશી જિલ્લો, ઉત્તરાખંડ (યમુનાના હિમનદ સ્ત્રોત પાસે, બંદરપૂંછ શ્રેણી)",
    ],
    coords: [31.0131, 78.4586],
    short: [
      "Yamunotri, the first stop of the Chota Char Dham, is dedicated to Goddess Yamuna near her glacial source.",
      "छोटा चार धाम का पहला पड़ाव यमुनोत्री, यमुना के हिमनद स्रोत के निकट देवी यमुना को समर्पित है।",
      "છોટા ચાર ધામનું પ્રથમ પડાવ યમુનોત્રી, યમુનાના હિમનદ સ્ત્રોત પાસે દેવી યમુનાને સમર્પિત છે.",
    ],
    overview: [
      "The Yamunotri shrine is reached by a trek from Janki Chatti. Near the temple are the Surya Kund and other hot springs where pilgrims traditionally cook rice and potatoes as prasad. The actual glacier source of the river, Champasar, is a harder trek beyond.",
      "यमुनोत्री मंदिर जानकी चट्टी से पैदल यात्रा द्वारा पहुँचा जाता है। मंदिर के निकट सूर्य कुंड और अन्य गर्म झरने हैं जहाँ श्रद्धालु परंपरागत रूप से प्रसाद के रूप में चावल-आलू पकाते हैं। नदी का वास्तविक हिमनद स्रोत चंपासर आगे का कठिन ट्रेक है।",
      "યમુનોત્રી મંદિર જાનકી ચટ્ટીથી પગપાળા યાત્રા દ્વારા પહોંચાય છે. મંદિર પાસે સૂર્ય કુંડ અને અન્ય ગરમ ઝરણાં છે જ્યાં શ્રદ્ધાળુઓ પરંપરાગત રીતે પ્રસાદ રૂપે ચોખા-બટાકા બાફે છે. નદીનો વાસ્તવિક હિમનદ સ્ત્રોત ચંપાસર આગળનો કઠિન ટ્રેક છે.",
    ],
    history:
      "The temple is traditionally linked to the sage Asit Muni, and the present structure reflects restorations by royal patrons of the Garhwal region over time. Exact dates are not stated here; consult the Gangotri-Yamunotri Temple Committee for details.",
    architecture:
      "A small Himalayan-style temple with a black marble image of Yamuna, located beside the Surya Kund hot spring and ringed by rugged slopes.",
    mythology:
      "In tradition Yamuna is the daughter of the Sun god and the sister of Yama, the god of death; bathing in her waters is said to ease the fear of untimely death.",
    festivals: [
      ["Yamuna Janmotsav", "Akshaya Tritiya (opening of the portals)", "Bhai Dooj (closing ceremony)"],
      ["यमुना जन्मोत्सव", "अक्षय तृतीया (कपाट खुलना)", "भाई दूज (कपाट बंद होना)"],
      ["યમુના જન્મોત્સવ", "અક્ષય તૃતીયા (કપાટ ખુલવા)", "ભાઈ બીજ (કપાટ બંધ થવા)"],
    ],
    travel: {
      railway: "Rishikesh or Dehradun (then long road travel to Janki Chatti)",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Road to Janki Chatti followed by a trek of several kilometres.",
      best: CCD_BEST,
    },
    nearby: [
      { name: "Surya Kund", desc: "Hot spring beside the temple." },
      { name: "Divya Shila", desc: "Rock pillar worshipped before entering the shrine." },
    ],
    related: ["gangotri", "chota-kedarnath", "chota-badrinath"],
    featured: true,
  }),

  ccd({
    slug: "gangotri",
    name: ["Gangotri Temple", "गंगोत्री मंदिर", "ગંગોત્રી મંદિર"],
    alt: [["Gangotri Dham"], ["गंगोत्री धाम"], ["ગંગોત્રી ધામ"]],
    deity: ["Goddess Ganga", "देवी गंगा", "દેવી ગંગા"],
    state: "uttarakhand",
    city: ["Gangotri (Uttarkashi)", "गंगोत्री (उत्तरकाशी)", "ગંગોત્રી (ઉત્તરકાશી)"],
    address: [
      "Gangotri, Uttarkashi district, Uttarakhand (on the Bhagirathi River, near Gaumukh glacier)",
      "गंगोत्री, उत्तरकाशी जिला, उत्तराखंड (भागीरथी नदी पर, गौमुख हिमनद के निकट)",
      "ગંગોત્રી, ઉત્તરકાશી જિલ્લો, ઉત્તરાખંડ (ભાગીરથી નદી પર, ગૌમુખ હિમનદ પાસે)",
    ],
    coords: [30.9948, 78.9398],
    short: [
      "Gangotri on the Bhagirathi is the seat of Goddess Ganga and the gateway to the Gaumukh glacier source.",
      "भागीरथी तट पर स्थित गंगोत्री देवी गंगा का धाम और गौमुख हिमनद स्रोत का प्रवेश द्वार है।",
      "ભાગીરથી કિનારે આવેલું ગંગોત્રી દેવી ગંગાનું ધામ અને ગૌમુખ હિમનદ સ્ત્રોતનું પ્રવેશદ્વાર છે.",
    ],
    overview: [
      "Gangotri Temple stands beside the Bhagirathi, amid deodar forests. A trek from Gangotri leads to Gaumukh, the glacier snout regarded as the source of the Ganga's headstream; access there is subject to permits and forest regulations.",
      "गंगोत्री मंदिर देवदार वनों के बीच भागीरथी के तट पर है। गंगोत्री से पैदल मार्ग गौमुख तक जाता है, जिसे गंगा की प्रमुख धारा का स्रोत माना जाता है; वहाँ जाने के लिए अनुमति और वन नियम लागू होते हैं।",
      "ગંગોત્રી મંદિર દેવદારના જંગલો વચ્ચે ભાગીરથીના કિનારે છે. ગંગોત્રીથી પગપાળા માર્ગ ગૌમુખ સુધી જાય છે, જેને ગંગાની મુખ્ય ધારાનો સ્ત્રોત ગણવામાં આવે છે; ત્યાં જવા માટે પરવાનગી અને વન નિયમો લાગુ પડે છે.",
    ],
    history:
      "The temple in its present form is commonly associated with Gorkha-era patronage in the early 19th century. The pilgrimage site itself is traditionally far older. Verify details with temple committee sources.",
    architecture:
      "A small white granite temple in a simple Himalayan style with a modest shikhara, located close to the Bhagirathi's rocky banks.",
    mythology:
      "Tradition recounts that King Bhagiratha performed severe penance to bring Ganga from heaven to Earth for the liberation of his ancestors; Shiva held her in his matted locks to ease her descent. The sacred rock Bhagirath Shila is said to mark the spot of his meditation.",
    festivals: [
      ["Ganga Dussehra", "Akshaya Tritiya (opening of the portals)", "Annakut (closing ceremony)"],
      ["गंगा दशहरा", "अक्षय तृतीया (कपाट खुलना)", "अन्नकूट (कपाट बंद होना)"],
      ["ગંગા દશેરા", "અક્ષય તૃતીયા (કપાટ ખુલવા)", "અન્નકૂટ (કપાટ બંધ થવા)"],
    ],
    travel: {
      railway: "Rishikesh or Dehradun",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Motorable road via Uttarkashi right up to Gangotri.",
      best: CCD_BEST,
    },
    nearby: [
      { name: "Gaumukh Glacier", desc: "Glacier snout reached by a permit-regulated trek." },
      { name: "Harsil Valley", desc: "Scenic Himalayan valley en route to Gangotri." },
    ],
    related: ["yamunotri", "chota-kedarnath", "chota-badrinath"],
    featured: true,
  }),

  ccd({
    id: "chota-kedarnath",
    slug: "kedarnath",
    name: ["Kedarnath (Chota Char Dham)", "केदारनाथ (छोटा चार धाम)", "કેદારનાથ (છોટા ચાર ધામ)"],
    alt: [["Kedarnath Dham"], ["केदारनाथ धाम"], ["કેદારનાથ ધામ"]],
    deity: ["Lord Shiva (Kedarnath)", "भगवान शिव (केदारनाथ)", "ભગવાન શિવ (કેદારનાથ)"],
    state: "uttarakhand",
    city: ["Kedarnath (Rudraprayag)", "केदारनाथ (रुद्रप्रयाग)", "કેદારનાથ (રુદ્રપ્રયાગ)"],
    address: [
      "Kedarnath, Rudraprayag district, Uttarakhand (near the Mandakini River)",
      "केदारनाथ, रुद्रप्रयाग जिला, उत्तराखंड (मंदाकिनी नदी के निकट)",
      "કેદારનાથ, રુદ્રપ્રયાગ જિલ્લો, ઉત્તરાખંડ (મંદાકિની નદી પાસે)",
    ],
    coords: [30.7352, 79.0669],
    short: [
      "Kedarnath is the third stop of the Chota Char Dham yatra, dedicated to Lord Shiva in the high Himalaya.",
      "छोटा चार धाम यात्रा का तीसरा पड़ाव केदारनाथ ऊँचे हिमालय में भगवान शिव को समर्पित है।",
      "છોટા ચાર ધામ યાત્રાનું ત્રીજું પડાવ કેદારનાથ ઊંચા હિમાલયમાં ભગવાન શિવને સમર્પિત છે.",
    ],
    overview: [
      "In the Chota Char Dham sequence Kedarnath follows Yamunotri and Gangotri and precedes Badrinath. The temple is reached by a trek from Gaurikund, and plans must account for weather, registration requirements and seasonal closures set by Uttarakhand authorities.",
      "छोटा चार धाम क्रम में केदारनाथ यमुनोत्री और गंगोत्री के बाद तथा बद्रीनाथ से पहले आता है। मंदिर गौरीकुंड से पैदल यात्रा द्वारा पहुँचा जाता है, और योजना में मौसम, पंजीकरण की अपेक्षाएँ और उत्तराखंड प्रशासन द्वारा तय मौसमी बंदी का ध्यान रखना चाहिए।",
      "છોટા ચાર ધામના ક્રમમાં કેદારનાથ યમુનોત્રી અને ગંગોત્રી પછી તથા બદ્રીનાથ પહેલાં આવે છે. મંદિર ગૌરીકુંડથી પગપાળા યાત્રા દ્વારા પહોંચાય છે, અને આયોજનમાં હવામાન, નોંધણીની જરૂરિયાતો અને ઉત્તરાખંડ વહીવટ દ્વારા નક્કી મોસમી બંધીનું ધ્યાન રાખવું જોઈએ.",
    ],
    history:
      "Traditional narratives connect the site with the Pandavas and with Adi Shankaracharya's later associations. Exact dates for the temple are not stated here; for the Jyotirlinga perspective, see the Kedarnath Jyotirlinga page.",
    architecture:
      "A grey stone temple with a conical roof, placed against Himalayan peaks; a Nandi bull statue sits at the entrance.",
    mythology:
      "The Pandava-linked story of Shiva as a bull diving into the ground is associated with Kedarnath, with other body parts traditionally connected to the Panch Kedar sites. The yatra is regarded as a path of penance and liberation.",
    festivals: [
      ["Opening and closing ceremonies of the Dham", "Shravan month pilgrim season"],
      ["धाम के कपाट खुलने-बंद होने के उत्सव", "श्रावण मास का तीर्थ-काल"],
      ["ધામના કપાટ ખુલવા-બંધ થવાના ઉત્સવ", "શ્રાવણ માસનો તીર્થ-કાળ"],
    ],
    travel: {
      railway: "Rishikesh or Haridwar",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Road to Gaurikund, then trek or authorised services.",
      best: CCD_BEST,
    },
    nearby: [
      { name: "Gaurikund", desc: "Trek starting point with a hot spring and Gauri temple." },
      { name: "Tungnath and other Panch Kedar sites", desc: "Other Shiva shrines in the Garhwal Himalaya." },
    ],
    related: ["kedarnath", "gangotri", "chota-badrinath"],
    featured: true,
  }),

  ccd({
    id: "chota-badrinath",
    slug: "badrinath",
    name: ["Badrinath (Chota Char Dham)", "बद्रीनाथ (छोटा चार धाम)", "બદ્રીનાથ (છોટા ચાર ધામ)"],
    alt: [["Badrinarayan Temple"], ["बद्रीनारायण मंदिर"], ["બદ્રીનારાયણ મંદિર"]],
    deity: ["Lord Vishnu (Badrinarayan)", "भगवान विष्णु (बद्रीनारायण)", "ભગવાન વિષ્ણુ (બદ્રીનારાયણ)"],
    state: "uttarakhand",
    city: ["Badrinath (Chamoli)", "बद्रीनाथ (चमोली)", "બદ્રીનાથ (ચમોલી)"],
    address: [
      "Badrinath, Chamoli district, Uttarakhand (on the Alaknanda River)",
      "बद्रीनाथ, चमोली जिला, उत्तराखंड (अलकनंदा नदी के तट पर)",
      "બદ્રીનાથ, ચમોલી જિલ્લો, ઉત્તરાખંડ (અલકનંદા નદી કિનારે)",
    ],
    coords: [30.7433, 79.4938],
    short: [
      "Badrinath, the final stop of the Chota Char Dham, enshrines Lord Vishnu as Badrinarayan in the Himalaya.",
      "छोटा चार धाम का अंतिम पड़ाव बद्रीनाथ हिमालय में भगवान विष्णु को बद्रीनारायण रूप में प्रतिष्ठित करता है।",
      "છોટા ચાર ધામનું અંતિમ પડાવ બદ્રીનાથ હિમાલયમાં ભગવાન વિષ્ણુને બદ્રીનારાયણ સ્વરૂપે પ્રતિષ્ઠિત કરે છે.",
    ],
    overview: [
      "The Chota Char Dham yatra traditionally ends at Badrinath, after Yamunotri, Gangotri and Kedarnath. Unlike the trek-based shrines, Badrinath is accessible by road but still depends on weather and the yearly opening schedule announced by temple authorities.",
      "छोटा चार धाम यात्रा परंपरागत रूप से यमुनोत्री, गंगोत्री और केदारनाथ के बाद बद्रीनाथ पर समाप्त होती है। पैदल मार्ग वाले तीर्थों के विपरीत बद्रीनाथ सड़क से पहुँचा जा सकता है, फिर भी यह मौसम और मंदिर प्रशासन द्वारा घोषित वार्षिक कार्यक्रम पर निर्भर करता है।",
      "છોટા ચાર ધામ યાત્રા પરંપરાગત રીતે યમુનોત્રી, ગંગોત્રી અને કેદારનાથ પછી બદ્રીનાથ પર પૂર્ણ થાય છે. પગપાળા માર્ગવાળા તીર્થોથી વિપરીત બદ્રીનાથ રોડ દ્વારા પહોંચી શકાય છે, છતાં તે હવામાન અને મંદિર વહીવટ દ્વારા જાહેર વાર્ષિક કાર્યક્રમ પર આધાર રાખે છે.",
    ],
    history:
      "Badrinath is described in Puranic literature and is linked in tradition with Adi Shankaracharya's role in reviving Himalayan pilgrimage. Exact dates are not stated here; see the Char Dham Badrinath page for the Adi Shankaracharya Char Dham perspective.",
    architecture:
      "A brightly painted stone temple with a conical golden dome on the bank of the Alaknanda, with a Shaligram image of Vishnu in the sanctum.",
    mythology:
      "Tradition says Vishnu meditated here as Nara-Narayana, with Lakshmi sheltering him as a badri tree. The shrine remains central to Vaishnava Himalayan lore.",
    festivals: [
      ["Mata Murti Ka Mela", "Opening and closing ceremonies of the Dham"],
      ["माता मूर्ति का मेला", "धाम के कपाट खुलने-बंद होने के उत्सव"],
      ["માતા મૂર્તિનો મેળો", "ધામના કપાટ ખુલવા-બંધ થવાના ઉત્સવ"],
    ],
    travel: {
      railway: "Rishikesh or Haridwar",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Motorable road via Joshimath; landslides may delay travel in monsoon.",
      best: CCD_BEST,
    },
    nearby: [
      { name: "Mana Village", desc: "Border village near Vyas Gufa." },
      { name: "Tapt Kund", desc: "Hot spring near the temple." },
    ],
    related: ["badrinath", "chota-kedarnath", "yamunotri"],
    featured: true,
  }),
];
