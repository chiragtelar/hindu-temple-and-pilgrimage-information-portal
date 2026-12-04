/**
 * Internal helpers shared by the temple data files.
 * Keeps individual data files compact while every output still satisfies `Temple`.
 *
 * Content policy: no precise historical years, no exact ritual timings, and coordinates
 * only for major temples (approximate, widely published values).
 */
import { L, LA, createTemple } from "@/data/helpers";
import type { LocalizedString, LocalizedStringArray } from "@/types/locale";
import type {
  NearbyAttraction,
  PilgrimageCircuit,
  Temple,
  TempleCategory,
  TempleFaq,
  TempleSource,
} from "@/types/temple";

/** Trilingual input: a plain English string, or [en, hi?, gu?]. */
export type Tri = string | readonly [string, string?, string?];
/** Trilingual list input: [en[], hi[]?, gu[]?]. */
export type TriA = readonly [string[], string[]?, string[]?];

export function loc(v: Tri): LocalizedString {
  return typeof v === "string" ? L(v) : L(v[0], v[1], v[2]);
}

export function locA(v: TriA): LocalizedStringArray {
  return LA(v[0], v[1], v[2]);
}

export function en(v: Tri): string {
  return typeof v === "string" ? v : v[0];
}

/** Date on which this editorial data was last reviewed (not a ground-truth verification). */
export const DATA_REVIEWED = "2026-12-04";

export const STATES = {
  gujarat: { slug: "gujarat", name: L("Gujarat", "गुजरात", "ગુજરાત") },
  andhraPradesh: {
    slug: "andhra-pradesh",
    name: L("Andhra Pradesh", "आंध्र प्रदेश", "આંધ્ર પ્રદેશ"),
  },
  telangana: { slug: "telangana", name: L("Telangana", "तेलंगाना", "તેલંગાણા") },
  madhyaPradesh: {
    slug: "madhya-pradesh",
    name: L("Madhya Pradesh", "मध्य प्रदेश", "મધ્ય પ્રદેશ"),
  },
  uttarakhand: { slug: "uttarakhand", name: L("Uttarakhand", "उत्तराखंड", "ઉત્તરાખંડ") },
  maharashtra: { slug: "maharashtra", name: L("Maharashtra", "महाराष्ट्र", "મહારાષ્ટ્ર") },
  uttarPradesh: {
    slug: "uttar-pradesh",
    name: L("Uttar Pradesh", "उत्तर प्रदेश", "ઉત્તર પ્રદેશ"),
  },
  jharkhand: { slug: "jharkhand", name: L("Jharkhand", "झारखंड", "ઝારખંડ") },
  tamilNadu: { slug: "tamil-nadu", name: L("Tamil Nadu", "तमिलनाडु", "તમિલનાડુ") },
  odisha: { slug: "odisha", name: L("Odisha", "ओडिशा", "ઓડિશા") },
  assam: { slug: "assam", name: L("Assam", "असम", "આસામ") },
  westBengal: { slug: "west-bengal", name: L("West Bengal", "पश्चिम बंगाल", "પશ્ચિમ બંગાળ") },
  himachal: {
    slug: "himachal-pradesh",
    name: L("Himachal Pradesh", "हिमाचल प्रदेश", "હિમાચલ પ્રદેશ"),
  },
  jammuKashmir: {
    slug: "jammu-and-kashmir",
    name: L("Jammu & Kashmir", "जम्मू और कश्मीर", "જમ્મુ અને કાશ્મીર"),
  },
  kashmirRegion: {
    slug: "kashmir-region",
    name: L("Kashmir Region (across the LoC)", "कश्मीर क्षेत्र (नियंत्रण रेखा के पार)", "કાશ્મીર પ્રદેશ (નિયંત્રણ રેખાની પાર)"),
  },
  punjab: { slug: "punjab", name: L("Punjab", "पंजाब", "પંજાબ") },
  haryana: { slug: "haryana", name: L("Haryana", "हरियाणा", "હરિયાણા") },
  goa: { slug: "goa", name: L("Goa", "गोवा", "ગોવા") },
  bihar: { slug: "bihar", name: L("Bihar", "बिहार", "બિહાર") },
  meghalaya: { slug: "meghalaya", name: L("Meghalaya", "मेघालय", "મેઘાલય") },
  tripura: { slug: "tripura", name: L("Tripura", "त्रिपुरा", "ત્રિપુરા") },
  karnataka: { slug: "karnataka", name: L("Karnataka", "कर्नाटक", "કર્ણાટક") },
  delhi: { slug: "delhi", name: L("Delhi", "दिल्ली", "દિલ્હી") },
  rajasthan: { slug: "rajasthan", name: L("Rajasthan", "राजस्थान", "રાજસ્થાન") },
  kerala: { slug: "kerala", name: L("Kerala", "केरल", "કેરળ") },
  bangladesh: { slug: "bangladesh", name: L("Bangladesh", "बांग्लादेश", "બાંગ્લાદેશ") },
  nepal: { slug: "nepal", name: L("Nepal", "नेपाल", "નેપાળ") },
  sriLanka: { slug: "sri-lanka", name: L("Sri Lanka", "श्रीलंका", "શ્રીલંકા") },
  tibet: { slug: "tibet", name: L("Tibet (China)", "तिब्बत (चीन)", "તિબેટ (ચીન)") },
} as const;

