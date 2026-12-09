// Lengkapi rekaman penutur asli dengan mendata SEMUA berkas pelafalan suatu
// bahasa di Wikimedia Commons, lalu mencocokkannya dengan kosakata Tutur.
//
// fetch-native-audio.mjs hanya mengecek 8 perekam Lingua Libre teratas. Untuk
// bahasa yang perekamnya banyak tetapi masing-masing sedikit (Rusia, Arab,
// Korea, Thai) itu meninggalkan banyak kata tanpa rekaman. Skrip ini:
// 1. Mendata isi kategori pelafalan (Lingua Libre dan berkas gaya Wiktionary
//    seperti "Ru-слово.ogg"), ditambah berkas berawalan tertentu yang tidak
//    masuk kategori ("prefix:Ko-"), disimpan di .tmp/commons-<slug>.json.
// 2. Mencocokkan kata (tanpa tanda tekanan Rusia, ё=е, tanpa harakat Arab).
// 3. Mengambil URL, perekam, dan lisensi berkas terpilih, lalu menambahkannya
//    ke hasil fetch-native-audio.mjs (rekaman yang sudah ada tidak diganti).
//
// Pemakaian: node scripts/audio/fetch-commons-catalog.mjs <hasil-fetch.json> [slug ...]
// lalu jalankan build-audio-index.mjs seperti biasa.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const [OUT, ...only] = process.argv.slice(2);
if (!OUT) throw new Error("Pemakaian: node fetch-commons-catalog.mjs <hasil-fetch.json> [slug ...]");

const API = "https://commons.wikimedia.org/w/api.php";
const UA = "TuturBuild/1.0 (educational language-learning site; build script)";
const DELAY = 3000;
const AUDIO = /\.(wav|ogg|oga|opus|mp3|flac)$/i;

/**
 * Kategori per bahasa, urut dari yang paling diutamakan. "ll" = berkas Lingua
 * Libre ("LL-Qxx (kode)-Perekam-kata.wav"); "wikt" = "Awalan-kata.ogg".
 * "script": berkas berhuruf Latin ("Th-nguu.ogg") dicari katanya di deskripsi
 * berkas ('Pronunciation of word "งู (nguu)"').
 */
