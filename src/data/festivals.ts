import { L, LA } from "@/data/helpers";
import type { LocalizedString, LocalizedStringArray } from "@/types/locale";
import type { TempleSource } from "@/types/temple";

export interface Festival {
  id: string;
  slug: string;
  name: LocalizedString;
  shortDescription: LocalizedString;
  overview: LocalizedString;
  significance: LocalizedString;
  rituals: LocalizedStringArray;
  regionalCelebrations: LocalizedString;
  /** Guidance only — festival dates follow the lunar calendar and change each year. */
  typicalPeriod: LocalizedString;
  relatedTempleIds: string[];
  coverImage: string;
  gallery: string[];
  seo: {
    title: LocalizedString;
    description: LocalizedString;
    keywords: LocalizedStringArray;
  };
  sources: TempleSource[];
  lastVerified: string;
}

const img = (slug: string) => ({
  coverImage: `/images/festivals/${slug}/cover.jpg`,
  gallery: [
    `/images/festivals/${slug}/cover.jpg`,
    `/images/festivals/${slug}/gallery-01.jpg`,
    `/images/festivals/${slug}/gallery-02.jpg`,
  ],
});

const DATE_GUIDANCE = (en: string, hi: string, gu: string) =>
  L(
    `${en} Exact dates change every year with the lunar calendar; verify the current year's date from a trusted panchang or official announcements.`,
    `${hi} सटीक तिथियाँ चंद्र पंचांग के अनुसार हर वर्ष बदलती हैं; चालू वर्ष की तिथि किसी विश्वसनीय पंचांग या आधिकारिक घोषणा से जाँचें।`,
    `${gu} ચોક્કસ તારીખો ચંદ્ર પંચાંગ મુજબ દર વર્ષે બદલાય છે; ચાલુ વર્ષની તારીખ વિશ્વસનીય પંચાંગ અથવા અધિકૃત જાહેરાતથી ચકાસો.`
  );

const SRC_TRADITION: TempleSource = {
  title: "Traditional accounts and Puranic narratives",
  note: "Festival stories are summarised from widely retold traditions; regional variations exist.",
};
const SRC_PANCHANG: TempleSource = {
  title: "Hindu panchang (lunar calendar) conventions",
  note: "Festival dates depend on tithi and region and vary yearly; this page gives guidance, not fixed dates.",
};