export type StateKey = keyof typeof STATES;

export interface CompactNearby {
  name: Tri;
  desc: Tri;
  distance?: Tri;
  slug?: string;
}

export interface CompactSeed {
  id?: string;
  slug: string;
  imageCategory: string;
  seoCategoryLabel: string;
  categories: TempleCategory[];
  circuits?: PilgrimageCircuit[];
  name: Tri;
  alt?: TriA;
  deity: Tri;
  state: StateKey;
  city: Tri;
  address?: Tri;
  /** [lat, lng] approximate – only for major temples. */
  coords?: readonly [number, number];
  short: Tri;
  overview: Tri;
  history: Tri;
  significance: Tri;
  architecture: Tri;
  mythology: Tri;
  festivals?: TriA;
  travel?: {
    railway?: Tri;
    airport?: Tri;
    bus?: Tri;
    road?: Tri;
    best?: Tri;
  };
  nearby?: CompactNearby[];
  related?: string[];
  faqs?: { q: Tri; a: Tri }[];
  traditionNotes?: Tri;
  sources: TempleSource[];
  featured?: boolean;
  recentlyAdded?: boolean;
  historicalPeriod?: Tri;
  galleryCount?: number;
}

export const DEFAULT_TIMINGS = [
  {
    label: L("Darshan", "दर्शन", "દર્શન"),
    value: L(
      "Visitors should verify current darshan timings with temple authorities.",
      "वर्तमान दर्शन समय की पुष्टि कृपया मंदिर प्रशासन से करें।",
      "વર્તમાન દર્શન સમયની ખાતરી કૃપા કરીને મંદિર સંચાલન પાસેથી કરો."
    ),
    note: L(
      "Timings can change with season, festivals and crowd management.",
      "समय मौसम, त्योहारों और भीड़ प्रबंधन के अनुसार बदल सकते हैं।",
      "સમય ઋતુ, તહેવારો અને ભીડ વ્યવસ્થા મુજબ બદલાઈ શકે છે."
    ),
  },
];

export const DEFAULT_AARTI = [
  {
    label: L("Aarti and puja", "आरती और पूजा", "આરતી અને પૂજા"),
    value: L(
      "Aarti and puja schedules vary by season and festival. Visitors should verify current timings with temple authorities.",
      "आरती और पूजा के समय मौसम और त्योहारों के अनुसार बदलते हैं। कृपया वर्तमान समय मंदिर प्रशासन से सत्यापित करें।",
      "આરતી અને પૂજાના સમય ઋતુ અને તહેવાર મુજબ બદલાય છે. કૃપા કરીને વર્તમાન સમય મંદિર સંચાલન પાસેથી ચકાસો."
    ),
  },
];

export const DEFAULT_BEST_TIME = L(
  "Cooler months are generally more comfortable; festival periods are spiritually vibrant but crowded. Check local conditions before travelling.",
  "ठंडे महीने आमतौर पर अधिक आरामदायक होते हैं; त्योहारों का समय आध्यात्मिक रूप से जीवंत पर भीड़भाड़ वाला होता है। यात्रा से पहले स्थानीय स्थिति देखें।",
  "ઠંડા મહિના સામાન્ય રીતે વધુ આરામદાયક હોય છે; તહેવારોનો સમય આધ્યાત્મિક રીતે જીવંત પણ ભીડવાળો હોય છે. મુસાફરી પહેલાં સ્થાનિક સ્થિતિ તપાસો."
);

