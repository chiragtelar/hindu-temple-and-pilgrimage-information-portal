import type { Temple } from "@/types/temple";
import {
  SRC_OFFICIAL,
  SRC_PURANIC,
  buildTemple,
  type CompactSeed,
  type Tri,
  wikiSource,
} from "./_shared";

const CD_SOURCES = [
  SRC_PURANIC,
  wikiSource("Char Dham (overview)", "Char_Dham"),
  {
    title: "Traditional accounts of Adi Shankaracharya and the four cardinal pilgrimage seats",
    note: "The Char Dham of Adi Shankaracharya's tradition is commonly described as four sacred abodes in the north, west, east and south of India. Details of the associated mathas and their dates are described variously and are not asserted as precise facts here.",
  },
  SRC_OFFICIAL,
];

const CD_TRADITION: Tri = [
  "This page covers the traditional Char Dham (four abodes) associated with Adi Shankaracharya: Badrinath (north), Dwarka (west), Jagannath Puri (east) and Rameswaram (south). It is distinct from the Himalayan 'Chota Char Dham' of Uttarakhand (Yamunotri, Gangotri, Kedarnath, Badrinath).",
  "यह पृष्ठ आदि शंकराचार्य से जुड़े पारंपरिक चार धाम को दर्शाता है: बद्रीनाथ (उत्तर), द्वारका (पश्चिम), जगन्नाथ पुरी (पूर्व) और रामेश्वरम (दक्षिण)। यह उत्तराखंड के हिमालयी 'छोटा चार धाम' (यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ) से भिन्न है।",
  "આ પૃષ્ઠ આદિ શંકરાચાર્ય સાથે જોડાયેલા પરંપરાગત ચાર ધામને દર્શાવે છે: બદ્રીનાથ (ઉત્તર), દ્વારકા (પશ્ચિમ), જગન્નાથ પુરી (પૂર્વ) અને રામેશ્વરમ (દક્ષિણ). તે ઉત્તરાખંડના હિમાલયી 'છોટા ચાર ધામ' (યમુનોત્રી, ગંગોત્રી, કેદારનાથ, બદ્રીનાથ)થી અલગ છે.",
];

function significance(): Tri {
  return [
    "As one of the four traditional Char Dham pilgrimage seats linked with Adi Shankaracharya, this shrine is regarded as a spiritually complete destination. Many Hindus aspire to visit all four abodes at least once in a lifetime.",
    "आदि शंकराचार्य से जुड़े चार पारंपरिक धामों में से एक होने के कारण यह तीर्थ आध्यात्मिक रूप से पूर्ण गंतव्य माना जाता है। अनेक हिंदू जीवन में कम से कम एक बार चारों धामों के दर्शन की आकांक्षा रखते हैं।",
    "આદિ શંકરાચાર્ય સાથે જોડાયેલા ચાર પરંપરાગત ધામોમાંનું એક હોવાથી આ તીર્થ આધ્યાત્મિક રીતે પૂર્ણ ગંતવ્ય ગણાય છે. ઘણા હિંદુઓ જીવનમાં ઓછામાં ઓછા એક વાર ચારેય ધામના દર્શનની ઇચ્છા રાખે છે.",
  ];
}

type CdSeed = Omit<
  CompactSeed,
  | "imageCategory"
  | "seoCategoryLabel"
  | "circuits"
  | "significance"
  | "sources"
  | "traditionNotes"
> & { sources?: CompactSeed["sources"]; traditionNotes?: Tri };

function cd(seed: CdSeed): Temple {
  return buildTemple({
    ...seed,
    imageCategory: "char-dham",
    seoCategoryLabel: "Char Dham",
    circuits: seed.categories.includes("jyotirlinga") ? ["char-dham", "jyotirlinga"] : ["char-dham"],
    significance: significance(),
    traditionNotes: seed.traditionNotes ?? CD_TRADITION,
    sources: [...CD_SOURCES, ...(seed.sources ?? [])],
  });
}

