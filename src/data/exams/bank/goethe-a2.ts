import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat A2, per Teil di keempat modul (Lesen, Hören,
 * Schreiben, Sprechen), bertahap dari Dasar ke Mahir dalam batas tata bahasa A2
 * (Perfekt, Modalverben, Dativ, weil/dass, Komparativ). Semua soal ditulis tim
 * Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const L1 = "Lesen Teil 1";
const L2 = "Lesen Teil 2";
const L3 = "Lesen Teil 3";
const L4 = "Lesen Teil 4";
const H1 = "Hören Teil 1";
const H2 = "Hören Teil 2";
const H3 = "Hören Teil 3";
const H4 = "Hören Teil 4";
const S1 = "Schreiben Teil 1: SMS";
const S2 = "Schreiben Teil 2: E-Mail";
const P1 = "Sprechen Teil 1: Fragen zur Person";
const P2 = "Sprechen Teil 2: Über das eigene Leben erzählen";
const P3 = "Sprechen Teil 3: Gemeinsam etwas planen";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, prompt: string, opts: string[], explain: string): Question =>
  mc({ task, level, ...ctx, prompt, opts, explain });

/** Pilihan ganda dengan urutan opsi tetap (lantai, huruf iklan, daftar kegiatan); `key` = teks opsi yang benar. */
const fixed = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], key: string, explain: string): Question => ({
  type: "mc",
  task,
  level,
  ...ctx,
  prompt,
  options: [...options],
  answer: options.indexOf(key),
  explain,
});

/** Hören Teil 4: Ja/Nein dengan urutan opsi tetap. */
const jn = (level: Lv, audio: string, prompt: string, ok: boolean, explain: string): Question => ({
  type: "mc",
  task: H4,
  level,
  audio,
  prompt: `Hören Sie das Interview. Ist die Aussage richtig? ${prompt}`,
  options: ["Ja", "Nein"],
  answer: ok ? 0 : 1,
  explain,
});

const sms = (level: Lv, situation: string, points: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S1,
  level,
  prompt: `${situation} Schreiben Sie eine SMS (circa 20–30 Wörter). Schreiben Sie zu allen drei Punkten.`,
  minWords: 20,
  maxWords: 35,
  minutes: 10,
  checklist: [
    "Sapaan informal di awal (Hallo …, / Liebe …, / Lieber …,) dan nama di akhir.",
    ...points.map((p) => `Poin: ${p}`),
    ...extra,
    "Bentuk du dipakai konsisten (du, dir, dich, dein).",
    "Sekitar 20–30 kata; ketiga poin harus ada.",
  ],
  model,
});

const mail = (level: Lv, situation: string, points: string[], formal: boolean, extra: string[], model: string): Question => ({
  type: "write",
  task: S2,
  level,
  prompt: `${situation} Schreiben Sie eine E-Mail (circa 30–40 Wörter). Schreiben Sie zu allen drei Punkten.`,
  minWords: 30,
  maxWords: 50,
  minutes: 20,
  checklist: [
    formal
      ? "Sapaan dengan bentuk Sie: Sehr geehrte Frau … / Sehr geehrter Herr … / Sehr geehrte Damen und Herren,"
      : "Sapaan dengan bentuk Sie yang ramah: Liebe Frau … / Lieber Herr …,",
    ...points.map((p) => `Poin: ${p}`),
    ...extra,
    "Bentuk Sie dipakai konsisten (Sie, Ihnen, Ihr).",
    formal ? "Salam penutup: Mit freundlichen Grüßen + nama lengkap." : "Salam penutup: Viele Grüße / Mit freundlichen Grüßen + nama.",
    "Sekitar 30–40 kata; ketiga poin harus ada.",
  ],
  model,
});

const person = (level: Lv, cards: string[], partner: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  prompt: `Sie haben vier Karten: ${cards.map((c) => `„${c}?“`).join(" ")} Stellen Sie Ihrem Partner / Ihrer Partnerin zu jeder Karte eine Frage. Antworten Sie dann auf seine / ihre Fragen: ${partner.map((p) => `„${p}“`).join(" ")}`,
  speakSeconds: 90,
  checklist: [
    "Satu pertanyaan untuk setiap kartu, cocok dengan kata di kartu.",
    "Bentuk pertanyaan benar: W-Frage (Wann/Wo/Was … + kata kerja di posisi 2) atau Ja/Nein-Frage (kata kerja di depan).",
    "Menjawab pertanyaan pasangan dengan kalimat lengkap, bukan satu kata.",
    ...extra,
  ],
  model,
});

const life = (level: Lv, frage: string, cues: string[], pruefer: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  prompt: `Erzählen Sie über Ihr Leben. Ihre Karte: „${frage}“ mit den Stichwörtern ${cues.map((c) => `„${c}“`).join(", ")}. Sprechen Sie zu allen Stichwörtern. Der Prüfer fragt danach: „${pruefer}“`,
  prepSeconds: 30,
  speakSeconds: 90,
  checklist: [
    "Membahas semua kata kunci di kartu; untuk „?“ pilih sendiri satu hal lain yang cocok.",
    "Kalimat lengkap dan beragam, disambung dengan und, aber, denn, weil, dann.",
    "Menjawab pertanyaan tambahan penguji dengan 1–2 kalimat.",
    ...extra,
  ],
  model,
});

const plan = (level: Lv, aufgabe: string, mein: string, partner: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P3,
  level,
  passage: `Ihr Kalender:\n${mein}\n\nKalender Ihres Partners / Ihrer Partnerin (nur zum Üben, in der Prüfung sehen Sie ihn nicht):\n${partner}`,
  prompt: `${aufgabe} Finden Sie zusammen einen Termin. Machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Partners / Ihrer Partnerin.`,
  speakSeconds: 120,
  checklist: [
    "Mengusulkan waktu: Wollen wir …? / Hast du um … Zeit? / Wie wäre es um …?",
    "Menanggapi usul: Ja, das passt. / Nein, da kann ich leider nicht, weil … / Da habe ich schon einen Termin.",
    "Menyebut alasan bila menolak, berdasarkan kalender sendiri.",
    "Di akhir ada kesepakatan yang jelas: Also, wir treffen uns am … um … Uhr.",
    ...extra,
  ],
  model,
});

// ================= LESEN =================

// ----- Teil 1: artikel koran pendek, pilihan ganda -----

const artikelCafe =
  "Neues Café am Hafen\nSeit letztem Samstag hat Bremen am Hafen ein neues Café. Es heißt „Café Möwe“ und ist von Dienstag bis Sonntag von 10 bis 18 Uhr geöffnet. Am Montag ist Ruhetag. Die Besitzerin, Lena Kraus, hat früher zwanzig Jahre als Köchin in einem Hotel gearbeitet. Jetzt backt sie jeden Morgen selbst Kuchen. „Am liebsten essen die Gäste meinen Apfelkuchen“, sagt sie. Kinder bekommen am Wochenende ein Eis gratis. Im Sommer kann man auch draußen am Wasser sitzen.";
const artikelRad =
  "Mit dem Fahrrad zur Arbeit – und dafür Geld bekommen\nDie Firma Holzmann in Münster hat eine neue Idee: Alle Mitarbeiter, die mit dem Fahrrad zur Arbeit kommen, bekommen jeden Monat 30 Euro extra. „Wir möchten, dass unsere Mitarbeiter gesund bleiben“, sagt die Chefin Karin Holzmann. Am Anfang haben nur zwölf Kollegen mitgemacht, heute sind es schon fünfzig. Für sie hat die Firma im Keller Duschen und einen großen Raum für die Fahrräder gebaut. Nicht alle finden die Idee gut: Wer weit weg wohnt, muss mit dem Auto oder mit dem Zug fahren und bekommt kein Geld. Die Firma will deshalb im nächsten Jahr auch Bahnfahrer unterstützen.";
const artikelHandy =
  "Mit 78 Jahren zum ersten Mal im Internet\nIn der Stadtbibliothek Kassel lernen ältere Menschen seit Januar, wie man ein Smartphone benutzt. Den Kurs leiten keine Lehrer, sondern Schülerinnen und Schüler vom Schiller-Gymnasium. Sie kommen jeden Mittwochnachmittag nach dem Unterricht in die Bibliothek. Die Idee hatte die 16-jährige Mia Becker: „Meine Großmutter wollte mir immer Nachrichten schicken, aber sie wusste nicht, wie das geht.“ Der Kurs kostet nichts, aber man muss sich vorher anmelden, weil es nur zehn Plätze gibt. Die älteste Teilnehmerin ist 78 Jahre alt. Sie schreibt jetzt jeden Tag ihrer Enkelin in Australien. Weil so viele Leute mitmachen möchten, soll es ab Mai einen zweiten Kurs am Samstag geben.";

