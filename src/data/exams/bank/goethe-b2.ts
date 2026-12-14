import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat B2, per Teil di keempat modul (Lesen, Hören,
 * Schreiben, Sprechen), bertahap dari Dasar ke Mahir dalam batas tata bahasa B2
 * (Nominalisierung, Passiv mit Modalverben, Konjunktiv I dalam laporan,
 * zweiteilige Konnektoren, Partizipialattribute).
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
const S1 = "Schreiben Teil 1: Forumsbeitrag";
const S2 = "Schreiben Teil 2: Formelle Nachricht";
const P1 = "Sprechen Teil 1: Vortrag halten";
const P2 = "Sprechen Teil 2: Diskussion führen";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, prompt: string, opts: string[], explain: string): Question =>
  mc({ task, level, ...ctx, prompt, opts, explain });

/** Pilihan ganda dengan urutan opsi tetap (huruf, nama, peran dalam diskusi); `key` = teks opsi yang benar. */
const fixed = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], key: string, explain: string): Question => {
  const answer = options.indexOf(key);
  if (answer < 0) throw new Error(`Kunci "${key}" tidak ada di opsi: ${prompt}`);
  return { type: "mc", task, level, ...ctx, prompt, options: [...options], answer, explain };
};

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

const forum = (level: Lv, thema: string, punkte: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S1,
  level,
  passage: `Thema: »${thema}«\n${punkte.map((p) => `– ${p}`).join("\n")}`,
  prompt: `Sie schreiben einen Beitrag für ein Online-Forum zum Thema oben (circa 150 Wörter). Schreiben Sie etwas zu allen vier Punkten. Denken Sie an eine passende Einleitung und einen Schluss.`,
  minWords: 140,
  maxWords: 190,
  minutes: 50,
  checklist: [
    "Kalimat pembuka yang mengantar ke topik (In diesem Forum wird gerade diskutiert, ob … / Die Frage, ob …, wird derzeit heftig diskutiert.).",
    ...punkte.map((p) => `Poin: ${p}`),
    ...extra,
    "Paragraf tersambung dengan penghubung B2 (zwar … aber, nicht nur … sondern auch, einerseits … andererseits, dennoch, zudem, folglich).",
    "Penutup yang merangkum pendapat (Alles in allem … / Zusammenfassend lässt sich sagen, dass …); sekitar 150 kata, tanpa sapaan surat.",
  ],
  model,
});

const nachricht = (level: Lv, situation: string, punkte: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S2,
  level,
  passage: punkte.map((p) => `– ${p}`).join("\n"),
  prompt: `${situation} Schreiben Sie eine Nachricht (circa 100 Wörter). Behandeln Sie alle vier Punkte oben. Achten Sie auf eine passende Anrede, die richtige Reihenfolge der Punkte und einen passenden Schluss.`,
  minWords: 90,
  maxWords: 130,
  minutes: 25,
  checklist: [
    "Sapaan formal (Sehr geehrte Frau … / Sehr geehrter Herr … / Sehr geehrte Damen und Herren,) dan salam penutup (Mit freundlichen Grüßen + nama lengkap).",
    ...punkte.map((p) => `Poin: ${p}`),
    ...extra,
    "Register sopan dan konsisten Sie; permintaan dengan Konjunktiv II (Ich wäre Ihnen dankbar, wenn … / Könnten Sie …?).",
    "Sekitar 100 kata; isi langsung ke pokok tanpa basa-basi panjang.",
  ],
  model,
});

const vortrag = (level: Lv, thema: string, aspekte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  passage: `Thema: »${thema}«\nMögliche Aspekte: ${aspekte.join(" · ")}\n\nFolie 1: Thema und Aufbau des Vortrags vorstellen\nFolie 2: eigene Situation oder ein Erlebnis\nFolie 3: Vor- und Nachteile, eigene Meinung mit Beispielen\nFolie 4: Abschluss und Dank`,
  prompt: `Halten Sie einen Vortrag (circa 4 Minuten) zum Thema oben. Stellen Sie das Thema und den Aufbau Ihres Vortrags vor, berichten Sie von Ihrer Situation oder einem Erlebnis, nennen Sie Vor- und Nachteile mit Beispielen und sagen Sie Ihre Meinung. Beenden Sie den Vortrag und bedanken Sie sich. Danach stellt Ihnen Ihr Partner / Ihre Partnerin eine Frage.`,
  prepSeconds: 180,
  speakSeconds: 240,
  checklist: [
    "Pembukaan: topik dan struktur diumumkan (In meinem Vortrag geht es um … Zuerst …, anschließend …, zum Schluss …).",
    "Situasi atau pengalaman pribadi yang konkret, dengan Perfekt/Präteritum.",
    "Kelebihan dan kekurangan, masing-masing dengan contoh, lalu pendapat yang jelas (Ich bin der Auffassung, dass … / Für mich überwiegen …).",
    ...extra,
    "Penutup dan terima kasih (Damit komme ich zum Schluss … Vielen Dank für Ihre Aufmerksamkeit.); siap menjawab satu pertanyaan.",
    "Berbicara bebas dari catatan kata kunci sekitar 4 menit, tidak membaca teks.",
  ],
  model,
});

const diskussion = (level: Lv, frage: string, stichpunkte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  passage: `Diskussionsfrage: »${frage}«\nStichpunkte:\n${stichpunkte.map((s) => `– ${s}`).join("\n")}`,
  prompt: `Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Frage oben (circa 5 Minuten). Tauschen Sie Ihre Argumente aus, reagieren Sie auf die Äußerungen Ihres Partners / Ihrer Partnerin und fassen Sie am Ende zusammen, ob Sie einer Meinung sind oder nicht.`,
  prepSeconds: 60,
  speakSeconds: 300,
  checklist: [
    "Menyatakan posisi dengan alasan dan contoh (Ich bin dafür/dagegen, weil … / Ein wichtiges Argument ist …).",
    "Menanggapi argumen pasangan: setuju sebagian atau membantah dengan sopan (Da haben Sie recht, aber … / Das sehe ich anders, denn …).",
    "Bertanya balik agar diskusi berjalan (Wie sehen Sie das? / Was halten Sie davon, wenn …?).",
    ...extra,
    "Di akhir merangkum hasil: sepakat, tidak sepakat, atau kompromi (Wir sind uns also einig, dass … / Wir sehen das unterschiedlich.).",
  ],
  model,
});

// ================= LESEN =================

// ----- Teil 1: empat pendapat, siapa mengatakan apa (a–d) -----

const meinungEhrenamt =
  "Thema: Lohnt sich ein Ehrenamt?\na) Jana, 34: »Seit drei Jahren trainiere ich ehrenamtlich eine Mädchen-Fußballmannschaft. Natürlich kostet das Zeit – zweimal pro Woche Training und am Wochenende die Spiele. Aber wenn ich sehe, wie selbstbewusst die Mädchen geworden sind, weiß ich, wofür ich das mache. Bezahlt werden möchte ich dafür gar nicht; dann wäre es für mich ein Job wie jeder andere.«\nb) Milan, 52: »Ich habe mich jahrelang in einem Verein für Geflüchtete engagiert, bis ich völlig erschöpft war. Das Problem: Es gab immer zu wenige Helfer, und wer einmal Ja gesagt hatte, bekam immer mehr Aufgaben. Heute helfe ich nur noch bei einzelnen Projekten, die zeitlich begrenzt sind. Das würde ich auch jedem raten, der neu anfängt.«\nc) Sabine, 27: »Ehrlich gesagt habe ich mit dem Ehrenamt angefangen, weil es sich in meinem Lebenslauf gut macht. Inzwischen begleite ich jede Woche eine ältere Dame zum Einkaufen, und daraus ist eine echte Freundschaft entstanden. Bei meiner letzten Bewerbung hat mich die Personalchefin übrigens fast nur nach dieser Tätigkeit gefragt.«\nd) Kerem, 45: »Ich finde es problematisch, dass der Staat immer mehr Aufgaben auf Freiwillige abschiebt. Lebensmittelausgabe, Hausaufgabenhilfe, Besuchsdienste in Pflegeheimen – das alles müsste eigentlich von bezahlten Fachkräften erledigt werden. Ich selbst bin trotzdem in der Hausaufgabenhilfe aktiv, weil die Kinder ja nichts dafür können.«";
const namenEhrenamt = ["a – Jana", "b – Milan", "c – Sabine", "d – Kerem"];

const meinungMuseum =
  "Thema: Sollten Museen keinen Eintritt mehr kosten?\na) Friederike, 61, Museumsführerin: »In Großbritannien sind viele staatliche Museen seit Jahren kostenlos, und die Besucherzahlen sind deutlich gestiegen. Allerdings kommen vor allem Menschen, die ohnehin gern ins Museum gehen – nur eben öfter. Wer ein Museum wirklich für alle öffnen will, muss mehr tun, als den Eintritt abzuschaffen, zum Beispiel Führungen in mehreren Sprachen anbieten.«\nb) Tobias, 23, Student: »Für mich als Student sind zwölf Euro pro Besuch einfach zu viel. Deshalb gehe ich nur an dem einen Sonntag im Monat, an dem der Eintritt frei ist. Dann ist es allerdings so voll, dass man die Bilder kaum sieht. Ein kostenloser Eintritt an allen Tagen würde die Besucher besser verteilen.«\nc) Agnieszka, 39, Museumsdirektorin: »Die Eintrittsgelder machen bei uns fast ein Drittel des Budgets aus. Fallen sie weg, müsste die Stadt einspringen – und ob sie das auf Dauer tut, wage ich zu bezweifeln. Ich fürchte, am Ende würden zuerst die Sonderausstellungen gestrichen, wegen derer die Leute eigentlich kommen.«\nd) Henning, 47, Vater: »Mit zwei Kindern überlegen wir uns jeden Museumsbesuch genau. Am liebsten wäre mir ein Modell wie in einigen Städten, wo Kinder und Jugendliche bis 18 grundsätzlich nichts zahlen. Erwachsene, die Geld verdienen, können ruhig weiterhin Eintritt bezahlen.«";
const namenMuseum = ["a – Friederike", "b – Tobias", "c – Agnieszka", "d – Henning"];

const meinungHandy =
  "Thema: Sollten Smartphones an Schulen verboten werden?\na) Ruth, 50, Schulleiterin: »Seit unsere Schule Handys im Unterricht und in den Pausen untersagt hat, spielen die Kinder auf dem Schulhof wieder miteinander. Anfangs gab es heftige Proteste, vor allem von Eltern, die ihre Kinder jederzeit erreichen wollten. Inzwischen würde kaum jemand zur alten Regelung zurückkehren wollen – einschließlich der Schülervertretung, die das Verbot zunächst bekämpft hatte.«\nb) Dennis, 17, Schüler: »Verbote bringen gar nichts, dann verstecken die Leute ihr Handy eben unter dem Tisch. Viel sinnvoller wäre es, im Unterricht zu lernen, wie man Falschmeldungen erkennt oder seine Daten schützt. Dafür braucht man das Gerät nun einmal in der Hand. Und ehrlich gesagt hängen nicht die Schüler am meisten am Handy, sondern viele Erwachsene.«\nc) Marion, 44, Kinderärztin: »In meiner Praxis sehe ich immer mehr Kinder mit Schlafstörungen und Kopfschmerzen, die mit der Bildschirmzeit zusammenhängen dürften. Ob ein Verbot in der Schule daran viel ändert, bezweifle ich allerdings, denn die meiste Zeit verbringen die Kinder nachmittags und abends am Handy. Da sind in erster Linie die Eltern gefragt.«\nd) Volker, 39, Lehrer: »Ich unterrichte Biologie und lasse die Schüler regelmäßig mit dem Handy Pflanzen bestimmen oder Messdaten erfassen. Ein pauschales Verbot würde solche Projekte unmöglich machen. Ein Kompromiss wäre, dass die Geräte grundsätzlich ausgeschaltet bleiben und nur auf Anweisung der Lehrkraft genutzt werden dürfen.«";
const namenHandy = ["a – Ruth", "b – Dennis", "c – Marion", "d – Volker"];

const wer = (level: Lv, passage: string, namen: string[], aussage: string, key: string, explain: string) =>
  fixed(
    L1,
    level,
    { passage },
    `Lesen Sie die Texte a–d. Zu welcher Person passt die Aussage? ${aussage}`,
    namen,
    namen.find((n) => n.startsWith(`${key} `)) ?? key,
    explain,
  );

const lesen1: Question[] = [
  // Dasar
  wer(1, meinungEhrenamt, namenEhrenamt, "Wer rät Neulingen, sich nur für zeitlich begrenzte Aufgaben zu melden?", "b", "Milan kelelahan karena tugasnya terus bertambah; kini ia hanya ikut proyek berbatas waktu dan menyarankan hal itu kepada pendatang baru."),
  wer(1, meinungEhrenamt, namenEhrenamt, "Wer hat sich zunächst vor allem aus eigennützigen Gründen engagiert?", "c", "Sabine awalnya ikut karena bagus untuk CV (Lebenslauf), baru kemudian lahir persahabatan."),
  wer(1, meinungEhrenamt, namenEhrenamt, "Wer möchte für die freiwillige Arbeit kein Geld bekommen?", "a", "Jana: „Bezahlt werden möchte ich dafür gar nicht.“ Kerem ingin tugas itu dikerjakan tenaga ahli bergaji, bukan dirinya dibayar."),
  // Menengah
  wer(2, meinungMuseum, namenMuseum, "Wer schlägt vor, nur bestimmte Gruppen vom Eintritt zu befreien?", "d", "Henning ingin anak dan remaja sampai 18 tahun gratis, orang dewasa tetap bayar. Tobias justru ingin gratis untuk semua."),
  wer(2, meinungMuseum, namenMuseum, "Wer meint, dass freier Eintritt allein kaum neue Besuchergruppen anzieht?", "a", "Friederike: yang datang tetap orang yang memang suka museum, „nur eben öfter“; perlu langkah lain seperti tur berbagai bahasa."),
  wer(2, meinungMuseum, namenMuseum, "Wer befürchtet, dass das Angebot des Museums schlechter werden könnte?", "c", "Agnieszka khawatir pameran khusus akan dihapus lebih dulu bila uang tiket hilang."),
  // Mahir
  wer(3, meinungHandy, namenHandy, "Wer berichtet, dass sich anfängliche Gegner einer Regel umstimmen ließen?", "a", "Ruth: dewan siswa (Schülervertretung) yang dulu melawan larangan kini pun tak ingin kembali ke aturan lama."),
  wer(3, meinungHandy, namenHandy, "Wer sieht die Verantwortung vor allem außerhalb der Schule?", "c", "Marion: anak paling lama memakai ponsel sore dan malam hari, jadi „in erster Linie die Eltern gefragt“."),
  wer(3, meinungHandy, namenHandy, "Wer hält ein Verbot für wirkungslos, weil man es leicht umgehen kann?", "b", "Dennis: ponsel akan disembunyikan di bawah meja. Marion juga ragu, tetapi alasannya lain (waktu layar di rumah), bukan karena larangan mudah diakali."),
];

// ----- Teil 2: artikel, a/b/c -----

const artikelDorfladen =
  "Ein Dorf rettet seinen Laden\nAls der letzte Supermarkt in Altenbrück vor drei Jahren schloss, mussten die rund 900 Einwohner für jeden Liter Milch zwölf Kilometer in die nächste Stadt fahren. Besonders für ältere Menschen ohne Auto war das ein großes Problem. Statt sich nur zu beschweren, gründeten einige Bürgerinnen und Bürger eine Genossenschaft: Über 300 Dorfbewohner kauften Anteile zu je 100 Euro, und mit diesem Geld wurde der leer stehende Laden renoviert. Heute gibt es dort nicht nur Lebensmittel, sondern auch ein kleines Café, das sich zu einem beliebten Treffpunkt entwickelt hat. Geführt wird der Laden von zwei fest angestellten Verkäuferinnen; unterstützt werden sie von etwa zwanzig Freiwilligen, die zum Beispiel Waren einräumen oder Bestellungen zu Kunden nach Hause bringen. Reich wird dabei niemand: Gewinne werden nicht ausgezahlt, sondern in den Laden investiert. »Uns geht es darum, dass das Dorf lebendig bleibt«, sagt Vorstandsmitglied Elke Rausch. Inzwischen kommen Besuchergruppen aus anderen Gemeinden, um sich das Modell anzusehen.";
const artikelNachtzug =
  "Mit dem Schlafwagen durch Europa\nLange galten Nachtzüge als Auslaufmodell. Billigflüge waren schneller und meistens günstiger, und viele Bahngesellschaften stellten ihre Verbindungen ein. Seit einigen Jahren erleben die rollenden Hotels jedoch eine Renaissance. Vor allem jüngere Reisende, denen der Klimaschutz wichtig ist, entscheiden sich bewusst gegen das Flugzeug. Hinzu kommt ein praktisches Argument: Wer abends in Wien einsteigt und morgens in Brüssel ankommt, spart sich eine Hotelübernachtung und verliert keinen Arbeitstag. Ganz ohne Probleme ist der Boom allerdings nicht. Weil es in Europa nur wenige moderne Schlafwagen gibt, sind die beliebtesten Strecken oft schon Wochen im Voraus ausgebucht. Zudem müssen die Betreiber für die Nutzung der Schienen in jedem Land Gebühren zahlen, die teils deutlich höher sind als die Abgaben, die für Flüge anfallen. Verbraucherverbände fordern deshalb, dass die Politik die Rahmenbedingungen ändert. Andernfalls, so ihre Befürchtung, könnte das Comeback des Nachtzugs nur von kurzer Dauer sein.";
const artikelBuergerrat =
  "Per Los in die Politik\nWenn Politikerinnen und Politiker über umstrittene Fragen entscheiden müssen, holen sie sich inzwischen immer häufiger Rat von einer ungewöhnlichen Gruppe: einem Bürgerrat. Dessen Mitglieder werden nach dem Zufallsprinzip ausgelost, wobei darauf geachtet wird, dass Alter, Geschlecht, Bildung und Wohnort in etwa der Gesamtbevölkerung entsprechen. Über mehrere Wochenenden hinweg lassen sich die Teilnehmenden von Fachleuten informieren, diskutieren in kleinen Gruppen und formulieren am Ende Empfehlungen. Befürworter betonen, auf diese Weise kämen Menschen zu Wort, die sich sonst nie politisch beteiligen würden. Bemerkenswert sei zudem, wie sachlich die Diskussionen verliefen: Da niemand wiedergewählt werden müsse, könne man auch unbequeme Positionen vertreten. Kritiker halten dagegen, dass die Empfehlungen rechtlich nicht bindend sind. Würden sie vom Parlament ignoriert, so ihr Einwand, sei die Enttäuschung bei den Beteiligten umso größer – und das Vertrauen in die Politik am Ende geringer als zuvor. Erfahrungen aus Irland zeigen allerdings, dass Bürgerräte durchaus Wirkung entfalten können: Dort ging eine Verfassungsänderung maßgeblich auf die Vorschläge eines solchen Gremiums zurück.";

