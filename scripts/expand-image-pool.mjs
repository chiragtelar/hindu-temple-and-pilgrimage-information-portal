/**
 * Expand the real-image pool with more Unsplash photos + delayed Commons retries,
 * then re-assign cover/gallery JPGs across temple folders.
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

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function fetchBuffer(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 8) return reject(new Error(`Too many redirects: ${url}`));
    const lib = url.startsWith("https") ? https : http;
    const req = lib.get(
      url,
      { headers: { "User-Agent": UA, Accept: "image/*,*/*" } },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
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
    req.setTimeout(60000, () => req.destroy(new Error(`Timeout: ${url}`)));
  });
}

async function fetchJson(url) {
  return JSON.parse((await fetchBuffer(url)).toString("utf8"));
}

async function downloadTo(filePath, url) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const buf = await fetchBuffer(url);
  if (buf.length < 5000) throw new Error(`File too small (${buf.length})`);
  const head = buf.subarray(0, 32).toString("utf8").toLowerCase();
  if (head.includes("<!doctype") || head.includes("<html")) {
    throw new Error(`Got HTML instead of image`);
  }
  fs.writeFileSync(filePath, buf);
  return buf.length;
}

const moreUnsplash = [
  "MKODeevPMFs",
  "jZeS7Aq1gVA",
  "90Dk-MK0PuE",
  "xRmWWDLbq-s",
  "LIW4MVKIy6k",
  "HtYvjq_sMpY",
  // additional temple / India spiritual photography on Unsplash
  "hyiACB9U_0k",
  "pYlB2sSqTKs",
  "N_aihp118sQ",
  "E8Ufcyxz514",
  "3ZvXsM1tPEM",
  "w7ZyuGYTlZI",
  "OzBLe_Eg1pA",
  "g3PyXO4A0yc",
  "c9FQyqIECds",
  "tVzyFWVfFbA",
  "VDPswZzvA-Y",
  "rf6yjN8IdqY",
];

const wikiTargets = [
  "Kedarnath_Temple.jpg",
  "Mahakaleshwar_Temple,_Ujjain.jpg",
  "Omkareshwar_Temple.jpg",
  "Trimbakeshwar_Shiva_Temple.jpg",
  "Ramanathaswamy_Temple,_Rameswaram.jpg",
  "Grishneshwar_Temple.jpg",
  "Konark_Sun_Temple.jpg",
  "Shore_Temple_Mahabalipuram.jpg",
  "Brihadisvara_Temple,_Thanjavur,_India.jpg",
  "Meenakshi_Amman_Temple.jpg",
  "Virupaksha_temple_at_Hampi.jpg",
  "Lingaraja_temple,_Bhubaneswar.jpg",
  "Jagannath_Temple_Puri.jpg",
  "Badrinath_temple.jpg",
  "Dwarkadhish_Temple_at_Dwarka.jpg",
  "Kamakhya_temple_Guwahati.jpg",
  "Golden_Temple_Amritsar_01.jpg",
  "Har_Ki_Pauri,_Haridwar.jpg",
  "Akshardham_Temple_New_Delhi.jpg",
  "Siddhivinayak_Temple.jpg",
  "Padmanabhaswamy_Temple_Thiruvananthapuram.jpg",
  "Tirumala_Temple.jpg",
  "Modhera_Sun_Temple_Gujarat.jpg",
  "Khajuraho_temples.jpg",
  "Gangotri_temple.jpg",
  "Yamunotri_temple.jpg",
  "Somnath_Temple.jpg",
  "Amarnath_yatra.jpg",
  "Kashi_Vishwanath_Temple.jpg",
  "Vaishno_Devi_Bhawan.jpg",
];

async function resolveCommonsUrl(fileTitle) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("titles", `File:${fileTitle}`);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url");
  api.searchParams.set("iiurlwidth", "1600");
  api.searchParams.set("format", "json");
  const data = await fetchJson(api.toString());
  const page = Object.values(data?.query?.pages || {})[0];
  if (!page || page.missing != null || !page.imageinfo?.[0]) return null;
  return page.imageinfo[0].thumburl || page.imageinfo[0].url;
}

