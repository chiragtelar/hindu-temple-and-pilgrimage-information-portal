import type { Temple, TempleCategory, TempleSource } from "@/types/temple";
import {
  SRC_OFFICIAL,
  buildTemple,
  type CompactNearby,
  type StateKey,
  type Tri,
  type TriA,
} from "./_shared";

type Folder = Extract<
  TempleCategory,
  "famous" | "ancient" | "shiva" | "vishnu" | "devi" | "hanuman" | "ganesh" | "other"
>;

const LABELS: Record<Folder, string> = {
  famous: "Famous Temple",
  ancient: "Ancient Temple",
  shiva: "Shiva Temple",
  vishnu: "Vishnu Temple",
  devi: "Devi Temple",
  hanuman: "Hanuman Temple",
  ganesh: "Ganesh Temple",
  other: "Pilgrimage & Cultural Destination",
};

const SRC_UNESCO: TempleSource = {
  title: "UNESCO World Heritage Centre (inscription records)",
  url: "https://whc.unesco.org",
  note: "Used for the general heritage-status context of inscribed monuments.",
};

const SRC_ASI: TempleSource = {
  title: "Archaeological Survey of India (ASI)",
  url: "https://asi.nic.in",
  note: "Monument protection and visitor information is administered by the ASI for protected sites; verify current rules.",
};

const SRC_TRADITION: TempleSource = {
  title: "Traditional accounts and local temple lore",
  note: "Legends are summarised from widely retold regional traditions; versions may differ.",
};

interface Entry {
  slug: string;
  name: Tri;
  deity: Tri;
  state: StateKey;
  city: Tri;
  short: Tri;
  overview: Tri;
  history: string;
  sig: string;
  architecture: string;
  mythology: string;
  festivals?: TriA;
  coords?: readonly [number, number];
  nearby?: CompactNearby[];
  related?: string[];
  notes?: Tri;
  extraSources?: TempleSource[];
  featured?: boolean;
  period?: Tri;
  best?: Tri;
}

function ct(folder: Folder, categories: TempleCategory[], e: Entry): Temple {
  return buildTemple({
    id: e.slug,
    slug: e.slug,
    imageCategory: folder,
    seoCategoryLabel: LABELS[folder],
    categories,
    circuits: ["general"],
    name: e.name,
    deity: e.deity,
    state: e.state,
    city: e.city,
    coords: e.coords,
    short: e.short,
    overview: e.overview,
    history: e.history,
    significance: e.sig,
    architecture: e.architecture,
    mythology: e.mythology,
    festivals: e.festivals,
    travel: e.best ? { best: e.best } : undefined,
    nearby: e.nearby,
    related: e.related,
    traditionNotes: e.notes,
    sources: [SRC_TRADITION, ...(e.extraSources ?? []), SRC_OFFICIAL],
    featured: e.featured,
    historicalPeriod: e.period,
  });
}

/* ------------------------------------------------------------------ famous */

