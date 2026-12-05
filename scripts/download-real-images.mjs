/**
 * Downloads watermark-free temple photos (Unsplash + Wikimedia Commons)
 * into public/images/** folders as cover.jpg / gallery-01.jpg / gallery-02.jpg
 */
import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import http from "node:http";

const root = process.cwd();
const imagesRoot = path.join(root, "public", "images");
const poolDir = path.join(imagesRoot, "_pool");

const UA =
  "TeerthBharatPortal/1.0 (educational temple information portal; local asset bootstrap)";

function fetchBuffer(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 8) return reject(new Error(`Too many redirects: ${url}`));
    const lib = url.startsWith("https") ? https : http;
    const req = lib.get(
      url,
      {
        headers: {
          "User-Agent": UA,
          Accept: "image/*,*/*",
        },
      },
      (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          const next = new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(fetchBuffer(next, redirects + 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
        res.on("error", reject);
      }
    );
    req.on("error", reject);
    req.setTimeout(60000, () => {
      req.destroy(new Error(`Timeout: ${url}`));
    });
  });
}

async function fetchJson(url) {
  const buf = await fetchBuffer(url);
  return JSON.parse(buf.toString("utf8"));
}

/** Curated Unsplash photo IDs — free license, no watermark */
const unsplashIds = [
  "MKODeevPMFs", // Brihadeeswara / Thanjavur
  "jZeS7Aq1gVA", // Brihadeeswara
  "90Dk-MK0PuE", // Bhoramdev ornate temple
  "xRmWWDLbq-s", // Rajasthan temple dome
  "LIW4MVKIy6k", // Lingam / mountain spiritual
  "HtYvjq_sMpY", // Hindu temple idol / Durga
];

/** Wikimedia File titles known to be free (Commons). */
const wikimediaFiles = [
  "Somnath_temple.jpg",
  "Mahakaleshwar_Temple,_Ujjain.jpg",
  "Omkareshwar_Temple.jpg",
  "Kedarnath_Temple.jpg",
  "Kashi_Vishwanath_Temple_Varanasi.jpg",
  "Trimbakeshwar_Shiva_Temple.jpg",
  "Ramanathaswamy_Temple,_Rameswaram.jpg",
  "Grishneshwar_Temple.jpg",
  "Kamakhya_Temple.jpg",
  "Kalighat_Kali_Temple.jpg",
  "Vaishno_Devi_Temple.jpg",
  "Badrinath_Temple.jpg",
  "Dwarkadhish_Temple.jpg",
  "Jagannath_Temple,_Puri.jpg",
  "Yamunotri_Temple.jpg",
  "Gangotri_Temple.jpg",
  "Tirumala_Venkateswara_Temple.jpg",
  "Meenakshi_Amman_Temple_Tower.jpg",
  "Konark_Sun_Temple.jpg",
  "Brihadeeswarar_Temple.jpg",
  "Shore_Temple.jpg",
  "Modhera_Sun_Temple.jpg",
  "Virupaksha_Temple_Hampi.jpg",
  "Lingaraja_Temple.jpg",
  "Golden_Temple_Amritsar.jpg",
  "Akshardham_Temple_Delhi.jpg",
  "Siddhivinayak_Temple_Mumbai.jpg",
  "Shirdi_Sai_Baba_Temple.jpg",
  "Padmanabhaswamy_Temple.jpg",
  "Amarnath_Cave.jpg",
  "Har_Ki_Pauri_Haridwar.jpg",
  "Triveni_Sangam_Prayagraj.jpg",
  "Mahakaleshwar_Ujjain_Ghat.jpg",
  "Nashik_Godavari.jpg",
  "Diwali_diyas.jpg",
  "Holi_festival_India.jpg",
  "Janmashtami_celebration.jpg",
  "Maha_Shivaratri.jpg",
  "Navratri_Garba.jpg",
  "Indian_temple_architecture.jpg",
  "Hindu_temple_India.jpg",
  "South_Indian_temple_gopuram.jpg",
  "North_Indian_temple_shikhara.jpg",
  "Temple_corridor_India.jpg",
  "Temple_pond_India.jpg",
  "Pilgrims_at_temple_India.jpg",
  "Aarti_at_ghat_India.jpg",
  "Temple_bells_India.jpg",
  "Stone_carving_Hindu_temple.jpg",
  "Mandapa_pillars_temple.jpg",
];

