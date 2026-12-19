import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat A1: Start Deutsch 1, per Teil di keempat modul
 * (Hören, Lesen, Schreiben, Sprechen), bertahap dari Dasar ke Mahir dalam
 * batas kosakata dan tata bahasa A1. Semua soal ditulis tim Tutur meniru jenis
 * tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const H1 = "Hören Teil 1";
const H2 = "Hören Teil 2";
const H3 = "Hören Teil 3";
const L1 = "Lesen Teil 1";
const L2 = "Lesen Teil 2";
const L3 = "Lesen Teil 3";
const S1 = "Schreiben Teil 1: Formular";
const S2 = "Schreiben Teil 2: Mitteilung";
const P1 = "Sprechen Teil 1: Sich vorstellen";
const P2 = "Sprechen Teil 2: Fragen stellen und beantworten";
const P3 = "Sprechen Teil 3: Bitten formulieren";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, prompt: string, opts: string[], explain: string): Question =>
  mc({ task, level, ...ctx, prompt, opts, explain });

/** Richtig/Falsch dengan urutan opsi tetap. */
const rf = (task: string, level: Lv, ctx: Ctx, prompt: string, ok: boolean, explain: string): Question => ({
  type: "mc",
  task,
  level,
  ...ctx,
  prompt,
  options: ["Richtig", "Falsch"],
  answer: ok ? 0 : 1,
  explain,
});

/** Lesen Teil 2: dua iklan/situs a dan b; urutan opsi tetap. */
const ab = (level: Lv, situation: string, a: string, b: string, key: "a" | "b", explain: string): Question => ({
  type: "mc",
  task: L2,
  level,
  passage: `a\n${a}\n\nb\n${b}`,
  prompt: `${situation} Welche Anzeige passt, a oder b?`,
  options: ["a", "b"],
  answer: key === "a" ? 0 : 1,
  explain,
});

type Field = [display: string, answer: string, accept: string[], explain: string];

/** Schreiben Teil 1: satu teks tentang seseorang untuk beberapa kolom formulir. */
const form = (level: Lv, passage: string, formName: string, fields: Field[]): Question[] =>
  fields.map(([display, answer, accept, explain]) => ({
    type: "type",
    task: S1,
    level,
    passage,
    prompt: `Lesen Sie den Text und ergänzen Sie das Formular „${formName}“.`,
    display,
    answer,
    accept,
    explain,
  }));

const msg = (level: Lv, prompt: string, points: string[], formal: boolean, model: string): Question => ({
  type: "write",
  task: S2,
  level,
  prompt: `${prompt} Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter). Vergessen Sie nicht die Anrede und den Gruß.`,
  minWords: 30,
  minutes: 10,
  checklist: [
    formal ? "Anrede formal: Sehr geehrte Frau …, / Sehr geehrter Herr …, / Sehr geehrte Damen und Herren," : "Anrede informal: Liebe …, / Lieber …, / Hallo …,",
    ...points.map((p) => `Poin: ${p}`),
    formal ? "Salam penutup formal: Mit freundlichen Grüßen + nama." : "Salam penutup: Viele Grüße / Liebe Grüße + nama.",
    "Kata kerja di posisi kedua; pertanyaan diawali kata tanya atau kata kerja.",
    "Sekitar 30 kata; ketiga poin harus ada.",
  ],
  model,
});

const intro = (level: Lv, prompt: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  prompt,
  speakSeconds: 60,
  checklist: [
    "Menyebut semua kata kunci di kartu: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.",
    "Kalimat lengkap: Ich heiße …, Ich bin … Jahre alt, Ich komme aus …, Ich wohne in …",
    ...extra,
    "Bicara jelas dan tidak terlalu cepat.",
  ],
  model,
});

const askCard = (level: Lv, thema: string, karte: string, partner: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  prompt: `Thema: ${thema}. Ihre Karte: „${karte}“. Stellen Sie Ihrem Partner / Ihrer Partnerin eine Frage mit dem Wort auf der Karte. Antworten Sie dann auf seine / ihre Frage: „${partner}“`,
  speakSeconds: 30,
  checklist: [
    `Pertanyaan memakai kata „${karte}“ dan cocok dengan tema.`,
    "Bentuk pertanyaan benar: W-Frage (Was/Wann/Wo … + kata kerja) atau Ja/Nein-Frage (kata kerja di depan).",
    "Menjawab pertanyaan pasangan dengan kalimat lengkap.",
    ...extra,
  ],
  model,
});

const request = (level: Lv, bild: string, partner: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P3,
  level,
  prompt: `Ihre Karte zeigt: ${bild}. Formulieren Sie eine Bitte. Reagieren Sie dann auf die Bitte Ihres Partners / Ihrer Partnerin: „${partner}“`,
  speakSeconds: 30,
  checklist: [
    "Permintaan sopan: Kannst du / Können Sie … bitte …? atau Ich möchte … / Gib mir bitte …",
    "Kata kerja yang tepat untuk benda di kartu (geben, aufmachen, leihen …).",
    "Menanggapi permintaan pasangan: Ja, gern. / Hier, bitte. / Tut mir leid, …",
    ...extra,
  ],
  model,
});

// ================= HÖREN =================

// ----- Teil 1: percakapan pendek sehari-hari, pilihan ganda -----

const H1_PROMPT = "Hören Sie und wählen Sie die richtige Antwort.";