export const famousTemples: Temple[] = [
  ct("famous", ["famous", "vishnu"], {
    slug: "tirupati-balaji",
    name: ["Tirupati Balaji Temple", "तिरुपति बालाजी मंदिर", "તિરુપતિ બાલાજી મંદિર"],
    deity: ["Lord Venkateswara (Balaji)", "भगवान वेंकटेश्वर (बालाजी)", "ભગવાન વેંકટેશ્વર (બાલાજી)"],
    state: "andhraPradesh",
    city: ["Tirupati (Tirumala)", "तिरुपति (तिरुमला)", "તિરુપતિ (તિરુમલા)"],
    coords: [13.6833, 79.3472],
    short: [
      "Tirumala's Balaji temple is among the most visited Hindu shrines in the world.",
      "तिरुमला का बालाजी मंदिर विश्व के सर्वाधिक दर्शनार्थियों वाले हिंदू तीर्थों में से एक है।",
      "તિરુમલાનું બાલાજી મંદિર વિશ્વના સૌથી વધુ દર્શનાર્થીઓ ધરાવતા હિંદુ તીર્થોમાંનું એક છે.",
    ],
    overview: [
      "Set on the Tirumala hills near Tirupati, the temple draws very large crowds, so advance darshan booking through the official temple trust (TTD) is widely recommended. Devotees traditionally offer hair as a vow, and the temple is famed for its laddu prasadam.",
      "तिरुपति के निकट तिरुमला पहाड़ियों पर स्थित इस मंदिर में बहुत भीड़ रहती है, इसलिए अधिकृत ट्रस्ट (TTD) के माध्यम से अग्रिम दर्शन बुकिंग की सलाह दी जाती है। श्रद्धालु मन्नत के रूप में केश अर्पित करते हैं और मंदिर अपने लड्डू प्रसादम के लिए प्रसिद्ध है।",
      "તિરુપતિ પાસે તિરુમલા ટેકરીઓ પર આવેલા આ મંદિરમાં ખૂબ ભીડ રહે છે, તેથી અધિકૃત ટ્રસ્ટ (TTD) દ્વારા અગાઉથી દર્શન બુકિંગની ભલામણ થાય છે. શ્રદ્ધાળુઓ માનતા રૂપે કેશ અર્પણ કરે છે અને મંદિર લાડુ પ્રસાદમ માટે પ્રસિદ્ધ છે.",
    ],
    history:
      "The Tirumala shrine is mentioned in classical Tamil literature and has been patronised by several South Indian dynasties, notably the Pallavas, Cholas and Vijayanagara rulers, according to inscriptions. Exact dates are not stated here.",
    sig: "Venkateswara is regarded by many Vaishnavas as Vishnu's presence in the Kali age, and the shrine is counted among the foremost Vaishnava pilgrimages.",
    architecture:
      "A Dravidian-style complex with a gold-plated vimana over the sanctum (Ananda Nilayam), multiple concentric prakaras and a tall gopuram at the entrance.",
    mythology:
      "Tradition holds that Vishnu took up residence on the Tirumala hill as Venkateswara, and devotees believe that offerings help relieve the Lord's debt incurred for his marriage to Padmavati.",
    festivals: [
      ["Brahmotsavam", "Vaikuntha Ekadashi", "Rathasapthami"],
      ["ब्रह्मोत्सव", "वैकुंठ एकादशी", "रथसप्तमी"],
      ["બ્રહ્મોત્સવ", "વૈકુંઠ એકાદશી", "રથસપ્તમી"],
    ],
    related: ["venkateswara-tirumala"],
    notes:
      "This page gives a general pilgrim's overview of Tirupati Balaji; see the Vishnu page 'venkateswara-tirumala' for a Vaishnava tradition perspective on the same temple.",
    featured: true,
  }),

  ct("famous", ["famous"], {
    slug: "golden-temple-amritsar-context",
    name: ["Sri Harmandir Sahib (Golden Temple) — Cultural Context", "श्री हरमंदिर साहिब (स्वर्ण मंदिर) — सांस्कृतिक संदर्भ", "શ્રી હરમંદિર સાહિબ (સુવર્ણ મંદિર) — સાંસ્કૃતિક સંદર્ભ"],
    deity: ["Guru Granth Sahib (a Sikh gurdwara — not a Hindu temple)", "गुरु ग्रंथ साहिब (सिख गुरुद्वारा — हिंदू मंदिर नहीं)", "ગુરુ ગ્રંથ સાહિબ (શીખ ગુરુદ્વારા — હિંદુ મંદિર નથી)"],
    state: "punjab",
    city: ["Amritsar", "अमृतसर", "અમૃતસર"],
    coords: [31.62, 74.8765],
    short: [
      "Sri Harmandir Sahib is the holiest Sikh gurdwara, included here as a cultural context page for travellers in Punjab.",
      "श्री हरमंदिर साहिब सिखों का सर्वाधिक पवित्र गुरुद्वारा है, जिसे पंजाब के यात्रियों के लिए सांस्कृतिक संदर्भ पृष्ठ के रूप में रखा गया है।",
      "શ્રી હરમંદિર સાહિબ શીખોનું સૌથી પવિત્ર ગુરુદ્વારા છે, જેને પંજાબના પ્રવાસીઓ માટે સાંસ્કૃતિક સંદર્ભ પૃષ્ઠ તરીકે રાખ્યું છે.",
    ],
    overview: [
      "This is not a Hindu temple. Sri Harmandir Sahib is the central shrine of Sikhism, welcoming people of all faiths and backgrounds, and it is included as a cultural and pilgrimage context page. Visitors cover their heads, remove shoes and may share in the community kitchen (langar).",
      "यह हिंदू मंदिर नहीं है। श्री हरमंदिर साहिब सिख धर्म का केंद्रीय तीर्थ है, जो सभी धर्मों और पृष्ठभूमियों के लोगों का स्वागत करता है, और इसे सांस्कृतिक एवं तीर्थ संदर्भ पृष्ठ के रूप में शामिल किया गया है। आगंतुक सिर ढकते हैं, जूते उतारते हैं और सामुदायिक रसोई (लंगर) में भाग ले सकते हैं।",
      "આ હિંદુ મંદિર નથી. શ્રી હરમંદિર સાહિબ શીખ ધર્મનું કેન્દ્રીય તીર્થ છે, જે બધા ધર્મો અને પૃષ્ઠભૂમિના લોકોનું સ્વાગત કરે છે, અને તેને સાંસ્કૃતિક તથા તીર્થ સંદર્ભ પૃષ્ઠ તરીકે સામેલ કર્યું છે. મુલાકાતીઓ માથું ઢાંકે છે, પગરખાં ઉતારે છે અને સામુદાયિક રસોડા (લંગર)માં ભાગ લઈ શકે છે.",
    ],
    history:
      "The gurdwara was established in the early modern period around a sacred pool in Amritsar, and has been rebuilt and embellished over time. Exact dates and later events are not detailed here; consult the SGPC and academic sources for authoritative history.",
    sig: "For Sikhs it is the spiritual centre of the faith. For many travellers, including Hindus, it is a major heritage and interfaith destination known for its ethos of equality and seva (service).",
    architecture:
      "The sanctum, plated in gold, sits in the middle of a sacred pool (Amrit Sarovar) and is reached by a causeway; the design combines Indo-Islamic and Hindu architectural influences.",
    mythology:
      "As a Sikh shrine it is not associated with Hindu mythology; Sikh tradition centres on the teachings of the Gurus and the Guru Granth Sahib.",
    nearby: [
      { name: "Durgiana Temple", desc: "A Hindu temple in Amritsar often compared to the Golden Temple in its setting around a sacred tank." },
      { name: "Jallianwala Bagh", desc: "Historic memorial garden close to the gurdwara." },
    ],
    notes:
      "Context page: Sri Harmandir Sahib is a Sikh gurdwara, not a Hindu temple. It appears on this portal only as a cultural and pilgrimage context for travellers in Punjab. Please follow the gurdwara's etiquette and official guidance.",
    extraSources: [{ title: "SGPC / Sri Harmandir Sahib official information", note: "Refer to the official channels for etiquette, langar and visiting hours." }],
    best: [
      "Cooler months (October to March) are comfortable; the shrine is open to visitors for long hours, but check official guidance.",
      "ठंडे महीने (अक्टूबर से मार्च) सुविधाजनक हैं; दर्शन के लिए लंबे समय तक खुला रहता है, परंतु आधिकारिक जानकारी देखें।",
      "ઠંડા મહિના (ઑક્ટોબરથી માર્ચ) અનુકૂળ છે; દર્શન માટે લાંબા સમય સુધી ખુલ્લું રહે છે, પરંતુ અધિકૃત માર્ગદર્શન ચકાસો.",
    ],
  }),

  ct("famous", ["famous", "ganesh"], {
    slug: "siddhivinayak",
    name: ["Shree Siddhivinayak Temple, Mumbai", "श्री सिद्धिविनायक मंदिर, मुंबई", "શ્રી સિદ્ધિવિનાયક મંદિર, મુંબઈ"],
    deity: ["Lord Ganesha (Siddhivinayak)", "भगवान गणेश (सिद्धिविनायक)", "ભગવાન ગણેશ (સિદ્ધિવિનાયક)"],
    state: "maharashtra",
    city: ["Mumbai (Prabhadevi)", "मुंबई (प्रभादेवी)", "મુંબઈ (પ્રભાદેવી)"],
    coords: [19.0169, 72.83],
    short: [
      "Siddhivinayak in Prabhadevi is one of Mumbai's best-known Ganesha temples.",
      "प्रभादेवी का सिद्धिविनायक मुंबई के सबसे प्रसिद्ध गणेश मंदिरों में से एक है।",
      "પ્રભાદેવીનું સિદ્ધિવિનાયક મુંબઈના સૌથી જાણીતા ગણેશ મંદિરોમાંનું એક છે.",
    ],
    overview: [
      "The temple draws devotees from all walks of life, with especially heavy crowds on Tuesdays, regarded as Ganesha's day. The Ganesha idol is notable for its trunk turning to the right and for a depiction of Riddhi and Siddhi at its sides.",
      "मंदिर में हर वर्ग के भक्त आते हैं, विशेषकर मंगलवार को, जिसे गणेश का दिन माना जाता है, बहुत भीड़ रहती है। गणेश प्रतिमा की सूँड दाहिनी ओर मुड़ी है और दोनों ओर रिद्धि-सिद्धि का अंकन है।",
      "મંદિરમાં દરેક વર્ગના ભક્તો આવે છે, ખાસ કરીને મંગળવારે, જેને ગણેશનો દિવસ ગણાય છે, ખૂબ ભીડ રહે છે. ગણેશ પ્રતિમાની સૂંઢ જમણી તરફ વળેલી છે અને બંને બાજુ રિદ્ધિ-સિદ્ધિનું ચિત્રણ છે.",
    ],
    history:
      "The temple's origins go back to an earlier modest shrine, and the present multi-storey structure is a modern reconstruction. Exact dates are not stated here.",
    sig: "A right-trunked ('Siddhi') Ganesha is regarded in tradition as powerful and strict in observance, and devotees seek success and the removal of obstacles.",
    architecture:
      "A contemporary temple with a gold-plated central dome, carved wooden doors depicting the Ashtavinayaka and a spacious sanctum accessible from multiple levels.",
    mythology:
      "Ganesha is revered as Vighnaharta, the remover of obstacles, and is invoked before beginning any new venture in Hindu practice.",
    festivals: [
      ["Ganesh Chaturthi", "Angarki Chaturthi", "Sankashti Chaturthi"],
      ["गणेश चतुर्थी", "अंगारकी चतुर्थी", "संकष्टी चतुर्थी"],
      ["ગણેશ ચતુર્થી", "અંગારકી ચતુર્થી", "સંકષ્ટી ચતુર્થી"],
    ],
    related: ["siddhi-vinayak-mumbai", "dagdusheth"],
    notes: "A separate 'ganesh' category page (siddhi-vinayak-mumbai) offers the Ganesha-tradition perspective on the same temple.",
    featured: true,
  }),

  ct("famous", ["famous"], {
    slug: "shirdi-sai",
    name: ["Shirdi Sai Baba Temple (Samadhi Mandir)", "शिरडी साईं बाबा मंदिर (समाधि मंदिर)", "શિરડી સાંઈ બાબા મંદિર (સમાધિ મંદિર)"],
    deity: ["Sri Sai Baba of Shirdi", "श्री शिरडी साईं बाबा", "શ્રી શિરડી સાંઈ બાબા"],
    state: "maharashtra",
    city: ["Shirdi", "शिरडी", "શિરડી"],
    coords: [19.7669, 74.4767],
    short: [
      "Shirdi is the town of Sai Baba, a saint revered by Hindus, Muslims and many others.",
      "शिरडी साईं बाबा की नगरी है, जिन्हें हिंदू, मुस्लिम और अनेक अन्य श्रद्धालु पूजते हैं।",
      "શિરડી સાંઈ બાબાની નગરી છે, જેમને હિંદુ, મુસ્લિમ અને અનેક અન્ય શ્રદ્ધાળુઓ પૂજે છે.",
    ],
    overview: [
      "The Samadhi Mandir and related sites such as Dwarkamai and Chavadi form the heart of Shirdi pilgrimage, managed by the Shri Saibaba Sansthan Trust. Online darshan and aarti passes are commonly used to manage crowds; verify procedures with the trust.",
      "समाधि मंदिर और द्वारकामाई, चावड़ी जैसे संबद्ध स्थल शिरडी तीर्थ के केंद्र हैं, जिनका प्रबंधन श्री साईबाबा संस्थान ट्रस्ट करता है। भीड़ प्रबंधन के लिए ऑनलाइन दर्शन और आरती पास आम हैं; प्रक्रिया ट्रस्ट से सत्यापित करें।",
      "સમાધિ મંદિર અને દ્વારકામાઈ, ચાવડી જેવા સંબંધિત સ્થળો શિરડી તીર્થનું કેન્દ્ર છે, જેનું સંચાલન શ્રી સાંઈબાબા સંસ્થાન ટ્રસ્ટ કરે છે. ભીડ વ્યવસ્થા માટે ઓનલાઈન દર્શન અને આરતી પાસ સામાન્ય છે; પ્રક્રિયા ટ્રસ્ટ પાસેથી ચકાસો.",
    ],
    history:
      "Sai Baba is understood in common accounts to have lived in Shirdi in the 19th and early 20th centuries. Details of his early life are uncertain, and the Samadhi Mandir developed after his passing. Exact dates are not stated here.",
    sig: "Sai Baba's teachings of faith (shraddha) and patience (saburi), and his emphasis on religious harmony, give Shirdi a distinctive inclusive character.",
    architecture:
      "The Samadhi Mandir is a white marble complex housing a marble statue of Sai Baba over his samadhi, with queue complexes and additional shrines nearby.",
    mythology:
      "Rather than classical mythology, Shirdi is known for devotional narratives about Sai Baba's miracles and teachings, and for his sayings such as 'Sabka Malik Ek'.",
    festivals: [
      ["Guru Purnima", "Ram Navami", "Vijayadashami (Punyatithi observance)"],
      ["गुरु पूर्णिमा", "रामनवमी", "विजयादशमी (पुण्यतिथि समारोह)"],
      ["ગુરુ પૂર્ણિમા", "રામનવમી", "વિજયાદશમી (પુણ્યતિથિ ઉજવણી)"],
    ],
    related: ["sai-baba-shirdi", "trimbakeshwar"],
    notes: "A separate 'other' page (sai-baba-shirdi) offers a more teaching-focused perspective on Shirdi. Sai Baba is a syncretic saint revered across faith traditions.",
    featured: true,
  }),

  ct("famous", ["famous", "vishnu"], {
    slug: "jagannath-puri",
    name: ["Jagannath Puri — Visitor's Guide", "जगन्नाथ पुरी — यात्री मार्गदर्शिका", "જગન્નાથ પુરી — પ્રવાસી માર્ગદર્શિકા"],
    deity: ["Lord Jagannath", "भगवान जगन्नाथ", "ભગવાન જગન્નાથ"],
    state: "odisha",
    city: ["Puri", "पुरी", "પુરી"],
    coords: [19.8048, 85.818],
    short: [
      "A visitor's guide to Puri, famed for the Jagannath Temple, Rath Yatra and Mahaprasad.",
      "पुरी की यात्रा के लिए मार्गदर्शिका, जो जगन्नाथ मंदिर, रथ यात्रा और महाप्रसाद के लिए प्रसिद्ध है।",
      "પુરીની મુસાફરી માટે માર્ગદર્શિકા, જે જગન્નાથ મંદિર, રથયાત્રા અને મહાપ્રસાદ માટે પ્રસિદ્ધ છે.",
    ],
    overview: [
      "This page covers Puri for general travellers, from the temple precinct to the Grand Road, sea beach and local food culture. Entry to the temple is governed by long-standing regulations; visitors should consult the temple administration for current rules.",
      "यह पृष्ठ सामान्य यात्रियों के लिए पुरी का परिचय देता है — मंदिर परिसर से लेकर ग्रैंड रोड, समुद्र तट और स्थानीय खान-पान तक। मंदिर में प्रवेश दीर्घकालिक नियमों से संचालित है; वर्तमान नियम मंदिर प्रशासन से जानें।",
      "આ પૃષ્ઠ સામાન્ય પ્રવાસીઓ માટે પુરીનો પરિચય આપે છે — મંદિર પરિસરથી ગ્રાન્ડ રોડ, દરિયાકિનારો અને સ્થાનિક ખાનપાન સુધી. મંદિરમાં પ્રવેશ લાંબા સમયના નિયમોથી ચાલે છે; વર્તમાન નિયમો મંદિર વહીવટ પાસેથી જાણો.",
    ],
    history:
      "See the Char Dham page for a fuller account. The Jagannath tradition is rooted in Odisha's long Vaishnava heritage and developed under successive royal patronages.",
    sig: "Puri is among the holiest pilgrimage towns of Hinduism and a member of the Char Dham, valued for the open-hearted tradition of Mahaprasad and the festival of Rath Yatra.",
    architecture:
      "The temple follows the Kalinga style with a towering curvilinear spire and multiple halls within walled enclosures; the Grand Road leads to it.",
    mythology:
      "Jagannath, 'Lord of the Universe', is worshipped with Balabhadra and Subhadra; stories surrounding the unfinished wooden images are central to Puri's lore.",
    festivals: [
      ["Rath Yatra", "Snana Yatra", "Chandan Yatra"],
      ["रथ यात्रा", "स्नान यात्रा", "चंदन यात्रा"],
      ["રથયાત્રા", "સ્નાન યાત્રા", "ચંદન યાત્રા"],
    ],
    related: ["puri", "vimla", "konark-sun"],
    notes: "This is a visitor's-guide page. The main Char Dham page for Puri is 'puri' under the Char Dham route.",
    featured: true,
  }),

  ct("famous", ["famous", "devi"], {
    slug: "meenakshi-amman",
    name: ["Meenakshi Amman Temple, Madurai", "मीनाक्षी अम्मन मंदिर, मदुरै", "મીનાક્ષી અમ્મન મંદિર, મદુરૈ"],
    deity: ["Goddess Meenakshi and Lord Sundareswarar", "देवी मीनाक्षी और भगवान सुंदरेश्वर", "દેવી મીનાક્ષી અને ભગવાન સુંદરેશ્વર"],
    state: "tamilNadu",
    city: ["Madurai", "मदुरै", "મદુરૈ"],
    coords: [9.9195, 78.1193],
    short: [
      "Madurai's Meenakshi Amman Temple is a landmark of Dravidian architecture with colourful towering gopurams.",
      "मदुरै का मीनाक्षी अम्मन मंदिर रंगीन ऊँचे गोपुरमों वाला द्रविड़ वास्तुकला का प्रतिमान है।",
      "મદુરૈનું મીનાક્ષી અમ્મન મંદિર રંગબેરંગી ઊંચા ગોપુરમ ધરાવતું દ્રવિડ સ્થાપત્યનું પ્રતિક છે.",
    ],
    overview: [
      "The temple is the beating heart of Madurai, with its streets laid out around it. The Thousand-Pillar Hall, the Potramarai Kulam tank and the nightly Palliyarai ritual are among its highlights. Non-Hindu visitors should check current rules about access to inner sanctums.",
      "मंदिर मदुरै का हृदय है, जिसके चारों ओर नगर की गलियाँ बसी हैं। सहस्र स्तंभ मंडप, पोट्रामरै कुलम सरोवर और रात्रि की पल्लियरै पूजा इसके मुख्य आकर्षण हैं। गर्भगृह में प्रवेश के वर्तमान नियम जाँच लें।",
      "મંદિર મદુરૈનું હૃદય છે, જેની આસપાસ શહેરની ગલીઓ વસેલી છે. સહસ્ત્ર સ્તંભ મંડપ, પોટ્રામરૈ કુલમ સરોવર અને રાત્રિની પલ્લિયરૈ પૂજા તેના મુખ્ય આકર્ષણો છે. ગર્ભગૃહમાં પ્રવેશના વર્તમાન નિયમો ચકાસો.",
    ],
    history:
      "The temple is of ancient origin, with its present form largely attributed to the Nayak-period expansion in the 16th–17th centuries after earlier destruction and rebuilding. Exact dates are not stated here.",
    sig: "Meenakshi, a form of Parvati, is Madurai's sovereign Goddess, and the divine wedding with Sundareswarar (Shiva) is celebrated as a major annual festival.",
    architecture:
      "Fourteen towering gopurams, richly painted with thousands of figures, surround several concentric enclosures with the Hall of a Thousand Pillars and the golden-lotus tank.",
    mythology:
      "A popular story tells of Meenakshi, a warrior princess of the Pandya line who was born with three breasts; when she met Shiva, the extra breast vanished and the two were married.",
    festivals: [
      ["Chithirai Thiruvizha (Meenakshi Thirukalyanam)", "Navaratri", "Aavani Moola Festival"],
      ["चित्तिरै तिरुविळा (मीनाक्षी तिरुकल्याणम)", "नवरात्रि", "आवणि मूल उत्सव"],
      ["ચિત્તિરૈ તિરુવિળા (મીનાક્ષી તિરુકલ્યાણમ)", "નવરાત્રિ", "આવણિ મૂલ ઉત્સવ"],
    ],
    related: ["madurai-meenakshi", "rameshwaram"],
    notes: "See the Shakti Peetha page 'madurai-meenakshi' for the Peetha-tradition view of the same Goddess.",
    featured: true,
  }),

  ct("famous", ["famous"], {
    slug: "akshardham-delhi",
    name: ["Swaminarayan Akshardham, Delhi", "स्वामीनारायण अक्षरधाम, दिल्ली", "સ્વામિનારાયણ અક્ષરધામ, દિલ્હી"],
    deity: ["Bhagwan Swaminarayan", "भगवान स्वामीनारायण", "ભગવાન સ્વામિનારાયણ"],
    state: "delhi",
    city: ["New Delhi", "नई दिल्ली", "નવી દિલ્હી"],
    coords: [28.6127, 77.2773],
    short: [
      "Akshardham is a modern temple complex in Delhi celebrating Indian culture and the Swaminarayan tradition.",
      "अक्षरधाम दिल्ली का आधुनिक मंदिर परिसर है जो भारतीय संस्कृति और स्वामीनारायण परंपरा का उत्सव है।",
      "અક્ષરધામ દિલ્હીનું આધુનિક મંદિર સંકુલ છે જે ભારતીય સંસ્કૃતિ અને સ્વામિનારાયણ પરંપરાની ઉજવણી છે.",
    ],
    overview: [
      "The complex built by BAPS combines a monumental stone temple with exhibitions, a musical fountain show and gardens. Security checks are strict and mobile phones, cameras and certain items are generally not allowed inside; verify rules before visiting.",
      "BAPS द्वारा निर्मित परिसर में विशाल पत्थर के मंदिर के साथ प्रदर्शनियाँ, संगीतमय फव्वारा शो और उद्यान हैं। सुरक्षा जाँच सख़्त है और मोबाइल, कैमरे आदि सामान्यतः भीतर वर्जित हैं; जाने से पहले नियम जाँच लें।",
      "BAPS દ્વારા નિર્મિત સંકુલમાં ભવ્ય પથ્થરના મંદિર સાથે પ્રદર્શનો, સંગીતમય ફુવારા શો અને બગીચા છે. સુરક્ષા તપાસ કડક છે અને મોબાઈલ, કૅમેરા વગેરે સામાન્ય રીતે અંદર પ્રતિબંધિત છે; જતાં પહેલાં નિયમો ચકાસો.",
    ],
    history:
      "Akshardham Delhi is a modern complex that opened in the early 21st century, built with the help of thousands of artisans and volunteers according to its organisers.",
    sig: "The complex is an important centre for devotees of the Swaminarayan tradition and a major cultural attraction in the capital.",
    architecture:
      "A pink sandstone and white marble central monument with intricate carvings, hundreds of sculpted pillars, elephants carved around its base, and a large enclosing garden.",
    mythology:
      "It is not tied to classical temple mythology but to the life and teachings of Bhagwan Swaminarayan, depicted in the exhibitions.",
    festivals: [
      ["Swaminarayan Jayanti", "Diwali and Annakut", "Guru Purnima"],
      ["स्वामीनारायण जयंती", "दीपावली और अन्नकूट", "गुरु पूर्णिमा"],
      ["સ્વામિનારાયણ જયંતી", "દિવાળી અને અન્નકૂટ", "ગુરુ પૂર્ણિમા"],
    ],
    best: [
      "Winter months are pleasant; visit on weekdays to avoid crowds and check which days the complex is closed.",
      "सर्दियों के महीने सुखद होते हैं; भीड़ से बचने के लिए कार्यदिवसों में जाएँ और बंद रहने के दिनों की जाँच करें।",
      "શિયાળાના મહિના સુખદ હોય છે; ભીડથી બચવા કામકાજના દિવસોમાં જાઓ અને બંધ રહેવાના દિવસો ચકાસો.",
    ],
  }),

  ct("famous", ["famous", "vishnu"], {
    slug: "iskcon-vrindavan",
    name: ["ISKCON Krishna Balaram Mandir, Vrindavan", "इस्कॉन कृष्ण बलराम मंदिर, वृंदावन", "ઇસ્કોન કૃષ્ણ બલરામ મંદિર, વૃંદાવન"],
    deity: ["Sri Krishna and Balarama", "श्री कृष्ण और बलराम", "શ્રી કૃષ્ણ અને બલરામ"],
    state: "uttarPradesh",
    city: ["Vrindavan (Mathura)", "वृंदावन (मथुरा)", "વૃંદાવન (મથુરા)"],
    short: [
      "ISKCON's Krishna Balaram Mandir in Vrindavan is a widely visited centre of Gaudiya Vaishnava devotion.",
      "वृंदावन में इस्कॉन का कृष्ण बलराम मंदिर गौड़ीय वैष्णव भक्ति का व्यापक रूप से दर्शनीय केंद्र है।",
      "વૃંદાવનમાં ઇસ્કોનનું કૃષ્ણ બલરામ મંદિર ગૌડીય વૈષ્ણવ ભક્તિનું વ્યાપક રીતે દર્શનીય કેન્દ્ર છે.",
    ],
    overview: [
      "The temple is known for lively kirtan, clean surroundings and the samadhi shrine of ISKCON's founder, A.C. Bhaktivedanta Swami Prabhupada. Visitors can join aarti and chanting sessions, and many pilgrims include it in their Braj Bhumi tour.",
      "यह मंदिर जीवंत कीर्तन, स्वच्छ परिसर और इस्कॉन के संस्थापक ए.सी. भक्तिवेदांत स्वामी प्रभुपाद के समाधि मंदिर के लिए जाना जाता है। आगंतुक आरती और कीर्तन में सम्मिलित हो सकते हैं और अनेक तीर्थयात्री इसे ब्रज भूमि यात्रा में शामिल करते हैं।",
      "આ મંદિર જીવંત કીર્તન, સ્વચ્છ પરિસર અને ઇસ્કોનના સ્થાપક એ.સી. ભક્તિવેદાંત સ્વામી પ્રભુપાદના સમાધિ મંદિર માટે જાણીતું છે. મુલાકાતીઓ આરતી અને કીર્તનમાં જોડાઈ શકે છે અને અનેક તીર્થયાત્રીઓ તેને વ્રજ ભૂમિ યાત્રામાં સામેલ કરે છે.",
    ],
    history:
      "The temple was established in the 20th century by ISKCON as part of its global movement in the Gaudiya Vaishnava tradition. Exact dates are not stated here.",
    sig: "It represents the modern global spread of Krishna bhakti rooted in the Chaitanya Mahaprabhu tradition and offers a welcoming entry point for international devotees.",
    architecture:
      "A white marble temple with ornate interiors, a main altar with Krishna-Balarama, Radha-Shyamasundar and Gaura-Nitai deities, and a courtyard for kirtan.",
    mythology:
      "Vrindavan is the setting of Krishna's youthful pastimes in the Puranas, and the temple's worship echoes those stories with Rasa Lila and festival observances.",
    festivals: [
      ["Janmashtami", "Radhashtami", "Gaura Purnima", "Kartik Damodar month"],
      ["जन्माष्टमी", "राधाष्टमी", "गौर पूर्णिमा", "कार्तिक दामोदर मास"],
      ["જન્માષ્ટમી", "રાધાષ્ટમી", "ગૌર પૂર્ણિમા", "કારતક દામોદર માસ"],
    ],
    related: ["banke-bihari", "prem-mandir", "iskcon-bangalore"],
  }),

  ct("famous", ["famous", "vishnu"], {
    slug: "banke-bihari",
    name: ["Banke Bihari Temple, Vrindavan", "बाँके बिहारी मंदिर, वृंदावन", "બાંકે બિહારી મંદિર, વૃંદાવન"],
    deity: ["Lord Krishna (Banke Bihari)", "भगवान कृष्ण (बाँके बिहारी)", "ભગવાન કૃષ્ણ (બાંકે બિહારી)"],
    state: "uttarPradesh",
    city: ["Vrindavan (Mathura)", "वृंदावन (मथुरा)", "વૃંદાવન (મથુરા)"],
    short: [
      "Banke Bihari is one of the most beloved Krishna temples in Vrindavan, known for its curtained darshan tradition.",
      "बाँके बिहारी वृंदावन के सबसे प्रिय कृष्ण मंदिरों में से एक है, जो परदे वाली दर्शन परंपरा के लिए जाना जाता है।",
      "બાંકે બિહારી વૃંદાવનના સૌથી પ્રિય કૃષ્ણ મંદિરોમાંનું એક છે, જે પડદા સાથેની દર્શન પરંપરા માટે જાણીતું છે.",
    ],
    overview: [
      "The temple lies in the narrow lanes of old Vrindavan and is famous for its custom of drawing a curtain periodically during darshan. The lanes get extremely crowded, so visitors should follow crowd management advice and officials' guidance.",
      "यह मंदिर पुराने वृंदावन की संकरी गलियों में है और दर्शन के दौरान समय-समय पर परदा डालने की परंपरा के लिए प्रसिद्ध है। गलियाँ अत्यंत भीड़भरी रहती हैं, इसलिए आगंतुकों को भीड़ प्रबंधन संबंधी सलाह और अधिकारियों के निर्देश मानने चाहिए।",
      "આ મંદિર જૂના વૃંદાવનની સાંકડી ગલીઓમાં આવેલું છે અને દર્શન દરમિયાન સમયાંતરે પડદો નાખવાની પરંપરા માટે પ્રસિદ્ધ છે. ગલીઓ અત્યંત ભીડવાળી રહે છે, તેથી મુલાકાતીઓએ ભીડ વ્યવસ્થાની સલાહ અને અધિકારીઓના માર્ગદર્શનનું પાલન કરવું જોઈએ.",
    ],
    history:
      "Tradition associates the Banke Bihari image with the musician-saint Swami Haridas of the Haridasi tradition, and the present temple structure is generally described as a 19th-century construction. Exact dates are not stated here.",
    sig: "Banke Bihari is regarded as the embodiment of Krishna and Radha together, worshipped with intimate, child-like devotion according to the Haridasi tradition.",
    architecture:
      "A Rajasthani-influenced temple with arched windows, carved pillars and a sanctum approached by a narrow courtyard.",
    mythology:
      "A familiar tale says that Banke Bihari's gaze so overwhelmed devotees that the curtain custom began, so that they would not lose themselves in his eyes.",
    festivals: [
      ["Janmashtami", "Holi (Phoolon ki Holi)", "Akshaya Tritiya (Charan Darshan)"],
      ["जन्माष्टमी", "होली (फूलों की होली)", "अक्षय तृतीया (चरण दर्शन)"],
      ["જન્માષ્ટમી", "હોળી (ફૂલોની હોળી)", "અક્ષય તૃતીયા (ચરણ દર્શન)"],
    ],
    related: ["iskcon-vrindavan", "prem-mandir"],
  }),

  ct("famous", ["famous", "vishnu"], {
    slug: "prem-mandir",
    name: ["Prem Mandir, Vrindavan", "प्रेम मंदिर, वृंदावन", "પ્રેમ મંદિર, વૃંદાવન"],
    deity: ["Radha-Krishna and Sita-Ram", "राधा-कृष्ण और सीता-राम", "રાધા-કૃષ્ણ અને સીતા-રામ"],
    state: "uttarPradesh",
    city: ["Vrindavan (Mathura)", "वृंदावन (मथुरा)", "વૃંદાવન (મથુરા)"],
    short: [
      "Prem Mandir is a modern white marble temple in Vrindavan, famous for its evening illuminations.",
      "प्रेम मंदिर वृंदावन का आधुनिक श्वेत संगमरमर का मंदिर है, जो संध्या की रोशनी के लिए प्रसिद्ध है।",
      "પ્રેમ મંદિર વૃંદાવનનું આધુનિક શ્વેત આરસનું મંદિર છે, જે સાંજની રોશની માટે પ્રસિદ્ધ છે.",
    ],
    overview: [
      "Opened in the 2010s under the guidance of Jagadguru Kripalu Maharaj's spiritual mission, the temple features carvings of scenes from Krishna's life. Evenings bring colourful lights and musical fountain displays to the gardens.",
      "2010 के दशक में जगद्गुरु कृपालु महाराज के आध्यात्मिक मिशन के मार्गदर्शन में खुले इस मंदिर में कृष्ण-लीला के दृश्य उत्कीर्ण हैं। संध्या को उद्यानों में रंगीन रोशनी और संगीतमय फव्वारे आकर्षण होते हैं।",
      "2010ના દાયકામાં જગદ્ગુરુ કૃપાલુ મહારાજના આધ્યાત્મિક મિશનના માર્ગદર્શનમાં ખુલેલા આ મંદિરમાં કૃષ્ણ-લીલાના દૃશ્યો કોતરેલા છે. સાંજે બગીચાઓમાં રંગીન રોશની અને સંગીતમય ફુવારા આકર્ષણ બને છે.",
    ],
    history:
      "Prem Mandir is a modern temple of the early 21st century, completed over several years by the Jagadguru Kripalu Parishat. It reflects contemporary devotional architecture rather than ancient history.",
    sig: "The temple promotes devotion (prem bhakti) to Radha-Krishna and Sita-Ram and welcomes visitors who come for its serene setting and religious art.",
    architecture:
      "Italian marble construction with finely carved panels, sculpted friezes of Krishna's leelas, and gardens with themed installations.",
    mythology:
      "Carved panels narrate familiar stories such as Govardhan Leela, Kaliya Daman and Rasa Lila from the Bhagavata tradition.",
    festivals: [
      ["Janmashtami", "Radhashtami", "Holi"],
      ["जन्माष्टमी", "राधाष्टमी", "होली"],
      ["જન્માષ્ટમી", "રાધાષ્ટમી", "હોળી"],
    ],
    related: ["banke-bihari", "iskcon-vrindavan"],
  }),
];