/** Prefer specific Commons files for known slugs when available */
const slugOverrides = {
  somnath: ["Somnath_temple.jpg"],
  mahakaleshwar: ["Mahakaleshwar_Temple,_Ujjain.jpg"],
  omkareshwar: ["Omkareshwar_Temple.jpg"],
  kedarnath: ["Kedarnath_Temple.jpg"],
  "kashi-vishwanath": ["Kashi_Vishwanath_Temple_Varanasi.jpg"],
  trimbakeshwar: ["Trimbakeshwar_Shiva_Temple.jpg"],
  rameshwaram: ["Ramanathaswamy_Temple,_Rameswaram.jpg"],
  rameswaram: ["Ramanathaswamy_Temple,_Rameswaram.jpg"],
  grishneshwar: ["Grishneshwar_Temple.jpg"],
  kamakhya: ["Kamakhya_Temple.jpg"],
  kalighat: ["Kalighat_Kali_Temple.jpg"],
  "vaishno-devi": ["Vaishno_Devi_Temple.jpg"],
  "vaishno-devi-shrine": ["Vaishno_Devi_Temple.jpg"],
  badrinath: ["Badrinath_Temple.jpg"],
  dwarka: ["Dwarkadhish_Temple.jpg"],
  puri: ["Jagannath_Temple,_Puri.jpg"],
  "jagannath-puri": ["Jagannath_Temple,_Puri.jpg"],
  yamunotri: ["Yamunotri_Temple.jpg"],
  gangotri: ["Gangotri_Temple.jpg"],
  "tirupati-balaji": ["Tirumala_Venkateswara_Temple.jpg"],
  "venkateswara-tirumala": ["Tirumala_Venkateswara_Temple.jpg"],
  "meenakshi-amman": ["Meenakshi_Amman_Temple_Tower.jpg"],
  "madurai-meenakshi": ["Meenakshi_Amman_Temple_Tower.jpg"],
  "konark-sun": ["Konark_Sun_Temple.jpg"],
  brihadeeswarar: ["Brihadeeswarar_Temple.jpg"],
  "shore-temple-mahabalipuram": ["Shore_Temple.jpg"],
  "modhera-sun": ["Modhera_Sun_Temple.jpg"],
  "virupaksha-hampi": ["Virupaksha_Temple_Hampi.jpg"],
  lingaraja: ["Lingaraja_Temple.jpg"],
  "golden-temple-amritsar-context": ["Golden_Temple_Amritsar.jpg"],
  "akshardham-delhi": ["Akshardham_Temple_Delhi.jpg"],
  siddhivinayak: ["Siddhivinayak_Temple_Mumbai.jpg"],
  "siddhi-vinayak-mumbai": ["Siddhivinayak_Temple_Mumbai.jpg"],
  "shirdi-sai": ["Shirdi_Sai_Baba_Temple.jpg"],
  "sai-baba-shirdi": ["Shirdi_Sai_Baba_Temple.jpg"],
  padmanabhaswamy: ["Padmanabhaswamy_Temple.jpg"],
  amarnath: ["Amarnath_Cave.jpg"],
  prayagraj: ["Triveni_Sangam_Prayagraj.jpg"],
  haridwar: ["Har_Ki_Pauri_Haridwar.jpg"],
  ujjain: ["Mahakaleshwar_Ujjain_Ghat.jpg", "Mahakaleshwar_Temple,_Ujjain.jpg"],
  nashik: ["Nashik_Godavari.jpg"],
  diwali: ["Diwali_diyas.jpg"],
  holi: ["Holi_festival_India.jpg"],
  janmashtami: ["Janmashtami_celebration.jpg"],
  "maha-shivaratri": ["Maha_Shivaratri.jpg"],
  navratri: ["Navratri_Garba.jpg"],
  hero: ["Brihadeeswarar_Temple.jpg", "Kedarnath_Temple.jpg"],
  common: ["Hindu_temple_India.jpg", "South_Indian_temple_gopuram.jpg"],
};

async function resolveCommonsUrl(fileTitle) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("titles", `File:${fileTitle}`);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url");
  api.searchParams.set("iiurlwidth", "1600");
  api.searchParams.set("format", "json");
  const data = await fetchJson(api.toString());
  const pages = data?.query?.pages || {};
  const page = Object.values(pages)[0];
  if (!page || page.missing != null || !page.imageinfo?.[0]) return null;
  return page.imageinfo[0].thumburl || page.imageinfo[0].url;
}

