import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const imagesRoot = path.join(root, "public", "images");

const jyotirlingas = [
  "somnath",
  "mallikarjuna",
  "mahakaleshwar",
  "omkareshwar",
  "kedarnath",
  "bhimashankar",
  "kashi-vishwanath",
  "trimbakeshwar",
  "vaidyanath",
  "nageshwar",
  "rameshwaram",
  "grishneshwar",
];

const shaktiPeeth = [
  "kamakhya", "kalighat", "jwalaji", "naina-devi", "chintpurni", "kangra",
  "vaishno-devi", "sharada", "sugandha", "harsiddhi", "mahishamardini",
  "jogulamba", "bhramaramba", "manikyamba", "puruhutika", "draksharama",
  "kanyakumari", "suchindram", "attahas", "bahula", "bakreshwar",
  "mangal-chandika", "devi-talab", "ambaji", "unmatta-bhairavi", "viraja",
  "vimla", "tara-tarini", "biraja", "shankari", "kamakshi", "madurai-meenakshi",
  "bhadrakali", "chandrabhaga", "mahalsa", "tulja-bhavani", "renuka",
  "mahagauri", "vishalakshi", "annapurna", "lalita", "mithila", "gandaki",
  "yashoreshwari", "jayanti", "tripura-sundari", "guhyeshwari", "manasa",
  "bhavani-nasik", "mahishasuramardini-odisha", "shri-shail", "pratishthan"
];

const charDham = ["badrinath", "dwarka", "puri", "rameswaram"];
const chotaCharDham = ["yamunotri", "gangotri", "kedarnath", "badrinath"];

const famous = [
  "tirupati-balaji", "golden-temple-amritsar-context", "siddhivinayak",
  "shirdi-sai", "jagannath-puri", "meenakshi-amman", "akshardham-delhi",
  "iskcon-vrindavan", "banke-bihari", "prem-mandir"
];

const ancient = [
  "konark-sun", "khajuraho-kandariya", "brihadeeswarar", "shore-temple-mahabalipuram",
  "modhera-sun", "hoysaleswara", "virupaksha-hampi", "lingaraja"
];

const shiva = ["neelkanth-rishikesh", "amarnath", "pashupatinath-reference", "mukteshwar"];
const vishnu = ["padmanabhaswamy", "venkateswara-tirumala", "sreenathji-nathdwara", "rangnathaswamy"];
const devi = ["vaishno-devi-shrine", "ambaji-gujarat", "chamundeshwari", "attukal"];
const hanuman = ["salasar-balaji", "jakhu", "mahavir-mandir-patna", "hanuman-garh"];
const ganesh = ["siddhi-vinayak-mumbai", "dagdusheth", "ashtavinayak-theur", "kanipakam"];
const other = ["sai-baba-shirdi", "iskcon-bangalore", "lotus-temple-context", "bahubali-shravanabelagola"];

const kumbh = ["prayagraj", "haridwar", "ujjain", "nashik", "common"];
const states = [
  "gujarat", "maharashtra", "uttar-pradesh", "uttarakhand", "tamil-nadu",
  "odisha", "west-bengal", "rajasthan", "madhya-pradesh", "karnataka",
  "andhra-pradesh", "assam", "kerala", "bihar", "himachal-pradesh"
];

const placeholderSvg = (label) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1E5"/>
      <stop offset="55%" stop-color="#FF9F43"/>
      <stop offset="100%" stop-color="#C65A0A"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#g)"/>
  <rect x="80" y="80" width="1440" height="840" rx="32" fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" stroke-width="4"/>
  <path d="M800 220 L920 420 H680 Z" fill="#FFFFFF" opacity="0.9"/>
  <rect x="720" y="420" width="160" height="220" fill="#FFFFFF" opacity="0.85"/>
  <rect x="760" y="520" width="80" height="120" fill="#C65A0A"/>
  <text x="800" y="740" text-anchor="middle" font-family="Georgia, serif" font-size="42" fill="#FFFFFF">${label}</text>
  <text x="800" y="790" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#FFF1E5">Replace this image in the temple folder</text>
</svg>`;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writePlaceholders(dir, label) {
  ensureDir(dir);
  const cover = path.join(dir, "cover.svg");
  const g1 = path.join(dir, "gallery-01.svg");
  const g2 = path.join(dir, "gallery-02.svg");
  if (!fs.existsSync(cover)) fs.writeFileSync(cover, placeholderSvg(label));
  if (!fs.existsSync(g1)) fs.writeFileSync(g1, placeholderSvg(`${label} · Gallery 1`));
  if (!fs.existsSync(g2)) fs.writeFileSync(g2, placeholderSvg(`${label} · Gallery 2`));
}

function scaffoldCategory(category, slugs) {
  for (const slug of slugs) {
    writePlaceholders(path.join(imagesRoot, category, slug), slug.replace(/-/g, " "));
  }
}

ensureDir(path.join(imagesRoot, "common"));
writePlaceholders(path.join(imagesRoot, "common"), "Hindu Temple Portal");
fs.writeFileSync(
  path.join(imagesRoot, "common", "hero.svg"),
  placeholderSvg("Sacred Temples of India")
);
fs.writeFileSync(
  path.join(imagesRoot, "common", "pattern.svg"),
  placeholderSvg("Pattern")
);

scaffoldCategory("jyotirlinga", jyotirlingas);
scaffoldCategory("shakti-peeth", shaktiPeeth);
scaffoldCategory("char-dham", charDham);
scaffoldCategory("chota-char-dham", chotaCharDham);
scaffoldCategory("famous", famous);
scaffoldCategory("ancient", ancient);
scaffoldCategory("shiva", shiva);
scaffoldCategory("vishnu", vishnu);
scaffoldCategory("devi", devi);
scaffoldCategory("hanuman", hanuman);
scaffoldCategory("ganesh", ganesh);
scaffoldCategory("other", other);
scaffoldCategory("kumbh-mela", kumbh);
scaffoldCategory("festivals", ["diwali", "navratri", "maha-shivaratri", "janmashtami", "holi"]);
scaffoldCategory("states", states);

console.log("Image folders scaffolded under public/images");