const SOURCES = {
  rusia: [
    { cat: "Lingua Libre pronunciation-rus", kind: "ll" },
    { cat: "Russian pronunciation", kind: "wikt", prefix: "Ru-" },
  ],
  arab: [
    { cat: "Lingua Libre pronunciation-ara", kind: "ll" },
    { cat: "Arabic pronunciation", kind: "wikt", prefix: "Ar-" },
  ],
  korea: [
    { cat: "Lingua Libre pronunciation-kor", kind: "ll" },
    { cat: "Pronunciation of Korean words", kind: "wikt", prefix: "Ko-" },
    { cat: "Korean pronunciation", kind: "wikt", prefix: "Ko-" },
    // Ratusan berkas "Ko-kata.ogg" tidak masuk kategori mana pun; didata dari awalan namanya.
    { cat: "prefix:Ko-", kind: "wikt", prefix: "Ko-" },
  ],
  thai: [
    { cat: "Lingua Libre pronunciation-tha", kind: "ll" },
    { cat: "Thai pronunciation", kind: "wikt", prefix: "Th-", script: /[฀-๿]+/g },
  ],
  // Berkas "Hi-" berhuruf Latin umumnya nama tempat/tokoh, jadi hanya yang Devanagari dipakai.
  hindi: [
    { cat: "Lingua Libre pronunciation-hin", kind: "ll" },
    { cat: "Hindi pronunciation", kind: "wikt", prefix: "Hi-" },
    { cat: "Files uploaded by spell4wiki in hi", kind: "wikt", prefix: "Hi-" },
  ],
  // Sebagian besar berkas "Zh-" dinamai pinyin bernada ("Zh-fēijī.ogg"), bukan hanzi.
  // Pinyin bernada menentukan bunyinya, jadi dicocokkan dengan romanisasi kosakata.
  mandarin: [
    { cat: "Lingua Libre pronunciation-cmn", kind: "ll" },
    { cat: "prefix:Zh-", kind: "wikt", prefix: "Zh-", pinyin: true },
  ],
  jepang: [
    { cat: "Lingua Libre pronunciation-jpn", kind: "ll" },
    { cat: "prefix:Ja-", kind: "wikt", prefix: "Ja-" },
  ],
  // search: kategori/awalan terlalu besar untuk didata semua (Lingua Libre fra
  // 440 ribu berkas), jadi dicari per kata yang belum terekam saja.
  jerman: [
    { cat: "Lingua Libre pronunciation-deu", kind: "ll" },
    { cat: "prefix:De-", kind: "wikt", prefix: "De-", search: true },
  ],
  // exact: berkas gaya Wiktionary yang namanya bisa ditebak ("Fr-bonjour.ogg");
  // judulnya dicek langsung, jauh lebih hemat daripada pencarian.
  italia: [
    { cat: "Lingua Libre pronunciation-ita", kind: "ll" },
    { cat: "prefix:It-", kind: "wikt", prefix: "It-", exact: true },
  ],
  spanyol: [
    { cat: "Lingua Libre pronunciation-spa", kind: "ll" },
    { cat: "prefix:Es-", kind: "wikt", prefix: "Es-", exact: true },
  ],
  inggris: [
    { cat: "Lingua Libre pronunciation-eng", kind: "ll", search: true },
    { cat: "prefix:En-us-", kind: "wikt", prefix: "En-us-", exact: true },
    { cat: "prefix:En-uk-", kind: "wikt", prefix: "En-uk-", exact: true },
    { cat: "prefix:En-au-", kind: "wikt", prefix: "En-au-", exact: true },
  ],
  prancis: [
    { cat: "Lingua Libre pronunciation-fra", kind: "ll", search: true },
    { cat: "prefix:Fr-", kind: "wikt", prefix: "Fr-", exact: true },
  ],
};

/**
 * Artikel/penanda yang boleh dilepas, seperti fetch-native-audio.mjs:
 * "der Vater" boleh memakai rekaman "Vater", "to work" memakai "work".
 * Kata depan ("a presto", "a la derecha") tidak dilepas karena artinya berubah.
 */
/** Kode bahasa Lingua Libre di nama berkas ("LL-Q188 (deu)-…"). */
const ISO = {
  inggris: "eng", jepang: "jpn", korea: "kor", mandarin: "cmn", arab: "ara", jerman: "deu",
  prancis: "fra", spanyol: "spa", rusia: "rus", italia: "ita", thai: "tha", hindi: "hin",
};

const ARTICLES = {
  jerman: ["der ", "die ", "das "],
  prancis: ["le ", "la ", "les ", "l'"],
  spanyol: ["el ", "la ", "los ", "las "],
  italia: ["il ", "lo ", "la ", "i ", "gli ", "le ", "l'"],
  inggris: ["to "],
};

/** Bentuk yang dicari untuk satu kosakata, dari yang paling persis. */
function formsOf(slug, full) {
  // Hanya bentuk pertama: tombol dengar memutar "A / B" sebagai A.
  const first = full.split(" / ")[0].trim();
  const forms = [first, first.replace(/\s*\(.*?\)\s*/g, " ").trim()];
  for (const f of [...forms]) {
    const low = f.toLowerCase();
    for (const art of ARTICLES[slug] ?? []) if (low.startsWith(art)) forms.push(f.slice(art.length).trim());
  }
  return [...new Set(forms.filter(Boolean))];
}