async function searchCommons(query) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("generator", "search");
  api.searchParams.set("gsrsearch", `filetype:bitmap ${query}`);
  api.searchParams.set("gsrnamespace", "6");
  api.searchParams.set("gsrlimit", "8");
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url|mime|size");
  api.searchParams.set("iiurlwidth", "1600");
  api.searchParams.set("format", "json");
  try {
    const data = await fetchJson(api.toString());
    const pages = Object.values(data?.query?.pages || {});
    const urls = [];
    for (const page of pages) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      if (!String(info.mime || "").startsWith("image/")) continue;
      if ((info.size || 0) < 40000) continue;
      urls.push(info.thumburl || info.url);
    }
    return urls;
  } catch {
    return [];
  }
}

function unsplashUrl(id) {
  return `https://images.unsplash.com/${id.includes("-") ? `photo-${id}` : id}?auto=format&fit=crop&w=1600&q=80`;
}

/** Unsplash download endpoint by photo slug */
function unsplashDownload(slug) {
  return `https://unsplash.com/photos/${slug}/download?force=true&w=1600`;
}

async function downloadTo(filePath, url) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const buf = await fetchBuffer(url);
  if (buf.length < 5000) throw new Error(`File too small (${buf.length}) from ${url}`);
  // Reject obvious HTML error pages
  const head = buf.subarray(0, 32).toString("utf8").toLowerCase();
  if (head.includes("<!doctype") || head.includes("<html")) {
    throw new Error(`Got HTML instead of image from ${url}`);
  }
  fs.writeFileSync(filePath, buf);
  return buf.length;
}

async function buildPool() {
  fs.mkdirSync(poolDir, { recursive: true });
  const poolFiles = [];

  console.log("Downloading Unsplash images…");
  let i = 0;
  for (const slug of unsplashIds) {
    const out = path.join(poolDir, `unsplash-${String(++i).padStart(2, "0")}.jpg`);
    if (fs.existsSync(out) && fs.statSync(out).size > 5000) {
      poolFiles.push(out);
      continue;
    }
    try {
      const size = await downloadTo(out, unsplashDownload(slug));
      console.log(`  ✓ Unsplash ${slug} (${size} bytes)`);
      poolFiles.push(out);
    } catch (err) {
      console.warn(`  ✗ Unsplash ${slug}: ${err.message}`);
    }
  }

  console.log("Downloading Wikimedia Commons images…");
  let w = 0;
  for (const fileTitle of wikimediaFiles) {
    const safe = fileTitle.replace(/[^\w.-]+/g, "_");
    const out = path.join(poolDir, `wiki-${String(++w).padStart(2, "0")}-${safe}`);
    const jpgOut = out.toLowerCase().endsWith(".jpg") ? out : `${out}.jpg`;
    if (fs.existsSync(jpgOut) && fs.statSync(jpgOut).size > 5000) {
      poolFiles.push(jpgOut);
      continue;
    }
    try {
      const url = await resolveCommonsUrl(fileTitle);
      if (!url) {
        // fallback search by title words
        const q = fileTitle.replace(/_/g, " ").replace(/\.[^.]+$/, "");
        const found = await searchCommons(q);
        if (!found[0]) {
          console.warn(`  ✗ Missing on Commons: ${fileTitle}`);
          continue;
        }
        const size = await downloadTo(jpgOut, found[0]);
        console.log(`  ✓ Search ${fileTitle} (${size} bytes)`);
        poolFiles.push(jpgOut);
        continue;
      }
      const size = await downloadTo(jpgOut, url);
      console.log(`  ✓ ${fileTitle} (${size} bytes)`);
      poolFiles.push(jpgOut);
    } catch (err) {
      console.warn(`  ✗ ${fileTitle}: ${err.message}`);
    }
  }

  // Extra generic temple searches to pad the pool
  const extraQueries = [
    "Hindu temple India",
    "Shiva temple India",
    "Devi temple India",
    "gopuram Tamil Nadu",
    "Kumbh Mela India",
    "Ganga aarti Varanasi",
    "pilgrimage India temple",
    "Khajuraho temple",
    "Hampi temple",
    "Gujarat temple architecture",
  ];
  let e = 0;
  for (const q of extraQueries) {
    const urls = await searchCommons(q);
    for (const url of urls.slice(0, 2)) {
      const out = path.join(poolDir, `extra-${String(++e).padStart(2, "0")}.jpg`);
      if (fs.existsSync(out) && fs.statSync(out).size > 5000) {
        poolFiles.push(out);
        continue;
      }
      try {
        const size = await downloadTo(out, url);
        console.log(`  ✓ Extra "${q}" (${size} bytes)`);
        poolFiles.push(out);
      } catch (err) {
        console.warn(`  ✗ Extra "${q}": ${err.message}`);
      }
    }
  }

  const unique = [...new Set(poolFiles)].filter(
    (f) => fs.existsSync(f) && fs.statSync(f).size > 5000
  );
  console.log(`Pool ready: ${unique.length} images`);
  return unique;
}