const hoeren1: Question[] = [
  // Dasar
  choose(H1, 1, { audio: "Frau: Entschuldigung, ist es schon vier Uhr? Mann: Nein, es ist erst drei Uhr. Frau: Danke schön!" }, "Wie spät ist es?", ["3 Uhr", "4 Uhr", "2 Uhr"], "„Nein, es ist erst drei Uhr“: jam empat hanya tebakan si wanita."),
  choose(H1, 1, { audio: "Mann: Was möchten Sie trinken? Frau: Einen Tee, bitte. Mann: Mit Milch? Frau: Nein, mit Zitrone, bitte." }, "Was trinkt die Frau?", ["Tee mit Zitrone", "Tee mit Milch", "Kaffee mit Milch"], "Ia memesan teh dan menolak susu: „Nein, mit Zitrone“."),
  choose(H1, 1, { audio: "Frau: Wie viel kosten die Äpfel? Mann: Ein Kilo kostet zwei Euro. Frau: Gut, dann nehme ich ein Kilo." }, "Wie viel kostet ein Kilo Äpfel?", ["2 €", "3 €", "12 €"], "„Ein Kilo kostet zwei Euro“ = 2 €. Hati-hati: zwölf (12) berbeda dari zwei."),
  choose(H1, 1, { audio: "Mann: Entschuldigung, wo ist das Bad? Frau: Das Bad ist oben. Gehen Sie die Treppe hoch, dann links." }, "Wo ist das Bad?", ["oben links", "unten links", "oben rechts"], "oben = di atas, links = kiri."),
  // Menengah
  choose(H1, 2, { audio: "Frau: Hallo Peter, wann kommt dein Zug an? Mann: Um Viertel nach sechs. Frau: Gut, dann hole ich dich am Bahnhof ab." }, "Wann kommt Peter an?", ["6.15 Uhr", "5.45 Uhr", "6.45 Uhr"], "Viertel nach sechs = seperempat lewat enam = 6.15. Viertel vor sieben baru 6.45."),
  choose(H1, 2, { audio: "Mann: Guten Tag, ich möchte ein Brot und vier Brötchen. Frau: Tut mir leid, wir haben nur noch drei Brötchen. Mann: Okay, dann nehme ich die drei." }, "Wie viele Brötchen kauft der Mann?", ["drei", "vier", "eins"], "Ia ingin empat, tetapi hanya tersisa tiga, jadi ia membeli tiga."),
  choose(H1, 2, { audio: "Frau: Fährst du heute mit dem Fahrrad zur Arbeit? Mann: Nein, es regnet. Frau: Nimmst du das Auto? Mann: Nein, das Auto hat heute meine Frau. Ich nehme den Bus." }, "Wie fährt der Mann zur Arbeit?", ["mit dem Bus", "mit dem Fahrrad", "mit dem Auto"], "Sepeda tidak karena hujan, mobil dipakai istrinya, jadi ia naik bus."),
  choose(H1, 2, { audio: "Mann: Welche Telefonnummer hat die Praxis? Frau: Null drei null, vier fünf, sechs sieben acht. Mann: Vier fünf, sechs acht sieben? Frau: Nein, sechs sieben acht." }, "Welche Nummer hat die Praxis?", ["030 45 678", "030 45 687", "030 54 678"], "Si wanita mengoreksi: bukan sechs acht sieben, tetapi sechs sieben acht."),
  // Mahir
  choose(H1, 3, { audio: "Frau: Wir treffen uns am Mittwoch, oder? Mann: Am Mittwoch kann ich leider nicht, da habe ich meinen Kurs. Geht es am Donnerstag? Frau: Ja, Donnerstag ist gut. Am Dienstag arbeite ich lange." }, "Wann treffen sich die beiden?", ["am Donnerstag", "am Mittwoch", "am Dienstag"], "Rabu si pria ada kursus, Selasa si wanita bekerja lama; mereka sepakat Kamis."),
  choose(H1, 3, { audio: "Mann: Entschuldigung, wo finde ich Hosen für Herren? Frau: Im zweiten Stock. Im ersten Stock ist nur Mode für Damen. Mann: Danke. Und Schuhe? Frau: Schuhe sind im Erdgeschoss." }, "Wo findet der Mann Hosen?", ["im zweiten Stock", "im ersten Stock", "im Erdgeschoss"], "Celana pria di lantai dua; lantai satu untuk wanita, lantai dasar untuk sepatu."),
  choose(H1, 3, { audio: "Frau: Was hast du am Samstag gemacht? Mann: Ich bin zum Schwimmbad gefahren, aber es war zu. Dann habe ich mit Jonas Tennis gespielt. Frau: Und am Sonntag? Mann: Da war ich den ganzen Tag zu Hause." }, "Was hat der Mann am Samstag gemacht?", ["Er hat Tennis gespielt.", "Er ist geschwommen.", "Er war zu Hause."], "Kolam renang tutup, jadi Sabtu ia main tenis. Di rumah itu hari Minggu."),
  choose(H1, 3, { audio: "Mann: Eine Fahrkarte nach Köln, bitte. Frau: Hin und zurück? Mann: Nein, nur hin. Was kostet das? Frau: Neunundzwanzig Euro fünfzig. Hin und zurück kostet es neunundfünfzig Euro." }, "Wie viel bezahlt der Mann?", ["29,50 €", "59,00 €", "25,90 €"], "Ia hanya membeli tiket sekali jalan (nur hin): neunundzwanzig Euro fünfzig = 29,50 €."),
].map((q) => ({ ...q, prompt: `${H1_PROMPT} ${q.prompt}` }));

// ----- Teil 2: pengumuman, Richtig/Falsch -----