const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
/** Pinyin bernada saja (huruf Latin, tanda nada, spasi, apostrof). */
const isPinyin = (s) => /^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü' -]+$/i.test(s) && TONE.test(s);
/** Bentuk pembanding pinyin: "Fēijī", "fēi jī" dan "fēi'jī" sama. */
const pinyinKey = (s) => "py:" + s.normalize("NFC").toLowerCase().replace(/[\s'’-]/g, "");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const form = new URLSearchParams({ ...params, format: "json", formatversion: "2", maxlag: "5" });
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const res = await fetch(API, { method: "POST", body: form, headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" } });
      const text = await res.text();
      if (res.status === 429 || res.status >= 500 || !text.startsWith("{")) throw new Error(`HTTP ${res.status}`);
      const body = JSON.parse(text);
      if (body.error?.code === "maxlag") throw new Error("maxlag");
      await sleep(DELAY);
      return body;
    } catch (e) {
      const wait = 30_000 * (attempt + 1);
      console.log(`  ulang dalam ${wait / 1000}s (${String(e.message).slice(0, 80)})`);
      await sleep(wait);
    }
  }
  throw new Error("API gagal berulang kali");
}

/**
 * Semua judul berkas audio dalam satu kategori (tanpa subkategori), atau
 * semua berkas yang namanya berawalan tertentu bila cat = "prefix:Ko-".
 */
async function listCategory(cat) {
  const titles = [];
  let cont = {};
  const byPrefix = cat.startsWith("prefix:");
  for (;;) {
    const d = byPrefix
      ? await api({ action: "query", list: "allpages", apnamespace: "6", apprefix: cat.slice(7), aplimit: "500", ...cont })
      : await api({ action: "query", list: "categorymembers", cmtitle: `Category:${cat}`, cmtype: "file", cmlimit: "500", ...cont });
    for (const m of d.query?.categorymembers ?? d.query?.allpages ?? []) if (AUDIO.test(m.title)) titles.push(m.title.replace(/^File:/, ""));
    if (!d.continue) break;
    cont = d.continue;
    if (titles.length % 5000 < 500) console.log(`  ${cat}: ${titles.length}…`);
  }
  return titles;
}

async function catalog(slug) {
  const file = path.join(ROOT, ".tmp", `commons-${slug}.json`);
  const have = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  for (const { cat, search, exact } of SOURCES[slug]) {
    if (have[cat] || search || exact) continue;
    console.log(`  mendata ${cat}`);
    have[cat] = await listCategory(cat);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(have));
    console.log(`  ${cat}: ${have[cat].length} berkas`);
  }
  for (const src of SOURCES[slug]) {
    const key = `${src.cat}#deskripsi`;
    if (!src.script || have[key]) continue;
    const latin = have[src.cat].filter((t) => t.startsWith(src.prefix) && !new RegExp(src.script.source).test(t));
    have[key] = await descriptions(latin);
    fs.writeFileSync(file, JSON.stringify(have));
  }
  return have;
}

/**
 * Untuk sumber "search": judul berkas yang memuat kata-kata tertentu, lewat
 * pencarian Commons. Hasil per kata disimpan di cache "<cat>#cari".
 */
/**
 * Lingua Libre tidak membatasi bahasa yang direkam: penutur Prancis juga
 * merekam kata Inggris dan Spanyol. Seorang perekam dianggap penutur asli
 * bahasa ini bila rekamannya dalam bahasa ini setidaknya separuh dari
 * rekamannya dalam bahasa lain mana pun (contoh 500 berkas dari pencarian).
 */