/* ----------------------------------------------------------------- ancient */

export const ancientTemples: Temple[] = [
  ct("ancient", ["ancient", "other"], {
    slug: "konark-sun",
    name: ["Konark Sun Temple", "कोणार्क सूर्य मंदिर", "કોણાર્ક સૂર્ય મંદિર"],
    deity: ["Surya (Sun god)", "सूर्य देव", "સૂર્ય દેવ"],
    state: "odisha",
    city: ["Konark", "कोणार्क", "કોણાર્ક"],
    coords: [19.8876, 86.0945],
    short: [
      "Konark's Sun Temple is a UNESCO-listed monument shaped as a colossal stone chariot of the Sun god.",
      "कोणार्क का सूर्य मंदिर यूनेस्को सूचीबद्ध स्मारक है, जिसकी रचना सूर्य देव के विशाल पाषाण रथ जैसी है।",
      "કોણાર્કનું સૂર્ય મંદિર યુનેસ્કો-સૂચિબદ્ધ સ્મારક છે, જેની રચના સૂર્ય દેવના વિશાળ પથ્થરના રથ જેવી છે.",
    ],
    overview: [
      "The temple is conceived as the Sun's chariot with twelve pairs of ornately carved stone wheels and a team of horses. Today it is largely a protected monument rather than an active place of worship, and the Konark Dance Festival adds to its cultural life.",
      "मंदिर की संकल्पना सूर्य के रथ के रूप में की गई है, जिसमें बारह जोड़ी अलंकृत पाषाण पहिये और अश्व हैं। आज यह मुख्यतः संरक्षित स्मारक है, सक्रिय पूजा-स्थल नहीं, और कोणार्क नृत्य महोत्सव इसकी सांस्कृतिक पहचान बढ़ाता है।",
      "મંદિરની કલ્પના સૂર્યના રથ તરીકે કરવામાં આવી છે, જેમાં બાર જોડી શણગારેલાં પથ્થરના પૈડાં અને અશ્વો છે. આજે તે મુખ્યત્વે સંરક્ષિત સ્મારક છે, સક્રિય પૂજાસ્થળ નથી, અને કોણાર્ક નૃત્ય મહોત્સવ તેની સાંસ્કૃતિક ઓળખ વધારે છે.",
    ],
    history:
      "The temple is commonly attributed to the Eastern Ganga dynasty and dated to around the 13th century. Parts of the structure collapsed over time, and conservation efforts continue.",
    sig: "A major Sun temple in the Surya-worship tradition and an outstanding example of Kalinga temple architecture, valued today both as a heritage site and as a symbol of Odisha's artistic achievement.",
    architecture:
      "The remaining structure includes the Jagamohana (assembly hall), the Natamandira and the sculpted wheels, which also function as sundials. Rich erotic and floral sculpture, musicians and mythical animals cover the walls.",
    mythology:
      "In Puranic lore, the Samba Purana tells of Krishna's son Samba who was cured of leprosy after worshipping the Sun, which is linked with Sun temples including Konark and other sites.",
    festivals: [
      ["Konark Dance Festival", "Magha Saptami (Chandrabhaga Mela)"],
      ["कोणार्क नृत्य महोत्सव", "माघ सप्तमी (चंद्रभागा मेला)"],
      ["કોણાર્ક નૃત્ય મહોત્સવ", "માઘ સપ્તમી (ચંદ્રભાગા મેળો)"],
    ],
    related: ["modhera-sun", "puri", "lingaraja"],
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Medieval (Eastern Ganga period)", "मध्यकालीन (पूर्वी गंग काल)", "મધ્યકાલીન (પૂર્વીય ગંગ કાળ)"],
    featured: true,
  }),

  ct("ancient", ["ancient", "shiva"], {
    slug: "khajuraho-kandariya",
    name: ["Kandariya Mahadeva Temple, Khajuraho", "कंदरिया महादेव मंदिर, खजुराहो", "કંદરિયા મહાદેવ મંદિર, ખજુરાહો"],
    deity: ["Lord Shiva (Mahadeva)", "भगवान शिव (महादेव)", "ભગવાન શિવ (મહાદેવ)"],
    state: "madhyaPradesh",
    city: ["Khajuraho", "खजुराहो", "ખજુરાહો"],
    coords: [24.8518, 79.9199],
    short: [
      "Kandariya Mahadeva is the largest and most elaborate temple of the UNESCO-listed Khajuraho group.",
      "कंदरिया महादेव यूनेस्को सूचीबद्ध खजुराहो समूह का सबसे बड़ा और सबसे अलंकृत मंदिर है।",
      "કંદરિયા મહાદેવ યુનેસ્કો-સૂચિબદ્ધ ખજુરાહો સમૂહનું સૌથી મોટું અને સૌથી શણગારેલું મંદિર છે.",
    ],
    overview: [
      "Rising on a high platform, the temple's towering shikhara is meant to evoke the Himalayan peak Mount Kailash. Its sculpture covers a wide range of life — deities, celestial maidens, musicians and couples — reflecting the broad worldview of the Chandela artisans.",
      "ऊँचे चबूतरे पर उठा मंदिर का शिखर कैलाश पर्वत की स्मृति जगाने के लिए बना है। इसकी मूर्तियाँ जीवन के व्यापक रूप — देवता, अप्सराएँ, वादक और युगल — दर्शाती हैं, जो चंदेल शिल्पकारों की विशाल दृष्टि को प्रकट करता है।",
      "ઊંચા ચબૂતરા પર ઊભેલું મંદિરનું શિખર કૈલાસ પર્વતનું સ્મરણ કરાવવા બનાવાયું છે. તેની મૂર્તિઓ જીવનના વ્યાપક રૂપ — દેવતાઓ, અપ્સરાઓ, વાદકો અને યુગલો — દર્શાવે છે, જે ચંદેલ કારીગરોની વિશાળ દૃષ્ટિ પ્રગટ કરે છે.",
    ],
    history:
      "The Khajuraho temples are generally attributed to the Chandela dynasty and dated to between the 10th and 12th centuries. Kandariya Mahadeva is dated to around the 11th century.",
    sig: "A masterpiece of Nagara architecture and Shaiva devotion, and a centre of study for Indian temple art, with the Mahadeva lingam still enshrined in the sanctum.",
    architecture:
      "A Panchayatana-influenced layout with an entrance porch, assembly hall and sanctum; its main shikhara is surrounded by many smaller spires, creating a mountain-like silhouette.",
    mythology:
      "The temple is dedicated to Shiva as Mahadeva; its sculptures include mythological scenes and Shaiva iconography alongside depictions of everyday and courtly life.",
    festivals: [
      ["Khajuraho Dance Festival", "Maha Shivaratri"],
      ["खजुराहो नृत्य महोत्सव", "महाशिवरात्रि"],
      ["ખજુરાહો નૃત્ય મહોત્સવ", "મહાશિવરાત્રિ"],
    ],
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Medieval (Chandela period)", "मध्यकालीन (चंदेल काल)", "મધ્યકાલીન (ચંદેલ કાળ)"],
    featured: true,
  }),

  ct("ancient", ["ancient", "shiva"], {
    slug: "brihadeeswarar",
    name: ["Brihadeeswarar Temple, Thanjavur", "बृहदीश्वर मंदिर, तंजावुर", "બૃહદીશ્વર મંદિર, તંજાવુર"],
    deity: ["Lord Shiva (Brihadeeswarar)", "भगवान शिव (बृहदीश्वर)", "ભગવાન શિવ (બૃહદીશ્વર)"],
    state: "tamilNadu",
    city: ["Thanjavur", "तंजावुर", "તંજાવુર"],
    coords: [10.7828, 79.1318],
    short: [
      "The Chola-era Brihadeeswarar Temple in Thanjavur is a UNESCO World Heritage monument with a soaring granite vimana.",
      "तंजावुर का चोलकालीन बृहदीश्वर मंदिर यूनेस्को विश्व धरोहर स्मारक है, जिसका विमान ग्रेनाइट से ऊँचा उठा है।",
      "તંજાવુરનું ચોળકાલીન બૃહદીશ્વર મંદિર યુનેસ્કો વિશ્વ ધરોહર સ્મારક છે, જેનું વિમાન ગ્રેનાઇટથી ઊંચું ઊઠે છે.",
    ],
    overview: [
      "Part of the 'Great Living Chola Temples' inscribed by UNESCO, the temple is still an active place of worship. Its vimana rises in multiple tiers and is crowned with a monolithic stone capstone, while a large Nandi faces the sanctum.",
      "यूनेस्को द्वारा सूचीबद्ध 'महान जीवंत चोल मंदिरों' का हिस्सा यह मंदिर आज भी सक्रिय पूजा-स्थल है। इसका विमान कई स्तरों में उठता है और एक एकाश्म पत्थर के शीर्ष से मंडित है, जबकि विशाल नंदी गर्भगृह के सम्मुख है।",
      "યુનેસ્કો દ્વારા સૂચિબદ્ધ 'મહાન જીવંત ચોળ મંદિરો'નો ભાગ આ મંદિર આજે પણ સક્રિય પૂજાસ્થળ છે. તેનું વિમાન અનેક સ્તરોમાં ઊંચું જાય છે અને એકાશ્મ પથ્થરના શિખરથી શોભે છે, જ્યારે વિશાળ નંદી ગર્ભગૃહ સામે છે.",
    ],
    history:
      "The temple was built during the reign of the Chola king Rajaraja I, in the early 11th century according to scholarly consensus. Temple inscriptions record gifts and administration in detail.",
    sig: "A landmark of Shaiva devotion and Chola power, it remains central to the cultural identity of Thanjavur and Tamil temple tradition.",
    architecture:
      "A mostly granite temple with a 13-tier vimana, a very large Nandi monolith, and extensive Chola-period murals and sculpture in its corridors.",
    mythology:
      "The temple is dedicated to Shiva as Peruvudaiyar; its sculptures and murals depict Shaiva myths including Shiva's dance, Tripurantaka and Nayanar saints.",
    festivals: [
      ["Maha Shivaratri", "Aippasi Annabhishekam", "Natyanjali Dance Festival"],
      ["महाशिवरात्रि", "ऐप्पसी अन्नाभिषेकम", "नाट्यांजलि नृत्य उत्सव"],
      ["મહાશિવરાત્રિ", "ઐપ્પસી અન્નાભિષેકમ", "નાટ્યાંજલિ નૃત્ય ઉત્સવ"],
    ],
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Medieval (Chola period)", "मध्यकालीन (चोल काल)", "મધ્યકાલીન (ચોળ કાળ)"],
    featured: true,
  }),

  ct("ancient", ["ancient", "other"], {
    slug: "shore-temple-mahabalipuram",
    name: ["Shore Temple, Mahabalipuram", "शोर मंदिर, महाबलीपुरम", "શોર મંદિર, મહાબલીપુરમ"],
    deity: ["Lord Shiva and Lord Vishnu (shrines)", "भगवान शिव और भगवान विष्णु (मंदिर)", "ભગવાન શિવ અને ભગવાન વિષ્ણુ (મંદિરો)"],
    state: "tamilNadu",
    city: ["Mahabalipuram (Mamallapuram)", "महाबलीपुरम (ममल्लपुरम)", "મહાબલીપુરમ (મમલ્લપુરમ)"],
    coords: [12.6165, 80.199],
    short: [
      "The Shore Temple at Mahabalipuram is a Pallava-era structural temple standing beside the Bay of Bengal.",
      "महाबलीपुरम का शोर मंदिर बंगाल की खाड़ी के किनारे खड़ा पल्लव-कालीन संरचनात्मक मंदिर है।",
      "મહાબલીપુરમનું શોર મંદિર બંગાળની ખાડી કિનારે ઊભેલું પલ્લવ-કાલીન બાંધેલું મંદિર છે.",
    ],
    overview: [
      "Part of the UNESCO-listed Group of Monuments at Mahabalipuram, the temple has two main shrines facing opposite directions with a smaller shrine between them. Wind and sea spray have weathered the granite, and conservation measures have been undertaken.",
      "यूनेस्को सूचीबद्ध महाबलीपुरम स्मारक समूह का भाग यह मंदिर दो मुख्य मंदिरों से बना है जो विपरीत दिशाओं में हैं, उनके बीच छोटा मंदिर है। हवा और समुद्री फुहार ने ग्रेनाइट को घिसाया है, और संरक्षण के उपाय किए गए हैं।",
      "યુનેસ્કો-સૂચિબદ્ધ મહાબલીપુરમ સ્મારક સમૂહનો ભાગ આ મંદિર વિરુદ્ધ દિશામાં બે મુખ્ય મંદિરો અને વચ્ચે નાનું મંદિર ધરાવે છે. પવન અને દરિયાઈ છાંટાથી ગ્રેનાઈટ ઘસાયો છે અને સંરક્ષણના પગલાં લેવાયા છે.",
    ],
    history:
      "The temple is generally attributed to the Pallava dynasty and dated to around the 8th century. It is among the earliest important structural stone temples in South India.",
    sig: "An important milestone in the evolution of Dravidian temple architecture, and a popular heritage destination on the Coromandel coast.",
    architecture:
      "A stepped pyramidal tower in granite, with guardian bulls (Nandi) along the boundary and sculpted panels of Shiva and Vishnu in their respective shrines.",
    mythology:
      "The shrines are associated with Shiva and with a reclining Vishnu (Anantashayana) icon; Mahabalipuram's sculptures also feature episodes from the Mahabharata and Puranic stories.",
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Early medieval (Pallava period)", "प्रारंभिक मध्यकाल (पल्लव काल)", "પ્રારંભિક મધ્યકાલ (પલ્લવ કાળ)"],
  }),

  ct("ancient", ["ancient", "other"], {
    slug: "modhera-sun",
    name: ["Modhera Sun Temple", "मोढेरा सूर्य मंदिर", "મોઢેરા સૂર્ય મંદિર"],
    deity: ["Surya (Sun god)", "सूर्य देव", "સૂર્ય દેવ"],
    state: "gujarat",
    city: ["Modhera (Mehsana)", "मोढेरा (मेहसाणा)", "મોઢેરા (મહેસાણા)"],
    coords: [23.5835, 72.133],
    short: [
      "Modhera's Sun Temple is a Solanki-era monument with a grand stepped tank and carved pillars.",
      "मोढेरा का सूर्य मंदिर सोलंकी कालीन स्मारक है, जिसमें भव्य सीढ़ीदार कुंड और नक्काशीदार स्तंभ हैं।",
      "મોઢેરાનું સૂર્ય મંદિર સોલંકી કાલીન સ્મારક છે, જેમાં ભવ્ય પગથિયાંવાળો કુંડ અને કોતરણીવાળા થાંભલા છે.",
    ],
    overview: [
      "The temple complex includes the Surya Kund tank with many small shrines on its steps, a pillared assembly hall (Sabha Mandap) and a sanctum aligned to receive the first rays of the sun on certain days. It is now a protected monument rather than an active temple.",
      "मंदिर परिसर में सूर्य कुंड, उसकी सीढ़ियों पर अनेक लघु मंदिर, स्तंभयुक्त सभा मंडप और ऐसा गर्भगृह है जो विशेष दिनों में सूर्य की पहली किरणें प्राप्त करने के लिए संरेखित है। यह अब सक्रिय मंदिर नहीं बल्कि संरक्षित स्मारक है।",
      "મંદિર સંકુલમાં સૂર્ય કુંડ, તેનાં પગથિયાં પર અનેક નાનાં મંદિરો, થાંભલાવાળો સભા મંડપ અને ચોક્કસ દિવસોએ સૂર્યની પ્રથમ કિરણો મેળવવા ગોઠવાયેલું ગર્ભગૃહ છે. તે હવે સક્રિય મંદિર નહીં પણ સંરક્ષિત સ્મારક છે.",
    ],
    history:
      "The temple is generally attributed to the Solanki (Chaulukya) dynasty and dated to around the early 11th century. Details of later damage and restoration are managed by the ASI.",
    sig: "A fine example of Maru-Gurjara architecture and a centrepiece of Gujarat's Sun-worship heritage; an annual Modhera Dance Festival is held in winter.",
    architecture:
      "A sanctum (Garbhagriha), an assembly hall with ornately carved pillars and a ceremonial gateway, all arranged on a single axis to the Surya Kund tank.",
    mythology:
      "The site is linked in tradition to Dharmaranya, a region mentioned in Puranic texts, and to the worship of Surya as a healing deity.",
    festivals: [
      ["Modhera Dance Festival", "Uttarayan"],
      ["मोढेरा नृत्य महोत्सव", "उत्तरायण"],
      ["મોઢેરા નૃત્ય મહોત્સવ", "ઉત્તરાયણ"],
    ],
    related: ["konark-sun"],
    extraSources: [SRC_ASI],
    period: ["Medieval (Solanki period)", "मध्यकालीन (सोलंकी काल)", "મધ્યકાલીન (સોલંકી કાળ)"],
  }),

  ct("ancient", ["ancient", "shiva"], {
    slug: "hoysaleswara",
    name: ["Hoysaleswara Temple, Halebidu", "होयसलेश्वर मंदिर, हळेबीडु", "હોયસળેશ્વર મંદિર, હળેબીડુ"],
    deity: ["Lord Shiva (Hoysaleswara and Shantaleswara)", "भगवान शिव (होयसलेश्वर और शांतलेश्वर)", "ભગવાન શિવ (હોયસળેશ્વર અને શાંતળેશ્વર)"],
    state: "karnataka",
    city: ["Halebidu (Hassan)", "हळेबीडु (हासन)", "હળેબીડુ (હાસન)"],
    coords: [13.2127, 75.9945],
    short: [
      "Hoysaleswara Temple at Halebidu is a showpiece of Hoysala art, carved in soapstone with astonishing detail.",
      "हळेबीडु का होयसलेश्वर मंदिर होयसल कला का नमूना है, जो सोपस्टोन में अद्भुत बारीकी से तराशा गया है।",
      "હળેબીડુનું હોયસળેશ્વર મંદિર હોયસળ કલાનું ઉત્તમ ઉદાહરણ છે, જે સોપસ્ટોનમાં અદ્ભુત બારીકાઈથી કોતરેલું છે.",
    ],
    overview: [
      "The twin-shrine temple has long friezes of elephants, lions, horsemen, swans and scenes from epics running around its walls. It forms part of the Sacred Ensembles of the Hoysalas inscribed by UNESCO and is protected by the ASI.",
      "जुड़वाँ गर्भगृह वाले इस मंदिर की दीवारों पर हाथियों, सिंहों, घुड़सवारों, हंसों और महाकाव्यों के दृश्यों की लंबी पट्टियाँ हैं। यह यूनेस्को द्वारा सूचीबद्ध 'होयसल के पवित्र समूह' का भाग है और ASI द्वारा संरक्षित है।",
      "જોડિયા ગર્ભગૃહવાળા આ મંદિરની દીવાલો પર હાથી, સિંહ, ઘોડેસવાર, હંસ અને મહાકાવ્યોના દૃશ્યોની લાંબી પટ્ટીઓ છે. તે યુનેસ્કો દ્વારા સૂચિબદ્ધ 'હોયસળના પવિત્ર સમૂહ'નો ભાગ છે અને ASI દ્વારા સંરક્ષિત છે.",
    ],
    history:
      "The temple is generally attributed to the Hoysala dynasty and dated to around the 12th century, when Halebidu (then Dwarasamudra) served as a royal capital. Construction is described as spanning several decades.",
    sig: "A world-famous masterpiece of Hoysala sculpture, still used for Shaiva worship and a major stop on Karnataka's heritage circuit with Belur.",
    architecture:
      "Built on a star-shaped platform in soapstone, with a lathe-turned finish on pillars and richly layered friezes, and a large Nandi pavilion facing the shrines.",
    mythology:
      "Wall panels narrate episodes from the Ramayana, Mahabharata and Bhagavata Purana, including Krishna's lifting of Govardhan and Shiva's cosmic dance.",
    related: ["virupaksha-hampi"],
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Medieval (Hoysala period)", "मध्यकालीन (होयसल काल)", "મધ્યકાલીન (હોયસળ કાળ)"],
  }),

  ct("ancient", ["ancient", "shiva"], {
    slug: "virupaksha-hampi",
    name: ["Virupaksha Temple, Hampi", "विरुपाक्ष मंदिर, हम्पी", "વિરુપાક્ષ મંદિર, હમ્પી"],
    deity: ["Lord Shiva (Virupaksha) and Goddess Pampa", "भगवान शिव (विरुपाक्ष) और देवी पम्पा", "ભગવાન શિવ (વિરુપાક્ષ) અને દેવી પમ્પા"],
    state: "karnataka",
    city: ["Hampi (Vijayanagara)", "हम्पी (विजयनगर)", "હમ્પી (વિજયનગર)"],
    coords: [15.335, 76.46],
    short: [
      "Virupaksha Temple in Hampi is one of India's oldest continuously worshipped temples, set amid Vijayanagara ruins.",
      "हम्पी का विरुपाक्ष मंदिर भारत के सबसे प्राचीन निरंतर पूजे जाने वाले मंदिरों में से एक है, जो विजयनगर के खंडहरों के बीच स्थित है।",
      "હમ્પીનું વિરુપાક્ષ મંદિર ભારતના સૌથી પ્રાચીન સતત પૂજાતા મંદિરોમાંનું એક છે, જે વિજયનગરના ખંડેર વચ્ચે આવેલું છે.",
    ],
    overview: [
      "The temple stands on the Tungabhadra riverbank with a towering gopuram and a long bazaar street. It is part of the UNESCO-listed Group of Monuments at Hampi, and worship continues in the main sanctum.",
      "मंदिर तुंगभद्रा तट पर ऊँचे गोपुरम और लंबे बाज़ार मार्ग के साथ स्थित है। यह यूनेस्को सूचीबद्ध हम्पी स्मारक समूह का भाग है और मुख्य गर्भगृह में पूजा आज भी जारी है।",
      "મંદિર તુંગભદ્રા કિનારે ઊંચા ગોપુરમ અને લાંબા બજાર માર્ગ સાથે આવેલું છે. તે યુનેસ્કો-સૂચિબદ્ધ હમ્પી સ્મારક સમૂહનો ભાગ છે અને મુખ્ય ગર્ભગૃહમાં પૂજા આજે પણ ચાલુ છે.",
    ],
    history:
      "Worship at the site predates the Vijayanagara Empire, and the temple was greatly expanded under Vijayanagara rulers in the 14th–16th centuries. It survived the sack of the city and has remained active.",
    sig: "Hampi is regarded as Kishkindha of the Ramayana tradition, and the Virupaksha-Pampa worship is one of its oldest living religious traditions.",
    architecture:
      "A large Dravidian temple with a nine-tiered east gopuram, pillared halls, and an inner shrine; a small pinhole at the sanctum inverts an image of the gopuram onto a wall at certain times of day, according to local accounts.",
    mythology:
      "Local tradition links Pampa (the river Tungabhadra's old name) with Parvati's penance to marry Shiva, and the surrounding hills with the monkey kingdom of Kishkindha.",
    festivals: [
      ["Virupaksha Car Festival (Rathotsava)", "Pampa Virupaksha Kalyanotsava", "Maha Shivaratri"],
      ["विरुपाक्ष रथोत्सव", "पम्पा विरुपाक्ष कल्याणोत्सव", "महाशिवरात्रि"],
      ["વિરુપાક્ષ રથોત્સવ", "પમ્પા વિરુપાક્ષ કલ્યાણોત્સવ", "મહાશિવરાત્રિ"],
    ],
    related: ["hoysaleswara"],
    extraSources: [SRC_UNESCO, SRC_ASI],
    period: ["Medieval (Vijayanagara period)", "मध्यकालीन (विजयनगर काल)", "મધ્યકાલીન (વિજયનગર કાળ)"],
    featured: true,
  }),

  ct("ancient", ["ancient", "shiva"], {
    slug: "lingaraja",
    name: ["Lingaraja Temple, Bhubaneswar", "लिंगराज मंदिर, भुवनेश्वर", "લિંગરાજ મંદિર, ભુવનેશ્વર"],
    deity: ["Lord Harihara (Lingaraja)", "भगवान हरिहर (लिंगराज)", "ભગવાન હરિહર (લિંગરાજ)"],
    state: "odisha",
    city: ["Bhubaneswar", "भुवनेश्वर", "ભુવનેશ્વર"],
    coords: [20.238, 85.8337],
    short: [
      "Lingaraja is the grandest Kalinga-style temple in Bhubaneswar, dedicated to Harihara.",
      "लिंगराज भुवनेश्वर का भव्यतम कलिंग शैली का मंदिर है, जो हरिहर को समर्पित है।",
      "લિંગરાજ ભુવનેશ્વરનું ભવ્યતમ કલિંગ શૈલીનું મંદિર છે, જે હરિહરને સમર્પિત છે.",
    ],
    overview: [
      "The temple's tall deula rises above the old Ekamra Kshetra of Bhubaneswar, surrounded by many smaller shrines and the Bindusagara tank. Entry into the main complex is traditionally restricted to Hindus, with a viewing platform provided for others; check current rules.",
      "मंदिर का ऊँचा देउल भुवनेश्वर के पुराने एकाम्र क्षेत्र के ऊपर उठता है, जिसके चारों ओर अनेक लघु मंदिर और बिंदुसागर सरोवर हैं। मुख्य परिसर में प्रवेश परंपरागत रूप से हिंदुओं तक सीमित है और अन्य के लिए दर्शन-मंच है; वर्तमान नियम जाँचें।",
      "મંદિરનું ઊંચું દેઉલ ભુવનેશ્વરના જૂના એકામ્ર ક્ષેત્ર ઉપર ઊઠે છે, જેની આસપાસ અનેક નાનાં મંદિરો અને બિંદુસાગર સરોવર છે. મુખ્ય સંકુલમાં પ્રવેશ પરંપરાગત રીતે હિંદુઓ સુધી મર્યાદિત છે અને અન્ય માટે દર્શન-મંચ છે; વર્તમાન નિયમો ચકાસો.",
    ],
    history:
      "The existing temple is generally attributed to the Somavamshi period and dated to around the 11th century, with later additions by the Eastern Ganga dynasty. Earlier worship at Ekamra Kshetra is much older.",
    sig: "Lingaraja is the foremost Shaiva shrine of Bhubaneswar, 'the temple city', and the worshipped Linga is understood as a combined Shiva-Vishnu (Harihara) form.",
    architecture:
      "A classic Kalinga-style structure with a curvilinear shikhara, a Jagamohana, a Natamandira and a Bhogamandapa on one axis, built of laterite and sandstone with intricate carvings.",
    mythology:
      "Local tradition describes Ekamra Kshetra as a hidden Shiva site, where Shiva and Parvati are said to have stayed under a mango tree, giving the place its name.",
    festivals: [
      ["Maha Shivaratri", "Ashokashtami Rukuna Rath Yatra"],
      ["महाशिवरात्रि", "अशोकाष्टमी रुकुणा रथ यात्रा"],
      ["મહાશિવરાત્રિ", "અશોકાષ્ટમી રુકુણા રથયાત્રા"],
    ],
    related: ["puri", "konark-sun"],
    extraSources: [SRC_ASI],
    period: ["Medieval (Somavamshi–Ganga period)", "मध्यकालीन (सोमवंशी–गंग काल)", "મધ્યકાલીન (સોમવંશી–ગંગ કાળ)"],
  }),
];