const hoeren2: Question[] = [
  // Dasar
  rf(H2, 1, { audio: "Liebe Kunden, heute sind alle Bananen im Angebot. Ein Kilo kostet nur neunundneunzig Cent." }, "Bananen sind heute billig.", true, "„im Angebot … nur neunundneunzig Cent“ berarti sedang murah."),
  rf(H2, 1, { audio: "Achtung bitte! Der Zug nach Berlin fährt heute von Gleis vier." }, "Der Zug nach Berlin fährt von Gleis 14.", false, "Gleis vier = jalur 4, bukan vierzehn (14)."),
  rf(H2, 1, { audio: "Achtung bitte! Das Museum schließt in zehn Minuten. Bitte gehen Sie jetzt zum Ausgang." }, "Das Museum ist noch zwei Stunden geöffnet.", false, "Museum tutup dalam sepuluh menit, bukan dua jam lagi."),
  rf(H2, 1, { audio: "Die Fluggäste nach Frankfurt kommen bitte jetzt zum Ausgang B sieben." }, "Die Fluggäste nach Frankfurt sollen zu Ausgang B 7 gehen.", true, "Penumpang ke Frankfurt diminta datang ke Ausgang B7 sekarang."),
  // Menengah
  rf(H2, 2, { audio: "Liebe Fahrgäste, der Intercity nach Hamburg hat heute zwanzig Minuten Verspätung. Er kommt um zehn Uhr fünfunddreißig an." }, "Der Zug nach Hamburg kommt pünktlich.", false, "Kereta terlambat (Verspätung) dua puluh menit, jadi tidak tepat waktu."),
  rf(H2, 2, { audio: "Liebe Kundinnen und Kunden, unsere Kasse drei ist jetzt wieder geöffnet. Bitte kommen Sie auch zu Kasse drei." }, "Man kann jetzt auch an Kasse 3 bezahlen.", true, "Kasir 3 dibuka lagi, jadi pembeli bisa membayar di sana."),
  rf(H2, 2, { audio: "Und hier das Wetter. Heute ist es sonnig und warm, bis fünfundzwanzig Grad. Morgen kommt der Regen, und es sind nur noch fünfzehn Grad." }, "Morgen ist das Wetter schön.", false, "Yang cerah hari ini; besok hujan dan lebih dingin."),
  rf(H2, 2, { audio: "Eine Information für die Fahrgäste der Linie zwölf. Die Straßenbahn fährt heute nicht bis zum Bahnhof. Bitte nehmen Sie ab Marktplatz den Bus." }, "Die Fahrgäste fahren ab Marktplatz mit dem Bus weiter.", true, "„Bitte nehmen Sie ab Marktplatz den Bus“: mulai Marktplatz naik bus."),
  // Mahir
  rf(H2, 3, { audio: "Liebe Fahrgäste, der Regionalexpress nach Leipzig fährt heute nicht von Gleis zwei. Er fährt von Gleis fünf. Die Abfahrt ist wie immer um vierzehn Uhr zehn." }, "Der Zug nach Leipzig fährt heute später ab.", false, "Yang berubah hanya jalurnya (Gleis 5); jam berangkat tetap seperti biasa (wie immer) 14.10."),
  rf(H2, 3, { audio: "Liebe Kunden, unser Kaufhaus ist heute bis zweiundzwanzig Uhr geöffnet. Im Restaurant im vierten Stock bekommen Sie ab achtzehn Uhr jede Pizza zum halben Preis." }, "Am Abend ist die Pizza im Restaurant billiger.", true, "Mulai pukul 18 semua pizza setengah harga (zum halben Preis), jadi malam hari lebih murah."),
  rf(H2, 3, { audio: "Eine Information für den kleinen Max. Deine Mutter wartet an der Information im Erdgeschoss. Max ist fünf Jahre alt und hat eine rote Jacke." }, "Die Mutter von Max wartet im ersten Stock.", false, "Ibunya menunggu di lantai dasar (Erdgeschoss), bukan lantai satu (erster Stock)."),
  rf(H2, 3, { audio: "Sehr geehrte Fluggäste, der Flug nach Wien fällt heute leider aus. Bitte gehen Sie zum Schalter in Halle B. Dort bekommen Sie ein neues Ticket." }, "Das Flugzeug nach Wien fliegt heute nicht.", true, "„fällt aus“ berarti dibatalkan, jadi hari ini pesawat ke Wina tidak terbang."),
];

// ----- Teil 3: pesan telepon, pilihan ganda -----

const callKurs =
  "Guten Tag, Frau Schulz, hier spricht Herr Neumann von der Sprachschule Lingua. Ihr Deutschkurs beginnt leider nicht am ersten März. Er beginnt eine Woche später, am achten März. Der Kurs ist im Raum zwölf. Haben Sie Fragen? Dann rufen Sie uns an. Unsere Nummer ist null acht neun, drei vier fünf sechs.";

const hoeren3: Question[] = [
  // Dasar
  choose(H3, 1, { audio: "Hallo Anna, hier ist Tom. Morgen habe ich Geburtstag. Kommst du um acht Uhr zu mir? Bis morgen, tschüss!" }, "Wann soll Anna kommen?", ["um 8 Uhr", "um 7 Uhr", "um 9 Uhr"], "„Kommst du um acht Uhr zu mir?“"),
  choose(H3, 1, { audio: "Guten Tag, hier ist die Stadtbibliothek. Ihr Buch ist jetzt da. Sie können es ab Montag abholen." }, "Was kann man ab Montag abholen?", ["ein Buch", "eine Zeitung", "eine CD"], "„Ihr Buch ist jetzt da“: bukunya sudah tersedia."),
  choose(H3, 1, { audio: "Hallo Mama, ich bin es, Lena. Ich bin noch in der Schule. Ich komme um drei Uhr nach Hause. Bis dann!" }, "Wo ist Lena jetzt?", ["in der Schule", "zu Hause", "im Bus"], "„Ich bin noch in der Schule“: ia masih di sekolah; pulang baru jam tiga."),
  choose(H3, 1, { audio: "Hallo Herr Braun, hier ist die Autowerkstatt Weber. Ihr Auto ist fertig. Sie bezahlen hundertzwanzig Euro." }, "Wie viel muss Herr Braun bezahlen?", ["120 €", "112 €", "220 €"], "hundertzwanzig = 120. Zwölf (12) dan zweihundert (200) tidak disebut."),
  // Menengah
  choose(H3, 2, { audio: "Hallo Maria, hier ist Jonas. Heute Abend gehen wir doch ins Kino. Aber ich kann leider nicht, ich bin krank. Gehen wir am Freitag? Ruf mich bitte an." }, "Was möchte Jonas?", ["am Freitag ins Kino gehen", "heute ins Kino gehen", "zum Arzt gehen"], "Hari ini ia sakit, jadi ia mengusulkan ke bioskop hari Jumat. Dokter tidak disebut."),
  choose(H3, 2, { audio: "Guten Tag, Frau Kaya, hier ist die Praxis Doktor Lorenz. Sie haben morgen um neun Uhr einen Termin. Leider ist der Doktor morgen nicht da. Können Sie am Donnerstag um zehn Uhr kommen?" }, "Wann ist der neue Termin?", ["Donnerstag, 10 Uhr", "morgen, 9 Uhr", "Donnerstag, 9 Uhr"], "Janji besok jam sembilan batal; yang baru Kamis jam sepuluh."),
  choose(H3, 2, { audio: "Hallo Paul, hier ist Sabine. Ich bin im Supermarkt. Brauchen wir noch Milch? Eier und Käse habe ich schon. Bitte schreib mir schnell eine SMS." }, "Was soll Paul machen?", ["eine SMS schreiben", "Milch kaufen", "Sabine anrufen"], "„Bitte schreib mir schnell eine SMS“: Paul diminta membalas lewat SMS, bukan menelepon."),
  choose(H3, 2, { audio: "Hallo, hier ist Frank vom Sportverein. Ab nächster Woche beginnt das Training am Dienstag um neunzehn Uhr. Nicht mehr um achtzehn Uhr! Wir trainieren wie immer in der Halle." }, "Wann beginnt das Training ab nächster Woche?", ["um 19 Uhr", "um 18 Uhr", "um 17 Uhr"], "Jam 18 adalah jadwal lama; mulai minggu depan jam 19."),
  // Mahir
  choose(H3, 3, { audio: callKurs }, "Wann beginnt der Kurs?", ["am 8. März", "am 1. März", "am 12. März"], "Kursus mundur seminggu: bukan tanggal 1, tetapi tanggal 8 Maret. Angka 12 adalah nomor ruang."),
  choose(H3, 3, { audio: callKurs }, "In welchem Raum ist der Kurs?", ["Raum 12", "Raum 8", "Raum 3"], "„Der Kurs ist im Raum zwölf.“ Angka 8 adalah tanggal mulai."),
  choose(H3, 3, { audio: "Hallo Kevin, hier ist Oma. Wir kommen am Samstag mit dem Zug. Um halb elf sind wir am Bahnhof. Kannst du uns abholen? Opa hat einen großen Koffer dabei." }, "Wann kommen die Großeltern am Bahnhof an?", ["um 10.30 Uhr", "um 11.30 Uhr", "um 11 Uhr"], "halb elf = setengah menuju sebelas = 10.30, bukan 11.30."),
  choose(H3, 3, { audio: "Guten Tag, hier ist das Restaurant Da Mario. Sie haben für heute Abend einen Tisch für vier Personen bestellt. Leider haben wir um neunzehn Uhr keinen Platz mehr. Ist zwanzig Uhr auch gut für Sie? Bitte rufen Sie uns zurück." }, "Was soll der Gast machen?", ["das Restaurant anrufen", "um 19 Uhr kommen", "einen Tisch für zwei Personen bestellen"], "„Bitte rufen Sie uns zurück“: tamu diminta menelepon balik. Jam 19 justru sudah penuh."),
].map((q) => ({ ...q, prompt: `Hören Sie die Nachricht. ${q.prompt}` }));

