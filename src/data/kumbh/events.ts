import { L } from "@/data/helpers";
import type { KumbhEvent } from "@/types/kumbh";

/**
 * Event status policy (reference date for this data: December 2026):
 *  - "historical": the festival has already taken place.
 *  - "officially_announced": dates were formally announced by the authorities for a future/ongoing event.
 *  - "estimated": future events computed from the traditional ~6/12-year cycles; NOT confirmed.
 *
 * No future event below has been confirmed as officially announced in this dataset.
 * Verify all dates with state governments and Mela authorities.
 */

const FUTURE_NOTE = L(
  "Estimated from the traditional twelve-year (or six-year Ardh) cycle. Exact bathing dates are not confirmed here; wait for official announcements by the state government and Mela authority.",
  "पारंपरिक बारह वर्ष (या छह वर्ष के अर्धकुंभ) चक्र के आधार पर अनुमानित। सटीक स्नान तिथियाँ यहाँ पुष्ट नहीं हैं; राज्य सरकार और मेला प्राधिकरण की आधिकारिक घोषणा की प्रतीक्षा करें।",
  "પરંપરાગત બાર વર્ષ (અથવા છ વર્ષના અર્ધકુંભ) ચક્રના આધારે અંદાજિત. ચોક્કસ સ્નાન તારીખો અહીં પુષ્ટ નથી; રાજ્ય સરકાર અને મેળા સત્તામંડળની અધિકૃત જાહેરાતની રાહ જુઓ."
);

const T_MAHA = L("Maha Kumbh Mela", "महाकुंभ मेला", "મહાકુંભ મેળો");
const T_KUMBH = L("Kumbh Mela", "कुंभ मेला", "કુંભ મેળો");
const T_ARDH = L("Ardh Kumbh Mela", "अर्धकुंभ मेला", "અર્ધકુંભ મેળો");
const T_SIMHASTHA_UJJAIN = L("Simhastha Kumbh (Ujjain)", "सिंहस्थ कुंभ (उज्जैन)", "સિંહસ્થ કુંભ (ઉજ્જૈન)");
const T_SIMHASTHA_NASHIK = L(
  "Simhastha Kumbh (Nashik–Trimbakeshwar)",
  "सिंहस्थ कुंभ (नाशिक–त्र्यंबकेश्वर)",
  "સિંહસ્થ કુંભ (નાશિક–ત્ર્યંબકેશ્વર)"
);