async function searchCommons(query) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("generator", "search");
  api.searchParams.set("gsrsearch", `filetype:bitmap ${query}`);
  api.searchParams.set("gsrnamespace", "6");
  api.searchParams.set("gsrlimit", "5");
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url|mime|size");
  api.searchParams.set("iiurlwidth", "1600");
  api.searchParams.set("format", "json");
  try {
    const data = await fetchJson(api.toString());
    return Object.values(data?.query?.pages || {})
      .map((p) => p.imageinfo?.[0])
      .filter((info) => info && String(info.mime || "").startsWith("image/") && (info.size || 0) > 40000)
      .map((info) => info.thumburl || info.url);
  } catch {
    return [];
  }
}

function listLeafDirs() {
  const dirs = [];
  function walk(dir, depth = 0) {
    if (!fs.existsSync(dir) || depth > 3) return;
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith("_")) continue;
      const full = path.join(dir, name);
      if (!fs.statSync(full).isDirectory()) continue;
      const children = fs.readdirSync(full).filter((c) =>
        fs.statSync(path.join(full, c)).isDirectory()
      );
      if (children.length === 0) dirs.push(full);
      else walk(full, depth + 1);
    }
  }
  walk(imagesRoot);
  const common = path.join(imagesRoot, "common");
  if (fs.existsSync(common)) dirs.push(common);
  return [...new Set(dirs)];
}

function hashSlug(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

async function main() {
  fs.mkdirSync(poolDir, { recursive: true });

  console.log("Fetching more Unsplash images…");
  let i = 0;
  for (const slug of moreUnsplash) {
    const out = path.join(poolDir, `unsplash-x-${String(++i).padStart(2, "0")}.jpg`);
    if (fs.existsSync(out) && fs.statSync(out).size > 5000) {
      console.log(`  skip ${slug}`);
      continue;
    }
    try {
      const size = await downloadTo(
        out,
        `https://unsplash.com/photos/${slug}/download?force=true&w=1600`
      );
      console.log(`  ✓ ${slug} (${size})`);
    } catch (err) {
      console.warn(`  ✗ ${slug}: ${err.message}`);
    }
    await sleep(400);
  }

  console.log("Retrying Wikimedia with delay…");
  let w = 0;
  for (const title of wikiTargets) {
    const safe = title.replace(/[^\w.-]+/g, "_");
    const out = path.join(poolDir, `wiki-x-${String(++w).padStart(2, "0")}-${safe}`);
    const jpgOut = out.toLowerCase().endsWith(".jpg") ? out : `${out}.jpg`;
    if (fs.existsSync(jpgOut) && fs.statSync(jpgOut).size > 5000) {
      console.log(`  skip ${title}`);
      continue;
    }
    try {
      await sleep(1200);
      let url = await resolveCommonsUrl(title);
      if (!url) {
        const q = title.replace(/_/g, " ").replace(/\.[^.]+$/, "");
        url = (await searchCommons(q))[0];
      }
      if (!url) {
        console.warn(`  ✗ missing ${title}`);
        continue;
      }
      await sleep(800);
      const size = await downloadTo(jpgOut, url);
      console.log(`  ✓ ${title} (${size})`);
    } catch (err) {
      console.warn(`  ✗ ${title}: ${err.message}`);
      await sleep(2500);
    }
  }

  const pool = fs
    .readdirSync(poolDir)
    .map((f) => path.join(poolDir, f))
    .filter((f) => fs.statSync(f).isFile() && fs.statSync(f).size > 5000);

  console.log(`Pool size: ${pool.length}`);
  if (pool.length < 3) throw new Error("Pool too small");

  const dirs = listLeafDirs();
  console.log(`Re-assigning to ${dirs.length} folders…`);
  for (const dir of dirs) {
    const slug = path.basename(dir);
    const category = path.basename(path.dirname(dir));
    const start = hashSlug(`${category}/${slug}`) % pool.length;
    const picks = [
      pool[start % pool.length],
      pool[(start + 1) % pool.length],
      pool[(start + 3) % pool.length],
    ];
    fs.copyFileSync(picks[0], path.join(dir, "cover.jpg"));
    fs.copyFileSync(picks[1], path.join(dir, "gallery-01.jpg"));
    fs.copyFileSync(picks[2], path.join(dir, "gallery-02.jpg"));
    if (dir.endsWith(`${path.sep}common`)) {
      fs.copyFileSync(picks[0], path.join(dir, "hero.jpg"));
      fs.copyFileSync(picks[1], path.join(dir, "pattern.jpg"));
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