export const DEFAULT_FAQS: TempleFaq[] = [
  {
    question: L(
      "What are the darshan timings?",
      "दर्शन का समय क्या है?",
      "દર્શનનો સમય શું છે?"
    ),
    answer: L(
      "Timings change with season, festivals and administrative decisions. Visitors should verify current darshan timings with temple authorities before travelling.",
      "समय मौसम, त्योहारों और प्रशासनिक निर्णयों के अनुसार बदलता है। यात्रा से पहले कृपया वर्तमान दर्शन समय मंदिर प्रशासन से सत्यापित करें।",
      "સમય ઋતુ, તહેવારો અને વહીવટી નિર્ણયો મુજબ બદલાય છે. મુસાફરી પહેલાં કૃપા કરીને વર્તમાન દર્શન સમય મંદિર સંચાલન પાસેથી ચકાસો."
    ),
  },
  {
    question: L(
      "How reliable is the information on this page?",
      "इस पृष्ठ की जानकारी कितनी विश्वसनीय है?",
      "આ પૃષ્ઠની માહિતી કેટલી વિશ્વસનીય છે?"
    ),
    answer: L(
      "This page offers general cultural and travel guidance based on traditional accounts and published references. Dates, rituals and facilities should be confirmed with the temple trust or official sources.",
      "यह पृष्ठ पारंपरिक वृत्तांतों और प्रकाशित संदर्भों पर आधारित सामान्य सांस्कृतिक एवं यात्रा मार्गदर्शन देता है। तिथियों, अनुष्ठानों और सुविधाओं की पुष्टि मंदिर ट्रस्ट या आधिकारिक स्रोतों से करें।",
      "આ પૃષ્ઠ પરંપરાગત વર્ણનો અને પ્રકાશિત સંદર્ભો પર આધારિત સામાન્ય સાંસ્કૃતિક અને મુસાફરી માર્ગદર્શન આપે છે. તારીખો, વિધિઓ અને સુવિધાઓની ખાતરી મંદિર ટ્રસ્ટ અથવા અધિકૃત સ્ત્રોતો પાસેથી કરો."
    ),
  },
];

export const SRC_OFFICIAL: TempleSource = {
  title: "Temple trust / official temple channels",
  note: "Check the temple's official channels for current timings, rituals, booking and visitor rules. No timings on this page are guaranteed.",
};

export const SRC_PURANIC: TempleSource = {
  title: "Puranic and traditional narratives",
  note: "Mythological accounts summarised from widely retold Puranic traditions; versions differ by region and text.",
};

export function wikiSource(title: string, path: string): TempleSource {
  return {
    title,
    url: `https://en.wikipedia.org/wiki/${path}`,
    note: "General encyclopedic overview; used for broad context only.",
  };
}

export function buildTemple(s: CompactSeed): Temple {
  const st = STATES[s.state];
  const cityL = loc(s.city);
  const address: LocalizedString = s.address
    ? loc(s.address)
    : L(
        `${cityL.en}, ${st.name.en}`,
        `${cityL.hi}, ${st.name.hi}`,
        `${cityL.gu}, ${st.name.gu}`
      );

  const nearby: NearbyAttraction[] | undefined = s.nearby?.map((n) => ({
    name: loc(n.name),
    description: loc(n.desc),
    distance: n.distance ? loc(n.distance) : undefined,
    slug: n.slug,
  }));

  const faqs: TempleFaq[] = [
    ...(s.faqs ?? []).map((f) => ({ question: loc(f.q), answer: loc(f.a) })),
    ...DEFAULT_FAQS,
  ];

  return createTemple({
    id: s.id ?? s.slug,
    slug: s.slug,
    imageCategory: s.imageCategory,
    seoCategoryLabel: s.seoCategoryLabel,
    categories: s.categories,
    circuits: s.circuits,
    name: loc(s.name),
    alternativeNames: s.alt ? locA(s.alt) : undefined,
    mainDeity: loc(s.deity),
    state: st.name,
    stateSlug: st.slug,
    city: cityL,
    address,
    coordinates: s.coords ? { lat: s.coords[0], lng: s.coords[1] } : undefined,
    shortDescription: loc(s.short),
    overview: loc(s.overview),
    history: loc(s.history),
    religiousSignificance: loc(s.significance),
    architecture: loc(s.architecture),
    mythology: loc(s.mythology),
    timings: DEFAULT_TIMINGS,
    aarti: DEFAULT_AARTI,
    festivals: s.festivals ? locA(s.festivals) : undefined,
    travel: {
      nearestRailway: s.travel?.railway ? loc(s.travel.railway) : undefined,
      nearestAirport: s.travel?.airport ? loc(s.travel.airport) : undefined,
      nearestBus: s.travel?.bus ? loc(s.travel.bus) : undefined,
      roadConnectivity: s.travel?.road ? loc(s.travel.road) : undefined,
      bestTimeToVisit: s.travel?.best ? loc(s.travel.best) : DEFAULT_BEST_TIME,
    },
    nearbyAttractions: nearby,
    relatedTempleIds: s.related,
    faqs,
    traditionNotes: s.traditionNotes ? loc(s.traditionNotes) : undefined,
    lastVerified: DATA_REVIEWED,
    sources: s.sources,
    featured: s.featured,
    recentlyAdded: s.recentlyAdded,
    historicalPeriod: s.historicalPeriod ? loc(s.historicalPeriod) : undefined,
    galleryCount: s.galleryCount,
  });
}