// ================= LESEN =================

// ----- Teil 1: catatan dan email pendek, Richtig/Falsch -----

const notizMia = "Hallo Sara,\nich bin heute krank und kann nicht in die Schule kommen. Kannst du mir bitte die Hausaufgaben bringen? Ich wohne in der Gartenstraße 8.\nDanke!\nMia";
const karteBen = "Lieber Opa,\nviele Grüße aus Hamburg! Das Wetter ist schön, aber es ist sehr windig. Wir fahren jeden Tag mit dem Schiff. Am Sonntag kommen wir wieder nach Hause.\nDein Ben";
const mailAhmed =
  "Liebe Frau Hoffmann,\nam Freitag habe ich leider keine Zeit für den Deutschkurs. Ich muss arbeiten. Kann ich am Montag in den Kurs von Herrn Klein kommen? Er beginnt um 18 Uhr.\nViele Grüße\nAhmed Saleh";
const notizTim = "Hallo Jan,\nich gehe heute Nachmittag mit Lisa in den Park. Möchtest du mitkommen? Wir treffen uns um 15 Uhr am Eingang. Bring bitte deinen Ball mit! Danach essen wir ein Eis.\nTim";
const mailSandra =
  "Liebe Kolleginnen und Kollegen,\nunser Chef, Herr Wagner, hat am Donnerstag Geburtstag. Wir möchten ihm ein Buch schenken. Bitte bringt mir bis Mittwoch fünf Euro. Wir feiern am Donnerstag um 12 Uhr im Raum 102. Es gibt Kuchen und Kaffee.\nViele Grüße\nSandra";
const mailJulia =
  "Hallo Lukas,\nvielen Dank für deine Einladung. Leider kann ich am Samstag nicht zu deinem Fest kommen. Meine Schwester heiratet, und ich fahre schon am Freitag nach München. Ich bin erst am Dienstag wieder zu Hause. Können wir uns am Mittwoch treffen? Dann bringe ich dein Geschenk mit.\nLiebe Grüße\nJulia";

const lesen1: Question[] = [
  // Dasar
  rf(L1, 1, { passage: notizMia }, "Mia geht heute nicht in die Schule.", true, "„ich bin heute krank und kann nicht in die Schule kommen“."),
  rf(L1, 1, { passage: notizMia }, "Sara soll Mia anrufen.", false, "Sara diminta membawakan PR (die Hausaufgaben bringen), bukan menelepon."),
  rf(L1, 1, { passage: karteBen }, "Ben ist in Hamburg.", true, "„viele Grüße aus Hamburg“: Ben sedang di Hamburg."),
  rf(L1, 1, { passage: karteBen }, "In Hamburg regnet es jeden Tag.", false, "Cuacanya cerah tetapi berangin (windig); tidak ada hujan."),
  // Menengah
  rf(L1, 2, { passage: mailAhmed }, "Ahmed kann am Freitag nicht zum Kurs kommen.", true, "Hari Jumat ia harus bekerja, jadi tidak bisa ikut kursus."),
  rf(L1, 2, { passage: mailAhmed }, "Der Kurs von Herrn Klein ist am Vormittag.", false, "Kursus Herr Klein mulai pukul 18, jadi sore/malam, bukan pagi."),
  rf(L1, 2, { passage: notizTim }, "Tim und Lisa treffen sich am Abend.", false, "Mereka bertemu siang hari pukul 15 (heute Nachmittag)."),
  rf(L1, 2, { passage: notizTim }, "Jan soll einen Ball mitbringen.", true, "„Bring bitte deinen Ball mit!“"),
  // Mahir
  rf(L1, 3, { passage: mailSandra }, "Alle sollen am Donnerstag fünf Euro bezahlen.", false, "Uang dibawa paling lambat hari Rabu (bis Mittwoch); Kamis adalah hari pestanya."),
  rf(L1, 3, { passage: mailSandra }, "Die Feier ist am Mittag.", true, "Pesta pukul 12 = siang hari (Mittag)."),
  rf(L1, 3, { passage: mailJulia }, "Julia ist am Wochenende in München.", true, "Ia berangkat Jumat dan baru pulang Selasa, jadi akhir pekan ia di München."),
  rf(L1, 3, { passage: mailJulia }, "Julia ist am Montag wieder zu Hause.", false, "„Ich bin erst am Dienstag wieder zu Hause“: baru Selasa, bukan Senin."),
];

// ----- Teil 2: memilih iklan atau situs a atau b -----

