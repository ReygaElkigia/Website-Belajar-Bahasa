import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat B1, per Teil di keempat modul (Lesen, Hören,
 * Schreiben, Sprechen), bertahap dari Dasar ke Mahir dalam batas tata bahasa B1
 * (Konjunktiv II, Passiv, Relativsätze, obwohl/trotzdem, Infinitiv mit zu).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const L1 = "Lesen Teil 1";
const L2 = "Lesen Teil 2";
const L3 = "Lesen Teil 3";
const L4 = "Lesen Teil 4";
const L5 = "Lesen Teil 5";
const H1 = "Hören Teil 1";
const H2 = "Hören Teil 2";
const H3 = "Hören Teil 3";
const H4 = "Hören Teil 4";
const S1 = "Schreiben Teil 1: Persönliche E-Mail";
const S2 = "Schreiben Teil 2: Forumsbeitrag";
const S3 = "Schreiben Teil 3: Formelle Nachricht";
const P1 = "Sprechen Teil 1: Gemeinsam etwas planen";
const P2 = "Sprechen Teil 2: Präsentation";
const P3 = "Sprechen Teil 3: Über eine Präsentation sprechen";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, prompt: string, opts: string[], explain: string): Question =>
  mc({ task, level, ...ctx, prompt, opts, explain });

/** Pilihan ganda dengan urutan opsi tetap (huruf iklan, peran dalam diskusi); `key` = teks opsi yang benar. */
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

/** Lesen Teil 4: Ja/Nein dengan urutan opsi tetap. */
const jn = (level: Lv, passage: string, prompt: string, ok: boolean, explain: string): Question => ({
  type: "mc",
  task: L4,
  level,
  passage,
  prompt: `Lesen Sie die Leserbriefe. ${prompt}`,
  options: ["Ja", "Nein"],
  answer: ok ? 0 : 1,
  explain,
});

const mail = (level: Lv, situation: string, points: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S1,
  level,
  prompt: `${situation} Schreiben Sie eine E-Mail (circa 80 Wörter). Schreiben Sie etwas zu allen drei Punkten. Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).`,
  minWords: 70,
  maxWords: 110,
  minutes: 20,
  checklist: [
    "Sapaan informal (Liebe … / Lieber …,) dan salam penutup (Viele Grüße / Liebe Grüße + nama).",
    ...points.map((p) => `Poin: ${p}`),
    ...extra,
    "Kalimat disambung dengan penghubung (weil, deshalb, obwohl, trotzdem, außerdem), bukan hanya kalimat pendek berderet.",
    "Bentuk du dipakai konsisten; sekitar 80 kata.",
  ],
  model,
});

const forum = (level: Lv, thema: string, name: string, meinung: string, extra: string[], model: string): Question => ({
  type: "write",
  task: S2,
  level,
  passage: `${name}: »${meinung}«`,
  prompt: `Sie haben im Fernsehen eine Diskussionssendung zum Thema »${thema}« gesehen. Im Online-Gästebuch der Sendung finden Sie die Meinung oben. Schreiben Sie nun Ihre Meinung (circa 80 Wörter).`,
  minWords: 70,
  maxWords: 110,
  minutes: 25,
  checklist: [
    "Pendapat sendiri jelas sejak awal (Ich bin der Meinung, dass … / Ich finde …).",
    "Menanggapi pendapat yang dikutip: setuju sebagian atau tidak setuju, dengan alasan.",
    "Minimal dua alasan, sebaiknya dengan contoh atau pengalaman sendiri.",
    ...extra,
    "Penutup singkat yang merangkum pendapat; sekitar 80 kata. Untuk forum tidak perlu sapaan.",
  ],
  model,
});

const nachricht = (level: Lv, situation: string, points: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S3,
  level,
  prompt: `${situation} Schreiben Sie eine E-Mail (circa 40 Wörter). Vergessen Sie nicht die Anrede und den Gruß am Schluss.`,
  minWords: 35,
  maxWords: 60,
  minutes: 15,
  checklist: [
    "Sapaan formal: Sehr geehrte Frau … / Sehr geehrter Herr … / Sehr geehrte Damen und Herren, (atau Liebe Frau … bila hubungannya akrab tetapi tetap Sie).",
    ...points.map((p) => `Poin: ${p}`),
    ...extra,
    "Bentuk Sie konsisten dan sopan (Könnten Sie …? / Wäre es möglich, …?).",
    "Salam penutup: Mit freundlichen Grüßen + nama lengkap; sekitar 40 kata.",
  ],
  model,
});

const plan = (level: Lv, aufgabe: string, punkte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  passage: `Planungspunkte:\n${punkte.map((p) => `– ${p}`).join("\n")}`,
  prompt: `${aufgabe} Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners / Ihrer Gesprächspartnerin. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.`,
  prepSeconds: 30,
  speakSeconds: 180,
  checklist: [
    "Membuat usul: Wie wäre es, wenn wir …? / Ich schlage vor, dass … / Wir könnten …",
    "Menanggapi usul: Gute Idee! / Das finde ich nicht so gut, weil … / Lieber …, denn …",
    "Membahas semua poin perencanaan, tidak hanya satu atau dua.",
    ...extra,
    "Di akhir ada kesepakatan yang jelas: Also, wir machen es so: …",
  ],
  model,
});

const praes = (level: Lv, thema: string, folien: [string, string, string, string, string], extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  passage: folien.map((f, i) => `Folie ${i + 1}: ${f}`).join("\n"),
  prompt: `Präsentieren Sie das Thema »${thema}«. Folgen Sie den fünf Folien: Thema vorstellen, eigene Erfahrung, Situation in Ihrem Heimatland, Vor- und Nachteile mit Ihrer Meinung, Abschluss und Dank.`,
  prepSeconds: 60,
  speakSeconds: 180,
  checklist: [
    "Kelima folie dibahas berurutan, dengan ungkapan peralihan (Zuerst möchte ich … / Jetzt erzähle ich … / Wie ist das in meinem Heimatland? / Zum Schluss …).",
    "Pengalaman pribadi yang konkret (kapan, di mana, apa yang terjadi), memakai Perfekt/Präteritum.",
    "Kelebihan dan kekurangan, lalu pendapat sendiri dengan alasan (Meiner Meinung nach …, weil …).",
    ...extra,
    "Penutup dan terima kasih: Vielen Dank fürs Zuhören.",
  ],
  model,
});

const feedback = (level: Lv, thema: string, inhalt: string, frage: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: P3,
  level,
  passage: `Präsentation Ihres Partners / Ihrer Partnerin: »${thema}«\n${inhalt}`,
  prompt: `Ihr Partner / Ihre Partnerin hat gerade präsentiert (Zusammenfassung oben). Reagieren Sie auf die Präsentation: Geben Sie eine kurze Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach die Frage zu Ihrer eigenen Präsentation: »${frage}«`,
  prepSeconds: 15,
  speakSeconds: 60,
  checklist: [
    "Berterima kasih dan memberi tanggapan positif yang spesifik (Besonders interessant fand ich …).",
    "Satu pertanyaan yang benar-benar terkait isi presentasi pasangan.",
    "Menjawab pertanyaan untuk presentasi sendiri dengan 2–3 kalimat dan alasan.",
    ...extra,
  ],
  model,
});

// ================= LESEN =================

// ----- Teil 1: blog, richtig/falsch -----

const blogGarten =
  "Hallo zusammen! Seit April habe ich einen kleinen Garten am Stadtrand – einen Schrebergarten, wie man in Deutschland sagt. Eigentlich wollte ich nur ein paar Tomaten pflanzen, aber jetzt wachsen dort auch Kartoffeln, Salat und Erdbeeren. Jeden Samstag fahre ich mit dem Fahrrad hin, das dauert ungefähr zwanzig Minuten. Am Anfang war ich ziemlich unsicher, weil ich keine Ahnung von Gartenarbeit hatte. Zum Glück ist mein Nachbar im Garten nebenan sehr nett: Er ist schon seit dreißig Jahren dabei und hat mir viele Tipps gegeben. Letzte Woche haben wir zusammen ein kleines Fest gefeiert und Kuchen mit meinen eigenen Erdbeeren gegessen. Nur eine Sache nervt mich: Im Garten darf man nicht übernachten. Dabei wäre es so schön, dort einmal unter den Sternen zu schlafen! Eure Paula";
const blogTandem =
  "Seit einem halben Jahr wohne ich in Leipzig und studiere hier Maschinenbau. Mein Deutsch war am Anfang besser, als ich gedacht hatte – in den Vorlesungen habe ich fast alles verstanden. Schwierig war für mich etwas ganz anderes: das Sprechen im Alltag. Beim Bäcker oder in der WG-Küche habe ich mich oft nicht getraut, etwas zu sagen. Dann hat mir eine Freundin von einem Sprachtandem erzählt. Seitdem treffe ich mich jeden Donnerstag mit Jonas, der Indonesisch lernen möchte, weil er nächstes Jahr ein Praktikum in Bandung macht. Wir sprechen eine Stunde Deutsch und eine Stunde Indonesisch. Obwohl wir uns erst seit drei Monaten kennen, sind wir schon richtig gute Freunde geworden. Letztes Wochenende hat er mich sogar seinen Eltern vorgestellt, die in einem kleinen Dorf bei Dresden wohnen. Wenn ihr auch Hemmungen beim Sprechen habt, kann ich euch ein Tandem nur empfehlen! Eure Sari";
const blogHandy =
  "Vor einem Monat habe ich ein Experiment gemacht: eine ganze Woche ohne Smartphone. Meine Kollegen hielten das für eine verrückte Idee, und ehrlich gesagt hatte ich selbst Zweifel. Die ersten beiden Tage waren tatsächlich schwierig. Ständig griff ich in meine Tasche, obwohl das Handy zu Hause in der Schublade lag. Um pünktlich aufzuwachen, musste ich mir einen alten Wecker vom Flohmarkt kaufen. Ab dem dritten Tag wurde es leichter. Ich habe in der Straßenbahn wieder Bücher gelesen und abends besser geschlafen. Nicht alles war positiv: Weil ich keine Nachrichten lesen konnte, habe ich die Geburtstagsfeier einer Freundin verpasst – sie hatte die Einladung nur per Messenger verschickt. Inzwischen benutze ich mein Handy wieder, aber nach 21 Uhr bleibt es ausgeschaltet. Würde ich das Experiment wiederholen? Vielleicht – aber dann würde ich meine Freunde vorher informieren! Euer Daniel";