export const festivals: Festival[] = [
  {
    id: "diwali",
    slug: "diwali",
    name: L("Diwali", "दीपावली", "દિવાળી"),
    shortDescription: L(
      "Diwali, the festival of lights, celebrates the victory of light over darkness with lamps, rangoli and Lakshmi Puja.",
      "दीपावली, प्रकाश का पर्व, दीपों, रंगोली और लक्ष्मी पूजन के साथ अंधकार पर प्रकाश की विजय का उत्सव है।",
      "દિવાળી, પ્રકાશનો તહેવાર, દીવા, રંગોળી અને લક્ષ્મી પૂજન સાથે અંધકાર પર પ્રકાશના વિજયની ઉજવણી છે."
    ),
    overview: L(
      "Diwali is a multi-day festival observed across India and by Hindus worldwide, marked by clay lamps, decorations, sweets, family gatherings and prayers. Traditions around the five days (including Dhanteras, Naraka Chaturdashi, Lakshmi Puja, Govardhan Puja and Bhai Dooj) vary by region.",
      "दीपावली भारत भर में और विश्व भर के हिंदुओं द्वारा मनाया जाने वाला बहु-दिवसीय पर्व है, जिसमें मिट्टी के दीप, सजावट, मिठाइयाँ, पारिवारिक मिलन और पूजा होती है। पाँच दिनों (धनतेरस, नरक चतुर्दशी, लक्ष्मी पूजन, गोवर्धन पूजा और भाई दूज सहित) की परंपराएँ क्षेत्र के अनुसार भिन्न हैं।",
      "દિવાળી ભારતભરમાં અને વિશ્વભરના હિંદુઓ દ્વારા ઉજવાતો બહુ-દિવસીય તહેવાર છે, જેમાં માટીના દીવા, સજાવટ, મીઠાઈ, પારિવારિક મિલન અને પૂજા હોય છે. પાંચ દિવસ (ધનતેરસ, નરક ચતુર્દશી, લક્ષ્મી પૂજન, ગોવર્ધન પૂજા અને ભાઈ બીજ સહિત)ની પરંપરાઓ પ્રદેશ મુજબ અલગ છે."
    ),
    significance: L(
      "Different regions link Diwali to different stories — Rama's return to Ayodhya, the worship of Goddess Lakshmi, Krishna's victory over Narakasura, and others. Across these traditions the common theme is the triumph of good over evil and light over ignorance.",
      "विभिन्न क्षेत्र दीपावली को भिन्न कथाओं से जोड़ते हैं — राम का अयोध्या लौटना, देवी लक्ष्मी की उपासना, कृष्ण द्वारा नरकासुर का वध आदि। इन सभी परंपराओं में साझा भाव अच्छाई की बुराई पर और प्रकाश की अज्ञान पर विजय है।",
      "વિવિધ પ્રદેશો દિવાળીને જુદી જુદી કથાઓ સાથે જોડે છે — રામનું અયોધ્યા પાછા ફરવું, દેવી લક્ષ્મીની ઉપાસના, કૃષ્ણ દ્વારા નરકાસુરનો વધ વગેરે. આ બધી પરંપરાઓમાં સહિયારો ભાવ સારાની ખરાબ પર અને પ્રકાશની અજ્ઞાન પર જીત છે."
    ),
    rituals: LA(
      [
        "Lighting diyas and decorating homes with rangoli",
        "Lakshmi-Ganesh Puja in the evening",
        "Sharing sweets and gifts with family and neighbours",
        "Cleaning and decorating homes before the festival",
        "Observing safety and environmental care with fireworks",
      ],
      [
        "दीप जलाना और रंगोली से घर सजाना",
        "संध्या में लक्ष्मी-गणेश पूजन",
        "परिवार और पड़ोसियों के साथ मिठाइयाँ व उपहार बाँटना",
        "पर्व से पहले घर की सफ़ाई और सजावट",
        "आतिशबाज़ी में सुरक्षा और पर्यावरण का ध्यान रखना",
      ],
      [
        "દીવા પ્રગટાવવા અને રંગોળીથી ઘર સજાવવું",
        "સાંજે લક્ષ્મી-ગણેશ પૂજન",
        "પરિવાર અને પડોશીઓ સાથે મીઠાઈ અને ભેટ વહેંચવી",
        "તહેવાર પહેલાં ઘરની સફાઈ અને સજાવટ",
        "આતશબાજીમાં સુરક્ષા અને પર્યાવરણની કાળજી રાખવી",
      ]
    ),
    regionalCelebrations: L(
      "In North India Diwali is closely tied to Rama's return, with grand celebrations in Ayodhya; in Gujarat and Rajasthan it also marks the start of the new business year; in Bengal, Kali Puja is observed; and in the South, Naraka Chaturdashi with oil baths is prominent.",
      "उत्तर भारत में दीपावली राम के लौटने से जुड़ी है, अयोध्या में भव्य उत्सव होते हैं; गुजरात और राजस्थान में यह नए व्यापारिक वर्ष का आरंभ भी है; बंगाल में काली पूजा होती है; और दक्षिण में तैल-स्नान के साथ नरक चतुर्दशी प्रमुख है।",
      "ઉત્તર ભારતમાં દિવાળી રામના પાછા ફરવા સાથે જોડાયેલી છે, અયોધ્યામાં ભવ્ય ઉજવણી થાય છે; ગુજરાત અને રાજસ્થાનમાં તે નવા વેપારી વર્ષની શરૂઆત પણ છે; બંગાળમાં કાલી પૂજા થાય છે; અને દક્ષિણમાં તેલ-સ્નાન સાથે નરક ચતુર્દશી મુખ્ય છે."
    ),
    typicalPeriod: DATE_GUIDANCE(
      "Diwali usually falls in the Hindu month of Ashwin–Kartik, in October or November.",
      "दीपावली प्रायः आश्विन–कार्तिक मास में, अक्टूबर या नवंबर में आती है।",
      "દિવાળી સામાન્ય રીતે આસો–કારતક મહિનામાં, ઑક્ટોબર અથવા નવેમ્બરમાં આવે છે."
    ),
    relatedTempleIds: ["akshardham-delhi", "kashi-vishwanath", "dwarka"],
    ...img("diwali"),
    seo: {
      title: L(
        "Diwali — Festival of Lights | Hindu Temple Portal",
        "दीपावली — प्रकाश का पर्व | हिंदू मंदिर पोर्टल",
        "દિવાળી — પ્રકાશનો તહેવાર | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Learn about Diwali: meaning, rituals, regional traditions and guidance on dates.",
        "दीपावली के बारे में जानें: अर्थ, अनुष्ठान, क्षेत्रीय परंपराएँ और तिथियों संबंधी मार्गदर्शन।",
        "દિવાળી વિશે જાણો: અર્થ, વિધિઓ, પ્રાદેશિક પરંપરાઓ અને તારીખો અંગે માર્ગદર્શન."
      ),
      keywords: LA(
        ["Diwali", "Deepavali", "festival of lights", "Lakshmi Puja"],
        ["दीपावली", "दिवाली", "प्रकाश पर्व", "लक्ष्मी पूजन"],
        ["દિવાળી", "દીપાવલી", "પ્રકાશ પર્વ", "લક્ષ્મી પૂજન"]
      ),
    },
    sources: [SRC_TRADITION, SRC_PANCHANG],
    lastVerified: "2026-12-04",
  },

  {
    id: "holi",
    slug: "holi",
    name: L("Holi", "होली", "હોળી"),
    shortDescription: L(
      "Holi, the festival of colours, welcomes spring with bonfires, colours and community joy.",
      "होली, रंगों का पर्व, अलाव, रंगों और सामुदायिक उल्लास के साथ वसंत का स्वागत करता है।",
      "હોળી, રંગોનો તહેવાર, હોળિકા દહન, રંગો અને સામુદાયિક આનંદ સાથે વસંતનું સ્વાગત કરે છે."
    ),
    overview: L(
      "Holi is celebrated over two days: Holika Dahan (bonfire) on the first evening and Rangwali Holi (playing with colours) the next day. It is a time for forgiving, mending relationships and enjoying food and music.",
      "होली दो दिन मनाई जाती है: पहली संध्या होलिका दहन और अगले दिन रंगवाली होली। यह क्षमा करने, संबंध सुधारने तथा भोजन और संगीत का आनंद लेने का समय है।",
      "હોળી બે દિવસ ઉજવાય છે: પહેલી સાંજે હોળિકા દહન અને બીજા દિવસે રંગવાળી હોળી. તે ક્ષમા આપવા, સંબંધો સુધારવા તથા ભોજન અને સંગીતનો આનંદ માણવાનો સમય છે."
    ),
    significance: L(
      "Holika Dahan recalls the story of Prahlada's devotion and the defeat of Holika, symbolising the victory of faith over arrogance. Colour play is linked with the playful love of Radha and Krishna in the Braj tradition.",
      "होलिका दहन प्रह्लाद की भक्ति और होलिका के पराभव की कथा स्मरण कराता है, जो अहंकार पर आस्था की विजय का प्रतीक है। रंग खेलना ब्रज परंपरा में राधा-कृष्ण के क्रीड़ामय प्रेम से जुड़ा है।",
      "હોળિકા દહન પ્રહલાદની ભક્તિ અને હોળિકાના પરાજયની કથા યાદ અપાવે છે, જે અહંકાર પર શ્રદ્ધાની જીતનું પ્રતીક છે. રંગ રમવાની પરંપરા વ્રજ પરંપરામાં રાધા-કૃષ્ણના ક્રીડામય પ્રેમ સાથે જોડાયેલી છે."
    ),
    rituals: LA(
      [
        "Holika Dahan bonfire with prayers",
        "Playing with natural (eco-friendly) colours",
        "Sharing festive foods such as gujiya and thandai",
        "Visiting friends and family",
        "Respecting consent and others' comfort while celebrating",
      ],
      [
        "प्रार्थना सहित होलिका दहन",
        "प्राकृतिक (पर्यावरण-अनुकूल) रंगों से खेलना",
        "गुझिया और ठंडाई जैसे पर्व-व्यंजन बाँटना",
        "मित्रों और परिवार से मिलना",
        "उत्सव में सहमति और दूसरों की सुविधा का सम्मान करना",
      ],
      [
        "પ્રાર્થના સાથે હોળિકા દહન",
        "કુદરતી (પર્યાવરણ-અનુકૂળ) રંગોથી રમવું",
        "ઘુઘરા અને ઠંડાઈ જેવી તહેવારની વાનગીઓ વહેંચવી",
        "મિત્રો અને પરિવારને મળવું",
        "ઉજવણીમાં સંમતિ અને અન્યની સુવિધાનું સન્માન કરવું",
      ]
    ),
    regionalCelebrations: L(
      "Braj (Mathura–Vrindavan) is famous for extended celebrations such as Lathmar Holi and Phoolon ki Holi; in Bengal it is Dol Jatra; in Maharashtra, Rang Panchami; and in Punjab, Hola Mohalla is observed in Sikh tradition.",
      "ब्रज (मथुरा–वृंदावन) लट्ठमार होली और फूलों की होली जैसे विस्तारित उत्सवों के लिए प्रसिद्ध है; बंगाल में डोल जात्रा, महाराष्ट्र में रंग पंचमी और पंजाब में सिख परंपरा का होला मोहल्ला मनाया जाता है।",
      "વ્રજ (મથુરા–વૃંદાવન) લઠ્ઠમાર હોળી અને ફૂલોની હોળી જેવા વિસ્તૃત ઉત્સવો માટે પ્રસિદ્ધ છે; બંગાળમાં ડોલ જાત્રા, મહારાષ્ટ્રમાં રંગ પંચમી અને પંજાબમાં શીખ પરંપરાનો હોલા મહલ્લા ઉજવાય છે."
    ),
    typicalPeriod: DATE_GUIDANCE(
      "Holi falls around the full moon of Phalguna, usually in March.",
      "होली फाल्गुन पूर्णिमा के आसपास, प्रायः मार्च में आती है।",
      "હોળી ફાગણ પૂર્ણિમાની આસપાસ, સામાન્ય રીતે માર્ચમાં આવે છે."
    ),
    relatedTempleIds: ["banke-bihari", "iskcon-vrindavan", "sreenathji-nathdwara", "dwarka"],
    ...img("holi"),
    seo: {
      title: L(
        "Holi — Festival of Colours | Hindu Temple Portal",
        "होली — रंगों का पर्व | हिंदू मंदिर पोर्टल",
        "હોળી — રંગોનો તહેવાર | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Understand Holi: Holika Dahan, colours, regional traditions and guidance on dates.",
        "होली को समझें: होलिका दहन, रंग, क्षेत्रीय परंपराएँ और तिथियों संबंधी मार्गदर्शन।",
        "હોળી સમજો: હોળિકા દહન, રંગો, પ્રાદેશિક પરંપરાઓ અને તારીખો અંગે માર્ગદર્શન."
      ),
      keywords: LA(
        ["Holi", "festival of colours", "Holika Dahan", "Lathmar Holi"],
        ["होली", "रंगों का पर्व", "होलिका दहन", "लट्ठमार होली"],
        ["હોળી", "રંગોનો તહેવાર", "હોળિકા દહન", "લઠ્ઠમાર હોળી"]
      ),
    },
    sources: [SRC_TRADITION, SRC_PANCHANG],
    lastVerified: "2026-12-04",
  },

  {
    id: "janmashtami",
    slug: "janmashtami",
    name: L("Janmashtami", "जन्माष्टमी", "જન્માષ્ટમી"),
    shortDescription: L(
      "Janmashtami celebrates the birth of Lord Krishna with fasting, midnight prayers and devotional song.",
      "जन्माष्टमी उपवास, मध्यरात्रि पूजा और भजन के साथ भगवान कृष्ण के जन्म का उत्सव है।",
      "જન્માષ્ટમી ઉપવાસ, મધ્યરાત્રિ પૂજા અને ભજન સાથે ભગવાન કૃષ્ણના જન્મની ઉજવણી છે."
    ),
    overview: L(
      "Devotees observe the birth of Krishna on the eighth day (Ashtami) of the dark fortnight in the month of Bhadrapada (or Shravana in some calendars). Temples are decorated, devotees fast until midnight and the infant Krishna is worshipped in a cradle.",
      "भक्त भाद्रपद (कुछ पंचांगों में श्रावण) मास के कृष्ण पक्ष की अष्टमी को कृष्ण का जन्मोत्सव मनाते हैं। मंदिर सजाए जाते हैं, भक्त मध्यरात्रि तक उपवास करते हैं और पालने में बाल कृष्ण की पूजा होती है।",
      "ભક્તો ભાદરવા (કેટલાક પંચાંગોમાં શ્રાવણ) મહિનાના કૃષ્ણ પક્ષની આઠમે કૃષ્ણનો જન્મોત્સવ ઉજવે છે. મંદિરો શણગારાય છે, ભક્તો મધ્યરાત્રિ સુધી ઉપવાસ કરે છે અને પારણામાં બાળ કૃષ્ણની પૂજા થાય છે."
    ),
    significance: L(
      "Krishna's birth in a prison in Mathura and his safe passage to Gokul is a central narrative of the Bhagavata tradition. The festival celebrates the divine arrival that restores dharma and offers a message of devotion, courage and compassion.",
      "मथुरा के कारागार में कृष्ण का जन्म और गोकुल तक उनकी सुरक्षित यात्रा भागवत परंपरा का केंद्रीय आख्यान है। यह पर्व धर्म की पुनर्स्थापना करने वाले दिव्य अवतरण का उत्सव है और भक्ति, साहस व करुणा का संदेश देता है।",
      "મથુરાના કારાગારમાં કૃષ્ણનો જન્મ અને ગોકુળ સુધીની તેમની સુરક્ષિત યાત્રા ભાગવત પરંપરાની કેન્દ્રીય કથા છે. આ પર્વ ધર્મની પુનઃસ્થાપના કરતા દિવ્ય અવતરણની ઉજવણી છે અને ભક્તિ, સાહસ અને કરુણાનો સંદેશ આપે છે."
    ),
    rituals: LA(
      [
        "Fasting until midnight and the birth-time puja",
        "Jhankis (tableaux) and cradle (jhula) decoration",
        "Singing bhajans and kirtans, and reading Bhagavata stories",
        "Dahi Handi pyramids in Maharashtra and Gujarat",
        "Offering butter, milk sweets and other prasad",
      ],
      [
        "मध्यरात्रि तक उपवास और जन्म-समय की पूजा",
        "झाँकियाँ और झूला सजावट",
        "भजन-कीर्तन गाना और भागवत कथाएँ पढ़ना",
        "महाराष्ट्र और गुजरात में दही हांडी",
        "मक्खन, दूध की मिठाइयाँ और अन्य प्रसाद चढ़ाना",
      ],
      [
        "મધ્યરાત્રિ સુધી ઉપવાસ અને જન્મ-સમયની પૂજા",
        "ઝાંખીઓ અને ઝૂલાની સજાવટ",
        "ભજન-કીર્તન ગાવા અને ભાગવત કથાઓ વાંચવી",
        "મહારાષ્ટ્ર અને ગુજરાતમાં દહીં હાંડી",
        "માખણ, દૂધની મીઠાઈઓ અને અન્ય પ્રસાદ ધરાવવો",
      ]
    ),
    regionalCelebrations: L(
      "Mathura–Vrindavan hold grand temple celebrations; Dwarka and Dakor in Gujarat see large gatherings; in Maharashtra, Dahi Handi is a highlight; in Kerala and Tamil Nadu, Sri Krishna Jayanthi includes kolam footprints of the infant Krishna.",
      "मथुरा–वृंदावन में भव्य मंदिर उत्सव होते हैं; गुजरात के द्वारका और डाकोर में बड़े समागम होते हैं; महाराष्ट्र में दही हांडी प्रमुख है; केरल और तमिलनाडु में श्री कृष्ण जयंती पर बाल कृष्ण के पदचिह्नों की कोलम बनाई जाती है।",
      "મથુરા–વૃંદાવનમાં ભવ્ય મંદિર ઉત્સવો થાય છે; ગુજરાતના દ્વારકા અને ડાકોરમાં મોટા સમૂહ થાય છે; મહારાષ્ટ્રમાં દહીં હાંડી મુખ્ય છે; કેરળ અને તમિલનાડુમાં શ્રી કૃષ્ણ જયંતીએ બાળ કૃષ્ણનાં પગલાંની કોલમ બનાવાય છે."
    ),
    typicalPeriod: DATE_GUIDANCE(
      "Janmashtami usually falls in August or early September.",
      "जन्माष्टमी प्रायः अगस्त या सितंबर के आरंभ में आती है।",
      "જન્માષ્ટમી સામાન્ય રીતે ઑગસ્ટ અથવા સપ્ટેમ્બરની શરૂઆતમાં આવે છે."
    ),
    relatedTempleIds: ["dwarka", "puri", "banke-bihari", "iskcon-vrindavan", "sreenathji-nathdwara"],
    ...img("janmashtami"),
    seo: {
      title: L(
        "Janmashtami — Krishna's Birth Festival | Hindu Temple Portal",
        "जन्माष्टमी — कृष्ण जन्मोत्सव | हिंदू मंदिर पोर्टल",
        "જન્માષ્ટમી — કૃષ્ણ જન્મોત્સવ | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Explore Janmashtami: Krishna's birth, rituals, regional customs and guidance on dates.",
        "जन्माष्टमी को जानें: कृष्ण जन्म, अनुष्ठान, क्षेत्रीय रीतियाँ और तिथियों संबंधी मार्गदर्शन।",
        "જન્માષ્ટમી જાણો: કૃષ્ણ જન્મ, વિધિઓ, પ્રાદેશિક રીતરિવાજો અને તારીખો અંગે માર્ગદર્શન."
      ),
      keywords: LA(
        ["Janmashtami", "Krishna Janmashtami", "Dahi Handi", "Krishna birth"],
        ["जन्माष्टमी", "कृष्ण जन्माष्टमी", "दही हांडी", "कृष्ण जन्म"],
        ["જન્માષ્ટમી", "કૃષ્ણ જન્માષ્ટમી", "દહીં હાંડી", "કૃષ્ણ જન્મ"]
      ),
    },
    sources: [SRC_TRADITION, SRC_PANCHANG],
    lastVerified: "2026-12-04",
  },

  {
    id: "maha-shivaratri",
    slug: "maha-shivaratri",
    name: L("Maha Shivaratri", "महाशिवरात्रि", "મહાશિવરાત્રિ"),
    shortDescription: L(
      "Maha Shivaratri, 'the great night of Shiva', is observed with fasting, night-long vigil and worship at Shiva temples.",
      "महाशिवरात्रि, 'शिव की महान रात्रि', उपवास, रात्रि-जागरण और शिव मंदिरों में पूजा के साथ मनाई जाती है।",
      "મહાશિવરાત્રિ, 'શિવની મહા રાત્રિ', ઉપવાસ, રાત્રિ જાગરણ અને શિવ મંદિરોમાં પૂજા સાથે ઉજવાય છે."
    ),
    overview: L(
      "Devotees fast, stay awake through the night and offer water, milk, bilva leaves and other items to the Shiva Linga. Major Shiva temples, including the Jyotirlingas, hold special night-long worship and see very large gatherings.",
      "भक्त उपवास रखते हैं, रात भर जागरण करते हैं और शिवलिंग पर जल, दूध, बिल्वपत्र आदि अर्पित करते हैं। ज्योतिर्लिंगों सहित प्रमुख शिव मंदिरों में रात भर विशेष पूजा होती है और बहुत बड़ी भीड़ जुटती है।",
      "ભક્તો ઉપવાસ કરે છે, આખી રાત જાગરણ કરે છે અને શિવલિંગ પર જળ, દૂધ, બિલ્વપત્ર વગેરે અર્પણ કરે છે. જ્યોતિર્લિંગ સહિતના મુખ્ય શિવ મંદિરોમાં આખી રાત વિશેષ પૂજા થાય છે અને ખૂબ મોટી ભીડ જામે છે."
    ),
    significance: L(
      "Traditions describe the night as that of Shiva's cosmic dance (Tandava), of his marriage with Parvati, or of his appearance as an endless column of light (Lingodbhava), depending on the text and region. It is regarded as a night for inner awakening and surrender.",
      "ग्रंथ और क्षेत्र के अनुसार परंपराएँ इस रात्रि को शिव के तांडव, पार्वती से उनके विवाह, या अनंत ज्योतिस्तंभ (लिंगोद्भव) के प्राकट्य की रात्रि बताती हैं। इसे आंतरिक जागरण और समर्पण की रात्रि माना जाता है।",
      "ગ્રંથ અને પ્રદેશ મુજબ પરંપરાઓ આ રાત્રિને શિવના તાંડવ, પાર્વતી સાથેના લગ્ન, અથવા અનંત જ્યોતિ-સ્તંભ (લિંગોદ્ભવ)ના પ્રાગટ્યની રાત્રિ કહે છે. તેને આંતરિક જાગૃતિ અને સમર્પણની રાત્રિ ગણવામાં આવે છે."
    ),
    rituals: LA(
      [
        "Fasting through the day (with fruits and water in some traditions)",
        "Abhisheka of the Shiva Linga with water, milk, honey and bilva leaves",
        "Chanting 'Om Namah Shivaya' and the Maha Mrityunjaya mantra",
        "Night-long jagaran with bhajans and four-prahar pujas",
        "Breaking the fast the next morning after prayers",
      ],
      [
        "दिन भर उपवास (कुछ परंपराओं में फल और जल के साथ)",
        "जल, दूध, शहद और बिल्वपत्र से शिवलिंग का अभिषेक",
        "'ॐ नमः शिवाय' और महामृत्युंजय मंत्र का जप",
        "भजनों और चार प्रहर पूजा के साथ रात्रि-जागरण",
        "अगली सुबह पूजा के बाद पारण",
      ],
      [
        "દિવસ આખો ઉપવાસ (કેટલીક પરંપરાઓમાં ફળ અને જળ સાથે)",
        "જળ, દૂધ, મધ અને બિલ્વપત્રથી શિવલિંગનો અભિષેક",
        "'ૐ નમઃ શિવાય' અને મહામૃત્યુંજય મંત્રનો જાપ",
        "ભજન અને ચાર પ્રહર પૂજા સાથે રાત્રિ જાગરણ",
        "બીજી સવારે પૂજા બાદ પારણાં",
      ]
    ),
    regionalCelebrations: L(
      "Ujjain, Varanasi, Somnath, Kedarnath and Srisailam see major celebrations; in Kashmir, Herath is observed by the Pandit community; in Nepal, Pashupatinath draws large crowds; the Isha and other centres hold night-long events in South India.",
      "उज्जैन, वाराणसी, सोमनाथ, केदारनाथ और श्रीशैलम में बड़े उत्सव होते हैं; कश्मीर में पंडित समुदाय 'हेरथ' मनाता है; नेपाल में पशुपतिनाथ में बड़ी भीड़ जुटती है; दक्षिण भारत में अनेक केंद्र रात्रि-भर कार्यक्रम आयोजित करते हैं।",
      "ઉજ્જૈન, વારાણસી, સોમનાથ, કેદારનાથ અને શ્રીશૈલમમાં મોટી ઉજવણી થાય છે; કાશ્મીરમાં પંડિત સમુદાય 'હેરથ' ઉજવે છે; નેપાળમાં પશુપતિનાથ ખાતે મોટી ભીડ જામે છે; દક્ષિણ ભારતમાં અનેક કેન્દ્રો રાત્રિભરના કાર્યક્રમો યોજે છે."
    ),
    typicalPeriod: DATE_GUIDANCE(
      "Maha Shivaratri falls on the thirteenth/fourteenth night of the dark fortnight of Magha or Phalguna, usually in February or March.",
      "महाशिवरात्रि माघ या फाल्गुन के कृष्ण पक्ष की त्रयोदशी/चतुर्दशी की रात्रि को, प्रायः फरवरी या मार्च में आती है।",
      "મહાશિવરાત્રિ મહા અથવા ફાગણના કૃષ્ણ પક્ષની તેરસ/ચૌદસની રાત્રિએ, સામાન્ય રીતે ફેબ્રુઆરી અથવા માર્ચમાં આવે છે."
    ),
    relatedTempleIds: ["somnath", "mahakaleshwar", "kashi-vishwanath", "kedarnath", "mallikarjuna", "lingaraja"],
    ...img("maha-shivaratri"),
    seo: {
      title: L(
        "Maha Shivaratri — Night of Shiva | Hindu Temple Portal",
        "महाशिवरात्रि — शिव की रात्रि | हिंदू मंदिर पोर्टल",
        "મહાશિવરાત્રિ — શિવની રાત્રિ | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Discover Maha Shivaratri: significance, rituals, temples to visit and guidance on dates.",
        "महाशिवरात्रि को जानें: महत्व, अनुष्ठान, दर्शनीय मंदिर और तिथियों संबंधी मार्गदर्शन।",
        "મહાશિવરાત્રિ જાણો: મહત્ત્વ, વિધિઓ, દર્શનીય મંદિરો અને તારીખો અંગે માર્ગદર્શન."
      ),
      keywords: LA(
        ["Maha Shivaratri", "Shivaratri", "Shiva", "Jyotirlinga", "Lord Shiva festival"],
        ["महाशिवरात्रि", "शिवरात्रि", "शिव", "ज्योतिर्लिंग", "भगवान शिव पर्व"],
        ["મહાશિવરાત્રિ", "શિવરાત્રિ", "શિવ", "જ્યોતિર્લિંગ", "ભગવાન શિવ પર્વ"]
      ),
    },
    sources: [SRC_TRADITION, SRC_PANCHANG],
    lastVerified: "2026-12-04",
  },

  {
    id: "navratri",
    slug: "navratri",
    name: L("Navratri", "नवरात्रि", "નવરાત્રિ"),
    shortDescription: L(
      "Navratri is a nine-night festival honouring the Goddess in her many forms, with fasting, puja, garba and dance.",
      "नवरात्रि नौ रातों का पर्व है जो देवी के विविध रूपों का सम्मान करता है, उपवास, पूजा, गरबा और नृत्य के साथ।",
      "નવરાત્રિ નવ રાત્રિઓનો તહેવાર છે જે દેવીના વિવિધ સ્વરૂપોનું સન્માન કરે છે, ઉપવાસ, પૂજા, ગરબા અને નૃત્ય સાથે."
    ),
    overview: L(
      "Navratri is observed twice a year as Chaitra Navratri (spring) and Sharad Navratri (autumn), with Sharad Navratri being the most widely celebrated. Each of the nine nights is dedicated to a form of the Goddess, and the festival culminates in Dussehra or Vijayadashami.",
      "नवरात्रि वर्ष में दो बार — चैत्र नवरात्रि (वसंत) और शारदीय नवरात्रि (शरद) — मनाई जाती है, जिनमें शारदीय नवरात्रि सर्वाधिक व्यापक है। नौ रातों में से प्रत्येक देवी के एक रूप को समर्पित है, और पर्व दशहरा या विजयादशमी पर पूर्ण होता है।",
      "નવરાત્રિ વર્ષમાં બે વાર — ચૈત્ર નવરાત્રિ (વસંત) અને શારદીય નવરાત્રિ (શરદ) — ઉજવાય છે, જેમાં શારદીય નવરાત્રિ સૌથી વ્યાપક છે. નવ રાત્રિઓમાંથી દરેક દેવીના એક સ્વરૂપને સમર્પિત છે, અને તહેવાર દશેરા અથવા વિજયાદશમીએ પૂર્ણ થાય છે."
    ),
    significance: L(
      "The festival honours Shakti and recalls the Goddess's victory over the buffalo demon Mahishasura. It is associated with spiritual discipline, purification and the celebration of the Divine Feminine, and is particularly important at Shakti Peethas across India.",
      "यह पर्व शक्ति का सम्मान करता है और देवी की महिषासुर पर विजय का स्मरण कराता है। यह आध्यात्मिक अनुशासन, शुद्धि और दिव्य नारी-शक्ति के उत्सव से जुड़ा है, और भारत भर के शक्तिपीठों में विशेष महत्त्व रखता है।",
      "આ તહેવાર શક્તિનું સન્માન કરે છે અને દેવીના મહિષાસુર પરના વિજયની યાદ અપાવે છે. તે આધ્યાત્મિક શિસ્ત, શુદ્ધિ અને દિવ્ય સ્ત્રી-શક્તિની ઉજવણી સાથે જોડાયેલો છે, અને સમગ્ર ભારતના શક્તિપીઠોમાં વિશેષ મહત્ત્વ ધરાવે છે."
    ),
    rituals: LA(
      [
        "Ghatasthapana (sacred pot installation) on the first day",
        "Fasting with sattvic food or fruits in many households",
        "Daily worship of the nine forms of the Goddess (Navadurga)",
        "Garba and Dandiya Raas in Gujarat and elsewhere",
        "Kanya Pujan on Ashtami or Navami in North India",
      ],
      [
        "प्रथम दिन घटस्थापना (पवित्र कलश स्थापना)",
        "अनेक घरों में सात्त्विक भोजन या फलाहार के साथ उपवास",
        "देवी के नौ रूपों (नवदुर्गा) की प्रतिदिन पूजा",
        "गुजरात और अन्यत्र गरबा तथा डांडिया रास",
        "उत्तर भारत में अष्टमी या नवमी को कन्या पूजन",
      ],
      [
        "પ્રથમ દિવસે ઘટસ્થાપના (પવિત્ર કળશ સ્થાપના)",
        "અનેક ઘરોમાં સાત્ત્વિક ભોજન કે ફળાહાર સાથે ઉપવાસ",
        "દેવીના નવ સ્વરૂપો (નવદુર્ગા)ની રોજ પૂજા",
        "ગુજરાત અને અન્યત્ર ગરબા તથા દાંડિયા રાસ",
        "ઉત્તર ભારતમાં અષ્ટમી કે નવમીએ કન્યા પૂજન",
      ]
    ),
    regionalCelebrations: L(
      "Gujarat is known for Garba and Dandiya; West Bengal and eastern India celebrate Durga Puja with elaborate pandals; Mysuru hosts the royal Dasara; Himachal's Kullu Dussehra and Tamil Nadu's Golu displays are other distinctive observances.",
      "गुजरात गरबा और डांडिया के लिए प्रसिद्ध है; पश्चिम बंगाल और पूर्वी भारत में भव्य पंडालों के साथ दुर्गा पूजा होती है; मैसूरु में शाही दशहरा होता है; हिमाचल का कुल्लू दशहरा और तमिलनाडु की गोलू सजावट अन्य विशिष्ट आयोजन हैं।",
      "ગુજરાત ગરબા અને દાંડિયા માટે જાણીતું છે; પશ્ચિમ બંગાળ અને પૂર્વ ભારતમાં ભવ્ય પંડાલો સાથે દુર્ગા પૂજા થાય છે; મૈસુરુમાં શાહી દશેરા થાય છે; હિમાચલનો કુલ્લુ દશેરા અને તમિલનાડુની ગોલુ સજાવટ અન્ય વિશિષ્ટ ઉજવણીઓ છે."
    ),
    typicalPeriod: DATE_GUIDANCE(
      "Sharad Navratri usually falls in September–October and Chaitra Navratri in March–April.",
      "शारदीय नवरात्रि प्रायः सितंबर–अक्टूबर में और चैत्र नवरात्रि मार्च–अप्रैल में आती है।",
      "શારદીય નવરાત્રિ સામાન્ય રીતે સપ્ટેમ્બર–ઑક્ટોબરમાં અને ચૈત્ર નવરાત્રિ માર્ચ–એપ્રિલમાં આવે છે."
    ),
    relatedTempleIds: ["kamakhya", "kalighat", "vaishno-devi", "ambaji", "chamundeshwari", "madurai-meenakshi"],
    ...img("navratri"),
    seo: {
      title: L(
        "Navratri — Nine Nights of the Goddess | Hindu Temple Portal",
        "नवरात्रि — देवी की नौ रातें | हिंदू मंदिर पोर्टल",
        "નવરાત્રિ — દેવીની નવ રાત્રિઓ | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Learn about Navratri: the nine forms of the Goddess, rituals, regional celebrations and guidance on dates.",
        "नवरात्रि के बारे में जानें: देवी के नौ रूप, अनुष्ठान, क्षेत्रीय उत्सव और तिथियों संबंधी मार्गदर्शन।",
        "નવરાત્રિ વિશે જાણો: દેવીના નવ સ્વરૂપ, વિધિઓ, પ્રાદેશિક ઉજવણીઓ અને તારીખો અંગે માર્ગદર્શન."
      ),
      keywords: LA(
        ["Navratri", "Durga Puja", "Garba", "Navadurga", "Dussehra"],
        ["नवरात्रि", "दुर्गा पूजा", "गरबा", "नवदुर्गा", "दशहरा"],
        ["નવરાત્રિ", "દુર્ગા પૂજા", "ગરબા", "નવદુર્ગા", "દશેરા"]
      ),
    },
    sources: [SRC_TRADITION, SRC_PANCHANG],
    lastVerified: "2026-12-04",
  },
];