/* ------------------------------------------------------------------- shiva */

export const shivaTemples: Temple[] = [
  ct("shiva", ["shiva"], {
    slug: "neelkanth-rishikesh",
    name: ["Neelkanth Mahadev Temple, Rishikesh", "नीलकंठ महादेव मंदिर, ऋषिकेश", "નીલકંઠ મહાદેવ મંદિર, ઋષિકેશ"],
    deity: ["Lord Shiva (Neelkanth)", "भगवान शिव (नीलकंठ)", "ભગવાન શિવ (નીલકંઠ)"],
    state: "uttarakhand",
    city: ["Rishikesh (Pauri Garhwal)", "ऋषिकेश (पौड़ी गढ़वाल)", "ઋષિકેશ (પૌડી ગઢવાલ)"],
    short: [
      "Neelkanth Mahadev is a forested hill temple near Rishikesh, linked with Shiva drinking the poison of the churning of the ocean.",
      "नीलकंठ महादेव ऋषिकेश के निकट वनाच्छादित पहाड़ी पर स्थित मंदिर है, जो समुद्र मंथन के विष को पीने वाले शिव से जुड़ा है।",
      "નીલકંઠ મહાદેવ ઋષિકેશ પાસે વનાચ્છાદિત ટેકરી પરનું મંદિર છે, જે સમુદ્રમંથનનું વિષ પીનાર શિવ સાથે જોડાયેલું છે.",
    ],
    overview: [
      "The temple is reached by road or trek from Rishikesh and sees large crowds of Kanwariyas during Shravan. The setting between Madhumati and Pankaja rivers offers sweeping views of the foothills.",
      "मंदिर तक ऋषिकेश से सड़क या पैदल मार्ग से पहुँचा जाता है और श्रावण में कांवड़ियों की बड़ी भीड़ रहती है। मधुमती और पंकजा नदियों के बीच का परिवेश तलहटी के विस्तृत दृश्य देता है।",
      "મંદિર સુધી ઋષિકેશથી રોડ અથવા ચાલીને પહોંચાય છે અને શ્રાવણમાં કાવડિયાઓની મોટી ભીડ રહે છે. મધુમતી અને પંકજા નદીઓ વચ્ચેનું વાતાવરણ તળેટીના વિશાળ દૃશ્યો આપે છે.",
    ],
    history:
      "The temple's exact antiquity is not reliably documented; the present structure is a modern renovation of a long-venerated site.",
    sig: "Neelkanth is the epithet of Shiva whose throat turned blue from the poison, and the shrine is an important Shaiva stop in the Rishikesh area.",
    architecture:
      "A colourful North Indian shikhara temple with a sculpted gateway depicting scenes from the churning of the ocean.",
    mythology:
      "In the Samudra Manthan story, Shiva drank the poison (halahala) that emerged to save the world; this shrine is traditionally placed at the spot where he rested.",
    festivals: [
      ["Maha Shivaratri", "Shravan Kanwar fair"],
      ["महाशिवरात्रि", "श्रावण कांवड़ मेला"],
      ["મહાશિવરાત્રિ", "શ્રાવણ કાવડ મેળો"],
    ],
  }),

  ct("shiva", ["shiva"], {
    slug: "amarnath",
    name: ["Amarnath Cave Temple", "अमरनाथ गुफा मंदिर", "અમરનાથ ગુફા મંદિર"],
    deity: ["Lord Shiva (Amarnath, natural ice Linga)", "भगवान शिव (अमरनाथ, प्राकृतिक हिम लिंग)", "ભગવાન શિવ (અમરનાથ, કુદરતી હિમ લિંગ)"],
    state: "jammuKashmir",
    city: ["Pahalgam–Sonamarg region", "पहलगाम–सोनमर्ग क्षेत्र", "પહલગામ–સોનમર્ગ વિસ્તાર"],
    coords: [34.2149, 75.5009],
    short: [
      "Amarnath is a high-altitude cave shrine where a natural ice formation is worshipped as Shiva.",
      "अमरनाथ ऊँचाई पर स्थित गुफा तीर्थ है, जहाँ प्राकृतिक हिम संरचना की शिव रूप में पूजा होती है।",
      "અમરનાથ ઊંચાઈ પરનું ગુફા તીર્થ છે, જ્યાં કુદરતી હિમ રચનાની શિવ સ્વરૂપે પૂજા થાય છે.",
    ],
    overview: [
      "The Amarnath Yatra takes place only for a limited period each summer, as scheduled by the Shri Amarnathji Shrine Board. Pilgrims must complete registration and medical certification, and routes can be affected by weather and security situation, so verify current guidance.",
      "अमरनाथ यात्रा प्रत्येक वर्ष गर्मियों में सीमित अवधि के लिए श्री अमरनाथजी श्राइन बोर्ड द्वारा निर्धारित कार्यक्रम के अनुसार होती है। यात्रियों को पंजीकरण और चिकित्सा प्रमाणन पूरा करना होता है, और मार्ग मौसम व सुरक्षा स्थिति से प्रभावित हो सकते हैं, अतः वर्तमान निर्देश जाँचें।",
      "અમરનાથ યાત્રા દર વર્ષે ઉનાળામાં મર્યાદિત સમય માટે શ્રી અમરનાથજી શ્રાઇન બોર્ડ દ્વારા નક્કી કાર્યક્રમ મુજબ થાય છે. યાત્રીઓએ નોંધણી અને તબીબી પ્રમાણપત્ર પૂર્ણ કરવાં પડે છે, અને માર્ગો હવામાન અને સુરક્ષા સ્થિતિથી પ્રભાવિત થઈ શકે છે, તેથી વર્તમાન માર્ગદર્શન ચકાસો.",
    ],
    history:
      "The cave is mentioned in Sanskrit texts including the Rajatarangini, and pilgrimage to it is of long standing. Details of its modern management are handled by the Shrine Board; exact historical dates are not stated here.",
    sig: "Amarnath is among the holiest Shaiva pilgrimages in the Himalaya, associated with the Amarkatha, the tale of immortality told by Shiva to Parvati.",
    architecture:
      "A natural cave at roughly 3,800 m altitude with an ice stalagmite that waxes and wanes through the season, regarded as the Linga.",
    mythology:
      "Tradition says that Shiva narrated the secret of immortality to Parvati in this cave, and that a pair of pigeons overheard it and became immortal.",
    festivals: [
      ["Amarnath Yatra (Shravan)", "Raksha Bandhan / Shravan Purnima (Chhadi Mubarak)"],
      ["अमरनाथ यात्रा (श्रावण)", "रक्षा बंधन / श्रावण पूर्णिमा (छड़ी मुबारक)"],
      ["અમરનાથ યાત્રા (શ્રાવણ)", "રક્ષા બંધન / શ્રાવણ પૂર્ણિમા (છડી મુબારક)"],
    ],
    best: [
      "Only during the official yatra window in summer; do not attempt visits outside the schedule.",
      "केवल ग्रीष्म में आधिकारिक यात्रा अवधि में; कार्यक्रम के बाहर यात्रा का प्रयास न करें।",
      "ફક્ત ઉનાળામાં અધિકૃત યાત્રા સમયગાળા દરમિયાન; કાર્યક્રમ બહાર યાત્રાનો પ્રયાસ ન કરો.",
    ],
    featured: true,
  }),

  ct("shiva", ["shiva"], {
    slug: "pashupatinath-reference",
    name: ["Pashupatinath Temple — Reference Page", "पशुपतिनाथ मंदिर — संदर्भ पृष्ठ", "પશુપતિનાથ મંદિર — સંદર્ભ પૃષ્ઠ"],
    deity: ["Lord Shiva (Pashupatinath)", "भगवान शिव (पशुपतिनाथ)", "ભગવાન શિવ (પશુપતિનાથ)"],
    state: "nepal",
    city: ["Kathmandu", "काठमांडू", "કાઠમંડુ"],
    coords: [27.7109, 85.3488],
    short: [
      "A reference page for Pashupatinath, Nepal's most sacred Shiva temple on the Bagmati River in Kathmandu.",
      "पशुपतिनाथ का संदर्भ पृष्ठ, जो काठमांडू में बागमती नदी पर नेपाल का सबसे पवित्र शिव मंदिर है।",
      "પશુપતિનાથનું સંદર્ભ પૃષ્ઠ, જે કાઠમંડુમાં બાગમતી નદી પર નેપાળનું સૌથી પવિત્ર શિવ મંદિર છે.",
    ],
    overview: [
      "This page is included as a Shaiva reference for pilgrims from India. Pashupatinath is a UNESCO World Heritage site; entry to the main sanctum is traditionally limited to Hindus, while the surrounding ghats, shrines and riverside can be viewed by visitors. Travellers should check Nepal entry rules.",
      "यह पृष्ठ भारत के तीर्थयात्रियों के लिए शैव संदर्भ के रूप में शामिल है। पशुपतिनाथ यूनेस्को विश्व धरोहर स्थल है; मुख्य गर्भगृह में प्रवेश परंपरागत रूप से हिंदुओं तक सीमित है, जबकि आसपास के घाट, मंदिर और नदी-तट देखे जा सकते हैं। यात्री नेपाल के प्रवेश नियम जाँच लें।",
      "આ પૃષ્ઠ ભારતના તીર્થયાત્રીઓ માટે શૈવ સંદર્ભ તરીકે સામેલ છે. પશુપતિનાથ યુનેસ્કો વિશ્વ ધરોહર સ્થળ છે; મુખ્ય ગર્ભગૃહમાં પ્રવેશ પરંપરાગત રીતે હિંદુઓ સુધી મર્યાદિત છે, જ્યારે આસપાસના ઘાટ, મંદિરો અને નદીકિનારો જોઈ શકાય છે. પ્રવાસીઓ નેપાળના પ્રવેશ નિયમો ચકાસે.",
    ],
    history:
      "The temple complex has ancient roots and has been rebuilt and expanded over many centuries under Nepali royal patronage. Exact dates are not stated here.",
    sig: "Pashupatinath is the national deity of Nepal in popular tradition and a major Shaiva pilgrimage for Hindus from across South Asia, especially on Maha Shivaratri.",
    architecture:
      "A Nepali pagoda-style temple with gilded roofs and silver doors, adjacent to cremation ghats on the Bagmati and numerous smaller temples.",
    mythology:
      "Local legends tell of Shiva appearing here in the form of a deer (Pashupati, 'lord of animals'), and the Linga with four faces is a key feature.",
    festivals: [
      ["Maha Shivaratri", "Teej", "Bala Chaturdashi"],
      ["महाशिवरात्रि", "तीज", "बाला चतुर्दशी"],
      ["મહાશિવરાત્રિ", "તીજ", "બાલા ચતુર્દશી"],
    ],
    related: ["guhyeshwari"],
    notes: "Reference page: the temple lies in Nepal, outside India. It is included for Shaiva context and pilgrim planning; verify cross-border travel requirements.",
    extraSources: [SRC_UNESCO],
  }),

  ct("shiva", ["shiva"], {
    slug: "mukteshwar",
    name: ["Mukteshwar Dham, Uttarakhand", "मुक्तेश्वर धाम, उत्तराखंड", "મુક્તેશ્વર ધામ, ઉત્તરાખંડ"],
    deity: ["Lord Shiva (Mukteshwar Mahadev)", "भगवान शिव (मुक्तेश्वर महादेव)", "ભગવાન શિવ (મુક્તેશ્વર મહાદેવ)"],
    state: "uttarakhand",
    city: ["Mukteshwar (Nainital)", "मुक्तेश्वर (नैनीताल)", "મુક્તેશ્વર (નૈનીતાલ)"],
    short: [
      "Mukteshwar Dham is a Shiva temple on a Kumaon hilltop, offering Himalayan views.",
      "मुक्तेश्वर धाम कुमाऊँ की पहाड़ी चोटी पर स्थित शिव मंदिर है, जहाँ से हिमालय के दर्शन होते हैं।",
      "મુક્તેશ્વર ધામ કુમાઉંની ટેકરી ટોચે આવેલું શિવ મંદિર છે, જ્યાંથી હિમાલયનાં દર્શન થાય છે.",
    ],
    overview: [
      "Located near the hill town of Mukteshwar in the Kumaon region, the temple is a quiet pilgrimage and nature stop with views of Himalayan peaks on clear days. The hill town is also known for its veterinary research institute and orchards.",
      "कुमाऊँ क्षेत्र के पर्वतीय नगर मुक्तेश्वर के निकट स्थित यह मंदिर शांत तीर्थ और प्रकृति पड़ाव है, जहाँ स्वच्छ दिनों में हिमालयी शिखर दिखते हैं। यह नगर अपने पशु-चिकित्सा अनुसंधान संस्थान और बाग़ों के लिए भी जाना जाता है।",
      "કુમાઉં પ્રદેશના પહાડી નગર મુક્તેશ્વર પાસે આવેલું આ મંદિર શાંત તીર્થ અને પ્રકૃતિ પડાવ છે, જ્યાંથી સ્વચ્છ દિવસોમાં હિમાલયના શિખરો દેખાય છે. આ નગર તેની પશુ-ચિકિત્સા સંશોધન સંસ્થા અને બગીચાઓ માટે પણ જાણીતું છે.",
    ],
    history:
      "The temple's origin and age are not reliably documented here and are described in local tradition. It is not to be confused with the ancient Mukteswara Temple in Bhubaneswar, Odisha.",
    sig: "The name Mukteshwar means 'lord of liberation', and the shrine is a local Shaiva pilgrimage for people of the Kumaon region.",
    architecture:
      "A modest hilltop temple with a shikhara in the Kumaoni style, and a nearby rock formation known as Chauli ki Jali.",
    mythology:
      "Local lore connects the hill with Shiva as a granter of liberation (mukti), and with nearby rocky cliffs associated with legends of devotion.",
    festivals: [
      ["Maha Shivaratri", "Shravan month"],
      ["महाशिवरात्रि", "श्रावण मास"],
      ["મહાશિવરાત્રિ", "શ્રાવણ માસ"],
    ],
    notes: "Note: a different, famous 'Mukteswara Temple' (Kalinga-style) exists in Bhubaneswar, Odisha. This page refers to Mukteshwar Dham in Uttarakhand.",
  }),
];