export const charDhamTemples: Temple[] = [
  cd({
    slug: "badrinath",
    categories: ["char-dham", "vishnu"],
    name: ["Badrinath Temple", "बद्रीनाथ मंदिर", "બદ્રીનાથ મંદિર"],
    alt: [["Badrinarayan", "Badri Vishal"], ["बद्रीनारायण", "बद्री विशाल"], ["બદ્રીનારાયણ", "બદ્રી વિશાલ"]],
    deity: ["Lord Vishnu (Badrinarayan)", "भगवान विष्णु (बद्रीनारायण)", "ભગવાન વિષ્ણુ (બદ્રીનારાયણ)"],
    state: "uttarakhand",
    city: ["Badrinath (Chamoli)", "बद्रीनाथ (चमोली)", "બદ્રીનાથ (ચમોલી)"],
    address: [
      "Badrinath, Chamoli district, Uttarakhand (on the Alaknanda River, in the Garhwal Himalaya)",
      "बद्रीनाथ, चमोली जिला, उत्तराखंड (अलकनंदा नदी के तट पर, गढ़वाल हिमालय)",
      "બદ્રીનાથ, ચમોલી જિલ્લો, ઉત્તરાખંડ (અલકનંદા નદી કિનારે, ગઢવાલ હિમાલય)",
    ],
    coords: [30.7433, 79.4938],
    short: [
      "Badrinath, the northern Char Dham, is a Himalayan abode of Lord Vishnu as Badrinarayan.",
      "उत्तर दिशा का चार धाम बद्रीनाथ भगवान विष्णु के बद्रीनारायण रूप का हिमालयी धाम है।",
      "ઉત્તર દિશાનું ચાર ધામ બદ્રીનાથ ભગવાન વિષ્ણુના બદ્રીનારાયણ સ્વરૂપનું હિમાલયી ધામ છે.",
    ],
    overview: [
      "Badrinath is set against the Neelkanth peak beside the Alaknanda River and opens only during the warmer months, with dates announced each year. Devotees traditionally take a dip at the nearby Tapt Kund hot spring before darshan.",
      "बद्रीनाथ अलकनंदा नदी के तट पर नीलकंठ शिखर की पृष्ठभूमि में स्थित है और केवल गर्म महीनों में खुलता है; तिथियाँ प्रतिवर्ष घोषित होती हैं। श्रद्धालु परंपरागत रूप से दर्शन से पहले निकट के तप्त कुंड में स्नान करते हैं।",
      "બદ્રીનાથ અલકનંદા નદી કિનારે નીલકંઠ શિખરની પૃષ્ઠભૂમિમાં આવેલું છે અને માત્ર ગરમ મહિનાઓમાં ખુલે છે; તારીખો દર વર્ષે જાહેર થાય છે. શ્રદ્ધાળુઓ પરંપરાગત રીતે દર્શન પહેલાં નજીકના તપ્ત કુંડમાં સ્નાન કરે છે.",
    ],
    history:
      "Badrinath is one of the oldest Vishnu pilgrimage sites in the Himalaya and is mentioned in Puranic literature. Tradition credits Adi Shankaracharya with reviving worship here and the temple has been restored several times, including after Himalayan natural events. Exact dates are not stated here.",
    architecture:
      "A colourful, relatively small temple with a facade painted in bright colours and a conical, golden-roofed dome. The sanctum houses a dark Shaligram-stone image of Vishnu in a meditative posture.",
    mythology:
      "One tradition says Vishnu meditated here in the form of Nara-Narayana, with Lakshmi shielding him as a badri (jujube) tree, giving the place its name. The Alaknanda and nearby Mana village are also linked with Puranic and Mahabharata-era narratives.",
    festivals: [
      ["Mata Murti Ka Mela", "Badri-Kedar Festival", "Opening and closing ceremonies of the Dham"],
      ["माता मूर्ति का मेला", "बदरी-केदार उत्सव", "धाम के कपाट खुलने-बंद होने के उत्सव"],
      ["માતા મૂર્તિનો મેળો", "બદ્રી-કેદાર ઉત્સવ", "ધામના કપાટ ખુલવા-બંધ થવાના ઉત્સવ"],
    ],
    travel: {
      railway: "Rishikesh or Haridwar (long road journey follows)",
      airport: "Jolly Grant Airport, Dehradun",
      road: "Motorable road reaches Badrinath; landslides can disrupt travel in monsoon.",
    },
    nearby: [
      { name: "Mana Village", desc: "Last Indian village near the border, near Vyas Gufa and Bhim Pul." },
      { name: "Tapt Kund", desc: "Natural hot spring near the temple." },
    ],
    related: ["chota-badrinath", "kedarnath", "dwarka", "puri"],
    featured: true,
  }),

  cd({
    slug: "dwarka",
    categories: ["char-dham", "vishnu"],
    name: ["Dwarkadhish Temple, Dwarka", "द्वारकाधीश मंदिर, द्वारका", "દ્વારકાધીશ મંદિર, દ્વારકા"],
    alt: [["Jagat Mandir", "Dwarkadish"], ["जगत मंदिर"], ["જગત મંદિર"]],
    deity: ["Lord Krishna (Dwarkadhish)", "भगवान कृष्ण (द्वारकाधीश)", "ભગવાન કૃષ્ણ (દ્વારકાધીશ)"],
    state: "gujarat",
    city: ["Dwarka", "द्वारका", "દ્વારકા"],
    address: [
      "Dwarka, Devbhumi Dwarka district, Gujarat (on the Gomti Creek, Arabian Sea coast)",
      "द्वारका, देवभूमि द्वारका जिला, गुजरात (गोमती खाड़ी, अरब सागर तट)",
      "દ્વારકા, દેવભૂમિ દ્વારકા જિલ્લો, ગુજરાત (ગોમતી ખાડી, અરબી સમુદ્ર કિનારે)",
    ],
    coords: [22.238, 68.9677],
    short: [
      "Dwarkadhish Temple marks the western Char Dham and the traditional city of Krishna.",
      "द्वारकाधीश मंदिर पश्चिमी चार धाम और भगवान कृष्ण की पारंपरिक नगरी का प्रतीक है।",
      "દ્વારકાધીશ મંદિર પશ્ચિમી ચાર ધામ અને ભગવાન કૃષ્ણની પરંપરાગત નગરીનું પ્રતીક છે.",
    ],
    overview: [
      "The Dwarkadhish or Jagat Mandir rises above the Gomti ghats in Dwarka, a city counted among the seven Moksha-puris. Its multi-storey structure is crowned with a large flag that is changed in ritual ceremonies several times a day, according to temple custom.",
      "द्वारकाधीश या जगत मंदिर द्वारका के गोमती घाटों के ऊपर स्थित है; द्वारका सात मोक्षदायिनी पुरियों में गिनी जाती है। इसकी बहुमंज़िला संरचना पर विशाल ध्वज फहरता है, जिसे मंदिर परंपरा के अनुसार दिन में कई बार अनुष्ठान के साथ बदला जाता है।",
      "દ્વારકાધીશ અથવા જગત મંદિર દ્વારકાના ગોમતી ઘાટ ઉપર ઊભું છે; દ્વારકા સાત મોક્ષદાયિની પુરીઓમાં ગણાય છે. તેના બહુમાળી માળખા પર વિશાળ ધ્વજ ફરકે છે, જે મંદિર પરંપરા મુજબ દિવસમાં અનેક વાર વિધિ સાથે બદલાય છે.",
    ],
    history:
      "Dwarka is associated in tradition with Krishna's kingdom. The present temple structure is commonly described as dating to medieval and later renovations built over older foundations. Exact dates and attributions are debated and not stated here; archaeological marine explorations of ancient Dwarka are an ongoing area of scholarship.",
    architecture:
      "A tall limestone and sandstone structure in the Chalukya-influenced Nagara style with a five-storeyed sanctum tower and carved sculptures; two principal gateways, Swarg Dwar and Moksha Dwar, lead to the ghats.",
    mythology:
      "Puranic narratives say Krishna moved his people from Mathura to a sea-fortified city, Dwarka, which later submerged. Traditional accounts also say the original temple was raised by Krishna's great-grandson Vajranabha.",
    festivals: [
      ["Janmashtami", "Holi (Phool Dol)", "Diwali and Annakut"],
      ["जन्माष्टमी", "होली (फूल डोल)", "दीपावली और अन्नकूट"],
      ["જન્માષ્ટમી", "હોળી (ફૂલ ડોલ)", "દિવાળી અને અન્નકૂટ"],
    ],
    travel: {
      railway: "Dwarka railway station",
      airport: "Jamnagar Airport (roughly 2 hours by road)",
      road: "State highway links to Jamnagar, Porbandar and Somnath.",
    },
    nearby: [
      { name: "Nageshwar Jyotirlinga", desc: "Jyotirlinga shrine on the Dwarka–Bet Dwarka route.", slug: "nageshwar" },
      { name: "Bet Dwarka", desc: "Island shrine reached by boat." },
      { name: "Rukmini Devi Temple", desc: "Shrine dedicated to Krishna's consort Rukmini." },
    ],
    related: ["nageshwar", "somnath", "badrinath", "puri"],
    featured: true,
  }),

  cd({
    slug: "puri",
    categories: ["char-dham", "vishnu"],
    name: ["Jagannath Temple, Puri", "जगन्नाथ मंदिर, पुरी", "જગન્નાથ મંદિર, પુરી"],
    alt: [["Shree Jagannath Mandir", "Puri Dham"], ["श्री जगन्नाथ मंदिर", "पुरी धाम"], ["શ્રી જગન્નાથ મંદિર", "પુરી ધામ"]],
    deity: ["Lord Jagannath, Balabhadra and Subhadra", "भगवान जगन्नाथ, बलभद्र और सुभद्रा", "ભગવાન જગન્નાથ, બલભદ્ર અને સુભદ્રા"],
    state: "odisha",
    city: ["Puri", "पुरी", "પુરી"],
    address: [
      "Grand Road, Puri, Odisha (near the Bay of Bengal coast)",
      "ग्रैंड रोड, पुरी, ओडिशा (बंगाल की खाड़ी तट के निकट)",
      "ગ્રાન્ડ રોડ, પુરી, ઓડિશા (બંગાળની ખાડીના કિનારા પાસે)",
    ],
    coords: [19.8048, 85.818],
    short: [
      "Puri's Jagannath Temple is the eastern Char Dham, famed for its annual Rath Yatra.",
      "पुरी का जगन्नाथ मंदिर पूर्वी चार धाम है, जो अपनी वार्षिक रथ यात्रा के लिए प्रसिद्ध है।",
      "પુરીનું જગન્નાથ મંદિર પૂર્વીય ચાર ધામ છે, જે તેની વાર્ષિક રથયાત્રા માટે પ્રસિદ્ધ છે.",
    ],
    overview: [
      "The Jagannath Temple enshrines wooden images of Jagannath, Balabhadra and Subhadra. Its vast kitchens prepare Mahaprasad, and the annual Rath Yatra sees the deities drawn in grand chariots to the Gundicha Temple. Entry norms for visitors are regulated by the temple administration.",
      "जगन्नाथ मंदिर में जगन्नाथ, बलभद्र और सुभद्रा की काष्ठ प्रतिमाएँ प्रतिष्ठित हैं। इसकी विशाल रसोई में महाप्रसाद बनता है और वार्षिक रथ यात्रा में देवताओं को भव्य रथों में गुंडिचा मंदिर ले जाया जाता है। आगंतुकों के प्रवेश नियम मंदिर प्रशासन द्वारा निर्धारित होते हैं।",
      "જગન્નાથ મંદિરમાં જગન્નાથ, બલભદ્ર અને સુભદ્રાની કાષ્ઠ પ્રતિમાઓ પ્રતિષ્ઠિત છે. તેના વિશાળ રસોડામાં મહાપ્રસાદ બને છે અને વાર્ષિક રથયાત્રામાં દેવતાઓને ભવ્ય રથોમાં ગુંડિચા મંદિર લઈ જવાય છે. મુલાકાતીઓના પ્રવેશ નિયમો મંદિર વહીવટ દ્વારા નક્કી થાય છે.",
    ],
    history:
      "The temple is generally associated with the Eastern Ganga dynasty's patronage in the medieval period, built on much older traditions of Jagannath worship in Odisha. Exact construction dates are not stated here; consult the Shree Jagannath Temple Administration and scholarly sources.",
    architecture:
      "A tall Kalinga-style temple with a curvilinear spire, multiple halls (Jagamohana, Natamandapa, Bhogamandapa) and boundary walls with four gates. A flag on the summit is changed daily in a ritual tradition.",
    mythology:
      "A familiar tale says the Jagannath image was fashioned of neem wood by the divine architect Vishwakarma and remains unfinished because his condition not to be disturbed was broken. The icons are traditionally renewed in the Nabakalebara ritual.",
    festivals: [
      ["Rath Yatra", "Snana Yatra", "Nabakalebara (periodic)"],
      ["रथ यात्रा", "स्नान यात्रा", "नवकलेवर (आवधिक)"],
      ["રથયાત્રા", "સ્નાન યાત્રા", "નવકલેવર (સમયાંતરે)"],
    ],
    travel: {
      railway: "Puri railway station",
      airport: "Biju Patnaik International Airport, Bhubaneswar (roughly 1.5 hours by road)",
      road: "Regular road links to Bhubaneswar and Konark.",
    },
    nearby: [
      { name: "Gundicha Temple", desc: "Destination of the annual Rath Yatra." },
      { name: "Puri Beach", desc: "Popular sea beach near the town." },
      { name: "Konark Sun Temple", desc: "UNESCO-listed Sun temple within day-trip distance.", slug: "konark-sun" },
    ],
    related: ["jagannath-puri", "vimla", "dwarka"],
    featured: true,
    traditionNotes: [
      "This is the Puri entry within the traditional Char Dham of Adi Shankaracharya (east). A separate 'famous temples' page (jagannath-puri) offers a general-visitor perspective on the same temple. Entry is regulated; verify rules with temple authorities.",
      "यह आदि शंकराचार्य के पारंपरिक चार धाम (पूर्व) में पुरी की प्रविष्टि है। 'प्रसिद्ध मंदिर' श्रेणी में एक अलग पृष्ठ (jagannath-puri) उसी मंदिर का सामान्य दर्शनार्थी दृष्टिकोण देता है। प्रवेश नियंत्रित है; नियम मंदिर प्रशासन से जाँचें।",
      "આ આદિ શંકરાચાર્યના પરંપરાગત ચાર ધામ (પૂર્વ)માં પુરીની પ્રવિષ્ટિ છે. 'પ્રસિદ્ધ મંદિર' શ્રેણીમાં એક અલગ પૃષ્ઠ (jagannath-puri) તે જ મંદિરનો સામાન્ય દર્શનાર્થી દૃષ્ટિકોણ આપે છે. પ્રવેશ નિયંત્રિત છે; નિયમો મંદિર વહીવટ પાસેથી ચકાસો.",
    ],
  }),

  cd({
    id: "rameswaram-char-dham",
    slug: "rameswaram",
    categories: ["char-dham", "shiva"],
    name: ["Rameswaram (Char Dham)", "रामेश्वरम (चार धाम)", "રામેશ્વરમ (ચાર ધામ)"],
    alt: [["Ramanathaswamy Temple", "Southern Dham"], ["रामनाथस्वामी मंदिर", "दक्षिण धाम"], ["રામનાથસ્વામી મંદિર", "દક્ષિણ ધામ"]],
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
      "Rameswaram is the southern Char Dham, where Shiva is worshipped as Ramanathaswamy.",
      "रामेश्वरम दक्षिणी चार धाम है, जहाँ शिव की पूजा रामनाथस्वामी के रूप में होती है।",
      "રામેશ્વરમ દક્ષિણી ચાર ધામ છે, જ્યાં શિવની પૂજા રામનાથસ્વામી તરીકે થાય છે.",
    ],
    overview: [
      "In the Char Dham scheme Rameswaram stands as the southern abode, balancing Badrinath in the north. Pilgrims traditionally bathe in the sea at Agni Theertham and in the temple's many wells before darshan. The same temple is also one of the twelve Jyotirlingas.",
      "चार धाम की परंपरा में रामेश्वरम उत्तर के बद्रीनाथ के संतुलन में दक्षिणी धाम है। श्रद्धालु परंपरागत रूप से दर्शन से पहले अग्नि तीर्थम में समुद्र-स्नान और मंदिर के कई कुओं में स्नान करते हैं। यही मंदिर बारह ज्योतिर्लिंगों में भी एक है।",
      "ચાર ધામની પરંપરામાં રામેશ્વરમ ઉત્તરના બદ્રીનાથના સંતુલનમાં દક્ષિણ ધામ છે. શ્રદ્ધાળુઓ પરંપરાગત રીતે દર્શન પહેલાં અગ્નિ તીર્થમમાં સમુદ્રસ્નાન અને મંદિરના અનેક કૂવાઓમાં સ્નાન કરે છે. આ જ મંદિર બાર જ્યોતિર્લિંગોમાંનું પણ એક છે.",
    ],
    history:
      "Regional dynasties are associated with building and expanding the temple through the medieval and later periods. Exact dates are not stated here; see the Rameshwaram Jyotirlinga entry and temple administration for more.",
    architecture:
      "A grand Dravidian complex with imposing gopurams and long pillared corridors known for their sculptural detail and rhythm of columns.",
    mythology:
      "Tradition holds that Rama worshipped Shiva here before or after the war in Lanka. Rameswaram's Char Dham role is described in connection with Adi Shankaracharya's pan-Indian pilgrimage vision.",
    festivals: [
      ["Maha Shivaratri", "Brahmotsavam", "Aadi Amavasya"],
      ["महाशिवरात्रि", "ब्रह्मोत्सव", "आदि अमावस्या"],
      ["મહાશિવરાત્રિ", "બ્રહ્મોત્સવ", "આદિ અમાવસ્યા"],
    ],
    travel: {
      railway: "Rameswaram railway station",
      airport: "Madurai Airport",
      road: "Reached via the Pamban road bridge.",
    },
    nearby: [
      { name: "Dhanushkodi", desc: "Ruined coastal village at the island's tip." },
      { name: "Pamban Bridge", desc: "Landmark rail and road bridges to the island." },
    ],
    related: ["rameshwaram", "badrinath", "dwarka", "puri"],
    featured: true,
    traditionNotes: [
      "Rameswaram is both a Jyotirlinga (see slug 'rameshwaram') and the southern Char Dham. This entry presents it within the traditional Char Dham of Adi Shankaracharya (Badrinath, Dwarka, Puri, Rameswaram).",
      "रामेश्वरम ज्योतिर्लिंग ('rameshwaram') और दक्षिणी चार धाम दोनों है। यह प्रविष्टि इसे आदि शंकराचार्य के पारंपरिक चार धाम (बद्रीनाथ, द्वारका, पुरी, रामेश्वरम) के संदर्भ में प्रस्तुत करती है।",
      "રામેશ્વરમ જ્યોતિર્લિંગ ('rameshwaram') અને દક્ષિણ ચાર ધામ બંને છે. આ પ્રવિષ્ટિ તેને આદિ શંકરાચાર્યના પરંપરાગત ચાર ધામ (બદ્રીનાથ, દ્વારકા, પુરી, રામેશ્વરમ)ના સંદર્ભમાં રજૂ કરે છે.",
    ],
  }),
];