// Bahasa daerah di negara yang sama tidak dihitung sebagai bahasa lain:
// perekam yang terutama merekam bahasa Sisilia tetap penutur asli Italia.
const REGIONAL = {
  ita: ["scn", "nap", "vec", "lij", "lmo", "pms", "fur", "srd"],
  spa: ["cat", "eus", "glg", "ast"],
  fra: ["oci", "bre", "gsw", "frp", "pcd", "wln", "cos"],
  deu: ["gsw", "bar", "nds", "ltz"],
  eng: ["sco", "cym", "gle"],
  // Ragam bahasa Arab (Maroko, Mesir, Levant, ...): penuturnya penutur asli Arab.
  ara: ["ary", "arz", "apc", "ajp", "acm", "aeb", "arq", "afb", "ayl", "apd", "acw", "ayn", "ars"],
};
const speakerFile = path.join(ROOT, ".tmp", "ll-speakers.json");
const speakers = fs.existsSync(speakerFile) ? JSON.parse(fs.readFileSync(speakerFile, "utf8")) : {};
async function native(slug, speaker) {
  if (!speakers[speaker]) {
    const d = await api({ action: "query", list: "search", srsearch: `intitle:"${speaker.replace(/"/g, "")}" prefix:File:LL-`, srnamespace: "6", srlimit: "500", srprop: "" });
    const count = {};
    for (const h of d.query?.search ?? []) {
      const m = /^File:LL-Q\d+ \(([a-z]+)\)-([^-]+)-/.exec(h.title);
      if (m && m[2] === speaker) count[m[1]] = (count[m[1]] ?? 0) + 1;
    }
    speakers[speaker] = count;
    fs.writeFileSync(speakerFile, JSON.stringify(speakers));
  }
  const count = speakers[speaker];
  const here = count[ISO[slug]] ?? 0;
  const local = REGIONAL[ISO[slug]] ?? [];
  const other = Math.max(0, ...Object.entries(count).filter(([c]) => c !== ISO[slug] && !local.includes(c)).map(([, n]) => n));
  const ok = here > 0 && here * 2 >= other;
  if (!ok) console.log(`  bukan penutur asli ${ISO[slug]}: ${speaker} (${JSON.stringify(count)})`);
  return ok;
}

