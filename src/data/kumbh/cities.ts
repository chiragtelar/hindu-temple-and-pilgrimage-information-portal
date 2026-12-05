import { L, LA } from "@/data/helpers";
import type { KumbhCity } from "@/types/kumbh";

const gallery = (slug: string) => [
  `/images/kumbh-mela/${slug}/cover.jpg`,
  `/images/kumbh-mela/${slug}/gallery-01.jpg`,
  `/images/kumbh-mela/${slug}/gallery-02.jpg`,
];

const COMMON_GUIDELINES = {
  en: [
    "Rely only on official announcements for bathing dates, routes and facility information; dates published elsewhere may be estimates.",
    "Book accommodation and transport well in advance, as demand rises sharply during Kumbh periods.",
    "Carry photo ID, essential medicines and keep a family meeting point in case you get separated in crowds.",
    "Follow instructions from police, volunteers and crowd-management staff; do not push or rush at ghats.",
    "Keep ghats and rivers clean: avoid dumping flowers, plastics or waste, and use designated facilities.",
    "Avoid carrying valuables; elderly pilgrims and children should travel with a companion.",
  ],
  hi: [
    "स्नान की तिथियों, मार्गों और सुविधाओं के लिए केवल आधिकारिक घोषणाओं पर भरोसा करें; अन्यत्र प्रकाशित तिथियाँ अनुमानित हो सकती हैं।",
    "आवास और परिवहन की बुकिंग पहले से करें, क्योंकि कुंभ के दौरान माँग तेज़ी से बढ़ती है।",
    "फोटो पहचान-पत्र और आवश्यक दवाएँ साथ रखें तथा भीड़ में बिछड़ने की स्थिति के लिए परिवार का मिलन-स्थल तय रखें।",
    "पुलिस, स्वयंसेवकों और भीड़-प्रबंधन कर्मियों के निर्देशों का पालन करें; घाटों पर धक्का-मुक्की या जल्दबाज़ी न करें।",
    "घाटों और नदियों को स्वच्छ रखें: फूल, प्लास्टिक या कचरा न डालें और निर्धारित सुविधाओं का उपयोग करें।",
    "कीमती सामान साथ न रखें; बुजुर्ग तीर्थयात्री और बच्चे किसी साथी के साथ यात्रा करें।",
  ],
  gu: [
    "સ્નાનની તારીખો, માર્ગો અને સુવિધાઓ માટે માત્ર અધિકૃત જાહેરાતો પર આધાર રાખો; અન્યત્ર પ્રકાશિત તારીખો અંદાજિત હોઈ શકે.",
    "રહેઠાણ અને પરિવહનનું બુકિંગ અગાઉથી કરો, કારણ કે કુંભ દરમિયાન માંગ ઝડપથી વધે છે.",
    "ફોટો ઓળખપત્ર અને જરૂરી દવાઓ સાથે રાખો તથા ભીડમાં વિખૂટા પડવા માટે પરિવારનું મિલન-સ્થળ નક્કી રાખો.",
    "પોલીસ, સ્વયંસેવકો અને ભીડ-વ્યવસ્થા કર્મચારીઓના સૂચનોનું પાલન કરો; ઘાટ પર ધક્કામુક્કી કે ઉતાવળ ન કરો.",
    "ઘાટ અને નદીઓ સ્વચ્છ રાખો: ફૂલ, પ્લાસ્ટિક કે કચરો ન નાખો અને નિર્ધારિત સુવિધાઓનો ઉપયોગ કરો.",
    "કિંમતી સામાન સાથે ન રાખો; વૃદ્ધ તીર્થયાત્રીઓ અને બાળકો સાથી સાથે મુસાફરી કરે.",
  ],
};

const MYTH_EN =
  "According to Puranic tradition, during the churning of the ocean (Samudra Manthan) drops of the nectar of immortality fell at four places — Prayagraj, Haridwar, Ujjain and Nashik — and the Kumbh Mela is held at these sites in a roughly twelve-year cycle linked to astronomical positions of Jupiter, the Sun and the Moon.";