const lesen2: Question[] = [
  // Dasar
  ab(1, "Sie möchten am Sonntag Brot kaufen.", "Bäckerei Schmitt\nMontag bis Samstag 6–18 Uhr\nSonntag geschlossen", "Bäckerei am Markt\nJeden Tag 7–12 Uhr, auch am Sonntag", "b", "Toko a tutup hari Minggu; toko b buka setiap hari, juga Minggu."),
  ab(1, "Sie suchen ein Zimmer für eine Nacht in Berlin.", "Hotel Spree, Berlin-Mitte\nZimmer ab 59 € pro Nacht\nFrühstück 8 €", "Wohnung in Berlin\n2 Zimmer, Küche, Bad\n750 € im Monat, ab 1. Juni", "a", "Untuk satu malam cocok hotel (per Nacht); b adalah apartemen sewa bulanan."),
  ab(1, "Sie möchten Deutsch lernen.", "Sprachschule Lingua\nKurse für Deutsch, Englisch und Spanisch\nAuch für Anfänger!", "Musikschule Klang\nGitarre und Klavier\nfür Kinder und Erwachsene", "a", "Kursus bahasa Jerman hanya ada di sekolah bahasa a; b adalah sekolah musik."),
  ab(1, "Sie möchten mit dem Zug nach Wien fahren.", "Billig fliegen!\nNach Wien ab 49 €\nJeden Tag zwei Flüge", "Bahnreisen\nFahrkarten nach Wien, Prag und Budapest\nab 39 €", "b", "Anda ingin naik kereta (Zug); a menawarkan penerbangan, b tiket kereta (Bahn)."),
  // Menengah
  ab(2, "Ihr Sohn ist acht Jahre alt und möchte schwimmen lernen.", "Schwimmkurs für Kinder\n6 bis 10 Jahre\ndienstags 16 Uhr", "Schwimmkurs für Erwachsene\nAnfänger\nmontags 19 Uhr", "a", "Anak 8 tahun masuk kelompok 6–10 tahun; b khusus orang dewasa."),
  ab(2, "Sie möchten am Abend essen gehen. Sie essen kein Fleisch.", "Gasthaus Zum Bären\nSchnitzel, Würstchen und Steak\n11–23 Uhr", "Café Grün\nVegetarische Küche: Suppen, Salate, Gemüse\njeden Tag bis 22 Uhr", "b", "Vegetarisch = tanpa daging. a hanya menyajikan daging."),
  ab(2, "Sie haben Zahnschmerzen. Heute ist Samstag.", "Zahnarztpraxis Dr. Meier\nMontag bis Freitag 8–18 Uhr", "Zahnarzt am Wochenende\nSamstag und Sonntag 10–20 Uhr\nTelefon 0761 55 44 33", "b", "Hari Sabtu praktik a tutup; b justru buka di akhir pekan."),
  ab(2, "Sie möchten ein Fahrrad kaufen. Sie haben nur 100 Euro.", "Verkaufe Damenfahrrad\n3 Jahre alt, sehr gut\nnur 80 €", "Fahrradhaus Kurz\nNeue Fahrräder im Angebot\nab 399 €", "a", "Hanya sepeda a yang di bawah 100 euro (80 €)."),
  // Mahir
  ab(3, "Sie wohnen in Köln und möchten am Samstag einen Ausflug machen. Sie haben kein Auto.", "Busreise ab Köln Hauptbahnhof\nSamstag nach Bonn und zurück\n25 €, Museum inklusive", "Wandertag in der Eifel\nTreffpunkt: Parkplatz am Waldweg\nBitte mit dem eigenen Auto kommen", "a", "Tanpa mobil, pilih a (bus dari stasiun). b mengharuskan datang dengan mobil sendiri."),
  ab(3, "Ihre Freundin hat am Montag Geburtstag. Sie möchten ihr Blumen schicken.", "Blumen Lange\nSchöne Blumen in unserem Geschäft\nDienstag bis Samstag 9–18 Uhr", "Blumen online bestellen\nWir bringen Ihre Blumen an jeden Ort – jeden Tag, auch am Montag", "b", "a tidak mengantar dan tutup hari Senin; b mengantar bunga setiap hari termasuk Senin."),
  ab(3, "Sie suchen eine Wohnung. Sie haben einen Hund.", "3-Zimmer-Wohnung mit Garten\n750 € im Monat\nHaustiere kein Problem", "2-Zimmer-Wohnung mit Balkon\n600 € im Monat\nKeine Haustiere!", "a", "Yang membawa anjing butuh tempat yang membolehkan hewan (Haustiere kein Problem). b lebih murah tetapi melarang hewan."),
  ab(3, "Sie arbeiten von Montag bis Freitag bis 17 Uhr. Sie möchten einen Computerkurs machen.", "Computerkurs für Anfänger\nMontag bis Freitag 9–12 Uhr", "Computerkurs für Anfänger\nDienstag und Donnerstag 18–20 Uhr", "b", "Pagi hari Anda bekerja; kursus b mulai pukul 18, setelah jam kerja."),
];

// ----- Teil 3: papan, tanda, dan pengumuman tertulis, Richtig/Falsch -----

const lesen3: Question[] = [
  // Dasar
  rf(L3, 1, { passage: "Am Bahnhof:\nNICHTRAUCHERZONE\nRauchen verboten!" }, "Hier darf man rauchen.", false, "„Rauchen verboten“ = dilarang merokok."),
  rf(L3, 1, { passage: "An der Tür der Apotheke:\nMittagspause 13–14 Uhr" }, "Um 13.30 Uhr ist die Apotheke geschlossen.", true, "13.30 berada di dalam jam istirahat siang 13–14."),
  rf(L3, 1, { passage: "Im Kaufhaus:\nToiletten im 2. Stock" }, "Die Toiletten sind im Erdgeschoss.", false, "Toilet ada di lantai 2, bukan lantai dasar."),
  rf(L3, 1, { passage: "Am Kino:\nHeute alle Filme nur 5 Euro!" }, "Heute kostet eine Kinokarte 5 Euro.", true, "Hari ini semua film hanya 5 euro."),
  // Menengah
  rf(L3, 2, { passage: "Praxis Dr. Becker\nSprechzeiten:\nMo, Di, Do 8–12 und 15–18 Uhr\nMi, Fr 8–12 Uhr" }, "Am Freitagnachmittag kann man in die Praxis gehen.", false, "Hari Jumat praktik hanya buka 8–12 (pagi)."),
  rf(L3, 2, { passage: "Am Supermarkt:\nWir suchen Verkäuferinnen und Verkäufer!\nInformationen an der Kasse." }, "Im Supermarkt gibt es Arbeit.", true, "Supermarket mencari pramuniaga (Verkäufer), jadi ada lowongan kerja."),
  rf(L3, 2, { passage: "In der Sprachschule:\nDer Kurs A1 von Frau Berg ist heute in Raum 5, nicht in Raum 3!" }, "Der Kurs von Frau Berg ist heute in Raum 3.", false, "Hari ini kursus pindah ke ruang 5; ruang 3 adalah ruang biasanya."),
  rf(L3, 2, { passage: "Am Schwimmbad:\nIn den Sommerferien täglich 9–20 Uhr geöffnet" }, "In den Sommerferien ist das Schwimmbad auch am Wochenende offen.", true, "täglich = setiap hari, termasuk Sabtu dan Minggu."),
  // Mahir
  rf(L3, 3, { passage: "An der Tür von Mode Fischer:\nWir sind umgezogen!\nSie finden uns jetzt in der Bahnhofstraße 12, direkt neben der Post." }, "Das Geschäft ist jetzt in einer anderen Straße.", true, "umgezogen = pindah; alamat barunya di Bahnhofstraße 12."),
  rf(L3, 3, { passage: "Im Bahnhof:\nAm Wochenende ist der Schalter geschlossen. Bitte kaufen Sie Ihre Fahrkarte am Automaten." }, "Am Samstag kann man am Schalter eine Fahrkarte kaufen.", false, "Loket (Schalter) tutup di akhir pekan; tiket dibeli di mesin (Automat)."),
  rf(L3, 3, { passage: "In der Stadtbibliothek:\nBücher: 3 Wochen ausleihen\nDVDs: nur 1 Woche\nBitte leise sein!" }, "Man kann eine DVD drei Wochen behalten.", false, "Tiga minggu hanya untuk buku; DVD hanya satu minggu."),
  rf(L3, 3, { passage: "Zoo Am See – Eintritt:\nKinder unter 6 Jahren frei\nKinder 6–14 Jahre: 4 €\nErwachsene: 9 €" }, "Ein Kind mit fünf Jahren bezahlt nichts.", true, "Anak di bawah 6 tahun gratis (frei); anak 5 tahun termasuk."),
];