/* ------------------------------------------------------------------ vishnu */

export const vishnuTemples: Temple[] = [
  ct("vishnu", ["vishnu"], {
    slug: "padmanabhaswamy",
    name: ["Sree Padmanabhaswamy Temple, Thiruvananthapuram", "श्री पद्मनाभस्वामी मंदिर, तिरुवनंतपुरम", "શ્રી પદ્મનાભસ્વામી મંદિર, તિરુવનંતપુરમ"],
    deity: ["Lord Vishnu (Padmanabhaswamy)", "भगवान विष्णु (पद्मनाभस्वामी)", "ભગવાન વિષ્ણુ (પદ્મનાભસ્વામી)"],
    state: "kerala",
    city: ["Thiruvananthapuram", "तिरुवनंतपुरम", "તિરુવનંતપુરમ"],
    coords: [8.4828, 76.9439],
    short: [
      "Padmanabhaswamy Temple enshrines Vishnu reclining on the serpent Anantha, in a Kerala–Dravidian setting.",
      "पद्मनाभस्वामी मंदिर में शेषनाग अनंत पर विश्राम करते विष्णु केरल-द्रविड़ शैली के परिवेश में प्रतिष्ठित हैं।",
      "પદ્મનાભસ્વામી મંદિરમાં શેષનાગ અનંત પર આરામ કરતા વિષ્ણુ કેરળ-દ્રવિડ શૈલીના વાતાવરણમાં પ્રતિષ્ઠિત છે.",
    ],
    overview: [
      "The temple is closely tied to the former Travancore royal family and has a traditional dress code (mundu or sari/skirt with blouse) and entry restricted to Hindus. Visitors should check current rules and photography restrictions.",
      "मंदिर का पूर्व त्रावणकोर राजपरिवार से गहरा संबंध है; यहाँ पारंपरिक वेशभूषा (मुंडु या साड़ी) अपेक्षित है और प्रवेश हिंदुओं तक सीमित है। आगंतुक वर्तमान नियम और फोटोग्राफी प्रतिबंध जाँच लें।",
      "મંદિર પૂર્વ ત્રાવણકોર રાજવી પરિવાર સાથે ગાઢ રીતે જોડાયેલું છે; અહીં પરંપરાગત પોશાક (મુંડુ અથવા સાડી) અપેક્ષિત છે અને પ્રવેશ હિંદુઓ સુધી મર્યાદિત છે. મુલાકાતીઓ વર્તમાન નિયમો અને ફોટોગ્રાફી પ્રતિબંધ ચકાસે.",
    ],
    history:
      "The temple is of ancient origin, with its present form associated with the rulers of Travancore, who dedicated the kingdom to the deity in a tradition of the 'Padmanabha Dasa' rulers. Exact dates are not stated here.",
    sig: "One of the 108 Divya Desams in the Vaishnava tradition and one of the most important Vishnu temples in South India.",
    architecture:
      "A blend of Kerala and Dravidian styles with a tall seven-tier gopuram, a long granite corridor with sculpted pillars and a main sanctum with three doors to view the reclining deity.",
    mythology:
      "The deity lies on the multi-hooded Anantha with Brahma emerging from a lotus in His navel; the image is viewed through three doors for the head, torso and feet.",
    festivals: [
      ["Alpashy Arattu", "Painkuni Arattu", "Laksha Deepam (every six years)"],
      ["अलपशी आराट्टु", "पैंकुनि आराट्टु", "लक्ष दीपम (छह वर्ष में)"],
      ["અલપશી આરાટ્ટુ", "પૈંકુનિ આરાટ્ટુ", "લક્ષ દીપમ (છ વર્ષે)"],
    ],
    related: ["attukal"],
    featured: true,
  }),

  ct("vishnu", ["vishnu"], {
    slug: "venkateswara-tirumala",
    name: ["Sri Venkateswara Swamy Temple, Tirumala", "श्री वेंकटेश्वर स्वामी मंदिर, तिरुमला", "શ્રી વેંકટેશ્વર સ્વામી મંદિર, તિરુમલા"],
    deity: ["Lord Venkateswara (Srinivasa)", "भगवान वेंकटेश्वर (श्रीनिवास)", "ભગવાન વેંકટેશ્વર (શ્રીનિવાસ)"],
    state: "andhraPradesh",
    city: ["Tirumala (Tirupati)", "तिरुमला (तिरुपति)", "તિરુમલા (તિરુપતિ)"],
    coords: [13.6833, 79.3472],
    short: [
      "Tirumala is a major Vaishnava hill shrine and one of the 108 Divya Desams.",
      "तिरुमला प्रमुख वैष्णव पहाड़ी तीर्थ और 108 दिव्य देशों में से एक है।",
      "તિરુમલા મુખ્ય વૈષ્ણવ ટેકરી તીર્થ અને 108 દિવ્ય દેશોમાંનું એક છે.",
    ],
    overview: [
      "This page focuses on Tirumala from a Vaishnava devotional view: the Alwar hymns, the Seven Hills (Saptagiri) and the temple's ritual traditions. See the Tirupati Balaji page for general pilgrim logistics.",
      "यह पृष्ठ तिरुमला को वैष्णव भक्ति दृष्टि से प्रस्तुत करता है: आळवार पदावली, सात पहाड़ियाँ (सप्तगिरि) और मंदिर की अनुष्ठान परंपराएँ। सामान्य तीर्थ यात्रा विवरण के लिए तिरुपति बालाजी पृष्ठ देखें।",
      "આ પૃષ્ઠ તિરુમલાને વૈષ્ણવ ભક્તિ દૃષ્ટિએ રજૂ કરે છે: આળવાર પદાવલી, સાત ટેકરીઓ (સપ્તગિરિ) અને મંદિરની વિધિ પરંપરાઓ. સામાન્ય યાત્રા વિગતો માટે તિરુપતિ બાલાજી પૃષ્ઠ જુઓ.",
    ],
    history:
      "The temple is praised by the Alwars in early medieval Tamil hymns, and later royal donations are recorded in inscriptions. Exact dates are not stated here.",
    sig: "Counted among the 108 Divya Desams, Tirumala is among the most influential Vaishnava centres, and worship follows Vaikhanasa Agama practice.",
    architecture:
      "The Ananda Nilayam vimana is gold-plated and the temple follows Dravidian architecture with three prakaras and a pillared mandapa.",
    mythology:
      "Venkateswara is considered a manifestation of Vishnu who came to dwell on the Venkata hill in the Kali Yuga, according to the Sthala Purana.",
    festivals: [
      ["Brahmotsavam", "Vaikuntha Ekadashi", "Pavitrotsavam"],
      ["ब्रह्मोत्सव", "वैकुंठ एकादशी", "पवित्रोत्सव"],
      ["બ્રહ્મોત્સવ", "વૈકુંઠ એકાદશી", "પવિત્રોત્સવ"],
    ],
    related: ["tirupati-balaji"],
    notes: "Companion to the Famous Temples page 'tirupati-balaji' for the same temple.",
  }),

  ct("vishnu", ["vishnu"], {
    slug: "sreenathji-nathdwara",
    name: ["Shrinathji Temple, Nathdwara", "श्रीनाथजी मंदिर, नाथद्वारा", "શ્રીનાથજી મંદિર, નાથદ્વારા"],
    deity: ["Shrinathji (Krishna as child lifting Govardhan)", "श्रीनाथजी (गोवर्धन धारण करते बाल कृष्ण)", "શ્રીનાથજી (ગોવર્ધન ધારણ કરતા બાળ કૃષ્ણ)"],
    state: "rajasthan",
    city: ["Nathdwara (Rajsamand)", "नाथद्वारा (राजसमंद)", "નાથદ્વારા (રાજસમંદ)"],
    short: [
      "Shrinathji Temple in Nathdwara is the main seat of the Pushtimarg tradition of Krishna devotion.",
      "नाथद्वारा का श्रीनाथजी मंदिर कृष्ण भक्ति की पुष्टिमार्ग परंपरा का मुख्य केंद्र है।",
      "નાથદ્વારાનું શ્રીનાથજી મંદિર કૃષ્ણ ભક્તિની પુષ્ટિમાર્ગ પરંપરાનું મુખ્ય કેન્દ્ર છે.",
    ],
    overview: [
      "The temple follows eight daily darshans (jhankis) and the haveli-style worship of the Vallabha sampradaya. Darshan timings are structured around Krishna's daily routine; verify the current schedule with the temple authorities.",
      "मंदिर में आठ दैनिक दर्शन (झाँकियाँ) और वल्लभ संप्रदाय की हवेली-शैली की पूजा होती है। दर्शन समय कृष्ण की दैनिक दिनचर्या पर आधारित है; वर्तमान कार्यक्रम मंदिर प्रशासन से सत्यापित करें।",
      "મંદિરમાં આઠ દૈનિક દર્શન (ઝાંખી) અને વલ્લભ સંપ્રદાયની હવેલી-શૈલીની પૂજા થાય છે. દર્શન સમય કૃષ્ણની દૈનિક દિનચર્યા પર આધારિત છે; વર્તમાન કાર્યક્રમ મંદિર વહીવટ પાસેથી ચકાસો.",
    ],
    history:
      "According to tradition, the Shrinathji image was brought from the Braj region to Mewar during the medieval period to protect it, and the temple at Nathdwara was established with the patronage of the Mewar rulers. Exact dates are not stated here.",
    sig: "Shrinathji is the central deity of the Pushtimarg founded by Vallabhacharya, and Nathdwara is a major centre of devotional art such as Pichwai painting.",
    architecture:
      "A haveli-style temple with an inner sanctum for the black stone image, decorated with pichwai textiles that change with seasons and festivals.",
    mythology:
      "The image represents Krishna as a seven-year-old lifting Mount Govardhan; tradition recounts the deity's decision to rest at Nathdwara when his cart's wheel sank into the ground.",
    festivals: [
      ["Annakut", "Janmashtami", "Holi", "Chappan Bhog"],
      ["अन्नकूट", "जन्माष्टमी", "होली", "छप्पन भोग"],
      ["અન્નકૂટ", "જન્માષ્ટમી", "હોળી", "છપ્પન ભોગ"],
    ],
  }),

  ct("vishnu", ["vishnu"], {
    slug: "rangnathaswamy",
    name: ["Sri Ranganathaswamy Temple, Srirangam", "श्री रंगनाथस्वामी मंदिर, श्रीरंगम", "શ્રી રંગનાથસ્વામી મંદિર, શ્રીરંગમ"],
    deity: ["Lord Vishnu (Ranganatha)", "भगवान विष्णु (रंगनाथ)", "ભગવાન વિષ્ણુ (રંગનાથ)"],
    state: "tamilNadu",
    city: ["Srirangam (Tiruchirappalli)", "श्रीरंगम (तिरुचिरापल्ली)", "શ્રીરંગમ (તિરુચિરાપલ્લી)"],
    coords: [10.8627, 78.6893],
    short: [
      "Srirangam's Ranganathaswamy Temple is a vast Vaishnava complex on an island between the Kaveri and Kollidam.",
      "श्रीरंगम का रंगनाथस्वामी मंदिर कावेरी और कोल्लिडम के बीच द्वीप पर स्थित विशाल वैष्णव परिसर है।",
      "શ્રીરંગમનું રંગનાથસ્વામી મંદિર કાવેરી અને કોલ્લિડમ વચ્ચેના ટાપુ પર આવેલું વિશાળ વૈષ્ણવ સંકુલ છે.",
    ],
    overview: [
      "Often described as one of the largest functioning temple complexes in the world, it has seven concentric enclosures and many gopurams, including a very tall Rajagopuram. Pilgrims often visit during the Vaikuntha Ekadashi festival.",
      "प्रायः विश्व के सबसे बड़े सक्रिय मंदिर परिसरों में गिना जाने वाला यह मंदिर सात संकेंद्रित प्राकारों और अनेक गोपुरमों वाला है, जिसमें अत्यंत ऊँचा राजगोपुरम भी है। श्रद्धालु प्रायः वैकुंठ एकादशी पर आते हैं।",
      "ઘણીવાર વિશ્વના સૌથી મોટા સક્રિય મંદિર સંકુલોમાં ગણાતું આ મંદિર સાત કેન્દ્રિત પ્રાકારો અને અનેક ગોપુરમ ધરાવે છે, જેમાં ખૂબ ઊંચું રાજગોપુરમ પણ છે. શ્રદ્ધાળુઓ ઘણીવાર વૈકુંઠ એકાદશી પર આવે છે.",
    ],
    history:
      "The temple is celebrated in early Tamil Alwar poetry, and its present form reflects successive Chola, Pandya, Hoysala, Vijayanagara and Nayak contributions. Exact dates are not stated here.",
    sig: "The foremost of the 108 Divya Desams for many Sri Vaishnavas, and the historic centre of Ramanujacharya's tradition.",
    architecture:
      "A Dravidian temple city with 21 gopurams, hundreds of pillared halls and a sanctum with the reclining Ranganatha on Adishesha.",
    mythology:
      "Tradition holds that Ranganatha, worshipped by Rama and later given to Vibhishana, chose to remain here on the Kaveri's island rather than travel to Lanka.",
    festivals: [
      ["Vaikuntha Ekadashi (Adhyayana Utsavam)", "Brahmotsavam", "Chitra Festival"],
      ["वैकुंठ एकादशी (अध्ययन उत्सव)", "ब्रह्मोत्सव", "चित्र उत्सव"],
      ["વૈકુંઠ એકાદશી (અધ્યયન ઉત્સવ)", "બ્રહ્મોત્સવ", "ચિત્ર ઉત્સવ"],
    ],
    featured: true,
  }),
];