async function searchTitles(slug, cats, src, words) {
  const file = path.join(ROOT, ".tmp", `commons-${slug}.json`);
  const key = `${src.cat}#cari`;
  const cache = (cats[key] ??= {});
  const todo = words.filter((w) => !cache[w]);
  if (todo.length) console.log(`  mencari ${todo.length} kata di ${src.cat}`);
  for (const [i, w] of todo.entries()) {
    const phrase = w.replace(/"/g, "");
    const where = src.cat.startsWith("prefix:") ? `prefix:File:${src.cat.slice(7)}` : `incategory:"${src.cat.replace(/ /g, "_")}"`;
    const d = await api({ action: "query", list: "search", srsearch: `intitle:"${phrase}" ${where}`, srnamespace: "6", srlimit: "100", srprop: "" });
    cache[w] = (d.query?.search ?? []).map((h) => h.title.replace(/^File:/, "")).filter((t) => AUDIO.test(t));
    if (i % 25 === 24) fs.writeFileSync(file, JSON.stringify(cats));
  }
  fs.writeFileSync(file, JSON.stringify(cats));
  return [...new Set(words.flatMap((w) => cache[w] ?? []))];
}

/**
 * Untuk sumber "exact": cek langsung apakah "Awalan-kata.ext" ada, 50 judul per
 * permintaan. Huruf pertama dicoba apa adanya, kecil, dan kapital.
 */
async function exactTitles(slug, cats, src, words) {
  const file = path.join(ROOT, ".tmp", `commons-${slug}.json`);
  const key = `${src.cat}#judul`;
  const cache = (cats[key] ??= {});
  const titles = new Set();
  for (const w of words) {
    if (/[#<>[\]{}|]/.test(w)) continue;
    for (const v of new Set([w, w[0].toLowerCase() + w.slice(1), w[0].toUpperCase() + w.slice(1)])) {
      for (const ext of [".ogg", ".oga", ".wav", ".mp3"]) titles.add(src.prefix + v + ext);
    }
  }
  const todo = [...titles].filter((t) => !(t in cache));
  if (todo.length) console.log(`  mengecek ${todo.length} judul ${src.prefix}`);
  for (let i = 0; i < todo.length; i += 50) {
    const batch = todo.slice(i, i + 50);
    const d = await api({ action: "query", titles: batch.map((t) => "File:" + t).join("|"), prop: "info" });
    // Judul yang dinormalisasi (spasi/garis bawah) dipetakan balik ke judul yang diminta.
    const back = new Map((d.query?.normalized ?? []).map((n) => [n.to, n.from]));
    for (const t of batch) cache[t] = null;
    for (const p of d.query?.pages ?? []) {
      if (p.missing || p.invalid) continue;
      const asked = (back.get(p.title) ?? p.title).replace(/^File:/, "");
      cache[asked] = p.title.replace(/^File:/, "");
    }
  }
  fs.writeFileSync(file, JSON.stringify(cats));
  return [...new Set([...titles].map((t) => cache[t]).filter(Boolean))];
}

/** Bentuk pembanding: tanpa tanda tekanan, ё=е, tanpa harakat, tanpa tanda baca. */
function norm(s) {
  return s
    .normalize("NFC")
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/[̀́]/g, "")
    .replace(/ё/g, "е")
    .replace(/[ً-ْٰـ]/g, "")
    .replace(/[.,!?¿¡;:"'«»“”„()…]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Kata yang diucapkan dalam satu berkas (bisa lebih dari satu untuk homofon). */
function spoken(title, src, desc) {
  const base = title.replace(AUDIO, "");
  if (src.kind === "ll") {
    // LL-Q7737 (rus)-Perekam-kata
    const m = /^LL-Q\d+ \([a-z]+\)-([^-]+)-(.+)$/.exec(base);
    return m ? [{ speaker: m[1], word: m[2] }] : [];
  }
  if (!base.startsWith(src.prefix)) return [];
  // Ru-слово, Ru-слово-2, Ru-слово (2)
  const word = base.slice(src.prefix.length).replace(/(-\d+| \(\d+\))$/, "");
  if (src.pinyin && isPinyin(word)) return [{ speaker: "", word, pinyin: true }];
  if (!src.script || new RegExp(src.script.source).test(word)) return [{ speaker: "", word }];
  // Nama berhuruf Latin: ambil kata dari deskripsi 'Pronunciation of word ...'.
  // Lebih dari satu kata hanya diterima untuk homofon ("ถ้า" or "ท่า"), bukan frasa gabungan.
  const text = desc?.[title] ?? "";
  if (!/^Pronunciation of (the )?word/i.test(text)) return [];
  const found = text.match(src.script) ?? [];
  if (found.length !== 1 && !/ or /.test(text)) return [];
  return found.map((w) => ({ speaker: "", word: w }));
}

/** Deskripsi berkas (teks polos) untuk judul-judul yang diberikan. */
async function descriptions(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 50) {
    const d = await api({
      action: "query",
      titles: titles.slice(i, i + 50).map((t) => "File:" + t).join("|"),
      prop: "imageinfo",
      iiprop: "extmetadata",
      iiextmetadatafilter: "ImageDescription",
    });
    for (const p of d.query?.pages ?? []) {
      const v = p.imageinfo?.[0]?.extmetadata?.ImageDescription?.value ?? "";
      out[p.title.replace(/^File:/, "")] = v.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }
  }
  return out;
}

/** Kosakata: baris "kunci | kata | romanisasi | catatan". */
function vocab(slug) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "languages", `${slug}.ts`), "utf8");
  const block = src.split("vocab: `")[1].split("`")[0];
  const out = {};
  for (const raw of block.trim().split(/\r?\n/)) {
    const parts = raw.split("|").map((s) => s.trim());
    if (parts.length < 2 || !parts[0] || parts[0].startsWith("#")) continue;
    out[parts[0]] = { word: parts[1], roman: (parts[2] ?? "").split(" / ")[0] };
  }
  return out;
}

const hasHarakat = (s) => /[ً-ْ]/.test(s);
/** Berkas Arab dianggap berharakat bila ada fathah, dammah, atau kasrah. */
const vocalized = (s) => /[َ-ِ]/.test(s);
const VOWEL = { "َ": "a", "ُ": "u", "ِ": "i", "ً": "a", "ٌ": "u", "ٍ": "i" };
/** Urutan vokal pendek dari tulisan Arab berharakat: "شُكْرًا" -> "ua". */
const arabicVowels = (s) => [...s].map((ch) => VOWEL[ch] ?? "").join("");
/** Urutan vokal dari romanisasi: "shukran" -> "ua", "ṣadīq" -> "ai". */
const romanVowels = (r) => r.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^aiueo]/g, "");
/** Huruf Rusia tanpa tanda tekanan, ё tetap. */
const ruPlain = (s) => s.normalize("NFD").replace(/[̀́]/g, "").normalize("NFC").toLowerCase();