// ================= SCHREIBEN =================

// ----- Teil 1: mengisi formulir -----

const textMarco =
  "Ihr Freund Marco Rossi möchte im Sportverein Fußball spielen. Er kommt aus Italien und wohnt jetzt in Hamburg, Hafenstraße 3. Er ist 25 Jahre alt. Er hat nur am Wochenende Zeit.";
const textNowak =
  "Familie Nowak – Herr Piotr Nowak, seine Frau Anna und die zwei Kinder – macht im August Urlaub in Österreich. Sie möchten vom 3. bis 10. August im Hotel Alpenblick wohnen. Die Kinder sind 6 und 9 Jahre alt. Herr Nowak bezahlt nicht bar, er bezahlt mit Kreditkarte.";
const textEmma =
  "Ihre Kollegin Emma Lindqvist kommt aus Schweden. Sie ist am 14. Mai 1995 in Stockholm geboren. Sie arbeitet als Ingenieurin bei einer Firma in Frankfurt. Von Montag bis Freitag arbeitet sie bis 17 Uhr, darum möchte sie einen Deutschkurs am Samstag machen. Sie spricht Schwedisch, Englisch und ein bisschen Deutsch.";

const schreiben1: Question[] = [
  ...form(1, textMarco, "Sportverein Hamburg – Anmeldung", [
    ["Vorname: ___", "Marco", [], "Vorname = nama depan (Marco); Rossi adalah Familienname."],
    ["Herkunftsland: ___", "Italien", ["aus Italien"], "Herkunftsland = negara asal: Italien. Hamburg hanya tempat tinggal sekarang."],
    ["Sportart: ___", "Fußball", ["Fussball", "Fussball spielen", "Fußball spielen"], "Sportart = jenis olahraga: Fußball (boleh ditulis Fussball)."],
  ]),
  ...form(2, textNowak, "Hotel Alpenblick – Reservierung", [
    ["Anzahl der Personen: ___", "4", ["vier", "4 Personen", "vier Personen"], "Herr dan Frau Nowak ditambah dua anak = 4 orang."],
    ["Anreise am: ___", "3. August", ["3.8.", "03.08.", "3.8", "03.08", "am 3. August", "3 August", "03. August", "dritten August"], "Anreise = tanggal tiba, yaitu awal menginap: 3 Agustus. Tanggal 10 adalah Abreise."],
    ["Zahlung: bar / Kreditkarte → ___", "Kreditkarte", ["mit Kreditkarte", "Karte"], "Teks menyebut ia tidak membayar tunai (nicht bar), tetapi dengan kartu kredit."],
  ]),
  ...form(3, textEmma, "Volkshochschule Frankfurt – Kursanmeldung", [
    ["Geburtsdatum: ___", "14.05.1995", ["14.5.1995", "14. Mai 1995", "14 Mai 1995", "14.05.95", "14.5.95", "14/05/1995", "14-05-1995"], "Tanggal lahir 14 Mei 1995; dalam formulir Jerman biasanya ditulis 14.05.1995 (hari, bulan, tahun)."],
    ["Beruf: ___", "Ingenieurin", ["Ingenieur"], "„Sie arbeitet als Ingenieurin“: profesi bentuk perempuan memakai akhiran -in."],
    ["Kurstag: ___", "Samstag", ["am Samstag", "Sa", "Samstags"], "Senin–Jumat ia bekerja sampai pukul 17, jadi ia ingin kursus hari Sabtu."],
  ]),
];

// ----- Teil 2: pesan pendek sekitar 30 kata -----