/* -------------------------------------------------------------------- devi */

export const deviTemples: Temple[] = [
  ct("devi", ["devi"], {
    slug: "vaishno-devi-shrine",
    name: ["Mata Vaishno Devi Shrine, Katra", "माता वैष्णो देवी मंदिर, कटरा", "માતા વૈષ્ણો દેવી મંદિર, કટરા"],
    deity: ["Mata Vaishno Devi", "माता वैष्णो देवी", "માતા વૈષ્ણો દેવી"],
    state: "jammuKashmir",
    city: ["Katra (Reasi)", "कटरा (रियासी)", "કટરા (રિયાસી)"],
    coords: [33.0298, 74.949],
    short: [
      "Vaishno Devi is a cave shrine on Trikuta hill and one of India's most visited Devi pilgrimages.",
      "वैष्णो देवी त्रिकूट पर्वत पर स्थित गुफा तीर्थ है और भारत के सर्वाधिक दर्शनार्थियों वाले देवी तीर्थों में से एक है।",
      "વૈષ્ણો દેવી ત્રિકૂટ પર્વત પર આવેલું ગુફા તીર્થ છે અને ભારતના સૌથી વધુ દર્શનાર્થીઓ ધરાવતા દેવી તીર્થોમાંનું એક છે.",
    ],
    overview: [
      "The yatra begins at Katra and involves a trek or authorised services up to the cave shrine. Pilgrims are required to obtain a yatra registration slip, and the Shri Mata Vaishno Devi Shrine Board manages accommodation, helicopter and ropeway services. Verify current arrangements with the Board.",
      "यात्रा कटरा से शुरू होती है और गुफा मंदिर तक पैदल या अधिकृत सेवाओं से चलती है। यात्रियों को यात्रा पर्ची लेना आवश्यक है, और श्री माता वैष्णो देवी श्राइन बोर्ड आवास, हेलीकॉप्टर और रोपवे सेवाओं का प्रबंधन करता है। वर्तमान व्यवस्था बोर्ड से सत्यापित करें।",
      "યાત્રા કટરાથી શરૂ થાય છે અને ગુફા મંદિર સુધી પગપાળા અથવા અધિકૃત સેવાઓ દ્વારા ચાલે છે. યાત્રીઓએ યાત્રા ચિઠ્ઠી લેવી આવશ્યક છે, અને શ્રી માતા વૈષ્ણો દેવી શ્રાઇન બોર્ડ રહેઠાણ, હેલિકોપ્ટર અને રોપવે સેવાઓનું સંચાલન કરે છે. વર્તમાન વ્યવસ્થા બોર્ડ પાસેથી ચકાસો.",
    ],
    history:
      "Pilgrimage to the cave is of long standing in local tradition. The modern organisation under the Shrine Board expanded facilities significantly in recent decades. Exact historical dates are not stated here.",
    sig: "Devotees revere the Mata in the form of three natural rock formations (pindis) representing Mahakali, Mahalakshmi and Mahasaraswati.",
    architecture:
      "A natural cave shrine with tracks, steps and modern facilities along a well-maintained pilgrim route; the sanctum itself is simple and cave-like.",
    mythology:
      "A popular legend tells of Vaishnavi, a devotee of Vishnu who took the form of a young girl, escaped the demon Bhairon Nath and found refuge in the cave on Trikuta hill.",
    festivals: [
      ["Navratri", "Diwali", "New Year pilgrim season"],
      ["नवरात्रि", "दीपावली", "नववर्ष तीर्थ-काल"],
      ["નવરાત્રિ", "દિવાળી", "નવા વર્ષની તીર્થ-ઋતુ"],
    ],
    related: ["vaishno-devi"],
    notes: "This is the visitor-focused page; see 'vaishno-devi' in the Shakti Peetha section for the Peetha tradition context.",
    best: [
      "Spring and autumn are generally pleasant; winters can be cold and monsoon travel may be disrupted by landslides. Check Shrine Board advisories.",
      "वसंत और शरद सामान्यतः सुखद होते हैं; शीतकाल ठंडा और मानसून में भूस्खलन से यात्रा बाधित हो सकती है। श्राइन बोर्ड की सलाह देखें।",
      "વસંત અને પાનખર સામાન્ય રીતે સુખદ હોય છે; શિયાળો ઠંડો અને ચોમાસામાં ભૂસ્ખલનથી મુસાફરી અવરોધાઈ શકે છે. શ્રાઇન બોર્ડની સલાહ ચકાસો.",
    ],
    featured: true,
  }),

  ct("devi", ["devi"], {
    slug: "ambaji-gujarat",
    name: ["Ambaji Temple, Gujarat", "अंबाजी मंदिर, गुजरात", "અંબાજી મંદિર, ગુજરાત"],
    deity: ["Goddess Amba (Ambaji)", "देवी अंबा (अंबाजी)", "દેવી અંબા (અંબાજી)"],
    state: "gujarat",
    city: ["Ambaji (Banaskantha)", "अंबाजी (बनासकांठा)", "અંબાજી (બનાસકાંઠા)"],
    coords: [24.3335, 72.85],
    short: [
      "Ambaji in Banaskantha is Gujarat's foremost Devi pilgrimage, known for worship of a sacred yantra.",
      "बनासकांठा का अंबाजी गुजरात का प्रमुख देवी तीर्थ है, जो पवित्र यंत्र की पूजा के लिए जाना जाता है।",
      "બનાસકાંઠાનું અંબાજી ગુજરાતનું મુખ્ય દેવી તીર્થ છે, જે પવિત્ર યંત્રની પૂજા માટે જાણીતું છે.",
    ],
    overview: [
      "Millions of devotees walk to Ambaji during the Bhadarvi Poonam fair, with many following traditional padyatra routes. The Gabbar hill nearby is also an important associated shrine; ropeway and road access are generally available but verify current arrangements.",
      "भाद्रपद पूर्णिमा मेले के दौरान लाखों श्रद्धालु पैदल अंबाजी पहुँचते हैं, कई पारंपरिक पदयात्रा मार्ग अपनाते हैं। निकट का गब्बर पर्वत भी महत्त्वपूर्ण संबद्ध तीर्थ है; रोपवे और सड़क सुविधा सामान्यतः उपलब्ध है पर वर्तमान व्यवस्था जाँच लें।",
      "ભાદરવી પૂનમના મેળા દરમિયાન લાખો શ્રદ્ધાળુઓ પગપાળા અંબાજી પહોંચે છે, ઘણા પરંપરાગત પદયાત્રા માર્ગો અપનાવે છે. નજીકનો ગબ્બર પર્વત પણ મહત્ત્વનું સંબંધિત તીર્થ છે; રોપવે અને રોડ સુવિધા સામાન્ય રીતે ઉપલબ્ધ છે પણ વર્તમાન વ્યવસ્થા ચકાસો.",
    ],
    history:
      "Ambaji is of ancient origin in tradition, and the present temple has seen renovation and gold-plating work in modern times. Exact dates are not stated here.",
    sig: "Ambaji is revered as a Shakti Peetha and the shrine of Gujarat's family deity for many; worship is centred on the Visa Yantra rather than a conventional idol.",
    architecture:
      "A white marble temple with a golden-topped shikhara and an inner sanctum with a niche housing the yantra, adorned during worship.",
    mythology:
      "Tradition recounts that Sati's heart fell at Ambaji, and local lore also speaks of Krishna's childhood mundan ceremony being performed here in a regional tradition.",
    festivals: [
      ["Bhadarvi Poonam Fair", "Navratri", "Diwali"],
      ["भाद्रपद पूर्णिमा मेला", "नवरात्रि", "दीपावली"],
      ["ભાદરવી પૂનમનો મેળો", "નવરાત્રિ", "દિવાળી"],
    ],
    related: ["ambaji"],
    notes: "See 'ambaji' in the Shakti Peetha section for the Peetha tradition context.",
  }),

  ct("devi", ["devi"], {
    slug: "chamundeshwari",
    name: ["Chamundeshwari Temple, Mysuru", "चामुंडेश्वरी मंदिर, मैसूरु", "ચામુંડેશ્વરી મંદિર, મૈસુરુ"],
    deity: ["Goddess Chamundeshwari", "देवी चामुंडेश्वरी", "દેવી ચામુંડેશ્વરી"],
    state: "karnataka",
    city: ["Mysuru (Chamundi Hills)", "मैसूरु (चामुंडी पहाड़ी)", "મૈસુરુ (ચામુંડી ટેકરી)"],
    coords: [12.2725, 76.67],
    short: [
      "Chamundeshwari Temple crowns Chamundi Hills above Mysuru and is closely tied to Mysuru Dasara.",
      "चामुंडेश्वरी मंदिर मैसूरु के ऊपर चामुंडी पहाड़ी पर स्थित है और मैसूरु दशहरा से गहरे जुड़ा है।",
      "ચામુંડેશ્વરી મંદિર મૈસુરુ ઉપર ચામુંડી ટેકરી પર આવેલું છે અને મૈસુરુ દશેરા સાથે ગાઢ રીતે જોડાયેલું છે.",
    ],
    overview: [
      "The hilltop temple is reached by road or a long flight of steps, passing a monumental Nandi statue. The Wodeyar royal family has traditionally venerated Chamundeshwari as their family deity, and the Dasara festival begins with worship here.",
      "पहाड़ी का मंदिर सड़क या लंबी सीढ़ियों से पहुँचा जाता है, जिसके मार्ग में विशाल नंदी प्रतिमा है। वडियार राजपरिवार परंपरागत रूप से चामुंडेश्वरी को कुलदेवी मानता रहा है और दशहरा की शुरुआत यहीं पूजा से होती है।",
      "ટેકરી પરનું મંદિર રોડ અથવા લાંબા પગથિયાં દ્વારા પહોંચાય છે, જેના માર્ગમાં વિશાળ નંદી પ્રતિમા છે. વડિયાર રાજપરિવાર પરંપરાગત રીતે ચામુંડેશ્વરીને કુળદેવી માનતો આવ્યો છે અને દશેરાની શરૂઆત અહીંની પૂજાથી થાય છે.",
    ],
    history:
      "The shrine is of long-standing antiquity, with the present structure reflecting patronage by Hoysala, Vijayanagara and Wodeyar rulers. Exact dates are not stated here.",
    sig: "Chamundeshwari is regarded as the form of Durga who slew the buffalo demon Mahishasura, and she is the presiding goddess of Mysuru.",
    architecture:
      "A Dravidian temple with a seven-tier gopuram, a golden-roofed sanctum and a large stone Nandi along the ascent.",
    mythology:
      "Local tradition says Mysuru derives its name from Mahishasura (Mahishuru), who was killed here by the Goddess, hence the hill is associated with the Devi's victory.",
    festivals: [
      ["Mysuru Dasara (Navaratri)", "Ashada Fridays", "Vardhanti"],
      ["मैसूरु दशहरा (नवरात्रि)", "आषाढ़ शुक्रवार", "वर्धंती"],
      ["મૈસુરુ દશેરા (નવરાત્રિ)", "અષાઢ શુક્રવાર", "વર્ધંતી"],
    ],
    featured: true,
  }),

  ct("devi", ["devi"], {
    slug: "attukal",
    name: ["Attukal Bhagavathy Temple, Thiruvananthapuram", "अट्टुकल भगवती मंदिर, तिरुवनंतपुरम", "અટ્ટુકલ ભગવતી મંદિર, તિરુવનંતપુરમ"],
    deity: ["Attukal Amma (Bhagavathy)", "अट्टुकल अम्मा (भगवती)", "અટ્ટુકલ અમ્મા (ભગવતી)"],
    state: "kerala",
    city: ["Thiruvananthapuram", "तिरुवनंतपुरम", "તિરુવનંતપુરમ"],
    short: [
      "Attukal Bhagavathy Temple is famed for the Attukal Pongala, a vast gathering of women devotees.",
      "अट्टुकल भगवती मंदिर अट्टुकल पोंगाला के लिए प्रसिद्ध है, जो महिला श्रद्धालुओं का विशाल समागम है।",
      "અટ્ટુકલ ભગવતી મંદિર અટ્ટુકલ પોંગાલા માટે પ્રસિદ્ધ છે, જે મહિલા શ્રદ્ધાળુઓનો વિશાળ સમૂહ છે.",
    ],
    overview: [
      "During the annual Pongala, women cook sweet rice porridge in open-air clay pots across the streets of the city as an offering to the Goddess; it is reported to be among the largest annual gatherings of women in the world. Visitors should follow local administration advisories.",
      "वार्षिक पोंगाला के दौरान महिलाएँ नगर की सड़कों पर खुले में मिट्टी के बर्तनों में देवी को अर्पित करने के लिए मीठा चावल पकाती हैं; इसे विश्व के सबसे बड़े वार्षिक महिला समागमों में बताया जाता है। आगंतुक स्थानीय प्रशासन की सलाह का पालन करें।",
      "વાર્ષિક પોંગાલા દરમિયાન મહિલાઓ શહેરની શેરીઓમાં ખુલ્લામાં માટીના વાસણમાં દેવીને અર્પણ કરવા મીઠા ચોખા રાંધે છે; તેને વિશ્વના સૌથી મોટા વાર્ષિક મહિલા સમૂહોમાં ગણાવાય છે. મુલાકાતીઓ સ્થાનિક વહીવટની સલાહનું પાલન કરે.",
    ],
    history:
      "Local tradition links the temple to a Goddess appearance in the form of a young girl who requested a shrine; the structure has been developed over time with popular patronage. Exact dates are not stated here.",
    sig: "Attukal Amma is widely venerated as Kannaki or a form of Parvati, and the temple is nicknamed the 'Sabarimala of women' in popular parlance.",
    architecture:
      "A Kerala-style temple blended with Tamil Dravidian elements, with colourful sculptures on the gopuram depicting Devi legends.",
    mythology:
      "Tradition links the Goddess to Kannaki of Tamil epic Silappadikaram, who is said to have rested here after her wrath at Madurai.",
    festivals: [
      ["Attukal Pongala", "Navaratri", "Thookkam"],
      ["अट्टुकल पोंगाला", "नवरात्रि", "तूक्कम"],
      ["અટ્ટુકલ પોંગાલા", "નવરાત્રિ", "તૂક્કમ"],
    ],
    related: ["padmanabhaswamy"],
  }),
];

/* ------------------------------------------------------------------ hanuman */