/** Apakah rekaman c benar-benar mengucapkan kata f (dengan romanisasi roman)? */
function sameWord(slug, f, roman, c) {
  // Potongan akhiran/awalan ("ـهم") bukan kata yang berdiri sendiri.
  if (/ـ/.test(c.word) || /^-|-$/.test(c.word)) return false;
  // "分(钟)": bagian dalam kurung belum tentu diucapkan.
  if (/[()（）]/.test(c.word)) return false;
  // все (semua) bukan всё (segalanya); зелёный boleh direkam sebagai зеленый.
  if (slug === "rusia" && ruPlain(c.word).includes("ё") && !ruPlain(f).includes("ё")) return false;
  if (slug === "arab") {
    if (vocalized(c.word)) {
      // Vokal dan syaddah harus sesuai romanisasi: صَدَقَ (ṣadaqa) bukan صدّق (ṣaddaqa).
      const plain = roman.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      const doubled = (plain.match(/([^aiueo\W])\1/g) ?? []).length;
      const shadda = (c.word.match(/ّ/g) ?? []).length;
      return !!roman && arabicVowels(c.word) === romanVowels(roman) && doubled === shadda;
    }
    // Berkas tanpa harakat hanya untuk kosakata yang juga tanpa harakat.
    return !hasHarakat(f);
  }
  return true;
}

async function fileInfo(titles) {
  const info = {};
  const uploader = {};
  for (let i = 0; i < titles.length; i += 50) {
    const d = await api({
      action: "query",
      titles: titles.slice(i, i + 50).map((t) => "File:" + t).join("|"),
      prop: "imageinfo",
      iiprop: "url|user|extmetadata",
      iiextmetadatafilter: "Artist|Credit|ImageDescription|LicenseShortName|LicenseUrl",
    });
    for (const p of d.query?.pages ?? []) {
      const ii = p.imageinfo?.[0] ?? {};
      const meta = ii.extmetadata ?? {};
      const artist = author(meta.Artist?.value) || author(meta.Credit?.value) || author(meta.ImageDescription?.value, true);
      uploader[p.title.replace(/^File:/, "")] = ii.user ?? "";
      info[p.title.replace(/^File:/, "")] = {
        url: ii.url,
        page: ii.descriptionurl,
        // Berkas {{self}} tanpa nama penulis: pengunggahnya adalah perekamnya.
        artist: !artist || /^(own work|myself|me|self)$/i.test(artist) ? ii.user ?? "" : artist,
        license: meta.LicenseShortName?.value ?? "",
        licenseUrl: meta.LicenseUrl?.value ?? "",
      };
    }
  }
  // Sebagian berkas lama tidak punya metadata penulis yang terbaca mesin;
  // atribusinya hanya tertulis di halaman berkas.
  const blank = Object.keys(info).filter((t) => !info[t].artist);
  for (let i = 0; i < blank.length; i += 50) {
    const d = await api({
      action: "query",
      titles: blank.slice(i, i + 50).map((t) => "File:" + t).join("|"),
      prop: "revisions",
      rvprop: "content",
      rvslots: "main",
    });
    for (const p of d.query?.pages ?? []) {
      const text = String(p.revisions?.[0]?.slots?.main?.content ?? "").replace(/\[\[[^\]|]*\|([^\]]+)\]\]/g, "$1");
      const t = p.title.replace(/^File:/, "");
      if (info[t]) info[t].artist = author(text, true) || (/\{\{\s*self\s*\|/i.test(text) ? uploader[t] : "");
    }
  }
  return info;
}