const schreiben2: Question[] = [
  // Dasar
  msg(
    1,
    "Ihr Freund Daniel hat am Samstag Geburtstag und lädt Sie zu seiner Party ein. Schreiben Sie Daniel eine E-Mail: Bedanken Sie sich. Was bringen Sie mit? Wann kommen Sie?",
    ["berterima kasih atas undangan", "apa yang dibawa", "kapan datang"],
    false,
    "Lieber Daniel,\nvielen Dank für deine Einladung! Ich komme gern zu deiner Party. Ich bringe einen Kuchen und Getränke mit. Ich komme am Samstag um sieben Uhr. Passt das?\nViele Grüße\nRina",
  ),
  msg(
    1,
    "Sie machen Urlaub in Bali. Schreiben Sie Ihrer Freundin Julia eine Karte: Wo wohnen Sie? Wie ist das Wetter? Was machen Sie jeden Tag?",
    ["tinggal di mana", "cuaca", "kegiatan setiap hari"],
    false,
    "Liebe Julia,\nviele Grüße aus Bali! Ich wohne in einem kleinen Hotel am Meer. Das Wetter ist sehr schön und warm. Jeden Tag schwimme ich und esse viel Obst. Am Abend gehe ich spazieren.\nLiebe Grüße\nDewi",
  ),
  // Menengah
  msg(
    2,
    "Sie möchten einen Deutschkurs machen. Schreiben Sie an die Sprachschule Lingua: Sie möchten Deutsch lernen. Wann gibt es Kurse? Was kostet ein Kurs?",
    ["ingin belajar bahasa Jerman (tingkat dasar)", "menanyakan jadwal kursus", "menanyakan biaya kursus"],
    true,
    "Sehr geehrte Damen und Herren,\nich möchte Deutsch lernen. Ich bin Anfänger. Wann gibt es Kurse? Ich habe am Abend und am Wochenende Zeit. Was kostet ein Kurs? Bitte schicken Sie mir Informationen.\nMit freundlichen Grüßen\nAndi Pratama",
  ),
  msg(
    2,
    "Sie fahren eine Woche weg. Schreiben Sie Ihrer Nachbarin, Frau Schneider: Bitten Sie: Sie soll Ihre Blumen gießen. Sie soll Ihre Post nehmen. Wann kommen Sie zurück?",
    ["meminta menyiram bunga", "meminta mengambil surat/pos", "kapan kembali"],
    false,
    "Liebe Frau Schneider,\nich fahre morgen eine Woche zu meinen Eltern. Können Sie bitte meine Blumen gießen? Und können Sie bitte auch meine Post nehmen? Ich komme am Sonntag zurück. Vielen Dank!\nViele Grüße\nSiti Rahma",
  ),
  // Mahir
  msg(
    3,
    "Sie haben am Montag um 10 Uhr einen Termin bei Dr. Wolf, aber Sie können nicht kommen. Schreiben Sie an die Praxis: Entschuldigen Sie sich. Warum können Sie nicht kommen? Bitten Sie um einen neuen Termin.",
    ["meminta maaf", "alasan tidak bisa datang", "meminta janji temu baru (sebutkan kapan Anda bisa)"],
    true,
    "Sehr geehrte Damen und Herren,\nich habe am Montag um 10 Uhr einen Termin bei Dr. Wolf. Leider kann ich nicht kommen, denn ich muss arbeiten. Entschuldigung! Haben Sie am Mittwoch oder Donnerstag einen Termin für mich? Ich kann am Nachmittag.\nMit freundlichen Grüßen\nBudi Santoso",
  ),
  msg(
    3,
    "Sie lesen eine Anzeige: „2-Zimmer-Wohnung in Mainz, 650 Euro“. Schreiben Sie an den Vermieter, Herrn Albers: Sie interessieren sich für die Wohnung. Fragen Sie nach einem Balkon. Wann können Sie die Wohnung sehen?",
    ["tertarik pada apartemen", "menanyakan balkon", "kapan bisa melihat apartemen"],
    true,
    "Sehr geehrter Herr Albers,\nich habe Ihre Anzeige gelesen. Ich interessiere mich für die Wohnung in Mainz. Hat die Wohnung einen Balkon? Wann kann ich die Wohnung sehen? Am Freitagnachmittag habe ich Zeit.\nMit freundlichen Grüßen\nLina Wijaya",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: memperkenalkan diri -----

const KARTE = "Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby?";

const sprechen1: Question[] = [
  // Dasar
  intro(
    1,
    `Stellen Sie sich vor. Sprechen Sie zu allen Wörtern auf der Karte: ${KARTE}`,
    [],
    "Guten Tag. Mein Name ist Andi. Ich bin 19 Jahre alt. Ich komme aus Indonesien und wohne in Surabaya. Ich spreche Indonesisch, Javanisch und ein bisschen Deutsch. Ich bin Schüler. Mein Hobby ist Fußball.",
  ),
  intro(
    1,
    `Sie sind Maria aus Medan, 30 Jahre alt, Krankenschwester. Sie sprechen Indonesisch und Englisch und hören gern Musik. Stellen Sie sich als Maria vor. Sprechen Sie zu allen Wörtern auf der Karte: ${KARTE}`,
    ["Profesi untuk perempuan memakai bentuk yang tepat (Krankenschwester, Lehrerin)."],
    "Hallo! Ich heiße Maria. Ich bin 30 Jahre alt. Ich komme aus Indonesien. Ich wohne in Medan. Ich spreche Indonesisch und Englisch. Ich bin Krankenschwester von Beruf. Mein Hobby ist Musik, ich höre gern Musik.",
  ),
  // Menengah
  intro(
    2,
    `Stellen Sie sich vor: ${KARTE} Der Prüfer bittet Sie danach: „Buchstabieren Sie bitte Ihren Namen.“ und „Wie ist Ihre Telefonnummer?“`,
    ["Mengeja nama dengan alfabet Jerman (A, Be, Ce, De …; J = jot, V = fau, W = we).", "Menyebut nomor telepon angka per angka atau berpasangan dengan jelas."],
    "Guten Tag. Ich heiße Putri Lestari. Ich bin 24 Jahre alt und komme aus Indonesien. Ich wohne in Yogyakarta. Ich spreche Indonesisch, Englisch und ein bisschen Deutsch. Ich bin Studentin. Mein Hobby ist Kochen. Mein Name: Pe, U, Te, Er, I. Meine Telefonnummer ist null acht eins zwei, drei vier fünf, sechs sieben acht.",
  ),
  intro(
    2,
    `Stellen Sie sich vor: ${KARTE} Sagen Sie auch: Seit wann lernen Sie Deutsch? Haben Sie Familie?`,
    ["Menjawab dua pertanyaan tambahan: Ich lerne seit … Deutsch. / Ich bin verheiratet / ledig, ich habe … Kinder/Geschwister."],
    "Hallo, ich heiße Rudi. Ich bin 35 Jahre alt. Ich komme aus Indonesien, aus Makassar, aber jetzt wohne ich in Jakarta. Ich spreche Indonesisch und Englisch. Ich bin Koch in einem Hotel. In meiner Freizeit spiele ich Badminton. Ich lerne seit sechs Monaten Deutsch. Ich bin verheiratet und habe zwei Kinder.",
  ),
  // Mahir
  intro(
    3,
    `Stellen Sie sich vor: ${KARTE} Antworten Sie danach auf die Fragen des Prüfers: „Warum lernen Sie Deutsch?“ und „Was machen Sie am Wochenende?“`,
    ["Alasan belajar dengan denn atau kalimat sederhana: Ich möchte in Deutschland arbeiten.", "Kegiatan akhir pekan dengan kata kerja yang dikonjugasi benar."],
    "Guten Tag. Mein Name ist Fajar Nugroho. Ich bin 27 Jahre alt und komme aus Indonesien. Ich wohne in Bandung. Ich spreche Indonesisch, Sundanesisch und Englisch. Ich bin Ingenieur. Meine Hobbys sind Lesen und Fahrrad fahren. Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten. Am Wochenende besuche ich meine Eltern oder ich treffe Freunde.",
  ),
  intro(
    3,
    `Stellen Sie sich vor: ${KARTE} Erzählen Sie danach etwas über Ihren Tag: Wann stehen Sie auf? Wann arbeiten oder lernen Sie?`,
    ["Kata kerja terpisah dipakai benar: Ich stehe um … Uhr auf.", "Menyebut jam dengan tepat (um halb sieben, um acht Uhr)."],
    "Hallo! Ich heiße Nia. Ich bin 21 Jahre alt. Ich komme aus Indonesien und wohne in Semarang. Ich spreche Indonesisch, Englisch und ein bisschen Deutsch. Ich bin Studentin. Mein Hobby ist Tanzen. Ich stehe um halb sechs auf. Von acht bis zwölf Uhr bin ich an der Universität. Am Nachmittag lerne ich Deutsch.",
  ),
];

// ----- Teil 2: bertanya dan menjawab seputar tema -----

const sprechen2: Question[] = [
  // Dasar
  askCard(1, "Essen und Trinken", "Frühstück", "Was trinkst du gern?", [], "Frage: Was isst du zum Frühstück? Antwort: Ich trinke gern Tee mit Zucker."),
  askCard(1, "Familie", "Geschwister", "Wie heißt deine Mutter?", [], "Frage: Hast du Geschwister? Antwort: Meine Mutter heißt Sri."),
  // Menengah
  askCard(2, "Freizeit", "Wochenende", "Was ist dein Hobby?", ["Jawaban ditambah satu detail (kapan atau dengan siapa)."], "Frage: Was machst du am Wochenende? Antwort: Mein Hobby ist Fotografieren. Ich fotografiere gern am Wochenende mit meinen Freunden."),
  askCard(2, "Einkaufen", "Obst", "Wo kaufst du ein?", ["Jawaban ditambah satu detail (kapan atau mengapa)."], "Frage: Welches Obst isst du gern? Antwort: Ich kaufe im Supermarkt ein. Der Supermarkt ist neben meiner Wohnung."),
  // Mahir
  askCard(3, "Wohnen", "Zimmer", "Wohnst du in einer Wohnung oder in einem Haus?", ["Pertanyaan bervariasi (bukan sekadar „Hast du …?“).", "Jawaban 2 kalimat dengan artikel dan preposisi yang benar."], "Frage: Wie viele Zimmer hat deine Wohnung? Antwort: Ich wohne in einer Wohnung. Sie ist klein, aber sie hat einen Balkon."),
  askCard(3, "Arbeit und Beruf", "Kollegen", "Wann beginnt deine Arbeit?", ["Pertanyaan bervariasi (bukan sekadar „Hast du …?“).", "Jawaban 2 kalimat dengan jam yang tepat."], "Frage: Wie sind deine Kollegen? Antwort: Meine Arbeit beginnt um acht Uhr. Ich fahre um Viertel nach sieben mit dem Bus los."),
];

// ----- Teil 3: merumuskan permintaan -----

const sprechen3: Question[] = [
  // Dasar
  request(1, "ein Glas Wasser", "Gib mir bitte einen Kuli!", [], "Bitte: Kannst du mir bitte ein Glas Wasser geben? Reaktion: Ja, gern. Hier ist mein Kuli."),
  request(1, "ein Wörterbuch", "Kannst du mir bitte das Buch geben?", [], "Bitte: Gibst du mir bitte das Wörterbuch? Reaktion: Ja, natürlich. Hier, bitte."),
  // Menengah
  request(2, "ein offenes Fenster", "Kannst du bitte die Tür zumachen?", ["Kata kerja dengan awalan terpisah diletakkan di akhir: … das Fenster zumachen?"], "Bitte: Kannst du bitte das Fenster zumachen? Es ist kalt. Reaktion: Ja, gern. Ich mache die Tür zu."),
  request(2, "ein Handy", "Kannst du mir bitte deine Telefonnummer sagen?", ["Menambahkan alasan singkat."], "Bitte: Kann ich bitte kurz dein Handy haben? Mein Akku ist leer. Reaktion: Ja, klar. Meine Nummer ist null eins sieben eins, zwei drei vier, fünf sechs."),
  // Mahir
  request(3, "ein Ticket / eine Fahrkarte (Sie sprechen mit einer fremden Person am Bahnhof)", "Können Sie bitte kurz meinen Koffer halten?", ["Memakai bentuk Sie kepada orang asing.", "Menolak dengan sopan bila perlu: Tut mir leid, ich habe keine Zeit."], "Bitte: Entschuldigung, können Sie mir bitte helfen? Wo kann ich eine Fahrkarte kaufen? Reaktion: Ja, natürlich. Ich halte Ihren Koffer."),
  request(3, "Geld / ein Portemonnaie (Sie haben kein Geld dabei)", "Kannst du mir bitte dein Fahrrad leihen?", ["Menambahkan alasan atau janji: Ich gebe es dir morgen zurück.", "Bila menolak, memberi alasan: Tut mir leid, ich brauche es heute."], "Bitte: Kannst du mir bitte fünf Euro leihen? Ich habe mein Portemonnaie zu Hause vergessen. Ich gebe sie dir morgen zurück. Reaktion: Tut mir leid, ich brauche mein Fahrrad heute. Aber morgen geht es."),
];

export const goetheA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...hoeren1, ...hoeren2, ...hoeren3, ...lesen1, ...lesen2, ...lesen3, ...schreiben1, ...schreiben2, ...sprechen1, ...sprechen2, ...sprechen3],
  taskGroups: [
    { name: "Hören", tasks: [H1, H2, H3] },
    { name: "Lesen", tasks: [L1, L2, L3] },
    { name: "Schreiben", tasks: [S1, S2] },
    { name: "Sprechen", tasks: [P1, P2, P3] },
    // Bukan modul resmi Start Deutsch 1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama memakai "Teil n" tanpa modul. Teil 1 dipakai di Hören (1 soal) dan
    // Lesen (2 soal); alias berlaku per nama, jadi diarahkan ke Lesen Teil 1 (mayoritas).
    "Teil 1": L1,
    "Teil 2": H2,
    "Teil 3": L3,
    "Teil 1: Formular": S1,
    "Schreiben Teil 1": S1,
    "Teil 2: Mitteilung": S2,
    "Schreiben Teil 2": S2,
    "Teil 1: Sich vorstellen": P1,
    "Sprechen Teil 1": P1,
    "Sprechen Teil 2": P2,
    "Sprechen Teil 3": P3,
    Hören: H1,
    Lesen: L1,
  },
};