export const hanumanTemples: Temple[] = [
  ct("hanuman", ["hanuman"], {
    slug: "salasar-balaji",
    name: ["Salasar Balaji Temple", "सालासर बालाजी मंदिर", "સાલાસર બાલાજી મંદિર"],
    deity: ["Lord Hanuman (Balaji)", "भगवान हनुमान (बालाजी)", "ભગવાન હનુમાન (બાલાજી)"],
    state: "rajasthan",
    city: ["Salasar (Churu)", "सालासर (चूरू)", "સાલાસર (ચુરુ)"],
    short: [
      "Salasar Balaji is one of Rajasthan's major Hanuman shrines, drawing devotees especially on Tuesdays and Saturdays.",
      "सालासर बालाजी राजस्थान के प्रमुख हनुमान तीर्थों में से है, जहाँ विशेषकर मंगलवार और शनिवार को भक्त आते हैं।",
      "સાલાસર બાલાજી રાજસ્થાનના મુખ્ય હનુમાન તીર્થોમાંનું એક છે, જ્યાં ખાસ કરીને મંગળવાર અને શનિવારે ભક્તો આવે છે.",
    ],
    overview: [
      "The temple draws large crowds during Hanuman Jayanti and Chaitra and Ashwin Poornima fairs. Devotees often tie coconuts or red threads as vows, and fulfil them with return visits.",
      "हनुमान जयंती तथा चैत्र और आश्विन पूर्णिमा मेलों में मंदिर में बड़ी भीड़ रहती है। श्रद्धालु अक्सर मन्नत के रूप में नारियल या लाल धागे बाँधते हैं और पूर्ण होने पर पुनः दर्शन करते हैं।",
      "હનુમાન જયંતી તથા ચૈત્ર અને આસો પૂર્ણિમાના મેળાઓમાં મંદિરમાં મોટી ભીડ રહે છે. શ્રદ્ધાળુઓ ઘણીવાર માનતા રૂપે નાળિયેર અથવા લાલ દોરા બાંધે છે અને પૂર્ણ થતાં ફરી દર્શન કરે છે.",
    ],
    history:
      "Local tradition recounts that the Hanuman image was discovered by a farmer and moved to Salasar, where the shrine was established by devotee Mohandas. Exact dates are not stated here.",
    sig: "The Hanuman here is shown with a distinctive bearded and moustached face, which is unusual in Hanuman iconography and a central part of the temple's local identity.",
    architecture:
      "A white marble temple with silver-plated doors and a relatively modest sanctum, set within a large complex with pilgrim facilities.",
    mythology:
      "Legend says the image appeared in a field and the devotee Mohandas recognised it as Balaji, asking for it to be moved to Salasar village.",
    festivals: [
      ["Hanuman Jayanti", "Chaitra Purnima fair", "Ashwin Purnima fair"],
      ["हनुमान जयंती", "चैत्र पूर्णिमा मेला", "आश्विन पूर्णिमा मेला"],
      ["હનુમાન જયંતી", "ચૈત્ર પૂર્ણિમા મેળો", "આસો પૂર્ણિમા મેળો"],
    ],
  }),

  ct("hanuman", ["hanuman"], {
    slug: "jakhu",
    name: ["Jakhu Temple, Shimla", "जाखू मंदिर, शिमला", "જાખૂ મંદિર, શિમલા"],
    deity: ["Lord Hanuman", "भगवान हनुमान", "ભગવાન હનુમાન"],
    state: "himachal",
    city: ["Shimla (Jakhu Hill)", "शिमला (जाखू पहाड़ी)", "શિમલા (જાખૂ ટેકરી)"],
    short: [
      "Jakhu Temple stands on the highest hill of Shimla, offering a sweeping Himalayan panorama.",
      "जाखू मंदिर शिमला की सबसे ऊँची पहाड़ी पर स्थित है, जहाँ से हिमालय का विस्तृत दृश्य दिखता है।",
      "જાખૂ મંદિર શિમલાની સૌથી ઊંચી ટેકરી પર આવેલું છે, જ્યાંથી હિમાલયનું વિશાળ દૃશ્ય દેખાય છે.",
    ],
    overview: [
      "The temple is reached by a steep walk or a ropeway from the Ridge. A very tall Hanuman statue stands near the temple. Monkeys are common on the route, so visitors should keep food and loose items secured.",
      "मंदिर तक रिज से तीखी चढ़ाई या रोपवे द्वारा पहुँचा जाता है। मंदिर के पास हनुमान की अत्यंत ऊँची प्रतिमा है। मार्ग में बंदर आम हैं, इसलिए खाने का सामान और ढीली वस्तुएँ सुरक्षित रखें।",
      "મંદિર સુધી રિજથી ઢાળવાળી ચડાઈ અથવા રોપવે દ્વારા પહોંચાય છે. મંદિર પાસે હનુમાનની અત્યંત ઊંચી પ્રતિમા છે. માર્ગમાં વાંદરા સામાન્ય છે, તેથી ખાવાનો સામાન અને ઢીલી વસ્તુઓ સુરક્ષિત રાખો.",
    ],
    history:
      "Local legend ties the hill to Hanuman's journey for the Sanjeevani herb. The temple's age is not reliably documented here and the surrounding facilities are modern.",
    sig: "Jakhu is a prominent Hanuman shrine of the western Himalayan region and a popular stop for Shimla visitors seeking spiritual calm and views.",
    architecture:
      "A small shrine with a modest shikhara, a viewing area and a very large Hanuman statue standing as a landmark on the hilltop.",
    mythology:
      "A popular story says Hanuman rested on the hill while searching for the Sanjeevani herb, where he met the sage Yaku (Jakhu), after whom the hill is named.",
    festivals: [
      ["Hanuman Jayanti", "Dussehra"],
      ["हनुमान जयंती", "दशहरा"],
      ["હનુમાન જયંતી", "દશેરા"],
    ],
  }),

  ct("hanuman", ["hanuman"], {
    slug: "mahavir-mandir-patna",
    name: ["Mahavir Mandir, Patna", "महावीर मंदिर, पटना", "મહાવીર મંદિર, પટના"],
    deity: ["Lord Hanuman (Mahavir)", "भगवान हनुमान (महावीर)", "ભગવાન હનુમાન (મહાવીર)"],
    state: "bihar",
    city: ["Patna", "पटना", "પટના"],
    short: [
      "Mahavir Mandir near Patna Junction is Bihar's busiest Hanuman temple, noted for charitable work.",
      "पटना जंक्शन के पास स्थित महावीर मंदिर बिहार का सबसे व्यस्त हनुमान मंदिर है, जो सेवा कार्यों के लिए जाना जाता है।",
      "પટના જંક્શન પાસેનું મહાવીર મંદિર બિહારનું સૌથી વ્યસ્ત હનુમાન મંદિર છે, જે સેવા કાર્યો માટે જાણીતું છે.",
    ],
    overview: [
      "The temple attracts crowds throughout the week, especially on Tuesdays and Saturdays, and is famed for its laddu naivedyam. The temple trust is associated with hospital and community service activities.",
      "मंदिर में सप्ताह भर भीड़ रहती है, विशेषकर मंगलवार और शनिवार को, और यह अपने लड्डू नैवेद्य के लिए प्रसिद्ध है। मंदिर ट्रस्ट अस्पताल और सामुदायिक सेवा कार्यों से जुड़ा है।",
      "મંદિરમાં આખા અઠવાડિયે ભીડ રહે છે, ખાસ કરીને મંગળવાર અને શનિવારે, અને તે તેના લાડુ નૈવેદ્ય માટે પ્રસિદ્ધ છે. મંદિર ટ્રસ્ટ હોસ્પિટલ અને સમુદાય સેવા કાર્યો સાથે જોડાયેલું છે.",
    ],
    history:
      "A Hanuman shrine at this site is old in local memory, and the present large temple complex was developed in recent decades. Exact dates are not stated here.",
    sig: "A major urban Hanuman temple, representing Hanuman as Mahavir, the mighty one, and a centre of devotional gatherings in Bihar.",
    architecture:
      "A multi-storey temple with a central Hanuman sanctum and additional shrines, in contemporary North Indian temple style.",
    mythology:
      "The temple venerates Hanuman as the devoted servant of Rama; Hanuman Chalisa recitations and Sundarkand paths are central to worship.",
    festivals: [
      ["Hanuman Jayanti", "Ram Navami"],
      ["हनुमान जयंती", "रामनवमी"],
      ["હનુમાન જયંતી", "રામનવમી"],
    ],
  }),

  ct("hanuman", ["hanuman"], {
    slug: "hanuman-garh",
    name: ["Hanuman Garhi, Ayodhya", "हनुमान गढ़ी, अयोध्या", "હનુમાન ગઢી, અયોધ્યા"],
    deity: ["Lord Hanuman", "भगवान हनुमान", "ભગવાન હનુમાન"],
    state: "uttarPradesh",
    city: ["Ayodhya", "अयोध्या", "અયોધ્યા"],
    short: [
      "Hanuman Garhi is the hilltop fort-temple that is traditionally visited first in Ayodhya.",
      "हनुमान गढ़ी अयोध्या का पहाड़ी किले जैसा मंदिर है, जिसे परंपरा में सबसे पहले देखा जाता है।",
      "હનુમાન ગઢી અયોધ્યાનું ટેકરી પરનું કિલ્લા જેવું મંદિર છે, જેને પરંપરામાં સૌથી પહેલાં જોવામાં આવે છે.",
    ],
    overview: [
      "The temple stands on a mound reached by a flight of steps and is regarded as Hanuman's seat as Ayodhya's guardian. Pilgrims customarily seek his permission before visiting the Ram temple and other sites in the city.",
      "मंदिर एक टीले पर स्थित है जहाँ सीढ़ियों से पहुँचा जाता है और इसे अयोध्या के रक्षक के रूप में हनुमान का आसन माना जाता है। श्रद्धालु नगर में राम मंदिर तथा अन्य स्थलों के दर्शन से पहले उनकी अनुमति लेने की परंपरा निभाते हैं।",
      "મંદિર ટેકરા પર આવેલું છે જ્યાં પગથિયાં દ્વારા પહોંચાય છે અને તેને અયોધ્યાના રક્ષક તરીકે હનુમાનનું આસન ગણવામાં આવે છે. શ્રદ્ધાળુઓ શહેરમાં રામ મંદિર અને અન્ય સ્થળોના દર્શન પહેલાં તેમની અનુમતિ લેવાની પરંપરા નિભાવે છે.",
    ],
    history:
      "The Garhi in its present form is traditionally associated with Nawabi-era patronage in the 18th century, according to common accounts, on an older site of Hanuman worship. Exact dates are not stated here.",
    sig: "Hanuman is regarded here as Ayodhya's protector (Kotwal), and the temple is an integral part of the city's pilgrimage circuit.",
    architecture:
      "A fort-like complex with bastions, a series of steps and a courtyard with the main Hanuman image and a shrine to Mother Anjani.",
    mythology:
      "Tradition says Hanuman lived at this spot to guard Ayodhya after Rama departed for his heavenly abode, and the garhi marks that residence.",
    festivals: [
      ["Hanuman Jayanti", "Ram Navami", "Kartik Purnima Parikrama"],
      ["हनुमान जयंती", "रामनवमी", "कार्तिक पूर्णिमा परिक्रमा"],
      ["હનુમાન જયંતી", "રામનવમી", "કારતક પૂર્ણિમા પરિક્રમા"],
    ],
  }),
];

/* ------------------------------------------------------------------- ganesh */

export const ganeshTemples: Temple[] = [
  ct("ganesh", ["ganesh"], {
    slug: "siddhi-vinayak-mumbai",
    name: ["Siddhi Vinayak (Ganesh Tradition View), Mumbai", "सिद्धि विनायक (गणेश परंपरा दृष्टिकोण), मुंबई", "સિદ્ધિ વિનાયક (ગણેશ પરંપરા દૃષ્ટિ), મુંબઈ"],
    deity: ["Lord Ganesha (Siddhivinayak)", "भगवान गणेश (सिद्धिविनायक)", "ભગવાન ગણેશ (સિદ્ધિવિનાયક)"],
    state: "maharashtra",
    city: ["Mumbai (Prabhadevi)", "मुंबई (प्रभादेवी)", "મુંબઈ (પ્રભાદેવી)"],
    short: [
      "A Ganesha-tradition page for Mumbai's Siddhi Vinayak, covering its role in Maharashtra's Ganapati devotion.",
      "मुंबई के सिद्धि विनायक का गणेश परंपरा पृष्ठ, जो महाराष्ट्र की गणपति भक्ति में उसकी भूमिका बताता है।",
      "મુંબઈના સિદ્ધિ વિનાયકનું ગણેશ પરંપરા પૃષ્ઠ, જે મહારાષ્ટ્રની ગણપતિ ભક્તિમાં તેની ભૂમિકા દર્શાવે છે.",
    ],
    overview: [
      "This page treats Siddhi Vinayak within the wider Ganapati tradition of Maharashtra, from Ashtavinayak circuits to the public Ganeshotsav. See the Famous Temples page 'siddhivinayak' for visitor logistics.",
      "यह पृष्ठ सिद्धि विनायक को महाराष्ट्र की व्यापक गणपति परंपरा — अष्टविनायक यात्रा से सार्वजनिक गणेशोत्सव तक — के भीतर प्रस्तुत करता है। यात्रा विवरण के लिए प्रसिद्ध मंदिर पृष्ठ 'siddhivinayak' देखें।",
      "આ પૃષ્ઠ સિદ્ધિ વિનાયકને મહારાષ્ટ્રની વ્યાપક ગણપતિ પરંપરા — અષ્ટવિનાયક યાત્રાથી જાહેર ગણેશોત્સવ સુધી — માં રજૂ કરે છે. મુસાફરી વિગતો માટે પ્રસિદ્ધ મંદિર પૃષ્ઠ 'siddhivinayak' જુઓ.",
    ],
    history:
      "Ganesha worship has deep roots in Maharashtra, with public festivals gaining prominence during the colonial era. The temple's own history is described on the Famous Temples page.",
    sig: "Ganesha, as Vighnaharta and Siddhidata, is invoked at the beginning of all ventures, and the right-trunked Siddhi form is considered especially potent.",
    architecture:
      "A modern multi-storey temple with a central dome and a sanctum with a black stone Ganesha flanked by Riddhi and Siddhi.",
    mythology:
      "Ganesha's birth from Parvati and his elephant head granted by Shiva are the core tales; the Mudgala and Ganesha Puranas elaborate his many forms.",
    festivals: [
      ["Ganesh Chaturthi", "Sankashti Chaturthi", "Angarki Chaturthi"],
      ["गणेश चतुर्थी", "संकष्टी चतुर्थी", "अंगारकी चतुर्थी"],
      ["ગણેશ ચતુર્થી", "સંકષ્ટી ચતુર્થી", "અંગારકી ચતુર્થી"],
    ],
    related: ["siddhivinayak", "dagdusheth", "ashtavinayak-theur"],
    notes: "Companion page to 'siddhivinayak' in the Famous Temples section, covering the same temple from the Ganesha-tradition perspective.",
  }),

  ct("ganesh", ["ganesh"], {
    slug: "dagdusheth",
    name: ["Shrimant Dagdusheth Halwai Ganpati Temple, Pune", "श्रीमंत दगडूशेठ हलवाई गणपति मंदिर, पुणे", "શ્રીમંત દગડુશેઠ હલવાઈ ગણપતિ મંદિર, પુણે"],
    deity: ["Lord Ganesha (Dagdusheth Ganpati)", "भगवान गणेश (दगडूशेठ गणपति)", "ભગવાન ગણેશ (દગડુશેઠ ગણપતિ)"],
    state: "maharashtra",
    city: ["Pune", "पुणे", "પુણે"],
    short: [
      "Dagdusheth Ganpati is Pune's most celebrated Ganesha temple, known for its grand Ganeshotsav.",
      "दगडूशेठ गणपति पुणे का सर्वाधिक प्रसिद्ध गणेश मंदिर है, जो अपने भव्य गणेशोत्सव के लिए जाना जाता है।",
      "દગડુશેઠ ગણપતિ પુણેનું સૌથી પ્રખ્યાત ગણેશ મંદિર છે, જે તેના ભવ્ય ગણેશોત્સવ માટે જાણીતું છે.",
    ],
    overview: [
      "The temple's ornate Ganesha idol is decorated with large quantities of gold jewellery and attracts huge crowds during Ganesh Chaturthi. The temple trust runs various social service activities.",
      "मंदिर की अलंकृत गणेश प्रतिमा भारी मात्रा में स्वर्ण आभूषणों से सजी रहती है और गणेश चतुर्थी पर भारी भीड़ आती है। मंदिर ट्रस्ट विभिन्न सामाजिक सेवा कार्य चलाता है।",
      "મંદિરની શણગારેલી ગણેશ પ્રતિમા મોટા પ્રમાણમાં સોનાના આભૂષણોથી સજાયેલી રહે છે અને ગણેશ ચતુર્થી પર ભારે ભીડ આવે છે. મંદિર ટ્રસ્ટ વિવિધ સામાજિક સેવા કાર્યો ચલાવે છે.",
    ],
    history:
      "The temple was founded in the 19th century by a Pune sweet-maker (halwai) in memory of his son, according to local accounts, and became a centre of the public Ganeshotsav. Exact dates are not stated here.",
    sig: "A leading symbol of Pune's Ganeshotsav tradition and of community devotion in Maharashtra.",
    architecture:
      "A modest temple with a decorated facade and a sanctum with the Ganesha idol, usually seen with ornate ornaments and flower garlands.",
    mythology:
      "Dagdusheth Ganpati is worshipped as Vighnaharta; the story of the founder's vow and devotion is part of popular temple lore.",
    festivals: [
      ["Ganesh Chaturthi (Ganeshotsav)", "Sankashti Chaturthi", "Anant Chaturdashi"],
      ["गणेश चतुर्थी (गणेशोत्सव)", "संकष्टी चतुर्थी", "अनंत चतुर्दशी"],
      ["ગણેશ ચતુર્થી (ગણેશોત્સવ)", "સંકષ્ટી ચતુર્થી", "અનંત ચતુર્દશી"],
    ],
    related: ["ashtavinayak-theur", "siddhi-vinayak-mumbai"],
  }),

  ct("ganesh", ["ganesh"], {
    slug: "ashtavinayak-theur",
    name: ["Chintamani Ganpati, Theur (Ashtavinayak)", "चिंतामणि गणपति, थेऊर (अष्टविनायक)", "ચિંતામણિ ગણપતિ, થેઉર (અષ્ટવિનાયક)"],
    deity: ["Lord Ganesha (Chintamani)", "भगवान गणेश (चिंतामणि)", "ભગવાન ગણેશ (ચિંતામણિ)"],
    state: "maharashtra",
    city: ["Theur (Pune district)", "थेऊर (पुणे जिला)", "થેઉર (પુણે જિલ્લો)"],
    short: [
      "Theur's Chintamani Ganpati is one of the eight Ashtavinayak shrines of Maharashtra.",
      "थेऊर का चिंतामणि गणपति महाराष्ट्र के आठ अष्टविनायक तीर्थों में से एक है।",
      "થેઉરનું ચિંતામણિ ગણપતિ મહારાષ્ટ્રના આઠ અષ્ટવિનાયક તીર્થોમાંનું એક છે.",
    ],
    overview: [
      "The Ashtavinayak yatra covers eight self-manifested Ganesha shrines, traditionally visited in a prescribed order. Theur lies on the Mula-Mutha river near Pune, and its temple is associated with Peshwa-era devotion.",
      "अष्टविनायक यात्रा आठ स्वयंभू गणेश तीर्थों को समेटती है, जिन्हें परंपरागत रूप से निर्धारित क्रम में देखा जाता है। थेऊर पुणे के निकट मुला-मुठा नदी पर है और इसका मंदिर पेशवा-काल की भक्ति से जुड़ा है।",
      "અષ્ટવિનાયક યાત્રા આઠ સ્વયંભૂ ગણેશ તીર્થોને આવરે છે, જે પરંપરાગત રીતે નિર્ધારિત ક્રમમાં કરાય છે. થેઉર પુણે પાસે મુળા-મુઠા નદી પર છે અને તેનું મંદિર પેશવા-કાળની ભક્તિ સાથે જોડાયેલું છે.",
    ],
    history:
      "The temple is associated in tradition with the Peshwa rulers of the 18th century, notably Madhavrao I, who is said to have patronised and frequented it. Exact dates are not stated here.",
    sig: "Chintamani is regarded as the Ganesha who frees devotees from worry (chinta), and the shrine is a key part of the Ashtavinayak circuit.",
    architecture:
      "A stone temple with a wooden hall (sabhamandap) in Peshwa-era style, with a sanctum housing a swayambhu Ganesha facing east.",
    mythology:
      "Local legend tells of Ganesha retrieving the Chintamani gem from the greedy Gana king; Kapila Muni is said to have enshrined the jewel on Ganesha's neck.",
    festivals: [
      ["Ganesh Chaturthi", "Magha Ganesh Jayanti", "Sankashti Chaturthi"],
      ["गणेश चतुर्थी", "माघ गणेश जयंती", "संकष्टी चतुर्थी"],
      ["ગણેશ ચતુર્થી", "માઘ ગણેશ જયંતી", "સંકષ્ટી ચતુર્થી"],
    ],
    related: ["dagdusheth", "siddhi-vinayak-mumbai"],
  }),

  ct("ganesh", ["ganesh"], {
    slug: "kanipakam",
    name: ["Varasiddhi Vinayaka Temple, Kanipakam", "वरसिद्धि विनायक मंदिर, कणिपाकम", "વરસિદ્ધિ વિનાયક મંદિર, કણિપાકમ"],
    deity: ["Lord Ganesha (Varasiddhi Vinayaka)", "भगवान गणेश (वरसिद्धि विनायक)", "ભગવાન ગણેશ (વરસિદ્ધિ વિનાયક)"],
    state: "andhraPradesh",
    city: ["Kanipakam (Chittoor)", "कणिपाकम (चित्तूर)", "કણિપાકમ (ચિત્તૂર)"],
    short: [
      "Kanipakam's self-manifested Ganesha is known for its oath-taking tradition and its legend of a growing idol.",
      "कणिपाकम का स्वयंभू गणेश अपनी शपथ-परंपरा और बढ़ती मूर्ति की कथा के लिए जाना जाता है।",
      "કણિપાકમના સ્વયંભૂ ગણેશ તેની શપથ-પરંપરા અને વધતી મૂર્તિની કથા માટે જાણીતા છે.",
    ],
    overview: [
      "The temple sits beside a river and is visited year-round, with large gatherings on Ganesh Chaturthi. Many people traditionally take solemn oaths of truth in front of the deity to resolve disputes.",
      "मंदिर नदी के तट पर है और वर्ष भर दर्शन होते हैं, गणेश चतुर्थी पर भारी समागम होता है। अनेक लोग विवाद सुलझाने के लिए देवता के सामने सत्य की शपथ लेने की परंपरा निभाते हैं।",
      "મંદિર નદી કિનારે છે અને આખું વર્ષ દર્શન થાય છે, ગણેશ ચતુર્થી પર મોટો સમૂહ થાય છે. ઘણા લોકો વિવાદ ઉકેલવા દેવતા સામે સત્યની શપથ લેવાની પરંપરા નિભાવે છે.",
    ],
    history:
      "The temple is traditionally dated to early Chola times and was expanded by Vijayanagara rulers, according to temple accounts. Exact dates are not stated here and should be verified from official sources.",
    sig: "Ganesha here is believed to guard truth, and the shrine has a unique role as a place for solemn vows.",
    architecture:
      "A Dravidian-style temple with a modest sanctum for the self-manifested Ganesha idol and a pillared mandapa.",
    mythology:
      "According to local legend, the idol was found while digging a well and is said to keep growing in size, with a silver armour fitted in the past to accommodate it.",
    festivals: [
      ["Ganesh Chaturthi Brahmotsavam", "Vinayaka Chavithi"],
      ["गणेश चतुर्थी ब्रह्मोत्सव", "विनायक चविथि"],
      ["ગણેશ ચતુર્થી બ્રહ્મોત્સવ", "વિનાયક ચવિથિ"],
    ],
  }),
];