function listTempleDirs() {
  const dirs = [];
  function walk(dir, depth = 0) {
    if (!fs.existsSync(dir) || depth > 3) return;
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith("_")) continue;
      const full = path.join(dir, name);
      if (!fs.statSync(full).isDirectory()) continue;
      const children = fs.readdirSync(full).filter((c) => {
        const p = path.join(full, c);
        return fs.statSync(p).isDirectory();
      });
      if (children.length === 0) {
        // leaf folder (temple or city)
        dirs.push(full);
      } else {
        walk(full, depth + 1);
      }
    }
  }
  walk(imagesRoot);
  // also include common itself
  const common = path.join(imagesRoot, "common");
  if (fs.existsSync(common)) dirs.push(common);
  return [...new Set(dirs)];
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function hashSlug(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

async function assignImages(pool) {
  if (pool.length < 3) throw new Error("Image pool too small — cannot assign.");

  const byName = new Map();
  for (const file of pool) {
    byName.set(path.basename(file).toLowerCase(), file);
  }

  const dirs = listTempleDirs();
  console.log(`Assigning images to ${dirs.length} folders…`);

  let assigned = 0;
  for (const dir of dirs) {
    const slug = path.basename(dir);
    const category = path.basename(path.dirname(dir));
    const overrideTitles = slugOverrides[slug] || slugOverrides[category] || [];

    const picks = [];
    for (const title of overrideTitles) {
      const safe = title.replace(/[^\w.-]+/g, "_").toLowerCase();
      for (const [name, file] of byName) {
        if (name.includes(safe.replace(/\.[^.]+$/, "").slice(0, 18)) || name.includes(safe)) {
          picks.push(file);
          break;
        }
      }
    }

    // Fill from pool with stable rotation per slug
    const start = hashSlug(`${category}/${slug}`) % pool.length;
    let guard = 0;
    while (picks.length < 3 && guard < pool.length * 2) {
      const candidate = pool[(start + guard) % pool.length];
      if (!picks.includes(candidate)) picks.push(candidate);
      guard++;
    }
    while (picks.length < 3) picks.push(pool[picks.length % pool.length]);

    const targets = [
      path.join(dir, "cover.jpg"),
      path.join(dir, "gallery-01.jpg"),
      path.join(dir, "gallery-02.jpg"),
    ];
    targets.forEach((dest, idx) => copyFile(picks[idx], dest));

    // Hero special-case for common
    if (slug === "common" || dir.endsWith(`${path.sep}common`)) {
      copyFile(picks[0], path.join(dir, "hero.jpg"));
      copyFile(picks[1] || picks[0], path.join(dir, "pattern.jpg"));
    }

    // Remove SVG placeholders if JPG present
    for (const name of ["cover.svg", "gallery-01.svg", "gallery-02.svg", "hero.svg", "pattern.svg"]) {
      const svg = path.join(dir, name);
      if (fs.existsSync(svg)) fs.unlinkSync(svg);
    }

    assigned++;
  }

  // Explicit common hero if missing
  const commonDir = path.join(imagesRoot, "common");
  if (fs.existsSync(commonDir)) {
    if (!fs.existsSync(path.join(commonDir, "hero.jpg"))) {
      copyFile(pool[0], path.join(commonDir, "hero.jpg"));
    }
    if (!fs.existsSync(path.join(commonDir, "cover.jpg"))) {
      copyFile(pool[0], path.join(commonDir, "cover.jpg"));
    }
  }

  console.log(`Assigned JPG sets to ${assigned} folders.`);
}

async function main() {
  const pool = await buildPool();
  await assignImages(pool);
  console.log("Done. Update code paths to .jpg if still pointing at .svg.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