const lesen1: Question[] = [
  // Dasar
  rf(L1, 1, { passage: blogGarten }, "Paula hat in ihrem Garten nur Tomaten gepflanzt.", false, "Awalnya ia hanya ingin menanam tomat (eigentlich wollte ich nur …), tetapi sekarang ada juga kentang, selada dan stroberi."),
  rf(L1, 1, { passage: blogGarten }, "Paula hatte am Anfang wenig Erfahrung mit Gartenarbeit.", true, "„weil ich keine Ahnung von Gartenarbeit hatte“: ia belum berpengalaman."),
  rf(L1, 1, { passage: blogGarten }, "Paula darf in ihrem Garten übernachten.", false, "„Im Garten darf man nicht übernachten.“ Kalimat dengan wäre hanya keinginan Paula."),
  // Menengah
  rf(L1, 2, { passage: blogTandem }, "Sari hatte in den Vorlesungen große Probleme mit dem Verstehen.", false, "Di kuliah ia hampir mengerti semuanya; yang sulit adalah berbicara sehari-hari."),
  rf(L1, 2, { passage: blogTandem }, "Jonas lernt Indonesisch, weil er bald ein Praktikum in Indonesien macht.", true, "Jonas tahun depan magang di Bandung, jadi ia belajar bahasa Indonesia."),
  rf(L1, 2, { passage: blogTandem }, "Sari hat Jonas’ Eltern in Leipzig kennengelernt.", false, "Orang tua Jonas tinggal di desa kecil dekat Dresden, bukan di Leipzig."),
  // Mahir
  rf(L1, 3, { passage: blogHandy }, "Daniels Kollegen fanden das Experiment von Anfang an gut.", false, "„hielten das für eine verrückte Idee“: rekan kerjanya justru menganggapnya ide gila."),
  rf(L1, 3, { passage: blogHandy }, "Daniel war nicht auf einer Feier, weil er von der Einladung nichts wusste.", true, "Undangan hanya dikirim lewat Messenger dan ia tidak bisa membaca pesan, jadi ia melewatkan pestanya."),
  rf(L1, 3, { passage: blogHandy }, "Heute schaltet Daniel sein Handy am späten Abend aus.", true, "„nach 21 Uhr bleibt es ausgeschaltet“: setelah pukul 21 ponselnya mati."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Blogeintrag. Ist die Aussage richtig oder falsch? ${q.prompt}` }));

// ----- Teil 2: artikel koran, a/b/c -----

const artikelDinge =
  "Bohrmaschine statt Buch: die Bibliothek der Dinge\nIn der Stadtbibliothek Freiburg kann man seit Kurzem nicht nur Bücher ausleihen, sondern auch Dinge für den Alltag: eine Bohrmaschine, ein Zelt, eine Nähmaschine oder sogar ein Raclette-Gerät. „Viele Sachen braucht man nur zwei- oder dreimal im Jahr. Warum sollte jeder sie kaufen?“, fragt Bibliotheksleiterin Petra Haas. Die Ausleihe ist für Bibliothekskunden kostenlos und dauert maximal zwei Wochen. Die meisten Gegenstände wurden von Bürgerinnen und Bürgern gespendet. Besonders beliebt sind im Moment Spiele für Kindergeburtstage und ein Gerät, mit dem man alte Schallplatten digitalisieren kann. Wer etwas zu spät zurückbringt, muss pro Tag einen Euro bezahlen.";
const artikelVierTage =
  "Vier Tage arbeiten, drei Tage frei\nSeit einem Jahr testet die Bäckerei Sommer in Kiel die Vier-Tage-Woche. Die 25 Mitarbeiterinnen und Mitarbeiter arbeiten weiterhin 38 Stunden pro Woche, aber nur an vier Tagen. „Wir hatten große Probleme, neue Leute zu finden“, erklärt Chef Martin Sommer. „Seit wir die Vier-Tage-Woche anbieten, bekommen wir viel mehr Bewerbungen.“ Auch die Zahl der Krankheitstage ist gesunken. Ganz ohne Schwierigkeiten lief der Test aber nicht: Die Arbeitstage sind jetzt fast zehn Stunden lang, und manche älteren Kollegen fanden das am Anfang sehr anstrengend. Für sie wurde deshalb eine Lösung gefunden: Wer möchte, darf weiter an fünf Tagen arbeiten. Ob das Modell auch für andere Betriebe passt, ist noch unklar. Eine Studie der Universität Kiel soll im nächsten Frühjahr Ergebnisse liefern.";
const artikelRetten =
  "Retten statt wegwerfen\nIn Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll, obwohl viele davon noch gut sind. Die Initiative „Teller statt Tonne“ in Augsburg will das ändern. Freiwillige holen abends in Supermärkten und Bäckereien Brot, Obst und Gemüse ab, das nicht verkauft wurde, und bringen es zu sogenannten Fair-Teilern. Das sind öffentliche Kühlschränke und Regale, an denen sich jeder kostenlos bedienen darf – man muss weder bedürftig sein noch sich anmelden. „Uns geht es nicht in erster Linie um Hilfe für arme Menschen, dafür gibt es die Tafeln“, sagt Mitgründerin Elif Arslan. „Wir wollen zeigen, wie viel Essen verschwendet wird.“ Nicht alle Geschäfte machen mit: Einige haben Angst, dass sie verantwortlich gemacht werden, falls jemand krank wird. Ein neues Gesetz, das die Spender schützen soll, wird zurzeit im Bundestag diskutiert.";

const lesen2: Question[] = [
  // Dasar
  choose(L2, 1, { passage: artikelDinge }, "In der Bibliothek der Dinge …", ["kann man Gegenstände für kurze Zeit ausleihen.", "kann man gebrauchte Geräte billig kaufen.", "kann man kaputte Geräte reparieren lassen."], "Barang dipinjam (ausleihen) paling lama dua minggu, gratis; tidak dijual dan tidak diperbaiki."),
  choose(L2, 1, { passage: artikelDinge }, "Woher kommen die meisten Gegenstände?", ["Bürger haben sie der Bibliothek geschenkt.", "Die Bibliothek hat sie neu gekauft.", "Firmen aus Freiburg haben sie verliehen."], "„wurden von Bürgerinnen und Bürgern gespendet“: spenden = menyumbangkan, sama dengan schenken."),
  choose(L2, 1, { passage: artikelDinge }, "Was passiert, wenn man einen Gegenstand zu spät zurückbringt?", ["Man muss eine Gebühr bezahlen.", "Man darf nichts mehr ausleihen.", "Man muss den Gegenstand kaufen."], "Terlambat mengembalikan = bayar satu euro per hari (Gebühr)."),
  // Menengah
  choose(L2, 2, { passage: artikelVierTage }, "Warum hat die Bäckerei die Vier-Tage-Woche eingeführt?", ["Sie hat nur schwer neue Mitarbeiter gefunden.", "Die Mitarbeiter wollten weniger Stunden arbeiten.", "Die Bäckerei hatte zu wenig Kunden."], "Bos mengatakan dulu sulit mencari karyawan baru. Jam kerja tetap 38 jam, jadi bukan soal mengurangi jam."),
  choose(L2, 2, { passage: artikelVierTage }, "Was gilt für manche älteren Mitarbeiter?", ["Sie können weiter an fünf Tagen arbeiten.", "Sie arbeiten nur noch 30 Stunden.", "Sie müssen am Wochenende nicht arbeiten."], "Solusinya: siapa yang mau boleh tetap bekerja lima hari (darf weiter an fünf Tagen arbeiten)."),
  choose(L2, 2, { passage: artikelVierTage }, "Was steht im Text über die Studie?", ["Es gibt noch keine Ergebnisse.", "Sie zeigt, dass das Modell für alle Betriebe passt.", "Sie wurde von der Bäckerei bezahlt."], "Hasil studi baru diharapkan musim semi depan; apakah model ini cocok untuk usaha lain masih belum jelas."),
  // Mahir
  choose(L2, 3, { passage: artikelRetten }, "Wer darf sich an den Fair-Teilern Lebensmittel nehmen?", ["alle Menschen, ohne Anmeldung", "nur Menschen mit wenig Geld", "nur angemeldete Mitglieder"], "„weder bedürftig sein noch sich anmelden“: tidak harus miskin dan tidak perlu mendaftar, jadi semua orang boleh."),
  choose(L2, 3, { passage: artikelRetten }, "Was ist das wichtigste Ziel der Initiative?", ["auf Lebensmittelverschwendung aufmerksam machen", "arme Menschen mit Essen versorgen", "Lebensmittel günstig verkaufen"], "„nicht in erster Linie um Hilfe für arme Menschen … Wir wollen zeigen, wie viel Essen verschwendet wird.“ Bantuan untuk orang miskin adalah tugas Tafeln."),
  choose(L2, 3, { passage: artikelRetten }, "Warum machen manche Geschäfte nicht mit?", ["Sie fürchten Probleme, falls jemand krank wird.", "Sie wollen das Essen lieber selbst verkaufen.", "Ein Gesetz verbietet es ihnen."], "Mereka takut dimintai tanggung jawab bila ada yang sakit. Undang-undangnya baru dibahas dan justru untuk melindungi penyumbang."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Text aus der Zeitung. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: menjodohkan situasi dengan iklan (0 = tidak ada yang cocok) -----

const anzeigenFreizeit =
  "a) Kletterhalle „Steilwand“: Schnupperkurs für Anfänger, Ausrüstung wird gestellt, jeden Samstag 10–13 Uhr.\nb) Chor „Stimmwerk“ sucht neue Sängerinnen und Sänger. Notenkenntnisse nicht nötig. Proben mittwochs um 19.30 Uhr.\nc) Bessere Bilder mit dem Handy! Fotokurs für Smartphone-Fotografen, 3 Abende, VHS Mitte.\nd) Familienwanderung am Sonntag: 8 km durch den Stadtwald, für Kinder ab 6 Jahren, mit Picknick.\ne) Schachclub „Springer“: Spielabend für alle Altersgruppen, donnerstags ab 18 Uhr, Gäste willkommen.\nf) Tanzschule „Rhythmus“: Salsa-Kurs für Singles und Paare, Beginn am 3. März.";
const anzeigenHilfe =
  "a) Umzüge „Schnell & Sicher“: Transporter mit Fahrer, auch am Wochenende, ab 49 € pro Stunde.\nb) Fahrradwerkstatt „Speiche“: Reparatur in 24 Stunden, Abholung und Lieferung im Stadtgebiet kostenlos.\nc) Computerhilfe für Senioren: Wir kommen zu Ihnen nach Hause und erklären Handy, Tablet und Laptop – geduldig und verständlich.\nd) Nachhilfe in Englisch und Französisch, Klasse 5–10, von Lehramtsstudentin, 15 € pro Stunde.\ne) Hundesitter gesucht! Wir suchen eine zuverlässige Person, die unseren Hund an Werktagen mittags ausführt.\nf) Möbel zu verschenken: Sofa, Esstisch und Kleiderschrank, nur für Selbstabholer, Samstag 9–12 Uhr.";
const anzeigenBeruf =
  "a) Pflegeschule am Klinikum: Ausbildung zur Pflegefachkraft, Beginn 1. Oktober. Deutschkenntnisse auf Niveau B2 erforderlich, Vergütung ab dem ersten Monat.\nb) Abendkurs Buchhaltung: berufsbegleitend, zweimal pro Woche 18–21 Uhr, mit IHK-Zertifikat. Teilnahme nur mit abgeschlossener kaufmännischer Ausbildung.\nc) Hotel Seeblick sucht für die Sommersaison (Juni bis September) Servicekräfte. Unterkunft im Personalhaus möglich. Erfahrung in der Gastronomie erwünscht.\nd) Online-Kurs „Deutsch für den Beruf B1–B2“: Lernen Sie, wann Sie wollen – mit wöchentlicher Video-Sprechstunde zu frei wählbaren Zeiten.\ne) Kita „Sonnenschein“ sucht Erzieher/in in Teilzeit (20 Std.), vormittags. Abgeschlossene Ausbildung erforderlich.\nf) Studentenjob: Inventur im Baumarkt, zwei Wochenenden im Januar, 14 € pro Stunde, keine Vorkenntnisse nötig.";

const AD = ["a", "b", "c", "d", "e", "f", "0"];
const ad = (level: Lv, passage: string, situation: string, key: string, explain: string) =>
  fixed(L3, level, { passage }, `Lesen Sie die Anzeigen. Welche Anzeige passt? (0 = keine Anzeige passt) ${situation}`, AD, key, explain);

const lesen3: Question[] = [
  // Dasar
  ad(1, anzeigenFreizeit, "Mia möchte gern in einer Gruppe singen, kann aber keine Noten lesen.", "b", "Paduan suara b mencari penyanyi baru dan tidak perlu bisa membaca not."),
  ad(1, anzeigenFreizeit, "Herr Yilmaz möchte am Wochenende mit seinen Kindern (7 und 9 Jahre) etwas in der Natur unternehmen.", "d", "Jalan kaki keluarga di hutan kota hari Minggu, untuk anak mulai 6 tahun. Panjat tebing (a) di dalam gedung, bukan di alam."),
  ad(1, anzeigenFreizeit, "Lukas möchte schönere Urlaubsfotos machen, hat aber keine teure Kamera.", "c", "Kursus foto c khusus untuk memotret dengan ponsel, jadi tidak perlu kamera mahal."),
  // Menengah
  ad(2, anzeigenHilfe, "Frau Berger ist 74 Jahre alt und hat von ihrem Enkel ein Tablet bekommen. Sie weiß nicht, wie es funktioniert, und geht nicht gern aus dem Haus.", "c", "Bantuan komputer untuk lansia yang datang ke rumah (Wir kommen zu Ihnen nach Hause)."),
  ad(2, anzeigenHilfe, "Tim zieht in seine erste eigene Wohnung. Er hat noch keine Möbel und wenig Geld, aber ein Freund leiht ihm am Samstag sein Auto.", "f", "Perabot f diberikan gratis (zu verschenken) dan harus diambil sendiri hari Sabtu; Tim punya mobil pinjaman."),
  ad(2, anzeigenHilfe, "Familie Kaya sucht für ihre Tochter Nachhilfe in Mathematik.", "0", "Les privat d hanya untuk bahasa Inggris dan Prancis. Tidak ada iklan les matematika, jadi jawabannya 0."),
  // Mahir
  ad(3, anzeigenBeruf, "Ana hat in ihrer Heimat drei Jahre in einem Restaurant gearbeitet. Sie möchte im Sommer in Deutschland jobben und braucht auch ein Zimmer.", "c", "Hotel c mencari pelayan untuk musim panas, pengalaman gastronomi diharapkan, dan ada tempat tinggal (Unterkunft im Personalhaus)."),
  ad(3, anzeigenBeruf, "Herr Osei arbeitet als Lagerarbeiter im Schichtdienst. Für eine bessere Stelle möchte er sein Deutsch verbessern, kann aber nicht regelmäßig zu festen Zeiten in einen Kurs gehen.", "d", "Kursus daring d bisa diikuti kapan saja, cocok untuk kerja sif. Kursus malam b berjadwal tetap dan untuk akuntansi."),
  ad(3, anzeigenBeruf, "Nadia hat ein B1-Zertifikat und möchte im Herbst eine Ausbildung im Gesundheitsbereich beginnen. Sie will nicht warten, bis ihr Deutsch besser ist.", "0", "Sekolah perawat a mensyaratkan B2, padahal Nadia baru B1. Kita e butuh pendidikan yang sudah selesai. Jadi tidak ada yang cocok."),
];

// ----- Teil 4: pendapat pembaca, Ja/Nein -----

const meinungAutofrei =
  "Thema: Sollte es in der Innenstadt mehr autofreie Straßen geben?\nHelga, 63: Seit unsere Fußgängerzone größer ist, gehe ich viel lieber in der Stadt einkaufen. Es ist ruhiger, und man kann draußen im Café sitzen, ohne Abgase zu riechen. Davon brauchen wir mehr!\nTobias, 35: Ich habe ein kleines Geschäft in der Altstadt. Meine Kunden kommen oft vom Land und brauchen ihr Auto. Wenn sie nicht mehr in der Nähe parken können, kaufen sie im Internet. Für mich wäre das eine Katastrophe.\nLeonie, 19: Ich fahre überall mit dem Fahrrad hin, und auf den engen Straßen mit den vielen Autos habe ich oft Angst. Ohne Autos wäre die Innenstadt für Radfahrer viel sicherer.";
const meinungHausaufgaben =
  "Thema: Sollten Hausaufgaben abgeschafft werden?\nMarkus, 44: Mein Sohn sitzt jeden Nachmittag zwei Stunden an seinen Hausaufgaben und hat kaum noch Zeit für Sport oder Freunde. Kinder sollten in der Schule lernen, nicht zu Hause. Ich wäre froh, wenn es keine Hausaufgaben mehr gäbe.\nIngrid, 58, Lehrerin: Ich verstehe die Kritik der Eltern. Trotzdem halte ich Hausaufgaben für wichtig, denn nur wer allein übt, merkt, was er noch nicht verstanden hat. Allerdings sollten es nicht zu viele sein.\nYusuf, 16: Ehrlich gesagt schreiben viele in meiner Klasse die Aufgaben morgens im Bus von anderen ab. Was soll das bringen? Die Zeit könnte man in der Schule viel besser für gemeinsame Projekte nutzen.";
const meinungBargeld =
  "Thema: Brauchen wir in Zukunft noch Bargeld?\nDieter, 71: Man sagt immer, ältere Menschen hätten Angst vor dem Bezahlen mit Karte. Bei mir ist das nicht so: Ich zahle sogar beim Bäcker mit dem Handy. Ehrlich gesagt würde ich Münzen und Scheine keine Sekunde vermissen.\nCarla, 29: Natürlich ist Kartenzahlung bequem. Aber wenn alles digital bezahlt wird, weiß die Bank genau, wo ich was kaufe. Und was passiert bei einem Stromausfall? Ganz auf Bargeld zu verzichten, fände ich gefährlich.\nÖmer, 41: Ich zahle selbst meistens mit Karte. Meinen Kindern gebe ich ihr Taschengeld aber bar, weil sie so viel besser sehen, wie viel sie ausgeben. Scheine und Münzen sollten auf jeden Fall bleiben.";

const lesen4: Question[] = [
  // Dasar
  jn(1, meinungAutofrei, "Ist Helga für mehr autofreie Straßen?", true, "Ia lebih senang berbelanja sejak zona pejalan kaki diperluas: „Davon brauchen wir mehr!“"),
  jn(1, meinungAutofrei, "Ist Tobias für mehr autofreie Straßen?", false, "Pelanggannya butuh mobil; tanpa parkir mereka belanja daring. Baginya itu bencana (Katastrophe)."),
  jn(1, meinungAutofrei, "Ist Leonie für mehr autofreie Straßen?", true, "Tanpa mobil kota lebih aman bagi pesepeda (wäre … viel sicherer)."),
  // Menengah
  jn(2, meinungHausaufgaben, "Ist Markus dafür, die Hausaufgaben abzuschaffen?", true, "„Ich wäre froh, wenn es keine Hausaufgaben mehr gäbe.“"),
  jn(2, meinungHausaufgaben, "Ist Ingrid dafür, die Hausaufgaben abzuschaffen?", false, "Ia memahami kritik, tetapi (trotzdem) menganggap PR penting; hanya jumlahnya jangan terlalu banyak."),
  jn(2, meinungHausaufgaben, "Ist Yusuf dafür, die Hausaufgaben abzuschaffen?", true, "Menurutnya PR tidak berguna karena banyak yang menyontek; waktunya lebih baik untuk proyek di sekolah."),
  // Mahir
  jn(3, meinungBargeld, "Ist Dieter für die Abschaffung des Bargelds?", true, "Kalimat pertama hanya prasangka orang lain (hätten = kata orang). Dieter sendiri tidak akan merindukan uang tunai."),
  jn(3, meinungBargeld, "Ist Carla für die Abschaffung des Bargelds?", false, "Ia mengakui kartu itu praktis, tetapi menghapus uang tunai menurutnya berbahaya (privasi, pemadaman listrik)."),
  jn(3, meinungBargeld, "Ist Ömer für die Abschaffung des Bargelds?", false, "Meski sendiri biasa membayar dengan kartu, ia ingin uang kertas dan koin tetap ada (sollten auf jeden Fall bleiben)."),
];

// ----- Teil 5: aturan dan petunjuk, a/b/c -----

const regelnBad =
  "Badeordnung Hallenbad Nord\n1. Kinder unter 8 Jahren dürfen das Bad nur mit einer erwachsenen Begleitperson besuchen.\n2. Vor dem Schwimmen ist Duschen Pflicht.\n3. Im Schwimmbecken ist Badebekleidung Pflicht; Straßenkleidung ist nicht erlaubt.\n4. Der Sprungturm ist nur geöffnet, wenn eine Aufsicht anwesend ist.\n5. Speisen und Getränke dürfen nur im Bistro verzehrt werden. Glasflaschen sind im ganzen Bad verboten.\n6. Die Badezeit beträgt drei Stunden. Wer länger bleibt, zahlt für jede angefangene Stunde 2 Euro nach.";
const regelnWohnheim =
  "Wohnheim Am Park – Regeln für Küche und Waschraum\n• Die Gemeinschaftsküche wird jeden Freitag von einer Reinigungsfirma geputzt. Das eigene Geschirr muss aber jeder sofort nach dem Essen selbst spülen.\n• Lebensmittel im Kühlschrank bitte mit Namen und Datum beschriften. Lebensmittel ohne Namen werden am Monatsende entsorgt.\n• Die Waschmaschinen können über die App „WashIt“ für maximal zwei Stunden reserviert werden. Wer 15 Minuten nach Beginn seiner Reservierung nicht da ist, verliert sie.\n• Wäsche darf nicht in den Zimmern getrocknet werden, weil sich sonst Schimmel bildet. Bitte nutzen Sie den Trockenraum im Keller.\n• Partys in der Küche müssen drei Tage vorher beim Hausmeister angemeldet werden.";
const regelnVhs =
  "Volkshochschule Rheinstadt – Teilnahmebedingungen (Auszug)\n§ 1 Anmeldung: Anmeldungen sind online, schriftlich oder persönlich möglich. Telefonische Anmeldungen werden nicht angenommen.\n§ 2 Bezahlung: Die Kursgebühr wird zwei Wochen vor Kursbeginn vom Konto abgebucht.\n§ 3 Ermäßigung: Schüler, Studierende und Arbeitslose erhalten 30 % Ermäßigung, sofern sie bei der Anmeldung einen gültigen Nachweis vorlegen. Eine spätere Ermäßigung ist nicht möglich.\n§ 4 Rücktritt: Bis sieben Tage vor Kursbeginn können Sie kostenlos zurücktreten. Danach muss die volle Gebühr bezahlt werden, es sei denn, Sie nennen eine Ersatzperson, die Ihren Platz übernimmt.\n§ 5 Kursausfall: Findet ein Kurs wegen zu geringer Teilnehmerzahl nicht statt, wird die Gebühr vollständig erstattet.";

const lesen5: Question[] = [
  // Dasar
  choose(L5, 1, { passage: regelnBad }, "Ein siebenjähriges Kind …", ["darf nicht allein ins Schwimmbad.", "darf nicht ins Schwimmbecken.", "zahlt keinen Eintritt."], "Aturan 1: anak di bawah 8 tahun hanya boleh datang bersama orang dewasa."),
  choose(L5, 1, { passage: regelnBad }, "Wo darf man essen?", ["nur im Bistro", "überall im Bad", "auf den Liegen am Becken"], "Aturan 5: makanan dan minuman hanya boleh dikonsumsi di bistro."),
  choose(L5, 1, { passage: regelnBad }, "Sie bleiben vier Stunden im Bad. Was müssen Sie tun?", ["2 Euro extra bezahlen", "eine neue Eintrittskarte kaufen", "nichts, das ist im Preis enthalten"], "Waktu berenang tiga jam; satu jam tambahan dikenai biaya 2 euro."),
  // Menengah
  choose(L5, 2, { passage: regelnWohnheim }, "Was müssen die Bewohner in der Küche selbst machen?", ["ihr Geschirr spülen", "jeden Freitag die Küche putzen", "am Monatsende den Kühlschrank leeren"], "Dapur dibersihkan perusahaan kebersihan, tetapi piring sendiri harus dicuci sendiri segera setelah makan."),
  choose(L5, 2, { passage: regelnWohnheim }, "Sie haben die Waschmaschine für 10 Uhr reserviert und kommen um 10.20 Uhr. Was passiert?", ["Ihre Reservierung ist nicht mehr gültig.", "Sie dürfen die Maschine nur noch eine Stunde benutzen.", "Sie müssen dem Hausmeister Bescheid sagen."], "Terlambat lebih dari 15 menit = reservasi hangus (verliert sie)."),
  choose(L5, 2, { passage: regelnWohnheim }, "Wo soll man die Wäsche trocknen?", ["in einem Raum im Keller", "im eigenen Zimmer", "in der Gemeinschaftsküche"], "Menjemur di kamar dilarang karena jamur; gunakan ruang pengering di ruang bawah tanah (Keller)."),
  // Mahir
  choose(L5, 3, { passage: regelnVhs }, "Wie kann man sich nicht anmelden?", ["per Telefon", "im Internet", "mit einem Brief"], "§ 1: pendaftaran lewat telepon tidak diterima. Online (im Internet) dan tertulis (Brief) boleh."),
  choose(L5, 3, { passage: regelnVhs }, "Frau Lin ist arbeitslos. Wann bekommt sie die Ermäßigung?", ["wenn sie den Nachweis gleich bei der Anmeldung vorlegt", "wenn sie den Nachweis bis zum Kursbeginn schickt", "automatisch, auch ohne Nachweis"], "§ 3: bukti harus diserahkan saat mendaftar; potongan harga kemudian tidak mungkin (spätere Ermäßigung ist nicht möglich)."),
  choose(L5, 3, { passage: regelnVhs }, "Herr Brandt kann vier Tage vor Kursbeginn doch nicht teilnehmen. Was kann er tun, damit er die Gebühr nicht bezahlen muss?", ["Eine andere Person übernimmt seinen Platz.", "Er sagt telefonisch ab.", "Er bezahlt nur die Hälfte und kommt später."], "Batas gratis sudah lewat (tujuh hari). Ia hanya bebas biaya bila menyebut pengganti (Ersatzperson)."),
].map((q) => ({ ...q, prompt: `Lesen Sie die Regeln. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ================= HÖREN =================

// ----- Teil 1: pengumuman dan pesan singkat, richtig/falsch + a/b/c -----

const ansageKonzert =
  "Hallo Lisa, hier ist Mona. Du, ich wollte dir nur sagen, dass das Konzert heute Abend leider ausfällt. Der Sänger ist krank geworden. Die Karten können wir aber behalten, das Konzert wird am vierzehnten Mai nachgeholt. Wollen wir trotzdem heute zusammen essen gehen? Ich hätte Lust auf das neue vietnamesische Restaurant am Marktplatz. Ruf mich doch kurz zurück!";
const ansageMarkt =
  "Liebe Kundinnen und Kunden, nur noch heute gibt es alle Obst- und Gemüsesorten aus der Region zum halben Preis. Außerdem möchten wir Sie darauf hinweisen, dass unser Markt ab nächster Woche schon um sieben Uhr öffnet und bis zweiundzwanzig Uhr für Sie da ist.";
const ansageZug =
  "Achtung am Gleis sieben. Der Regionalexpress nach Hannover, planmäßige Abfahrt neun Uhr zwölf, hat heute circa fünfundzwanzig Minuten Verspätung. Grund dafür ist eine Störung an einem Signal. Reisende, die in Hannover den ICE nach Berlin erreichen möchten, nehmen bitte den Intercity um neun Uhr zwanzig von Gleis drei. Ihre Fahrkarte wird in diesem Zug anerkannt.";
const ansageWetter =
  "Und nun das Wetter für morgen. Im Norden bleibt es den ganzen Tag bewölkt, aber trocken. Im Süden scheint am Vormittag die Sonne, am Nachmittag muss man allerdings mit kräftigen Gewittern rechnen. Die Temperaturen liegen zwischen achtzehn und vierundzwanzig Grad. Wer im Süden eine Bergtour plant, sollte also früh losgehen.";
const ansagePraxis =
  "Guten Tag, hier ist die Praxis Doktor Neumann. Ab dem ersten Juli ändern sich unsere Sprechzeiten. Montags und donnerstags sind wir dann auch abends bis neunzehn Uhr für Sie da, dafür bleibt die Praxis mittwochnachmittags geschlossen. Rezepte, die Sie regelmäßig brauchen, können Sie ab sofort auch über unsere Internetseite bestellen und am nächsten Tag abholen. Wenn Sie einen Termin absagen müssen, tun Sie das bitte spätestens vierundzwanzig Stunden vorher, damit andere Patienten den Termin bekommen können.";
const ansageFest =
  "Und hier noch ein Tipp fürs Wochenende. Am Samstag findet im Stadtpark wieder das Fest der Kulturen statt. Über dreißig Vereine stellen Musik, Tänze und Essen aus ihren Heimatländern vor. Der Eintritt ist frei, um eine Spende für das neue Jugendzentrum wird aber gebeten. Weil es in der Nähe kaum Parkplätze gibt, empfehlen die Veranstalter, mit Bus oder Bahn anzureisen. Wer selbst einen Stand anbieten möchte, ist leider zu spät dran, denn die Anmeldung ist bereits geschlossen.";

const RF1 = "Hören Sie den Text. Ist die Aussage richtig oder falsch?";
const ABC1 = "Hören Sie den Text. Wählen Sie die richtige Lösung.";

const hoeren1: Question[] = [
  // Dasar
  rf(H1, 1, { audio: ansageKonzert }, `${RF1} Mona hat die Konzertkarten zurückgegeben.`, false, "Karcisnya tetap disimpan (behalten), karena konser diganti tanggal 14 Mei."),
  choose(H1, 1, { audio: ansageKonzert }, `${ABC1} Was schlägt Mona vor?`, ["heute zusammen essen gehen", "neue Karten kaufen", "am 14. Mai ins Restaurant gehen"], "„Wollen wir trotzdem heute zusammen essen gehen?“ Tanggal 14 Mei adalah jadwal konser pengganti."),
  rf(H1, 1, { audio: ansageMarkt }, `${RF1} Der Supermarkt öffnet ab nächster Woche früher.`, true, "Mulai minggu depan toko buka sudah pukul tujuh (schon um sieben Uhr)."),
  // Menengah
  rf(H1, 2, { audio: ansageZug }, `${RF1} Der Zug nach Hannover fährt heute später ab.`, true, "Kereta terlambat sekitar 25 menit (Verspätung), tidak dibatalkan."),
  choose(H1, 2, { audio: ansageZug }, `${ABC1} Was sollen Reisende nach Berlin tun?`, ["einen anderen Zug von Gleis 3 nehmen", "eine neue Fahrkarte kaufen", "an Gleis 7 auf den Regionalexpress warten"], "Mereka diminta naik Intercity pukul 9.20 dari jalur 3; tiketnya tetap berlaku (wird anerkannt)."),
  choose(H1, 2, { audio: ansageWetter }, `${ABC1} Was wird Wanderern im Süden empfohlen?`, ["früh am Tag zu starten", "die Tour zu verschieben", "warme Kleidung mitzunehmen"], "Sore hari ada badai petir, jadi „sollte also früh losgehen“: berangkat pagi."),
  // Mahir
  rf(H1, 3, { audio: ansagePraxis }, `${RF1} Ab Juli ist die Praxis am Mittwochnachmittag geöffnet.`, false, "Justru sebaliknya: Rabu sore praktik tutup (bleibt … geschlossen); sebagai gantinya Senin dan Kamis buka sampai pukul 19."),
  choose(H1, 3, { audio: ansagePraxis }, `${ABC1} Was kann man jetzt über die Internetseite machen?`, ["Rezepte bestellen", "Termine absagen", "mit dem Arzt sprechen"], "Resep rutin bisa dipesan lewat situs web. Pembatalan janji hanya diminta paling lambat 24 jam sebelumnya, tidak disebut lewat internet."),
  rf(H1, 3, { audio: ansageFest }, `${RF1} Man kann sich noch für einen eigenen Stand anmelden.`, false, "„die Anmeldung ist bereits geschlossen“: pendaftaran stan sudah ditutup."),
];

// ----- Teil 2: tur atau ceramah, a/b/c -----

const fuehrungGarten =
  "Herzlich willkommen im Botanischen Garten! Ich bin Frau Lehmann, und ich begleite Sie heute auf unserem Rundgang. Wir beginnen hier am Eingang mit den Pflanzen aus Europa. Danach gehen wir ins große Tropenhaus. Dort ist es sehr warm und feucht, Sie können Ihre Jacken also gern hier an der Garderobe lassen. Bitte berühren Sie die Pflanzen nicht, denn manche sind giftig. Zum Schluss besuchen wir unseren Kräutergarten. Dort dürfen Sie an den Pflanzen riechen und auch ein paar Blätter probieren. Die Führung dauert ungefähr neunzig Minuten. Im Shop am Ausgang können Sie Samen und kleine Pflanzen kaufen.";
const fuehrungKlinik =
  "Guten Morgen und herzlich willkommen am Klinikum Süd! Ich bin Herr Albrecht aus der Personalabteilung und zeige Ihnen heute, an Ihrem ersten Tag, unser Haus. Wir stehen hier in der Eingangshalle. Links ist die Information. Dort bekommen Sie heute Nachmittag auch Ihren Mitarbeiterausweis. Bitte bringen Sie dafür ein Passfoto mit, falls Sie noch keins abgegeben haben. Ihre Arbeitskleidung holen Sie im Untergeschoss ab, gleich neben den Umkleideräumen. Die Kantine finden Sie im zweiten Stock. Mitarbeiter bekommen dort ein Mittagessen für drei Euro fünfzig. In den ersten drei Wochen arbeitet jeder von Ihnen mit einer erfahrenen Kollegin oder einem erfahrenen Kollegen zusammen. Und noch etwas Wichtiges. Am Freitag findet für alle neuen Auszubildenden ein Erste-Hilfe-Kurs statt. Die Teilnahme ist Pflicht.";
const vortragSchlaf =
  "Guten Abend, meine Damen und Herren, schön, dass Sie zu unserem Vortrag über gesunden Schlaf gekommen sind. Viele Menschen glauben, dass man unbedingt acht Stunden schlafen muss. Das stimmt so nicht. Manche fühlen sich schon nach sechs Stunden fit, andere brauchen neun. Wichtiger als die Zahl ist, dass man regelmäßig zur gleichen Zeit ins Bett geht, auch am Wochenende, obwohl das vielen schwerfällt. Ein häufiger Fehler ist, abends noch lange auf das Handy zu schauen. Das helle Licht sagt dem Körper, dass es noch Tag ist. Besser wäre es, eine Stunde vor dem Schlafen ein Buch zu lesen. Und was ist mit dem Mittagsschlaf? Der ist durchaus gesund, wenn er nicht länger als zwanzig Minuten dauert. Im zweiten Teil des Abends beantworte ich gern Ihre Fragen. Vorher machen wir aber eine kurze Pause, in der Sie sich am Eingang mit Getränken bedienen können.";

const hoeren2: Question[] = [
  // Dasar
  choose(H2, 1, { audio: fuehrungGarten }, "Warum sollen die Besucher ihre Jacken an der Garderobe lassen?", ["Im Tropenhaus ist es sehr warm.", "Jacken sind im Garten verboten.", "Es soll bald regnen."], "Di rumah tropis udaranya panas dan lembap, jadi jaket boleh dititipkan."),
  choose(H2, 1, { audio: fuehrungGarten }, "Wo darf man Pflanzen probieren?", ["im Kräutergarten", "im Tropenhaus", "bei den Pflanzen aus Europa"], "Di kebun rempah boleh mencium dan mencicipi daun. Di bagian lain tanaman tidak boleh disentuh."),
  choose(H2, 1, { audio: fuehrungGarten }, "Was kann man im Shop kaufen?", ["Samen und kleine Pflanzen", "Bücher über Pflanzen", "Getränke und Snacks"], "„Im Shop am Ausgang können Sie Samen und kleine Pflanzen kaufen.“"),
  // Menengah
  choose(H2, 2, { audio: fuehrungKlinik }, "Was brauchen die neuen Auszubildenden für den Mitarbeiterausweis?", ["ein Foto", "ihren Reisepass", "einen Brief der Personalabteilung"], "Untuk kartu karyawan perlu pasfoto (Passfoto), bila belum diserahkan."),
  choose(H2, 2, { audio: fuehrungKlinik }, "Wo bekommen sie ihre Arbeitskleidung?", ["im Untergeschoss", "an der Information", "im zweiten Stock"], "Pakaian kerja diambil di lantai bawah tanah, di samping ruang ganti. Lantai dua adalah kantin."),
  choose(H2, 2, { audio: fuehrungKlinik }, "Was gilt für den Kurs am Freitag?", ["Alle neuen Auszubildenden müssen teilnehmen.", "Man muss sich vorher anmelden.", "Er ist nur für erfahrene Kollegen."], "„Die Teilnahme ist Pflicht“ untuk semua peserta pelatihan baru."),
  // Mahir
  choose(H2, 3, { audio: vortragSchlaf }, "Was sagt die Referentin über die Schlafdauer?", ["Menschen brauchen unterschiedlich viel Schlaf.", "Acht Stunden sind für alle notwendig.", "Sechs Stunden sind immer zu wenig."], "Ada yang cukup enam jam, ada yang perlu sembilan; anggapan delapan jam wajib itu tidak tepat."),
  choose(H2, 3, { audio: vortragSchlaf }, "Was ist laut Vortrag besonders wichtig?", ["jeden Tag zur gleichen Zeit ins Bett gehen", "am Wochenende länger schlafen", "jeden Tag einen langen Mittagsschlaf machen"], "„Wichtiger als die Zahl ist, dass man regelmäßig zur gleichen Zeit ins Bett geht“. Tidur siang hanya sehat bila tidak lebih dari 20 menit."),
  choose(H2, 3, { audio: vortragSchlaf }, "Was passiert als Nächstes?", ["Es gibt eine kurze Pause.", "Die Zuhörer stellen ihre Fragen.", "Der Abend ist zu Ende."], "Sesi tanya jawab baru di bagian kedua; sebelumnya (vorher) ada jeda singkat."),
].map((q) => ({ ...q, prompt: `Hören Sie den Text. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: percakapan, richtig/falsch -----

const gespraechHaltestelle =
  "Frau: Hallo Stefan! Was machst du denn hier an der Bushaltestelle? Du fährst doch sonst immer mit dem Auto. Mann: Hallo Julia! Ja, normalerweise schon. Aber mein Auto ist seit Montag in der Werkstatt. Frau: Oh, was ist denn passiert? Mann: Nichts Schlimmes, nur die Bremsen. Aber ich bekomme es erst am Freitag zurück. Frau: Und wie geht's in deiner neuen Firma? Mann: Sehr gut! Die Kollegen sind wirklich nett, und ich muss nicht mehr so viele Überstunden machen wie früher. Frau: Das freut mich. Du, hast du am Samstag Zeit? Wir grillen bei uns im Garten. Mann: Gern, ich bringe einen Salat mit.";
const gespraechBalkon =
  "Mann: Guten Morgen, Frau Kramer! Haben Sie auch den Zettel im Treppenhaus gesehen? Frau: Meinen Sie den von der Hausverwaltung, wegen der Bauarbeiten? Mann: Genau. Ab Montag werden die Balkone renoviert. Das soll sechs Wochen dauern. Frau: Sechs Wochen! Und in der Zeit dürfen wir die Balkone gar nicht benutzen? Mann: So steht es da. Und morgens wird schon ab sieben Uhr gearbeitet. Frau: Das ist ja früh. Na ja, ich bin sowieso tagsüber im Büro. Aber Sie arbeiten doch zu Hause, oder? Mann: Ja, leider. Ich überlege, ob ich in der Zeit in die Stadtbibliothek gehe. Dort ist es ruhig, und es gibt kostenloses Internet. Frau: Gute Idee. Ach, und meine Tomatenpflanzen? Die stehen alle auf dem Balkon. Mann: Stellen Sie sie doch bei mir in den Garten. Ich wohne ja im Erdgeschoss.";
const gespraechAusland =
  "Frau: Na, Daniel, du siehst so nachdenklich aus. Ist alles in Ordnung? Mann: Ach, ich muss mich bis Ende des Monats entscheiden. Meine Firma hat mir angeboten, für zwei Jahre nach Singapur zu gehen. Frau: Wow, das ist doch toll! Oder freust du dich nicht? Mann: Doch, eigentlich schon. Beruflich wäre das eine große Chance. Aber Lena hat gerade erst eine neue Stelle angefangen, und die möchte sie nicht gleich wieder aufgeben. Frau: Könnte sie nicht dort arbeiten? Mann: Theoretisch ja, aber ohne sehr gutes Englisch wird das schwierig. Und meine Mutter ist seit ihrer Operation auch nicht mehr so fit. Frau: Hm, verstehe. Und wenn du erst mal allein gehst? Zwei Jahre gehen schnell vorbei. Mann: Daran habe ich auch schon gedacht. Wir könnten uns alle drei Monate besuchen. Die Firma würde die Flüge sogar bezahlen. Frau: Na also! Sprich doch heute Abend noch mal mit Lena darüber.";

const hoeren3: Question[] = [
  // Dasar
  rf(H3, 1, { audio: gespraechHaltestelle }, "Stefan fährt normalerweise mit dem Bus zur Arbeit.", false, "Biasanya ia naik mobil; hari ini naik bus karena mobilnya di bengkel."),
  rf(H3, 1, { audio: gespraechHaltestelle }, "Stefan macht in der neuen Firma weniger Überstunden als früher.", true, "„ich muss nicht mehr so viele Überstunden machen wie früher“."),
  rf(H3, 1, { audio: gespraechHaltestelle }, "Stefan bringt am Samstag etwas zu essen mit.", true, "„Gern, ich bringe einen Salat mit.“"),
  // Menengah
  rf(H3, 2, { audio: gespraechBalkon }, "Die Bauarbeiten an den Balkonen dauern sechs Wochen.", true, "„Das soll sechs Wochen dauern.“"),
  rf(H3, 2, { audio: gespraechBalkon }, "Frau Kramer arbeitet zu Hause.", false, "Frau Kramer bekerja di kantor (tagsüber im Büro); yang bekerja di rumah adalah pria itu."),
  rf(H3, 2, { audio: gespraechBalkon }, "Der Mann möchte während der Bauarbeiten in einem Café arbeiten.", false, "Ia berpikir untuk ke perpustakaan kota (Stadtbibliothek) karena tenang dan ada internet gratis."),
  // Mahir
  rf(H3, 3, { audio: gespraechAusland }, "Daniel muss sich bis Ende des Monats entscheiden.", true, "„ich muss mich bis Ende des Monats entscheiden“."),
  rf(H3, 3, { audio: gespraechAusland }, "Daniels Partnerin möchte ihre neue Stelle behalten.", true, "Lena baru mulai kerja dan tidak ingin langsung melepasnya (nicht gleich wieder aufgeben)."),
  rf(H3, 3, { audio: gespraechAusland }, "Daniel müsste die Flüge für die Besuche selbst bezahlen.", false, "„Die Firma würde die Flüge sogar bezahlen.“"),
].map((q) => ({ ...q, prompt: `Hören Sie das Gespräch. Ist die Aussage richtig oder falsch? ${q.prompt}` }));

// ----- Teil 4: diskusi radio, siapa mengatakan apa -----

const WHO = ["Moderator", "Gast 1", "Gast 2"];

const rollenTaschengeld = "Moderator der Sendung „Familie heute“\nGast 1: Frau Brandt, Grundschullehrerin\nGast 2: Herr Okafor, Vater von zwei Kindern";
const diskussionTaschengeld =
  "Moderator: Herzlich willkommen zu unserer Sendung „Familie heute“. Unser Thema ist das Taschengeld. Ab wann sollten Kinder eigenes Geld bekommen? Bei mir im Studio sind Frau Brandt, Grundschullehrerin, und Herr Okafor, Vater von zwei Kindern. Frau Brandt, was meinen Sie? Brandt: Ich finde, Kinder sollten schon ab sechs Jahren ein kleines Taschengeld bekommen. In der Schule merke ich, dass viele Kinder gar nicht wissen, was die Dinge kosten. Mit eigenem Geld lernen sie das am besten. Moderator: Herr Okafor, wie machen Sie das bei Ihren Kindern? Okafor: Meine Tochter ist acht und bekommt jede Woche zwei Euro. Am Anfang hat sie alles sofort für Süßigkeiten ausgegeben. Inzwischen spart sie aber für ein Fahrrad. Moderator: Sollten Kinder für ihr Taschengeld im Haushalt helfen? Okafor: Nein, das finde ich falsch. Im Haushalt helfen alle in der Familie, dafür gibt es kein Geld. Brandt: Da bin ich ganz Ihrer Meinung. Moderator: Ich persönlich habe als Kind übrigens nie Taschengeld bekommen und trotzdem gelernt, mit Geld umzugehen. Okafor: Früher vielleicht. Aber heute ist es einfach viel leichter, Geld auszugeben, vor allem im Internet.";
const rollenFeierabend = "Moderator der Sendung „Arbeit und Leben“\nGast 1: Frau Demir, Personalchefin\nGast 2: Herr Vogel, Krankenpfleger";
const diskussionFeierabend =
  "Moderator: Guten Abend und willkommen bei „Arbeit und Leben“. Heute diskutieren wir die Frage, ob Arbeitnehmer nach Feierabend für ihren Chef erreichbar sein müssen. Meine Gäste sind Frau Demir, Personalchefin in einem großen Unternehmen, und Herr Vogel, Krankenpfleger. Frau Demir, in Ihrer Firma bekommen die Mitarbeiter nach achtzehn Uhr keine E-Mails mehr. Warum? Demir: Wir haben gemerkt, dass viele Kollegen abends noch ihre Mails gelesen haben und sich dann nicht mehr richtig erholen konnten. Seit der Server abends keine Mails mehr weiterleitet, gibt es deutlich weniger Krankmeldungen. Moderator: Herr Vogel, in einem Krankenhaus ist das sicher anders. Vogel: Ja und nein. Während der Schicht muss ich natürlich immer erreichbar sein. Aber was mich wirklich stört, sind die Anrufe an freien Tagen, wenn jemand krank geworden ist und ich einspringen soll. Ich wünschte, ich könnte dann einfach Nein sagen, ohne ein schlechtes Gewissen zu haben. Moderator: Allerdings gibt es auch Menschen, die abends gern noch ein paar Mails beantworten, weil sie dann am nächsten Morgen entspannter anfangen. Demir: Niemand verbietet ihnen das. Wichtig ist nur, dass es freiwillig ist. Vogel: Für mich wäre schon viel gewonnen, wenn es einen festen Plan gäbe, wer an welchem Tag einspringen muss.";
const rollenSonntag = "Moderator der Sendung „Streitfrage“\nGast 1: Frau Hartmann, Inhaberin eines Lebensmittelgeschäfts\nGast 2: Herr Schulze, Gewerkschaft";
const diskussionSonntag =
  "Moderator: Willkommen zu „Streitfrage“. In Deutschland sind die Geschäfte sonntags fast überall geschlossen. Sollte sich das ändern? Darüber diskutiere ich mit Frau Hartmann, Inhaberin eines Lebensmittelgeschäfts, und mit Herrn Schulze von der Gewerkschaft. Frau Hartmann, Sie würden gern sonntags öffnen? Hartmann: Ehrlich gesagt bin ich da hin- und hergerissen. Einerseits verliere ich jeden Sonntag Kunden an die Tankstellen und an den Onlinehandel. Andererseits müsste ich dann Personal finden, das sonntags arbeitet, und das ist schon jetzt kaum möglich. Moderator: Herr Schulze, Ihre Gewerkschaft ist klar dagegen. Schulze: Richtig. Der Sonntag ist für viele Beschäftigte im Handel der einzige Tag, an dem die ganze Familie zusammen ist. Wenn die Geschäfte öffnen, wird dieser Tag zu einem ganz normalen Arbeitstag. Moderator: Aber in vielen anderen Ländern Europas ist sonntags geöffnet, und die Menschen dort scheinen gut damit zu leben. Schulze: Dort werden die Beschäftigten für die Sonntagsarbeit aber oft schlechter bezahlt, als man denkt. Hartmann: Ich könnte mir einen Kompromiss vorstellen, zum Beispiel vier offene Sonntage im Jahr, vor Weihnachten. Das würde vielen kleinen Läden schon helfen. Schulze: Darüber könnte man reden, aber nur, wenn die Mitarbeiter freiwillig kommen.";

const who = (level: Lv, passage: string, audio: string, aussage: string, key: string, explain: string) =>
  fixed(H4, level, { passage, audio }, `Hören Sie die Diskussion. Wer sagt das? ${aussage}`, WHO, key, explain);

const hoeren4: Question[] = [
  // Dasar
  who(1, rollenTaschengeld, diskussionTaschengeld, "Viele Kinder wissen nicht, wie teuer etwas ist.", "Gast 1", "Guru SD Frau Brandt: banyak anak tidak tahu harga barang."),
  who(1, rollenTaschengeld, diskussionTaschengeld, "Mein Kind spart inzwischen für etwas Größeres.", "Gast 2", "Herr Okafor: putrinya kini menabung untuk sepeda."),
  who(1, rollenTaschengeld, diskussionTaschengeld, "Man kann auch ohne Taschengeld lernen, mit Geld umzugehen.", "Moderator", "Moderator bercerita bahwa ia tidak pernah dapat uang saku, tetapi tetap belajar mengelola uang."),
  // Menengah
  who(2, rollenFeierabend, diskussionFeierabend, "Manche Leute arbeiten abends gern noch ein bisschen.", "Moderator", "Moderator yang menyebut ada orang yang senang membalas email malam hari (Allerdings gibt es auch Menschen …)."),
  who(2, rollenFeierabend, diskussionFeierabend, "Es sollte geregelt sein, wer im Notfall für Kollegen arbeiten muss.", "Gast 2", "Herr Vogel ingin ada jadwal tetap siapa yang harus menggantikan (einspringen) pada hari tertentu."),
  who(2, rollenFeierabend, diskussionFeierabend, "Seit einer neuen Regel sind weniger Mitarbeiter krank.", "Gast 1", "Frau Demir: sejak email tidak diteruskan malam hari, laporan sakit jauh berkurang."),
  // Mahir
  who(3, rollenSonntag, diskussionSonntag, "Über offene Sonntage kann man nur sprechen, wenn niemand dazu gezwungen wird.", "Gast 2", "Herr Schulze: „nur, wenn die Mitarbeiter freiwillig kommen“. Frau Hartmann mengusulkan kompromi tanpa syarat itu."),
  who(3, rollenSonntag, diskussionSonntag, "Es ist schon heute schwer, genug Personal zu finden.", "Gast 1", "Frau Hartmann: mencari karyawan untuk hari Minggu „ist schon jetzt kaum möglich“."),
  who(3, rollenSonntag, diskussionSonntag, "In anderen Ländern scheint die Sonntagsöffnung kein Problem zu sein.", "Moderator", "Moderator menyebut negara Eropa lain yang buka hari Minggu dan warganya tampak baik-baik saja."),
];

// ================= SCHREIBEN =================

// ----- Teil 1: email pribadi kepada teman, sekitar 80 kata -----

const schreiben1: Question[] = [
  // Dasar
  mail(
    1,
    "Sie haben letztes Wochenende Ihren Geburtstag gefeiert. Ihr Freund Jonas konnte leider nicht kommen. Schreiben Sie Jonas: Beschreiben Sie, wie Sie gefeiert haben. Was war besonders schön? Machen Sie einen Vorschlag für ein Treffen.",
    ["cara merayakan ulang tahun", "apa yang paling menyenangkan", "usul untuk bertemu"],
    ["Cerita masa lalu dalam Perfekt (Wir haben gegrillt …, Wir sind … gegangen)."],
    "Lieber Jonas,\nschade, dass du am Samstag nicht kommen konntest! Ich habe mit zwölf Freunden in meinem Garten gefeiert. Wir haben gegrillt, Musik gehört und bis Mitternacht getanzt. Besonders schön war die Überraschung von meinen Kollegen: Sie haben mir einen Kuchen in Form eines Fußballs gebacken, weil sie wissen, dass ich ein großer Fan bin. Ich hätte mich sehr gefreut, wenn du auch da gewesen wärst. Wollen wir nächste Woche zusammen nachfeiern? Wie wäre es am Freitagabend in unserem Lieblingscafé? Ich lade dich ein!\nViele Grüße\nRizky",
  ),
  mail(
    1,
    "Ihre Freundin Clara hat Ihnen geschrieben, dass sie Sie im Sommer besuchen möchte. Antworten Sie Clara: Wie finden Sie die Idee? Was können Sie zusammen in Ihrer Stadt unternehmen? Wann passt es Ihnen am besten und warum?",
    ["reaksi atas rencana kunjungan", "kegiatan bersama di kota", "waktu yang paling cocok dan alasannya"],
    ["Usul kegiatan dengan Konjunktiv II: Wir könnten …"],
    "Liebe Clara,\nvielen Dank für deine Nachricht! Ich freue mich riesig, dass du mich im Sommer besuchen möchtest. Wir haben uns ja schon seit zwei Jahren nicht mehr gesehen. In meiner Stadt kann man viel unternehmen: Wir könnten eine Radtour am Fluss machen, durch die Altstadt bummeln oder abends ein Konzert im Park besuchen. Wenn das Wetter schlecht ist, zeige ich dir das neue Museum. Am besten passt es mir im August, weil ich dann zwei Wochen Urlaub habe. Sag mir einfach, wann du kommen möchtest!\nLiebe Grüße\nDewi",
  ),
  // Menengah
  mail(
    2,
    "Sie haben vor einem Monat eine neue Arbeitsstelle angefangen. Schreiben Sie Ihrem Freund Marco: Wie gefällt Ihnen die Arbeit? Wie sind Ihre Kollegen? Was ist anders als bei Ihrer alten Stelle?",
    ["kesan tentang pekerjaan baru", "rekan kerja", "perbedaan dengan pekerjaan lama"],
    ["Perbandingan dengan Komparativ: mehr, länger, besser als …", "Kalimat dengan obwohl atau trotzdem untuk menimbang kelebihan dan kekurangan."],
    "Lieber Marco,\nentschuldige, dass ich mich so lange nicht gemeldet habe. Seit einem Monat arbeite ich als Krankenpfleger im Klinikum Nord, und die Arbeit gefällt mir sehr gut. Meine Kollegen sind total hilfsbereit und haben mir am Anfang viel erklärt. Im Vergleich zu meiner alten Stelle ist vieles anders: Ich verdiene mehr und muss nicht mehr am Wochenende arbeiten. Allerdings ist mein Arbeitsweg jetzt länger, denn ich fahre fast eine Stunde mit der Bahn. Trotzdem bin ich froh, dass ich gewechselt habe. Und wie geht es dir?\nViele Grüße\nAndi",
  ),
  mail(
    2,
    "Ihre Freundin Sophie hat Sie zu ihrer Hochzeit eingeladen, aber Sie können nicht kommen. Schreiben Sie Sophie: Bedanken Sie sich für die Einladung. Erklären Sie, warum Sie nicht kommen können. Machen Sie einen Vorschlag, wie Sie trotzdem zusammen feiern können.",
    ["berterima kasih atas undangan", "alasan tidak bisa datang", "usul merayakan bersama dengan cara lain"],
    ["Menolak dengan sopan: Leider kann ich nicht …, weil … / Das tut mir wirklich leid."],
    "Liebe Sophie,\nherzlichen Dank für die Einladung zu deiner Hochzeit! Ich habe mich sehr darüber gefreut. Leider kann ich am 12. Juni nicht kommen, weil meine Schwester an diesem Wochenende in Indonesien heiratet und ich den Flug schon lange gebucht habe. Das tut mir wirklich leid. Wie wäre es, wenn wir nach meiner Rückkehr zusammen feiern? Ich würde dich und Felix gern zum Essen einladen. Dann kannst du mir auch die Fotos zeigen und alles erzählen. Ich wünsche euch schon jetzt einen wunderschönen Tag!\nAlles Liebe\nMaya",
  ),
  // Mahir
  mail(
    3,
    "Ihr Freund Tim überlegt, ob er ein Jahr im Ausland arbeiten soll, und bittet Sie um Rat. Sie haben selbst schon im Ausland gelebt. Schreiben Sie Tim: Erzählen Sie von Ihren Erfahrungen. Nennen Sie Vor- und Nachteile. Geben Sie ihm einen Rat.",
    ["pengalaman sendiri di luar negeri", "kelebihan dan kekurangan", "nasihat untuk Tim"],
    ["Nasihat dengan Konjunktiv II: An deiner Stelle würde ich … / Du solltest …", "Infinitiv mit zu: Ich habe gelernt, selbstständig zu sein."],
    "Lieber Tim,\ndanke für deine Mail! Du weißt ja, dass ich vor drei Jahren ein Jahr in Wien gearbeitet habe. Das war eine der besten Erfahrungen meines Lebens. Ich habe nicht nur mein Deutsch verbessert, sondern auch gelernt, selbstständig zu sein. Natürlich gab es auch Nachteile: Am Anfang habe ich meine Familie sehr vermisst, und die Wohnungssuche war schwierig und teuer. Trotzdem würde ich es sofort wieder machen. An deiner Stelle würde ich die Chance nutzen. Kümmere dich aber rechtzeitig um eine Wohnung und such dir schnell neue Freunde, zum Beispiel in einem Sportverein.\nViele Grüße\nFajar",
  ),
  mail(
    3,
    "Sie haben sich von Ihrer Freundin Anna eine Kamera geliehen. Leider ist sie kaputtgegangen. Schreiben Sie Anna: Was ist passiert? Entschuldigen Sie sich. Was schlagen Sie vor?",
    ["apa yang terjadi", "permintaan maaf", "usul penyelesaian (perbaikan atau ganti)"],
    ["Passiv untuk proses perbaikan: Sie wird gerade geprüft. / … ob sie repariert werden kann.", "Kalimat syarat dengan falls/wenn."],
    "Liebe Anna,\nich muss dir leider etwas Unangenehmes erzählen. Am Samstag war ich mit deiner Kamera im Zoo. Als ich ein Foto von den Affen machen wollte, hat mich ein Kind angestoßen, und die Kamera ist auf den Boden gefallen. Jetzt lässt sie sich nicht mehr einschalten. Es tut mir wirklich schrecklich leid! Ich habe sie gestern in ein Fotogeschäft gebracht. Dort wird sie gerade geprüft, und in einer Woche weiß ich, ob sie repariert werden kann. Natürlich bezahle ich die Reparatur. Falls das nicht geht, kaufe ich dir eine neue.\nNoch einmal Entschuldigung!\nRani",
  ),
];

// ----- Teil 2: pendapat di forum, sekitar 80 kata -----

const schreiben2: Question[] = [
  // Dasar
  forum(
    1,
    "Selbst kochen oder Essen bestellen?",
    "Lara",
    "Nach der Arbeit bin ich zu müde zum Kochen. Ich bestelle fast jeden Abend Essen, das ist bequem und schmeckt gut.",
    ["Penghubung sederhana namun beragam: denn, weil, außerdem, aber."],
    "Ich kann Lara gut verstehen, denn nach einem langen Arbeitstag hat man oft keine Energie mehr. Trotzdem bin ich anderer Meinung. Ich koche fast jeden Abend selbst, obwohl ich auch Vollzeit arbeite. Das dauert oft nur zwanzig Minuten, zum Beispiel bei Nudeln mit Gemüse. Selbst gekochtes Essen ist gesünder, weil man weiß, was drin ist. Außerdem ist es viel billiger als bestelltes Essen. In Indonesien kocht man in vielen Familien jeden Tag frisch, und das finde ich schön. Ab und zu etwas zu bestellen ist okay, aber nicht jeden Tag.",
  ),
  forum(
    1,
    "Haustiere in der Stadtwohnung – ja oder nein?",
    "Ben",
    "Ein Hund in einer kleinen Wohnung in der Stadt? Das finde ich unfair gegenüber dem Tier.",
    ["Setuju sebagian: Da hat Ben teilweise recht, aber …"],
    "Ich sehe das ähnlich wie Ben, aber nicht ganz. Ein großer Hund braucht viel Platz und Bewegung, deshalb passt er nicht in eine kleine Wohnung. Für andere Tiere ist eine Stadtwohnung aber kein Problem, zum Beispiel für Katzen oder Fische. Meine Nachbarin hat zwei Katzen, und die sind sehr zufrieden. Wichtig ist auch, wie viel Zeit man hat. Wer den ganzen Tag arbeitet, sollte lieber kein Haustier haben, denn die Tiere sind dann allein. Man sollte also vorher genau überlegen, welches Tier zur eigenen Wohnung und zum eigenen Leben passt.",
  ),
  // Menengah
  forum(
    2,
    "Online einkaufen – das Ende der Geschäfte in der Innenstadt?",
    "Monika",
    "Ich kaufe fast alles im Internet. Es ist billiger, und ich muss nicht in volle Geschäfte gehen.",
    ["Akibat yang lebih luas (bagi kota, penjual), tidak hanya keuntungan pribadi."],
    "Monika hat recht, online einkaufen ist bequem und oft billiger. Trotzdem kaufe ich vieles lieber im Geschäft. Kleidung und Schuhe möchte ich vorher anprobieren, sonst muss ich sie wieder zurückschicken, und das nervt. Außerdem finde ich, dass Geschäfte eine Stadt lebendig machen. Wenn alle nur noch im Internet bestellen, gibt es bald nur noch leere Läden in der Innenstadt, und viele Verkäufer würden ihre Arbeit verlieren. Deshalb kaufe ich Bücher und Elektronik manchmal online, aber Lebensmittel und Kleidung fast immer im Laden in meiner Nähe.",
  ),
  forum(
    2,
    "Computerspiele – gefährlich für Kinder?",
    "Henrik",
    "Computerspiele machen Kinder aggressiv und einsam. Ich würde sie für Kinder unter 14 Jahren verbieten.",
    ["Menolak usul larangan dengan sopan dan menawarkan solusi lain (Regeln, Zeitlimit)."],
    "Ein Verbot für Kinder unter 14 Jahren finde ich übertrieben. Es stimmt, dass manche Kinder zu viel spielen und dann keine Zeit mehr für Freunde oder Sport haben. Aber das Problem ist nicht das Spiel selbst, sondern die Zeit. Es gibt auch viele Spiele, bei denen Kinder etwas lernen, zum Beispiel Englisch oder logisches Denken. Mein Neffe spielt oft online mit seinen Freunden, er ist also gar nicht einsam. Meiner Meinung nach sollten die Eltern feste Regeln machen, zum Beispiel eine Stunde pro Tag, und kontrollieren, welche Spiele ihre Kinder spielen.",
  ),
  // Mahir
  forum(
    3,
    "Sollte Fliegen teurer werden?",
    "Jasmin",
    "Wenn Flüge teurer werden, können nur noch reiche Leute in den Urlaub fliegen. Das ist ungerecht.",
    ["Konjunktiv II untuk syarat hipotetis: Wenn das Geld … verwendet würde, hätten …", "Menyebut pengecualian atau kompromi, bukan hanya pro/kontra."],
    "Ich verstehe Jasmins Sorge, trotzdem bin ich dafür, dass Fliegen teurer wird. Flugzeuge schaden dem Klima viel mehr als Züge, und im Moment ist ein Flug nach Paris oft billiger als eine Zugfahrt. Das finde ich absurd. Wenn das Geld aus einer höheren Steuer für günstigere Bahntickets verwendet würde, hätten auch Menschen mit wenig Geld etwas davon. Natürlich gibt es Reisen, bei denen man fliegen muss, zum Beispiel um die Familie in Indonesien zu besuchen. Für solche Fälle könnte es Ausnahmen geben. Kurzstreckenflüge innerhalb Deutschlands braucht man aber wirklich nicht.",
  ),
  forum(
    3,
    "Bus und Bahn kostenlos für alle?",
    "Rolf",
    "Kostenloser Nahverkehr klingt schön, aber am Ende bezahlen wir alle mit höheren Steuern dafür.",
    ["Konjunktiv II: Wenn Busse nichts kosten würden, würden …", "Mengakui argumen lawan lalu membantahnya (Rolf hat in einem Punkt recht: … Trotzdem …)."],
    "Rolf hat in einem Punkt recht: Kostenlos ist der Nahverkehr nie, irgendjemand muss ihn bezahlen. Trotzdem fände ich es eine gute Idee. Wenn Busse und Bahnen nichts kosten würden, würden viel mehr Menschen ihr Auto stehen lassen. Dadurch gäbe es weniger Staus und bessere Luft in den Städten, und davon profitieren alle, auch die Autofahrer. Allerdings reicht es nicht, nur die Tickets abzuschaffen. Bei uns auf dem Land fährt der Bus nur alle zwei Stunden, da hilft auch ein Gratisticket nicht. Zuerst müsste man also mehr Verbindungen schaffen.",
  ),
];

// ----- Teil 3: pesan formal, sekitar 40 kata -----

const schreiben3: Question[] = [
  // Dasar
  nachricht(
    1,
    "Ihr Kursleiter, Herr Meyer, hat den Kurs zu einem Ausflug am Samstag eingeladen. Sie können nicht teilnehmen. Schreiben Sie Herrn Meyer. Entschuldigen Sie sich höflich und nennen Sie den Grund.",
    ["berterima kasih/meminta maaf dengan sopan", "alasan tidak bisa ikut"],
    [],
    "Sehr geehrter Herr Meyer,\nvielen Dank für die Einladung zum Ausflug am Samstag. Leider kann ich nicht teilnehmen, weil meine Eltern an diesem Wochenende aus Indonesien zu Besuch kommen. Das tut mir sehr leid. Ich wünsche Ihnen und der Gruppe viel Spaß!\nMit freundlichen Grüßen\nSiti Rahma",
  ),
  nachricht(
    1,
    "Sie haben morgen einen Termin bei Ihrer Hausärztin, Frau Dr. Lorenz, können aber nicht kommen. Schreiben Sie an die Praxis. Sagen Sie den Termin ab, nennen Sie den Grund und bitten Sie um einen neuen Termin.",
    ["membatalkan janji", "alasan", "meminta janji baru"],
    [],
    "Sehr geehrte Damen und Herren,\nleider kann ich meinen Termin morgen um 9 Uhr bei Frau Dr. Lorenz nicht wahrnehmen, weil ich kurzfristig eine Dienstreise machen muss. Könnten Sie mir bitte einen neuen Termin in der nächsten Woche geben?\nMit freundlichen Grüßen\nBudi Santoso",
  ),
  // Menengah
  nachricht(
    2,
    "Ihre Nachbarin, Frau Schneider, feiert am Samstag ein Gartenfest und hat Sie eingeladen. Sie kommen gern, aber erst später. Schreiben Sie Frau Schneider. Bedanken Sie sich, sagen Sie, wann Sie kommen, und fragen Sie, ob Sie etwas mitbringen sollen.",
    ["berterima kasih", "jam kedatangan dan alasannya", "menawarkan membawa sesuatu"],
    ["Pertanyaan tidak langsung atau sopan: Soll ich … mitbringen? / Darf ich …?"],
    "Liebe Frau Schneider,\nvielen Dank für die Einladung zu Ihrem Gartenfest! Ich komme sehr gern, allerdings erst gegen 18 Uhr, weil ich am Samstag bis 17 Uhr arbeiten muss. Soll ich etwas mitbringen, vielleicht einen Salat oder einen Kuchen?\nViele Grüße\nIhre Lina Wijaya",
  ),
  nachricht(
    2,
    "Sie haben bei einem Online-Shop eine Winterjacke bestellt. Die Jacke ist Ihnen zu klein. Schreiben Sie an den Kundenservice. Bitten Sie um einen Umtausch und fragen Sie, wie das funktioniert.",
    ["masalah dengan barang (data pesanan)", "permintaan tukar ukuran", "pertanyaan prosedur penukaran"],
    ["Menyebut data pesanan (tanggal, nomor pesanan)."],
    "Sehr geehrte Damen und Herren,\nam 3. Mai habe ich bei Ihnen eine Winterjacke in Größe M bestellt (Bestellnummer 48213). Leider ist sie mir zu klein. Ich würde sie gern gegen Größe L umtauschen. Könnten Sie mir bitte mitteilen, wie der Umtausch funktioniert?\nMit freundlichen Grüßen\nArif Nugroho",
  ),
  // Mahir
  nachricht(
    3,
    "Sie besuchen seit letzter Woche einen Kurs an der Volkshochschule. Jetzt wurde der Kurs von Dienstag auf Donnerstag verlegt, aber donnerstags können Sie nicht. Schreiben Sie der Kursleiterin, Frau Wolff. Erklären Sie Ihr Problem und bitten Sie um eine Lösung.",
    ["masalah jadwal dan alasannya", "meminta solusi (kelompok lain atau pengembalian biaya)"],
    ["Passiv untuk perubahan: Der Kurs wurde verlegt.", "Permintaan sopan dengan Konjunktiv II: Könnte ich …? / Wäre es möglich, …?"],
    "Sehr geehrte Frau Wolff,\nich nehme seit letzter Woche an Ihrem Kurs „Deutsch im Beruf“ teil. Leider wurde der Kurs auf Donnerstag verlegt, und donnerstags habe ich Spätschicht. Gibt es vielleicht eine Parallelgruppe an einem anderen Tag, oder könnte ich die Kursgebühr zurückbekommen?\nMit freundlichen Grüßen\nYusuf Hidayat",
  ),
  nachricht(
    3,
    "Ihr Chef, Herr Krause, möchte, dass Sie am nächsten Wochenende an einer Fortbildung teilnehmen. An diesem Wochenende haben Sie aber schon einen wichtigen privaten Termin. Schreiben Sie Herrn Krause. Erklären Sie die Situation und machen Sie einen Vorschlag.",
    ["menjelaskan bentrokan jadwal dengan sopan", "usul alternatif"],
    ["Kalimat relatif: einen Termin, der sich nicht verschieben lässt.", "Nada tetap positif terhadap pelatihan (Ich nehme gern teil, aber …)."],
    "Sehr geehrter Herr Krause,\nvielen Dank, dass ich an der Fortbildung teilnehmen darf. Leider habe ich am nächsten Wochenende bereits einen wichtigen Termin, der sich nicht verschieben lässt: die Hochzeit meines Bruders. Wäre es möglich, dass ich den nächsten Termin im Oktober besuche?\nMit freundlichen Grüßen\nNina Kusuma",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: merencanakan sesuatu bersama -----

const sprechen1: Question[] = [
  // Dasar
  plan(
    1,
    "Eine Freundin aus Ihrem Deutschkurs liegt nach einer Operation im Krankenhaus. Sie möchten sie zusammen besuchen.",
    ["Wann besuchen?", "Was mitbringen?", "Wie hinfahren?", "Wie lange bleiben?"],
    [],
    "A: Hast du gehört, dass Elena im Krankenhaus liegt? Wollen wir sie zusammen besuchen? B: Ja, unbedingt. Wann hast du Zeit? A: Wie wäre es am Mittwochnachmittag? B: Mittwoch geht bei mir leider nicht, da arbeite ich bis sieben. Können wir am Donnerstag gehen? A: Donnerstag passt mir gut. Was bringen wir mit? Blumen? B: Ich glaube, im Krankenhaus sind Blumen nicht so praktisch. Sie liest doch gern. Wir könnten ihr eine Zeitschrift und etwas Obst kaufen. A: Gute Idee! Fahren wir mit dem Bus? B: Ja, die Linie 5 hält direkt vor dem Krankenhaus. A: Und wie lange bleiben wir? B: Nicht zu lange, sie ist bestimmt noch müde. Vielleicht eine Stunde? A: Einverstanden. Also treffen wir uns am Donnerstag um drei an der Bushaltestelle.",
  ),
  plan(
    1,
    "Ihr Deutschkurs möchte einen internationalen Kochabend machen. Jeder bringt ein Gericht aus seinem Land mit. Sie organisieren den Abend zusammen.",
    ["Wann und wo?", "Welche Gerichte?", "Wer kauft Getränke und Teller?", "Musik oder Programm?"],
    [],
    "A: Wo könnten wir den Kochabend machen? Vielleicht bei mir zu Hause? B: Deine Wohnung ist ein bisschen klein für zwanzig Leute. Ich schlage vor, dass wir den Kursraum nehmen. Dort gibt es auch eine Küche. A: Stimmt, das ist besser. Und wann? Freitagabend? B: Ja, Freitag um sieben passt bestimmt allen. A: Was kochen wir beide? Ich könnte Nasi Goreng machen. B: Super! Dann mache ich einen Nachtisch, zum Beispiel Klepon. A: Wer kauft die Getränke und die Teller? B: Das mache ich, ich habe ein Auto. A: Gut. Und ich kümmere mich um die Musik. Jeder kann ein Lied aus seinem Land mitbringen. B: Tolle Idee! Also, Freitag um sieben im Kursraum.",
  ),
  // Menengah
  plan(
    2,
    "Ihr älterer Nachbar, Herr Wagner, hat sich das Bein gebrochen und kann zwei Wochen lang kaum laufen. Planen Sie, wie Sie ihm helfen können.",
    ["Einkaufen", "Hund ausführen", "Fahrt zum Arzt", "Gesellschaft leisten"],
    ["Membagi tugas secara adil sesuai jadwal masing-masing.", "Alasan dengan weil/denn ketika menolak usul."],
    "A: Herr Wagner tut mir so leid. Wie können wir ihm helfen? B: Zuerst braucht er bestimmt jemanden, der für ihn einkauft. Ich könnte das am Montag und Donnerstag machen, da habe ich früher Feierabend. A: Prima. Dann kümmere ich mich um seinen Hund. Ich gehe sowieso jeden Morgen joggen, da kann ich ihn mitnehmen. B: Und abends? A: Abends habe ich manchmal Kurs. Könntest du dann mit dem Hund rausgehen? B: Ja, das geht. Er muss nächsten Dienstag auch zum Arzt. Wer fährt ihn hin? A: Ich habe leider kein Auto. Wäre es nicht besser, ein Taxi zu bestellen? B: Ich kann ihn fahren, ich nehme mir den Vormittag frei. A: Danke! Und vielleicht sollten wir ihn auch einfach mal besuchen, damit er sich nicht so allein fühlt. B: Unbedingt. Am Sonntag könnten wir zusammen mit ihm Kaffee trinken.",
  ),
  plan(
    2,
    "Ihre Abteilung macht im Juni einen Betriebsausflug. Ihr Chef hat Sie beide gebeten, den Tag zu planen.",
    ["Ziel", "Verkehrsmittel", "Programm", "Kosten"],
    ["Membandingkan dua usul (… ist billiger / interessanter als …).", "Mempertimbangkan kebutuhan semua rekan kerja."],
    "A: Wohin könnten wir fahren? Ich hätte Lust auf eine Wanderung in den Bergen. B: Hm, das klingt schön, aber nicht alle Kollegen sind so sportlich. Frau Klein hat zum Beispiel Probleme mit dem Knie. Wie wäre es mit einer Schifffahrt auf dem See? A: Das ist eine gute Idee, da kann jeder mitmachen. Wie kommen wir dahin? B: Mit dem Zug dauert es nur eine Stunde, und wir müssen keinen Bus mieten. Das ist auch billiger. A: Einverstanden. Und was machen wir nach der Schifffahrt? B: Wir könnten in einem Restaurant am See zu Mittag essen und danach ins Museum gehen. A: Ich würde lieber ein Picknick machen, das ist entspannter. Aber was, wenn es regnet? B: Dann gehen wir ins Restaurant. Und die Kosten? A: Die Firma bezahlt die Fahrt, das Essen bezahlt jeder selbst. B: Gut, dann schreiben wir das so an den Chef.",
  ),
  // Mahir
  plan(
    3,
    "Ein Freund zieht in eine andere Stadt, 300 Kilometer entfernt. Sie möchten ihm beim Umzug helfen und ihm zum Abschied eine Freude machen.",
    ["Transport der Möbel", "Wer hilft noch?", "Verpflegung der Helfer", "Abschiedsgeschenk"],
    ["Menimbang kelebihan dan kekurangan usul (Einerseits …, andererseits …).", "Memakai Konjunktiv II untuk usul dan Infinitiv mit zu (Es wäre sinnvoll, … zu …)."],
    "A: Kemal zieht ja in drei Wochen nach München. Wie transportieren wir seine Möbel? Sollen wir eine Umzugsfirma empfehlen? B: Einerseits wäre das bequem, andererseits ist es sehr teuer. Ich fände es besser, einen Transporter zu mieten. Ich habe einen Führerschein und kann fahren. A: Gut, aber allein schaffen wir das nicht. Ich könnte Jan und Mehmet fragen, die haben beim letzten Umzug auch geholfen. B: Sehr gut. Und wir sollten an das Essen denken. Wer den ganzen Tag Kisten trägt, hat Hunger. A: Ich schlage vor, dass wir morgens Brötchen mitbringen und mittags Pizza bestellen. Das ist am einfachsten. B: Einverstanden. Und zum Abschied? Wir könnten ihm ein Fotoalbum mit Bildern von uns allen schenken. A: Das ist eine schöne Idee, obwohl es ein bisschen Arbeit ist. Ich sammle die Fotos, und du lässt das Album drucken? B: Abgemacht.",
  ),
  plan(
    3,
    "Ihr Deutschkurs möchte Geld für einen Verein sammeln, der Kindern in einem Krankenhaus hilft. Planen Sie zusammen eine Aktion.",
    ["Welche Aktion?", "Wann und wo?", "Werbung", "Was passiert mit dem Geld?"],
    ["Menolak usul pasangan dengan alasan yang masuk akal dan menawarkan alternatif.", "Memastikan kesepakatan akhir yang mencakup semua poin."],
    "A: Was für eine Aktion könnten wir machen? Vielleicht einen Flohmarkt? B: Ein Flohmarkt braucht viel Platz, und wir müssten ihn bei der Stadt anmelden. Wäre ein Kuchenverkauf nicht einfacher? Jeder backt einen Kuchen, und wir verkaufen die Stücke. A: Stimmt, das ist weniger kompliziert. Wo verkaufen wir? B: Am besten im Eingang der Sprachschule, dort kommen jeden Tag viele Leute vorbei. Wie wäre es am Samstag, wenn die Wochenendkurse stattfinden? A: Gute Idee. Und wie machen wir Werbung? B: Wir könnten Plakate aufhängen und in der Gruppe der Schule eine Nachricht schreiben. A: Ja, und wir sollten auf die Plakate schreiben, wofür das Geld ist. Dann kaufen die Leute bestimmt mehr. B: Richtig. Das Geld bringen wir dann zusammen zum Verein, damit wir sehen, wofür es verwendet wird. A: Perfekt. Also Kuchenverkauf am Samstag in der Sprachschule.",
  ),
];

// ----- Teil 2: presentasi topik (lima folie) -----

const sprechen2: Question[] = [
  // Dasar
  praes(
    1,
    "Wohnen in der Stadt oder auf dem Land?",
    ["Wohnen in der Stadt oder auf dem Land?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    [],
    "Ich möchte heute über das Thema „Wohnen in der Stadt oder auf dem Land?“ sprechen. Zuerst erzähle ich von meinen Erfahrungen. Ich bin in einem kleinen Dorf auf Java aufgewachsen. Mit achtzehn bin ich zum Studium nach Surabaya gezogen, und heute wohne ich in Köln. Wie ist das in meinem Heimatland? In Indonesien ziehen sehr viele junge Leute in die großen Städte, weil es dort mehr Arbeit gibt. Die Städte werden deshalb immer voller. Jetzt zu den Vor- und Nachteilen. In der Stadt hat man kurze Wege, viele Geschäfte und ein großes Kulturangebot. Aber die Mieten sind hoch, und es ist laut. Auf dem Land ist es ruhiger und billiger, aber man braucht oft ein Auto. Meiner Meinung nach ist die Stadt für junge Leute besser, für Familien mit Kindern aber das Land. Zum Schluss: Für mich ist eine kleine Stadt ideal. Vielen Dank fürs Zuhören.",
  ),
  praes(
    1,
    "Sollen Kinder im Haushalt helfen?",
    ["Sollen Kinder im Haushalt helfen?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    [],
    "Mein Thema heute ist „Sollen Kinder im Haushalt helfen?“. Zuerst meine eigene Erfahrung. Als Kind musste ich jeden Tag nach der Schule den Tisch decken und abwaschen. Am Samstag habe ich mit meiner Mutter die Wohnung geputzt. Damals fand ich das langweilig, heute bin ich dankbar dafür. In meinem Heimatland helfen Kinder meistens viel im Haushalt, besonders die Mädchen. In reicheren Familien gibt es oft eine Haushaltshilfe, dann machen die Kinder fast nichts. Was sind die Vor- und Nachteile? Kinder lernen, selbstständig zu sein, und verstehen, wie viel Arbeit ein Haushalt ist. Ein Nachteil ist, dass sie weniger Zeit für Hausaufgaben und Freunde haben, wenn sie zu viel helfen müssen. Ich finde, Kinder sollten kleine Aufgaben haben, die zu ihrem Alter passen, und Jungen genauso wie Mädchen. Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  // Menengah
  praes(
    2,
    "Ist ein eigenes Auto heute noch nötig?",
    ["Ist ein eigenes Auto heute noch nötig?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    ["Ungkapan pendapat yang beragam: Ich bin der Meinung, dass … / Ich halte … für …", "Kalimat dengan obwohl atau trotzdem."],
    "Ich spreche heute über die Frage, ob ein eigenes Auto heute noch nötig ist. Zuerst zu meinen Erfahrungen. In Jakarta bin ich jeden Tag mit dem Motorroller gefahren, weil man im Auto stundenlang im Stau steht. Seit ich in Hamburg lebe, habe ich kein Fahrzeug mehr. Ich fahre mit dem Fahrrad oder mit der U-Bahn, und für Ausflüge leihe ich mir manchmal ein Auto. In meinem Heimatland ist ein Auto immer noch ein Statussymbol. Obwohl die Straßen in den Städten völlig überfüllt sind, kaufen viele Familien ein zweites Auto. Was spricht für ein eigenes Auto? Man ist flexibel, besonders auf dem Land und mit kleinen Kindern. Dagegen spricht, dass ein Auto teuer ist und der Umwelt schadet. Ich bin der Meinung, dass man in einer Großstadt mit guten Bussen und Bahnen kein eigenes Auto braucht. Auf dem Land sieht das natürlich anders aus. Damit komme ich zum Schluss. Vielen Dank fürs Zuhören.",
  ),
  praes(
    2,
    "Urlaub mit Freunden oder lieber allein reisen?",
    ["Urlaub mit Freunden oder allein reisen?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    ["Pengalaman diceritakan dengan detail (wann, wohin, was ist passiert) dalam Perfekt/Präteritum.", "Peralihan antarfolie yang lancar."],
    "Mein Thema ist „Urlaub mit Freunden oder lieber allein reisen?“. Ich beginne mit meinen Erfahrungen. Vor zwei Jahren bin ich mit vier Freunden nach Bali gefahren. Es war lustig, aber wir haben oft diskutiert, weil jeder etwas anderes machen wollte. Letztes Jahr bin ich dann zum ersten Mal allein durch Vietnam gereist. Am Anfang war ich unsicher, aber ich habe viele interessante Leute kennengelernt. In Indonesien reisen die meisten Menschen in der Gruppe, oft mit der ganzen Familie. Allein zu reisen ist bei uns eher ungewöhnlich, besonders für Frauen. Nun zu den Vor- und Nachteilen. Mit Freunden teilt man die Kosten und ist nie allein. Allein ist man dagegen völlig frei und lernt leichter Einheimische kennen. Ein Nachteil ist, dass es manchmal einsam sein kann. Ich persönlich würde eine Mischung empfehlen: einen Teil der Reise zusammen, einen Teil allein. Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken.",
  ),
  // Mahir
  praes(
    3,
    "Sollte man sein ganzes Leben lang lernen?",
    ["Lebenslanges Lernen – notwendig oder Stress?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    ["Struktur kalimat B1 yang beragam: Relativsatz, Passiv, Konjunktiv II, Infinitiv mit zu.", "Menimbang dua sisi sebelum menyimpulkan."],
    "Ich möchte Ihnen heute das Thema „Lebenslanges Lernen“ vorstellen. Muss man wirklich sein ganzes Leben lang lernen, oder ist das nur Stress? Zuerst meine eigene Erfahrung. Ich habe in Indonesien Buchhaltung studiert und zehn Jahre in einer Bank gearbeitet. Mit fünfunddreißig habe ich beschlossen, Deutsch zu lernen und eine Ausbildung als Pflegefachkraft zu machen. Das war nicht leicht, aber ich habe es nie bereut. In meinem Heimatland wird lebenslanges Lernen immer wichtiger. Viele Firmen bieten Online-Kurse an, und Erwachsene, die neben dem Beruf studieren, sind keine Ausnahme mehr. Was sind die Vorteile? Wer weiterlernt, findet leichter eine neue Stelle und bleibt geistig fit. Andererseits fühlen sich viele Menschen unter Druck, weil sie ständig etwas Neues können müssen und kaum Freizeit haben. Meiner Meinung nach sollte Lernen keine Pflicht sein, die von außen kommt. Wenn man etwas lernt, das einen wirklich interessiert, ist es kein Stress, sondern eine Bereicherung. Damit bin ich am Ende. Vielen Dank, dass Sie mir zugehört haben.",
  ),
  praes(
    3,
    "Freundschaften im Internet – echte Freundschaften?",
    ["Sind Online-Freundschaften echte Freundschaften?", "Meine persönlichen Erfahrungen", "Die Situation in meinem Heimatland", "Vor- und Nachteile & meine Meinung", "Abschluss & Dank"],
    ["Contoh konkret yang mendukung pendapat.", "Ungkapan menimbang: Einerseits … andererseits … / Es kommt darauf an, ob …"],
    "Mein Thema lautet „Sind Freundschaften im Internet echte Freundschaften?“. Zuerst erzähle ich von meinen Erfahrungen. Vor fünf Jahren habe ich in einem Forum für Deutschlerner eine Frau aus Brasilien kennengelernt. Wir haben jahrelang geschrieben und telefoniert, und letzten Sommer haben wir uns endlich in Berlin getroffen. Es war, als ob wir uns schon immer gekannt hätten. In meinem Heimatland verbringen junge Leute sehr viel Zeit in sozialen Netzwerken. Indonesien gehört zu den Ländern, in denen am meisten gechattet wird. Viele Beziehungen beginnen heute online. Was spricht für Online-Freundschaften? Man kann Menschen mit denselben Interessen auf der ganzen Welt finden. Einerseits ist das eine große Chance, andererseits weiß man nie genau, ob die andere Person ehrlich ist. Außerdem kann ein Chat eine Umarmung nicht ersetzen. Ich glaube, es kommt darauf an, ob man sich irgendwann auch im echten Leben trifft. Dann kann aus einer Online-Bekanntschaft eine echte Freundschaft werden. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
];

// ----- Teil 3: menanggapi presentasi pasangan dan menjawab pertanyaan -----

const sprechen3: Question[] = [
  // Dasar
  feedback(
    1,
    "Sollte man jeden Tag Sport treiben?",
    "Ihre Partnerin geht jeden Morgen joggen und findet täglichen Sport sehr wichtig. In ihrem Heimatland machen vor allem ältere Menschen morgens im Park Gymnastik. Sie meint, schon 20 Minuten Bewegung am Tag sind genug.",
    "Machen Sie selbst gern Sport?",
    [],
    "Vielen Dank für deine Präsentation. Besonders interessant fand ich, dass in deinem Land ältere Menschen morgens im Park Gymnastik machen. Das gibt es bei uns auch. Ich habe eine Frage: Was machst du, wenn das Wetter schlecht ist? Joggst du dann trotzdem? – Zu meiner Präsentation: Ja, ich mache gern Sport. Ich spiele zweimal pro Woche Badminton mit Freunden, weil das Spaß macht und ich mich danach entspannter fühle.",
  ),
  feedback(
    1,
    "Second-Hand-Kleidung kaufen – ja oder nein?",
    "Ihr Partner kauft fast alle Kleidung gebraucht, auf Flohmärkten und im Internet. Er findet das billiger und besser für die Umwelt. Ein Nachteil ist für ihn, dass man lange suchen muss, bis man die richtige Größe findet.",
    "Würden Sie Ihr Hobby auch beruflich machen?",
    ["Pertanyaan penguji dijawab dengan Konjunktiv II (Ja, ich würde … / Nein, ich würde lieber …)."],
    "Danke für deine Präsentation, sie hat mir gut gefallen. Ich wusste nicht, dass man so viel Geld sparen kann, wenn man gebrauchte Kleidung kauft. Meine Frage ist: Wo hast du bisher die besten Sachen gefunden, auf dem Flohmarkt oder im Internet? – Und zur Frage zu meiner Präsentation: Nein, ich würde mein Hobby nicht beruflich machen. Ich fotografiere sehr gern, aber wenn ich damit Geld verdienen müsste, hätte ich wahrscheinlich keinen Spaß mehr daran.",
  ),
  // Menengah
  feedback(
    2,
    "Teilzeit arbeiten – ein Modell für alle?",
    "Ihre Partnerin arbeitet seit zwei Jahren nur 30 Stunden pro Woche. Sie hat mehr Zeit für ihre Kinder, verdient aber weniger. In ihrem Heimatland ist Teilzeit fast unbekannt. Sie meint, Teilzeit sollte für Männer und Frauen normal sein.",
    "Wie lange sollte man Ihrer Meinung nach pro Woche arbeiten?",
    ["Tanggapan yang menghubungkan isi presentasi dengan pengalaman sendiri."],
    "Vielen Dank, das war eine sehr klare Präsentation. Mir hat gefallen, dass du offen über die Nachteile gesprochen hast, zum Beispiel über das niedrigere Gehalt. Bei meinem Bruder ist es ähnlich. Ich würde gern wissen: Wie hat dein Chef reagiert, als du weniger arbeiten wolltest? – Zu meiner Präsentation: Ich finde, 35 Stunden pro Woche wären ideal. Dann hätte man genug Zeit für Familie und Hobbys, und das Gehalt würde trotzdem reichen.",
  ),
  feedback(
    2,
    "Sollten Kinder schon im Kindergarten eine Fremdsprache lernen?",
    "Ihr Partner findet, dass kleine Kinder Sprachen viel leichter lernen als Erwachsene. Sein Sohn lernt im Kindergarten spielerisch Englisch. Er sieht aber auch die Gefahr, dass manche Kinder überfordert sind.",
    "Welche Sprache würden Sie gern noch lernen und warum?",
    ["Pertanyaan yang mengundang penjelasan lebih lanjut (Wie …? / Woran merkt man …?)."],
    "Danke für deine interessante Präsentation. Besonders gut fand ich das Beispiel von deinem Sohn, weil man gesehen hat, wie das im Alltag funktioniert. Ich habe dazu eine Frage: Woran merkt man, dass ein Kind überfordert ist? – Zur Frage zu meiner Präsentation: Ich würde gern noch Japanisch lernen, weil ich mich sehr für die japanische Kultur interessiere. Außerdem möchte ich irgendwann nach Japan reisen und mich dort mit den Leuten unterhalten können.",
  ),
  // Mahir
  feedback(
    3,
    "Zusammen wohnen mit den Großeltern?",
    "Ihre Partnerin wohnt mit ihren Eltern, ihrem Mann, zwei Kindern und ihrer Großmutter in einem Haus. Sie findet, dass alle voneinander profitieren. Gleichzeitig sagt sie, dass es manchmal Streit gibt und man wenig Privatsphäre hat. In Deutschland leben solche Großfamilien selten zusammen.",
    "Sie haben gesagt, dass Sie lieber allein wohnen. Würden Sie Ihre Eltern im Alter trotzdem zu sich nehmen?",
    ["Pertanyaan yang kritis tetapi sopan, misalnya tentang cara mengatasi konflik.", "Jawaban yang menimbang dua sisi dengan Konjunktiv II."],
    "Vielen Dank für deine persönliche Präsentation. Ich fand es mutig, dass du nicht nur über die Vorteile, sondern auch über die Konflikte in deiner Familie gesprochen hast. Das war sehr ehrlich. Mich würde interessieren, wie ihr Streit löst. Gibt es bei euch feste Regeln, zum Beispiel für die Küche? – Zu meiner Präsentation: Das ist eine schwierige Frage. Eigentlich wohne ich gern allein. Wenn meine Eltern aber Hilfe bräuchten, würde ich sie natürlich zu mir nehmen, obwohl meine Wohnung klein ist. In meiner Kultur ist es selbstverständlich, dass Kinder sich um ihre Eltern kümmern.",
  ),
  feedback(
    3,
    "Kochen als Schulfach?",
    "Ihr Partner schlägt vor, dass Kochen ein Pflichtfach in der Schule wird. Viele Jugendliche ernähren sich seiner Meinung nach schlecht, weil sie nie gelernt haben, frisch zu kochen. Kritiker sagen, dass dann Zeit für Mathematik und Sprachen fehlt.",
    "Glauben Sie, dass Ihre Idee in der Praxis wirklich funktionieren würde?",
    ["Menanggapi argumen lawan yang disebut dalam presentasi pasangan.", "Membela pendapat sendiri dengan contoh tanpa terdengar defensif."],
    "Danke für deine Präsentation. Ich finde den Vorschlag sehr überzeugend, vor allem das Argument, dass gesunde Ernährung genauso wichtig ist wie Mathematik. Allerdings habe ich eine Frage zur Umsetzung: Wer sollte das Fach unterrichten, und woher sollen die Schulen das Geld für Küchen bekommen? – Zu meiner eigenen Präsentation: Ich glaube schon, dass meine Idee funktionieren könnte, wenn sie Schritt für Schritt eingeführt würde. Man könnte zum Beispiel mit einem Projekt an wenigen Schulen anfangen und nach einem Jahr prüfen, ob es Erfolg hat.",
  ),
];

export const goetheB1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lesen1,
    ...lesen2,
    ...lesen3,
    ...lesen4,
    ...lesen5,
    ...hoeren1,
    ...hoeren2,
    ...hoeren3,
    ...hoeren4,
    ...schreiben1,
    ...schreiben2,
    ...schreiben3,
    ...sprechen1,
    ...sprechen2,
    ...sprechen3,
  ],
  taskGroups: [
    { name: "Lesen", tasks: [L1, L2, L3, L4, L5] },
    { name: "Hören", tasks: [H1, H2, H3, H4] },
    { name: "Schreiben", tasks: [S1, S2, S3] },
    { name: "Sprechen", tasks: [P1, P2, P3] },
    // Bukan modul resmi Goethe-Zertifikat B1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama dan latihan tambahan.
    "Teil 1: Blog": L1,
    "Teil 4: Meinungen": L4,
    "Teil 1: Ansage": H1,
    "Lesen Teil 2: Zeitungsartikel": L2,
    "Lesen Teil 3: Anzeigen": L3,
    "Lesen Teil 5: Hausordnung": L5,
    "Hören Teil 2: Führung": H2,
    "Hören Teil 3: Gespräch": H3,
    "Hören Teil 4: Diskussion": H4,
    "Schreiben Teil 1: E-Mail an Freund": S1,
    "Schreiben Teil 2: Forum": S2,
    // "Lesen": iklan kursus dan teks pendapat pendek dengan pilihan ganda, paling dekat ke Lesen Teil 2.
    Lesen: L2,
    // "Hören": pengumuman kereta dan dua teks pendek dengan pilihan ganda, seperti Hören Teil 1.
    Hören: H1,
    // Soal tata bahasa pilihan ganda dan rumpang, bukan bagian resmi B1.
    Sprachbausteine: "Grammatik",
    "Lesen Teil 3: Lückentext": "Grammatik",
  },
};