/* -------------------------------------------------------------------- other */

export const otherTemples: Temple[] = [
  ct("other", ["other"], {
    slug: "sai-baba-shirdi",
    name: ["Sai Baba of Shirdi — Teachings & Pilgrimage", "शिरडी के साईं बाबा — शिक्षाएँ और तीर्थयात्रा", "શિરડીના સાંઈ બાબા — શિક્ષા અને તીર્થયાત્રા"],
    deity: ["Sri Sai Baba of Shirdi", "श्री शिरडी साईं बाबा", "શ્રી શિરડી સાંઈ બાબા"],
    state: "maharashtra",
    city: ["Shirdi", "शिरडी", "શિરડી"],
    coords: [19.7669, 74.4767],
    short: [
      "A pilgrimage and teachings page on Sai Baba of Shirdi, a saint revered across faith traditions.",
      "शिरडी के साईं बाबा पर तीर्थ और शिक्षाओं का पृष्ठ, जो विभिन्न धर्मों में पूजित संत हैं।",
      "શિરડીના સાંઈ બાબા પર તીર્થ અને શિક્ષાઓનું પૃષ્ઠ, જે વિવિધ ધર્મોમાં પૂજાતા સંત છે.",
    ],
    overview: [
      "Beyond the temple, Shirdi is associated with Dwarkamai, Chavadi, Gurusthan and Lendi Baug, each connected with episodes from Sai Baba's life. His message of 'Shraddha and Saburi' — faith and patience — and 'Sabka Malik Ek' attracts people of many backgrounds.",
      "मंदिर के अतिरिक्त शिरडी द्वारकामाई, चावड़ी, गुरुस्थान और लेंडी बाग से जुड़ी है, जो साईं बाबा के जीवन-प्रसंगों से संबंधित हैं। 'श्रद्धा और सबूरी' तथा 'सबका मालिक एक' का उनका संदेश अनेक पृष्ठभूमियों के लोगों को आकर्षित करता है।",
      "મંદિર ઉપરાંત શિરડી દ્વારકામાઈ, ચાવડી, ગુરુસ્થાન અને લેંડી બાગ સાથે જોડાયેલી છે, જે સાંઈ બાબાના જીવન-પ્રસંગો સાથે સંબંધિત છે. 'શ્રદ્ધા અને સબૂરી' તથા 'સબકા માલિક એક'નો તેમનો સંદેશ અનેક પૃષ્ઠભૂમિના લોકોને આકર્ષે છે.",
    ],
    history:
      "Details of Sai Baba's birth and early life are uncertain. In common accounts he lived in Shirdi in the late 19th and early 20th centuries; accounts of specific dates vary and are not asserted here.",
    sig: "Sai Baba is regarded by devotees as a guru and divine presence who bridged religious boundaries, and Shirdi is a major pilgrimage in Maharashtra.",
    architecture:
      "The main complex includes the Samadhi Mandir, Dwarkamai (the mosque where he lived), Chavadi, Lendi Baug and the Sai Baba Museum, forming a connected pilgrimage route.",
    mythology:
      "Rather than classical myth, Sai Baba's story is told through devotional narratives such as the Sai Satcharita, which records miracles and teachings.",
    festivals: [
      ["Guru Purnima", "Ram Navami", "Vijayadashami"],
      ["गुरु पूर्णिमा", "रामनवमी", "विजयादशमी"],
      ["ગુરુ પૂર્ણિમા", "રામનવમી", "વિજયાદશમી"],
    ],
    related: ["shirdi-sai"],
    notes: "Companion page to 'shirdi-sai' in the Famous Temples section. Sai Baba is a syncretic saint: some devotees regard him as a Hindu guru, others as a Sufi-influenced fakir, and many honour both.",
    extraSources: [{ title: "Sai Satcharita (devotional biography)", note: "A traditional devotional text on Sai Baba's life and teachings; it is hagiographic in nature." }],
  }),

  ct("other", ["other", "famous"], {
    slug: "iskcon-bangalore",
    name: ["ISKCON Sri Radha Krishna Temple, Bangalore", "इस्कॉन श्री राधा कृष्ण मंदिर, बेंगलुरु", "ઇસ્કોન શ્રી રાધા કૃષ્ણ મંદિર, બેંગલુરુ"],
    deity: ["Sri Radha-Krishna and Sri Krishna-Balarama", "श्री राधा-कृष्ण और श्री कृष्ण-बलराम", "શ્રી રાધા-કૃષ્ણ અને શ્રી કૃષ્ણ-બલરામ"],
    state: "karnataka",
    city: ["Bengaluru (Rajajinagar)", "बेंगलुरु (राजाजीनगर)", "બેંગલુરુ (રાજાજીનગર)"],
    short: [
      "ISKCON Bangalore is a large Krishna temple complex on Hare Krishna Hill in Rajajinagar.",
      "इस्कॉन बेंगलुरु राजाजीनगर में हरे कृष्ण पहाड़ी पर स्थित विशाल कृष्ण मंदिर परिसर है।",
      "ઇસ્કોન બેંગલુરુ રાજાજીનગરમાં હરે કૃષ્ણ ટેકરી પર આવેલું વિશાળ કૃષ્ણ મંદિર સંકુલ છે.",
    ],
    overview: [
      "The temple blends modern and South Indian temple design and hosts cultural programmes, a Vedic museum and a large community kitchen programme. Security checks and queue systems are in place; check the official ISKCON Bangalore website for timings and entry arrangements.",
      "मंदिर आधुनिक और दक्षिण भारतीय मंदिर डिज़ाइन का मेल है और यहाँ सांस्कृतिक कार्यक्रम, वैदिक संग्रहालय और बड़ा सामुदायिक रसोई कार्यक्रम होता है। सुरक्षा जाँच और कतार प्रणाली लागू है; समय और प्रवेश व्यवस्था के लिए इस्कॉन बेंगलुरु की आधिकारिक वेबसाइट देखें।",
      "મંદિર આધુનિક અને દક્ષિણ ભારતીય મંદિર ડિઝાઇનનું મિશ્રણ છે અને અહીં સાંસ્કૃતિક કાર્યક્રમો, વૈદિક સંગ્રહાલય અને મોટો સામુદાયિક રસોડા કાર્યક્રમ થાય છે. સુરક્ષા તપાસ અને કતાર વ્યવસ્થા છે; સમય અને પ્રવેશ વ્યવસ્થા માટે ઇસ્કોન બેંગલુરુની અધિકૃત વેબસાઇટ જુઓ.",
    ],
    history:
      "The temple was established by ISKCON Bangalore in the late 20th century as part of the movement's growth in India. Exact dates are not stated here.",
    sig: "A leading centre of the Gaudiya Vaishnava tradition in South India, noted for its outreach and food-relief initiatives through associated charities.",
    architecture:
      "A hilltop complex with a Dravidian-influenced gopuram, a large main hall, Vedic cultural exhibits and a landscaped approach.",
    mythology:
      "Worship centres on Radha-Krishna, drawing from the Bhagavata Purana and the teachings of Chaitanya Mahaprabhu.",
    festivals: [
      ["Janmashtami", "Radhashtami", "Brahmotsava"],
      ["जन्माष्टमी", "राधाष्टमी", "ब्रह्मोत्सव"],
      ["જન્માષ્ટમી", "રાધાષ્ટમી", "બ્રહ્મોત્સવ"],
    ],
    related: ["iskcon-vrindavan"],
  }),

  ct("other", ["other"], {
    slug: "lotus-temple-context",
    name: ["Lotus Temple (Bahá'í House of Worship) — Cultural Context", "लोटस टेम्पल (बहाई उपासना मंदिर) — सांस्कृतिक संदर्भ", "લોટસ ટેમ્પલ (બહાઈ ઉપાસના મંદિર) — સાંસ્કૃતિક સંદર્ભ"],
    deity: ["Not a Hindu temple — Bahá'í House of Worship open to all faiths", "हिंदू मंदिर नहीं — सभी धर्मों के लिए खुला बहाई उपासना मंदिर", "હિંદુ મંદિર નથી — બધા ધર્મો માટે ખુલ્લું બહાઈ ઉપાસના મંદિર"],
    state: "delhi",
    city: ["New Delhi (Kalkaji)", "नई दिल्ली (कालकाजी)", "નવી દિલ્હી (કાલકાજી)"],
    coords: [28.5535, 77.2588],
    short: [
      "The Lotus Temple is a lotus-shaped Bahá'í House of Worship in Delhi, included here as a cultural context page.",
      "लोटस टेम्पल दिल्ली में कमल के आकार का बहाई उपासना मंदिर है, जिसे यहाँ सांस्कृतिक संदर्भ पृष्ठ के रूप में रखा गया है।",
      "લોટસ ટેમ્પલ દિલ્હીમાં કમળના આકારનું બહાઈ ઉપાસના મંદિર છે, જેને અહીં સાંસ્કૃતિક સંદર્ભ પૃષ્ઠ તરીકે રાખ્યું છે.",
    ],
    overview: [
      "This is not a Hindu temple. The Bahá'í House of Worship welcomes people of all religions for silent prayer and meditation, and its lotus-inspired design nods to a flower treasured in Indian traditions. It appears on this portal only as a cultural landmark for visitors to Delhi.",
      "यह हिंदू मंदिर नहीं है। बहाई उपासना मंदिर सभी धर्मों के लोगों का मौन प्रार्थना और ध्यान के लिए स्वागत करता है, और इसकी कमल-प्रेरित रचना भारतीय परंपराओं में प्रिय पुष्प की ओर संकेत करती है। यह पोर्टल पर केवल दिल्ली आने वाले आगंतुकों के लिए सांस्कृतिक स्थल के रूप में दर्शाया गया है।",
      "આ હિંદુ મંદિર નથી. બહાઈ ઉપાસના મંદિર બધા ધર્મોના લોકોનું મૌન પ્રાર્થના અને ધ્યાન માટે સ્વાગત કરે છે, અને તેની કમળ-પ્રેરિત રચના ભારતીય પરંપરાઓમાં પ્રિય પુષ્પ તરફ સંકેત કરે છે. આ પોર્ટલ પર તે માત્ર દિલ્હીના મુલાકાતીઓ માટે સાંસ્કૃતિક સ્થળ તરીકે દર્શાવાયું છે.",
    ],
    history:
      "The House of Worship was completed in the 1980s following a design by an Iranian-Canadian architect, and it opened to the public soon after. It is one of several Bahá'í Houses of Worship around the world.",
    sig: "For Bahá'ís it is a place for prayer, scripture reading and meditation; for many visitors it is a serene landmark symbolising openness and unity.",
    architecture:
      "Twenty-seven free-standing marble-clad petals form nine sides around a central hall, surrounded by pools and landscaped gardens.",
    mythology:
      "There is no mythology tied to the building; the lotus symbol is widely cherished in Hindu, Buddhist and Jain iconography, which helps explain the structure's popularity among Indian visitors.",
    notes: "Context page: this is a Bahá'í House of Worship, not a Hindu temple. It is included as a cultural landmark; please observe silence and the site's etiquette.",
    extraSources: [{ title: "Bahá'í House of Worship, New Delhi — official visitor information", note: "Consult official channels for visiting hours and etiquette." }],
    best: [
      "Winter months are comfortable; weekdays are quieter. Check the days when the House of Worship is closed.",
      "सर्दियों के महीने सुखद हैं; कार्यदिवस शांत रहते हैं। बंद रहने के दिन जाँच लें।",
      "શિયાળાના મહિના સુખદ છે; કામકાજના દિવસો શાંત રહે છે. બંધ રહેવાના દિવસો ચકાસો.",
    ],
  }),

  ct("other", ["other"], {
    slug: "bahubali-shravanabelagola",
    name: ["Bahubali (Gommateshwara), Shravanabelagola — Cultural Context", "बाहुबली (गोम्मटेश्वर), श्रवणबेळगोळ — सांस्कृतिक संदर्भ", "બાહુબલી (ગોમ્મટેશ્વર), શ્રવણબેળગોળ — સાંસ્કૃતિક સંદર્ભ"],
    deity: ["Lord Bahubali (Gommateshwara) — a Jain pilgrimage site", "भगवान बाहुबली (गोम्मटेश्वर) — जैन तीर्थ", "ભગવાન બાહુબલી (ગોમ્મટેશ્વર) — જૈન તીર્થ"],
    state: "karnataka",
    city: ["Shravanabelagola (Hassan)", "श्रवणबेळगोळ (हासन)", "શ્રવણબેળગોળ (હાસન)"],
    coords: [12.859, 76.4846],
    short: [
      "Shravanabelagola's colossal Bahubali statue is a Jain pilgrimage monument included here as cultural context.",
      "श्रवणबेळगोळ की विशाल बाहुबली प्रतिमा जैन तीर्थ स्मारक है, जिसे यहाँ सांस्कृतिक संदर्भ के रूप में शामिल किया गया है।",
      "શ્રવણબેળગોળની વિશાળ બાહુબલી પ્રતિમા જૈન તીર્થ સ્મારક છે, જેને અહીં સાંસ્કૃતિક સંદર્ભ તરીકે સામેલ કર્યું છે.",
    ],
    overview: [
      "This is not a Hindu temple. Shravanabelagola is one of the most important Jain pilgrimage centres, with a monolithic standing statue of Bahubali on Vindhyagiri hill reached by a long flight of steps. It is included on this portal as a pilgrimage and cultural destination for travellers in Karnataka.",
      "यह हिंदू मंदिर नहीं है। श्रवणबेळगोळ जैन धर्म के प्रमुख तीर्थ केंद्रों में है, जहाँ विंध्यगिरि पहाड़ी पर बाहुबली की एकाश्म खड़ी प्रतिमा लंबी सीढ़ियों से पहुँची जाती है। यह कर्नाटक के यात्रियों के लिए तीर्थ और सांस्कृतिक गंतव्य के रूप में इस पोर्टल पर शामिल है।",
      "આ હિંદુ મંદિર નથી. શ્રવણબેળગોળ જૈન ધર્મના મુખ્ય તીર્થ કેન્દ્રોમાંનું એક છે, જ્યાં વિંધ્યગિરિ ટેકરી પર બાહુબલીની એકાશ્મ ઊભી પ્રતિમા લાંબા પગથિયાં દ્વારા પહોંચાય છે. તે કર્ણાટકના પ્રવાસીઓ માટે તીર્થ અને સાંસ્કૃતિક ગંતવ્ય તરીકે આ પોર્ટલ પર સામેલ છે.",
    ],
    history:
      "The statue is generally attributed to the Ganga dynasty era and dated to around the 10th century, with its commissioning traditionally credited to the minister and commander Chavundaraya. Exact dates are not asserted here.",
    sig: "Bahubali represents renunciation and non-violence in Jain tradition. The Mahamastakabhisheka, a head-anointing ceremony held roughly once in twelve years, draws very large gatherings.",
    architecture:
      "A granite statue of about 17 metres (roughly 57 feet) carved from a single block, standing on Vindhyagiri hill with a courtyard, and neighbouring Chandragiri hill with older Jain basadis.",
    mythology:
      "In Jain tradition Bahubali, son of the first Tirthankara Rishabhanatha, renounced his kingdom after a struggle with his brother Bharata and attained liberation through deep meditation.",
    festivals: [
      ["Mahamastakabhisheka (periodic, about every 12 years)", "Mahavir Jayanti"],
      ["महामस्तकाभिषेक (आवधिक, लगभग हर 12 वर्ष)", "महावीर जयंती"],
      ["મહામસ્તકાભિષેક (સમયાંતરે, લગભગ દર 12 વર્ષે)", "મહાવીર જયંતી"],
    ],
    notes: "Context page: Shravanabelagola is a Jain pilgrimage site, not a Hindu temple. It appears on this portal as a pilgrimage and cultural destination; please follow local customs, including footwear rules.",
    extraSources: [SRC_ASI, { title: "Traditional Jain accounts of Bahubali", note: "Used for the legend summary; Jain sources should be consulted for authoritative narratives." }],
  }),
];

/** All category temples in a single array (famous, ancient, shiva, vishnu, devi, hanuman, ganesh, other). */
export const categoryTemples: Temple[] = [
  ...famousTemples,
  ...ancientTemples,
  ...shivaTemples,
  ...vishnuTemples,
  ...deviTemples,
  ...hanumanTemples,
  ...ganeshTemples,
  ...otherTemples,
];