const lesen1: Question[] = [
  // Dasar
  choose(L1, 1, { passage: artikelCafe }, "Das Café ist …", ["am Montag geschlossen.", "jeden Tag geöffnet.", "nur am Wochenende geöffnet."], "„Am Montag ist Ruhetag“: hari Senin kafe tutup; buka Selasa sampai Minggu."),
  choose(L1, 1, { passage: artikelCafe }, "Lena Kraus …", ["hat früher als Köchin gearbeitet.", "arbeitet heute in einem Hotel.", "kauft den Kuchen im Supermarkt."], "Ia dulu (früher) dua puluh tahun menjadi koki di hotel; sekarang ia memanggang kue sendiri."),
  choose(L1, 1, { passage: artikelCafe }, "Am Wochenende …", ["bekommen Kinder kostenlos ein Eis.", "gibt es den Apfelkuchen gratis.", "ist das Café länger geöffnet."], "gratis = kostenlos. Yang gratis adalah es krim untuk anak, bukan kue apel."),
  // Menengah
  choose(L1, 2, { passage: artikelRad }, "Was bekommen die Mitarbeiter, die mit dem Fahrrad kommen?", ["jeden Monat 30 Euro mehr", "ein neues Fahrrad", "einen freien Tag im Monat"], "„bekommen jeden Monat 30 Euro extra“: tambahan uang setiap bulan."),
  choose(L1, 2, { passage: artikelRad }, "Wie viele Mitarbeiter machen heute mit?", ["fünfzig", "zwölf", "dreißig"], "Awalnya hanya dua belas (am Anfang), sekarang (heute) sudah lima puluh. Angka 30 adalah jumlah euro."),
  choose(L1, 2, { passage: artikelRad }, "Warum finden manche Mitarbeiter die Idee nicht gut?", ["Sie wohnen weit weg und bekommen kein Geld.", "Es gibt in der Firma keine Duschen.", "Die Firma bezahlt nur die Bahnfahrer."], "Yang rumahnya jauh harus naik mobil atau kereta, jadi tidak dapat uang. Dukungan untuk pengguna kereta baru direncanakan tahun depan."),
  // Mahir
  choose(L1, 3, { passage: artikelHandy }, "Wer unterrichtet im Kurs?", ["Jugendliche von einer Schule", "Lehrer vom Gymnasium", "Mitarbeiter der Bibliothek"], "„keine Lehrer, sondern Schülerinnen und Schüler“: yang mengajar adalah pelajar SMA, bukan guru."),
  choose(L1, 3, { passage: artikelHandy }, "Warum muss man sich anmelden?", ["Es gibt nicht viele Plätze.", "Der Kurs kostet Geld.", "Der Kurs ist nur für Großeltern von Schülern."], "„weil es nur zehn Plätze gibt“: tempatnya hanya sepuluh. Kursusnya justru gratis (kostet nichts)."),
  choose(L1, 3, { passage: artikelHandy }, "Was ist ab Mai neu?", ["Es gibt auch am Samstag einen Kurs.", "Der Kurs ist dann am Vormittag.", "Der Kurs kostet dann Geld."], "„soll es ab Mai einen zweiten Kurs am Samstag geben“: mulai Mei ada kelas kedua hari Sabtu."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Zeitungstext. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 2: papan petunjuk (Wegweiser), lantai mana -----

const wegKaufhaus =
  "Kaufhaus Merkur – Wegweiser\n4. Stock: Restaurant mit Dachterrasse · Kundentoiletten · Kundenservice\n3. Stock: Computer · Handys und Zubehör · Fernseher · Kameras\n2. Stock: Spielwaren · Kindermode · Babyartikel\n1. Stock: Damenmode · Herrenmode · Sportbekleidung\nErdgeschoss: Parfümerie · Taschen · Uhren · Zeitschriften\nUntergeschoss: Lebensmittel · Getränke · Haushaltswaren";
const wegRathaus =
  "Rathaus Neustadt – Wo finde ich was?\n3. Stock: Schulamt (Anmeldung für Schule und Kindergarten) · Kulturamt (Volkshochschule, Musikschule)\n2. Stock: Ausländerbehörde · Jobcenter\n1. Stock: Standesamt (Hochzeit, Geburt) · Stadtkasse\nErdgeschoss: Information · Bürgerbüro (Pass, Personalausweis, Anmeldung der Wohnung) · Fundbüro";
const wegAerztehaus =
  "Ärztehaus am Markt\n5. Stock: Dr. Yilmaz – Kinderärztin · Physiotherapie „Bewegt“ (Krankengymnastik)\n4. Stock: Dr. Hansen – Augenarzt · Optiker Klarblick\n3. Stock: Dr. Wolf – Zahnarzt · Dr. Ernst – Hals, Nase, Ohren\n2. Stock: Dr. Berger – Hautärztin · Labor\n1. Stock: Dr. Lange und Dr. Schmitz – Allgemeinmedizin (Hausärzte)\nErdgeschoss: Apotheke am Markt · Sanitätshaus · Café";

const floor = (level: Lv, passage: string, situation: string, options: string[], key: string, explain: string) =>
  fixed(L2, level, { passage }, `Lesen Sie den Wegweiser. ${situation} In welchen Stock gehen Sie?`, options, key, explain);

const lesen2: Question[] = [
  // Dasar
  floor(1, wegKaufhaus, "Sie möchten für Ihre Tochter (5 Jahre) eine Puppe kaufen.", ["2. Stock", "3. Stock", "anderer Stock"], "2. Stock", "Boneka termasuk mainan (Spielwaren) di lantai 2."),
  floor(1, wegKaufhaus, "Sie brauchen ein neues Ladekabel für Ihr Handy.", ["Erdgeschoss", "3. Stock", "anderer Stock"], "3. Stock", "Kabel pengisi daya termasuk aksesori ponsel (Handys und Zubehör) di lantai 3."),
  floor(1, wegKaufhaus, "Sie haben Hunger und möchten zu Mittag essen.", ["Untergeschoss", "1. Stock", "anderer Stock"], "anderer Stock", "Restoran ada di lantai 4. Di Untergeschoss hanya ada bahan makanan untuk dibeli, bukan tempat makan."),
  // Menengah
  floor(2, wegRathaus, "Sie sind gerade nach Neustadt umgezogen und müssen Ihre neue Wohnung anmelden.", ["Erdgeschoss", "2. Stock", "anderer Stock"], "Erdgeschoss", "Pendaftaran tempat tinggal (Anmeldung der Wohnung) ada di Bürgerbüro, lantai dasar. Ausländerbehörde di lantai 2 bukan untuk itu."),
  floor(2, wegRathaus, "Sie haben gestern im Bus Ihre Tasche verloren.", ["1. Stock", "3. Stock", "anderer Stock"], "anderer Stock", "Barang hilang dicari di Fundbüro, yaitu di lantai dasar (Erdgeschoss)."),
  floor(2, wegRathaus, "Ihr Sohn ist drei Jahre alt. Sie suchen für ihn einen Platz im Kindergarten.", ["1. Stock", "3. Stock", "anderer Stock"], "3. Stock", "Pendaftaran taman kanak-kanak ada di Schulamt, lantai 3. Lantai 1 (Geburt) hanya untuk mencatat kelahiran."),
  // Mahir
  floor(3, wegAerztehaus, "Sie können nicht mehr gut lesen und brauchen vielleicht eine Brille.", ["3. Stock", "4. Stock", "anderer Stock"], "4. Stock", "Untuk kacamata, pergi ke dokter mata (Augenarzt) atau optik, keduanya di lantai 4."),
  floor(3, wegAerztehaus, "Ihr Ohr tut seit drei Tagen weh.", ["3. Stock", "5. Stock", "anderer Stock"], "3. Stock", "Dokter THT (Hals, Nase, Ohren) ada di lantai 3."),
  floor(3, wegAerztehaus, "Sie hatten beim Fußball einen Unfall. Der Arzt hat gesagt, dass Sie jetzt Übungen für Ihr Knie machen sollen.", ["1. Stock", "Erdgeschoss", "anderer Stock"], "anderer Stock", "Latihan untuk lutut dilakukan di fisioterapi (Krankengymnastik), yaitu di lantai 5. Lantai 1 hanya praktik dokter umum (Hausärzte), bukan tempat latihan/terapi."),
];

// ----- Teil 3: email, pilihan ganda -----

const mailKatrin =
  "Liebe Anja,\nwie geht es dir? Ich bin jetzt seit einem Monat in Leipzig. Endlich habe ich eine Wohnung gefunden! Sie hat zwei Zimmer und einen Balkon und ist nicht teuer. Leider liegt sie nicht im Zentrum, ich fahre jeden Tag vierzig Minuten mit der Straßenbahn. Meine neue Arbeit im Krankenhaus gefällt mir gut. Die Kollegen sind sehr nett, aber ich muss oft am Wochenende arbeiten. Am nächsten Samstag habe ich frei. Möchtest du mich besuchen? Du kannst bei mir schlafen. Ruf mich an!\nLiebe Grüße\nKatrin";
const mailDemir =
  "Sehr geehrter Herr Meier,\nvielen Dank für Ihre Nachricht. Leider kann ich am Donnerstag nicht zum Elternabend kommen, weil ich bis 20 Uhr arbeiten muss. Mein Mann ist diese Woche auf einer Dienstreise in Hamburg. Können wir vielleicht nächste Woche telefonieren? Am Montag und am Dienstag habe ich ab 16 Uhr Zeit.\nSie haben auch gefragt, ob ich beim Schulfest helfen kann. Das mache ich gern! Ich kann einen Kuchen backen oder am Nachmittag Getränke verkaufen. Sagen Sie mir einfach, was Sie brauchen.\nViele Grüße\nAyşe Demir";
const mailSchule =
  "Liebe Frau Santoso,\nherzlich willkommen in unserer Sprachschule! Ihr Kurs „Deutsch A2 – Intensiv“ beginnt am Montag, dem 3. März. Bitte kommen Sie am ersten Tag schon um 8.30 Uhr, also eine halbe Stunde vor dem Unterricht, ins Sekretariat im Erdgeschoss. Dort bekommen Sie Ihren Schülerausweis. Bringen Sie dafür bitte ein Foto mit.\nDas Kursbuch müssen Sie nicht kaufen, Sie bekommen es von Ihrer Lehrerin. Sie brauchen nur ein Heft und einen Stift.\nSie haben geschrieben, dass Sie ein Zimmer suchen. Leider haben wir im Moment keine Zimmer bei Gastfamilien frei. Aber im Studentenwohnheim in der Bergstraße ist noch ein Zimmer frei. Wenn Sie es möchten, schreiben Sie uns bitte bis Freitag.\nMit freundlichen Grüßen\nPetra Lang, Sekretariat";

const lesen3: Question[] = [
  // Dasar
  choose(L3, 1, { passage: mailKatrin }, "Katrins Wohnung …", ["liegt nicht im Zentrum.", "ist sehr teuer.", "hat nur ein Zimmer."], "Apartemennya dua kamar dan tidak mahal, tetapi tidak di pusat kota (40 menit naik trem)."),
  choose(L3, 1, { passage: mailKatrin }, "Was schreibt Katrin über ihre Arbeit?", ["Sie muss oft am Wochenende arbeiten.", "Die Kollegen sind nicht freundlich.", "Sie arbeitet in einer Schule."], "„ich muss oft am Wochenende arbeiten“. Rekan kerjanya ramah (nett) dan ia bekerja di rumah sakit."),
  choose(L3, 1, { passage: mailKatrin }, "Katrin möchte, dass Anja …", ["sie am Samstag besucht.", "ihr eine Wohnung sucht.", "in einem Hotel schläft."], "Sabtu depan Katrin libur dan bertanya „Möchtest du mich besuchen?“; Anja boleh menginap di rumahnya."),
  // Menengah
  choose(L3, 2, { passage: mailDemir }, "Warum kommt Frau Demir nicht zum Elternabend?", ["Sie muss arbeiten.", "Sie ist in Hamburg.", "Ihr Mann ist krank."], "„weil ich bis 20 Uhr arbeiten muss“. Yang di Hamburg adalah suaminya, dan ia tidak sakit melainkan dinas."),
  choose(L3, 2, { passage: mailDemir }, "Wann kann Frau Demir mit Herrn Meier telefonieren?", ["am Dienstag um 17 Uhr", "am Donnerstag um 17 Uhr", "am Montag um 10 Uhr"], "Ia bisa Senin dan Selasa mulai pukul 16, jadi Selasa pukul 17 cocok. Senin pukul 10 terlalu pagi."),
  choose(L3, 2, { passage: mailDemir }, "Beim Schulfest …", ["möchte Frau Demir helfen.", "kann Frau Demir nicht kommen.", "verkauft Frau Demir am Vormittag Getränke."], "„Das mache ich gern!“: ia mau membantu. Minuman dijual sore hari (am Nachmittag), bukan pagi."),
  // Mahir
  choose(L3, 3, { passage: mailSchule }, "Um wie viel Uhr beginnt der Unterricht?", ["um 9 Uhr", "um 8.30 Uhr", "um 8 Uhr"], "8.30 adalah setengah jam sebelum pelajaran (eine halbe Stunde vor dem Unterricht), jadi pelajaran mulai pukul 9."),
  choose(L3, 3, { passage: mailSchule }, "Was muss Frau Santoso für den Schülerausweis mitbringen?", ["ein Foto", "das Kursbuch", "ihren Pass"], "„Bringen Sie dafür bitte ein Foto mit.“ Buku kursus diberikan oleh guru, tidak perlu dibeli."),
  choose(L3, 3, { passage: mailSchule }, "Was schreibt die Schule über das Zimmer?", ["Im Studentenwohnheim ist noch ein Zimmer frei.", "Frau Santoso kann bei einer Gastfamilie wohnen.", "Frau Santoso muss bis Montag antworten."], "Kamar di keluarga angkat sedang tidak ada; yang masih kosong di asrama. Batas jawaban hari Jumat."),
].map((q) => ({ ...q, prompt: `Lesen Sie die E-Mail. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 4: iklan untuk orang yang tepat -----

const anzeigenKurse =
  "a) Tanzschule Rhythmus: Salsa und Tango für Paare. Freitags 20–22 Uhr. Anfänger willkommen!\n\nb) Kochkurs „Schnelle Küche“: leckere Gerichte in 30 Minuten. Dienstags 18 Uhr, Volkshochschule, Raum 4.\n\nc) Schwimmen für Kinder (5–8 Jahre): samstags 10 Uhr im Hallenbad Süd. Eltern kommen mit ins Wasser!\n\nd) Gitarre für Anfänger: In zehn Wochen spielen Sie Ihre ersten Lieder! Sonntags 14 Uhr, Musikschule Klang.";
const anzeigenWohnen =
  "a) Schönes Zimmer in einer WG, 15 m², nur für Studentinnen und Studenten, 320 € warm. Im Zentrum, 5 Minuten zur Uni.\n\nb) 3-Zimmer-Wohnung, 85 m², mit Garten, am Stadtrand, sehr ruhig. Kindergarten und Schule in der Nähe. 950 € plus Nebenkosten.\n\nc) 1-Zimmer-Apartment, möbliert, für 3 bis 6 Monate zu vermieten. 550 € warm, direkt am Hauptbahnhof.\n\nd) 2-Zimmer-Wohnung im 4. Stock, kein Aufzug, mit Balkon, 600 € warm. Keine Haustiere!";
const anzeigenJobs =
  "a) Café Sonne sucht eine Aushilfe für das Wochenende (Samstag und Sonntag, 8–14 Uhr). Erfahrung ist nicht nötig, gute Laune schon!\n\nb) Nachhilfelehrer/in für Mathe gesucht! Für einen Schüler der 7. Klasse, zweimal pro Woche am Nachmittag, 15 € pro Stunde.\n\nc) Unser Lieferservice sucht Fahrer/innen mit Führerschein. Abends 18–22 Uhr. Ein eigenes Auto ist nicht nötig, Sie fahren unsere Autos.\n\nd) Wer holt unsere Tochter (6) von Montag bis Freitag um 13 Uhr von der Schule ab? Nur mit Erfahrung mit Kindern.";

const AD = ["a", "b", "c", "d"];
const ADX = ["a", "b", "c", "d", "x"];

const lesen4: Question[] = [
  // Dasar
  fixed(L4, 1, { passage: anzeigenKurse }, "Jana und ihr Freund möchten zusammen tanzen lernen. Welche Anzeige passt?", AD, "a", "Kursus dansa untuk pasangan (für Paare), juga untuk pemula: iklan a."),
  fixed(L4, 1, { passage: anzeigenKurse }, "Tobias hat wenig Zeit. Er möchte lernen, wie man schnell etwas Gutes kocht. Welche Anzeige passt?", AD, "b", "„Schnelle Küche“: masakan enak dalam 30 menit, cocok untuk yang tidak punya banyak waktu."),
  fixed(L4, 1, { passage: anzeigenKurse }, "Frau Klein möchte mit ihrer Tochter (6 Jahre) am Samstag etwas zusammen machen. Welche Anzeige passt?", AD, "c", "Kursus renang anak 5–8 tahun hari Sabtu, dan orang tua ikut masuk ke air."),
  // Menengah
  fixed(L4, 2, { passage: anzeigenWohnen }, "Familie Rossi hat zwei kleine Kinder und sucht eine größere Wohnung. Es soll nicht laut sein. Welche Anzeige passt?", AD, "b", "Apartemen b besar (3 kamar), tenang (sehr ruhig), dekat TK dan sekolah."),
  fixed(L4, 2, { passage: anzeigenWohnen }, "Herr Novak arbeitet ab März für vier Monate in der Stadt. Er hat keine Möbel und fährt oft mit dem Zug. Welche Anzeige passt?", AD, "c", "Apartemen c sudah berperabot (möbliert), disewakan 3–6 bulan, dan dekat stasiun utama."),
  fixed(L4, 2, { passage: anzeigenWohnen }, "Laura studiert Medizin und hat nicht viel Geld. Sie möchte gern mit anderen jungen Leuten zusammenwohnen. Welche Anzeige passt?", AD, "a", "WG = tinggal bersama; kamar a murah dan khusus mahasiswa."),
  // Mahir
  fixed(L4, 3, { passage: anzeigenJobs }, "Jonas studiert Mathematik. Von Montag bis Freitag hat er bis 13 Uhr Vorlesungen. Er sucht einen Job am Nachmittag. Welche Anzeige passt? (x = keine Anzeige passt)", ADX, "b", "Les matematika sore hari cocok untuk mahasiswa matematika. Iklan d tidak cocok karena pukul 13 ia masih kuliah."),
  fixed(L4, 3, { passage: anzeigenJobs }, "Selin arbeitet von Montag bis Freitag in einem Büro. Sie möchte abends noch etwas Geld verdienen, aber sie hat keinen Führerschein. Welche Anzeige passt? (x = keine Anzeige passt)", ADX, "x", "Satu-satunya pekerjaan malam (c) mewajibkan SIM. a pagi di akhir pekan, b dan d siang hari saat ia di kantor. Jadi tidak ada yang cocok."),
  fixed(L4, 3, { passage: anzeigenJobs }, "Herr Brandt ist Rentner und war früher Busfahrer. Er möchte abends ein paar Stunden arbeiten. Sein Auto hat er letztes Jahr verkauft. Welche Anzeige passt? (x = keine Anzeige passt)", ADX, "c", "Ia punya SIM (mantan sopir bus) dan ingin kerja malam. Mobil sendiri tidak diperlukan karena memakai mobil perusahaan."),
];

// ================= HÖREN =================

// ----- Teil 1: teks radio dan pesan telepon, pilihan ganda -----

const hoeren1: Question[] = [
  // Dasar
  choose(H1, 1, { audio: "Hallo, hier ist das Kino Odeon. Heute um zwanzig Uhr zeigen wir den Film „Sommer in Rom“. Karten kosten acht Euro, für Studenten nur sechs Euro. Sie können die Karten auch im Internet kaufen." }, "Wie viel kostet eine Karte für Studenten?", ["6 €", "8 €", "20 €"], "„für Studenten nur sechs Euro“. Delapan euro harga biasa, dua puluh adalah jam tayang."),
  choose(H1, 1, { audio: "Hallo Martin, hier ist Sabine. Ich habe gestern meinen Schlüssel bei dir vergessen. Ich glaube, er liegt in der Küche. Kann ich ihn heute Abend abholen? Ruf mich bitte zurück." }, "Was hat Sabine vergessen?", ["ihren Schlüssel", "ihr Handy", "ihre Tasche"], "„Ich habe … meinen Schlüssel bei dir vergessen“."),
  choose(H1, 1, { audio: "Bei Möbel Krone ist am Samstag großer Sommerverkauf! Alle Sofas und Tische sind zwanzig Prozent billiger. Wir sind von neun bis zwanzig Uhr für Sie da." }, "Was ist am Samstag billiger?", ["Sofas und Tische", "Betten und Schränke", "Lampen"], "„Alle Sofas und Tische sind zwanzig Prozent billiger“."),
  // Menengah
  choose(H1, 2, { audio: "Und nun die Verkehrsmeldungen. Auf der A7 zwischen Kassel und Göttingen gibt es nach einem Unfall acht Kilometer Stau. Fahren Sie bitte über die B3. Auf der A7 müssen Sie etwa eine Stunde warten." }, "Was sollen die Autofahrer machen?", ["über die B3 fahren", "auf der A7 bleiben", "die Polizei anrufen"], "„Fahren Sie bitte über die B3“: pengendara disarankan lewat jalan lain karena macet di A7."),
  choose(H1, 2, { audio: "Guten Tag, Sie sind mit der Praxis Doktor Schäfer verbunden. Unsere Praxis ist vom zwölften bis zum sechsundzwanzigsten August wegen Urlaub geschlossen. In dringenden Fällen gehen Sie bitte zu Doktor Brandt in der Lindenstraße. Ab dem siebenundzwanzigsten August sind wir wieder für Sie da." }, "Was sollen Patienten in dringenden Fällen machen?", ["zu einem anderen Arzt gehen", "am 27. August anrufen", "ins Krankenhaus fahren"], "Dalam keadaan darurat pasien diminta ke dokter lain, Doktor Brandt. Tanggal 27 baru praktiknya buka lagi."),
  choose(H1, 2, { audio: "Am Sonntag ist in der Altstadt wieder Flohmarkt. Von acht bis sechzehn Uhr können Sie alte Bücher, Kleidung und Spielsachen kaufen oder verkaufen. Wer selbst etwas verkaufen möchte, muss sich bis Freitag im Rathaus anmelden. Ein Tisch kostet zehn Euro." }, "Was muss man machen, wenn man etwas verkaufen möchte?", ["sich bis Freitag anmelden", "am Sonntag um acht Uhr ins Rathaus gehen", "einen eigenen Tisch mitbringen"], "Penjual harus mendaftar di balai kota paling lambat hari Jumat; meja disewa seharga sepuluh euro."),
  // Mahir
  choose(H1, 3, { audio: "Hallo Frau Wagner, hier ist Thomas Berg von der Autowerkstatt. Wir haben Ihr Auto angesehen. Die Bremsen müssen wir leider neu machen, und das dauert länger. Sie können das Auto also nicht heute, sondern erst morgen Nachmittag abholen. Wir haben bis achtzehn Uhr geöffnet." }, "Wann kann Frau Wagner ihr Auto abholen?", ["morgen am Nachmittag", "heute bis 18 Uhr", "morgen am Vormittag"], "„nicht heute, sondern erst morgen Nachmittag“. Pukul 18 hanya jam tutup bengkel."),
  choose(H1, 3, { audio: "Eine Nachricht für alle Tierfreunde. Im Zoo Dortmund sind letzte Woche zwei kleine Eisbären zur Welt gekommen. Die Besucher können die Tiere aber noch nicht sehen, weil sie mit ihrer Mutter im Haus bleiben müssen. Der Zoo zeigt die Bären erst im Frühling. Bis dahin gibt es jeden Tag neue Fotos auf der Internetseite des Zoos." }, "Was können die Besucher im Moment machen?", ["Fotos von den Bären im Internet ansehen", "die kleinen Eisbären im Haus besuchen", "die Bären im Garten sehen"], "Beruang baru bisa dilihat musim semi; sampai saat itu hanya ada foto baru setiap hari di situs kebun binatang."),
  choose(H1, 3, { audio: "Achtung, eine Information für Reisende nach München. Der ICE um vierzehn Uhr zwanzig fällt heute leider aus. Sie können mit dem nächsten ICE um fünfzehn Uhr zwanzig fahren. Ihre Fahrkarte gilt auch für diesen Zug. Reisende mit einer Platzreservierung bekommen das Geld für die Reservierung am Schalter zurück." }, "Was bekommen Reisende mit einer Platzreservierung?", ["Geld zurück", "eine neue Fahrkarte", "einen Platz im Zug um 14.20 Uhr"], "Uang reservasi dikembalikan di loket. Tiket lama tetap berlaku, dan kereta 14.20 dibatalkan (fällt aus)."),
].map((q) => ({ ...q, prompt: `Hören Sie den Text. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 2: percakapan, menjodohkan orang/hari dengan kegiatan -----

const gespraechWoche =
  "Frau: Hallo Ben, was machst du diese Woche nach der Arbeit? Mann: Am Montag gehe ich schwimmen, wie immer. Frau: Und am Dienstag? Mann: Am Dienstag besuche ich meine Oma. Sie wohnt jetzt im Altersheim. Frau: Hast du am Mittwoch Zeit? Wir können zusammen ins Kino gehen. Mann: Mittwoch geht leider nicht, da habe ich meinen Englischkurs. Aber am Donnerstag kann ich. Frau: Gut, dann gehen wir am Donnerstag ins Kino.";
const WOCHE = ["schwimmen", "Oma besuchen", "Englischkurs", "Kino", "Fußball spielen", "einkaufen"];

const gespraechFest =
  "Mann: Lena, am Samstag ist doch das Sommerfest im Kurs. Wer macht was? Frau: Also, Paolo wollte zuerst Pizza mitbringen, aber jetzt macht er lieber einen Nudelsalat. Mann: Gut. Und Mei? Frau: Mei bringt die Getränke mit, Saft und Wasser. Sie hat ja ein Auto. Mann: Und Ahmed? Bringt er wieder seinen leckeren Kuchen mit? Frau: Nein, diesmal nicht. Er hat keine Zeit zum Backen. Er bringt seine Lautsprecher mit und macht die Musik. Mann: Super. Dann kaufe ich Brot und Käse.";
const FEST = ["Pizza mitbringen", "Nudelsalat machen", "Getränke mitbringen", "Kuchen backen", "Musik machen", "Brot und Käse kaufen"];

const gespraechUrlaub =
  "Frau: Na, Jan, wie war dein Urlaub in Österreich? Mann: Toll! Am ersten Tag wollten wir wandern, aber es hat den ganzen Tag geregnet. Da sind wir ins Museum gegangen. Frau: Und am zweiten Tag? Mann: Da war das Wetter super. Wir sind mit dem Fahrrad um den See gefahren. Frau: Seid ihr auch geschwommen? Mann: Das wollten wir am dritten Tag, aber das Wasser war zu kalt. Also haben wir eine Schifffahrt gemacht. Am letzten Tag haben wir nur noch Souvenirs gekauft.";
const URLAUB = ["wandern", "ins Museum gehen", "Fahrrad fahren", "schwimmen", "eine Schifffahrt machen", "Souvenirs kaufen"];

const hoeren2: Question[] = [
  // Dasar
  fixed(H2, 1, { audio: gespraechWoche }, "Hören Sie das Gespräch. Was macht Ben am Montag?", WOCHE, "schwimmen", "„Am Montag gehe ich schwimmen, wie immer.“"),
  fixed(H2, 1, { audio: gespraechWoche }, "Hören Sie das Gespräch. Was macht Ben am Dienstag?", WOCHE, "Oma besuchen", "„Am Dienstag besuche ich meine Oma.“"),
  fixed(H2, 1, { audio: gespraechWoche }, "Hören Sie das Gespräch. Was macht Ben am Mittwoch?", WOCHE, "Englischkurs", "Hari Rabu ia ada kursus bahasa Inggris; ke bioskop baru hari Kamis."),
  // Menengah
  fixed(H2, 2, { audio: gespraechFest }, "Hören Sie das Gespräch. Was macht Paolo für das Fest?", FEST, "Nudelsalat machen", "Awalnya ia mau membawa pizza, tetapi sekarang lebih memilih (lieber) membuat salad pasta."),
  fixed(H2, 2, { audio: gespraechFest }, "Hören Sie das Gespräch. Was macht Mei für das Fest?", FEST, "Getränke mitbringen", "Mei membawa minuman (jus dan air) karena ia punya mobil."),
  fixed(H2, 2, { audio: gespraechFest }, "Hören Sie das Gespräch. Was macht Ahmed für das Fest?", FEST, "Musik machen", "Kali ini Ahmed tidak membuat kue; ia membawa pengeras suara dan mengurus musik."),
  // Mahir
  fixed(H2, 3, { audio: gespraechUrlaub }, "Hören Sie das Gespräch. Was hat Jan am ersten Tag gemacht?", URLAUB, "ins Museum gehen", "Mereka ingin mendaki (wollten wandern), tetapi hujan, jadi pergi ke museum."),
  fixed(H2, 3, { audio: gespraechUrlaub }, "Hören Sie das Gespräch. Was hat Jan am zweiten Tag gemacht?", URLAUB, "Fahrrad fahren", "„Wir sind mit dem Fahrrad um den See gefahren.“"),
  fixed(H2, 3, { audio: gespraechUrlaub }, "Hören Sie das Gespräch. Was hat Jan am dritten Tag gemacht?", URLAUB, "eine Schifffahrt machen", "Mereka ingin berenang, tetapi airnya terlalu dingin, jadi naik kapal (Schifffahrt)."),
];

// ----- Teil 3: percakapan pendek, pilihan ganda -----

const hoeren3: Question[] = [
  // Dasar
  choose(H3, 1, { audio: "Mann: Guten Tag, ich hätte gern ein Kilo Tomaten. Frau: Gern. Sonst noch etwas? Mann: Ja, noch zwei Gurken, bitte. Frau: Das macht zusammen drei Euro vierzig." }, "Wie viel bezahlt der Mann?", ["3,40 €", "4,30 €", "3,14 €"], "drei Euro vierzig = 3,40 €."),
  choose(H3, 1, { audio: "Frau: Was hast du am Wochenende gemacht? Mann: Ich habe meine Eltern in Köln besucht. Wir sind zusammen in den Zoo gegangen. Frau: Schön! War das Wetter gut? Mann: Ja, es war warm und sonnig." }, "Wohin ist der Mann mit seinen Eltern gegangen?", ["in den Zoo", "ins Kino", "ins Museum"], "„Wir sind zusammen in den Zoo gegangen.“"),
  choose(H3, 1, { audio: "Mann: Entschuldigung, wo ist hier die Post? Frau: Gehen Sie hier geradeaus bis zur Kirche. Die Post ist direkt neben der Kirche. Mann: Vielen Dank!" }, "Wo ist die Post?", ["neben der Kirche", "hinter der Kirche", "gegenüber vom Bahnhof"], "neben = di samping. „direkt neben der Kirche“."),
  // Menengah
  choose(H3, 2, { audio: "Frau: Ich suche eine Jacke für den Winter. Mann: Wie gefällt Ihnen diese schwarze hier? Frau: Die ist schön, aber zu kurz. Haben Sie die auch länger? Mann: Ja, aber nur in Blau. Frau: Prima, dann nehme ich die blaue." }, "Welche Jacke kauft die Frau?", ["eine lange blaue Jacke", "eine kurze schwarze Jacke", "eine lange schwarze Jacke"], "Jaket hitam terlalu pendek; versi panjangnya hanya ada warna biru, dan itu yang ia ambil."),
  choose(H3, 2, { audio: "Mann: Wie fährst du morgen zum Flughafen? Mit dem Taxi? Frau: Nein, das ist mir zu teuer. Ich wollte mit der S-Bahn fahren, aber die fährt morgen nicht. Mein Bruder bringt mich mit dem Auto hin." }, "Wie kommt die Frau zum Flughafen?", ["mit dem Auto", "mit dem Taxi", "mit der S-Bahn"], "Taksi terlalu mahal, S-Bahn besok tidak beroperasi; kakak/adik laki-lakinya mengantar dengan mobil."),
  choose(H3, 2, { audio: "Frau: Praxis Doktor Lenz, guten Tag. Ihr Termin ist am Dienstag um zehn Uhr, richtig? Mann: Hm, am Dienstagvormittag muss ich arbeiten. Geht es auch später? Frau: Am Dienstag um sechzehn Uhr ist noch etwas frei. Mann: Sehr gut, das passt mir." }, "Wann hat der Mann jetzt den Termin?", ["am Dienstag um 16 Uhr", "am Dienstag um 10 Uhr", "am Donnerstag um 16 Uhr"], "Pukul 10 ia harus bekerja, jadi janji dipindah ke Selasa pukul 16."),
  // Mahir
  choose(H3, 3, { audio: "Mann: Na, wie gefällt dir deine neue Wohnung? Frau: Sie ist größer als die alte und auch billiger. Nur der Weg zur Arbeit ist jetzt länger. Ich brauche fast eine Stunde mit dem Bus. Mann: Oh, das ist nicht so toll." }, "Was ist an der neuen Wohnung nicht so gut?", ["der lange Weg zur Arbeit", "die Miete", "die Größe"], "Apartemen baru lebih besar dan lebih murah; kekurangannya hanya perjalanan ke kantor yang lebih lama."),
  choose(H3, 3, { audio: "Frau: Du siehst aber müde aus. Hast du schlecht geschlafen? Mann: Ja, die Nachbarn haben bis zwei Uhr Party gemacht. Und um sechs hat schon mein Wecker geklingelt. Frau: Oh je. Trink doch noch einen Kaffee." }, "Warum ist der Mann müde?", ["Seine Nachbarn waren laut.", "Er hat bis zwei Uhr gearbeitet.", "Er hat zu viel Kaffee getrunken."], "Tetangganya berpesta sampai pukul dua, jadi ia kurang tidur. Kopi baru ditawarkan sekarang."),
  choose(H3, 3, { audio: "Mann: Wollen wir Paula zum Geburtstag ein Buch schenken? Frau: Ein Buch? Sie liest doch nicht so gern. Mann: Dann vielleicht Blumen? Frau: Hm, die hat sie letztes Jahr schon bekommen. Sie geht so gern ins Theater. Lass uns ihr doch zwei Karten schenken. Mann: Gute Idee, dann kann sie mit ihrem Freund hingehen." }, "Was schenken die beiden Paula?", ["Theaterkarten", "ein Buch", "Blumen"], "Buku ditolak (Paula kurang suka membaca), bunga sudah tahun lalu; mereka sepakat memberi dua tiket teater."),
].map((q) => ({ ...q, prompt: `Hören Sie das Gespräch. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 4: wawancara, Ja/Nein -----

const interviewKochen =
  "Frau: Herzlich willkommen bei unserer Sendung „Mein Hobby“. Heute ist Herr Kowalski bei uns. Herr Kowalski, was ist Ihr Hobby? Mann: Ich koche sehr gern, vor allem italienisch. Frau: Seit wann kochen Sie? Mann: Seit ungefähr zehn Jahren. Früher hat immer meine Frau gekocht. Aber dann hat sie eine neue Stelle bekommen und musste lange arbeiten. Da habe ich angefangen. Frau: Kochen Sie jeden Tag? Mann: Unter der Woche nicht, da habe ich keine Zeit. Aber am Wochenende koche ich immer für die ganze Familie. Frau: Und was essen Ihre Kinder am liebsten? Mann: Pizza! Die machen wir dann zusammen.";
const interviewLand =
  "Mann: Frau Hofmann, Sie haben fünfzehn Jahre in Berlin gewohnt. Warum sind Sie aufs Land gezogen? Frau: Wegen meiner Kinder. In Berlin hatten wir keinen Garten, und die Kinder konnten nicht draußen spielen. Hier haben wir ein Haus mit einem großen Garten. Mann: Und Ihre Arbeit? Frau: Ich bin Grafikerin und arbeite jetzt meistens zu Hause. Nur einmal im Monat fahre ich nach Berlin ins Büro. Mann: Vermissen Sie die Stadt? Frau: Manchmal schon. In Berlin bin ich oft ins Theater gegangen. Das ist jetzt schwieriger, weil der letzte Bus schon um einundzwanzig Uhr fährt.";
const interviewPflege =
  "Frau: Herr Wibowo, Sie kommen aus Indonesien und machen in Hamburg eine Ausbildung als Pfleger. Wie lange sind Sie schon in Deutschland? Mann: Seit eineinhalb Jahren. Vorher habe ich in Jakarta zwei Jahre Deutsch gelernt. Frau: War der Anfang schwer? Mann: Ja, sehr. Im Kurs habe ich alles verstanden, aber im Krankenhaus sprechen die Leute viel schneller. Frau: Und das Wetter? Mann: Das war für mich kein großes Problem. Ich mag den Winter sogar, weil ich in Indonesien nie Schnee gesehen habe. Schwieriger war das Essen. Am Anfang habe ich den Reis sehr vermisst. Frau: Und was möchten Sie nach der Ausbildung machen? Mann: Ich möchte gern noch ein paar Jahre hier arbeiten. Später möchte ich vielleicht in Jakarta eine Pflegeschule eröffnen.";

const hoeren4: Question[] = [
  // Dasar
  jn(1, interviewKochen, "Herr Kowalski kocht gern italienisches Essen.", true, "„Ich koche sehr gern, vor allem italienisch.“"),
  jn(1, interviewKochen, "Herr Kowalski kocht jeden Tag.", false, "Hari kerja (unter der Woche) ia tidak punya waktu; ia memasak hanya di akhir pekan."),
  jn(1, interviewKochen, "Herr Kowalski macht mit seinen Kindern Pizza.", true, "„Pizza! Die machen wir dann zusammen.“"),
  // Menengah
  jn(2, interviewLand, "Frau Hofmann ist wegen ihrer Arbeit aufs Land gezogen.", false, "Alasannya anak-anak (wegen meiner Kinder): di Berlin tidak ada kebun untuk bermain."),
  jn(2, interviewLand, "Frau Hofmann arbeitet meistens zu Hause.", true, "„arbeite jetzt meistens zu Hause“; ke kantor di Berlin hanya sebulan sekali."),
  jn(2, interviewLand, "Ins Theater zu gehen ist für Frau Hofmann jetzt nicht mehr so einfach.", true, "Lebih sulit (schwieriger) karena bus terakhir sudah berangkat pukul 21."),
  // Mahir
  jn(3, interviewPflege, "Herr Wibowo hat schon in Indonesien Deutsch gelernt.", true, "„Vorher habe ich in Jakarta zwei Jahre Deutsch gelernt.“"),
  jn(3, interviewPflege, "Das Wetter war am Anfang das größte Problem für Herrn Wibowo.", false, "Cuaca bukan masalah besar (kein großes Problem); yang lebih sulit adalah makanan dan bahasa yang cepat di rumah sakit."),
  jn(3, interviewPflege, "Herr Wibowo möchte nach der Ausbildung sofort nach Indonesien zurückgehen.", false, "Ia ingin bekerja beberapa tahun lagi di Jerman; baru nanti (später) mungkin membuka sekolah perawat di Jakarta."),
];

// ================= SCHREIBEN =================

// ----- Teil 1: SMS sekitar 20–30 kata -----

const schreiben1: Question[] = [
  // Dasar
  sms(
    1,
    "Sie treffen heute Ihre Freundin Jana im Café, aber Ihr Bus hat Verspätung. Schreiben Sie Jana: Entschuldigen Sie sich. Warum kommen Sie später? Wann sind Sie da?",
    ["meminta maaf", "alasan datang terlambat", "kapan tiba"],
    [],
    "Hallo Jana,\ntut mir leid, ich komme heute später ins Café. Mein Bus hat zwanzig Minuten Verspätung. Ich bin um halb vier da. Bestell dir schon mal einen Kaffee!\nBis gleich\nRina",
  ),
  sms(
    1,
    "Sie möchten am Samstag mit Ihrem Freund Tom ins Schwimmbad gehen. Schreiben Sie Tom: Was möchten Sie machen? Wann und wo treffen Sie sich? Was soll Tom mitbringen?",
    ["apa yang ingin dilakukan", "kapan dan di mana bertemu", "apa yang harus dibawa Tom"],
    ["Perintah informal dengan kata kerja terpisah: Bring bitte … mit."],
    "Hallo Tom,\nhast du am Samstag Zeit? Ich möchte ins Schwimmbad gehen. Wir treffen uns um zehn Uhr am Bahnhof. Bring bitte ein Handtuch und etwas zu trinken mit.\nGruß\nAndi",
  ),
  // Menengah
  sms(
    2,
    "Sie können heute nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Kurskollegin Maria: Warum können Sie nicht kommen? Bitten Sie Maria um die Hausaufgaben. Wann sind Sie wieder im Kurs?",
    ["alasan tidak bisa datang (dengan weil)", "meminta PR", "kapan kembali ke kursus"],
    ["Anak kalimat weil: kata kerja di akhir (…, weil ich Fieber habe)."],
    "Liebe Maria,\nich kann heute leider nicht zum Kurs kommen, weil ich Fieber habe. Kannst du mir bitte die Hausaufgaben schicken? Am Donnerstag bin ich wieder da. Danke!\nSiti",
  ),
  sms(
    2,
    "Sie haben eine neue Wohnung und machen am Freitag eine kleine Party. Schreiben Sie Ihrem Kollegen David: Laden Sie ihn ein. Wann und wo ist die Party? Fragen Sie, was er gern isst.",
    ["mengundang David", "waktu dan alamat pesta", "menanyakan makanan kesukaannya"],
    [],
    "Hallo David,\nich habe jetzt eine neue Wohnung! Am Freitag mache ich eine kleine Party. Kommst du? Ab 19 Uhr in der Lindenstraße 4. Was isst du gern?\nViele Grüße\nBudi",
  ),
  // Mahir
  sms(
    3,
    "Sie wollten morgen mit Ihrer Freundin Lisa joggen. Jetzt hat Ihr Chef gesagt, dass Sie morgen länger arbeiten müssen. Schreiben Sie Lisa: Sagen Sie ab und nennen Sie den Grund. Machen Sie einen neuen Vorschlag. Fragen Sie, ob Lisa dann Zeit hat.",
    ["membatalkan dengan alasan", "usul waktu baru", "menanyakan apakah Lisa bisa"],
    ["Modalverb dengan infinitif di akhir: … weil ich länger arbeiten muss.", "Usul dengan Wollen wir …? atau Hast du … Zeit?"],
    "Hallo Lisa,\nleider kann ich morgen nicht joggen, weil ich länger arbeiten muss. Mein Chef braucht mich. Wollen wir am Samstagvormittag laufen? Hast du da Zeit?\nLiebe Grüße\nDewi",
  ),
  sms(
    3,
    "Sie waren gestern bei Ihrem Freund Max zum Essen. Heute merken Sie, dass Sie Ihren Schal bei ihm vergessen haben. Schreiben Sie Max: Bedanken Sie sich für den Abend. Was haben Sie vergessen und wo ist es vielleicht? Wann können Sie es abholen?",
    ["berterima kasih atas malam itu", "barang yang tertinggal dan kemungkinan letaknya", "kapan bisa mengambilnya"],
    ["Perfekt dipakai benar untuk kemarin: Ich habe … vergessen.", "Kata ganti cocok dengan benda: der Schal → er / ihn."],
    "Hallo Max,\ndanke für den schönen Abend gestern! Das Essen war super. Ich habe meinen Schal bei dir vergessen. Ich glaube, er liegt im Flur. Kann ich ihn morgen abholen?\nGruß\nFajar",
  ),
];

// ----- Teil 2: email sekitar 30–40 kata (bentuk Sie) -----

const schreiben2: Question[] = [
  // Dasar
  mail(
    1,
    "Ihre Deutschlehrerin, Frau Schulz, macht am Freitag mit dem Kurs einen Ausflug ins Museum. Schreiben Sie Frau Schulz: Sie kommen gern mit. Fragen Sie, wann und wo man sich trifft. Fragen Sie, was der Eintritt kostet.",
    ["ikut dengan senang hati", "menanyakan waktu dan tempat bertemu", "menanyakan harga tiket masuk"],
    false,
    [],
    "Liebe Frau Schulz,\nvielen Dank für die Einladung. Ich komme am Freitag gern mit ins Museum. Wann und wo treffen wir uns? Und was kostet der Eintritt? Muss ich das Geld mitbringen?\nViele Grüße\nAyu Lestari",
  ),
  mail(
    1,
    "Die Heizung in Ihrer Wohnung funktioniert nicht. Schreiben Sie dem Hausmeister, Herrn Krüger: Was ist das Problem? Seit wann gibt es das Problem? Wann kann er kommen?",
    ["masalahnya apa", "sejak kapan", "kapan ia bisa datang (sebut kapan Anda di rumah)"],
    true,
    ["seit + Dativ untuk waktu: seit Montag, seit einer Woche."],
    "Sehr geehrter Herr Krüger,\nin meiner Wohnung funktioniert die Heizung nicht. Sie ist seit Montag kaputt und es ist sehr kalt. Können Sie bitte bald kommen? Ich bin jeden Tag ab 16 Uhr zu Hause.\nMit freundlichen Grüßen\nRudi Hartono",
  ),
  // Menengah
  mail(
    2,
    "Sie machen einen Yogakurs am Mittwochabend. Jetzt haben Sie eine neue Arbeit und können mittwochs nicht mehr kommen. Schreiben Sie an die Kursleiterin, Frau Engel: Erklären Sie Ihre Situation. Fragen Sie nach einem anderen Kurs. Fragen Sie, ob Sie Ihr Geld zurückbekommen.",
    ["menjelaskan situasi (pekerjaan baru)", "menanyakan kelas lain", "menanyakan pengembalian uang"],
    false,
    ["Penghubung deshalb dengan kata kerja langsung di belakangnya: Deshalb kann ich …"],
    "Liebe Frau Engel,\nich habe seit Montag eine neue Stelle und muss jetzt mittwochs bis 20 Uhr arbeiten. Deshalb kann ich leider nicht mehr zum Yogakurs kommen. Gibt es auch einen Kurs am Wochenende? Oder bekomme ich mein Geld zurück?\nViele Grüße\nNina Sari",
  ),
  mail(
    2,
    "Ihr Chef, Herr Fischer, fragt: Können Sie am Samstag für einen kranken Kollegen arbeiten? Schreiben Sie Herrn Fischer: Sie können am Samstag nicht. Warum nicht? Wann können Sie arbeiten? Machen Sie einen anderen Vorschlag für Samstag.",
    ["tidak bisa hari Sabtu dengan alasan", "kapan Anda bisa bekerja", "usul lain untuk hari Sabtu"],
    true,
    ["Anak kalimat weil dan dass: kata kerja di akhir."],
    "Sehr geehrter Herr Fischer,\nam Samstag kann ich leider nicht arbeiten, weil meine Schwester heiratet. Aber am Sonntag kann ich gern kommen. Vielleicht hat auch Frau Roth am Samstag Zeit? Sie hat gestern gesagt, dass sie mehr arbeiten möchte.\nMit freundlichen Grüßen\nAnton Wijaya",
  ),
  // Mahir
  mail(
    3,
    "Sie haben in einem Online-Shop eine schwarze Jacke bestellt. Heute ist das Paket gekommen, aber die Jacke ist zu klein und blau. Schreiben Sie an den Kundenservice: Was ist das Problem? Was möchten Sie jetzt? Fragen Sie, wie Sie die Jacke zurückschicken können.",
    ["masalahnya (ukuran dan warna)", "keinginan Anda (tukar atau uang kembali)", "cara mengirim kembali jaket"],
    true,
    ["Komparativ dipakai benar: eine Nummer größer.", "Akhiran kata sifat cocok: eine schwarze Jacke."],
    "Sehr geehrte Damen und Herren,\nheute ist meine Jacke gekommen. Leider ist sie zu klein und sie ist blau, aber ich habe eine schwarze bestellt. Ich möchte die Jacke in Schwarz und eine Nummer größer haben. Wie kann ich sie zurückschicken?\nMit freundlichen Grüßen\nLina Putri",
  ),
  mail(
    3,
    "Ihre Nachbarin, Frau Lehmann, hat Sie gestern zum Kaffee eingeladen. Sie haben das Treffen vergessen und sind nicht gekommen. Schreiben Sie Frau Lehmann: Entschuldigen Sie sich. Erklären Sie, was passiert ist. Laden Sie Frau Lehmann zu sich ein und nennen Sie einen Termin.",
    ["meminta maaf", "menjelaskan apa yang terjadi (Perfekt)", "mengundang balik dengan waktu yang jelas"],
    false,
    ["Perfekt dengan sein untuk gerak: Ich bin nicht gekommen.", "Anak kalimat dass: Es tut mir leid, dass …"],
    "Liebe Frau Lehmann,\nes tut mir sehr leid, dass ich gestern nicht gekommen bin. Ich habe lange gearbeitet und unser Treffen leider vergessen. Darf ich Sie zu mir zum Kaffee einladen? Passt es Ihnen am Sonntag um 15 Uhr?\nViele Grüße\nMaya Kusuma",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: bertanya dan menjawab tentang diri -----

const sprechen1: Question[] = [
  // Dasar
  person(
    1,
    ["Geburtstag", "Wohnort", "Geschwister", "Lieblingsessen"],
    ["Was bist du von Beruf?", "Welche Sprachen sprichst du?"],
    [],
    "Fragen: Wann hast du Geburtstag? Wo wohnst du? Hast du Geschwister? Was isst du am liebsten? Antworten: Ich bin Verkäuferin in einem Supermarkt. Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.",
  ),
  person(
    1,
    ["Hobby", "Sport", "Musik", "Wochenende"],
    ["Wie lange lernst du schon Deutsch?", "Was machst du am Abend?"],
    [],
    "Fragen: Was ist dein Hobby? Machst du gern Sport? Welche Musik hörst du gern? Was machst du am Wochenende? Antworten: Ich lerne seit acht Monaten Deutsch. Am Abend sehe ich fern oder ich telefoniere mit meiner Familie.",
  ),
  // Menengah
  person(
    2,
    ["Schule", "Arbeit", "Deutsch lernen", "Freunde"],
    ["Warum lernst du Deutsch?", "Was hast du gestern gemacht?"],
    ["Perfekt untuk kemarin: Ich habe … gemacht / Ich bin … gegangen.", "Alasan dengan weil atau denn."],
    "Fragen: Auf welche Schule bist du gegangen? Wo arbeitest du? Wie lernst du Deutsch? Triffst du oft deine Freunde? Antworten: Ich lerne Deutsch, weil ich in Deutschland eine Ausbildung machen möchte. Gestern habe ich lange gearbeitet und am Abend bin ich mit meiner Schwester essen gegangen.",
  ),
  person(
    2,
    ["Reisen", "Urlaub", "Lieblingsstadt", "Wetter"],
    ["Wohin bist du im letzten Urlaub gefahren?", "Welche Jahreszeit magst du am liebsten?"],
    ["Perfekt dengan sein untuk perjalanan: Ich bin nach … gefahren / geflogen.", "Superlativ/Komparativ bila perlu: am liebsten, wärmer als …"],
    "Fragen: Reist du gern? Wo machst du am liebsten Urlaub? Was ist deine Lieblingsstadt? Wie ist das Wetter in deiner Stadt? Antworten: Im letzten Urlaub bin ich mit meinen Freunden nach Lombok gefahren. Bei uns gibt es keine vier Jahreszeiten, aber ich mag die Trockenzeit am liebsten, weil es dann nicht so oft regnet.",
  ),
  // Mahir
  person(
    3,
    ["Wohnung", "Nachbarn", "Einkaufen", "Verkehrsmittel"],
    ["Wie kommst du zur Arbeit?", "Warum wohnst du in deiner Stadt?"],
    ["Pertanyaan bervariasi, tidak hanya „Hast du …?“.", "Jawaban 2–3 kalimat dengan weil/denn dan detail (berapa lama, dengan apa)."],
    "Fragen: Wie groß ist deine Wohnung? Kennst du deine Nachbarn gut? Wo kaufst du am liebsten ein? Welches Verkehrsmittel benutzt du am meisten? Antworten: Ich fahre jeden Tag mit dem Motorrad zur Arbeit. Das dauert etwa zwanzig Minuten, mit dem Bus ist es langsamer. Ich wohne in Bandung, weil meine Familie hier lebt und weil das Wetter nicht so heiß ist wie in Jakarta.",
  ),
  person(
    3,
    ["Kindheit", "Lieblingsfach", "Zukunft", "Familie"],
    ["Was wolltest du als Kind werden?", "Was möchtest du in fünf Jahren machen?"],
    ["Präteritum Modalverben dan sein: ich wollte, ich konnte, ich war.", "Rencana masa depan dengan möchte + infinitif di akhir."],
    "Fragen: Wo hast du als Kind gewohnt? Was war in der Schule dein Lieblingsfach? Was möchtest du in der Zukunft machen? Wie groß ist deine Familie? Antworten: Als Kind wollte ich Pilotin werden, weil ich Flugzeuge toll fand. In fünf Jahren möchte ich als Krankenschwester in Deutschland arbeiten.",
  ),
];

// ----- Teil 2: bercerita tentang kehidupan sendiri -----

const sprechen2: Question[] = [
  // Dasar
  life(
    1,
    "Was essen Sie gern?",
    ["Frühstück", "Lieblingsessen", "Restaurant", "?"],
    "Kochen Sie gern?",
    [],
    "Zum Frühstück esse ich meistens Reis mit Ei und ich trinke Tee. Mein Lieblingsessen ist Nasi Goreng. Meine Mutter kocht es sehr gut. Ich gehe nicht oft ins Restaurant, weil es teuer ist. Aber am Wochenende esse ich manchmal mit Freunden Pizza. Ich esse auch sehr gern Obst, zum Beispiel Mango. Prüfer: Kochen Sie gern? Antwort: Ja, ich koche gern, aber nur einfache Gerichte.",
  ),
  life(
    1,
    "Wie lernen Sie Deutsch?",
    ["Kurs", "Hausaufgaben", "Apps und Internet", "?"],
    "Was ist für Sie an Deutsch schwer?",
    ["Menyebut frekuensi: jeden Tag, zweimal pro Woche, manchmal.", "Pertanyaan penguji dijawab dengan alasan (denn/weil)."],
    "Ich lerne seit acht Monaten Deutsch. Ich gehe dreimal pro Woche in einen Kurs. Meine Lehrerin ist sehr nett. Nach dem Kurs mache ich meine Hausaufgaben, meistens am Abend. Ich lerne auch jeden Tag mit einer App neue Wörter. Am Wochenende sehe ich manchmal deutsche Videos im Internet. Prüfer: Was ist für Sie an Deutsch schwer? Antwort: Die Artikel sind schwer, denn ich muss für jedes Wort der, die oder das lernen.",
  ),
  // Menengah
  life(
    2,
    "Wie wohnen Sie?",
    ["Haus oder Wohnung", "Zimmer", "Nachbarn", "?"],
    "Möchten Sie lieber in der Stadt oder auf dem Land wohnen? Warum?",
    ["Preposisi tempat dengan Dativ: in einem Haus, in der Küche, neben dem Bad.", "Pertanyaan penguji dijawab dengan lieber … weil …"],
    "Ich wohne mit meinen Eltern und meinem Bruder in einem Haus in Malang. Das Haus hat drei Schlafzimmer, eine Küche und einen kleinen Garten. Mein Zimmer ist klein, aber hell. Am liebsten bin ich auf dem Balkon. Unsere Nachbarn sind sehr nett. Wir helfen uns oft. In der Nähe gibt es einen Markt und eine Moschee. Prüfer: Stadt oder Land? Antwort: Ich wohne lieber in der Stadt, weil alles näher ist und es mehr Arbeit gibt.",
  ),
  life(
    2,
    "Wie feiern Sie Ihren Geburtstag?",
    ["Gäste", "Essen", "Geschenke", "?"],
    "Was war Ihr schönstes Geschenk?",
    ["Kata kerja dengan Dativ: Meine Freunde schenken mir …", "Pertanyaan penguji dijawab dengan Perfekt atau Präteritum (war)."],
    "Meinen Geburtstag feiere ich meistens zu Hause. Ich lade meine Familie und ein paar Freunde ein. Meine Mutter kocht dann Nasi Kuning, das ist ein typisches Essen für Feste in Indonesien. Es gibt auch einen Kuchen. Meine Freunde schenken mir oft Bücher oder Kleidung. Am Abend singen wir zusammen Karaoke. Prüfer: Was war Ihr schönstes Geschenk? Antwort: Mein schönstes Geschenk war ein Fahrrad. Das habe ich mit zwölf Jahren von meinem Vater bekommen.",
  ),
  // Mahir
  life(
    3,
    "Wie war Ihr letzter Urlaub?",
    ["Wohin?", "Mit wem?", "Wetter", "?"],
    "Wohin möchten Sie im nächsten Urlaub fahren?",
    ["Seluruh cerita memakai Perfekt (haben/sein yang tepat) dan Präteritum war/hatte.", "Urutan waktu jelas: zuerst, dann, danach, am letzten Tag."],
    "Letztes Jahr im Dezember bin ich mit meiner Familie nach Bali geflogen. Wir sind eine Woche geblieben. Das Wetter war meistens schön, aber am Nachmittag hat es oft geregnet. Zuerst haben wir am Strand gewohnt und sind jeden Tag geschwommen. Danach sind wir nach Ubud gefahren und haben Tempel besichtigt. Am besten hat mir ein Tanz am Abend gefallen. Leider war alles sehr teuer. Prüfer: Wohin möchten Sie im nächsten Urlaub fahren? Antwort: Ich möchte gern nach Japan fahren, weil ich das Essen und die Kultur interessant finde.",
  ),
  life(
    3,
    "Wofür benutzen Sie Ihr Handy?",
    ["Freunde und Familie", "Arbeit oder Schule", "Fotos", "?"],
    "Wie viele Stunden am Tag benutzen Sie Ihr Handy? Ist das zu viel?",
    ["Pendapat dengan Ich finde, dass … / Ich glaube, dass …", "Komparativ: mehr als …, weniger als früher."],
    "Ich benutze mein Handy jeden Tag sehr oft. Mit meiner Familie in Medan telefoniere ich jeden Abend, und mit meinen Freunden schreibe ich Nachrichten. Für die Arbeit lese ich E-Mails auf dem Handy. Ich mache auch gern Fotos, vor allem vom Essen und von der Natur. Außerdem lerne ich mit einer App Deutsch. Prüfer: Wie viele Stunden? Antwort: Ich glaube, ich benutze es fünf Stunden am Tag. Das ist mehr als früher, und ich finde, dass es zu viel ist. Am Abend möchte ich es weniger benutzen.",
  ),
];

// ----- Teil 3: merencanakan sesuatu bersama -----

const sprechen3: Question[] = [
  // Dasar
  plan(
    1,
    "Sie möchten am Samstag zusammen eine Stunde Badminton spielen.",
    "Samstag\n8.00–9.30 Frühstück mit der Familie\n10.00–12.00 Fußball mit meinem Sohn\n12.30 Mittagessen\n15.00–16.30 Deutschkurs\n19.00 Kino mit Anna",
    "Samstag\n9.00–11.00 Wohnung putzen\n11.00–13.30 Oma besuchen\n14.00–15.00 Friseur\n17.00–18.00 Yoga\n20.00 Essen bei Freunden",
    [],
    "A: Wann hast du am Samstag Zeit? Wollen wir um zehn Uhr gehen? B: Nein, da kann ich leider nicht, da putze ich die Wohnung. Danach besuche ich meine Oma. Geht es um drei Uhr? A: Um drei habe ich leider Deutschkurs. Der Kurs ist um halb fünf zu Ende. Hast du dann Zeit? B: Nur bis fünf, dann mache ich Yoga. Das ist zu kurz. Aber um sechs habe ich Zeit. A: Um sechs? Ja, das passt. Um sieben gehe ich ins Kino. B: Gut, dann treffen wir uns um sechs Uhr vor der Sporthalle.",
  ),
  plan(
    1,
    "Am Freitagabend ist ein Fest im Deutschkurs. Sie möchten am Freitag zusammen einkaufen gehen und etwas für das Fest kaufen.",
    "Freitag\n7.30–12.00 Arbeit\n12.00–13.00 Mittagspause\n13.00–16.00 Arbeit\n16.30 Zahnarzt\n19.00 Kursfest",
    "Freitag\n8.00–14.00 Arbeit\n14.30–15.30 Kinder von der Schule abholen\n16.00–17.00 frei\n17.00–18.00 Hausaufgaben mit den Kindern\n19.00 Kursfest",
    [],
    "A: Wann können wir am Freitag einkaufen gehen? Hast du in der Mittagspause Zeit, um zwölf? B: Nein, um zwölf arbeite ich noch. Ich arbeite bis vierzehn Uhr, dann hole ich die Kinder ab. Um vier habe ich eine Stunde frei. Geht das? A: Leider nicht, ich arbeite bis vier, und um halb fünf muss ich zum Zahnarzt. B: Und nach dem Zahnarzt? Um sechs? A: Ja, um sechs Uhr kann ich. B: Super, dann treffen wir uns um sechs Uhr am Supermarkt und gehen danach zusammen zum Fest.",
  ),
  // Menengah
  plan(
    2,
    "Ihre Freundin Mira zieht am Sonntag in eine neue Wohnung. Sie möchten ihr zusammen helfen, für mindestens drei Stunden.",
    "Sonntag\nbis 9.00 schlafen\n9.30–11.00 Joggen mit Tom\n13.00 Mittagessen bei meinen Eltern\n18.00 Telefon mit meiner Schwester\n20.00 Film im Fernsehen",
    "Sonntag\n8.00–10.00 Frühstück mit Freunden\n10.30–12.00 frei\n12.00–13.00 frei\n14.00 Fußballspiel von meinem Sohn (bis 16.00)\n19.00 Kochen für die Familie",
    ["Menyebut lamanya bantuan (drei Stunden) dan menghitung bersama.", "Mengusulkan apa yang dibawa atau dilakukan (Kartons, Auto, Getränke)."],
    "A: Wann wollen wir Mira helfen? Am Vormittag gehe ich bis elf Uhr joggen. B: Ich habe um halb elf Zeit, aber um zwei ist das Fußballspiel von meinem Sohn. A: Das ist zu kurz, wir brauchen drei Stunden. Und um eins esse ich bei meinen Eltern. Was machst du nach dem Fußballspiel? B: Ab vier habe ich Zeit, bis sieben. A: Prima, ich kann auch bis sechs Uhr, dann muss ich meine Schwester anrufen. Sagen wir von vier bis sieben? Dann rufe ich meine Schwester später an. B: Gut. Soll ich mit dem Auto kommen? Dann können wir Kartons transportieren. A: Sehr gute Idee! Ich bringe Getränke mit.",
  ),
  plan(
    2,
    "Sie möchten zusammen für die Deutschprüfung lernen. Finden Sie am Mittwoch zwei Stunden Zeit.",
    "Mittwoch\n8.00–13.00 Arbeit im Büro\n13.00–14.00 Mittagessen mit Kollegen\n15.00–16.00 Arzttermin\n18.00–19.30 Fitnessstudio\n20.00 Abendessen",
    "Mittwoch\n9.00–12.00 Deutschkurs\n12.00–14.00 frei\n14.00–17.00 Arbeit im Café\n17.30–18.30 Einkaufen\n19.00 Kino mit Lea",
    ["Membandingkan beberapa kemungkinan dengan früher/später, lieber.", "Menyepakati juga tempat belajar (Bibliothek, Café, zu Hause)."],
    "A: Wann können wir zusammen lernen? Am Vormittag arbeite ich bis eins, danach esse ich mit Kollegen. B: Ich habe von zwölf bis zwei frei, aber dann arbeite ich im Café. A: Hm, das geht nicht. Um drei habe ich einen Arzttermin. Und am Abend? Ich gehe um sechs ins Fitnessstudio, aber das kann ich auch am Donnerstag machen. B: Am Abend gehe ich um sieben ins Kino. Vorher wollte ich einkaufen. Wie wäre es um fünf, nach meiner Arbeit? Einkaufen kann ich auch morgen. A: Um fünf, gut. Dann lernen wir von fünf bis sieben. Wo treffen wir uns? B: Lieber in der Bibliothek, da ist es ruhiger als im Café.",
  ),
  // Mahir
  plan(
    3,
    "Ihr Kollege liegt im Krankenhaus. Sie möchten ihn am Dienstag zusammen besuchen. Die Besuchszeit ist von 14 bis 19 Uhr. Überlegen Sie auch, was Sie mitbringen.",
    "Dienstag\n8.00–15.00 Arbeit\n15.30–16.30 Sohn zum Schwimmkurs bringen\n17.00–18.00 frei\n18.30 Elternabend in der Schule",
    "Dienstag\n10.00–14.00 Arbeit\n14.30–16.00 Deutschkurs\n16.00–17.00 frei\n17.00–17.30 Paket bei der Post abholen\n19.00 Abendessen mit Freunden",
    ["Memperhatikan syarat tambahan (jam besuk) dalam usul.", "Mendiskusikan hadiah: Blumen, Obst, Zeitschriften; dengan alasan (weil er gern liest)."],
    "A: Wann wollen wir Herrn Lang im Krankenhaus besuchen? Ich arbeite bis fünfzehn Uhr. B: Und ich habe bis vier Deutschkurs. Kannst du um vier? A: Leider nicht, da bringe ich meinen Sohn zum Schwimmkurs. Ab fünf habe ich Zeit. B: Um fünf wollte ich ein Paket bei der Post abholen, aber das kann ich auch morgen machen. Treffen wir uns um fünf am Krankenhaus? A: Ja, das passt. Um halb sieben muss ich in der Schule sein, also können wir eine Stunde bleiben. Was bringen wir mit? Blumen? B: Ich glaube, Blumen sind im Krankenhaus nicht so praktisch. Er liest doch gern. Kaufen wir ihm eine Zeitschrift und etwas Obst? A: Gute Idee. Ich kaufe das Obst und du die Zeitschrift.",
  ),
  plan(
    3,
    "Sie möchten mit Ihrer Kursgruppe am Wochenende ein Picknick im Park machen. Planen Sie den Tag und die Uhrzeit und sprechen Sie darüber, wer was mitbringt.",
    "Samstag\n9.00–13.00 Arbeit im Supermarkt\n15.00 Geburtstag von meiner Nichte\nSonntag\n10.00–11.00 frei\n12.00–16.00 frei\n18.00 Besuch von meinen Eltern",
    "Samstag\n10.00–17.00 Umzug von meinem Bruder\nSonntag\n9.00–11.30 Volleyball\n11.30–17.00 frei\n19.00 Konzert",
    ["Membandingkan dua hari dan memberi alasan pilihan (Am Sonntag ist es besser, weil …).", "Membagi tugas: Wer bringt was mit? Ich bringe … mit, kannst du … mitbringen?", "Juga membahas rencana cadangan bila hujan."],
    "A: Wann machen wir das Picknick? Am Samstag arbeite ich bis eins, und um drei habe ich einen Geburtstag. B: Am Samstag kann ich gar nicht, da helfe ich meinem Bruder beim Umzug. Ist Sonntag besser für dich? A: Ja, am Sonntag habe ich von zwölf bis vier Zeit. B: Ich spiele bis halb zwölf Volleyball, danach habe ich frei. Also um zwölf im Stadtpark? A: Perfekt. Ich bringe Brot, Käse und Obst mit. Kannst du Getränke und eine Decke mitbringen? B: Klar. Und was machen wir, wenn es regnet? A: Dann gehen wir ins Café am Park. B: Gut, ich schreibe es gleich in die Gruppe.",
  ),
];

export const goetheA2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...lesen1, ...lesen2, ...lesen3, ...lesen4, ...hoeren1, ...hoeren2, ...hoeren3, ...hoeren4, ...schreiben1, ...schreiben2, ...sprechen1, ...sprechen2, ...sprechen3],
  taskGroups: [
    { name: "Lesen", tasks: [L1, L2, L3, L4] },
    { name: "Hören", tasks: [H1, H2, H3, H4] },
    { name: "Schreiben", tasks: [S1, S2] },
    { name: "Sprechen", tasks: [P1, P2, P3] },
    // Bukan modul resmi Goethe-Zertifikat A2, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama dan latihan tambahan.
    "Teil 2: E-Mail": S2,
    "Teil 1: SMS": S1,
    "Schreiben Teil 1": S1,
    "Schreiben Teil 2": S2,
    "Sprechen Teil 1": P1,
    "Sprechen Teil 2": P2,
    "Sprechen Teil 3": P3,
    // "Lesen": satu iklan dan satu email pilihan ganda; email paling dekat ke Lesen Teil 3.
    Lesen: L3,
    "Lesen Teil 1: Zeitungstext": L1,
    "Lesen Teil 3: E-Mail": L3,
    "Lesen Teil 4: Anzeigen": L4,
    "Hören Teil 1: Radio": H1,
    "Hören Teil 4: Interview": H4,
    "Sprechen Teil 2: Über sich sprechen": P2,
    "Grammatik im Kontext": "Grammatik",
    // "Hören": dua percakapan pendek dengan pilihan ganda, seperti Hören Teil 3.
    Hören: H3,
  },
};