const lesen2: Question[] = [
  // Dasar
  choose(L2, 1, { passage: artikelDorfladen }, "Warum war die Schließung des Supermarkts ein Problem?", ["Viele ältere Menschen konnten kaum noch einkaufen.", "Die Preise in der Stadt waren zu hoch.", "Viele Einwohner verloren dadurch ihre Arbeit."], "Warga lansia tanpa mobil harus pergi 12 km ke kota untuk belanja. Harga dan lapangan kerja tidak disebut."),
  choose(L2, 1, { passage: artikelDorfladen }, "Wer arbeitet heute im Laden?", ["zwei Angestellte, unterstützt von Freiwilligen", "nur Freiwillige aus dem Dorf", "die Mitglieder des Vorstands"], "Toko dijalankan dua penjual tetap (fest angestellt) dibantu sekitar dua puluh relawan."),
  choose(L2, 1, { passage: artikelDorfladen }, "Was passiert mit den Gewinnen?", ["Sie werden in den Laden investiert.", "Sie werden an die Mitglieder ausgezahlt.", "Sie werden an andere Gemeinden gespendet."], "„Gewinne werden nicht ausgezahlt, sondern in den Laden investiert.“"),
  // Menengah
  choose(L2, 2, { passage: artikelNachtzug }, "Warum wurden früher viele Nachtzugverbindungen eingestellt?", ["Flüge waren schneller und meist billiger.", "Die Schlafwagen waren zu unbequem.", "Es gab nicht genug Schienen."], "Kalimat kedua: penerbangan murah lebih cepat dan biasanya lebih murah, sehingga banyak rute dihentikan."),
  choose(L2, 2, { passage: artikelNachtzug }, "Welchen praktischen Vorteil nennt der Artikel?", ["Man spart sich die Kosten für ein Hotel.", "Man kann im Zug ungestört arbeiten.", "Die Fahrkarten sind billiger als Flugtickets."], "Naik malam, tiba pagi: „spart sich eine Hotelübernachtung“. Harga tiket kereta yang lebih murah tidak disebut."),
  choose(L2, 2, { passage: artikelNachtzug }, "Was befürchten die Verbraucherverbände?", ["dass der Erfolg der Nachtzüge nicht lange anhält", "dass die Zahl der Flüge wieder stark steigt", "dass neue Schlafwagen zu spät geliefert werden"], "Tanpa perubahan kebijakan, comeback kereta malam bisa „nur von kurzer Dauer“."),
  // Mahir
  choose(L2, 3, { passage: artikelBuergerrat }, "Wie werden die Mitglieder eines Bürgerrats ausgewählt?", ["per Zufall, aber so, dass sie die Bevölkerung abbilden", "nach ihrem Fachwissen zu dem jeweiligen Thema", "durch eine Wahl in ihrem Wohnort"], "Diundi (ausgelost), dengan memperhatikan usia, gender, pendidikan dan tempat tinggal agar mencerminkan penduduk. Para ahli hanya memberi informasi."),
  choose(L2, 3, { passage: artikelBuergerrat }, "Warum verlaufen die Diskussionen laut Befürwortern so sachlich?", ["Niemand muss auf eine Wiederwahl Rücksicht nehmen.", "Fachleute leiten jede Diskussion.", "Es wird nur in kleinen Gruppen diskutiert."], "Konjunktiv I melaporkan alasan pendukung: „Da niemand wiedergewählt werden müsse“. Kelompok kecil memang disebut, tetapi bukan sebagai alasan."),
  choose(L2, 3, { passage: artikelBuergerrat }, "Was befürchten die Kritiker?", ["Ignorierte Empfehlungen könnten das Vertrauen in die Politik schwächen.", "Bürgerräte könnten das Parlament ersetzen.", "Die Teilnehmenden seien mit den Themen überfordert."], "Bila rekomendasi diabaikan, kekecewaan makin besar dan kepercayaan pada politik malah turun."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Artikel. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: teks dengan kalimat yang dihapus (a–h, termasuk pengecoh) -----

const lueckeLastenrad =
  "Lastenräder erobern die Städte\nIn vielen deutschen Städten sieht man sie inzwischen an jeder Ecke: Lastenräder, mit denen Eltern ihre Kinder in den Kindergarten bringen oder Handwerker ihr Werkzeug transportieren. __(1)__ Für ein neues Modell mit Elektromotor muss man nämlich schnell 5.000 Euro oder mehr ausgeben. Deshalb unterstützen zahlreiche Kommunen den Kauf mit Zuschüssen. Wer sich nicht gleich festlegen möchte, kann ein Lastenrad auch zunächst ausleihen. __(2)__ Dort kann man die Räder online reservieren und für einige Stunden oder Tage kostenlos nutzen. Nicht alle sind von dem Trend begeistert. __(3)__ Die Stadtverwaltungen reagieren darauf, indem sie spezielle Stellplätze einrichten.\n\nSätze:\na) Besonders beliebt sind Modelle mit drei Rädern, weil sie nicht so leicht umkippen.\nb) In vielen Städten gibt es dafür Verleihstationen, die meist von Vereinen betrieben werden.\nc) Mit einem Lastenrad ist man in der Stadt oft schneller als mit dem Bus.\nd) Fußgänger beschweren sich zum Beispiel, dass abgestellte Lastenräder oft die Gehwege blockieren.\ne) Viele Eltern wünschen sich deshalb mehr Kindergärten in der Nähe.\nf) Auch die Autoindustrie hat inzwischen eigene Modelle entwickelt.\ng) Billig ist das Vergnügen allerdings nicht.\nh) Für längere Fahrten aufs Land eignen sie sich dagegen kaum.";
const lueckePapier =
  "Papier oder Bildschirm?\nOb Zeitung, Fachbuch oder Roman – immer mehr Texte lesen wir auf dem Bildschirm. Das ist praktisch, hat aber offenbar seinen Preis. __(1)__ Wer dagegen ein gedrucktes Buch liest, kann sich anschließend besser an Einzelheiten erinnern. Forscher erklären das unter anderem damit, dass wir uns auf Papier merken, wo eine Information steht, etwa oben links auf einer bestimmten Seite. __(2)__ Hinzu kommt, dass viele Menschen digitale Texte eher überfliegen, weil sie es vom Lesen im Internet so gewohnt sind. Bedeutet das, dass man auf E-Books verzichten sollte? __(3)__ Bei kurzen, einfachen Texten spielt das Medium kaum eine Rolle; erst bei längeren und anspruchsvollen Texten zeigt sich der Vorteil des Papiers.\n\nSätze:\na) Viele Verlage bieten ihre Bücher deshalb nur noch digital an.\nb) So pauschal lässt sich das nicht sagen.\nc) E-Book-Reader sind inzwischen sogar billiger als viele Smartphones.\nd) Gedruckte Zeitungen werden dagegen kaum noch gelesen.\ne) Mehrere Studien zeigen, dass Leser Fragen zum Inhalt schlechter beantworten, wenn sie den Text am Bildschirm gelesen haben.\nf) Für Menschen mit einer Sehschwäche sind E-Books daher völlig ungeeignet.\ng) Die meisten Bibliotheken haben ihre Öffnungszeiten deshalb verlängert.\nh) Beim Scrollen fehlt diese räumliche Orientierung.";
const lueckePflege =
  "Pflegekräfte aus dem Ausland\nDeutschland fehlen schon heute Zehntausende Pflegekräfte, und angesichts der alternden Bevölkerung dürfte sich die Lage weiter verschärfen. __(1)__ Allein im vergangenen Jahr wurden mehrere Tausend Berufsabschlüsse aus Ländern wie den Philippinen, Indien oder Indonesien anerkannt. Für die Betroffenen ist der Weg dorthin allerdings oft mühsam. Neben einem Sprachnachweis auf dem Niveau B1 oder B2 verlangen die Behörden zahlreiche Dokumente, deren Übersetzung und Beglaubigung Monate dauern kann. __(2)__ Viele berichten, sie hätten sich in den ersten Monaten eher als Hilfskraft denn als ausgebildete Fachkraft gefühlt, weil sie bestimmte Tätigkeiten nicht übernehmen durften, die in ihrer Heimat selbstverständlich zu ihrem Beruf gehören. __(3)__ Kliniken, die ihren neuen Kolleginnen und Kollegen erfahrene Paten zur Seite stellen und auch bei der Wohnungssuche helfen, verzeichnen deutlich weniger Kündigungen.\n\nSätze:\na) Für Pflegekräfte aus EU-Staaten ist das Verfahren übrigens deutlich einfacher.\nb) Dass es auch anders geht, zeigen Beispiele aus der Praxis.\nc) Viele Pflegekräfte wechseln nach einigen Jahren in einen Büroberuf, weil sie dort mehr verdienen.\nd) Kliniken und Pflegeheime werben deshalb verstärkt um Fachkräfte aus dem Ausland.\ne) In ihren Heimatländern fehlen diese Fachkräfte dann allerdings ebenfalls.\nf) Die Sprachprüfung kann man inzwischen in vielen Ländern auch online ablegen.\ng) Doch auch nach der Ankunft sind längst nicht alle Hürden überwunden.\nh) Ob die Patienten damit zufrieden sind, wurde bisher kaum untersucht.";

const SATZ = ["a", "b", "c", "d", "e", "f", "g", "h"];
const luecke = (level: Lv, passage: string, n: number, key: string, explain: string) =>
  fixed(L3, level, { passage }, `Lesen Sie den Text. Welcher Satz (a–h) passt in Lücke ${n}? Fünf Sätze passen in keine Lücke.`, SATZ, key, explain);

const lesen3: Question[] = [
  // Dasar
  luecke(1, lueckeLastenrad, 1, "g", "Kalimat sesudahnya memakai „nämlich“ (sebab, harganya 5.000 euro), jadi sebelumnya harus ada klaim yang dijelaskan: tidak murah."),
  luecke(1, lueckeLastenrad, 2, "b", "„Dort“ pada kalimat berikutnya merujuk ke tempat, yaitu stasiun penyewaan (Verleihstationen) yang dikelola perkumpulan."),
  luecke(1, lueckeLastenrad, 3, "d", "Setelah „tidak semua senang“ perlu keluhan yang dijawab kota dengan tempat parkir khusus: sepeda menghalangi trotoar."),
  // Menengah
  luecke(2, lueckePapier, 1, "e", "„Wer dagegen ein gedrucktes Buch liest, kann sich … besser erinnern“ membutuhkan kontras: pembaca layar menjawab lebih buruk. Kalimat c hanya memainkan kata „Preis“."),
  luecke(2, lueckePapier, 2, "h", "„diese räumliche Orientierung“ merujuk ke kalimat sebelumnya tentang mengingat letak informasi di halaman kertas."),
  luecke(2, lueckePapier, 3, "b", "Menjawab pertanyaan „Haruskah meninggalkan e-book?“: tidak bisa dikatakan begitu saja, lalu dijelaskan perbedaannya menurut jenis teks."),
  // Mahir
  luecke(3, lueckePflege, 1, "d", "Kekurangan perawat → karena itu (deshalb) mencari tenaga dari luar negeri; kalimat berikutnya memberi bukti „Allein im vergangenen Jahr …“."),
  luecke(3, lueckePflege, 2, "g", "Paragraf beralih dari hambatan sebelum datang ke masalah sesudah tiba (merasa seperti tenaga pembantu). „Doch auch nach der Ankunft“ menjembatani keduanya."),
  luecke(3, lueckePflege, 3, "b", "„Dass es auch anders geht“ memperkenalkan contoh positif berikutnya: klinik dengan mentor dan bantuan mencari rumah."),
];

// ----- Teil 4: surat pembaca, Ja/Nein -----

const briefeHaustiere =
  "Thema: Sollten Haustiere in Mietwohnungen grundsätzlich erlaubt sein?\nBrigitte S., Kassel: Ich bin seit über zwanzig Jahren Vermieterin und habe mit Mietern, die Katzen oder kleine Hunde hielten, nie schlechte Erfahrungen gemacht. Wer sich ein Tier anschafft, übernimmt in der Regel auch Verantwortung. Ein generelles Tierverbot im Mietvertrag halte ich daher für überholt.\nPaul R., Leipzig: Über mir wohnt eine Familie mit einem großen Hund, der jedes Mal bellt, wenn er allein ist – also fast den ganzen Tag. Wer wie ich nachts arbeitet und tagsüber schlafen muss, weiß, was das bedeutet. Vermieter müssen auch in Zukunft das Recht haben, Nein zu sagen.\nSelin A., Bremen: Für viele ältere und alleinstehende Menschen ist ein Haustier der wichtigste Begleiter im Alltag. Es kann nicht sein, dass jemand bei einem Umzug sein Tier abgeben muss, nur weil der neue Vermieter keine Tiere mag. Natürlich müssen sich Tierhalter an Regeln halten, aber das Recht auf ein Haustier sollte selbstverständlich sein.";
const briefePflichtjahr =
  "Thema: Sollte es für junge Menschen ein verpflichtendes soziales Jahr geben?\nHannah K., 19, Münster: Ich habe nach dem Abitur freiwillig ein Jahr in einem Kinderhospiz gearbeitet, und es war die wichtigste Erfahrung meines Lebens. Gerade deshalb lehne ich eine Pflicht ab: Was mir geholfen hat, war ja, dass ich mich selbst dafür entschieden habe. Wer gezwungen wird, bringt kaum die nötige Motivation mit.\nGerd M., 66, Rostock: Früher gab es den Zivildienst, und geschadet hat er niemandem. Im Gegenteil: Viele junge Männer haben dabei zum ersten Mal Menschen kennengelernt, die ganz anders lebten als sie selbst. Eine solche Erfahrung täte unserer Gesellschaft heute mehr denn je gut – diesmal aber für junge Menschen aller Geschlechter.\nLina P., 24, Stuttgart: Die Idee klingt zunächst sympathisch. Doch wer soll die vielen Tausend jungen Leute eigentlich anleiten? In den Pflegeheimen fehlt schon jetzt das Personal, um neue Kolleginnen einzuarbeiten. Bevor über eine Pflicht gesprochen wird, müssten erst einmal die bestehenden Freiwilligendienste besser ausgestattet werden. Eine Pflicht halte ich deshalb im Moment für den falschen Weg.";
const briefeZucker =
  "Thema: Sollten stark zuckerhaltige Lebensmittel höher besteuert werden?\nFrank W., Zahnarzt, Hamburg: In meiner Praxis behandle ich jede Woche Kinder, deren Milchzähne schon völlig zerstört sind. Appelle an die Vernunft haben in den letzten Jahrzehnten offensichtlich wenig bewirkt. In Großbritannien hat die Abgabe auf süße Getränke dazu geführt, dass viele Hersteller ihre Rezepte geändert haben – ohne dass die Kunden etwas vermisst hätten.\nMonika E., Dortmund: Man stellt eine Zuckersteuer gern als Maßnahme für die Gesundheit dar. Tatsächlich trifft sie aber vor allem Familien mit wenig Geld, die ohnehin einen größeren Teil ihres Einkommens für Lebensmittel ausgeben. Statt die Menschen zu bevormunden, sollte man lieber Obst und Gemüse billiger machen.\nJakob T., Freiburg: Ich gebe zu, dass ich lange skeptisch war, weil ich staatliche Eingriffe in mein Einkaufsverhalten grundsätzlich ablehne. Inzwischen bin ich aber dafür – vorausgesetzt, die Einnahmen fließen tatsächlich in Sportangebote an Schulen und verschwinden nicht einfach im Haushalt.";

const lesen4: Question[] = [
  // Dasar
  jn(1, briefeHaustiere, "Ist Brigitte S. dafür, dass Haustiere in Mietwohnungen grundsätzlich erlaubt sind?", true, "Sebagai pemilik rumah ia tak pernah punya pengalaman buruk; larangan umum menurutnya sudah usang (überholt)."),
  jn(1, briefeHaustiere, "Ist Paul R. dafür, dass Haustiere in Mietwohnungen grundsätzlich erlaubt sind?", false, "Ia terganggu anjing tetangga dan ingin pemilik rumah tetap berhak menolak (Nein sagen)."),
  jn(1, briefeHaustiere, "Ist Selin A. dafür, dass Haustiere in Mietwohnungen grundsätzlich erlaubt sind?", true, "„das Recht auf ein Haustier sollte selbstverständlich sein“, meski pemilik hewan tetap harus taat aturan."),
  // Menengah
  jn(2, briefePflichtjahr, "Ist Hannah K. für ein verpflichtendes soziales Jahr?", false, "Pengalamannya sangat positif, tetapi justru karena itu ia menolak kewajiban: yang membantu adalah keputusan sukarela."),
  jn(2, briefePflichtjahr, "Ist Gerd M. für ein verpflichtendes soziales Jahr?", true, "Ia memuji Zivildienst dulu dan ingin pengalaman serupa lagi, kali ini untuk semua gender."),
  jn(2, briefePflichtjahr, "Ist Lina P. für ein verpflichtendes soziales Jahr?", false, "Idenya terdengar simpatik, tetapi belum ada tenaga pembimbing; sebelum bicara kewajiban, layanan sukarela harus diperbaiki dulu."),
  // Mahir
  jn(3, briefeZucker, "Ist Frank W. für eine Zuckersteuer?", true, "Imbauan tidak berhasil, sedangkan pajak minuman manis di Inggris membuat produsen mengubah resep."),
  jn(3, briefeZucker, "Ist Monika E. für eine Zuckersteuer?", false, "Pajak itu memukul keluarga berpenghasilan rendah; ia lebih suka buah dan sayur dibuat lebih murah."),
  jn(3, briefeZucker, "Ist Jakob T. für eine Zuckersteuer?", true, "Dulu skeptis, „inzwischen bin ich aber dafür“ dengan syarat pendapatannya dipakai untuk olahraga di sekolah."),
];

// ----- Teil 5: aturan dan petunjuk, mencocokkan judul -----

const regelnFitness =
  "Überschriften:\na) Öffnungszeiten an Feiertagen\nb) Hygiene an den Geräten\nc) Preise für ein Probetraining\nd) Wertsachen und Haftung\ne) Anmeldung zu Kursen\nf) Beendigung der Mitgliedschaft\n\nHinweise für Mitglieder des Fitnessstudios »Kraftwerk«\nAbschnitt 1: Bitte bringen Sie zu jedem Training ein großes Handtuch mit und legen Sie es auf die Polster der Geräte. Nach der Benutzung sind die Geräte mit dem bereitgestellten Spray zu reinigen.\nAbschnitt 2: Die Mitgliedschaft kann mit einer Frist von vier Wochen zum Monatsende gekündigt werden. Die Kündigung muss schriftlich erfolgen; eine E-Mail reicht aus.\nAbschnitt 3: Wertsachen sollten in den abschließbaren Schränken aufbewahrt werden. Für Gegenstände, die in der Umkleide offen liegen gelassen werden, übernimmt das Studio keine Haftung.";
const regelnStudium =
  "Überschriften:\na) Wohnungssuche am Studienort\nb) Fristen rechtzeitig beachten\nc) Stipendien für besonders gute Studierende\nd) Sprachkurse vor Studienbeginn\ne) Voraussetzungen für die Einreise\nf) Wird der Schulabschluss anerkannt?\n\nRatgeber: Studieren in Deutschland – die ersten Schritte\nAbschnitt 1: Prüfen Sie zunächst, ob Ihr Schulabschluss in Deutschland als Hochschulzugangsberechtigung anerkannt wird. Bei manchen Abschlüssen ist vorher ein Jahr am Studienkolleg oder eine Feststellungsprüfung nötig. Auskunft gibt die Datenbank des Deutschen Akademischen Austauschdienstes.\nAbschnitt 2: Bewerbungen für das Wintersemester müssen bei vielen Hochschulen bis zum 15. Juli eingegangen sein, für das Sommersemester bis zum 15. Januar. Da die Bearbeitung über die zentrale Servicestelle mehrere Wochen dauern kann, sollten Sie Ihre Unterlagen deutlich früher einreichen.\nAbschnitt 3: Für die Einreise benötigen Sie in der Regel ein Visum zu Studienzwecken. Dafür müssen Sie unter anderem nachweisen, dass Sie Ihren Lebensunterhalt finanzieren können, zum Beispiel durch ein Sperrkonto oder ein Stipendium.";
const regelnCarsharing =
  "Überschriften:\na) Keine Weitergabe an Dritte\nb) Verhalten nach einem Unfall\nc) Rückgabe am Ende der Miete\nd) Zustand des Wagens vor der Fahrt prüfen\ne) Zusatzfahrer im Familientarif\nf) Belohnung fürs Tanken\n\nAllgemeine Nutzungsbedingungen »StadtAuto« (Auszug)\nAbschnitt 1: Vor Fahrtantritt ist das Fahrzeug auf sichtbare Schäden zu überprüfen. Festgestellte Mängel müssen über die App gemeldet und nach Möglichkeit fotografiert werden. Unterbleibt die Meldung, kann der Nutzer für die Schäden haftbar gemacht werden.\nAbschnitt 2: Das Fahrzeug darf ausschließlich von der registrierten Person geführt werden. Eine Überlassung an andere Personen – auch an Familienangehörige mit gültigem Führerschein – ist nicht gestattet und kann zum Ausschluss aus dem Kundenkreis führen.\nAbschnitt 3: Sinkt der Tankfüllstand unter ein Viertel, wird um Betankung an einer Partnertankstelle gebeten. Die Kosten werden über die im Fahrzeug hinterlegte Tankkarte beglichen; als Dank werden dem Kundenkonto zehn Freiminuten gutgeschrieben.";

const UEB = ["a", "b", "c", "d", "e", "f"];
const ueberschrift = (level: Lv, passage: string, n: number, key: string, explain: string) =>
  fixed(L5, level, { passage }, `Lesen Sie den Text. Welche Überschrift (a–f) passt zu Abschnitt ${n}?`, UEB, key, explain);

const lesen5: Question[] = [
  // Dasar
  ueberschrift(1, regelnFitness, 1, "b", "Handuk di atas alat dan membersihkan alat dengan semprotan setelah dipakai = kebersihan alat."),
  ueberschrift(1, regelnFitness, 2, "f", "Tenggat dan cara memutus keanggotaan (gekündigt, Kündigung) = mengakhiri keanggotaan."),
  ueberschrift(1, regelnFitness, 3, "d", "Barang berharga di loker dan studio tidak bertanggung jawab (keine Haftung) atas barang yang ditinggal."),
  // Menengah
  ueberschrift(2, regelnStudium, 1, "f", "Isinya memeriksa apakah ijazah sekolah diakui sebagai syarat masuk perguruan tinggi."),
  ueberschrift(2, regelnStudium, 2, "b", "Batas waktu 15 Juli/15 Januari dan anjuran mengirim lebih awal = memperhatikan tenggat."),
  ueberschrift(2, regelnStudium, 3, "e", "Visa dan bukti biaya hidup adalah syarat masuk negara. Beasiswa hanya disebut sebagai salah satu bukti dana, jadi judul c terlalu sempit dan lain maknanya."),
  // Mahir
  ueberschrift(3, regelnCarsharing, 1, "d", "Memeriksa kerusakan sebelum berangkat (vor Fahrtantritt). Bukan tentang kecelakaan (b): tidak ada kejadian saat menyetir."),
  ueberschrift(3, regelnCarsharing, 2, "a", "Mobil hanya boleh dikemudikan orang terdaftar, bahkan keluarga pun tidak. Judul e (pengemudi tambahan) justru kebalikannya."),
  ueberschrift(3, regelnCarsharing, 3, "f", "Mengisi bensin saat tangki di bawah seperempat diberi hadiah sepuluh menit gratis (als Dank … Freiminuten)."),
];

// ================= HÖREN =================

// ----- Teil 1: teks pendek, richtig/falsch + a/b/c -----

const kurzWerkstatt =
  "Guten Tag, Frau Albers, hier spricht Herr Kühn von der Autowerkstatt Kühn und Söhne. Ihr Wagen ist so weit fertig, die Bremsen sind erneuert. Allerdings haben wir bei der Inspektion festgestellt, dass auch die Batterie schwächelt. Ob wir sie gleich austauschen sollen, müssten Sie bitte entscheiden – das würde noch einmal etwa hundertzwanzig Euro kosten. Abholen können Sie das Auto heute bis achtzehn Uhr, morgen ist die Werkstatt wegen einer Fortbildung geschlossen. Rufen Sie mich doch bitte kurz zurück.";
const kurzVerkehr =
  "Und nun zum Verkehr. Auf der Autobahn zwischen Hamburg und Hannover kommt es wegen Bauarbeiten bis Ende des Monats immer wieder zu langen Staus. Autofahrern wird empfohlen, die Strecke vor allem am Freitagnachmittag zu meiden. Außerdem bleibt die Innenstadt von Kassel am Sonntag wegen eines Stadtlaufs von acht bis vierzehn Uhr für den Verkehr gesperrt.";
const kurzMuseum =
  "Liebe Besucherinnen und Besucher, wir möchten Sie darauf aufmerksam machen, dass die Sonderausstellung im zweiten Stock aufgrund eines Wasserschadens bis auf Weiteres geschlossen bleiben muss. Bereits gekaufte Kombitickets können an der Kasse gegen einen Gutschein eingetauscht werden, der ein Jahr lang gültig ist. Die Dauerausstellung im Erdgeschoss und im ersten Stock ist von der Schließung nicht betroffen. Außerdem weisen wir darauf hin, dass die Führung um fünfzehn Uhr heute ausnahmsweise auf Englisch stattfindet.";
const kurzBuchhaltung =
  "Hallo Herr Petersen, hier ist Martina Lenz aus der Buchhaltung. Es geht um Ihre Reisekostenabrechnung für die Messe in München. Leider fehlen noch die Originalbelege für das Hotel, denn eine Kopie reicht laut den neuen Richtlinien nicht mehr aus. Wenn Sie mir die Belege bis Ende der Woche in mein Fach legen, kann das Geld noch mit dem Gehalt im nächsten Monat überwiesen werden. Andernfalls verschiebt sich die Erstattung um einen weiteren Monat.";
const kurzWiderruf =
  "Und jetzt unser Verbrauchertipp. Wer im Internet bestellt, hat in der Regel vierzehn Tage Zeit, die Ware ohne Angabe von Gründen zurückzuschicken. Weniger bekannt ist, dass diese Frist erst beginnt, wenn das Paket tatsächlich angekommen ist, und nicht etwa am Tag der Bestellung. Allerdings gilt das Widerrufsrecht nicht für alle Produkte. Ausgenommen sind beispielsweise Waren, die nach den Wünschen des Kunden angefertigt wurden, etwa ein Fotobuch, oder verderbliche Lebensmittel. Ob die Kosten für die Rücksendung vom Händler übernommen werden, hängt von dessen Geschäftsbedingungen ab. Ein Blick ins Kleingedruckte lohnt sich also.";
const kurzBuergeramt =
  "Sie sind verbunden mit dem Bürgeramt der Stadt Neustadt. Aufgrund einer Umstellung unserer Computersysteme können vom zehnten bis zum vierzehnten März keine Reisepässe und Personalausweise beantragt werden. Bereits vereinbarte Termine in diesem Zeitraum werden nicht automatisch verschoben. Bitte buchen Sie über unsere Internetseite einen neuen Termin. Die Anmeldung eines neuen Wohnsitzes ist dagegen weiterhin möglich, allerdings ist mit längeren Wartezeiten zu rechnen.";

const RF1 = "Hören Sie den Text. Ist die Aussage richtig oder falsch?";
const ABC1 = "Hören Sie den Text. Wählen Sie die richtige Lösung.";

const hoeren1: Question[] = [
  // Dasar
  rf(H1, 1, { audio: kurzWerkstatt }, `${RF1} Das Auto von Frau Albers ist noch nicht repariert.`, false, "Mobilnya sudah selesai (so weit fertig), rem sudah diganti. Yang belum diputuskan hanya akinya."),
  choose(H1, 1, { audio: kurzWerkstatt }, `${ABC1} Was soll Frau Albers tun?`, ["entscheiden, ob die Batterie ersetzt wird", "das Auto morgen abholen", "die Bremsen noch einmal prüfen lassen"], "Herr Kühn minta ia memutuskan soal penggantian aki. Besok bengkel tutup, jadi mobil harus diambil hari ini."),
  rf(H1, 1, { audio: kurzVerkehr }, `${RF1} Autofahrer sollen die Strecke am Freitagnachmittag möglichst nicht benutzen.`, true, "„Autofahrern wird empfohlen, die Strecke vor allem am Freitagnachmittag zu meiden.“"),
  // Menengah
  rf(H1, 2, { audio: kurzMuseum }, `${RF1} Das gesamte Museum ist heute geschlossen.`, false, "Hanya pameran khusus di lantai dua yang tutup; pameran tetap tidak terdampak (nicht betroffen)."),
  choose(H1, 2, { audio: kurzMuseum }, `${ABC1} Was können Besucher mit einem Kombiticket machen?`, ["es gegen einen Gutschein tauschen", "sofort ihr Geld zurückbekommen", "kostenlos an der englischen Führung teilnehmen"], "Tiket kombinasi bisa ditukar voucher yang berlaku satu tahun; pengembalian uang tidak disebut."),
  choose(H1, 2, { audio: kurzBuchhaltung }, `${ABC1} Warum ruft Frau Lenz an?`, ["Für die Abrechnung fehlen noch Unterlagen.", "Die Hotelrechnung war zu hoch.", "Das Gehalt wurde zu spät überwiesen."], "Bukti asli hotel belum ada; salinan tidak lagi cukup menurut aturan baru."),
  // Mahir
  rf(H1, 3, { audio: kurzWiderruf }, `${RF1} Die Frist für die Rücksendung beginnt mit dem Tag der Bestellung.`, false, "Tenggat baru mulai saat paket benar-benar tiba, „nicht etwa am Tag der Bestellung“."),
  choose(H1, 3, { audio: kurzWiderruf }, `${ABC1} Was gilt für ein individuell gestaltetes Fotobuch?`, ["Man kann es nicht ohne Grund zurückgeben.", "Die Rücksendung ist immer kostenlos.", "Man hat dafür länger Zeit für den Widerruf."], "Barang yang dibuat sesuai keinginan pembeli dikecualikan (ausgenommen) dari hak pembatalan."),
  rf(H1, 3, { audio: kurzBuergeramt }, `${RF1} Wer umgezogen ist, kann sich in dieser Zeit trotzdem anmelden.`, true, "Pendaftaran tempat tinggal baru „weiterhin möglich“, hanya waktu tunggunya lebih lama. Yang tidak bisa adalah paspor dan KTP."),
];

// ----- Teil 2: wawancara, a/b/c -----

const interviewBienen =
  "Moderatorin: Frau Weber, Sie halten Bienen mitten in Frankfurt, auf dem Dach eines Bürogebäudes. Wie kam es dazu? Weber: Eigentlich durch Zufall. Ich arbeite als Grafikerin in diesem Gebäude, und in der Mittagspause bin ich oft aufs Dach gegangen. Irgendwann habe ich meinen Chef gefragt, ob ich dort zwei Bienenvölker aufstellen darf. Zu meiner Überraschung hat er sofort Ja gesagt. Moderatorin: Finden Bienen in der Stadt denn überhaupt genug Nahrung? Weber: Oft sogar mehr als auf dem Land, so seltsam das klingt. In den Parks, auf Balkonen und an den Straßenbäumen blüht von März bis Oktober fast ununterbrochen etwas. Auf dem Land gibt es dagegen oft riesige Felder, auf denen nur eine einzige Pflanze wächst. Moderatorin: Und wie reagieren die Kolleginnen und Kollegen? Weber: Am Anfang hatten einige Angst, gestochen zu werden. Inzwischen ist das kein Thema mehr. Im Gegenteil, im Herbst wartet das ganze Büro auf den Honig. Den verkaufe ich übrigens nicht, sondern verschenke ihn an alle im Haus.";
const interviewTischler =
  "Moderator: Herr Lindner, Sie waren fünfzehn Jahre lang Bankberater und haben dann mit zweiundvierzig eine Ausbildung zum Tischler begonnen. Was hat Sie dazu bewogen? Lindner: Ich hatte das Gefühl, den ganzen Tag nur Zahlen hin- und herzuschieben, ohne am Abend etwas in der Hand zu haben. Ausschlaggebend war dann aber ein ganz konkretes Erlebnis. Ich habe für meine Tochter ein Bett gebaut, und dabei habe ich gemerkt, wie zufrieden mich diese Arbeit macht. Moderator: Wie haben Ihre Familie und Ihre Freunde reagiert? Lindner: Meine Frau hat mich von Anfang an unterstützt, obwohl wir uns finanziell stark einschränken mussten. Als Auszubildender verdient man ja nur einen Bruchteil dessen, was ich vorher bekommen habe. Einige Freunde dagegen hielten mich für verrückt. Moderator: Und in der Berufsschule? Sie saßen da ja mit Jugendlichen zusammen. Lindner: Das war tatsächlich die größte Umstellung. Manche Lehrer waren jünger als ich! Aber die anderen Azubis haben mich schnell akzeptiert, auch weil ich ihnen bei Mathe helfen konnte. Moderator: Würden Sie den Schritt anderen empfehlen? Lindner: Nur, wenn man vorher genau prüft, ob man sich die Ausbildungszeit leisten kann. Ein Praktikum von ein paar Wochen ist außerdem sinnvoll, um zu sehen, ob einem die körperliche Arbeit wirklich liegt.";
const interviewLangeweile =
  "Moderatorin: Frau Professor Haller, Sie erforschen ein Gefühl, das die meisten von uns möglichst vermeiden wollen, nämlich die Langeweile. Warum? Haller: Weil sie zu Unrecht einen so schlechten Ruf hat. Langeweile ist zunächst einmal ein Signal. Sie zeigt uns, dass unsere momentane Tätigkeit uns nicht ausfüllt. Wer dieses Signal ernst nimmt, beginnt oft, über neue Ziele nachzudenken. Moderatorin: Das klingt fast so, als sollten wir uns öfter langweilen. Haller: So weit würde ich nicht gehen. Chronische Langeweile, etwa in einem Job, der einen dauerhaft unterfordert, kann durchaus krank machen. Mir geht es um die kurzen Momente, im Wartezimmer oder an der Bushaltestelle. Genau diese Momente füllen wir heute fast reflexartig mit dem Smartphone. Moderatorin: Und was geht uns dadurch verloren? Haller: In unseren Experimenten sollten Versuchspersonen zuerst eine monotone Aufgabe erledigen, etwa Telefonnummern abschreiben. Danach waren sie bei kreativen Aufgaben deutlich einfallsreicher als eine Vergleichsgruppe, die gleich mit den kreativen Aufgaben begonnen hatte. Das Gehirn nutzt die Leerlaufphasen offenbar, um Gedanken neu zu verknüpfen. Moderatorin: Haben Sie einen praktischen Rat? Haller: Ich empfehle niemandem, das Handy wegzuwerfen. Aber man könnte sich zum Beispiel vornehmen, auf kurzen Wegen bewusst einmal nichts zu tun und die Gedanken schweifen zu lassen.";

const hoeren2: Question[] = [
  // Dasar
  choose(H2, 1, { audio: interviewBienen }, "Wie kam Frau Weber zu ihren Bienen auf dem Dach?", ["Sie hat ihren Chef um Erlaubnis gebeten.", "Ihr Chef hat ihr die Bienen geschenkt.", "Sie hat an einem Kurs der Stadt teilgenommen."], "Ia bertanya kepada atasannya apakah boleh menaruh dua koloni lebah di atap, dan atasannya langsung setuju."),
  choose(H2, 1, { audio: interviewBienen }, "Warum finden Bienen in der Stadt genug Nahrung?", ["Von Frühling bis Herbst blüht fast immer etwas.", "Auf dem Land gibt es gar keine Blumen.", "Die Bienen werden regelmäßig gefüttert."], "Di taman, balkon dan pohon jalan, dari Maret sampai Oktober hampir selalu ada yang berbunga."),
  choose(H2, 1, { audio: interviewBienen }, "Was macht Frau Weber mit dem Honig?", ["Sie verschenkt ihn an die Leute im Gebäude.", "Sie verkauft ihn an ihre Kollegen.", "Sie spendet ihn an eine Schule."], "„Den verkaufe ich übrigens nicht, sondern verschenke ihn an alle im Haus.“"),
  // Menengah
  choose(H2, 2, { audio: interviewTischler }, "Was gab für Herrn Lindner den Ausschlag?", ["Er hat ein Möbelstück für seine Tochter gebaut.", "Er wurde von seiner Bank entlassen.", "Ein Freund hat ihm eine Ausbildungsstelle angeboten."], "„Ausschlaggebend war … ein ganz konkretes Erlebnis“: membuat tempat tidur untuk putrinya."),
  choose(H2, 2, { audio: interviewTischler }, "Wie hat seine Frau reagiert?", ["Sie hat ihn unterstützt, obwohl das Geld knapp wurde.", "Sie hielt die Idee für verrückt.", "Sie hat ebenfalls eine Ausbildung angefangen."], "Istrinya mendukung sejak awal walau keuangan harus dihemat. Yang menganggapnya gila adalah beberapa teman."),
  choose(H2, 2, { audio: interviewTischler }, "Was rät Herr Lindner Menschen, die ebenfalls den Beruf wechseln wollen?", ["die Finanzen zu prüfen und vorher ein Praktikum zu machen", "möglichst jung mit der Ausbildung anzufangen", "sich vor allem auf Mathematik vorzubereiten"], "Dua saran: periksa apakah mampu membiayai masa pelatihan, dan magang beberapa minggu untuk mencoba kerja fisik."),
  // Mahir
  choose(H2, 3, { audio: interviewLangeweile }, "Wie sieht Frau Haller die Langeweile grundsätzlich?", ["als nützliches Signal, dass uns etwas fehlt", "als Zeichen von Faulheit", "als Gefühl, das man immer vermeiden sollte"], "Kebosanan adalah sinyal bahwa kegiatan saat ini tidak memenuhi kita, dan bisa memicu tujuan baru."),
  choose(H2, 3, { audio: interviewLangeweile }, "Welche Form der Langeweile hält sie für schädlich?", ["eine dauerhafte Unterforderung, etwa im Beruf", "kurze Wartezeiten im Alltag", "Pausen ganz ohne Smartphone"], "„Chronische Langeweile … kann durchaus krank machen“. Momen singkat justru yang ia anggap berharga."),
  choose(H2, 3, { audio: interviewLangeweile }, "Was hat ihr Experiment gezeigt?", ["Nach einer eintönigen Aufgabe waren die Teilnehmer kreativer.", "Kreative Aufgaben machen schneller müde als monotone.", "Die Vergleichsgruppe hatte die besseren Ideen."], "Peserta yang lebih dulu mengerjakan tugas monoton lebih kreatif daripada kelompok pembanding."),
].map((q) => ({ ...q, prompt: `Hören Sie das Interview. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: diskusi radio, siapa mengatakan apa -----

const rollenKantine = "Moderator der Sendung „Forum Alltag“\nGast 1: Frau Seidel, Ernährungsberaterin\nGast 2: Herr Kowalski, Koch in einer Schulkantine";
const diskussionKantine =
  "Moderator: Willkommen bei „Forum Alltag“. Immer mehr Schulkantinen führen fleischfreie Tage ein. Bevormundung oder sinnvolle Maßnahme? Darüber spreche ich mit der Ernährungsberaterin Frau Seidel und mit Herrn Kowalski, der seit zwanzig Jahren in einer Schulkantine kocht. Frau Seidel, warum sind Sie für vegetarische Tage? Seidel: Die meisten Kinder essen deutlich mehr Fleisch, als empfohlen wird, und viel zu wenig Gemüse. Ein fleischfreier Tag pro Woche ist da kein Verzicht, sondern eine Chance, neue Gerichte kennenzulernen. Moderator: Herr Kowalski, wie reagieren die Kinder bei Ihnen? Kowalski: Am Anfang gab es Proteste, das gebe ich zu. Am vegetarischen Tag kamen deutlich weniger Kinder zum Essen. Das hat sich aber geändert, seit die Schüler mitbestimmen dürfen, welche Gerichte auf den Speiseplan kommen. Moderator: Kritiker sagen, Eltern sollten selbst entscheiden, was ihre Kinder essen. Seidel: Das tun sie ja auch, an sechs von sieben Tagen. Kowalski: Für mich ist ehrlich gesagt eine andere Frage viel wichtiger. Ich bekomme pro Essen nur knapp drei Euro für die Zutaten. Frisches Gemüse in guter Qualität ist damit kaum zu bezahlen. Moderator: Ich selbst habe als Schüler übrigens fast nie in der Kantine gegessen. Das Essen hatte damals einen furchtbaren Ruf.";
const rollenWg = "Moderatorin der Sendung „Länger leben“\nGast 1: Herr Fuchs, wohnt in einer Senioren-WG\nGast 2: Frau Ahrens, Leiterin eines ambulanten Pflegedienstes";
const diskussionWg =
  "Moderatorin: Herzlich willkommen bei „Länger leben“. Unser Thema heute sind Wohngemeinschaften für ältere Menschen. Zu Gast sind Herr Fuchs, der seit drei Jahren mit vier anderen Rentnern zusammenwohnt, und Frau Ahrens, die einen ambulanten Pflegedienst leitet. Herr Fuchs, wie kam es zu Ihrer Entscheidung? Fuchs: Nach dem Tod meiner Frau war es in unserem Haus plötzlich sehr still. Meine Kinder wohnen weit weg, und ich wollte nicht, dass sie sich ständig Sorgen machen. In der WG ist immer jemand da, mit dem man frühstücken oder Karten spielen kann. Moderatorin: Frau Ahrens, ist das aus Ihrer Sicht ein Modell für viele? Ahrens: Für manche, ja. Wir betreuen mehrere WGs, und dort können wir die Pflege besser organisieren, weil wir mehrere Menschen an einem Ort versorgen. Man darf aber nicht vergessen, dass Menschen, die ihr Leben lang allein gewohnt haben, sich oft schwertun, Küche und Bad mit anderen zu teilen. Fuchs: Streit gibt es natürlich auch bei uns, etwa wenn jemand sein Geschirr stehen lässt. Deshalb treffen wir uns jeden Sonntag zu einer Hausversammlung, bei der alles auf den Tisch kommt, was uns stört. Moderatorin: Ich muss gestehen, für mich persönlich wäre das eher nichts. Ich brauche abends meine Ruhe. Ahrens: Das geht vielen so. Ein großes Problem ist aber auch, überhaupt eine passende Wohnung zu finden. Die meisten sind weder barrierefrei noch groß genug. Hier müssten die Städte mehr tun.";
const rollenBewerbung = "Moderator der Sendung „Arbeitswelten“\nGast 1: Frau Okonkwo, Personalleiterin eines Softwareunternehmens\nGast 2: Herr Brenner, Inhaber eines Handwerksbetriebs";
const diskussionBewerbung =
  "Moderator: Guten Abend bei „Arbeitswelten“. Name, Foto, Alter, all das steht normalerweise in einer Bewerbung. Bei anonymisierten Bewerbungen fallen diese Angaben weg. In vielen englischsprachigen Ländern wird übrigens ohnehin kein Foto erwartet. Ist das gerechter? Bei mir sind Frau Okonkwo, Personalleiterin eines Softwareunternehmens, und Herr Brenner, der einen Handwerksbetrieb mit fünfzehn Mitarbeitern führt. Frau Okonkwo, Ihr Unternehmen arbeitet seit zwei Jahren mit anonymen Bewerbungen. Okonkwo: Ja, und das Ergebnis hat uns selbst überrascht. Seitdem laden wir deutlich mehr Frauen und mehr Menschen mit ausländisch klingenden Namen zum Vorstellungsgespräch ein. Offenbar haben wir vorher aussortiert, ohne es zu merken. Moderator: Herr Brenner, Sie sind skeptisch. Brenner: In einem kleinen Betrieb wie meinem bewerben sich im Jahr vielleicht zehn Leute. Da lese ich jede Bewerbung genau, und ehrlich gesagt ist mir der Name völlig egal. Mein Problem ist ein ganz anderes, nämlich dass ich überhaupt keine Auszubildenden mehr finde. Moderator: Kritiker meinen, die Benachteiligung werde dadurch nur verschoben, denn spätestens im Vorstellungsgespräch sehe man die Person ja doch. Okonkwo: Aber wer es erst einmal ins Gespräch geschafft hat, kann mit seiner Persönlichkeit überzeugen. Diese Chance bekamen viele vorher gar nicht. Brenner: Was mich stört, ist der zusätzliche Aufwand. Für große Firmen mit eigener Personalabteilung mag das kein Problem sein, aber ich erledige das alles nach Feierabend selbst. Moderator: Wäre eine gesetzliche Pflicht also der falsche Weg? Brenner: Für kleine Betriebe auf jeden Fall. Okonkwo: Ich würde es eher den Unternehmen selbst überlassen, solange sie ernsthaft prüfen, ob ihre Auswahl fair ist.";

const who = (level: Lv, passage: string, audio: string, aussage: string, key: string, explain: string, mod = "Moderator") =>
  fixed(H3, level, { passage, audio }, `Hören Sie die Diskussion. Wer sagt das? ${aussage}`, [mod, "Gast 1", "Gast 2"], key, explain);

const hoeren3: Question[] = [
  // Dasar
  who(1, rollenKantine, diskussionKantine, "Die Kinder dürfen bei der Auswahl der Gerichte mitreden.", "Gast 2", "Herr Kowalski: sejak murid ikut menentukan menu, protes berkurang."),
  who(1, rollenKantine, diskussionKantine, "Kinder essen zu wenig Gemüse.", "Gast 1", "Frau Seidel: anak-anak makan terlalu banyak daging dan terlalu sedikit sayur. Kowalski menyebut sayur hanya soal harga."),
  who(1, rollenKantine, diskussionKantine, "Früher hatte das Schulessen einen schlechten Ruf.", "Moderator", "Moderator: dulu ia hampir tak pernah makan di kantin karena makanannya terkenal buruk. Protes yang disebut Kowalski hanya soal hari vegetarian."),
  // Menengah
  who(2, rollenWg, diskussionWg, "Für mich persönlich käme diese Wohnform kaum in Frage.", "Moderatorin", "Moderatorin: „für mich persönlich wäre das eher nichts“, karena ia butuh ketenangan. Ahrens hanya bilang banyak orang merasa begitu.", "Moderatorin"),
  who(2, rollenWg, diskussionWg, "Wer lange allein gelebt hat, kann sich oft nur schwer daran gewöhnen, Räume zu teilen.", "Gast 2", "Frau Ahrens yang menyebut kesulitan berbagi dapur dan kamar mandi. Herr Fuchs bicara tentang pertengkaran kecil, bukan soal lama hidup sendiri.", "Moderatorin"),
  who(2, rollenWg, diskussionWg, "Probleme im Zusammenleben werden regelmäßig gemeinsam besprochen.", "Gast 1", "Herr Fuchs: setiap Minggu ada rapat rumah untuk membahas semua yang mengganggu.", "Moderatorin"),
  // Mahir
  who(3, rollenBewerbung, diskussionBewerbung, "Ich müsste die zusätzliche Arbeit in meiner Freizeit erledigen.", "Gast 2", "Herr Brenner: ia mengurus semuanya sendiri sepulang kerja (nach Feierabend)."),
  who(3, rollenBewerbung, diskussionBewerbung, "In manchen Ländern gehört ein Foto gar nicht in eine Bewerbung.", "Moderator", "Moderator: di banyak negara berbahasa Inggris foto memang tidak diharapkan."),
  who(3, rollenBewerbung, diskussionBewerbung, "Wir haben Bewerber früher benachteiligt, ohne dass es uns bewusst war.", "Gast 1", "Frau Okonkwo: dulu mereka menyisihkan pelamar tanpa sadar (ohne es zu merken). Brenner justru bilang nama tak penting baginya."),
];

// ----- Teil 4: ceramah, a/b/c -----

const vortragZugvoegel =
  "Guten Abend, meine Damen und Herren. Jedes Jahr im Herbst verlassen Millionen Vögel Mitteleuropa und fliegen nach Süden, manche bis nach Afrika. Lange war unklar, wie sie dabei ihren Weg finden. Heute wissen wir, dass sie sich an mehreren Dingen orientieren. Tagsüber hilft ihnen der Stand der Sonne, nachts die Sterne. Außerdem können viele Vögel das Magnetfeld der Erde wahrnehmen. Sie haben also eine Art eingebauten Kompass. Bei manchen Arten fliegen junge Vögel zum ersten Mal ganz allein, ohne ihre Eltern, und finden trotzdem ihr Ziel. Die Route ist also zumindest teilweise angeboren. Leider wird die Reise immer gefährlicher. Viele Rastplätze, an denen die Vögel Pause machen und fressen, sind in den letzten Jahrzehnten verschwunden, weil Feuchtgebiete trockengelegt wurden. Im zweiten Teil meines Vortrags zeige ich Ihnen, was Naturschutzorganisationen dagegen unternehmen.";
const vortragAufschieben =
  "Herzlich willkommen zu meinem Vortrag über ein Phänomen, das Sie vermutlich alle kennen, das Aufschieben. Fachleute sprechen von Prokrastination. Viele halten es für ein Zeichen von Faulheit oder schlechter Zeitplanung. Die Forschung zeigt jedoch, dass es sich in erster Linie um ein Problem mit Gefühlen handelt. Wir schieben vor allem Aufgaben auf, die unangenehme Emotionen auslösen, etwa die Angst zu versagen oder Langeweile. Indem wir uns etwas anderem zuwenden, fühlen wir uns kurzfristig besser, langfristig aber deutlich schlechter, weil der Druck wächst. Was hilft? Erstens sollte man große Aufgaben in so kleine Schritte zerlegen, dass der erste Schritt fast lächerlich einfach wirkt, zum Beispiel nur die Datei zu öffnen. Zweitens ist es hilfreich, mit sich selbst nachsichtig zu sein. Studierende, die sich nach dem Aufschieben einer Prüfungsvorbereitung selbst verziehen hatten, schoben bei der nächsten Prüfung weniger auf als diejenigen, die sich heftige Vorwürfe machten. Zu strenge Selbstkritik verstärkt also genau das Problem, das sie eigentlich lösen soll.";
const vortragSprache =
  "Meine Damen und Herren, beeinflusst die Sprache, die wir sprechen, die Art, wie wir denken? Diese Frage beschäftigt die Wissenschaft seit über hundert Jahren. Lange galt die sogenannte starke These, nach der unsere Muttersprache unser Denken festlege, als widerlegt. Wer kein Wort für eine Farbe habe, so das Gegenargument, könne sie trotzdem sehen. Neuere Studien zeichnen allerdings ein differenzierteres Bild. Im Russischen gibt es zum Beispiel zwei verschiedene Grundwörter für Hellblau und Dunkelblau. In Experimenten konnten russischsprachige Versuchspersonen diese Farbtöne etwas schneller unterscheiden als englischsprachige. Noch eindrucksvoller ist das Beispiel einer australischen Sprache, in der es keine Wörter für links und rechts gibt. Ihre Sprecher beschreiben alles mit Himmelsrichtungen. Sie sagen also etwa, auf ihrem südlichen Bein sitze eine Ameise. Entsprechend wissen sie zu jedem Zeitpunkt, wo Norden ist, selbst in unbekannten Gebäuden. Die meisten Forschenden gehen daher heute von einer schwachen These aus. Sprache bestimmt unser Denken nicht, aber sie lenkt unsere Aufmerksamkeit auf bestimmte Aspekte der Welt. Für Sie als Sprachenlernende bedeutet das übrigens, dass eine neue Sprache Ihnen nicht nur neue Wörter schenkt, sondern auch neue Perspektiven.";

const hoeren4: Question[] = [
  // Dasar
  choose(H4, 1, { audio: vortragZugvoegel }, "Woran orientieren sich Zugvögel in der Nacht?", ["an den Sternen", "an der Sonne", "an Flüssen und Bergen"], "„Tagsüber hilft ihnen der Stand der Sonne, nachts die Sterne.“"),
  choose(H4, 1, { audio: vortragZugvoegel }, "Was zeigt das Beispiel der jungen Vögel?", ["Der Weg ist ihnen teilweise angeboren.", "Sie lernen den Weg von ihren Eltern.", "Sie fliegen nur kurze Strecken."], "Burung muda terbang sendirian tanpa induk dan tetap sampai, jadi rutenya sebagian bawaan lahir."),
  choose(H4, 1, { audio: vortragZugvoegel }, "Warum ist die Reise heute gefährlicher?", ["Es gibt weniger Orte, an denen die Vögel rasten können.", "Die Winter in Afrika sind kälter geworden.", "Die Vögel können das Magnetfeld schlechter wahrnehmen."], "Banyak tempat singgah hilang karena lahan basah dikeringkan."),
  // Menengah
  choose(H4, 2, { audio: vortragAufschieben }, "Was ist Prokrastination laut dem Vortrag vor allem?", ["ein Problem im Umgang mit Gefühlen", "ein Zeichen von Faulheit", "eine Folge schlechter Zeitplanung"], "Penelitian menunjukkan masalah utamanya adalah perasaan; malas dan perencanaan buruk hanya anggapan umum."),
  choose(H4, 2, { audio: vortragAufschieben }, "Was wird empfohlen, um mit einer Aufgabe anzufangen?", ["einen sehr kleinen ersten Schritt zu wählen", "sich eine feste Belohnung zu versprechen", "alle Ablenkungen auszuschalten"], "Pecah tugas besar sampai langkah pertama terasa sangat mudah, misalnya hanya membuka file."),
  choose(H4, 2, { audio: vortragAufschieben }, "Was ergab die Studie mit Studierenden?", ["Wer sich selbst verziehen hatte, schob danach weniger auf.", "Strenge Selbstkritik half bei der nächsten Prüfung.", "Die meisten Studierenden schoben gar nicht auf."], "Mahasiswa yang memaafkan diri sendiri menunda lebih sedikit; kritik diri yang keras justru memperparah."),
  // Mahir
  choose(H4, 3, { audio: vortragSprache }, "Was besagt die sogenannte starke These?", ["Die Muttersprache legt unser Denken fest.", "Alle Menschen denken gleich, egal welche Sprache sie sprechen.", "Farben werden in allen Sprachen gleich benannt."], "Konjunktiv I „festlege“ melaporkan isi tesis kuat: bahasa ibu menentukan cara berpikir."),
  choose(H4, 3, { audio: vortragSprache }, "Was zeigt das Beispiel der australischen Sprache?", ["Ihre Sprecher haben einen ausgezeichneten Orientierungssinn.", "Ihre Sprecher verlaufen sich oft in fremden Gebäuden.", "Diese Sprache hat besonders viele Farbwörter."], "Mereka selalu tahu arah utara, bahkan di gedung yang belum dikenal."),
  choose(H4, 3, { audio: vortragSprache }, "Welche Position vertreten die meisten Forschenden heute?", ["Sprache lenkt die Aufmerksamkeit, legt das Denken aber nicht fest.", "Die starke These ist inzwischen bewiesen.", "Sprache und Denken haben nichts miteinander zu tun."], "Tesis lemah: bahasa tidak menentukan pikiran, tetapi mengarahkan perhatian pada aspek tertentu."),
].map((q) => ({ ...q, prompt: `Hören Sie den Vortrag. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ================= SCHREIBEN =================

// ----- Teil 1: tulisan di forum, sekitar 150 kata -----

const schreiben1: Question[] = [
  // Dasar
  forum(
    1,
    "Sport im Verein oder lieber allein?",
    [
      "Äußern Sie Ihre Meinung dazu, ob man besser im Verein oder allein Sport treibt.",
      "Nennen Sie Gründe, warum viele Menschen keinem Sportverein beitreten.",
      "Nennen Sie andere Möglichkeiten, sich regelmäßig zu bewegen.",
      "Beschreiben Sie, welche Rolle Sportvereine in Ihrem Heimatland spielen.",
    ],
    ["Contoh konkret dari pengalaman sendiri (Wenn die anderen auf mich warten, …)."],
    "Ich habe die Beiträge in diesem Forum mit großem Interesse gelesen und möchte gern meine eigene Sicht schildern. Meiner Meinung nach ist Sport im Verein die bessere Wahl, weil man in einer Gruppe deutlich motivierter ist. Wenn die anderen auf mich warten, gehe ich auch bei Regen zum Training. Trotzdem verstehe ich gut, warum viele Menschen keinem Verein beitreten wollen. Die festen Trainingszeiten passen oft nicht zu Schichtarbeit oder kleinen Kindern, und außerdem kostet die Mitgliedschaft Geld. Wer flexibel bleiben möchte, kann auch auf andere Weise aktiv sein, zum Beispiel mit dem Fahrrad zur Arbeit fahren oder mit einer App zu Hause trainieren. In meinem Heimatland Indonesien sind Sportvereine übrigens weniger verbreitet als in Deutschland. Dort treffen sich viele Leute eher spontan, etwa am Sonntagmorgen zum gemeinsamen Joggen im Stadtzentrum. Alles in allem finde ich, dass jeder die Form wählen sollte, die zu seinem Alltag passt. Hauptsache, man bewegt sich regelmäßig.",
  ),
  forum(
    1,
    "Brauchen junge Menschen in der Stadt noch ein eigenes Auto?",
    [
      "Äußern Sie Ihre Meinung zu einem eigenen Auto in der Stadt.",
      "Nennen Sie Gründe, warum junge Menschen trotzdem ein Auto kaufen.",
      "Nennen Sie Alternativen zum eigenen Auto.",
      "Beschreiben Sie die Situation in Ihrem Heimatland.",
    ],
    ["Perbandingan Jerman dengan negara asal (In meinem Heimatland sieht die Lage ganz anders aus.)."],
    "In diesem Forum wird gerade diskutiert, ob junge Leute in der Stadt noch ein eigenes Auto brauchen. Ich persönlich bin der Ansicht, dass man in einer Großstadt gut darauf verzichten kann. Busse und Bahnen fahren häufig, und einen Parkplatz zu finden, ist ohnehin schwierig und teuer. Natürlich gibt es auch Gründe, die für ein Auto sprechen. Wer zum Beispiel früh morgens oder spät abends arbeitet, kann nicht immer öffentliche Verkehrsmittel nutzen. Außerdem ist ein Auto für viele junge Menschen ein Symbol für Freiheit. Dennoch gibt es heute zahlreiche Alternativen: Carsharing, Leihfahrräder oder E-Scooter sind in fast jeder Stadt verfügbar. Für einen Umzug oder einen Ausflug kann man sich ein Auto auch einfach für einen Tag mieten. In meinem Heimatland sieht die Lage ganz anders aus. Weil es in vielen Städten kaum gute öffentliche Verkehrsmittel gibt, besitzen fast alle Familien mindestens ein Motorrad. Zusammenfassend lässt sich sagen, dass ein eigenes Auto in einer deutschen Großstadt eher ein Luxus als eine Notwendigkeit ist.",
  ),
  // Menengah
  forum(
    2,
    "Sollten Beschäftigte ein Recht auf Homeoffice haben?",
    [
      "Äußern Sie Ihre Meinung zu einem gesetzlichen Recht auf Homeoffice.",
      "Nennen Sie Gründe, warum manche Arbeitgeber dagegen sind.",
      "Nennen Sie Berufe, in denen Homeoffice nicht möglich ist, und eine Alternative für sie.",
      "Nennen Sie Vorteile des Homeoffice für die Umwelt oder die Städte.",
    ],
    ["Mengakui keberatan lawan lalu menjawabnya (Diese Sorgen sind nachvollziehbar, lassen sich aber …)."],
    "Die Frage, ob es ein gesetzliches Recht auf Homeoffice geben sollte, wird derzeit heftig diskutiert. Ich bin der Meinung, dass Beschäftigte zumindest an zwei Tagen pro Woche zu Hause arbeiten dürfen sollten, sofern ihre Tätigkeit das zulässt. Viele Arbeitgeber stehen dem allerdings skeptisch gegenüber. Sie befürchten, dass die Kommunikation im Team leidet und sie die Leistung ihrer Mitarbeitenden schlechter kontrollieren können. Diese Sorgen sind nachvollziehbar, lassen sich aber durch klare Absprachen und regelmäßige Treffen im Büro entkräften. Zu bedenken ist auch, dass Homeoffice nicht für alle Berufe in Frage kommt. Pflegekräfte, Verkäuferinnen oder Handwerker können ihre Arbeit nun einmal nicht am Laptop erledigen. Für sie wären flexiblere Arbeitszeiten eine faire Alternative. Nicht zuletzt hat das Homeoffice Vorteile für die ganze Gesellschaft: Wenn weniger Menschen pendeln, sind die Straßen leerer und die Luft in den Städten wird sauberer. Insgesamt überwiegen für mich daher die Vorteile eines solchen Rechts.",
  ),
  forum(
    2,
    "Online-Vorlesungen statt Unterricht im Hörsaal?",
    [
      "Äußern Sie Ihre Meinung zu Online-Vorlesungen an Universitäten.",
      "Nennen Sie Gründe, warum viele Studierende den Präsenzunterricht vermissen.",
      "Nennen Sie Möglichkeiten, beide Formen zu kombinieren.",
      "Beschreiben Sie Ihre eigenen Erfahrungen mit Online-Unterricht.",
    ],
    ["Usul kompromi yang konkret (Am sinnvollsten wäre aus meiner Sicht …, während …)."],
    "Sollten Universitäten in Zukunft mehr Vorlesungen online anbieten? Meiner Ansicht nach hat diese Form des Lernens viele Vorteile, ersetzt den Präsenzunterricht aber nicht vollständig. Aufgezeichnete Vorlesungen kann man so oft ansehen, wie man möchte, und an das eigene Tempo anpassen. Das ist besonders für Studierende hilfreich, die nebenbei arbeiten oder Kinder betreuen. Trotzdem vermissen viele den Unterricht an der Uni, und das kann ich gut verstehen. Dort lernt man Kommilitonen kennen, bildet Lerngruppen und kann den Dozierenden direkt Fragen stellen. Gerade am Anfang des Studiums ist dieser Kontakt kaum zu ersetzen. Am sinnvollsten wäre aus meiner Sicht eine Kombination: Reine Wissensvermittlung könnte online stattfinden, während die Zeit an der Universität für Diskussionen und Gruppenarbeit genutzt wird. Ich selbst habe zwei Semester fast nur online studiert. Das war zwar praktisch, aber ich habe mich oft einsam gefühlt und konnte mich zu Hause schlechter konzentrieren. Deshalb plädiere ich für ein ausgewogenes Modell.",
  ),
  // Mahir
  forum(
    3,
    "Sollten beliebte Reiseziele die Zahl der Touristen begrenzen?",
    [
      "Äußern Sie Ihre Meinung zu einer Begrenzung der Besucherzahlen.",
      "Nennen Sie Gründe, warum Einheimische unter dem Massentourismus leiden.",
      "Nennen Sie andere Maßnahmen, mit denen man den Tourismus steuern könnte.",
      "Beschreiben Sie, welche wirtschaftlichen Folgen eine Begrenzung haben könnte.",
    ],
    ["Nominalisierung dan struktur B2 (die Umwandlung von Wohnungen, eine Abgabe, deren Einnahmen …).", "Pendapat yang bernuansa, bukan hitam-putih (… nur als letztes Mittel)."],
    "Immer mehr Städte und Regionen denken darüber nach, die Zahl ihrer Besucher zu begrenzen. Ich halte eine solche Maßnahme an besonders überlaufenen Orten für vertretbar, allerdings nur als letztes Mittel. Dass Einheimische unter dem Massentourismus leiden, ist unbestreitbar. In vielen Altstädten werden Wohnungen in Ferienapartments umgewandelt, sodass die Mieten steigen und Familien wegziehen müssen. Hinzu kommen Lärm, Müll und überfüllte Busse. Bevor man Besucher abweist, sollten jedoch andere Instrumente ausgeschöpft werden. Denkbar wären etwa eine Touristenabgabe, deren Einnahmen der Bevölkerung zugutekommen, oder Online-Reservierungen für bestimmte Sehenswürdigkeiten, wodurch sich die Besucherströme besser verteilen ließen. Nicht zu unterschätzen sind schließlich die wirtschaftlichen Folgen einer Begrenzung. Hotels, Restaurants und Geschäfte sind vielerorts auf Gäste angewiesen; weniger Touristen würden Arbeitsplätze gefährden. Auch auf Bali, woher ich komme, lebt ein großer Teil der Bevölkerung vom Tourismus. Entscheidend ist meiner Meinung nach daher, einen Ausgleich zwischen den Interessen der Gäste und denen der Einheimischen zu finden.",
  ),
  forum(
    3,
    "Künstliche Intelligenz beim Lernen – Hilfe oder Gefahr?",
    [
      "Äußern Sie Ihre Meinung zum Einsatz von KI-Programmen beim Lernen.",
      "Nennen Sie Gründe, warum viele Lehrkräfte solche Programme kritisch sehen.",
      "Nennen Sie Regeln, die für den Umgang mit KI an Schulen gelten sollten.",
      "Nennen Sie Vorteile von KI für Menschen, die eine Fremdsprache lernen.",
    ],
    ["Penghubung dua bagian (zwar … aber, nicht nur … sondern auch, je … desto).", "Passiv mit Modalverb untuk aturan (… sollte offengelegt werden / … darf nicht verwendet werden)."],
    "Kaum ein Thema wird an Schulen und Universitäten derzeit so leidenschaftlich diskutiert wie der Einsatz künstlicher Intelligenz. Ich sehe in solchen Programmen zwar eine große Chance, halte aber klare Grenzen für unverzichtbar. Die Skepsis vieler Lehrkräfte kann ich nachvollziehen. Wenn ein Programm in Sekunden einen ganzen Aufsatz schreibt, lässt sich kaum noch überprüfen, was Schülerinnen und Schüler selbst geleistet haben. Zudem besteht die Gefahr, dass man das eigenständige Denken verlernt, je öfter man sich auf die Maschine verlässt. Deshalb sollten verbindliche Regeln gelten: Bei Hausaufgaben müsste offengelegt werden, wofür KI genutzt wurde, und in Prüfungen dürfte sie nur verwendet werden, wenn die Aufgabe ausdrücklich darauf ausgelegt ist. Für Sprachenlernende bietet KI dagegen enorme Vorteile. Man kann jederzeit Gespräche üben, bekommt sofort Rückmeldung zu Fehlern und kann sich schwierige Grammatik so oft erklären lassen, wie man möchte. Alles in allem ist KI also nicht nur eine Gefahr, sondern auch ein wertvolles Werkzeug, wenn man verantwortungsvoll damit umgeht.",
  ),
];

// ----- Teil 2: pesan formal, sekitar 100 kata -----

const schreiben2: Question[] = [
  // Dasar
  nachricht(
    1,
    "Sie haben im letzten Monat einen Deutschkurs an der Sprachschule »Lingua Plus« abgeschlossen und die Prüfung bestanden. Das Zertifikat haben Sie aber noch nicht bekommen. Schreiben Sie an die Sprachschule.",
    ["Beschreiben Sie das Problem.", "Erklären Sie, warum Sie das Zertifikat dringend brauchen.", "Bitten Sie um eine schnelle Lösung.", "Fragen Sie, ob Sie es auch persönlich abholen können."],
    ["Menyebut data konkret (nama kursus, tanggal ujian)."],
    "Sehr geehrte Damen und Herren,\nim Juni habe ich an Ihrer Schule den Intensivkurs B2 besucht und am 28. Juni die Abschlussprüfung bestanden. Leider habe ich das Zertifikat bis heute nicht erhalten, obwohl mir gesagt wurde, dass es innerhalb von zwei Wochen per Post kommt. Ich brauche das Dokument dringend, weil ich mich bis Ende des Monats für ein Studium bewerben möchte. Ohne Sprachnachweis wird meine Bewerbung nicht berücksichtigt. Ich wäre Ihnen daher sehr dankbar, wenn Sie sich möglichst schnell um die Angelegenheit kümmern könnten. Wäre es vielleicht auch möglich, das Zertifikat persönlich im Sekretariat abzuholen?\nMit freundlichen Grüßen\nDewi Lestari",
  ),
  nachricht(
    1,
    "In Ihrer Mietwohnung funktioniert seit einer Woche die Heizung nicht. Schreiben Sie an die Hausverwaltung, Frau Krüger.",
    ["Beschreiben Sie das Problem.", "Erklären Sie, welche Folgen es für Sie hat.", "Bitten Sie darum, schnell einen Handwerker zu schicken.", "Nennen Sie Zeiten, zu denen Sie zu Hause sind."],
    ["Akibat dijelaskan secara jelas tetapi tetap sopan, tanpa nada marah."],
    "Sehr geehrte Frau Krüger,\nich wohne in der Lindenstraße 12, dritter Stock links, und wende mich mit einem dringenden Anliegen an Sie. Seit letztem Montag funktioniert in meiner Wohnung die Heizung nicht mehr; alle Heizkörper bleiben kalt. Da die Temperaturen nachts inzwischen unter null Grad fallen, ist es in der Wohnung sehr kalt geworden. Mein kleiner Sohn hat sich bereits erkältet. Ich möchte Sie deshalb bitten, so bald wie möglich einen Handwerker zu schicken. Ich bin montags bis donnerstags ab 16 Uhr und am Freitag den ganzen Tag zu Hause. Vielen Dank im Voraus für Ihre Hilfe.\nMit freundlichen Grüßen\nAndi Pratama",
  ),
  // Menengah
  nachricht(
    2,
    "Sie sollen nächste Woche bei einem wichtigen Kundentermin eine Präsentation halten. An diesem Tag haben Sie aber einen Termin, den Sie nicht verschieben können. Schreiben Sie an Ihre Vorgesetzte, Frau Dr. Hoffmann.",
    ["Entschuldigen Sie sich höflich.", "Erklären Sie den Grund.", "Schlagen Sie vor, wer die Präsentation übernehmen könnte.", "Bieten Sie Ihre Unterstützung bei der Vorbereitung an."],
    ["Usul dengan Konjunktiv II (Ich würde vorschlagen, dass … / Herr … könnte …)."],
    "Sehr geehrte Frau Dr. Hoffmann,\nleider muss ich Ihnen mitteilen, dass ich die Präsentation beim Kundentermin am kommenden Donnerstag nicht halten kann. Das tut mir sehr leid, zumal ich weiß, wie wichtig dieser Kunde für uns ist. An diesem Tag findet meine Einbürgerungsfeier im Rathaus statt, deren Termin von der Behörde festgelegt wurde und nicht verschoben werden kann. Ich würde vorschlagen, dass mein Kollege Herr Yilmaz die Präsentation übernimmt, da er das Projekt von Anfang an begleitet hat. Selbstverständlich bereite ich die Folien bis Dienstag vollständig vor und gehe sie gern mit ihm gemeinsam durch.\nMit freundlichen Grüßen\nRatna Sari",
  ),
  nachricht(
    2,
    "Sie sind im Elternbeirat der Schule Ihrer Tochter. Die Schule plant eine Klassenfahrt, die für viele Familien zu teuer ist. Schreiben Sie an den Schulleiter, Herrn Becker.",
    ["Bedanken Sie sich für die Organisation der Fahrt.", "Beschreiben Sie das Problem.", "Machen Sie einen Vorschlag.", "Bitten Sie um ein Gespräch."],
    ["Kritik disampaikan dengan halus setelah ucapan terima kasih (Allerdings …)."],
    "Sehr geehrter Herr Becker,\nzunächst möchte ich mich im Namen des Elternbeirats herzlich dafür bedanken, dass die Schule eine Klassenfahrt nach Berlin für die siebten Klassen organisiert. Allerdings haben sich in den letzten Tagen mehrere Eltern an uns gewandt, für die der Preis von 450 Euro kaum zu bezahlen ist. Wir befürchten, dass einige Kinder deshalb zu Hause bleiben müssen. Wir würden vorschlagen, ein günstigeres Ziel in der Nähe zu wählen oder einen Teil der Kosten durch einen Schulbasar zu finanzieren. Wäre es möglich, dass wir uns in den nächsten zwei Wochen zu einem Gespräch treffen?\nMit freundlichen Grüßen\nSiti Nurhaliza",
  ),
  // Mahir
  nachricht(
    3,
    "Sie haben vor drei Wochen bei einem Online-Möbelhändler einen Schreibtisch bestellt. Er wurde beschädigt geliefert, und der Kundenservice ist telefonisch nicht zu erreichen. Schreiben Sie an den Händler.",
    ["Beschreiben Sie das Problem genau.", "Äußern Sie Ihre Unzufriedenheit mit dem Kundenservice.", "Fordern Sie eine konkrete Lösung.", "Setzen Sie eine Frist."],
    ["Nada tegas namun tetap formal (Ich erwarte daher …, Ich bitte Sie, … bis spätestens …).", "Struktur B2: Passiv (wurde … geliefert), Partizipialattribut (der bereits bezahlte Betrag)."],
    "Sehr geehrte Damen und Herren,\nam 2. Oktober habe ich bei Ihnen den Schreibtisch »Nordic« bestellt (Bestellnummer 77341). Der Tisch wurde gestern geliefert, allerdings ist die Tischplatte an zwei Stellen tief zerkratzt und eine Ecke abgebrochen. Fotos der Schäden finden Sie im Anhang. Besonders ärgerlich finde ich, dass ich Ihren Kundenservice trotz mehrerer Versuche telefonisch nicht erreichen konnte. Ich erwarte daher, dass Sie mir umgehend einen neuen, unbeschädigten Schreibtisch liefern und den beschädigten auf Ihre Kosten abholen lassen. Alternativ bitte ich um die Erstattung des bereits bezahlten Betrags. Bitte teilen Sie mir bis spätestens 25. Oktober mit, wie Sie vorgehen möchten.\nMit freundlichen Grüßen\nBayu Wicaksono",
  ),
  nachricht(
    3,
    "Sie möchten an einer Weiterbildung »Projektmanagement« teilnehmen, die an fünf Freitagen stattfindet. Schreiben Sie an Frau Schuster aus der Personalabteilung.",
    ["Nennen Sie die Weiterbildung und erklären Sie, warum sie für Ihre Arbeit nützlich ist.", "Bitten Sie um Übernahme der Kosten.", "Erklären Sie, wie Ihre Aufgaben in dieser Zeit erledigt werden.", "Bitten Sie um eine Rückmeldung bis zu einem bestimmten Datum."],
    ["Argumentasi manfaat bagi perusahaan, bukan hanya bagi diri sendiri.", "Nominalisierung yang wajar (die Übernahme der Kosten, eine Rückmeldung, die Anmeldung)."],
    "Sehr geehrte Frau Schuster,\nhiermit möchte ich die Teilnahme an der Weiterbildung »Projektmanagement« der Industrie- und Handelskammer beantragen, die von März bis April an fünf Freitagen stattfindet. Da ich seit Januar immer häufiger die Koordination kleinerer Projekte übernehme, würden mir die Inhalte des Kurses, etwa Zeitplanung und Budgetkontrolle, unmittelbar bei meiner Arbeit helfen. Ich wäre Ihnen sehr dankbar, wenn das Unternehmen die Kursgebühr von 890 Euro übernehmen könnte. Meine laufenden Aufgaben habe ich bereits mit meinem Team abgesprochen; dringende Anfragen würde meine Kollegin Frau Lange an diesen Tagen bearbeiten. Da die Anmeldefrist am 15. Februar endet, wäre ich für eine Rückmeldung bis zum 10. Februar dankbar.\nMit freundlichen Grüßen\nHendra Gunawan",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: presentasi sekitar 4 menit -----

const sprechen1: Question[] = [
  // Dasar
  vortrag(
    1,
    "Sprachen lernen – mit einer App oder im Kurs?",
    ["Flexibilität", "Kosten", "Kontakt zu anderen Lernenden", "Motivation", "Korrektur durch Lehrkräfte"],
    ["Ungkapan peralihan sederhana yang jelas (Zuerst …, Danach …, Ein weiterer Vorteil ist …)."],
    "In meinem Vortrag geht es um die Frage, ob man eine Sprache besser mit einer App oder in einem Kurs lernt. Zuerst erzähle ich von meinen eigenen Erfahrungen, danach spreche ich über Vor- und Nachteile, und zum Schluss sage ich Ihnen meine Meinung. Ich habe vor drei Jahren mit einer kostenlosen App angefangen, Deutsch zu lernen. Am Anfang war das sehr motivierend, weil ich jeden Tag ein paar Minuten in der U-Bahn üben konnte. Nach einigen Monaten habe ich aber gemerkt, dass ich zwar viele Wörter kannte, aber kaum sprechen konnte. Deshalb habe ich mich für einen Kurs an der Volkshochschule angemeldet. Der größte Vorteil von Apps ist sicher die Flexibilität, und außerdem sind sie meistens billig. Ein Kurs ist teurer, und man muss zu festen Zeiten kommen. Dafür wird man dort von einer Lehrkraft korrigiert und kann mit anderen Lernenden sprechen. Meiner Meinung nach ist eine Kombination ideal: Im Kurs lernt man sprechen, und mit der App wiederholt man die Vokabeln. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    1,
    "Mit dem Fahrrad zur Arbeit?",
    ["Gesundheit", "Zeit", "Wetter", "Sicherheit im Straßenverkehr", "Kosten"],
    ["Pengalaman pribadi dengan detail (jarak, waktu, kejadian)."],
    "Ich möchte heute über das Thema »Mit dem Fahrrad zur Arbeit« sprechen. Mein Vortrag hat drei Teile: Zuerst berichte ich, wie ich selbst zur Arbeit komme, dann nenne ich Vor- und Nachteile, und am Ende sage ich meine Meinung. Seit letztem Frühling fahre ich fast jeden Tag mit dem Rad ins Büro. Die Strecke ist acht Kilometer lang, und ich brauche ungefähr eine halbe Stunde, also kaum länger als mit dem Bus. Ein großer Vorteil ist natürlich die Gesundheit. Ich fühle mich fitter und schlafe besser. Außerdem spare ich jeden Monat das Geld für die Fahrkarte. Es gibt aber auch Nachteile. Bei Regen oder Schnee macht das Fahren keinen Spaß, und auf manchen Straßen gibt es keinen Radweg, sodass es gefährlich werden kann. Einmal wäre ich fast von einem Auto angefahren worden. Trotzdem bin ich der Meinung, dass sich das Fahrrad lohnt, wenn die Strecke nicht zu lang ist. Die Städte sollten aber mehr sichere Radwege bauen. Das war mein Vortrag. Vielen Dank fürs Zuhören.",
  ),
  // Menengah
  vortrag(
    2,
    "Wohnen in der Stadt oder auf dem Land?",
    ["Mieten und Wohnungsgröße", "Arbeitsplätze", "Kultur und Freizeit", "Natur und Ruhe", "Verkehrsanbindung"],
    ["Perbandingan dengan Komparativ dan penghubung (je … desto, während, im Gegensatz zu)."],
    "Mein Thema heute lautet »Wohnen in der Stadt oder auf dem Land?«. Ich werde zunächst kurz von meiner eigenen Wohnsituation erzählen, anschließend die Vor- und Nachteile beider Wohnformen vergleichen und zum Schluss meine persönliche Meinung äußern. Aufgewachsen bin ich in einem Dorf auf Java, doch seit meinem Studium lebe ich in einer Großstadt. Den Umzug habe ich damals vor allem wegen der Arbeitsmöglichkeiten gemacht. Im Gegensatz zum Land findet man in der Stadt viel leichter einen Job, und auch das kulturelle Angebot ist deutlich größer: Kinos, Museen, Konzerte, alles ist in wenigen Minuten erreichbar. Andererseits sind die Mieten in der Stadt enorm hoch. Je zentraler man wohnt, desto kleiner ist meistens die Wohnung. Auf dem Land bekommt man für das gleiche Geld oft ein ganzes Haus mit Garten und genießt Ruhe und Natur. Dafür ist man dort fast immer auf ein Auto angewiesen, weil Busse nur selten fahren. Für mich persönlich überwiegen im Moment die Vorteile der Stadt. Wenn ich aber eines Tages Kinder habe, könnte ich mir gut vorstellen, aufs Land zu ziehen. Damit komme ich zum Schluss. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    2,
    "Ein Jahr Pause nach der Schule?",
    ["Reisen", "Arbeiten oder Freiwilligendienst", "berufliche Orientierung", "Kosten", "späterer Studienbeginn"],
    ["Menyebut contoh dari orang lain sebagai tambahan pengalaman sendiri (Eine Freundin von mir …)."],
    "In meinem Vortrag beschäftige ich mich mit der Frage, ob es sinnvoll ist, nach der Schule ein Jahr Pause zu machen, bevor man ein Studium oder eine Ausbildung beginnt. Zunächst schildere ich meine eigene Erfahrung, dann gehe ich auf Vor- und Nachteile ein, und abschließend sage ich, was ich davon halte. Nach meinem Schulabschluss habe ich ein Jahr in einem Waisenhaus auf Sumatra mitgearbeitet. Ursprünglich wollte ich Wirtschaft studieren, aber durch die Arbeit mit den Kindern habe ich gemerkt, dass mich soziale Berufe viel mehr interessieren. Genau darin sehe ich den größten Vorteil eines solchen Jahres: Man gewinnt Zeit zur Orientierung und wird selbstständiger. Wer reist, lernt außerdem andere Kulturen und Sprachen kennen. Natürlich gibt es auch Nachteile. Ein Jahr im Ausland kann sehr teuer sein, und man beginnt das Berufsleben später als andere. Eine Freundin von mir hat ihr Jahr eher ziellos verbracht und danach nur schwer wieder ins Lernen gefunden. Meiner Ansicht nach lohnt sich eine Pause vor allem dann, wenn man sie gut plant und ein klares Ziel hat. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  // Mahir
  vortrag(
    3,
    "Fast Fashion – sollten wir weniger Kleidung kaufen?",
    ["Arbeitsbedingungen in den Produktionsländern", "Umweltbelastung", "Preise", "Secondhand und Reparatur", "Verantwortung von Politik und Verbrauchern"],
    ["Struktur B2 yang bervariasi: Passiv mit Modalverb (müsste … kontrolliert werden), Partizipialattribut (die billig produzierte Kleidung).", "Menimbang tanggung jawab beberapa pihak, bukan hanya pendapat pribadi."],
    "Mein Vortrag widmet sich einem Thema, das uns alle betrifft, sobald wir ein Kleidungsstück kaufen, nämlich Fast Fashion. Ich werde zuerst darauf eingehen, welche Rolle Mode in meinem eigenen Alltag spielt, anschließend die Vor- und Nachteile billig produzierter Kleidung beleuchten und zum Schluss meinen Standpunkt darlegen. Bis vor zwei Jahren habe ich fast jeden Monat neue T-Shirts oder Hosen gekauft, oft im Angebot und ohne lange nachzudenken. Ein Dokumentarfilm über eine Textilfabrik in Bangladesch hat meine Einstellung grundlegend verändert. Unbestreitbar ist, dass günstige Mode auch Vorteile hat: Menschen mit geringem Einkommen können sich modisch kleiden, und in den Produktionsländern entstehen Arbeitsplätze. Diesen Vorteilen stehen jedoch gravierende Nachteile gegenüber. Die Beschäftigten arbeiten häufig unter gefährlichen Bedingungen für sehr niedrige Löhne, und die Herstellung verbraucht riesige Mengen an Wasser und Chemikalien. Meiner Auffassung nach liegt die Verantwortung sowohl bei den Verbrauchern als auch bei der Politik. Jeder Einzelne kann weniger, dafür hochwertigere Kleidung kaufen, Secondhand-Läden nutzen oder Kleidung reparieren lassen. Gleichzeitig müssten die Lieferketten der Unternehmen strenger kontrolliert werden. Damit bin ich am Ende meines Vortrags angelangt und bedanke mich für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    3,
    "Arztbesuch per Video – ein Modell für die Zukunft?",
    ["ländliche Regionen", "Wartezeiten", "Grenzen der Diagnose", "Datenschutz", "ältere Patientinnen und Patienten"],
    ["Konjunktiv I untuk mengutip pendapat orang lain (Mein Arzt meinte, eine Videosprechstunde ersetze …).", "Pendapat berimbang dengan syarat yang jelas (… vorausgesetzt, dass …)."],
    "In meinem heutigen Vortrag möchte ich der Frage nachgehen, ob die Videosprechstunde beim Arzt ein Modell für die Zukunft ist. Nach einem kurzen persönlichen Erlebnis werde ich Chancen und Risiken gegenüberstellen und abschließend meine eigene Position begründen. Im vergangenen Winter hatte ich eine starke Erkältung und konnte kaum das Haus verlassen. Statt stundenlang im Wartezimmer zu sitzen, habe ich mit meinem Hausarzt per Video gesprochen und das Rezept direkt aufs Handy bekommen. Mein Arzt meinte allerdings, eine Videosprechstunde ersetze keine gründliche Untersuchung. Damit ist bereits ein zentraler Nachteil genannt: Vieles lässt sich über den Bildschirm nicht feststellen, etwa ob die Lunge frei ist. Hinzu kommen Bedenken beim Datenschutz, schließlich handelt es sich um äußerst sensible Informationen. Andererseits bietet die Telemedizin gerade für ländliche Regionen, in denen Arztpraxen schließen, enorme Vorteile. Patienten sparen lange Wege, und die Wartezeiten verkürzen sich. Ältere Menschen, die mit der Technik nicht vertraut sind, dürfen dabei aber nicht abgehängt werden. Ich bin daher der Auffassung, dass Videosprechstunden eine sinnvolle Ergänzung darstellen, vorausgesetzt, dass niemand dazu gezwungen wird. Ich bedanke mich für Ihre Aufmerksamkeit und freue mich auf Ihre Fragen.",
  ),
];

// ----- Teil 2: diskusi dengan pasangan sekitar 5 menit -----

const sprechen2: Question[] = [
  // Dasar
  diskussion(
    1,
    "Sollte es an allen Schulen eine Schuluniform geben?",
    ["Gemeinschaftsgefühl", "Kosten für Familien", "Mode und Markenkleidung", "persönliche Freiheit", "Erfahrungen aus Ihrem Heimatland"],
    ["Contoh dari negara asal (In Indonesien tragen alle Schüler …)."],
    "A: Ich bin für eine Schuluniform. In Indonesien tragen alle Schülerinnen und Schüler eine Uniform, und niemand wird wegen seiner Kleidung ausgelacht.\nB: Das ist ein gutes Argument. Aber ich finde, Jugendliche sollten selbst entscheiden dürfen, was sie anziehen. Kleidung gehört doch zur Persönlichkeit.\nA: Da haben Sie recht, aber in der Freizeit können sie ja tragen, was sie wollen. Und Eltern sparen Geld, weil teure Markenkleidung in der Schule keine Rolle mehr spielt.\nB: Na ja, eine Uniform kostet auch Geld, vor allem wenn die Kinder schnell wachsen. Wie sehen Sie das?\nA: Stimmt, das ist ein Problem. Vielleicht könnte die Schule gebrauchte Uniformen günstig verkaufen.\nB: Das wäre eine gute Lösung. Also, wir sind uns nicht ganz einig: Sie sind klar dafür, ich bin eher skeptisch. Aber wir finden beide, dass die Kosten niedrig bleiben müssen.",
  ),
  diskussion(
    1,
    "Urlaub lieber im eigenen Land oder im Ausland?",
    ["Kosten", "Umwelt", "andere Kulturen kennenlernen", "Sprache", "Erholung"],
    ["Mengusulkan kompromi sederhana di akhir (Vielleicht wäre es am besten, …)."],
    "A: Ich mache am liebsten Urlaub im Ausland. Dort lerne ich eine andere Kultur kennen und kann meine Sprachkenntnisse verbessern.\nB: Das verstehe ich. Ich bleibe aber lieber im eigenen Land. Die Reise ist kürzer und billiger, und ich kann mich besser erholen, weil ich keinen Stress mit Visum oder Sprache habe.\nA: Aber ist es nicht langweilig, immer dieselben Orte zu sehen?\nB: Überhaupt nicht. Es gibt so viele Regionen, die ich noch nicht kenne. Außerdem ist es besser für die Umwelt, wenn man nicht fliegt.\nA: Das ist ein wichtiger Punkt, da gebe ich Ihnen recht. Vielleicht wäre es am besten, nur alle zwei Jahre eine große Reise zu machen und sonst im Land zu bleiben.\nB: Mit diesem Kompromiss bin ich einverstanden. Wir sind uns also einig, dass beides Vorteile hat, aber man nicht jedes Jahr weit fliegen muss.",
  ),
  // Menengah
  diskussion(
    2,
    "Sollte der öffentliche Nahverkehr kostenlos sein?",
    ["Umwelt und Verkehr", "Finanzierung", "Qualität und überfüllte Busse", "soziale Gerechtigkeit", "Erfahrungen anderer Städte"],
    ["Mengajukan pertanyaan kritis tentang pembiayaan atau pelaksanaan (Wer soll das bezahlen?)."],
    "A: Ich fände kostenlose Busse und Bahnen eine sehr gute Idee. Wenn das Ticket nichts kostet, lassen viel mehr Menschen ihr Auto stehen, und die Luft in den Städten wird besser.\nB: Grundsätzlich klingt das sympathisch, aber wer soll das bezahlen? Am Ende müssten die Steuern steigen.\nA: Das stimmt, aber auch Autofahrer würden davon profitieren, weil es weniger Staus gäbe. Außerdem ist es gerecht, denn Menschen mit wenig Geld könnten sich Mobilität leisten.\nB: Ich habe gelesen, dass in manchen Städten mit kostenlosem Nahverkehr die Busse plötzlich völlig überfüllt waren. Was nützt ein Gratisticket, wenn man nicht mitkommt?\nA: Da haben Sie einen Punkt. Dann müsste man gleichzeitig mehr Busse einsetzen.\nB: Genau. Vielleicht wäre ein sehr günstiges Monatsticket ein guter Kompromiss.\nA: Damit kann ich leben. Wir sind uns also einig, dass der Nahverkehr billiger werden sollte, aber nur, wenn auch das Angebot besser wird.",
  ),
  diskussion(
    2,
    "Sollten Eltern die Smartphones ihrer Kinder kontrollieren dürfen?",
    ["Schutz vor Gefahren", "Privatsphäre", "Vertrauen", "Alter der Kinder", "Medienkompetenz"],
    ["Membedakan menurut usia atau situasi (Bei Zehnjährigen …, bei Sechzehnjährigen dagegen …)."],
    "A: Meiner Meinung nach sollten Eltern die Handys ihrer Kinder kontrollieren dürfen. Im Internet gibt es viele Gefahren, zum Beispiel Mobbing oder Fremde, die Kinder ansprechen.\nB: Das sehe ich ein bisschen anders. Wenn Eltern heimlich Nachrichten lesen, zerstört das das Vertrauen. Auch Kinder haben ein Recht auf Privatsphäre.\nA: Aber ein Zehnjähriger kann die Risiken doch noch gar nicht einschätzen.\nB: Bei Zehnjährigen gebe ich Ihnen recht. Bei Sechzehnjährigen dagegen finde ich Kontrolle übertrieben. Wichtiger ist, dass Kinder lernen, selbst verantwortungsvoll mit dem Handy umzugehen.\nA: Einverstanden, Medienkompetenz ist entscheidend. Vielleicht könnte man die Kontrolle mit zunehmendem Alter schrittweise reduzieren.\nB: Und vor allem offen darüber sprechen, statt heimlich zu kontrollieren.\nA: Gut, dann fassen wir zusammen: Bei kleinen Kindern ist Kontrolle sinnvoll, bei älteren sollte man eher auf Gespräche und Vertrauen setzen.",
  ),
  // Mahir
  diskussion(
    3,
    "Sollten ältere Autofahrer regelmäßig ihre Fahrtauglichkeit nachweisen müssen?",
    ["Verkehrssicherheit", "Diskriminierung wegen des Alters", "Mobilität auf dem Land", "ärztliche Untersuchung", "Alternativen zum Führerscheinentzug"],
    ["Argumen bernuansa dengan struktur B2 (Es sollte nicht pauschal …, sondern …; Passiv mit Modalverb).", "Merespons argumen statistik atau keadilan lawan dengan contoh tandingan."],
    "A: Ich halte regelmäßige Tests ab einem bestimmten Alter für sinnvoll. Seh- und Reaktionsvermögen lassen nun einmal nach, und im Straßenverkehr geht es um Menschenleben.\nB: Das ist zweifellos richtig, trotzdem empfinde ich eine Altersgrenze als diskriminierend. Junge Fahranfänger verursachen statistisch gesehen deutlich mehr Unfälle, und niemand verlangt von ihnen jährliche Prüfungen.\nA: Ein berechtigter Einwand. Allerdings könnte man die Untersuchung ja nicht als Strafe verstehen, sondern als Vorsorge, ähnlich wie einen Gesundheitscheck.\nB: Mag sein, aber bedenken Sie die Folgen. Wer auf dem Land wohnt und seinen Führerschein verliert, ist praktisch von der Außenwelt abgeschnitten.\nA: Deshalb müsste der Führerschein ja nicht sofort entzogen werden. Denkbar wäre etwa eine Einschränkung, zum Beispiel nur tagsüber oder nur in der Umgebung zu fahren.\nB: Mit einer solchen abgestuften Lösung könnte ich mich eher anfreunden, sofern sie vom Gesundheitszustand und nicht allein vom Alter abhängt.\nA: Dann halten wir fest: Wir sind uns einig, dass Sicherheit wichtig ist, sehen eine feste Altersgrenze aber unterschiedlich.",
  ),
  diskussion(
    3,
    "Sollten Influencer strenger kontrolliert werden?",
    ["Kennzeichnung von Werbung", "Vorbildfunktion für Jugendliche", "Meinungsfreiheit", "Verantwortung der Plattformen", "Gesundheitsthemen"],
    ["Membedakan beberapa aspek masalah (Werbung vs. Meinungsfreiheit) dan menyimpulkan di mana sepakat."],
    "A: Ich bin für strengere Regeln. Viele Jugendliche merken gar nicht, dass ein Produkt bezahlt beworben wird, weil die Werbung als persönliche Empfehlung getarnt ist.\nB: Bei der Werbung stimme ich Ihnen zu, die muss eindeutig gekennzeichnet werden. Aber eine allgemeine Kontrolle von Inhalten halte ich für gefährlich, denn das würde die Meinungsfreiheit einschränken.\nA: Es geht mir nicht um Meinungen, sondern um Fälle, in denen etwa Diätpillen oder riskante Finanzprodukte empfohlen werden. Da steht die Gesundheit junger Menschen auf dem Spiel.\nB: Das ist nachvollziehbar. Nur frage ich mich, wer das überwachen soll. Bei Millionen von Videos wären die Behörden völlig überfordert.\nA: Deshalb sollten vor allem die Plattformen in die Pflicht genommen werden. Sie verdienen schließlich am meisten daran.\nB: Da sind wir einer Meinung. Zusammenfassend würde ich sagen: Werbung und gefährliche Gesundheitstipps sollten strenger geregelt werden, Meinungsäußerungen aber nicht.",
  ),
];

// ================= TAMBAHAN: minimal 15 soal per tugas objektif =================

// ----- Lesen Teil 1 -----

const meinungSonntag =
  "Thema: Sollten Geschäfte auch am Sonntag öffnen dürfen?\na) Ulrike, 58, Verkäuferin: »Ich arbeite schon samstags bis acht Uhr abends. Wenn jetzt auch noch der Sonntag dazukäme, hätte ich praktisch kein Familienleben mehr. Meine Enkel sehe ich ohnehin nur sonntags. Wer einkaufen will, hat dafür sechs Tage in der Woche Zeit.«\nb) Malte, 31, Krankenpfleger: »Ich arbeite im Schichtdienst, oft auch am Wochenende. An meinen freien Tagen sind die Läden manchmal schon zu, wenn ich nach der Nachtschicht ausgeschlafen habe. Für Leute wie mich wäre es eine echte Erleichterung, wenn die Supermärkte auch sonntags regulär geöffnet hätten.«\nc) Yasemin, 42, Inhaberin einer Buchhandlung: »Große Ketten könnten sich längere Öffnungszeiten problemlos leisten. Ich dagegen müsste zusätzliches Personal einstellen oder selbst jeden Sonntag im Laden stehen. Am Ende würden nur die Großen davon profitieren. Gegen ein paar verkaufsoffene Sonntage im Jahr, etwa bei einem Stadtfest, habe ich allerdings nichts.«\nd) Bernd, 66, Pfarrer im Ruhestand: »Der Sonntag ist einer der wenigen Tage, an denen fast alle gleichzeitig freihaben. Das ist ein Wert an sich, ob man nun in die Kirche geht oder nicht. Vereine, Familien und Freundeskreise leben davon, dass man sich an diesem Tag verabreden kann.«";
const namenSonntag = ["a – Ulrike", "b – Malte", "c – Yasemin", "d – Bernd"];

const meinungDuzen =
  "Thema: Duzen am Arbeitsplatz – mehr Nähe oder falsche Vertrautheit?\na) Leonie, 29, Mitarbeiterin eines Start-ups: »Bei uns duzen sich alle, auch die Geschäftsführerin. Das hat mir anfangs die Hemmung genommen, Fragen zu stellen oder Kritik zu äußern. Ein Allheilmittel ist das Du aber nicht. Wer darüber entscheidet, wer befördert wird, hat trotzdem die Macht – egal, wie man ihn anredet.«\nb) Rüdiger, 57, Abteilungsleiter in einer Versicherung: »Als die Firmenleitung vor zwei Jahren das Du für alle einführte, hielt ich das für eine Modeerscheinung. Inzwischen muss ich zugeben, dass die Atmosphäre in meinem Team lockerer geworden ist. Schwierig finde ich es nur, wenn ich jemandem eine unangenehme Nachricht überbringen muss; mit dem Sie fiel mir das leichter.«\nc) Natascha, 38, Personalberaterin: »Ich rate Unternehmen davon ab, das Du von oben anzuordnen. Eine solche Vorschrift empfinden gerade ältere Beschäftigte oft als übergriffig. Besser ist es, wenn sich Teams selbst darauf einigen – und wenn respektiert wird, dass jemand lieber beim Sie bleibt.«\nd) Kemal, 45, Handwerksmeister: »In meinem Betrieb hat man sich schon immer geduzt, vom Lehrling bis zum Chef. Das ist im Handwerk eben so üblich. Kunden gegenüber bleibe ich aber grundsätzlich beim Sie, selbst wenn sie mir das Du anbieten. Da will ich eine gewisse Distanz wahren.«";
const namenDuzen = ["a – Leonie", "b – Rüdiger", "c – Natascha", "d – Kemal"];

const lesen1Plus: Question[] = [
  wer(1, meinungSonntag, namenSonntag, "Wer befürchtet, kaum noch Zeit für die eigene Familie zu haben?", "a", "Ulrike: bila hari Minggu ikut menjadi hari kerja, ia „praktisch kein Familienleben mehr“. Bernd memang menyebut keluarga, tetapi sebagai nilai hari Minggu bagi semua orang, bukan kekhawatiran tentang keluarganya sendiri."),
  wer(1, meinungSonntag, namenSonntag, "Wer würde wegen seiner Arbeitszeiten selbst von geöffneten Läden am Sonntag profitieren?", "b", "Malte bekerja bergiliran (Schichtdienst); toko kadang-kadang sudah tutup saat ia bangun, jadi supermarket yang buka hari Minggu akan memudahkannya. Yasemin justru pemilik toko yang merasa dirugikan."),
  wer(2, meinungSonntag, namenSonntag, "Wer ist gegen eine allgemeine Öffnung am Sonntag, akzeptiert aber Ausnahmen?", "c", "Yasemin khawatir hanya jaringan besar yang untung, tetapi tidak keberatan dengan beberapa „verkaufsoffene Sonntage“ saat festival kota. Ulrike dan Bernd juga menolak, tetapi tidak menyebut pengecualian apa pun; Malte justru mendukung."),
  wer(3, meinungDuzen, namenDuzen, "Wer hat seine anfängliche Skepsis inzwischen teilweise aufgegeben?", "b", "Rüdiger dulu menganggap Du hanya tren sesaat (Modeerscheinung), kini mengakui suasana tim lebih santai; „teilweise“ karena ia masih merasa sulit menyampaikan kabar buruk. Leonie sejak awal merasakan manfaatnya, jadi tidak pernah skeptis."),
  wer(3, meinungDuzen, namenDuzen, "Wer betont, dass die Anrede an den Machtverhältnissen nichts ändert?", "a", "Leonie: orang yang menentukan promosi tetap berkuasa, „egal, wie man ihn anredet“. Natascha membahas cara memperkenalkan Du, bukan soal kekuasaan; Kemal membahas jarak dengan pelanggan."),
  wer(3, meinungDuzen, namenDuzen, "Wer hält es für falsch, wenn die Unternehmensleitung das Du vorschreibt?", "c", "Natascha menyarankan agar Du tidak diperintahkan dari atas (von oben anordnen), lebih baik tim sepakat sendiri. Di perusahaan Rüdiger Du memang diwajibkan pimpinan, tetapi ia kini menilainya positif."),
];

// ----- Lesen Teil 2 -----

const artikelRepair =
  "Reparieren statt wegwerfen\nJeden ersten Samstag im Monat verwandelt sich das Gemeindehaus in Lindenau in eine Werkstatt. Dann bringen Besucherinnen und Besucher kaputte Toaster, Lampen, Fahrräder oder Hosen mit, und ehrenamtliche Helfer versuchen, die Sachen gemeinsam mit ihnen zu reparieren. Die Idee stammt ursprünglich aus den Niederlanden; inzwischen gibt es solche Repair-Cafés in vielen deutschen Städten. Bezahlen muss man für die Hilfe nichts, über eine Spende für Werkzeug und Ersatzteile freut sich das Team aber. Wichtig ist den Organisatoren, dass die Gäste ihr Gerät nicht einfach abgeben und später wieder abholen. »Wir wollen, dass die Leute zuschauen und selbst mit anpacken«, erklärt Helfer Jürgen Matz, ein pensionierter Elektriker. »Wer einmal gesehen hat, wie einfach sich ein Kabel austauschen lässt, wirft beim nächsten Mal nicht gleich alles weg.« Nicht jede Reparatur gelingt allerdings. Bei manchen modernen Geräten sind die Teile verklebt, sodass man sie kaum öffnen kann. Trotzdem funktioniert nach Angaben des Teams am Ende der größte Teil der mitgebrachten Gegenstände wieder.";
const artikelErreichbarkeit =
  "Feierabend heißt Feierabend\nE-Mails um 22 Uhr, Anrufe im Urlaub, eine kurze Frage vom Chef am Sonntag: Für viele Beschäftigte ist ständige Erreichbarkeit längst Alltag. Einige Unternehmen versuchen inzwischen gegenzusteuern. So leiten manche Firmen E-Mails, die nach Dienstschluss eingehen, gar nicht mehr weiter, sondern stellen sie erst am nächsten Morgen zu. Andere löschen Nachrichten, die während des Urlaubs eintreffen, und teilen dem Absender mit, an wen er sich stattdessen wenden kann. Arbeitspsychologen begrüßen solche Regelungen grundsätzlich. Wer abends ständig mit dienstlichen Nachrichten rechne, könne innerlich nicht abschalten, und genau das sei für die Erholung entscheidend – mehr noch als die Länge der Freizeit. Allerdings warnen sie davor, technische Sperren bereits für eine Lösung zu halten. Solange in einem Team unausgesprochen erwartet werde, dass man jederzeit reagiert, verlagere sich die Kommunikation lediglich auf private Messenger. In Frankreich sind größere Betriebe seit einigen Jahren verpflichtet, mit den Beschäftigten Regeln zur Erreichbarkeit auszuhandeln. Ob ein entsprechendes Gesetz auch hierzulande kommt, ist offen. Arbeitgeberverbände lehnen es mit dem Hinweis ab, viele Beschäftigte wünschten sich gerade die Freiheit, ihre Arbeitszeit selbst einzuteilen.";

const lesen2Plus: Question[] = [
  choose(L2, 1, { passage: artikelRepair }, "Was kostet die Hilfe im Repair-Café?", ["Nichts, aber Spenden sind willkommen.", "Man bezahlt nur die Ersatzteile.", "Man zahlt einen kleinen Monatsbeitrag."], "„Bezahlen muss man für die Hilfe nichts“; donasi untuk alat dan suku cadang hanya disambut baik, bukan wajib. Membayar suku cadang atau iuran bulanan tidak disebut dalam teks."),
  choose(L2, 1, { passage: artikelRepair }, "Was erwarten die Organisatoren von den Gästen?", ["dass sie bei der Reparatur zusehen und mithelfen", "dass sie ihr Gerät abgeben und später abholen", "dass sie eigenes Werkzeug mitbringen"], "Tamu diharapkan „zuschauen und selbst mit anpacken“. Menitipkan lalu mengambil barang justru yang tidak diinginkan, dan membawa alat sendiri tidak disebut."),
  choose(L2, 1, { passage: artikelRepair }, "Warum lassen sich manche Geräte kaum reparieren?", ["Ihre Teile sind verklebt.", "Es gibt keine Ersatzteile mehr.", "Den Helfern fehlt die Ausbildung."], "Pada perangkat modern, bagian-bagiannya dilem sehingga sulit dibuka. Kehabisan suku cadang tidak disebut, dan di antara relawan ada pensiunan teknisi listrik."),
  choose(L2, 3, { passage: artikelErreichbarkeit }, "Was ist laut Arbeitspsychologen für die Erholung besonders wichtig?", ["innerlich von der Arbeit abschalten zu können", "möglichst viele freie Tage am Stück zu haben", "abends auch keine privaten Nachrichten zu lesen"], "Konjunktiv I melaporkan pendapat psikolog: bisa „innerlich abschalten“ itulah yang menentukan, „mehr noch als die Länge der Freizeit“, jadi lamanya libur kalah penting. Pesan pribadi tidak dibahas sebagai masalah."),
  choose(L2, 3, { passage: artikelErreichbarkeit }, "Warum halten die Fachleute technische Sperren allein nicht für ausreichend?", ["Unausgesprochene Erwartungen im Team bleiben bestehen.", "Die Beschäftigten können die Sperren leicht ausschalten.", "Wichtige Kunden können dann niemanden mehr erreichen."], "Selama tim diam-diam berharap orang selalu menanggapi, komunikasi hanya pindah ke messenger pribadi. Mematikan pemblokir atau pelanggan yang tak terlayani tidak disebut."),
  choose(L2, 3, { passage: artikelErreichbarkeit }, "Womit begründen die Arbeitgeberverbände ihre Ablehnung eines Gesetzes?", ["Viele Beschäftigte wollen ihre Arbeitszeit flexibel einteilen.", "Die Regelung in Frankreich hat sich nicht bewährt.", "Die meisten Firmen haben bereits eigene Sperren eingeführt."], "Asosiasi pengusaha berdalih banyak karyawan justru ingin bebas mengatur waktu kerjanya sendiri. Teks tidak menilai aturan Prancis gagal, dan hanya „einige“/„manche“ perusahaan yang punya pemblokir, bukan sebagian besar."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Artikel. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Lesen Teil 3 -----

const lueckeGarten =
  "Gemüse vom Hinterhof\nIn immer mehr Städten verwandeln Nachbarn brachliegende Flächen in Gemeinschaftsgärten. __(1)__ Dort ziehen sie Tomaten, Salat und Kräuter, und zwar meistens in Hochbeeten aus alten Holzkisten. Der Grund dafür ist einfach: Auf solchen Flächen ist der Boden oft verschmutzt. __(2)__ Doch um die Ernte allein geht es den wenigsten. Viele Gärtnerinnen und Gärtner erzählen, dass sie durch die gemeinsame Arbeit überhaupt erst ihre Nachbarn kennengelernt haben. __(3)__ Ganz ohne Konflikte geht es allerdings nicht: Wer gießt während der Urlaubszeit, und wer darf wie viel ernten? Die meisten Gärten haben sich deshalb feste Regeln gegeben.\n\nSätze:\na) Seitdem kaufen viele von ihnen ihr Gemüse nur noch im Bioladen.\nb) In den Kisten wächst das Gemüse dagegen in frischer Erde und kann ohne Bedenken gegessen werden.\nc) Die Stadt hat solche Flächen deshalb inzwischen an Investoren verkauft.\nd) Für ältere Menschen, die allein leben, ist der Garten so zu einem wichtigen Treffpunkt geworden.\ne) Tomaten aus dem Supermarkt schmecken vielen Kindern ohnehin besser.\nf) Meist stellt die Stadt ihnen dafür ehemalige Parkplätze oder Baulücken zur Verfügung, die vorerst nicht bebaut werden.\ng) Die Ernte wird am Ende des Sommers an den Meistbietenden versteigert.\nh) Gärtnern gilt übrigens als eines der ältesten Hobbys der Menschheit.";
const lueckeForschung =
  "Forschen für alle\nWer an Wissenschaft denkt, hat meist Labore und Forschende in weißen Kitteln vor Augen. Dabei sind viele Forschungsprojekte inzwischen auf die Mithilfe von Laien angewiesen. __(1)__ So zählen jedes Jahr Tausende Freiwillige an einem bestimmten Wochenende die Vögel in ihrem Garten und melden die Ergebnisse online. Aus diesen Daten lässt sich ablesen, welche Arten zurückgehen und welche sich ausbreiten. __(2)__ Damit die Angaben dennoch verlässlich sind, werden auffällige Meldungen von Fachleuten überprüft, und die Teilnehmenden erhalten vorher kurze Schulungen. Doch Bürgerwissenschaft ist mehr als eine kostenlose Datensammlung. __(3)__ Wer selbst einmal Messwerte erhoben hat, versteht besser, wie mühsam wissenschaftliche Erkenntnisse zustande kommen. Solche Menschen begegnen Forschungsergebnissen anschließend oft mit mehr Vertrauen, aber auch mit einem kritischeren Blick.\n\nSätze:\na) Ein Biologiestudium ist dafür allerdings Voraussetzung.\nb) Studien deuten darauf hin, dass sie auch das Verständnis dafür fördert, wie Forschung funktioniert.\nc) Für ihre Mühe werden die Teilnehmenden in der Regel großzügig bezahlt.\nd) Kritiker wenden allerdings ein, dass Laien Arten leicht verwechseln oder einzelne Vögel doppelt zählen.\ne) Ob die Freiwilligen die Arten richtig bestimmen, wird dagegen nicht kontrolliert.\nf) Vor allem bei Beobachtungen in der Natur könnten Fachleute die nötigen Datenmengen allein niemals erheben.\ng) Manche Forschende sehen in den Freiwilligen deshalb eine Konkurrenz für ihren eigenen Beruf.\nh) Vögel lassen sich übrigens am besten in den frühen Morgenstunden beobachten.";

const lesen3Plus: Question[] = [
  luecke(1, lueckeGarten, 1, "f", "„Dort“ pada kalimat sesudahnya butuh tempat yang sudah disebut; f menyebut bekas lahan parkir dan lahan kosong dari kota, dan „ihnen“ merujuk ke para tetangga. Kalimat c (lahan dijual ke investor) bertentangan dengan kebun yang masih ada."),
  luecke(1, lueckeGarten, 2, "b", "Setelah „tanahnya sering tercemar“ perlu penjelasan mengapa dipakai bak kayu: di dalam bak sayur tumbuh di tanah segar dan aman dimakan. Kalimat berikutnya („Doch um die Ernte allein …“) menyambung soal hasil panen itu."),
  luecke(2, lueckeGarten, 3, "d", "„so“ merujuk ke kalimat sebelumnya: lewat berkebun orang baru mengenal tetangga, sehingga kebun menjadi tempat bertemu. Kalimat a (sejak itu belanja di toko organik) tidak berhubungan dengan mengenal tetangga, dan g (panen dilelang) bertentangan dengan pertanyaan „wer darf wie viel ernten?“."),
  luecke(3, lueckeForschung, 1, "f", "Kalimat sebelumnya: proyek bergantung pada bantuan awam; f menjelaskan alasannya (ahli saja tak mungkin mengumpulkan data sebanyak itu), lalu „So zählen …“ memberi contoh. Kalimat a (wajib kuliah biologi) bertentangan dengan „Laien“."),
  luecke(3, lueckeForschung, 2, "d", "„dennoch“ pada kalimat berikutnya butuh keberatan sebelumnya: kritik bahwa awam bisa salah mengenali atau menghitung ganda. Kalimat e (tidak ada pengecekan) bertentangan dengan „werden … von Fachleuten überprüft“."),
  luecke(3, lueckeForschung, 3, "b", "„mehr als eine kostenlose Datensammlung“ diikuti manfaat lain: pemahaman tentang cara kerja penelitian, yang lalu dijelaskan dengan „Wer selbst einmal Messwerte erhoben hat …“. Kalimat c (dibayar mahal) bertentangan dengan „kostenlos“."),
];

// ----- Lesen Teil 4 -----

const briefeFeuerwerk =
  "Thema: Sollte privates Feuerwerk an Silvester verboten werden?\nAndrea L., Köln: Jedes Jahr am Neujahrsmorgen liegen in unserer Straße Berge von Müll, und mein Hund zittert die ganze Nacht vor Angst. Hinzu kommen die vielen Verletzten, die in den Notaufnahmen versorgt werden müssen. Ich wünsche mir, dass privates Feuerwerk endlich ganz verboten wird.\nThomas B., Dresden: Für meine Familie gehört das Feuerwerk um Mitternacht einfach zum Jahreswechsel dazu. Wir zünden ein paar Raketen und gehen dann wieder ins Haus. Warum soll uns diese Freude genommen werden, nur weil sich einige wenige nicht benehmen können?\nPetra J., Nürnberg: Ich kann beide Seiten verstehen. Ein vollständiges Verbot halte ich trotzdem für unrealistisch, denn dann würden viele die Böller einfach im Ausland kaufen. Sinnvoller wären aus meiner Sicht feste Zonen, in denen privates Feuerwerk erlaubt ist, während es im Rest der Stadt untersagt bleibt.";
const briefeWahlalter =
  "Thema: Sollte das Wahlalter bei Bundestagswahlen auf 16 Jahre gesenkt werden?\nKonrad F., 71, Lehrer im Ruhestand: Ich habe fast vierzig Jahre lang Politik unterrichtet und oft erlebt, wie gut informiert Sechzehnjährige diskutieren können; manche Erwachsene könnten sich davon eine Scheibe abschneiden. Dennoch bezweifle ich, dass man in diesem Alter die Tragweite einer Wahlentscheidung schon ganz überblickt. Solange man mit sechzehn ohne die Zustimmung der Eltern nicht einmal einen Handyvertrag abschließen darf, sollte man auch nicht über die Zusammensetzung des Parlaments mitbestimmen.\nMira S., 17, Schülerin: Viele Erwachsene behaupten, uns interessiere Politik nicht. Wie soll sich das aber ändern, wenn unsere Stimme ohnehin nicht zählt? Gerade bei Themen wie Klima und Rente geht es um unsere Zukunft und nicht um die der Älteren. Ich verstehe nicht, warum man mit sechzehn eine Ausbildung machen und Steuern zahlen, aber nicht wählen darf.\nDr. Ute H., Politikwissenschaftlerin, Kiel: Die Erfahrungen aus Bundesländern, in denen Sechzehnjährige bei Kommunalwahlen bereits wählen dürfen, sind ermutigend, wenn auch nicht in jeder Hinsicht eindeutig. Entscheidend ist aus meiner Sicht, dass eine Absenkung mit mehr politischer Bildung an den Schulen einhergeht. Unter dieser Bedingung spricht nichts dagegen, das Wahlrecht auch auf Bundesebene ab sechzehn zu gewähren.";

const lesen4Plus: Question[] = [
  jn(1, briefeFeuerwerk, "Ist Andrea L. für ein vollständiges Verbot von privatem Feuerwerk?", true, "Sampah, anjing yang ketakutan dan banyak korban luka; ia ingin kembang api pribadi „endlich ganz verboten“."),
  jn(1, briefeFeuerwerk, "Ist Thomas B. für ein vollständiges Verbot von privatem Feuerwerk?", false, "Baginya kembang api tengah malam bagian dari tahun baru; ia tidak mau kesenangan itu diambil hanya karena segelintir orang berulah."),
  jn(2, briefeFeuerwerk, "Ist Petra J. für ein vollständiges Verbot von privatem Feuerwerk?", false, "Ia memahami kedua pihak dan ingin kembang api pribadi hanya diizinkan di zona tertentu dan dilarang di bagian kota lainnya, tetapi larangan total ia anggap tidak realistis (orang akan membeli di luar negeri). Usulnya zona khusus, jadi jawabannya Nein."),
  jn(3, briefeWahlalter, "Ist Konrad F. dafür, das Wahlalter auf 16 Jahre zu senken?", false, "Ia memuji kemampuan diskusi remaja 16 tahun, tetapi „Dennoch bezweifle ich …“: selama mereka belum boleh membuat kontrak tanpa izin orang tua, mereka juga tidak seharusnya ikut menentukan parlemen."),
  jn(3, briefeWahlalter, "Ist Mira S. dafür, das Wahlalter auf 16 Jahre zu senken?", true, "Ia tidak mengerti mengapa remaja 16 tahun boleh bekerja dan membayar pajak tetapi tidak boleh memilih, padahal yang dipertaruhkan masa depan mereka."),
  jn(3, briefeWahlalter, "Ist Dr. Ute H. dafür, das Wahlalter auf 16 Jahre zu senken?", true, "Setuju dengan syarat: bila disertai pendidikan politik yang lebih baik di sekolah, „spricht nichts dagegen“ memberi hak pilih mulai 16 tahun di tingkat federal."),
];

// ----- Lesen Teil 5 -----

const regelnWohnheim =
  "Überschriften:\na) Besuch über Nacht\nb) Mülltrennung im Wohnheim\nc) Ruhezeiten\nd) Miete und Kaution\ne) Nutzung der Gemeinschaftsküche\nf) Schäden melden\n\nHausordnung des Studentenwohnheims »Am Campus« (Auszug)\nAbschnitt 1: In der Zeit von 22 bis 7 Uhr sowie sonntags ganztägig ist auf Zimmerlautstärke zu achten. Feiern in den Gemeinschaftsräumen müssen vorher beim Hausmeister angemeldet werden und spätestens um Mitternacht enden.\nAbschnitt 2: Gäste dürfen höchstens drei Nächte hintereinander im Zimmer übernachten. Längere Aufenthalte sind nur mit schriftlicher Zustimmung der Wohnheimverwaltung möglich.\nAbschnitt 3: Defekte an Heizung, Fenstern oder Sanitäranlagen sind unverzüglich über das Online-Formular mitzuteilen. Werden Schäden durch eine verspätete Meldung größer, können die zusätzlichen Kosten dem Bewohner in Rechnung gestellt werden.";
const regelnFotowettbewerb =
  "Überschriften:\na) Wer darf teilnehmen?\nb) Rechte an den eingereichten Bildern\nc) Bewertung durch eine Jury\nd) Preise für die Gewinner\ne) Technische Anforderungen an die Fotos\nf) Einverständnis abgebildeter Personen\n\nTeilnahmebedingungen des Fotowettbewerbs »Unsere Stadt im Wandel« (Auszug)\nAbschnitt 1: Sind auf einem Foto Personen erkennbar abgebildet, muss deren schriftliche Zustimmung zur Veröffentlichung vorliegen; bei Minderjährigen ist die Unterschrift einer erziehungsberechtigten Person erforderlich. Fehlt diese Erklärung, wird das Bild nicht zur Bewertung zugelassen.\nAbschnitt 2: Mit der Einsendung räumen die Teilnehmenden dem Veranstalter das Recht ein, die Fotos zeitlich unbegrenzt in Ausstellungen und Veröffentlichungen zu zeigen. Das Urheberrecht verbleibt bei den Fotografinnen und Fotografen; eine Vergütung für die Nutzung erfolgt nicht.\nAbschnitt 3: Pro Person können höchstens drei Aufnahmen im JPG-Format mit mindestens 3000 Pixeln an der längeren Seite eingereicht werden. Eine nachträgliche Bearbeitung ist zulässig, sofern der Bildinhalt nicht verfälscht wird, etwa durch das Entfernen oder Einfügen von Personen.";

const lesen5Plus: Question[] = [
  ueberschrift(1, regelnWohnheim, 1, "c", "Pukul 22–7 dan sepanjang hari Minggu harus pelan (Zimmerlautstärke), pesta harus selesai tengah malam = jam tenang. Judul e (dapur bersama) tidak cocok walau ada kata „Gemeinschaftsräume“: isinya soal kebisingan, bukan pemakaian dapur."),
  ueberschrift(1, regelnWohnheim, 2, "a", "Tamu boleh menginap paling lama tiga malam berturut-turut; lebih lama perlu izin tertulis = tamu yang menginap."),
  ueberschrift(2, regelnWohnheim, 3, "f", "Kerusakan pemanas, jendela atau sanitasi harus segera dilaporkan lewat formulir daring. Kata „Kosten“ bisa menggoda ke judul d (sewa dan deposit), tetapi biaya di sini hanya akibat laporan yang terlambat."),
  ueberschrift(3, regelnFotowettbewerb, 1, "f", "Orang yang terlihat di foto harus memberi persetujuan tertulis. „Minderjährige“ bisa menggoda ke judul a, tetapi yang dibahas anak di dalam foto, bukan siapa yang boleh ikut; „Bewertung“ disebut hanya sebagai akibat, bukan cara juri menilai (c)."),
  ueberschrift(3, regelnFotowettbewerb, 2, "b", "Penyelenggara mendapat hak menampilkan foto tanpa batas waktu, hak cipta tetap pada fotografer = hak atas foto. „Vergütung“ (imbalan) bisa menggoda ke judul d, padahal kalimatnya justru menyatakan tidak ada bayaran, bukan soal hadiah."),
  ueberschrift(3, regelnFotowettbewerb, 3, "e", "Format JPG, minimal 3000 piksel dan batas penyuntingan = syarat teknis foto. „Pro Person höchstens drei“ mengatur jumlah kiriman, bukan siapa yang boleh ikut (a)."),
];

// ----- Hören Teil 1 -----

const kurzZahnarzt =
  "Guten Tag, Herr Demir, hier ist die Zahnarztpraxis Doktor Wolff. Leider müssen wir Ihren Termin am Donnerstag absagen, weil die Ärztin an diesem Tag krank ist. Wir könnten Ihnen stattdessen Montag um halb neun oder Dienstag um vierzehn Uhr anbieten. Bitte rufen Sie uns kurz zurück und sagen Sie uns, welcher Termin Ihnen besser passt. Und denken Sie bitte daran, Ihre Versichertenkarte mitzubringen. Bei Ihrem letzten Besuch hatten Sie sie leider vergessen.";
const kurzWasser =
  "Hier eine Mitteilung der Stadtwerke. Wegen Bauarbeiten an einer Hauptleitung kann es im Stadtteil Nordend am Mittwoch zwischen neun und fünfzehn Uhr zu einem geringeren Wasserdruck kommen. Eine vollständige Unterbrechung der Versorgung ist nicht vorgesehen. Nach Abschluss der Arbeiten kann das Leitungswasser vorübergehend leicht bräunlich gefärbt sein. Gesundheitlich ist das nach Angaben der Stadtwerke unbedenklich. Sie sollten das Wasser jedoch einige Minuten laufen lassen, bevor Sie damit helle Wäsche waschen. Haushalte, in denen pflegebedürftige Personen auf eine durchgehende Versorgung angewiesen sind, werden gebeten, sich vorab unter der kostenlosen Servicenummer zu melden.";

const hoeren1Plus: Question[] = [
  rf(H1, 1, { audio: kurzZahnarzt }, `${RF1} Der Termin am Donnerstag findet wie geplant statt.`, false, "Janji hari Kamis dibatalkan (absagen) karena dokternya sakit; sebagai gantinya ditawarkan Senin atau Selasa."),
  choose(H1, 1, { audio: kurzZahnarzt }, `${ABC1} Was soll Herr Demir zum nächsten Termin mitbringen?`, ["seine Versichertenkarte", "eine Überweisung vom Hausarzt", "die Rechnung vom letzten Besuch"], "„denken Sie bitte daran, Ihre Versichertenkarte mitzubringen“, karena kunjungan lalu kartunya terlupa. Surat rujukan dan tagihan tidak disebut."),
  rf(H1, 3, { audio: kurzWasser }, `${RF1} Im Nordend gibt es am Mittwoch mehrere Stunden lang überhaupt kein Wasser.`, false, "Hanya tekanan air yang lebih rendah; „Eine vollständige Unterbrechung der Versorgung ist nicht vorgesehen“."),
  choose(H1, 3, { audio: kurzWasser }, `${ABC1} Was sollen die Bewohner nach dem Ende der Bauarbeiten tun?`, ["das Wasser vor dem Waschen heller Wäsche laufen lassen", "das Leitungswasser vorerst nicht trinken", "sich unter der Servicenummer melden"], "Air bisa kecokelatan, jadi biarkan mengalir beberapa menit sebelum mencuci pakaian terang. Air itu disebut aman bagi kesehatan (unbedenklich), jadi tidak dilarang diminum; nomor layanan hanya untuk rumah tangga dengan orang yang butuh perawatan, dan itu sebelum pekerjaan (vorab)."),
];

// ----- Hören Teil 2 -----

const interviewBus =
  "Moderator: Frau Yilmaz, Sie fahren seit vier Jahren Linienbus in Bremen. Vorher waren Sie Friseurin. Wie kam es zu dem Wechsel? Yilmaz: Ich hatte Probleme mit dem Rücken, vom vielen Stehen. Mein Arzt hat mir geraten, mir eine Arbeit zu suchen, bei der ich mehr sitze. Und dann habe ich eine Anzeige der Verkehrsbetriebe gesehen. Die haben Leute gesucht und sogar den Busführerschein bezahlt. Moderator: War die Ausbildung schwer? Yilmaz: Die Theorie fand ich schwieriger als das Fahren. Man muss sehr viele Vorschriften lernen. Das Fahren selbst hat mir von Anfang an Spaß gemacht. Moderator: Was gefällt Ihnen heute am meisten an Ihrem Beruf? Yilmaz: Die Fahrgäste. Viele kenne ich inzwischen, vor allem die älteren Leute, die jeden Morgen zum Markt fahren. Natürlich gibt es auch mal unfreundliche Menschen, aber das hatte ich im Friseursalon genauso. Was mich eher stört, sind die Schichten. Wenn man um vier Uhr morgens anfangen muss, ist das für die Familie nicht einfach.";
const interviewStadt =
  "Moderatorin: Frau Doktor Kessler, Sie beraten Städte beim Konzept der sogenannten Fünfzehn-Minuten-Stadt. Was ist darunter zu verstehen? Kessler: Die Idee ist, dass man alles, was man im Alltag braucht, also Geschäfte, Schule, Arztpraxis und Park, innerhalb einer Viertelstunde zu Fuß oder mit dem Rad erreichen kann. Neu ist das übrigens nicht. Die Altstädte, die wir heute so lieben, waren genau so gebaut. Erst mit dem Auto hat man begonnen, Wohnen, Arbeiten und Einkaufen räumlich zu trennen. Moderatorin: Kritiker sprechen von Bevormundung. Man wolle den Menschen vorschreiben, ihr Viertel nicht mehr zu verlassen. Kessler: Das ist ein Missverständnis, das sich leider hartnäckig hält. Niemand wird daran gehindert, quer durch die Stadt zu fahren. Es geht darum, dass man es nicht mehr muss. Wer im eigenen Viertel einkaufen kann, gewinnt Zeit, die er bisher im Stau verbracht hat. Moderatorin: Und wo liegen die Schwierigkeiten bei der Umsetzung? Kessler: Weniger bei der Planung als bei den Mieten. Wenn ein Viertel plötzlich ruhiger, grüner und besser versorgt ist, steigen dort die Preise. Dann können sich genau die Menschen, für die man es verbessert hat, das Wohnen nicht mehr leisten. Deshalb muss man solche Projekte immer mit bezahlbarem Wohnraum verbinden, sonst verlagert man die Probleme nur.";

const hoeren2Plus: Question[] = [
  choose(H2, 1, { audio: interviewBus }, "Warum hat Frau Yilmaz ihren alten Beruf aufgegeben?", ["Sie hatte gesundheitliche Probleme.", "Sie hat als Friseurin zu wenig verdient.", "Ihr Salon wurde geschlossen."], "Punggungnya sakit karena terlalu lama berdiri, dan dokter menyarankan pekerjaan yang lebih banyak duduk. Gaji kecil atau salon tutup tidak disebut."),
  choose(H2, 1, { audio: interviewBus }, "Was fand sie an der Ausbildung am schwierigsten?", ["die vielen Vorschriften in der Theorie", "das Fahren mit dem großen Bus", "die Kosten für den Führerschein"], "„Die Theorie fand ich schwieriger als das Fahren“, karena banyak peraturan. Menyetir justru menyenangkan sejak awal, dan SIM bus dibayar perusahaan."),
  choose(H2, 2, { audio: interviewBus }, "Was stört Frau Yilmaz heute an ihrem Beruf am meisten?", ["die Schichten, die sehr früh beginnen", "unfreundliche Fahrgäste", "das lange Sitzen am Steuer"], "„Was mich eher stört, sind die Schichten“, misalnya mulai pukul empat pagi. Penumpang tidak ramah memang ada, tetapi „das hatte ich im Friseursalon genauso“; duduk justru alasan ia pindah pekerjaan."),
  choose(H2, 3, { audio: interviewStadt }, "Was sagt Frau Dr. Kessler über die Herkunft der Idee?", ["Ältere Stadtviertel waren bereits nach diesem Prinzip angelegt.", "Die Idee entstand, als immer mehr Menschen ein Auto hatten.", "Das Konzept wurde für neue Großstädte entwickelt."], "„Die Altstädte … waren genau so gebaut.“ Mobil justru yang membuat tempat tinggal, kerja dan belanja dipisah; kota besar baru tidak disebut."),
  choose(H2, 3, { audio: interviewStadt }, "Wie reagiert sie auf den Vorwurf der Bevormundung?", ["Sie hält ihn für ein Missverständnis, weil niemand eingeschränkt wird.", "Sie gibt den Kritikern teilweise recht.", "Sie meint, Fahrten durch die Stadt sollten tatsächlich begrenzt werden."], "Ia menyebutnya „ein Missverständnis“: tidak ada yang dilarang keliling kota, hanya tidak lagi harus. Ia tidak membenarkan kritik itu dan tidak mau membatasi perjalanan."),
  choose(H2, 3, { audio: interviewStadt }, "Welches Problem sieht sie bei der Umsetzung vor allem?", ["Verbesserte Viertel könnten für die bisherigen Bewohner zu teuer werden.", "Die Planung ist für viele Städte zu kompliziert.", "Viele Menschen wollen ihr Viertel gar nicht verlassen."], "Masalahnya „weniger bei der Planung als bei den Mieten“: lingkungan yang membaik jadi mahal sehingga warga lama tak mampu tinggal di sana. Perencanaan justru disebut bukan masalah utama."),
].map((q) => ({ ...q, prompt: `Hören Sie das Interview. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Hören Teil 3 -----

const rollenHund = "Moderator der Sendung „Treffpunkt Arbeit“\nGast 1: Frau Lorenz, Inhaberin einer Werbeagentur\nGast 2: Herr Schmid, Betriebsarzt";
const diskussionHund =
  "Moderator: Willkommen bei „Treffpunkt Arbeit“. Heute geht es um Hunde im Büro. In immer mehr Firmen dürfen Beschäftigte ihren Hund mit zur Arbeit bringen. Bei mir sind Frau Lorenz, die eine Werbeagentur leitet, und der Betriebsarzt Herr Schmid. Frau Lorenz, bei Ihnen liegen drei Hunde unter den Schreibtischen. Wie kam es dazu? Lorenz: Eine Mitarbeiterin hatte sich einen Welpen angeschafft und wollte ihn nicht den ganzen Tag allein lassen. Wir haben es einfach ausprobiert, und es hat funktioniert. Die Stimmung ist seitdem viel entspannter. Moderator: Herr Schmid, ist das auch aus medizinischer Sicht positiv? Schmid: Es gibt Hinweise darauf, dass Tiere Stress senken können, ja. Man darf aber die Kolleginnen und Kollegen nicht vergessen, die eine Tierhaarallergie haben oder einfach Angst vor Hunden. Für sie kann ein Hund im Büro zu einer echten Belastung werden. Lorenz: Deshalb haben wir vorher alle gefragt, und jeder hätte Nein sagen dürfen. Außerdem gibt es bei uns einen Raum, in den die Hunde grundsätzlich nicht dürfen. Moderator: Ich muss gestehen, ich selbst hatte als Kind große Angst vor Hunden. Schmid: Das geht vielen Erwachsenen bis heute so. Wichtig ist mir noch ein Punkt. Die Hunde brauchen tagsüber Auslauf. Wer mittags keine Zeit für einen Spaziergang hat, sollte seinen Hund lieber zu Hause lassen.";
const rollenBargeld = "Moderatorin der Sendung „Geld und Alltag“\nGast 1: Herr Vogt, Verbraucherschützer\nGast 2: Frau Dr. Engel, Wirtschaftswissenschaftlerin";
const diskussionBargeld =
  "Moderatorin: Guten Abend bei „Geld und Alltag“. In vielen Cafés liest man inzwischen das Schild «Nur Kartenzahlung». Ist das Bargeld ein Auslaufmodell? Darüber diskutiere ich mit dem Verbraucherschützer Herrn Vogt und der Wirtschaftswissenschaftlerin Frau Doktor Engel. Herr Vogt, Sie sehen die Entwicklung kritisch. Vogt: Ja, denn viele Menschen behalten mit Bargeld ihre Ausgaben besser im Blick. Wer am Monatsanfang einen festen Betrag ins Portemonnaie steckt, sieht sofort, wie viel noch übrig ist. Beim Bezahlen mit dem Handy verliert man diesen Überblick schnell. Moderatorin: Frau Doktor Engel, ist das nicht ein berechtigter Einwand? Engel: Für manche Menschen sicher. Allerdings zeigen Banking-Apps heute jede Ausgabe sofort an, oft sogar übersichtlicher als ein Portemonnaie. Mich beschäftigt eher eine andere Frage. Wenn alle Zahlungen digital laufen, hängt unser Alltag vollständig von funktionierender Technik ab. Ein größerer Stromausfall, und niemand kann mehr ein Brot kaufen. Vogt: Genau deshalb fordern wir, dass Geschäfte des täglichen Bedarfs verpflichtet werden, Bargeld anzunehmen. Moderatorin: Ich gebe zu, ich selbst habe seit Wochen keinen Geldschein mehr in der Hand gehabt. Engel: Damit sind Sie nicht allein. Trotzdem halte ich eine gesetzliche Pflicht für übertrieben. Solange Kundinnen und Kunden Bargeld wollen, werden die meisten Händler es schon aus eigenem Interesse annehmen.";

const hoeren3Plus: Question[] = [
  who(1, rollenHund, diskussionHund, "Bevor die Hunde ins Büro durften, wurden alle Beschäftigten gefragt.", "Gast 1", "Frau Lorenz: „Deshalb haben wir vorher alle gefragt“, dan setiap orang boleh menolak. Herr Schmid hanya mengingatkan soal rekan yang alergi."),
  who(1, rollenHund, diskussionHund, "Für Menschen mit Allergien kann ein Hund im Büro sehr unangenehm sein.", "Gast 2", "Herr Schmid, dokter perusahaan, menyebut rekan dengan alergi bulu hewan yang bisa sangat terbebani. Frau Lorenz menanggapinya, tetapi bukan dia yang menyampaikan."),
  who(2, rollenHund, diskussionHund, "Als Kind hatte ich große Angst vor Hunden.", "Moderator", "Moderator: „ich selbst hatte als Kind große Angst vor Hunden“. Herr Schmid hanya menanggapi bahwa banyak orang dewasa masih merasakannya, bukan tentang dirinya sendiri."),
  who(3, rollenBargeld, diskussionBargeld, "Wer bar bezahlt, kann seine Ausgaben leichter kontrollieren.", "Gast 1", "Herr Vogt: dengan uang tunai di dompet orang langsung melihat sisa uangnya. Frau Dr. Engel hanya setuju sebagian («Für manche Menschen sicher») dan justru berpendapat aplikasi bank sering menampilkan pengeluaran lebih jelas.", "Moderatorin"),
  who(3, rollenBargeld, diskussionBargeld, "Wenn nur noch digital bezahlt wird, ist die Gesellschaft bei technischen Störungen verwundbar.", "Gast 2", "Frau Dr. Engel: bila semua pembayaran digital, pemadaman listrik besar membuat orang tak bisa membeli roti. Herr Vogt memakai argumen ini („Genau deshalb …“), tetapi yang mengemukakannya Engel.", "Moderatorin"),
  who(3, rollenBargeld, diskussionBargeld, "Ein Gesetz, das Geschäfte zur Annahme von Bargeld verpflichtet, ist nicht nötig.", "Gast 2", "Frau Dr. Engel menganggap kewajiban hukum berlebihan karena pedagang akan menerima tunai demi kepentingan sendiri. Herr Vogt justru menuntut kewajiban itu.", "Moderatorin"),
];

// ----- Hören Teil 4 -----

const vortragFahrrad =
  "Guten Abend und herzlich willkommen. Heute möchte ich Ihnen etwas über die Geschichte des Fahrrads erzählen. Das erste Fahrrad hatte noch keine Pedale. Der Erfinder Karl Drais stellte es vor über zweihundert Jahren in Mannheim vor. Man saß darauf und stieß sich mit den Füßen vom Boden ab, ungefähr so wie kleine Kinder heute auf einem Laufrad. Später bekamen die Räder Pedale am Vorderrad, und das Vorderrad wurde immer größer, damit man schneller fahren konnte. Diese Hochräder waren allerdings sehr gefährlich, weil man leicht nach vorne stürzte. Erst als man die Pedale über eine Kette mit dem Hinterrad verband, sah das Fahrrad ungefähr so aus wie heute. Damit wurde es auch für viele Frauen interessant, denn mit dem Fahrrad konnten sie sich viel freier und unabhängiger bewegen. Im zweiten Teil spreche ich über die Zukunft des Fahrrads in unseren Städten.";
const vortragAnker =
  "Meine Damen und Herren, stellen Sie sich vor, Sie sollen schätzen, wie viel ein gebrauchtes Auto wert ist. Bevor Sie antworten, nennt Ihnen jemand eine Zahl, die erkennbar völlig zufällig ist, etwa die letzten beiden Ziffern Ihrer Telefonnummer. Man sollte meinen, eine solche Zahl habe keinerlei Einfluss auf Ihre Schätzung. Zahlreiche Experimente belegen jedoch das Gegenteil. Wer zuvor eine hohe Zahl gehört hat, schätzt im Durchschnitt höher als jemand, dem eine niedrige Zahl genannt wurde. In der Psychologie spricht man vom Ankereffekt. Bemerkenswert ist, dass selbst Fachleute davor nicht gefeit sind. In Studien ließen sich sogar erfahrene Richterinnen und Richter bei der Festlegung eines Strafmaßes von einer zuvor gewürfelten Zahl beeinflussen. Lange glaubte man, es genüge, die Menschen über den Effekt aufzuklären. Doch auch wer den Ankereffekt kennt, unterliegt ihm, wenn auch etwas schwächer. Als wirksamer hat sich eine andere Strategie erwiesen. Man überlegt sich bewusst Gründe, warum der Anker falsch sein könnte, und sucht aktiv nach Gegenargumenten. Für Ihren Alltag bedeutet das übrigens, dass es sich bei Verhandlungen über ein Gehalt oder einen Preis lohnen kann, selbst als Erste oder Erster eine Zahl zu nennen.";

const hoeren4Plus: Question[] = [
  choose(H4, 1, { audio: vortragFahrrad }, "Wie bewegte man das erste Fahrrad vorwärts?", ["Man stieß sich mit den Füßen vom Boden ab.", "Man trat Pedale am Vorderrad.", "Es wurde über eine Kette angetrieben."], "Sepeda pertama belum berpedal; orang mendorong dengan kaki seperti anak kecil di sepeda keseimbangan (Laufrad). Pedal di roda depan dan rantai baru muncul kemudian."),
  choose(H4, 1, { audio: vortragFahrrad }, "Warum waren die Hochräder gefährlich?", ["Man konnte leicht nach vorne stürzen.", "Sie hatten keine Bremsen.", "Sie waren zu schwer zum Lenken."], "„weil man leicht nach vorne stürzte“. Rem dan berat sepeda tidak disebut dalam ceramah."),
  choose(H4, 1, { audio: vortragFahrrad }, "Warum wurde das Fahrrad für viele Frauen interessant?", ["Sie konnten sich freier und unabhängiger bewegen.", "Es war billiger als die Hochräder.", "Sie brauchten es für den Weg zur Arbeit."], "Dengan sepeda berantai mereka bisa bergerak „viel freier und unabhängiger“. Harga dan perjalanan ke tempat kerja tidak disebut."),
  choose(H4, 3, { audio: vortragAnker }, "Was zeigen die Studien mit Richterinnen und Richtern?", ["Auch erfahrene Fachleute lassen sich von zufälligen Zahlen beeinflussen.", "Richter schätzen genauer als Laien.", "Erfahrene Fachleute erkennen einen Anker sofort."], "Hakim berpengalaman pun terpengaruh angka hasil lempar dadu saat menentukan hukuman: „selbst Fachleute [sind] davor nicht gefeit“. Tidak ada perbandingan dengan orang awam."),
  choose(H4, 3, { audio: vortragAnker }, "Was hilft laut dem Vortrag am ehesten gegen den Ankereffekt?", ["gezielt nach Gründen zu suchen, warum die Zahl falsch sein könnte", "sich über den Ankereffekt informieren zu lassen", "die erste genannte Zahl einfach zu ignorieren"], "Strategi yang lebih ampuh: sengaja mencari alasan mengapa angka itu salah. Mengetahui efeknya hanya sedikit melemahkan („wenn auch etwas schwächer“), dan mengabaikan angka tidak disebut sebagai cara."),
].map((q) => ({ ...q, prompt: `Hören Sie den Vortrag. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Grammatik dan Wortschatz (latihan dasar) -----

const GR = "Grammatik";
const WS = "Wortschatz";

const grammatik: Question[] = [
  // Dasar
  choose(GR, 1, {}, "Nach ___ Unterricht gehen wir noch in die Mensa.", ["dem", "den", "der", "das"], "nach selalu diikuti Dativ, dan Unterricht maskulin → dem. „den“ adalah Akkusativ maskulin, „der“ Dativ feminin (Unterricht bukan feminin), „das“ Nominativ/Akkusativ netral."),
  choose(GR, 1, {}, "Wegen ___ starken Regens wurde das Fußballspiel abgesagt.", ["des", "dem", "der", "den"], "Dalam bahasa tulis wegen diikuti Genitiv; akhiran -s pada „Regens“ menandai Genitiv maskulin, jadi des. Dalam percakapan sering terdengar „wegen dem starken Regen“, tetapi itu tanpa -s, jadi „dem“ tidak cocok dengan „Regens“. „der“ (feminin/jamak) dan „den“ (Akkusativ) tidak cocok dengan Regen yang maskulin tunggal."),
  choose(GR, 1, {}, "Ich habe den Schlüssel auf ___ Tisch gelegt.", ["den", "dem", "der", "das"], "legen menyatakan perpindahan ke suatu tempat (wohin?), jadi Wechselpräposition auf memakai Akkusativ: auf den Tisch. „dem“ untuk posisi diam (wo?), mis. Der Schlüssel liegt auf dem Tisch. „der“ dan „das“ tidak cocok karena Tisch maskulin."),
  choose(GR, 1, {}, "Weißt du, ob der Zug heute pünktlich ___?", ["ankommt", "kommt an", "angekommen", "ankommen"], "ob membuka anak kalimat, sehingga verba terkonjugasi pindah ke akhir dan verba terpisah ankommen menyatu lagi: ankommt. „kommt an“ adalah urutan kalimat utama; „angekommen“ butuh kata bantu (ist); „ankommen“ infinitif tidak cocok dengan subjek tunggal der Zug."),
  choose(GR, 1, {}, "Es ist wichtig, neue Vokabeln regelmäßig ___.", ["zu wiederholen", "wiederholen", "wiederholt", "zu wiederholt"], "Setelah „Es ist wichtig, …“ dipakai zu + Infinitiv. wiederholen (mengulang) tidak dapat dipisah, jadi zu berdiri di depannya. Tanpa zu kalimatnya tidak gramatikal; „wiederholt“ dan „zu wiederholt“ memakai Partizip, bukan infinitif."),
  choose(GR, 1, {}, "Sie hat sich letzte Woche ein ___ Fahrrad gekauft.", ["neues", "neuer", "neue", "neuen"], "Setelah ein, kata sifat membawa penanda kasus: Fahrrad netral dan Akkusativ → neues. „neuer“ untuk maskulin Nominativ (ein neuer Computer), „neue“ untuk feminin (eine neue Jacke), „neuen“ untuk maskulin Akkusativ (einen neuen Tisch)."),
  // Mahir
  choose(GR, 3, {}, "Ich habe erfahren, dass der Antrag noch einmal ___ werden muss.", ["geprüft", "prüfen", "geprüft worden", "zu prüfen"], "Passiv dengan Modalverb = Partizip II + werden + Modalverb; dalam anak kalimat dass, muss pindah ke akhir: geprüft werden muss. „prüfen werden“ bukan Passiv; „geprüft worden werden“ menumpuk dua bentuk werden; „zu prüfen“ dipakai dengan sein (ist zu prüfen), bukan dengan werden muss."),
  choose(GR, 3, {}, "Der Minister erklärte, die Regierung ___ die Steuern im nächsten Jahr nicht erhöhen.", ["werde", "werden", "würden", "wurden"], "Laporan tidak langsung dalam bahasa tulis memakai Konjunktiv I; untuk subjek tunggal die Regierung bentuknya werde. „werden“ dan „würden“ bentuk jamak sehingga tidak cocok dengan die Regierung; „wurden“ juga jamak, dan selain itu Präteritum yang tidak bermakna di sini."),
  choose(GR, 3, {}, "Er spricht ___ Englisch noch Französisch, deshalb braucht er im Ausland einen Dolmetscher.", ["weder", "entweder", "sowohl", "zwar"], "Pasangan noch hanyalah weder … noch (bukan … dan bukan …), sesuai dengan kebutuhan penerjemah. entweder berpasangan dengan oder, sowohl dengan als auch, zwar dengan aber."),
  choose(GR, 3, {}, "Die vor zwei Jahren ___ Brücke muss bereits saniert werden.", ["gebaute", "gebauten", "bauende", "gebaut"], "Partizipialattribut: jembatan itu dibangun (pasif dan sudah lampau) → Partizip II + akhiran kata sifat; setelah die (Nominativ feminin tunggal) akhirannya -e: gebaute. „gebauten“ salah akhiran untuk Nominativ tunggal, „bauende“ (Partizip I) berarti jembatan itu sendiri yang membangun, „gebaut“ tanpa akhiran tidak boleh berdiri di depan nomina."),
  choose(GR, 3, {}, "Die Autorin, ___ Roman verfilmt wurde, liest heute Abend in der Stadtbibliothek.", ["deren", "dessen", "die", "der"], "Kata ganti relatif Genitiv menyatakan milik: roman milik sang penulis perempuan → deren (rujukan feminin). dessen untuk rujukan maskulin atau netral; „die“ dan „der“ tidak menyatakan kepemilikan sehingga Roman tertinggal tanpa artikel."),
  choose(GR, 3, {}, "Wir hätten viel früher losfahren ___, dann hätten wir nicht im Stau gestanden.", ["sollen", "gesollt", "zu sollen", "sollten"], "Konjunktiv II masa lampau dengan Modalverb memakai Ersatzinfinitiv: hätten + infinitif + infinitif Modalverb (hätten … losfahren sollen). „gesollt“ hanya dipakai bila sollen berdiri tanpa infinitif lain; „zu sollen“ dan „sollten“ tidak membentuk kala lampau ini."),
];

const wortschatz: Question[] = [
  // Dasar
  choose(WS, 1, {}, "Kannst du mir einen ___ tun und das Paket zur Post bringen?", ["Gefallen", "Gefühl", "Gewinn", "Gedanken"], "jemandem einen Gefallen tun = menolong seseorang. Gefühl (perasaan), Gewinn (keuntungan) dan Gedanken (pikiran) tidak membentuk ungkapan ini dengan tun."),
  choose(WS, 1, {}, "Bevor man einen Vertrag unterschreibt, sollte man ihn genau ___.", ["durchlesen", "vorlesen", "ablesen", "auslesen"], "durchlesen = membaca sampai habis dengan teliti. vorlesen = membacakan untuk orang lain; ablesen = membaca angka dari alat atau membaca dari catatan; auslesen dipakai untuk menamatkan buku atau mengambil data, bukan memeriksa kontrak."),
  choose(WS, 1, {}, "Weil ich Fieber hatte, musste ich meinen Termin beim Friseur ___.", ["absagen", "zusagen", "ansagen", "aussagen"], "absagen = membatalkan. zusagen justru menyanggupi/menerima undangan, ansagen = mengumumkan, aussagen = memberi keterangan (mis. di pengadilan)."),
  choose(WS, 1, {}, "In der Stadtbibliothek kann man Bücher kostenlos ___.", ["ausleihen", "verleihen", "vermieten", "verkaufen"], "Di sini ausleihen berarti meminjam. verleihen = meminjamkan kepada orang lain (perpustakaanlah yang verleiht, bukan pengunjung); vermieten = menyewakan dengan bayaran, bertentangan dengan kostenlos; verkaufen = menjual."),
  choose(WS, 1, {}, "Ich habe mich bei mehreren Firmen um eine Stelle als Ingenieurin ___.", ["beworben", "erworben", "geworben", "verworfen"], "sich bei + Dativ um + Akkusativ bewerben = melamar. erwerben = memperoleh, werben = beriklan/merekrut, verwerfen = membuang (ide, rencana); ketiganya tidak dipakai secara refleksif dengan um eine Stelle."),
  // Menengah
  choose(WS, 2, {}, "Wegen der vielen Aufträge will die Firma im Herbst zwanzig neue Mitarbeiter ___.", ["einstellen", "aufstellen", "vorstellen", "darstellen"], "Mitarbeiter einstellen = merekrut karyawan. aufstellen = mendirikan atau menyusun (Regeln, eine Mannschaft); vorstellen = memperkenalkan; darstellen = menggambarkan."),
  choose(WS, 2, {}, "Bei Fragen können Sie sich jederzeit an unseren Kundenservice ___.", ["wenden", "drehen", "kehren", "melden"], "sich an jemanden wenden = menghubungi untuk minta bantuan. sich drehen = berputar; sich kehren berarti berbalik; melden dipakai dengan bei (sich beim Kundenservice melden), bukan an."),
  choose(WS, 2, {}, "Der Vortrag hat bei vielen Zuhörern einen tiefen ___ hinterlassen.", ["Eindruck", "Ausdruck", "Abdruck", "Nachdruck"], "einen Eindruck hinterlassen = meninggalkan kesan. Ausdruck = ungkapan atau hasil cetak; Abdruck = jejak fisik (mis. jejak kaki); Nachdruck = penekanan atau cetak ulang."),
  choose(WS, 2, {}, "Wer den Unfall verursacht hat, muss auch für den Schaden ___.", ["aufkommen", "ankommen", "auskommen", "nachkommen"], "für etwas aufkommen = menanggung biaya. ankommen = tiba; auskommen mit = cukup dengan atau rukun dengan; nachkommen = menyusul atau memenuhi (einer Pflicht nachkommen); ketiganya tidak dipakai dengan für den Schaden."),
  // Mahir
  choose(WS, 3, {}, "Die Gemeinde stellt den Vereinen die Turnhalle kostenlos zur ___.", ["Verfügung", "Verwendung", "Verantwortung", "Vorstellung"], "etwas zur Verfügung stellen = menyediakan. „zur Verwendung“ dipakai dengan kommen/gelangen, bukan stellen; „zur Verantwortung“ berpasangan dengan ziehen (meminta pertanggungjawaban); Vorstellung (pertunjukan, gambaran) tidak membentuk ungkapan ini."),
  choose(WS, 3, {}, "Der Vorschlag der Geschäftsführung ist bei den Beschäftigten auf heftigen Widerstand ___.", ["gestoßen", "gekommen", "gefallen", "gegangen"], "auf Widerstand stoßen = menghadapi penolakan. kommen, fallen dan gehen tidak membentuk kolokasi dengan auf Widerstand."),
  choose(WS, 3, {}, "Die Daten der Umfrage müssen erst ___ werden, bevor man Schlüsse daraus ziehen kann.", ["ausgewertet", "aufgewertet", "abgewertet", "entwertet"], "auswerten = menganalisis/mengolah data. aufwerten = menaikkan nilai atau citra, abwerten = menurunkan nilai (mis. mata uang), entwerten = membuat tidak berlaku (mis. mencap tiket)."),
  choose(WS, 3, {}, "Bevor wir uns entscheiden, sollten wir die Vor- und Nachteile sorgfältig gegeneinander ___.", ["abwägen", "abwehren", "abwerten", "abwählen"], "abwägen = menimbang (untung-rugi). abwehren = menangkis, abwerten = merendahkan nilai, abwählen = memberhentikan lewat pemungutan suara."),
  choose(WS, 3, {}, "Das Unternehmen will seine Abhängigkeit von einzelnen Lieferanten ___.", ["verringern", "verbreiten", "verkürzen", "verengen"], "die Abhängigkeit verringern = mengurangi ketergantungan. verbreiten = menyebarkan, verkürzen = memperpendek (waktu, jarak), verengen = mempersempit (jalan, ruang); ketiganya tidak cocok dengan Abhängigkeit."),
  choose(WS, 3, {}, "Mit dieser Bemerkung hat sie den Nagel auf den ___ getroffen.", ["Kopf", "Punkt", "Daumen", "Hammer"], "Idiom tetap: den Nagel auf den Kopf treffen = tepat sasaran. „Punkt“ berasal dari idiom lain (etwas auf den Punkt bringen), sedangkan Daumen dan Hammer tidak dipakai dalam ungkapan ini."),
];

export const goetheB2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lesen1,
    ...lesen1Plus,
    ...lesen2,
    ...lesen2Plus,
    ...lesen3,
    ...lesen3Plus,
    ...lesen4,
    ...lesen4Plus,
    ...lesen5,
    ...lesen5Plus,
    ...hoeren1,
    ...hoeren1Plus,
    ...hoeren2,
    ...hoeren2Plus,
    ...hoeren3,
    ...hoeren3Plus,
    ...hoeren4,
    ...hoeren4Plus,
    ...schreiben1,
    ...schreiben2,
    ...sprechen1,
    ...sprechen2,
    ...grammatik,
    ...wortschatz,
  ],
  taskGroups: [
    { name: "Lesen", tasks: [L1, L2, L3, L4, L5] },
    { name: "Hören", tasks: [H1, H2, H3, H4] },
    { name: "Schreiben", tasks: [S1, S2] },
    { name: "Sprechen", tasks: [P1, P2] },
    // Bukan modul resmi Goethe-Zertifikat B2, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama dan latihan tambahan.
    "Lesen Teil 1: Meinungen": L1,
    "Lesen Teil 3: Lückentext": L3,
    "Lesen Teil 4: Leserbriefe": L4,
    "Lesen Teil 5: Regeln": L5,
    "Hören Teil 1: Kurze Texte": H1,
    "Hören Teil 2: Interview": H2,
    "Hören Teil 3: Radiodiskussion": H3,
    "Hören Teil 4: Vortrag": H4,
    "Teil 2: Formelle Nachricht": S2,
    "Sprechen Teil 1: Vortrag": P1,
    // "Lesen": iklan lowongan dan artikel pendek dengan pilihan ganda, paling dekat ke Lesen Teil 2.
    Lesen: L2,
    // "Hören": pengumuman toko dan dua dialog pendek dengan pilihan ganda, seperti Hören Teil 1.
    Hören: H1,
    // Soal tata bahasa pilihan ganda, bukan bagian resmi B2.
    Sprachbausteine: "Grammatik",
  },
};