const plain = (v) => String(v ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/**
 * Nama penulis dari teks metadata. Berkas Shtooka menulis atribusinya sebagai
 * "Audio sample provided by The Shtooka Project."; ambil nama proyeknya saja.
 * onlyBy: teks bebas (deskripsi, isi halaman) hanya dipakai bila memuat "provided by".
 */
function author(v, onlyBy = false) {
  const text = plain(v);
  const m = /provided by\s*(.+?)\s*(?:\.(?=\s|$|\{\{)|\{\{|==|$)/i.exec(text);
  if (m) return m[1].trim();
  // "The Shtooka Project." -> tanpa titik; inisial seperti "Patsagorn Y." tetap.
  return onlyBy ? "" : text.replace(/(\S{3,})\.$/, "$1");
}

const FREE = /^(CC0|CC BY|CC-BY|Public domain|PD)/i;

const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
for (const slug of Object.keys(SOURCES)) {
  if (only.length && !only.includes(slug)) continue;
  console.log(`== ${slug}`);
  const cats = await catalog(slug);
  const words = vocab(slug);
  const prev = result[slug] ?? {};

  // Bentuk yang perlu dicari untuk sumber "search": hanya kata yang belum terekam.
  const wanted = [...new Set(Object.entries(words).filter(([k]) => !prev[k]?.url).flatMap(([, w]) => formsOf(slug, w.word)))];

  // Indeks kata -> kandidat, urut: sumber lebih awal, lalu perekam lebih produktif.
  const index = new Map();
  for (const src of SOURCES[slug]) {
    const files = src.search
      ? await searchTitles(slug, cats, src, wanted)
      : src.exact
        ? await exactTitles(slug, cats, src, wanted)
        : cats[src.cat] ?? [];
    const per = new Map();
    const desc = cats[`${src.cat}#deskripsi`];
    const parsed = files.flatMap((t) => spoken(t, src, desc).map((s) => [t, s]));
    for (const [, s] of parsed) per.set(s.speaker, (per.get(s.speaker) ?? 0) + 1);
    parsed.sort((a, b) => (per.get(b[1].speaker) ?? 0) - (per.get(a[1].speaker) ?? 0));
    for (const [title, s] of parsed) {
      const k = s.pinyin ? pinyinKey(s.word) : norm(s.word);
      if (!k) continue;
      if (!index.has(k)) index.set(k, []);
      if (!index.get(k).some((c) => c.title === title)) index.get(k).push({ title, word: s.word, speaker: s.speaker });
    }
  }

  // Semua kandidat per kata, urut dari yang paling cocok. Kandidat pertama bisa
  // gagal (berkas tanpa metadata lisensi, perekam bukan penutur asli); yang
  // berikutnya lalu dicoba.
  const options = {};
  let kept = 0;
  for (const [key, { word: full, roman }] of Object.entries(words)) {
    if (prev[key]?.url) {
      kept++;
      continue;
    }
    const forms = formsOf(slug, full);
    const list = [];
    for (const f of forms) {
      list.push(
        ...(index.get(norm(f)) ?? [])
          .filter((c) => sameWord(slug, f, roman, c))
          // Ucapan datar ("да") lebih cocok daripada seruan ("да!").
          .sort((a, b) => Number(/[!?]/.test(a.word)) - Number(/[!?]/.test(b.word))),
      );
    }
    // Berkas bernama pinyin: cocokkan romanisasi, catat dengan tulisan kosakata.
    if (roman && SOURCES[slug].some((s) => s.pinyin)) {
      for (const c of index.get(pinyinKey(roman)) ?? []) list.push({ title: c.title, word: forms[forms.length - 1] });
    }
    const seen = new Set();
    const uniq = list.filter((c) => !seen.has(c.title) && seen.add(c.title));
    if (uniq.length) options[key] = uniq;
  }
  const info = await fileInfo([...new Set(Object.values(options).flat().map((c) => c.title))]);
  const out = { ...prev };
  let added = 0;
  for (const [key, list] of Object.entries(options)) {
    for (const c of list) {
      const meta = info[c.title];
      if (!meta?.url || !FREE.test(meta.license)) continue;
      if (c.speaker && !(await native(slug, c.speaker))) continue;
      out[key] = { file: c.title, word: c.word, ...meta };
      added++;
      break;
    }
  }
  out._done = true;
  result[slug] = out;
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  const total = Object.keys(out).filter((k) => !k.startsWith("_")).length;
  console.log(`  ${slug}: ${kept} lama + ${added} baru = ${total} dari ${Object.keys(words).length} kata`);
}
console.log("SELESAI");