export const kumbhCities: KumbhCity[] = [
  {
    slug: "prayagraj",
    name: L("Prayagraj", "प्रयागराज", "પ્રયાગરાજ"),
    river: L(
      "Ganga, Yamuna and the mythical Saraswati (Triveni Sangam)",
      "गंगा, यमुना और पौराणिक सरस्वती (त्रिवेणी संगम)",
      "ગંગા, યમુના અને પૌરાણિક સરસ્વતી (ત્રિવેણી સંગમ)"
    ),
    shortDescription: L(
      "Prayagraj hosts the Maha Kumbh at the Triveni Sangam, the confluence of the Ganga and Yamuna.",
      "प्रयागराज गंगा और यमुना के संगम त्रिवेणी संगम पर महाकुंभ की मेज़बानी करता है।",
      "પ્રયાગરાજ ગંગા અને યમુનાના સંગમ ત્રિવેણી સંગમ પર મહાકુંભનું યજમાન છે."
    ),
    overview: L(
      "Prayagraj (formerly Allahabad) is regarded as the 'king of pilgrimages' (Tirtharaj). The Kumbh here is held at the Sangam, where the Ganga and Yamuna meet and the Saraswati is believed to flow unseen. A Maha Kumbh is held every twelve years, an Ardh (half) Kumbh every six years, and a smaller Magh Mela every year.",
      "प्रयागराज (पूर्व में इलाहाबाद) को 'तीर्थराज' माना जाता है। यहाँ कुंभ उस संगम पर होता है जहाँ गंगा और यमुना मिलती हैं और सरस्वती को अदृश्य बहती माना जाता है। हर बारह वर्ष में महाकुंभ, हर छह वर्ष में अर्धकुंभ और प्रतिवर्ष माघ मेला आयोजित होता है।",
      "પ્રયાગરાજ (અગાઉ અલાહાબાદ)ને 'તીર્થરાજ' ગણવામાં આવે છે. અહીં કુંભ તે સંગમ પર થાય છે જ્યાં ગંગા અને યમુના મળે છે અને સરસ્વતી અદૃશ્ય વહેતી મનાય છે. દર બાર વર્ષે મહાકુંભ, દર છ વર્ષે અર્ધકુંભ અને દર વર્ષે માઘ મેળો યોજાય છે."
    ),
    history: L(
      "Prayag is celebrated in the Puranas and the Mahabharata as a sacred confluence, and pilgrim accounts through the centuries describe large gatherings at the Sangam. The Kumbh Mela's organisation in its modern form has been shaped over time by akharas (monastic orders), the state administration and the pilgrim community.",
      "प्रयाग का वर्णन पुराणों और महाभारत में पवित्र संगम के रूप में मिलता है, और सदियों के यात्रा-वृत्तांत संगम पर बड़े समागमों का उल्लेख करते हैं। कुंभ मेले का आधुनिक स्वरूप अखाड़ों, राज्य प्रशासन और श्रद्धालु समुदाय द्वारा समय के साथ गढ़ा गया है।",
      "પ્રયાગનું વર્ણન પુરાણો અને મહાભારતમાં પવિત્ર સંગમ તરીકે મળે છે, અને સદીઓના પ્રવાસ-વૃત્તાંતો સંગમ પર મોટા સમૂહોનો ઉલ્લેખ કરે છે. કુંભ મેળાનું આધુનિક સ્વરૂપ અખાડાઓ, રાજ્ય વહીવટ અને શ્રદ્ધાળુ સમુદાય દ્વારા સમય સાથે ઘડાયું છે."
    ),
    significance: L(
      `${MYTH_EN} Bathing at the Sangam during auspicious dates is believed to cleanse sins and aid liberation (moksha). The Amrit Snan (royal bathing) of the akharas is a major highlight.`,
      "पुराण कथा के अनुसार समुद्र मंथन में अमृत की बूँदें चार स्थानों — प्रयागराज, हरिद्वार, उज्जैन और नाशिक — पर गिरीं, और बृहस्पति, सूर्य व चंद्र की खगोलीय स्थितियों से जुड़े लगभग बारह वर्ष के चक्र में इन स्थलों पर कुंभ होता है। शुभ तिथियों पर संगम में स्नान से पाप-शुद्धि और मोक्ष में सहायता मानी जाती है। अखाड़ों का अमृत स्नान प्रमुख आकर्षण है।",
      "પુરાણ કથા મુજબ સમુદ્રમંથનમાં અમૃતનાં ટીપાં ચાર સ્થળે — પ્રયાગરાજ, હરિદ્વાર, ઉજ્જૈન અને નાશિક — પડ્યાં, અને ગુરુ, સૂર્ય તથા ચંદ્રની ખગોળીય સ્થિતિ સાથે જોડાયેલા લગભગ બાર વર્ષના ચક્રમાં આ સ્થળોએ કુંભ યોજાય છે. શુભ તિથિઓએ સંગમમાં સ્નાનથી પાપશુદ્ધિ અને મોક્ષમાં સહાય મનાય છે. અખાડાઓનું અમૃત સ્નાન મુખ્ય આકર્ષણ છે."
    ),
    coverImage: "/images/kumbh-mela/prayagraj/cover.jpg",
    gallery: gallery("prayagraj"),
    travelGuide: L(
      "Plan around the official bathing calendar, as the main snan days draw the largest crowds. Local authorities typically set up temporary townships, ghats and sector-wise facilities for large festivals; check the official portal for maps, shuttle services and restricted zones.",
      "मुख्य स्नान तिथियों पर सबसे अधिक भीड़ होती है, इसलिए आधिकारिक स्नान कैलेंडर के अनुसार योजना बनाएँ। बड़े पर्वों के लिए स्थानीय प्रशासन प्रायः अस्थायी नगर, घाट और क्षेत्रवार सुविधाएँ बनाता है; मानचित्र, शटल सेवा और प्रतिबंधित क्षेत्रों के लिए आधिकारिक पोर्टल देखें।",
      "મુખ્ય સ્નાન તિથિઓએ સૌથી વધુ ભીડ હોય છે, તેથી અધિકૃત સ્નાન કેલેન્ડર મુજબ આયોજન કરો. મોટા પર્વો માટે સ્થાનિક વહીવટ સામાન્ય રીતે અસ્થાયી નગર, ઘાટ અને વિભાગવાર સુવિધાઓ ઊભી કરે છે; નકશા, શટલ સેવા અને પ્રતિબંધિત વિસ્તારો માટે અધિકૃત પોર્ટલ જુઓ."
    ),
    accommodation: L(
      "Options range from hotels, dharamshalas and ashrams to temporary tent cities during festival periods. Book early and prefer official or well-reviewed providers; verify prices and cancellation terms.",
      "विकल्पों में होटल, धर्मशालाएँ और आश्रम तथा पर्व काल में अस्थायी तंबू नगर शामिल हैं। पहले से बुकिंग करें और अधिकृत या भरोसेमंद प्रदाताओं को चुनें; दरें और रद्दीकरण शर्तें जाँच लें।",
      "વિકલ્પોમાં હોટેલ, ધર્મશાળા અને આશ્રમ તથા પર્વ કાળમાં અસ્થાયી તંબુ નગરનો સમાવેશ થાય છે. અગાઉથી બુકિંગ કરો અને અધિકૃત અથવા વિશ્વસનીય પ્રદાતા પસંદ કરો; દર અને રદ્દીકરણ શરતો ચકાસો."
    ),
    transportation: L(
      "Prayagraj Junction and nearby stations are major rail hubs, and Prayagraj (Bamrauli) Airport has domestic flights. During large festivals, special trains and traffic diversions are common; check official advisories.",
      "प्रयागराज जंक्शन और निकट के स्टेशन प्रमुख रेल केंद्र हैं, और प्रयागराज (बमरौली) हवाई अड्डे पर घरेलू उड़ानें हैं। बड़े पर्वों में विशेष रेलगाड़ियाँ और यातायात मार्ग-परिवर्तन आम हैं; आधिकारिक सलाह देखें।",
      "પ્રયાગરાજ જંક્શન અને નજીકના સ્ટેશન મુખ્ય રેલ કેન્દ્રો છે, અને પ્રયાગરાજ (બમરૌલી) એરપોર્ટ પર સ્થાનિક ઉડાનો છે. મોટા પર્વોમાં ખાસ ટ્રેનો અને ટ્રાફિક ફેરફાર સામાન્ય છે; અધિકૃત સલાહ ચકાસો."
    ),
    guidelines: LA(COMMON_GUIDELINES.en, COMMON_GUIDELINES.hi, COMMON_GUIDELINES.gu),
    faqs: [
      {
        question: L("What is the difference between Maha Kumbh, Ardh Kumbh and Magh Mela?", "महाकुंभ, अर्धकुंभ और माघ मेले में क्या अंतर है?", "મહાકુંભ, અર્ધકુંભ અને માઘ મેળા વચ્ચે શું તફાવત છે?"),
        answer: L(
          "A Maha Kumbh is held at Prayagraj roughly every twelve years, an Ardh Kumbh every six years, and the Magh Mela annually in the month of Magh. They differ in scale and tradition.",
          "प्रयागराज में लगभग हर बारह वर्ष में महाकुंभ, हर छह वर्ष में अर्धकुंभ और प्रतिवर्ष माघ मास में माघ मेला होता है। इनमें पैमाने और परंपरा का अंतर है।",
          "પ્રયાગરાજમાં લગભગ દર બાર વર્ષે મહાકુંભ, દર છ વર્ષે અર્ધકુંભ અને દર વર્ષે માઘ મહિનામાં માઘ મેળો યોજાય છે. તેમાં પ્રમાણ અને પરંપરામાં તફાવત છે."
        ),
      },
      {
        question: L("Where can I find confirmed dates for the next Kumbh?", "अगले कुंभ की पुष्ट तिथियाँ कहाँ मिलेंगी?", "આગામી કુંભની પુષ્ટ તારીખો ક્યાં મળશે?"),
        answer: L(
          "Check the official announcements of the state government and the Mela authority. Dates on this portal for future events are marked 'estimated' unless officially announced.",
          "राज्य सरकार और मेला प्राधिकरण की आधिकारिक घोषणाएँ देखें। इस पोर्टल पर भावी आयोजनों की तिथियाँ 'अनुमानित' चिह्नित हैं, जब तक आधिकारिक रूप से घोषित न हों।",
          "રાજ્ય સરકાર અને મેળા સત્તામંડળની અધિકૃત જાહેરાતો જુઓ. આ પોર્ટલ પર ભાવિ આયોજનોની તારીખો 'અંદાજિત' ચિહ્નિત છે, જ્યાં સુધી અધિકૃત રીતે જાહેર ન થાય."
        ),
      },
    ],
    seo: {
      title: L(
        "Prayagraj Kumbh Mela | Triveni Sangam | Hindu Temple Portal",
        "प्रयागराज कुंभ मेला | त्रिवेणी संगम | हिंदू मंदिर पोर्टल",
        "પ્રયાગરાજ કુંભ મેળો | ત્રિવેણી સંગમ | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Learn about the Kumbh and Maha Kumbh at Prayagraj's Triveni Sangam — history, significance, travel guidance and event status.",
        "प्रयागराज के त्रिवेणी संगम पर कुंभ और महाकुंभ के बारे में जानें — इतिहास, महत्व, यात्रा मार्गदर्शन और आयोजन स्थिति।",
        "પ્રયાગરાજના ત્રિવેણી સંગમ પરના કુંભ અને મહાકુંભ વિશે જાણો — ઇતિહાસ, મહત્ત્વ, મુસાફરી માર્ગદર્શન અને આયોજન સ્થિતિ."
      ),
      keywords: LA(
        ["Prayagraj Kumbh", "Maha Kumbh", "Triveni Sangam", "Ardh Kumbh", "Magh Mela"],
        ["प्रयागराज कुंभ", "महाकुंभ", "त्रिवेणी संगम", "अर्धकुंभ", "माघ मेला"],
        ["પ્રયાગરાજ કુંભ", "મહાકુંભ", "ત્રિવેણી સંગમ", "અર્ધકુંભ", "માઘ મેળો"]
      ),
    },
  },

  {
    slug: "haridwar",
    name: L("Haridwar", "हरिद्वार", "હરિદ્વાર"),
    river: L("Ganga", "गंगा", "ગંગા"),
    shortDescription: L(
      "Haridwar hosts the Kumbh where the Ganga leaves the Himalayas for the plains, centred on Har Ki Pauri.",
      "हरिद्वार में कुंभ होता है जहाँ गंगा हिमालय से मैदानों में उतरती है, इसका केंद्र हर की पौड़ी है।",
      "હરિદ્વારમાં કુંભ યોજાય છે જ્યાં ગંગા હિમાલયથી મેદાનમાં ઉતરે છે, તેનું કેન્દ્ર હર કી પૌડી છે."
    ),
    overview: L(
      "Haridwar, 'Gateway of the Divine', is a major pilgrim town in Uttarakhand where the Ganga emerges onto the plains. The Kumbh here centres on the ghats of Har Ki Pauri, with the evening Ganga Aarti drawing large crowds even outside Kumbh years. Kumbh is held roughly every twelve years and an Ardh Kumbh six years in between.",
      "हरिद्वार, 'दिव्य द्वार', उत्तराखंड का प्रमुख तीर्थ नगर है जहाँ गंगा मैदानों में उतरती है। यहाँ कुंभ हर की पौड़ी के घाटों पर केंद्रित होता है, और संध्या की गंगा आरती कुंभ-वर्षों के बाहर भी बड़ी भीड़ खींचती है। कुंभ लगभग हर बारह वर्ष में और बीच में छह वर्ष पर अर्धकुंभ होता है।",
      "હરિદ્વાર, 'દિવ્ય દ્વાર', ઉત્તરાખંડનું મુખ્ય તીર્થ નગર છે જ્યાં ગંગા મેદાનમાં ઉતરે છે. અહીં કુંભ હર કી પૌડીના ઘાટો પર કેન્દ્રિત હોય છે, અને સાંજની ગંગા આરતી કુંભ-વર્ષો બહાર પણ મોટી ભીડ ખેંચે છે. કુંભ લગભગ દર બાર વર્ષે અને વચ્ચે છ વર્ષે અર્ધકુંભ યોજાય છે."
    ),
    history: L(
      "Haridwar (also called Mayapuri) is among the seven Moksha-puri cities of tradition, and travellers' accounts describe pilgrimage gatherings here for centuries. The administration of the modern Kumbh involves the akharas, the state government and civic bodies.",
      "हरिद्वार (मायापुरी भी) परंपरा की सात मोक्षदायिनी पुरियों में है, और यात्रियों के वृत्तांत सदियों से यहाँ तीर्थ-समागमों का वर्णन करते हैं। आधुनिक कुंभ के आयोजन में अखाड़े, राज्य सरकार और नागरिक निकाय शामिल होते हैं।",
      "હરિદ્વાર (માયાપુરી પણ) પરંપરાની સાત મોક્ષદાયિની પુરીઓમાં છે, અને પ્રવાસીઓના વૃત્તાંતો સદીઓથી અહીં તીર્થ-સમૂહોનું વર્ણન કરે છે. આધુનિક કુંભના આયોજનમાં અખાડા, રાજ્ય સરકાર અને નાગરિક સંસ્થાઓ સામેલ હોય છે."
    ),
    significance: L(
      `${MYTH_EN} At Haridwar, the spot of Brahma Kund at Har Ki Pauri is traditionally linked with the nectar's fall, making a dip here especially meritorious in the Kumbh period.`,
      "पुराण कथा के अनुसार समुद्र मंथन में अमृत की बूँदें चार स्थानों पर गिरीं, और बृहस्पति, सूर्य व चंद्र की स्थितियों से जुड़े लगभग बारह वर्ष के चक्र में कुंभ होता है। हरिद्वार में हर की पौड़ी का ब्रह्म कुंड परंपरा में अमृत-पतन से जोड़ा जाता है, इसलिए कुंभ काल में यहाँ स्नान विशेष पुण्यदायी माना जाता है।",
      "પુરાણ કથા મુજબ સમુદ્રમંથનમાં અમૃતનાં ટીપાં ચાર સ્થળે પડ્યાં, અને ગુરુ, સૂર્ય તથા ચંદ્રની સ્થિતિ સાથે જોડાયેલા લગભગ બાર વર્ષના ચક્રમાં કુંભ યોજાય છે. હરિદ્વારમાં હર કી પૌડીનો બ્રહ્મ કુંડ પરંપરામાં અમૃત-પતન સાથે જોડાય છે, તેથી કુંભ કાળમાં અહીં સ્નાન વિશેષ પુણ્યદાયી મનાય છે."
    ),
    coverImage: "/images/kumbh-mela/haridwar/cover.jpg",
    gallery: gallery("haridwar"),
    travelGuide: L(
      "Haridwar is compact and easily combined with Rishikesh and the Char Dham gateway. During Kumbh periods, plan for crowd-controlled ghat entry, restricted traffic zones and special arrangements announced by the Mela administration.",
      "हरिद्वार छोटा है और ऋषिकेश तथा चार धाम द्वार के साथ आसानी से जोड़ा जा सकता है। कुंभ काल में भीड़-नियंत्रित घाट प्रवेश, प्रतिबंधित यातायात क्षेत्र और मेला प्रशासन द्वारा घोषित विशेष व्यवस्थाओं के लिए योजना बनाएँ।",
      "હરિદ્વાર નાનું છે અને ઋષિકેશ તથા ચાર ધામ દ્વાર સાથે સરળતાથી જોડી શકાય છે. કુંભ કાળમાં ભીડ-નિયંત્રિત ઘાટ પ્રવેશ, પ્રતિબંધિત ટ્રાફિક વિસ્તારો અને મેળા વહીવટ દ્વારા જાહેર ખાસ વ્યવસ્થાઓ માટે આયોજન કરો."
    ),
    accommodation: L(
      "Hotels, dharamshalas and ashrams are plentiful but fill quickly in peak seasons. Check cancellation rules and book early during Kumbh and Kanwar periods.",
      "होटल, धर्मशालाएँ और आश्रम बहुत हैं पर चरम मौसम में जल्दी भर जाते हैं। कुंभ और कांवड़ काल में पहले बुकिंग करें और रद्दीकरण नियम जाँचें।",
      "હોટેલ, ધર્મશાળા અને આશ્રમ પુષ્કળ છે પણ ટોચની ઋતુમાં જલદી ભરાઈ જાય છે. કુંભ અને કાવડ કાળમાં વહેલું બુકિંગ કરો અને રદ્દીકરણ નિયમો ચકાસો."
    ),
    transportation: L(
      "Haridwar Junction is a major rail hub on Delhi–Dehradun routes, and Jolly Grant Airport (Dehradun) is the nearest airport. Roads link Haridwar to Rishikesh, Delhi and Dehradun.",
      "हरिद्वार जंक्शन दिल्ली–देहरादून मार्गों पर प्रमुख रेल केंद्र है, और जॉली ग्रांट हवाई अड्डा (देहरादून) निकटतम है। सड़कें हरिद्वार को ऋषिकेश, दिल्ली और देहरादून से जोड़ती हैं।",
      "હરિદ્વાર જંક્શન દિલ્હી–દેહરાદૂન માર્ગો પર મુખ્ય રેલ કેન્દ્ર છે, અને જોલી ગ્રાન્ટ એરપોર્ટ (દેહરાદૂન) નજીકનું છે. માર્ગો હરિદ્વારને ઋષિકેશ, દિલ્હી અને દેહરાદૂન સાથે જોડે છે."
    ),
    guidelines: LA(COMMON_GUIDELINES.en, COMMON_GUIDELINES.hi, COMMON_GUIDELINES.gu),
    faqs: [
      {
        question: L("Where is the main bathing ghat at Haridwar?", "हरिद्वार का मुख्य स्नान घाट कहाँ है?", "હરિદ્વારનો મુખ્ય સ્નાન ઘાટ ક્યાં છે?"),
        answer: L(
          "Har Ki Pauri, with its Brahma Kund, is the principal bathing ghat associated with the Kumbh at Haridwar.",
          "हर की पौड़ी, अपने ब्रह्म कुंड के साथ, हरिद्वार के कुंभ से जुड़ा प्रमुख स्नान घाट है।",
          "હર કી પૌડી, તેના બ્રહ્મ કુંડ સાથે, હરિદ્વારના કુંભ સાથે જોડાયેલો મુખ્ય સ્નાન ઘાટ છે."
        ),
      },
      {
        question: L("Is every date on this site official?", "क्या इस साइट की हर तिथि आधिकारिक है?", "શું આ સાઇટની દરેક તારીખ અધિકૃત છે?"),
        answer: L(
          "No. Past events are labelled historical, and future ones are labelled estimated unless officially announced. Always confirm with government announcements.",
          "नहीं। बीते आयोजन 'ऐतिहासिक' और भावी आयोजन 'अनुमानित' चिह्नित हैं, जब तक आधिकारिक रूप से घोषित न हों। हमेशा सरकारी घोषणाओं से पुष्टि करें।",
          "ના. વીતેલા આયોજનો 'ઐતિહાસિક' અને ભાવિ આયોજનો 'અંદાજિત' ચિહ્નિત છે, જ્યાં સુધી અધિકૃત રીતે જાહેર ન થાય. હંમેશા સરકારી જાહેરાતોથી પુષ્ટિ કરો."
        ),
      },
    ],
    seo: {
      title: L(
        "Haridwar Kumbh Mela | Har Ki Pauri | Hindu Temple Portal",
        "हरिद्वार कुंभ मेला | हर की पौड़ी | हिंदू मंदिर पोर्टल",
        "હરિદ્વાર કુંભ મેળો | હર કી પૌડી | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Explore the Kumbh and Ardh Kumbh at Haridwar on the Ganga — significance, ghats, travel tips and event status.",
        "गंगा तट पर हरिद्वार के कुंभ और अर्धकुंभ को जानें — महत्व, घाट, यात्रा सुझाव और आयोजन स्थिति।",
        "ગંગા કિનારે હરિદ્વારના કુંભ અને અર્ધકુંભ વિશે જાણો — મહત્ત્વ, ઘાટ, મુસાફરી સૂચનો અને આયોજન સ્થિતિ."
      ),
      keywords: LA(
        ["Haridwar Kumbh", "Har Ki Pauri", "Ardh Kumbh", "Ganga Aarti", "Kumbh Mela"],
        ["हरिद्वार कुंभ", "हर की पौड़ी", "अर्धकुंभ", "गंगा आरती", "कुंभ मेला"],
        ["હરિદ્વાર કુંભ", "હર કી પૌડી", "અર્ધકુંભ", "ગંગા આરતી", "કુંભ મેળો"]
      ),
    },
  },

  {
    slug: "ujjain",
    name: L("Ujjain", "उज्जैन", "ઉજ્જૈન"),
    river: L("Shipra", "शिप्रा", "શિપ્રા"),
    shortDescription: L(
      "Ujjain hosts the Simhastha Kumbh on the Shipra River, the city of Mahakaleshwar.",
      "उज्जैन शिप्रा नदी पर सिंहस्थ कुंभ की मेज़बानी करता है, यह महाकालेश्वर की नगरी है।",
      "ઉજ્જૈન શિપ્રા નદી પર સિંહસ્થ કુંભનું યજમાન છે, તે મહાકાલેશ્વરની નગરી છે."
    ),
    overview: L(
      "Ujjain's Kumbh is traditionally called Simhastha, as it is linked with the planetary period when Jupiter is in Leo (Simha). Pilgrims bathe at the ghats of the Shipra, such as Ram Ghat, and visit Mahakaleshwar, one of the twelve Jyotirlingas. The cycle recurs roughly every twelve years.",
      "उज्जैन का कुंभ परंपरागत रूप से सिंहस्थ कहलाता है, क्योंकि यह बृहस्पति के सिंह राशि में होने की ग्रह-स्थिति से जुड़ा है। श्रद्धालु शिप्रा के रामघाट जैसे घाटों पर स्नान करते हैं और बारह ज्योतिर्लिंगों में एक महाकालेश्वर के दर्शन करते हैं। चक्र लगभग हर बारह वर्ष दोहराया जाता है।",
      "ઉજ્જૈનનો કુંભ પરંપરાગત રીતે સિંહસ્થ કહેવાય છે, કારણ કે તે ગુરુના સિંહ રાશિમાં હોવાની ગ્રહ-સ્થિતિ સાથે જોડાયેલો છે. શ્રદ્ધાળુઓ શિપ્રાના રામઘાટ જેવા ઘાટો પર સ્નાન કરે છે અને બાર જ્યોતિર્લિંગોમાંના એક મહાકાલેશ્વરના દર્શન કરે છે. ચક્ર લગભગ દર બાર વર્ષે પુનરાવર્તિત થાય છે."
    ),
    history: L(
      "Ujjain (ancient Avantika) has been a centre of learning, astronomy and religion for many centuries and is one of the seven Moksha-puris. The Simhastha tradition is long-standing, and the city's administration works with akharas and temple trusts to host the gathering.",
      "उज्जैन (प्राचीन अवंतिका) अनेक शताब्दियों से शिक्षा, खगोल और धर्म का केंद्र रहा है और सात मोक्षदायिनी पुरियों में है। सिंहस्थ की परंपरा पुरानी है, और नगर प्रशासन अखाड़ों और मंदिर न्यासों के साथ मिलकर आयोजन करता है।",
      "ઉજ્જૈન (પ્રાચીન અવંતિકા) અનેક સદીઓથી શિક્ષણ, ખગોળ અને ધર્મનું કેન્દ્ર રહ્યું છે અને સાત મોક્ષદાયિની પુરીઓમાં છે. સિંહસ્થની પરંપરા લાંબા સમયની છે, અને નગર વહીવટ અખાડા અને મંદિર ટ્રસ્ટ સાથે મળીને આયોજન કરે છે."
    ),
    significance: L(
      `${MYTH_EN} Ujjain is also regarded as the 'navel' of ancient Indian astronomical reckoning, which gives the Simhastha an extra astronomical dimension.`,
      "पुराण कथा के अनुसार समुद्र मंथन में अमृत की बूँदें चार स्थानों पर गिरीं, और बृहस्पति, सूर्य व चंद्र की स्थितियों से जुड़े लगभग बारह वर्ष के चक्र में कुंभ होता है। उज्जैन को प्राचीन भारतीय खगोलीय गणना का 'नाभि-स्थल' भी माना जाता है, जिससे सिंहस्थ को अतिरिक्त खगोलीय आयाम मिलता है।",
      "પુરાણ કથા મુજબ સમુદ્રમંથનમાં અમૃતનાં ટીપાં ચાર સ્થળે પડ્યાં, અને ગુરુ, સૂર્ય તથા ચંદ્રની સ્થિતિ સાથે જોડાયેલા લગભગ બાર વર્ષના ચક્રમાં કુંભ યોજાય છે. ઉજ્જૈનને પ્રાચીન ભારતીય ખગોળીય ગણતરીનું 'નાભિ-સ્થળ' પણ ગણવામાં આવે છે, જેથી સિંહસ્થને વધારાનું ખગોળીય પરિમાણ મળે છે."
    ),
    coverImage: "/images/kumbh-mela/ujjain/cover.jpg",
    gallery: gallery("ujjain"),
    travelGuide: L(
      "Ujjain combines well with Omkareshwar and Indore in one trip. During Simhastha, expect sector-wise arrangements and designated bathing zones on the Shipra; follow notices from the Mela authority.",
      "उज्जैन को ओंकारेश्वर और इंदौर के साथ एक यात्रा में जोड़ा जा सकता है। सिंहस्थ के दौरान शिप्रा पर क्षेत्रवार व्यवस्थाएँ और निर्धारित स्नान क्षेत्र होंगे; मेला प्राधिकरण की सूचनाओं का पालन करें।",
      "ઉજ્જૈનને ઓમકારેશ્વર અને ઇન્દોર સાથે એક યાત્રામાં જોડી શકાય છે. સિંહસ્થ દરમિયાન શિપ્રા પર વિભાગવાર વ્યવસ્થાઓ અને નિર્ધારિત સ્નાન ક્ષેત્રો હશે; મેળા સત્તામંડળની સૂચનાઓનું પાલન કરો."
    ),
    accommodation: L(
      "Hotels, dharamshalas and temporary camps serve pilgrims; book early for festival periods and check official accommodation advisories.",
      "होटल, धर्मशालाएँ और अस्थायी शिविर तीर्थयात्रियों की सेवा करते हैं; पर्व काल के लिए पहले बुकिंग करें और आधिकारिक आवास सूचनाएँ देखें।",
      "હોટેલ, ધર્મશાળા અને અસ્થાયી શિબિરો તીર્થયાત્રીઓની સેવા કરે છે; પર્વ કાળ માટે વહેલું બુકિંગ કરો અને અધિકૃત રહેઠાણ સૂચનાઓ જુઓ."
    ),
    transportation: L(
      "Ujjain Junction is a rail hub in central India, and Indore's airport is the nearest major airport, about a couple of hours by road.",
      "उज्जैन जंक्शन मध्य भारत का रेल केंद्र है, और इंदौर हवाई अड्डा निकटतम प्रमुख हवाई अड्डा है, सड़क मार्ग से कुछ घंटे की दूरी पर।",
      "ઉજ્જૈન જંક્શન મધ્ય ભારતનું રેલ કેન્દ્ર છે, અને ઇન્દોરનું એરપોર્ટ નજીકનું મુખ્ય એરપોર્ટ છે, રોડ માર્ગે થોડા કલાકના અંતરે."
    ),
    guidelines: LA(COMMON_GUIDELINES.en, COMMON_GUIDELINES.hi, COMMON_GUIDELINES.gu),
    faqs: [
      {
        question: L("Why is Ujjain's Kumbh called Simhastha?", "उज्जैन के कुंभ को सिंहस्थ क्यों कहते हैं?", "ઉજ્જૈનના કુંભને સિંહસ્થ કેમ કહે છે?"),
        answer: L(
          "It is linked with the period when Jupiter is in Leo (Simha); 'Simhastha' means 'Leo-placed'.",
          "यह बृहस्पति के सिंह राशि में होने की अवधि से जुड़ा है; 'सिंहस्थ' का अर्थ 'सिंह में स्थित' है।",
          "તે ગુરુ સિંહ રાશિમાં હોય તે સમયગાળા સાથે જોડાયેલો છે; 'સિંહસ્થ' નો અર્થ 'સિંહમાં સ્થિત' થાય છે."
        ),
      },
      {
        question: L("Can I plan a trip now for the next Simhastha?", "क्या मैं अगले सिंहस्थ के लिए अभी योजना बना सकता हूँ?", "શું હું આગામી સિંહસ્થ માટે હમણાં યોજના બનાવી શકું?"),
        answer: L(
          "You can plan around the expected year, but exact dates are estimates until officially announced. Watch government and Mela authority announcements.",
          "आप अपेक्षित वर्ष के आसपास योजना बना सकते हैं, पर सटीक तिथियाँ आधिकारिक घोषणा तक अनुमान हैं। सरकार और मेला प्राधिकरण की घोषणाएँ देखें।",
          "તમે અપેક્ષિત વર્ષની આસપાસ યોજના બનાવી શકો, પણ ચોક્કસ તારીખો અધિકૃત જાહેરાત સુધી અંદાજ છે. સરકાર અને મેળા સત્તામંડળની જાહેરાતો જુઓ."
        ),
      },
    ],
    seo: {
      title: L(
        "Ujjain Simhastha Kumbh | Shipra River | Hindu Temple Portal",
        "उज्जैन सिंहस्थ कुंभ | शिप्रा नदी | हिंदू मंदिर पोर्टल",
        "ઉજ્જૈન સિંહસ્થ કુંભ | શિપ્રા નદી | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Discover Ujjain's Simhastha Kumbh on the Shipra — history, Mahakaleshwar, ghats, travel tips and event status.",
        "शिप्रा तट पर उज्जैन के सिंहस्थ कुंभ को जानें — इतिहास, महाकालेश्वर, घाट, यात्रा सुझाव और आयोजन स्थिति।",
        "શિપ્રા કિનારે ઉજ્જૈનના સિંહસ્થ કુંભ વિશે જાણો — ઇતિહાસ, મહાકાલેશ્વર, ઘાટ, મુસાફરી સૂચનો અને આયોજન સ્થિતિ."
      ),
      keywords: LA(
        ["Ujjain Simhastha", "Ujjain Kumbh", "Shipra River", "Mahakaleshwar", "Ram Ghat"],
        ["उज्जैन सिंहस्थ", "उज्जैन कुंभ", "शिप्रा नदी", "महाकालेश्वर", "रामघाट"],
        ["ઉજ્જૈન સિંહસ્થ", "ઉજ્જૈન કુંભ", "શિપ્રા નદી", "મહાકાલેશ્વર", "રામઘાટ"]
      ),
    },
  },

  {
    slug: "nashik",
    name: L("Nashik–Trimbakeshwar", "नाशिक–त्र्यंबकेश्वर", "નાશિક–ત્ર્યંબકેશ્વર"),
    river: L("Godavari", "गोदावरी", "ગોદાવરી"),
    shortDescription: L(
      "Nashik and Trimbakeshwar host the Simhastha Kumbh on the banks of the Godavari.",
      "नाशिक और त्र्यंबकेश्वर गोदावरी तट पर सिंहस्थ कुंभ की मेज़बानी करते हैं।",
      "નાશિક અને ત્ર્યંબકેશ્વર ગોદાવરી કિનારે સિંહસ્થ કુંભનું યજમાન છે."
    ),
    overview: L(
      "The Kumbh at Nashik is held at Ramkund on the Godavari, with a parallel gathering at Trimbakeshwar near the river's source. Known as the Nashik–Trimbakeshwar Simhastha, it occurs roughly once every twelve years when Jupiter is in Leo. Nashik is also known for its Ramayana associations at Panchavati.",
      "नाशिक का कुंभ गोदावरी पर रामकुंड में होता है, और नदी के उद्गम के निकट त्र्यंबकेश्वर में समानांतर समागम होता है। नाशिक–त्र्यंबकेश्वर सिंहस्थ के नाम से जाना जाने वाला यह आयोजन लगभग हर बारह वर्ष में, बृहस्पति के सिंह राशि में होने पर होता है। नाशिक पंचवटी में रामायण से जुड़े स्थलों के लिए भी प्रसिद्ध है।",
      "નાશિકનો કુંભ ગોદાવરી પર રામકુંડમાં યોજાય છે, અને નદીના ઉદ્ગમ પાસે ત્ર્યંબકેશ્વરમાં સમાંતર સમૂહ થાય છે. નાશિક–ત્ર્યંબકેશ્વર સિંહસ્થ તરીકે ઓળખાતું આ આયોજન લગભગ દર બાર વર્ષે, ગુરુ સિંહ રાશિમાં હોય ત્યારે થાય છે. નાશિક પંચવટીમાં રામાયણ સાથે જોડાયેલાં સ્થળો માટે પણ જાણીતું છે."
    ),
    history: L(
      "Nashik is celebrated in tradition as the Panchavati region of the Ramayana, and the Godavari is regarded as the 'Ganga of the South'. The Simhastha gathering has been organised for centuries, and administrations today coordinate with akharas and temple trusts at both Nashik and Trimbakeshwar.",
      "नाशिक परंपरा में रामायण के पंचवटी क्षेत्र के रूप में प्रसिद्ध है, और गोदावरी को 'दक्षिण की गंगा' माना जाता है। सिंहस्थ समागम सदियों से आयोजित होता रहा है, और आज प्रशासन नाशिक व त्र्यंबकेश्वर दोनों में अखाड़ों और मंदिर न्यासों से समन्वय करता है।",
      "નાશિક પરંપરામાં રામાયણના પંચવટી પ્રદેશ તરીકે પ્રસિદ્ધ છે, અને ગોદાવરીને 'દક્ષિણની ગંગા' ગણવામાં આવે છે. સિંહસ્થ સમૂહ સદીઓથી યોજાતો આવ્યો છે, અને આજે વહીવટ નાશિક અને ત્ર્યંબકેશ્વર બંનેમાં અખાડા અને મંદિર ટ્રસ્ટ સાથે સંકલન કરે છે."
    ),
    significance: L(
      `${MYTH_EN} At Nashik, Ramkund is the main bathing spot, and at Trimbakeshwar the Kushavarta Kund is the key bathing tank.`,
      "पुराण कथा के अनुसार समुद्र मंथन में अमृत की बूँदें चार स्थानों पर गिरीं, और बृहस्पति, सूर्य व चंद्र की स्थितियों से जुड़े लगभग बारह वर्ष के चक्र में कुंभ होता है। नाशिक में रामकुंड मुख्य स्नान स्थल है और त्र्यंबकेश्वर में कुशावर्त कुंड प्रमुख स्नान कुंड है।",
      "પુરાણ કથા મુજબ સમુદ્રમંથનમાં અમૃતનાં ટીપાં ચાર સ્થળે પડ્યાં, અને ગુરુ, સૂર્ય તથા ચંદ્રની સ્થિતિ સાથે જોડાયેલા લગભગ બાર વર્ષના ચક્રમાં કુંભ યોજાય છે. નાશિકમાં રામકુંડ મુખ્ય સ્નાન સ્થળ છે અને ત્ર્યંબકેશ્વરમાં કુશાવર્ત કુંડ મુખ્ય સ્નાન કુંડ છે."
    ),
    coverImage: "/images/kumbh-mela/nashik/cover.jpg",
    gallery: gallery("nashik"),
    travelGuide: L(
      "Nashik is well connected to Mumbai and Pune, and Trimbakeshwar is a short drive away. During the Simhastha, plan for separate bathing zones at Nashik and Trimbakeshwar and follow official traffic plans.",
      "नाशिक मुंबई और पुणे से अच्छी तरह जुड़ा है, और त्र्यंबकेश्वर कुछ ही दूरी पर है। सिंहस्थ के दौरान नाशिक और त्र्यंबकेश्वर में अलग स्नान क्षेत्रों की योजना बनाएँ और आधिकारिक यातायात योजनाओं का पालन करें।",
      "નાશિક મુંબઈ અને પુણે સાથે સારી રીતે જોડાયેલું છે, અને ત્ર્યંબકેશ્વર થોડા અંતરે છે. સિંહસ્થ દરમિયાન નાશિક અને ત્ર્યંબકેશ્વરમાં અલગ સ્નાન ક્ષેત્રોનું આયોજન કરો અને અધિકૃત ટ્રાફિક યોજનાઓનું પાલન કરો."
    ),
    accommodation: L(
      "Hotels, dharamshalas and temporary camps are available; for festival periods, book early and check official advisories for pilgrim accommodation.",
      "होटल, धर्मशालाएँ और अस्थायी शिविर उपलब्ध हैं; पर्व काल के लिए पहले बुकिंग करें और तीर्थयात्री आवास की आधिकारिक सूचनाएँ देखें।",
      "હોટેલ, ધર્મશાળા અને અસ્થાયી શિબિરો ઉપલબ્ધ છે; પર્વ કાળ માટે વહેલું બુકિંગ કરો અને યાત્રી રહેઠાણની અધિકૃત સૂચનાઓ જુઓ."
    ),
    transportation: L(
      "Nashik Road railway station connects to Mumbai and other cities; Nashik (Ozar) Airport has limited flights, and Mumbai and Pune offer larger airport options with onward road travel.",
      "नाशिक रोड रेलवे स्टेशन मुंबई और अन्य शहरों से जुड़ता है; नाशिक (ओझर) हवाई अड्डे पर सीमित उड़ानें हैं, और मुंबई व पुणे आगे की सड़क यात्रा के साथ बड़े विकल्प हैं।",
      "નાશિક રોડ રેલવે સ્ટેશન મુંબઈ અને અન્ય શહેરો સાથે જોડાય છે; નાશિક (ઓઝર) એરપોર્ટ પર મર્યાદિત ઉડાનો છે, અને મુંબઈ તથા પુણે આગળની રોડ મુસાફરી સાથે મોટા વિકલ્પો છે."
    ),
    guidelines: LA(COMMON_GUIDELINES.en, COMMON_GUIDELINES.hi, COMMON_GUIDELINES.gu),
    faqs: [
      {
        question: L("Where does the Kumbh take place — Nashik or Trimbakeshwar?", "कुंभ कहाँ होता है — नाशिक या त्र्यंबकेश्वर?", "કુંભ ક્યાં થાય છે — નાશિક કે ત્ર્યંબકેશ્વર?"),
        answer: L(
          "Both. The Simhastha is observed at Nashik (Ramkund) and at Trimbakeshwar (Kushavarta), with rituals and bathing at each according to the official schedule.",
          "दोनों स्थानों पर। सिंहस्थ नाशिक (रामकुंड) और त्र्यंबकेश्वर (कुशावर्त) दोनों में मनाया जाता है, और आधिकारिक कार्यक्रम के अनुसार हर जगह अनुष्ठान व स्नान होते हैं।",
          "બંને સ્થળે. સિંહસ્થ નાશિક (રામકુંડ) અને ત્ર્યંબકેશ્વર (કુશાવર્ત) બંનેમાં ઉજવાય છે, અને અધિકૃત કાર્યક્રમ મુજબ દરેક સ્થળે વિધિ અને સ્નાન થાય છે."
        ),
      },
      {
        question: L("Are future dates confirmed?", "क्या भावी तिथियाँ पुष्ट हैं?", "શું ભાવિ તારીખો પુષ્ટ છે?"),
        answer: L(
          "Future dates on this portal are estimates unless noted as officially announced. Always check the Maharashtra government and Mela authority announcements.",
          "इस पोर्टल पर भावी तिथियाँ अनुमान हैं, जब तक 'आधिकारिक रूप से घोषित' न लिखा हो। हमेशा महाराष्ट्र सरकार और मेला प्राधिकरण की घोषणाएँ देखें।",
          "આ પોર્ટલ પર ભાવિ તારીખો અંદાજ છે, જ્યાં સુધી 'અધિકૃત રીતે જાહેર' ન લખ્યું હોય. હંમેશા મહારાષ્ટ્ર સરકાર અને મેળા સત્તામંડળની જાહેરાતો જુઓ."
        ),
      },
    ],
    seo: {
      title: L(
        "Nashik Kumbh Mela | Godavari | Hindu Temple Portal",
        "नाशिक कुंभ मेला | गोदावरी | हिंदू मंदिर पोर्टल",
        "નાશિક કુંભ મેળો | ગોદાવરી | હિંદુ મંદિર પોર્ટલ"
      ),
      description: L(
        "Know about the Nashik–Trimbakeshwar Simhastha Kumbh on the Godavari — history, Ramkund, travel tips and event status.",
        "गोदावरी तट पर नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ के बारे में जानें — इतिहास, रामकुंड, यात्रा सुझाव और आयोजन स्थिति।",
        "ગોદાવરી કિનારે નાશિક–ત્ર્યંબકેશ્વર સિંહસ્થ કુંભ વિશે જાણો — ઇતિહાસ, રામકુંડ, મુસાફરી સૂચનો અને આયોજન સ્થિતિ."
      ),
      keywords: LA(
        ["Nashik Kumbh", "Trimbakeshwar Kumbh", "Godavari", "Ramkund", "Simhastha"],
        ["नाशिक कुंभ", "त्र्यंबकेश्वर कुंभ", "गोदावरी", "रामकुंड", "सिंहस्थ"],
        ["નાશિક કુંભ", "ત્ર્યંબકેશ્વર કુંભ", "ગોદાવરી", "રામકુંડ", "સિંહસ્થ"]
      ),
    },
  },
];