export const kumbhEvents: KumbhEvent[] = [
  /* ----------------------------------------------------------- historical */
  {
    id: "nashik-2015",
    year: 2015,
    citySlug: "nashik",
    type: T_SIMHASTHA_NASHIK,
    dateStatus: "historical",
    notes: L(
      "The Nashik–Trimbakeshwar Simhastha centred on 2015 and concluded in the past. Exact dates are not reproduced here; consult archival government publications for the official calendar.",
      "नाशिक–त्र्यंबकेश्वर सिंहस्थ 2015 के आसपास केंद्रित था और संपन्न हो चुका है। सटीक तिथियाँ यहाँ नहीं दी गई हैं; आधिकारिक कैलेंडर के लिए अभिलेखीय सरकारी प्रकाशन देखें।",
      "નાશિક–ત્ર્યંબકેશ્વર સિંહસ્થ 2015ની આસપાસ કેન્દ્રિત હતો અને સંપન્ન થઈ ચૂક્યો છે. ચોક્કસ તારીખો અહીં આપી નથી; અધિકૃત કેલેન્ડર માટે અભિલેખીય સરકારી પ્રકાશનો જુઓ."
    ),
  },
  {
    id: "ujjain-2016",
    year: 2016,
    citySlug: "ujjain",
    type: T_SIMHASTHA_UJJAIN,
    dateStatus: "historical",
    notes: L(
      "The Ujjain Simhastha was held in spring (around April–May) of 2016 and has concluded. Exact bathing dates are not reproduced here.",
      "उज्जैन सिंहस्थ 2016 के वसंत (लगभग अप्रैल–मई) में आयोजित हुआ और संपन्न हो चुका है। सटीक स्नान तिथियाँ यहाँ नहीं दी गई हैं।",
      "ઉજ્જૈન સિંહસ્થ 2016ના વસંતમાં (લગભગ એપ્રિલ–મે) યોજાયો અને સંપન્ન થઈ ચૂક્યો છે. ચોક્કસ સ્નાન તારીખો અહીં આપી નથી."
    ),
  },
  {
    id: "prayagraj-2019",
    year: 2019,
    citySlug: "prayagraj",
    type: T_ARDH,
    startDate: "2019-01-15",
    endDate: "2019-03-04",
    dateStatus: "historical",
    notes: L(
      "The Prayagraj Kumbh of 2019 (an Ardh Kumbh, officially promoted as 'Kumbh') ran from Makar Sankranti to Maha Shivaratri and has concluded.",
      "2019 का प्रयागराज कुंभ (अर्धकुंभ, आधिकारिक रूप से 'कुंभ' के रूप में प्रचारित) मकर संक्रांति से महाशिवरात्रि तक चला और संपन्न हो चुका है।",
      "2019નો પ્રયાગરાજ કુંભ (અર્ધકુંભ, અધિકૃત રીતે 'કુંભ' તરીકે પ્રચારિત) મકરસંક્રાંતિથી મહાશિવરાત્રિ સુધી ચાલ્યો અને સંપન્ન થઈ ચૂક્યો છે."
    ),
  },
  {
    id: "haridwar-2021",
    year: 2021,
    citySlug: "haridwar",
    type: T_KUMBH,
    dateStatus: "historical",
    notes: L(
      "The Haridwar Kumbh of 2021 was held in an adapted and shortened format due to the COVID-19 pandemic and has concluded. Exact dates are not reproduced here.",
      "2021 का हरिद्वार कुंभ कोविड-19 महामारी के कारण अनुकूलित और संक्षिप्त रूप में आयोजित हुआ और संपन्न हो चुका है। सटीक तिथियाँ यहाँ नहीं दी गई हैं।",
      "2021નો હરિદ્વાર કુંભ કોવિડ-19 મહામારીને કારણે અનુકૂલિત અને ટૂંકા સ્વરૂપમાં યોજાયો અને સંપન્ન થઈ ચૂક્યો છે. ચોક્કસ તારીખો અહીં આપી નથી."
    ),
  },
  {
    id: "prayagraj-2025",
    year: 2025,
    citySlug: "prayagraj",
    type: T_MAHA,
    startDate: "2025-01-13",
    endDate: "2025-02-26",
    dateStatus: "historical",
    notes: L(
      "The Prayagraj Maha Kumbh of 2025 ran from Paush Purnima to Maha Shivaratri. Its dates were officially announced in advance by the authorities, and as of December 2026 the festival is concluded and treated as a historical event.",
      "2025 का प्रयागराज महाकुंभ पौष पूर्णिमा से महाशिवरात्रि तक चला। इसकी तिथियाँ अधिकारियों द्वारा पहले से आधिकारिक रूप से घोषित थीं, और दिसंबर 2026 तक यह आयोजन संपन्न हो चुका है तथा ऐतिहासिक घटना माना जाता है।",
      "2025નો પ્રયાગરાજ મહાકુંભ પોષ પૂર્ણિમાથી મહાશિવરાત્રિ સુધી ચાલ્યો. તેની તારીખો અધિકારીઓ દ્વારા અગાઉથી અધિકૃત રીતે જાહેર હતી, અને ડિસેમ્બર 2026 સુધીમાં આ આયોજન સંપન્ન થઈ ચૂક્યું છે અને ઐતિહાસિક ઘટના ગણાય છે."
    ),
    bathingDates: [
      {
        name: L("Paush Purnima", "पौष पूर्णिमा", "પોષ પૂર્ણિમા"),
        date: "2025-01-13",
        dateStatus: "historical",
        description: L("Opening bathing day of the Maha Kumbh.", "महाकुंभ का प्रथम स्नान दिवस।", "મહાકુંભનો પ્રથમ સ્નાન દિવસ."),
      },
      {
        name: L("Makar Sankranti (Amrit Snan)", "मकर संक्रांति (अमृत स्नान)", "મકરસંક્રાંતિ (અમૃત સ્નાન)"),
        date: "2025-01-14",
        dateStatus: "historical",
        description: L("First Amrit Snan of the akharas.", "अखाड़ों का प्रथम अमृत स्नान।", "અખાડાઓનું પ્રથમ અમૃત સ્નાન."),
      },
      {
        name: L("Mauni Amavasya (Amrit Snan)", "मौनी अमावस्या (अमृत स्नान)", "મૌની અમાવસ્યા (અમૃત સ્નાન)"),
        date: "2025-01-29",
        dateStatus: "historical",
        description: L("The principal and most crowded bathing day.", "प्रमुख और सर्वाधिक भीड़ वाला स्नान दिवस।", "મુખ્ય અને સૌથી ભીડવાળો સ્નાન દિવસ."),
      },
      {
        name: L("Basant Panchami (Amrit Snan)", "बसंत पंचमी (अमृत स्नान)", "વસંત પંચમી (અમૃત સ્નાન)"),
        date: "2025-02-03",
        dateStatus: "historical",
        description: L("Third Amrit Snan day.", "तृतीय अमृत स्नान दिवस।", "ત્રીજો અમૃત સ્નાન દિવસ."),
      },
      {
        name: L("Maghi Purnima", "माघी पूर्णिमा", "માઘી પૂર્ણિમા"),
        date: "2025-02-12",
        dateStatus: "historical",
        description: L("Bathing day in the month of Magh.", "माघ मास का स्नान दिवस।", "માઘ મહિનાનો સ્નાન દિવસ."),
      },
      {
        name: L("Maha Shivaratri", "महाशिवरात्रि", "મહાશિવરાત્રિ"),
        date: "2025-02-26",
        dateStatus: "historical",
        description: L("Concluding bathing day of the Maha Kumbh.", "महाकुंभ का समापन स्नान दिवस।", "મહાકુંભનો સમાપન સ્નાન દિવસ."),
      },
    ],
  },

  /* ------------------------------------------------------------- estimated */
  {
    id: "nashik-2027",
    year: 2027,
    citySlug: "nashik",
    type: T_SIMHASTHA_NASHIK,
    dateStatus: "estimated",
    notes: L(
      "The next Nashik–Trimbakeshwar Simhastha is expected around 2027 based on the twelve-year cycle (Jupiter in Leo). Preparations and the official calendar are to be announced; treat all dates as provisional.",
      "अगला नाशिक–त्र्यंबकेश्वर सिंहस्थ बारह वर्ष के चक्र (बृहस्पति सिंह राशि में) के आधार पर लगभग 2027 में अपेक्षित है। तैयारियाँ और आधिकारिक कैलेंडर घोषित होना शेष है; सभी तिथियाँ अनंतिम मानें।",
      "આગામી નાશિક–ત્ર્યંબકેશ્વર સિંહસ્થ બાર વર્ષના ચક્ર (ગુરુ સિંહ રાશિમાં) ના આધારે લગભગ 2027માં અપેક્ષિત છે. તૈયારીઓ અને અધિકૃત કેલેન્ડર જાહેર થવાના બાકી છે; બધી તારીખો કામચલાઉ માનો."
    ),
  },
  {
    id: "haridwar-2027",
    year: 2027,
    citySlug: "haridwar",
    type: T_ARDH,
    dateStatus: "estimated",
    notes: FUTURE_NOTE,
  },
  {
    id: "ujjain-2028",
    year: 2028,
    citySlug: "ujjain",
    type: T_SIMHASTHA_UJJAIN,
    dateStatus: "estimated",
    notes: L(
      "The next Ujjain Simhastha is expected around spring 2028 on the twelve-year cycle. Official dates have not been confirmed in this dataset.",
      "अगला उज्जैन सिंहस्थ बारह वर्ष के चक्र पर लगभग वसंत 2028 में अपेक्षित है। इस डेटा में आधिकारिक तिथियाँ पुष्ट नहीं हैं।",
      "આગામી ઉજ્જૈન સિંહસ્થ બાર વર્ષના ચક્ર પર લગભગ વસંત 2028માં અપેક્ષિત છે. આ ડેટામાં અધિકૃત તારીખો પુષ્ટ નથી."
    ),
  },
  {
    id: "prayagraj-2031",
    year: 2031,
    citySlug: "prayagraj",
    type: T_ARDH,
    dateStatus: "estimated",
    notes: FUTURE_NOTE,
  },
  {
    id: "haridwar-2033",
    year: 2033,
    citySlug: "haridwar",
    type: T_KUMBH,
    dateStatus: "estimated",
    notes: FUTURE_NOTE,
  },
  {
    id: "prayagraj-2037",
    year: 2037,
    citySlug: "prayagraj",
    type: T_MAHA,
    dateStatus: "estimated",
    notes: FUTURE_NOTE,
  },
  {
    id: "nashik-2039",
    year: 2039,
    citySlug: "nashik",
    type: T_SIMHASTHA_NASHIK,
    dateStatus: "estimated",
    notes: FUTURE_NOTE,
  },
];
