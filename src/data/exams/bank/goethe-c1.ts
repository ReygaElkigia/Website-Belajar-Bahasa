import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat C1, per Teil di keempat modul (Lesen, Hören,
 * Schreiben, Sprechen), bertahap dari Dasar ke Mahir dalam batas tata bahasa C1
 * (Nominalstil, Funktionsverbgefüge, erweiterte Partizipialattribute,
 * Konjunktiv I/II, penghubung seperti zumal, wohingegen, sofern).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const L1 = "Lesen Teil 1";
const L2 = "Lesen Teil 2";
const L3 = "Lesen Teil 3";
const L4 = "Lesen Teil 4";
const H1 = "Hören Teil 1";
const H2 = "Hören Teil 2";
const S1 = "Schreiben Teil 1: Forumsbeitrag";
const S2 = "Schreiben Teil 2: Formelle Mitteilung";
const P1 = "Sprechen Teil 1: Vortrag halten";
const P2 = "Sprechen Teil 2: Diskussion führen";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, prompt: string, opts: string[], explain: string): Question =>
  mc({ task, level, ...ctx, prompt, opts, explain });

/** Pilihan ganda dengan urutan opsi tetap (huruf dan nama); `key` = teks opsi yang benar. */
const fixed = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], key: string, explain: string): Question => {
  const answer = options.indexOf(key);
  if (answer < 0) throw new Error(`Kunci "${key}" tidak ada di opsi: ${prompt}`);
  return { type: "mc", task, level, ...ctx, prompt, options: [...options], answer, explain };
};

/** Lesen Teil 1: satu paragraf dengan tiga rumpang; di tiap rumpang opsi pertama benar. */
const luecke = (level: Lv, titel: string, n: number, text: string, gaps: string[][], explain: string): Question =>
  gap({
    task: L1,
    level,
    prompt: `Lesen Sie den Abschnitt ${n} von 3 aus dem Artikel »${titel}«. Wählen Sie für jede Lücke das passende Wort.`,
    text,
    gaps,
    explain,
  });

const forum = (level: Lv, thema: string, impuls: string, punkte: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S1,
  level,
  passage: `Thema: »${thema}«\n${impuls}\n\n${punkte.map((p) => `– ${p}`).join("\n")}`,
  prompt: `Sie schreiben einen Beitrag für ein Online-Forum zum Thema oben (circa 230 Wörter). Wählen Sie dazu drei der vier Punkte aus. Achten Sie auf eine passende Einleitung, eine klare Gliederung und einen Schluss.`,
  minWords: 200,
  maxWords: 280,
  minutes: 50,
  checklist: [
    "Pembuka yang mengantar ke topik dan menyebut pertanyaan pokoknya (Die Frage, ob …, wird kontrovers diskutiert. / In diesem Forum wird darüber gestritten, ob …).",
    "Tiga dari empat poin dibahas secara mendalam (alasan + contoh), bukan sekadar disebut; urutannya logis.",
    ...extra,
    "Gaya C1: Nominalstil secukupnya, penghubung yang bervariasi (zumal, wohingegen, infolgedessen, nichtsdestotrotz), Konjunktiv II untuk usul (Sinnvoll wäre es, …).",
    "Penutup dengan sikap yang jelas (Alles in allem … / Abschließend lässt sich festhalten, dass …); sekitar 230 kata, tanpa sapaan surat.",
  ],
  model,
});

const mitteilung = (level: Lv, situation: string, punkte: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S2,
  level,
  passage: punkte.map((p) => `– ${p}`).join("\n"),
  prompt: `${situation} Schreiben Sie eine formelle Mitteilung (circa 120 Wörter). Gehen Sie auf alle Punkte oben ein. Achten Sie auf eine passende Anrede, einen angemessenen Ton und einen passenden Schluss.`,
  minWords: 110,
  maxWords: 160,
  minutes: 25,
  checklist: [
    "Sapaan formal (Sehr geehrte Frau … / Sehr geehrter Herr … / Sehr geehrte Damen und Herren,) dan salam penutup (Mit freundlichen Grüßen + nama lengkap).",
    ...punkte.map((p) => `Poin: ${p}`),
    ...extra,
    "Register formal C1 yang konsisten: Nominalstil dan Funktionsverbgefüge yang wajar (in Anspruch nehmen, zur Verfügung stellen, in Kenntnis setzen).",
    "Sekitar 120 kata; padat dan langsung ke pokok, tanpa basa-basi panjang.",
  ],
  model,
});

const vortrag = (level: Lv, thema: string, aspekte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  passage: `Thema: »${thema}«\nMögliche Aspekte: ${aspekte.join(" · ")}\n\nAufbau:\n– Einleitung: Thema und Gliederung vorstellen\n– zwei oder drei Aspekte erläutern, mit Beispielen\n– Vor- und Nachteile abwägen, auch mit Blick auf Ihr Heimatland\n– eigene Position begründen und zusammenfassen`,
  prompt: `Halten Sie einen Vortrag (circa 3–4 Minuten) zum Thema oben. Gliedern Sie Ihren Vortrag klar, erläutern Sie ausgewählte Aspekte mit Beispielen, wägen Sie ab und nehmen Sie begründet Stellung. Im Anschluss stellt man Ihnen Fragen zu Ihrem Vortrag.`,
  prepSeconds: 240,
  speakSeconds: 240,
  checklist: [
    "Pembukaan: topik dan struktur diumumkan (Ich möchte heute auf die Frage eingehen, ob … Zunächst …, anschließend …, abschließend …).",
    "Dua atau tiga aspek dijelaskan dengan contoh konkret, termasuk dari negara asal.",
    "Menimbang pro dan kontra lalu mengambil sikap yang beralasan (Unterm Strich überwiegen für mich … / Ich vertrete die Auffassung, dass …).",
    ...extra,
    "Penutup yang merangkum inti (Zusammenfassend lässt sich sagen …) dan siap menjawab pertanyaan.",
    "Berbicara bebas dari catatan kata kunci sekitar 3–4 menit, tidak membaca teks.",
  ],
  model,
});

const diskussion = (level: Lv, frage: string, stichpunkte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  passage: `Diskussionsfrage: »${frage}«\nStichpunkte:\n${stichpunkte.map((s) => `– ${s}`).join("\n")}`,
  prompt: `Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Frage oben (circa 5 Minuten). Vertreten Sie Ihre Position, gehen Sie auf die Argumente Ihres Gegenübers ein und versuchen Sie, am Ende zu einem gemeinsamen Ergebnis zu kommen.`,
  prepSeconds: 60,
  speakSeconds: 300,
  checklist: [
    "Posisi dinyatakan dengan alasan dan contoh (Ich vertrete den Standpunkt, dass … / Ausschlaggebend ist für mich …).",
    "Menanggapi argumen pasangan secara langsung: setuju sebagian lalu membantah (Da ist etwas dran, allerdings … / Diesem Argument möchte ich entgegenhalten, dass …).",
    "Bertanya balik dan meminta penjelasan (Wie meinen Sie das genau? / Wie würden Sie denn verhindern, dass …?).",
    ...extra,
    "Di akhir mencari hasil bersama: kompromi atau perbedaan yang tersisa (Wir könnten uns darauf verständigen, dass … / In diesem Punkt bleiben wir unterschiedlicher Meinung.).",
  ],
  model,
});

// ================= LESEN =================

// ----- Teil 1: teks dengan rumpang kata -----

const T_BAEUME = "Bäume gegen die Hitze";
const T_SCHLAF = "Lernen im Schlaf";
const T_KULTUR = "Wem gehören die Schätze der Museen?";
const T_NACHTZUG = "Die Rückkehr der Nachtzüge";

const lesen1: Question[] = [
  // Dasar
  luecke(
    1,
    T_BAEUME,
    1,
    "Wer an einem heißen Sommertag durch eine Großstadt geht, merkt schnell, wie unterschiedlich sich die Temperaturen anfühlen. Auf großen, [0] Plätzen staut sich die Hitze, während es unter alten Bäumen spürbar kühler ist. Fachleute sprechen [1] von städtischen Wärmeinseln. Bäume spenden nicht nur Schatten, sondern geben über ihre Blätter auch Wasser ab, [2] die Umgebung zusätzlich abgekühlt wird.",
    [
      ["versiegelten", "versiegelnden", "versiegelt", "versiegelte"],
      ["in diesem Zusammenhang", "in diesem Zustand", "mit diesem Umstand", "zu diesem Anlass"],
      ["wodurch", "worüber", "worauf", "wonach"],
    ],
    "[0] Partizip II „versiegelt“ (tertutup aspal) sebagai atribut; setelah „großen“ tanpa artikel, Dativ jamak berakhiran -en. „versiegelnden“ berarti „yang menutup“, maknanya salah. [1] Ungkapan tetap „in diesem Zusammenhang“ (dalam konteks ini). [2] „wodurch“ = sehingga karenanya; merujuk ke seluruh kalimat sebelumnya.",
  ),
  luecke(
    1,
    T_BAEUME,
    2,
    "Trotzdem haben es Stadtbäume schwer. Ihre Wurzeln finden zwischen Leitungen und Asphalt oft kaum Platz, und in trockenen Sommern [0] es ihnen an Wasser. Viele Städte setzen bei Neupflanzungen deshalb auf Arten, [1] Hitze und Trockenheit besser vertragen. Außerdem werden Bürgerinnen und Bürger [2] aufgerufen, die Bäume vor ihrer Haustür in heißen Wochen zu gießen.",
    [
      ["mangelt", "benötigt", "verlangt", "bedarf"],
      ["die", "denen", "deren", "welchen"],
      ["dazu", "darauf", "damit", "daran"],
    ],
    "[0] „es mangelt jemandem an etwas“ = kekurangan sesuatu. „bedürfen“ memakai Genitiv tanpa „an“, jadi salah di sini. [1] „Arten“ jamak dan menjadi subjek „vertragen“ → Nominativ „die“. [2] „jemanden zu etwas aufrufen“ → „dazu aufgerufen, … zu gießen“.",
  ),
  luecke(
    1,
    T_BAEUME,
    3,
    "Ob solche Maßnahmen ausreichen, ist unter Fachleuten [0]. Kritiker bemängeln, dass für jeden gefällten Baum oft nur ein junger Baum gepflanzt wird, der Jahrzehnte braucht, [1] er eine vergleichbare Wirkung entfaltet. Sie fordern daher, alte Bäume besser zu schützen und dem Bedarf an Grünflächen bei der Stadtplanung von Anfang an [2] zu tragen.",
    [
      ["umstritten", "unbestritten", "ausgeschlossen", "selbstverständlich"],
      ["bis", "seit", "nachdem", "solange"],
      ["Rechnung", "Sorge", "Acht", "Folge"],
    ],
    "[0] Kalimat berikutnya memuat kritik, jadi soal itu „umstritten“ (diperdebatkan); „unbestritten“ justru berarti tidak dibantah. [1] „bis“ = sampai; pohon butuh puluhan tahun sampai efeknya setara. [2] Funktionsverbgefüge „einer Sache Rechnung tragen“ = memperhitungkan. „Sorge tragen“ memerlukan „für“.",
  ),
  // Menengah
  luecke(
    2,
    T_SCHLAF,
    1,
    "Lange galt Schlaf als eine Art Ruhezustand, in dem das Gehirn weitgehend abgeschaltet ist. [0] dieser Annahme zeigen Messungen, dass bestimmte Hirnregionen nachts besonders aktiv sind. Vor allem im Tiefschlaf werden Inhalte, [1] wir tagsüber aufgenommen haben, offenbar noch einmal abgespielt und [2] im Langzeitgedächtnis verankert.",
    [
      ["Entgegen", "Gegenüber", "Anstatt", "Infolge"],
      ["die", "denen", "deren", "was"],
      ["dauerhaft", "vorläufig", "beiläufig", "einmalig"],
    ],
    "[0] „entgegen“ = bertentangan dengan (anggapan lama); „infolge“ berarti akibat, tidak cocok dengan isi yang membantah. [1] „Inhalte“ jamak, objek Akkusativ dari „aufgenommen“ → „die“. [2] Memori jangka panjang menyimpan secara „dauerhaft“ (permanen), bukan „vorläufig“ (sementara).",
  ),
  luecke(
    2,
    T_SCHLAF,
    2,
    "Diese Erkenntnis hat praktische Konsequenzen. Wer vor einer Prüfung die Nacht durchlernt, nimmt [0] Kauf, dass sich ein Teil des Gelernten gar nicht erst festigt. In mehreren Studien schnitten Versuchspersonen, die nach dem Lernen geschlafen hatten, bei späteren Tests besser ab [1] solche, die wach geblieben waren. Das gilt [2] für Vokabeln als auch für Bewegungsabläufe, etwa beim Erlernen eines Instruments.",
    [
      ["in", "im", "auf", "zum"],
      ["als", "wie", "dass", "gegenüber"],
      ["sowohl", "weder", "entweder", "zwar"],
    ],
    "[0] Ungkapan tetap „etwas in Kauf nehmen“ = menerima kerugian. [1] Setelah Komparativ („besser“) dipakai „als“. „gegenüber“ tidak dipakai setelah Komparativ (lagi pula menuntut Dativ). [2] Pasangan penghubung „sowohl … als auch“ (baik … maupun).",
  ),
  luecke(
    2,
    T_SCHLAF,
    3,
    "Nicht abschließend geklärt ist hingegen, wie viel Schlaf der Mensch tatsächlich braucht. Die Angaben schwanken [0] Person zu Person erheblich, und Fachleute warnen davor, sich von pauschalen Empfehlungen unter Druck setzen zu lassen. Wer sich ständig Sorgen um seinen Schlaf macht, schläft nämlich [1] dadurch schlechter ein. Entscheidend sei vielmehr, ob man sich tagsüber ausgeruht fühle – ein Kriterium, [2] jeder selbst am besten beurteilen könne.",
    [
      ["von", "aus", "bei", "zwischen"],
      ["gerade", "kaum", "trotzdem", "ohnehin"],
      ["das", "dem", "den", "dessen"],
    ],
    "[0] Ungkapan tetap „von Person zu Person“. [1] „gerade dadurch“ = justru karena itu; kekhawatiran itu sendiri yang membuat sulit tidur. [2] „Kriterium“ netral dan menjadi objek Akkusativ dari „beurteilen“ → „das“. Konjunktiv I (sei, fühle, könne) menandai pendapat para ahli.",
  ),
  // Mahir
  luecke(
    3,
    T_KULTUR,
    1,
    "Die Frage, wie europäische Museen mit Objekten umgehen sollen, die während der Kolonialzeit in ihre Sammlungen gelangt sind, ist Gegenstand [0] Debatte. Viele dieser Gegenstände wurden nicht etwa regulär gekauft, sondern unter Zwang [1] oder gar geraubt. Herkunftsstaaten und -gemeinschaften fordern daher ihre Rückgabe, [2] sie in den Objekten einen unverzichtbaren Teil ihres kulturellen Erbes sehen.",
    [
      ["einer kontroversen", "einer kontroverse", "eine kontroverse", "einem kontroversen"],
      ["erworben", "erzogen", "erhoben", "ernannt"],
      ["zumal", "sofern", "obgleich", "sodass"],
    ],
    "[0] „Gegenstand + Genitiv“: feminin Genitiv dengan artikel tak tentu → „einer kontroversen“ (adjektiva berakhiran -en). [1] „unter Zwang erworben“ = diperoleh dengan paksaan. [2] „zumal“ = apalagi karena; memberi alasan tambahan. „sofern“ (asalkan) dan „obgleich“ (meskipun) tidak sesuai logika.",
  ),
  luecke(
    3,
    T_KULTUR,
    2,
    "Die Museen ihrerseits verweisen mitunter darauf, dass sich die Herkunft vieler Stücke kaum noch lückenlos [0] lasse. Um diese Lücken zu schließen, wird verstärkt Provenienzforschung betrieben, also die systematische Untersuchung der Frage, auf welchem Weg ein Objekt in die Sammlung gelangte. Eine solche Untersuchung kann sich über Jahre hinziehen, [1] die Akten oft unvollständig sind und Zeitzeugen nicht mehr befragt werden können. Die dabei [2] Erkenntnisse werden häufig in Datenbanken veröffentlicht.",
    [
      ["rekonstruieren", "rekonstruiert", "zu rekonstruieren", "rekonstruierend"],
      ["da", "damit", "dass", "ob"],
      ["gewonnenen", "gewinnenden", "gewonnene", "gewinnende"],
    ],
    "[0] „sich … lassen“ diikuti Infinitiv tanpa „zu“ → „rekonstruieren lasse“. [1] „da“ = karena; arsip tidak lengkap adalah alasannya. [2] erweitertes Partizipialattribut: „die (dabei) gewonnenen Erkenntnisse“ = temuan yang diperoleh. Partizip II karena pasif, dan setelah artikel definit jamak berakhiran -en.",
  ),
  luecke(
    3,
    T_KULTUR,
    3,
    "Kritiker einer umfassenden Rückgabe geben zu bedenken, die Objekte seien in europäischen Museen einem breiten Publikum zugänglich und würden dort fachgerecht konserviert. Befürworter halten dem entgegen, dass dieses Argument die Bedingungen, [0] die Objekte einst entfernt wurden, außer Acht [1]. Zwischen beiden Positionen sind durchaus Kompromisse [2], etwa gemeinsame Ausstellungen oder Leihgaben, bei denen das Eigentum an die Herkunftsländer zurückgeht.",
    [
      ["unter denen", "unter die", "in denen", "mit denen"],
      ["lasse", "nehme", "halte", "setze"],
      ["denkbar", "bedenklich", "nachdenklich", "gedanklich"],
    ],
    "[0] „unter … Bedingungen“ memakai Dativ → „unter denen“. „unter die“ (Akkusativ) menyatakan arah. [1] Ungkapan tetap „etwas außer Acht lassen“ = mengabaikan; di sini Konjunktiv I karena laporan pendapat. [2] „denkbar“ = mungkin dilakukan. „bedenklich“ berarti mengkhawatirkan, „nachdenklich“ berarti termenung.",
  ),
  // Tambahan: satu artikel, tiap bagian naik satu tingkat (Dasar, Menengah, Mahir)
  luecke(
    1,
    T_NACHTZUG,
    1,
    "Lange Zeit schienen Nachtzüge ein Auslaufmodell zu sein. Viele Bahngesellschaften stellten ihre Verbindungen ein, [0] die Wagen veraltet waren und Billigflüge die Reisenden anlockten. Inzwischen erleben die Züge jedoch ein überraschendes Comeback. Vor allem junge Reisende, die aus Klimagründen auf das Flugzeug verzichten wollen, [1] die Möglichkeit, abends einzusteigen und morgens ausgeruht am Ziel anzukommen. Mehrere Länder haben deshalb neue Strecken in [2] genommen.",
    [
      ["weil", "obwohl", "damit", "sodass"],
      ["schätzen", "schätzt", "geschätzt", "schätzend"],
      ["Betrieb", "Kauf", "Anspruch", "Empfang"],
    ],
    "[0] „weil“ memberi alasan layanan dihentikan (gerbong tua, tiket pesawat murah). „obwohl“ (meskipun) dan „damit“ (agar) tidak sesuai logikanya. [1] Subjeknya jamak, „junge Reisende“ → „schätzen“. [2] „etwas in Betrieb nehmen“ = mulai mengoperasikan. „in Kauf nehmen“ berarti menerima kerugian, „in Anspruch nehmen“ berarti memakai layanan.",
  ),
  luecke(
    2,
    T_NACHTZUG,
    2,
    "Doch der Neustart verläuft nicht ohne Schwierigkeiten. Die Anschaffung neuer Schlafwagen ist teuer, und die Hersteller kommen mit den Bestellungen kaum [0]. Hinzu kommt, dass für jede Fahrt durch mehrere Länder Gebühren für die Nutzung der Schienen anfallen, [1] Höhe von Land zu Land verschieden ist. Ein Nachtzug, der nur eine begrenzte Zahl von Betten anbieten kann, steht dabei in einem [2] Wettbewerb mit Fluggesellschaften, die für ihr Kerosin oft kaum Steuern zahlen.",
    [
      ["nach", "an", "bei", "um"],
      ["deren", "dessen", "denen", "die"],
      ["ungleichen", "ungleiche", "ungleicher", "ungleiches"],
    ],
    "[0] „mit etwas (kaum) nachkommen“ = kewalahan mengikuti jumlah pesanan. [1] Genitiv relatif untuk „Gebühren“ (jamak) → „deren Höhe“. „dessen“ dipakai untuk maskulin atau netral tunggal. [2] Dativ maskulin setelah „in einem“ → adjektiva berakhiran -en: „einem ungleichen Wettbewerb“.",
  ),
  luecke(
    3,
    T_NACHTZUG,
    3,
    "Befürworter fordern daher, den Nachtzug nicht allein nach betriebswirtschaftlichen Maßstäben zu beurteilen. Gemessen an seinem Beitrag zum Klimaschutz, so ihr Argument, [0] eine staatliche Förderung durchaus gerechtfertigt. Kritiker halten dem entgegen, die Zahl der Reisenden sei zu gering, als [1] sie die Klimabilanz des Verkehrs spürbar verbessern könnte. Ob der Nachtzug dauerhaft [2] fassen kann, dürfte nicht zuletzt davon abhängen, ob die Politik bereit ist, für faire Wettbewerbsbedingungen zu sorgen.",
    [
      ["sei", "seien", "sein", "seiest"],
      ["dass", "ob", "wenn", "damit"],
      ["Fuß", "Mut", "Vertrauen", "Halt"],
    ],
    "[0] Konjunktiv I menandai argumen para pendukung („so ihr Argument“); subjeknya tunggal, „eine staatliche Förderung“ → „sei“. [1] Pola „zu + adjektiva, als dass …“ = terlalu … sehingga tidak bisa …. [2] Ungkapan „Fuß fassen“ = mendapat pijakan, bertahan. „Mut fassen“ (memberanikan diri) dan „Vertrauen fassen“ (mulai percaya) tidak cocok untuk kereta.",
  ),
];

// ----- Teil 2: teks panjang, a/b/c -----

const textRepair =
  "Reparieren statt wegwerfen\nEin Samstagnachmittag im Gemeindehaus von Kirchberg: An langen Tischen sitzen Menschen über Toaster, Lampen und Kinderhosen gebeugt. Einmal im Monat verwandelt sich der Saal in ein Repair-Café. Wer ein defektes Gerät mitbringt, bekommt Unterstützung von ehrenamtlichen Helferinnen und Helfern – vom pensionierten Elektriker bis zur Schneiderin. Bezahlt wird nichts; wer möchte, wirft eine Spende in eine Dose, mit der Ersatzteile und Kaffee finanziert werden.\nDie Idee dahinter ist einfach: Viele Gegenstände landen im Müll, obwohl nur eine Kleinigkeit kaputt ist, ein Kabel, eine Sicherung, ein Reißverschluss. Ein Fachgeschäft zu beauftragen, lohnt sich in solchen Fällen oft nicht, weil die Reparatur teurer wäre als ein neues Gerät. Im Repair-Café dagegen gelingt es häufig, die Dinge mit wenig Aufwand wieder zum Laufen zu bringen.\nDabei legen die Organisatoren großen Wert darauf, dass die Besucher nicht nur zuschauen. »Wir reparieren nicht für die Leute, sondern mit ihnen«, betont Mitgründerin Ursula Brandt. Wer einmal selbst ein Gerät aufgeschraubt habe, verliere die Scheu vor der Technik und werfe beim nächsten Defekt nicht gleich alles weg.\nNicht alles lässt sich allerdings retten. Manche Hersteller verkleben Gehäuse so, dass man sie nicht ohne Beschädigung öffnen kann, oder bieten keine Ersatzteile an. Brandt hält das für ärgerlich, aber nicht für entmutigend. Für sie zählt am Ende ohnehin noch etwas anderes: An den Tischen kommen Menschen ins Gespräch, die sich sonst wohl nie begegnet wären.";
const textWoerterbuch =
  "Wie ein Wort ins Wörterbuch kommt\nWer glaubt, die Redaktion eines Wörterbuchs entscheide nach Geschmack darüber, welche Wörter aufgenommen werden, irrt. Grundlage der Arbeit großer Wörterbücher sind in der Regel riesige elektronische Textsammlungen, sogenannte Korpora, die Zeitungsartikel, Romane, Fachtexte und Texte aus dem Internet umfassen. Mithilfe spezieller Programme lässt sich ermitteln, wie häufig ein Wort vorkommt, in welchen Zusammenhängen es gebraucht wird und ob seine Verwendung über einen längeren Zeitraum stabil bleibt.\nGerade das letzte Kriterium ist entscheidend. Viele Neubildungen tauchen plötzlich auf, werden eine Saison lang inflationär verwendet und verschwinden dann wieder. Eine Redaktion, die jedes Modewort sofort aufnähme, müsste ihr Werk bei jeder Auflage gründlich entrümpeln. Man wartet daher in der Regel ab, ob sich ein Wort tatsächlich im allgemeinen Sprachgebrauch durchsetzt.\nDass ein Wort im Wörterbuch steht, bedeutet übrigens nicht, dass die Redaktion es für schön oder empfehlenswert hält. Lexikografen verstehen sich in erster Linie als Beobachter, nicht als Sprachrichter. Gleichwohl wird ihre Arbeit in der Öffentlichkeit häufig so wahrgenommen, als würden sie neue Wörter erst »erlauben«. Entsprechend heftig fallen mitunter die Reaktionen aus, wenn etwa Anglizismen oder Ausdrücke aus der Jugendsprache aufgenommen werden.\nUmgekehrt werden Wörter nur selten gestrichen. Auch Ausdrücke, die kaum noch jemand benutzt, bleiben oft erhalten, gegebenenfalls mit dem Hinweis »veraltet«. Schließlich sollen auch Leserinnen und Leser älterer Texte verstehen können, was dort gemeint ist.";
const textGlueck =
  "Die Tretmühle des Glücks\nEin Lottogewinn, eine Beförderung, das ersehnte Haus im Grünen – wer sich solche Ereignisse ausmalt, erwartet in der Regel, dauerhaft glücklicher zu werden. Die Glücksforschung dämpft diese Erwartung beträchtlich. Zahlreiche Untersuchungen legen nahe, dass sich Menschen an positive wie negative Veränderungen erstaunlich rasch gewöhnen. Nach einer Phase der Euphorie pendelt sich die Lebenszufriedenheit häufig wieder auf einem Niveau ein, das dem früheren ähnelt. Fachleute sprechen von der »hedonischen Tretmühle«: Man läuft und läuft, kommt dem Glück aber kaum näher.\nAllerdings wäre es voreilig, daraus zu schließen, äußere Umstände seien belanglos. Die Anpassung verläuft keineswegs bei allen Ereignissen gleich vollständig. Insbesondere an anhaltenden Lärm, an lange Pendelzeiten oder an den Verlust des Arbeitsplatzes scheinen sich viele Menschen auch nach längerer Zeit nur unvollständig zu gewöhnen. Gerade solche Belastungen, die sich täglich neu bemerkbar machen, entziehen sich offenbar dem Gewöhnungseffekt.\nWas folgt daraus für den Einzelnen? Einige Forschende empfehlen, Geld eher für Erlebnisse als für Gegenstände auszugeben. Ein neues Sofa wird schnell zur Selbstverständlichkeit, wohingegen die Erinnerung an eine gemeinsame Reise noch Jahre später Freude bereiten kann – nicht zuletzt, weil man sie mit anderen teilt und im Erzählen gewissermaßen erneut erlebt. Andere raten dazu, sich das Gute im eigenen Leben bewusst vor Augen zu führen, um der Gewöhnung entgegenzuwirken.\nDass sich Glück nicht beliebig steigern lässt, muss im Übrigen kein Grund zur Resignation sein. Man kann die Erkenntnis auch als Entlastung begreifen: Wer nicht erwartet, dass der nächste Kauf oder der nächste Karriereschritt das Leben grundlegend verwandelt, ist vor mancher Enttäuschung gefeit.";
const textCoworking =
  "Coworking im Dorf\nWo früher die Dorfbäckerei war, stehen heute Schreibtische, ein großer Drucker und eine Kaffeemaschine. Seit zwei Jahren betreibt die Gemeinde Hollenbach in dem leer stehenden Gebäude einen sogenannten Coworking-Space. Für eine monatliche Gebühr können Berufstätige hier einen Arbeitsplatz mieten, mit schnellem Internet und Besprechungsraum. Die Idee stammt von einer Gruppe junger Familien, die aus der Großstadt zurückgezogen waren und keine Lust mehr hatten, täglich eine Stunde ins Büro zu pendeln.\nAnfangs war die Skepsis groß. Viele Ältere im Ort konnten sich unter dem Begriff wenig vorstellen, und im Gemeinderat wurde gefragt, ob sich die Investition jemals lohnen würde. Inzwischen sind fast alle zwölf Plätze dauerhaft vermietet. Genutzt werden sie von einer Programmiererin ebenso wie von einem Steuerberater, der zwei Tage pro Woche hier statt in der Kanzlei in der Kreisstadt arbeitet.\nWer zu Hause einen ruhigen Arbeitsplatz hat, könnte sich fragen, wozu er überhaupt einen Schreibtisch mieten sollte. Die Nutzerinnen und Nutzer nennen vor allem zwei Gründe: die klare Trennung von Arbeit und Familie und den Austausch mit anderen. »Im Homeoffice habe ich manchmal tagelang mit niemandem außer meinen Kindern gesprochen«, erzählt die Grafikerin Petra Holm. Hier dagegen entstünden beim Mittagessen Kontakte, aus denen sich schon mehrere gemeinsame Aufträge ergeben hätten.\nOb das Modell auf andere Dörfer übertragbar ist, bleibt allerdings offen. In Hollenbach profitierte man von einem günstigen Gebäude und von Fördergeldern des Landes, die inzwischen ausgelaufen sind. Ohne einen festen Kern von Nutzern, warnt der Bürgermeister, stehe man schnell mit teuren Räumen und leeren Tischen da.";

const lesen2: Question[] = [
  // Dasar
  choose(L2, 1, { passage: textRepair }, "Wie wird das Repair-Café finanziert?", ["durch freiwillige Spenden der Besucher", "durch feste Gebühren für jede Reparatur", "durch Zuschüsse der Gemeinde"], "„Bezahlt wird nichts“; siapa mau memasukkan sumbangan ke kaleng untuk suku cadang dan kopi. Dana dari Gemeinde tidak disebut."),
  choose(L2, 1, { passage: textRepair }, "Warum bringen viele Menschen kaputte Dinge nicht in ein Fachgeschäft?", ["Die Reparatur dort kostet oft mehr als ein neues Gerät.", "Fachgeschäfte reparieren nur neue Geräte.", "In Kirchberg gibt es kein Fachgeschäft."], "„weil die Reparatur teurer wäre als ein neues Gerät“. Dua opsi lain tidak ada di teks."),
  choose(L2, 1, { passage: textRepair }, "Was ist Ursula Brandt besonders wichtig?", ["dass die Besucher selbst mitarbeiten", "dass möglichst viele Geräte gerettet werden", "dass nur Fachleute die Reparaturen übernehmen"], "„Wir reparieren nicht für die Leute, sondern mit ihnen“: pengunjung harus ikut bekerja. Ia menerima bahwa tidak semua bisa diselamatkan."),
  // Menengah
  choose(L2, 2, { passage: textWoerterbuch }, "Worauf stützt sich die Redaktion bei ihren Entscheidungen?", ["auf die Auswertung großer Textsammlungen", "auf den persönlichen Geschmack der Redakteure", "auf Umfragen unter Leserinnen und Lesern"], "Dasarnya korpus elektronik yang dianalisis program. Kalimat pertama justru membantah anggapan „nach Geschmack“."),
  choose(L2, 2, { passage: textWoerterbuch }, "Warum werden neue Wörter nicht sofort aufgenommen?", ["Man will abwarten, ob sie sich dauerhaft halten.", "Die Programme erkennen neue Wörter erst nach Jahren.", "Neue Wörter müssen zuerst von einer Behörde genehmigt werden."], "Banyak kata baru cepat hilang lagi, jadi redaksi menunggu apakah kata itu „sich … durchsetzt“."),
  choose(L2, 2, { passage: textWoerterbuch }, "Was geschieht mit Wörtern, die kaum noch verwendet werden?", ["Sie bleiben meist erhalten, teilweise mit einem Vermerk.", "Sie werden bei der nächsten Auflage gestrichen.", "Sie werden durch Anglizismen ersetzt."], "„werden Wörter nur selten gestrichen“; kata lama tetap ada, bila perlu dengan keterangan „veraltet“, agar teks lama tetap bisa dipahami."),
  // Mahir
  choose(L2, 3, { passage: textGlueck }, "Was veranschaulicht das Bild der »hedonischen Tretmühle«?", ["Trotz aller Anstrengungen wird man auf Dauer kaum glücklicher.", "Wer viel Sport treibt, ist zufriedener.", "Negative Ereignisse wirken stärker nach als positive."], "Orang terus „berlari“ tetapi tidak makin dekat ke kebahagiaan, karena cepat terbiasa dengan perubahan positif maupun negatif. Teks tidak membandingkan kekuatan peristiwa negatif dan positif."),
  choose(L2, 3, { passage: textGlueck }, "Welche Einschränkung macht der Autor?", ["An manche dauerhaften Belastungen gewöhnt man sich kaum.", "Äußere Umstände spielen für das Glück keine Rolle.", "Lottogewinner bleiben meist dauerhaft glücklich."], "„Allerdings wäre es voreilig …“: terhadap kebisingan, perjalanan panjang ke kantor atau kehilangan pekerjaan, banyak orang tidak sepenuhnya terbiasa. Opsi «Äußere Umstände spielen für das Glück keine Rolle» adalah kesimpulan yang ia tolak."),
  choose(L2, 3, { passage: textGlueck }, "Warum bereiten Erlebnisse nach Ansicht einiger Forschender länger Freude als Gegenstände?", ["Man teilt sie mit anderen und erlebt sie beim Erzählen erneut.", "Sie sind in der Regel billiger als Gegenstände.", "Man vergisst sie schneller und erwartet daher weniger."], "„weil man sie mit anderen teilt und im Erzählen gewissermaßen erneut erlebt“. Harga tidak dibahas."),
  // Tambahan: satu teks, pertanyaan dari Dasar ke Mahir
  choose(L2, 1, { passage: textCoworking }, "Von wem stammt die Idee für den Coworking-Space?", ["von jungen Familien, die aus der Großstadt zurückgezogen waren", "vom Gemeinderat von Hollenbach", "vom früheren Besitzer der Bäckerei"], "Ide itu datang dari „einer Gruppe junger Familien, die aus der Großstadt zurückgezogen waren“. Dewan desa justru awalnya ragu."),
  choose(L2, 2, { passage: textCoworking }, "Wie hat sich die Haltung im Ort entwickelt?", ["Nach anfänglichen Zweifeln ist das Angebot heute fast ausgelastet.", "Die älteren Einwohner haben das Projekt von Anfang an unterstützt.", "Der Gemeinderat will die Arbeitsplätze wieder abbauen."], "„Anfangs war die Skepsis groß“, tetapi kini „fast alle zwölf Plätze dauerhaft vermietet“. Warga lanjut usia justru semula tidak paham konsepnya."),
  choose(L2, 2, { passage: textCoworking }, "Warum mieten manche einen Arbeitsplatz, obwohl sie auch zu Hause arbeiten könnten?", ["Sie wollen Beruf und Familie trennen und mit anderen in Kontakt kommen.", "Zu Hause fehlt ihnen ein schneller Internetanschluss.", "Ihre Arbeitgeber schreiben es ihnen vor."], "Dua alasan yang disebut: „die klare Trennung von Arbeit und Familie und den Austausch mit anderen“. Internet di rumah dan kewajiban dari kantor tidak disebut."),
  choose(L2, 3, { passage: textCoworking }, "Welche Einschränkung macht der Text am Ende?", ["Der Erfolg beruhte auch auf Bedingungen, die anderswo fehlen könnten.", "Das Projekt in Hollenbach muss demnächst schließen.", "Die Fördergelder des Landes stehen allen Dörfern weiterhin zur Verfügung."], "Hollenbach diuntungkan gedung murah dan dana bantuan negara bagian yang „inzwischen ausgelaufen sind“, jadi belum tentu bisa ditiru desa lain. Proyek itu sendiri tidak disebut akan tutup."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Text. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: pernyataan mana yang sesuai dengan teks -----

const textGaerten =
  "Gärtnern mitten in der Stadt\nZwischen Wohnblocks, auf ehemaligen Parkplätzen oder Brachflächen entstehen in vielen Städten Gemeinschaftsgärten. Anders als im klassischen Kleingarten, wo jede Familie ihre eigene Parzelle mit Zaun bewirtschaftet, werden die Beete hier gemeinsam angelegt und gepflegt. Wer mitmachen möchte, braucht keine Vorkenntnisse; erfahrene Gärtnerinnen und Gärtner geben ihr Wissen gern weiter.\nFür viele Beteiligte steht dabei gar nicht die Ernte im Vordergrund. Natürlich freut man sich über die eigenen Tomaten, doch wichtiger ist den meisten der Kontakt zu den Nachbarn. In Stadtteilen, in denen Menschen aus vielen Ländern zusammenleben, werden die Gärten oft zu Orten, an denen man sich über Rezepte, Pflanzen und Lebensgeschichten austauscht.\nDie größte Schwierigkeit ist häufig der Boden unter den Füßen – im wörtlichen Sinne. Viele Flächen werden den Initiativen nur vorübergehend überlassen, bis dort gebaut wird. Manche Gruppen pflanzen deshalb ausschließlich in Kisten und Säcken, die sich bei Bedarf rasch an einen anderen Ort transportieren lassen. Zudem ist auf ehemaligen Industrieflächen der Boden mitunter belastet, sodass direkt in der Erde angebautes Gemüse nicht immer unbedenklich wäre.";
const textCitizen =
  "Forschen ohne Doktortitel\nOb Vogelzählungen im Garten, die Beobachtung blühender Pflanzen oder die Auswertung von Satellitenbildern am heimischen Computer: Zahlreiche wissenschaftliche Projekte sind auf die Mitwirkung von Laien angewiesen. Unter dem Schlagwort »Citizen Science« sammeln Freiwillige Daten, die anschließend von Fachleuten ausgewertet werden. Für die Forschung ist diese Unterstützung oft unverzichtbar. Kein Institut könnte es sich leisten, genügend Personal einzustellen, um Tausende von Beobachtungen aus allen Regionen eines Landes zu erheben.\nSkeptiker bezweifeln mitunter, dass von Laien erhobene Daten wissenschaftlichen Ansprüchen genügen. Die Projektleitungen begegnen diesem Einwand auf verschiedene Weise: Teilnehmende werden in Kursen oder mit Online-Anleitungen geschult, ungewöhnliche Meldungen werden von Fachleuten überprüft, und statistische Verfahren helfen, einzelne Fehler auszugleichen. Bei einfachen Aufgaben, so die Erfahrung vieler Projekte, sind die Ergebnisse ohnehin kaum schlechter als die von Profis.\nUmstritten ist dagegen die Frage, wie weit die Beteiligung gehen soll. Kritische Stimmen bemängeln, dass Bürgerinnen und Bürger in vielen Projekten lediglich als Datensammler fungieren, ohne an der Entwicklung der Fragestellung oder an der Interpretation der Ergebnisse mitzuwirken. Echte Bürgerwissenschaft, so ihre Forderung, müsse die Beteiligten von Anfang an einbeziehen – auch wenn dies die Projekte langwieriger mache.";
const textAuswahl =
  "Die Qual der Wahl\nMehr Auswahl bedeutet mehr Freiheit – so lautet eine Grundannahme moderner Konsumgesellschaften. Umso größere Aufmerksamkeit erregte ein vielzitiertes Experiment aus der Verhaltensökonomie: In einem Supermarkt wurden an einem Probierstand abwechselnd viele und wenige Sorten Marmelade angeboten. Der große Stand zog zwar mehr Neugierige an, gekauft wurde jedoch häufiger, wenn nur eine kleine Auswahl auslag. Die Autoren deuteten dies als Hinweis darauf, dass ein Übermaß an Optionen lähmen könne.\nDas Ergebnis wurde rasch zu einer populären Faustregel, die in Ratgebern und Marketingseminaren gern wiederholt wird. Spätere Untersuchungen zeichneten allerdings ein weniger eindeutiges Bild. Eine Zusammenschau zahlreicher Studien kam zu dem Schluss, dass der Effekt im Durchschnitt gering ausfällt und unter bestimmten Bedingungen ganz verschwindet.\nSeither fragt die Forschung weniger danach, ob eine große Auswahl schadet, als vielmehr danach, unter welchen Umständen sie es tut. Eine Rolle spielt offenbar, wie gut man seine eigenen Vorlieben kennt: Wer genau weiß, was er sucht, profitiert von einem breiten Angebot, während Unentschlossene eher überfordert sind. Auch die Präsentation ist von Bedeutung. Sind die Optionen übersichtlich nach Kategorien geordnet, fällt die Entscheidung leichter, selbst wenn ihre Gesamtzahl unverändert bleibt.\nBemerkenswert ist schließlich ein weiterer Befund: Menschen, die stets die beste aller Möglichkeiten finden wollen, treffen mitunter objektiv bessere Entscheidungen, sind mit ihnen aber häufig weniger zufrieden als jene, die sich mit einer guten Lösung begnügen.";
const textPflanzen =
  "Das stille Gespräch der Pflanzen\nPflanzen gelten gemeinhin als passive Lebewesen: Sie können weder fliehen noch sich wehren, wenn ein Insekt an ihren Blättern frisst. Diese Vorstellung ist allerdings längst überholt. Zahlreiche Arten reagieren auf Fraßschäden, indem sie Bitterstoffe bilden, die ihre Blätter ungenießbar machen. Manche gehen noch einen Schritt weiter und geben Duftstoffe in die Luft ab, die gezielt die natürlichen Feinde der Schädlinge anlocken, etwa bestimmte Wespen.\nBemerkenswert ist zudem, dass benachbarte Pflanzen diese Duftsignale offenbar wahrnehmen können. In Versuchen bildeten unversehrte Pflanzen, die in der Nähe angegriffener Artgenossen standen, vorsorglich Abwehrstoffe, noch bevor sie selbst befallen wurden. Ob man in diesem Zusammenhang von Kommunikation sprechen sollte, ist unter Fachleuten allerdings umstritten. Kritiker geben zu bedenken, dass die angegriffene Pflanze ihre Nachbarn nicht absichtlich warnt; diese fangen lediglich ein Signal auf, das ohnehin entsteht.\nFür die Landwirtschaft könnten diese Erkenntnisse von großem Nutzen sein. Forschende arbeiten an Verfahren, bei denen Nutzpflanzen durch das Aufsprühen bestimmter Duftstoffe in Abwehrbereitschaft versetzt werden, sodass weniger Pflanzenschutzmittel nötig wären. Bis zur Marktreife ist es jedoch noch ein weiter Weg, denn was im Gewächshaus funktioniert, scheitert auf dem Feld häufig an Wind und wechselnden Temperaturen.";

const lesen3: Question[] = [
  // Dasar
  choose(L3, 1, { passage: textGaerten }, "Welche Aussage über die Organisation der Gärten steht im Text?", ["Die Beete werden von allen gemeinsam bewirtschaftet.", "Jede Familie erhält eine eigene, eingezäunte Parzelle.", "Nur Menschen mit Gartenerfahrung dürfen mitmachen."], "Berbeda dengan Kleingarten (petak berpagar per keluarga), bedeng di sini „gemeinsam angelegt und gepflegt“. Pengetahuan awal tidak diperlukan."),
  choose(L3, 1, { passage: textGaerten }, "Was ist den meisten Beteiligten laut Text am wichtigsten?", ["der Austausch mit Menschen aus der Nachbarschaft", "eine möglichst große Ernte", "der Verkauf des Gemüses auf dem Markt"], "„wichtiger ist den meisten der Kontakt zu den Nachbarn“. Panen justru „nicht im Vordergrund“."),
  choose(L3, 1, { passage: textGaerten }, "Welche Aussage über Kisten und Säcke entspricht dem Text?", ["Sie werden genutzt, weil viele Flächen nur zeitweise zur Verfügung stehen.", "Gemüse wächst darin schneller als in der Erde.", "Die Städte verbieten das Pflanzen direkt in der Erde."], "Lahan sering hanya dipinjamkan sementara sampai dibangun, jadi tanaman ditaruh di wadah yang mudah dipindah. Larangan kota tidak disebut."),
  // Menengah
  choose(L3, 2, { passage: textCitizen }, "Welche Aussage über die Bedeutung der Laien steht im Text?", ["Ohne sie ließen sich viele Beobachtungen kaum finanzieren.", "Sie liefern grundsätzlich genauere Daten als Fachleute.", "Sie werten die gesammelten Daten selbst aus."], "Tidak ada lembaga yang mampu menggaji cukup banyak orang untuk ribuan pengamatan. Data dianalisis oleh para ahli, dan hasil awam hanya „kaum schlechter“ pada tugas sederhana, bukan lebih tepat."),
  choose(L3, 2, { passage: textCitizen }, "Wie wird laut Text die Qualität der Daten gesichert?", ["unter anderem durch Schulungen und die Kontrolle ungewöhnlicher Meldungen", "indem nur Daten von Fachleuten verwendet werden", "indem Laien ausschließlich einfache Aufgaben übernehmen dürfen"], "Teks menyebut pelatihan, pemeriksaan laporan yang tidak biasa, dan metode statistik. Tugas sederhana hanya disebut sebagai contoh hasil yang baik, bukan aturan."),
  choose(L3, 2, { passage: textCitizen }, "Was fordern die kritischen Stimmen?", ["Die Beteiligten sollen auch an Fragestellung und Auswertung mitwirken.", "Laien sollen von der Forschung ausgeschlossen werden.", "Die Projekte sollen schneller abgeschlossen werden."], "Mereka ingin warga dilibatkan sejak awal, „auch wenn dies die Projekte langwieriger mache“, jadi proyek malah lebih lama."),
  // Mahir
  choose(L3, 3, { passage: textAuswahl }, "Welche Aussage über das Marmeladen-Experiment steht im Text?", ["Bei geringerer Auswahl wurde häufiger gekauft.", "Der Stand mit wenigen Sorten zog mehr Besucher an.", "Die Kunden bevorzugten bekannte Marken."], "Stand besar menarik lebih banyak orang, tetapi pembelian lebih sering saat pilihannya sedikit. Opsi «Der Stand mit wenigen Sorten zog mehr Besucher an» membalik fakta."),
  choose(L3, 3, { passage: textAuswahl }, "Was ergab die Zusammenschau zahlreicher Studien?", ["Der Effekt ist im Durchschnitt schwach und tritt nicht immer auf.", "Das ursprüngliche Experiment war fehlerhaft durchgeführt worden.", "Eine große Auswahl schadet in jedem Fall der Kaufentscheidung."], "„im Durchschnitt gering … unter bestimmten Bedingungen ganz verschwindet“. Teks tidak menyebut eksperimen awal cacat."),
  choose(L3, 3, { passage: textAuswahl }, "Wem nützt laut Text ein breites Angebot?", ["Menschen, die ihre Vorlieben genau kennen", "Menschen, die sich schwer entscheiden können", "Menschen, die stets die beste Möglichkeit suchen"], "„Wer genau weiß, was er sucht, profitiert …“. Orang ragu-ragu kewalahan; pencari pilihan terbaik dibahas soal kepuasan, bukan manfaat pilihan banyak."),
  // Tambahan: satu teks, pertanyaan dari Dasar ke Mahir
  choose(L3, 1, { passage: textPflanzen }, "Welche Aussage über die Abwehr von Pflanzen steht im Text?", ["Manche Pflanzen locken die Feinde ihrer Schädlinge an.", "Pflanzen können sich gegen Insekten nicht wehren.", "Bitterstoffe in den Blättern ziehen Wespen an."], "Sebagian tanaman melepaskan aroma yang „gezielt die natürlichen Feinde der Schädlinge anlocken, etwa bestimmte Wespen“. Zat pahit membuat daun tidak enak dimakan, bukan menarik tawon."),
  choose(L3, 2, { passage: textPflanzen }, "Was zeigten die Versuche mit benachbarten Pflanzen?", ["Unversehrte Pflanzen bereiteten sich auf einen möglichen Angriff vor.", "Benachbarte Pflanzen wurden stets als Erste befallen.", "Angegriffene Pflanzen bildeten keine Abwehrstoffe mehr."], "Tanaman yang belum diserang membentuk zat pertahanan „vorsorglich …, noch bevor sie selbst befallen wurden“."),
  choose(L3, 2, { passage: textPflanzen }, "Warum lehnen manche Fachleute den Begriff »Kommunikation« ab?", ["Die Pflanze sendet das Signal nicht mit der Absicht, ihre Nachbarn zu warnen.", "Benachbarte Pflanzen können die Duftstoffe gar nicht wahrnehmen.", "Die Versuche ließen sich nicht wiederholen."], "Para pengkritik menekankan bahwa tanaman yang diserang „ihre Nachbarn nicht absichtlich warnt“; tetangganya hanya menangkap sinyal yang memang muncul. Bahwa tetangga bisa menangkap aroma justru dibenarkan teks."),
  choose(L3, 3, { passage: textPflanzen }, "Welche Aussage über die Anwendung in der Landwirtschaft entspricht dem Text?", ["Unter Freilandbedingungen sind die Verfahren bisher unzuverlässig.", "Die Verfahren haben Pflanzenschutzmittel bereits ersetzt.", "Die Verfahren scheitern vor allem im Gewächshaus."], "Yang berhasil di rumah kaca „scheitert auf dem Feld häufig an Wind und wechselnden Temperaturen“, jadi di lahan terbuka belum andal. Opsi tentang rumah kaca membalik fakta, dan pestisida baru „weniger … nötig wären“ (Konjunktiv II), belum tergantikan."),
];

// ----- Teil 4: beberapa teks pendek satu tema, mencocokkan pernyataan -----

const meinungInnenstadt =
  "Thema: Wie lassen sich Innenstädte wiederbeleben?\na) Martina, Buchhändlerin: »Ich kämpfe gegen den Onlinehandel – und gegen meinen Vermieter. Die Miete ist zuletzt stärker gestiegen als mein Umsatz. Wenn Eigentümer ihre Läden lieber monatelang leer stehen lassen, als mit der Miete herunterzugehen, sterben die kleinen Geschäfte aus. Hier müssten die Eigentümer umdenken.«\nb) Jörg, Stadtplaner: »Die Vorstellung, eine Innenstadt lebe allein vom Einzelhandel, ist überholt. Wir brauchen eine Mischung aus Wohnungen, Arztpraxen, Bildungseinrichtungen und Kultur. Erst wenn Menschen im Zentrum leben und arbeiten, ist dort auch abends und am Wochenende etwas los.«\nc) Leon, Student: »In meiner Heimatstadt stehen Dutzende Läden leer, während junge Leute mit guten Ideen keine bezahlbaren Räume finden. Warum lässt man Gründerinnen und Gründer die Flächen nicht für ein paar Monate zu einer symbolischen Miete ausprobieren? Funktioniert das Konzept, bleiben sie, und alle profitieren.«\nd) Heinz, Rentner: »Früher bin ich jeden Samstag in die Stadt gefahren. Mittlerweile kostet eine Stunde Parken so viel wie ein Mittagessen, und die Parkhäuser sind ständig voll. Also fahre ich ins Einkaufszentrum an der Autobahn, wo ich nichts fürs Parken zahle. Schade eigentlich.«\ne) Aylin, Café-Betreiberin: »Menschen kommen nicht nur zum Einkaufen in die Stadt, sondern weil sie sich dort gern aufhalten. Dafür braucht es Schatten, Bänke, Brunnen und Orte, an denen Kinder spielen können. Seit der Platz vor meinem Café begrünt wurde, sind die Tische auch an Wochentagen besetzt.«";
const namenInnenstadt = ["a – Martina", "b – Jörg", "c – Leon", "d – Heinz", "e – Aylin", "kein Text"];

const meinungRente =
  "Thema: Sollte das Rentenalter steigen?\na) Uwe, 58, Dachdecker: »Ich arbeite seit meinem sechzehnten Lebensjahr auf Dächern, und meine Knie machen kaum noch mit. Wer vom Schreibtisch aus fordert, alle sollten bis siebzig arbeiten, hat keine Ahnung von körperlicher Arbeit. Wenn überhaupt, dann braucht es Regelungen, die nach Berufen unterscheiden.«\nb) Claudia, Ökonomin: »Eine feste Altersgrenze, die man alle paar Jahre politisch mühsam anhebt, halte ich für wenig sinnvoll. Klüger wäre es, das Rentenalter automatisch an die Entwicklung der Lebenserwartung zu koppeln. Steigt diese, verlängert sich auch die Lebensarbeitszeit – allerdings nur um einen Teil der gewonnenen Jahre.«\nc) Renate, 64, Lehrerin: »Mein Beruf macht mir nach wie vor Freude, aber einen vollen Stundenplan möchte ich nicht mehr bewältigen. Ideal fände ich es, nach Rentenbeginn noch zwei, drei Jahre mit wenigen Stunden weiterzuarbeiten, etwa um junge Kolleginnen und Kollegen einzuarbeiten.«\nd) Jonas, 23, Student: »Meine Generation soll die Renten der geburtenstarken Jahrgänge finanzieren und wird am Ende vermutlich selbst länger arbeiten müssen. Ich verlasse mich nicht darauf, dass der Staat mich im Alter versorgt, und lege deshalb jeden Monat einen kleinen Betrag zurück.«\ne) Markus, Unternehmer: »In meinem Betrieb sind die erfahrensten Mitarbeiter oft die wertvollsten. Damit sie lange gesund bleiben, haben wir Arbeitsplätze umgestaltet und Hebehilfen angeschafft. Ein höheres Rentenalter funktioniert nur, wenn Unternehmen bereit sind, in solche Maßnahmen zu investieren.«";
const namenRente = ["a – Uwe", "b – Claudia", "c – Renate", "d – Jonas", "e – Markus", "kein Text"];

const meinungLaborfleisch =
  "Thema: Fleisch aus dem Labor – eine echte Alternative?\na) Sabine, Landwirtin: »Angst vor der Konkurrenz habe ich nicht. Meine Kundschaft kauft bei mir, weil sie sehen kann, wie die Tiere leben und was sie fressen. Diese Nähe kann kein Labor bieten. Ich vermute, dass Fleisch aus der Zellkultur ein Nischenprodukt bleiben wird, wie so manche Neuheit, die anfangs als Revolution gefeiert wurde.«\nb) Lars, Tierethiker: »Selbstverständlich ist kultiviertes Fleisch nicht frei von Problemen. Doch wer es deshalb ablehnt, misst mit zweierlei Maß, denn die herkömmliche Tierhaltung ist mit erheblichem Leid verbunden. Eine Technologie, die dieses Leid verringern könnte, muss nicht vollkommen sein, um moralisch vorzuziehen zu sein.«\nc) Nadia, Ernährungswissenschaftlerin: »Über die langfristigen gesundheitlichen Wirkungen wissen wir noch wenig. Ich habe nichts gegen die Technologie, erwarte aber, dass vor jeder Zulassung unabhängige Studien vorliegen, die nicht von den Herstellern selbst finanziert werden.«\nd) Timo, Koch: »Ich hatte Gelegenheit, eine Probe zu kosten. Als Hackfleisch in einer Soße wäre es mir kaum aufgefallen. Von einem Steak mit der Struktur und dem Biss echten Fleisches ist man aber noch weit entfernt. Die Zukunft sehe ich eher in verarbeiteten Produkten.«\ne) Henrik, Klimaforscher: »Ob kultiviertes Fleisch dem Klima nützt, hängt maßgeblich davon ab, woher die Energie für die Produktion stammt. Die Bioreaktoren benötigen viel Strom. Wird dieser aus Kohle gewonnen, kann der Vorteil gegenüber herkömmlichem Fleisch erheblich schrumpfen.«";
const namenLaborfleisch = ["a – Sabine", "b – Lars", "c – Nadia", "d – Timo", "e – Henrik", "kein Text"];

const meinungHandy =
  "Thema: Sollten Smartphones an Schulen verboten werden?\na) Petra, Schulleiterin: »Seit einem Jahr gilt bei uns: Die Handys bleiben während des gesamten Schultags im Schließfach. Die Eltern waren anfangs skeptisch, aber die Pausen haben sich spürbar verändert. Die Kinder spielen wieder Tischtennis und reden miteinander. Dass die Noten dadurch besser geworden wären, kann ich allerdings nicht behaupten.«\nb) Emre, Vater: »Mein Sohn fährt jeden Tag eine Stunde mit dem Bus zur Schule. Ich möchte ihn erreichen können, falls unterwegs etwas passiert oder der Bus ausfällt. Ein Verbot im Unterricht finde ich in Ordnung, aber dass er das Gerät morgens abgeben muss, geht mir zu weit.«\nc) Lisa, Schülerin: »Die Erwachsenen tun immer so, als würden wir nur Videos schauen. Dabei organisieren wir über das Handy unsere Lerngruppen und schlagen Wörter nach. Wenn die Lehrkräfte wollen, dass wir verantwortungsvoll damit umgehen, sollten sie es uns beibringen, statt es einfach wegzusperren.«\nd) Thomas, Medienpädagoge: »Ein Verbot löst das eigentliche Problem nicht, es verlagert es nur auf den Nachmittag. Medienkompetenz entsteht nicht dadurch, dass das Medium fehlt. Viel wichtiger wäre, dass Schulen gemeinsam mit den Eltern Regeln für zu Hause erarbeiten, denn dort verbringen Kinder die meiste Bildschirmzeit.«\ne) Ana, Kinderärztin: »In meiner Praxis sehe ich immer mehr Jugendliche mit Schlafproblemen und Nackenschmerzen. Die Ursache liegt selten in der Schulzeit, sondern meist in der Nutzung bis spät in die Nacht. Ich rate Familien, die Geräte abends außerhalb des Schlafzimmers aufzuladen.«";
const namenHandy = ["a – Petra", "b – Emre", "c – Lisa", "d – Thomas", "e – Ana", "kein Text"];

const passt = (level: Lv, passage: string, namen: string[], aussage: string, key: string, explain: string) =>
  fixed(
    L4,
    level,
    { passage },
    `Lesen Sie die Texte a–e. Welcher Text passt zu der Aussage? Wenn keiner passt, wählen Sie »kein Text«. ${aussage}`,
    namen,
    namen.find((n) => n.startsWith(`${key} `)) ?? key,
    explain,
  );

const lesen4: Question[] = [
  // Dasar
  passt(1, meinungInnenstadt, namenInnenstadt, "Jemand schlägt vor, leer stehende Läden zeitweise günstig an Neugründungen zu vergeben.", "c", "Leon: pendiri usaha muda boleh mencoba ruang kosong beberapa bulan dengan sewa simbolis. Martina juga bicara soal sewa, tetapi menuntut pemilik menurunkannya, bukan untuk pendiri baru."),
  passt(1, meinungInnenstadt, namenInnenstadt, "Jemand nennt die Kosten fürs Parken als Grund, woanders einzukaufen.", "d", "Heinz: satu jam parkir semahal makan siang, jadi ia pergi ke pusat belanja di tepi jalan tol yang parkirnya gratis."),
  passt(1, meinungInnenstadt, namenInnenstadt, "Jemand ist der Meinung, dass im Zentrum mehr Menschen wohnen sollten.", "b", "Jörg: pusat kota butuh campuran perumahan, praktik dokter, pendidikan dan budaya; baru ramai bila orang tinggal dan bekerja di sana. Aylin bicara soal tempat bersantai, bukan tempat tinggal."),
  // Menengah
  passt(2, meinungRente, namenRente, "Jemand möchte nach Beginn der Rente in geringem Umfang weiterarbeiten.", "c", "Renate: setelah pensiun ingin dua-tiga tahun lagi bekerja beberapa jam saja untuk membimbing guru muda."),
  passt(2, meinungRente, namenRente, "Jemand schlägt vor, das Rentenalter an die Lebenserwartung zu binden.", "b", "Claudia: usia pensiun „automatisch an die Entwicklung der Lebenserwartung koppeln“."),
  passt(2, meinungRente, namenRente, "Jemand musste aus gesundheitlichen Gründen bereits vorzeitig aufhören zu arbeiten.", "kein Text", "Tidak ada yang sudah berhenti bekerja. Uwe memang bermasalah dengan lutut, tetapi ia masih bekerja di atap („Ich arbeite seit …“)."),
  // Mahir
  passt(3, meinungLaborfleisch, namenLaborfleisch, "Jemand macht den Nutzen für die Umwelt von einer Voraussetzung abhängig.", "e", "Henrik: manfaat bagi iklim „hängt maßgeblich davon ab“ dari sumber energinya. Nadia juga memberi syarat, tetapi untuk izin edar (kesehatan), bukan lingkungan."),
  passt(3, meinungLaborfleisch, namenLaborfleisch, "Jemand rechnet damit, dass das neue Produkt nur einen kleinen Teil des Marktes erobern wird.", "a", "Sabine mengira daging laboratorium akan tetap „ein Nischenprodukt“. Timo hanya bilang masa depannya pada produk olahan, bukan bahwa pasarnya kecil."),
  passt(3, meinungLaborfleisch, namenLaborfleisch, "Jemand befürchtet, dass Laborfleisch dauerhaft teurer bleiben wird als herkömmliches Fleisch.", "kein Text", "Harga tidak dibahas di teks mana pun. Henrik bicara soal listrik, tetapi dalam kaitan iklim, bukan harga."),
  // Tambahan: satu tema, pernyataan dari Dasar ke Mahir
  passt(1, meinungHandy, namenHandy, "Jemand möchte sein Kind auf dem Schulweg telefonisch erreichen können.", "b", "Emre ingin bisa menghubungi anaknya bila bus terlambat atau terjadi sesuatu di jalan, jadi ia menolak ponsel diserahkan sejak pagi."),
  passt(1, meinungHandy, namenHandy, "Jemand beschreibt gesundheitliche Beschwerden, die mit der Nutzung am späten Abend zusammenhängen.", "e", "Ana melihat remaja dengan gangguan tidur dan nyeri leher; penyebabnya „meist in der Nutzung bis spät in die Nacht“."),
  passt(2, meinungHandy, namenHandy, "Jemand stellt fest, dass sich das Verhalten der Kinder in den Pausen verändert hat.", "a", "Petra: sejak larangan berlaku, anak-anak kembali bermain tenis meja dan mengobrol saat istirahat."),
  passt(3, meinungHandy, namenHandy, "Jemand meint, dass ein Verbot die Nutzung lediglich zeitlich verschiebt.", "d", "Thomas: larangan „verlagert es nur auf den Nachmittag“. Ana juga bicara soal waktu pemakaian (malam hari), tetapi tidak menilai larangan di sekolah."),
  passt(3, meinungHandy, namenHandy, "Jemand berichtet, dass sich die schulischen Leistungen seit einem Verbot deutlich verbessert haben.", "kein Text", "Tidak ada yang menyatakannya. Petra justru menegaskan bahwa ia tidak bisa mengklaim nilai menjadi lebih baik („kann ich allerdings nicht behaupten“)."),
];

// ================= HÖREN =================

// ----- Teil 1: wawancara atau percakapan, pilihan ganda -----

const gespraechBeratung =
  "Beraterin: Guten Tag, Herr Okafor, nehmen Sie doch Platz. Worum geht es denn? Student: Ich studiere im dritten Semester Betriebswirtschaft, bin mir aber nicht mehr sicher, ob das das Richtige für mich ist. Ich überlege, zur Sozialen Arbeit zu wechseln. Beraterin: Was hat Sie denn zum Nachdenken gebracht? Student: Vor allem mein Nebenjob. Ich arbeite seit einem Jahr in einem Jugendzentrum, und dort merke ich, dass mir die Arbeit mit Menschen viel mehr liegt als Zahlen und Tabellen. Beraterin: Das ist ein guter Ausgangspunkt. Bevor Sie sich entscheiden, sollten Sie aber einiges klären. Erstens endet die Bewerbungsfrist für das Wintersemester Mitte Juli, und der Studiengang ist zulassungsbeschränkt. Zweitens müssten Sie prüfen, ob Ihnen Leistungen aus dem bisherigen Studium angerechnet werden. Student: Das wäre mir wichtig, sonst verliere ich ja anderthalb Jahre. Beraterin: Bei einem so unterschiedlichen Fach würde ich mir da keine allzu großen Hoffnungen machen. Allenfalls die Module in Statistik oder Recht könnten anerkannt werden. Zuständig dafür ist übrigens das Prüfungsamt des neuen Fachbereichs, nicht wir. Student: Und meine Finanzierung? Ich bekomme ein Stipendium. Beraterin: Dann sprechen Sie unbedingt vorher mit Ihrer Stiftung, denn nicht jede Stiftung fördert einen Fachwechsel ohne Weiteres. Und noch etwas. Besuchen Sie in den nächsten Wochen ein paar Vorlesungen in Sozialer Arbeit, um zu sehen, ob Ihnen auch die Theorie gefällt.";
const interviewRestauratorin =
  "Moderator: Frau Krämer, Sie sind Restauratorin für Gemälde. Viele stellen sich Ihre Arbeit so vor, dass Sie alte Bilder wieder wie neu aussehen lassen. Krämer: Genau das ist das größte Missverständnis. Unser Ziel ist nicht, ein Bild zu verjüngen, sondern seinen Zustand zu erhalten und weiteren Verfall zu verhindern. Spuren des Alters gehören zur Geschichte eines Werkes. Würden wir sie vollständig beseitigen, löschten wir einen Teil dieser Geschichte aus. Moderator: Wie gehen Sie konkret vor, wenn ein Gemälde zu Ihnen kommt? Krämer: Bevor wir überhaupt etwas anfassen, untersuchen wir das Bild gründlich, oft wochenlang. Mit Infrarot- und Röntgenaufnahmen sehen wir zum Beispiel, ob unter der sichtbaren Malschicht frühere Fassungen liegen. Erst dann entwickeln wir ein Konzept, das mit dem Museum abgestimmt wird. Moderator: Gibt es Grundsätze, an die Sie sich dabei halten? Krämer: Der wichtigste lautet, dass jeder Eingriff möglichst rückgängig gemacht werden kann. Die Materialien, die wir verwenden, müssen sich auch in hundert Jahren wieder entfernen lassen, ohne das Original zu beschädigen. Frühere Generationen haben das nicht immer beherzigt, und mit deren Übermalungen haben wir manchmal mehr Arbeit als mit den eigentlichen Schäden. Moderator: Und wenn ein Stück der Malschicht fehlt? Malen Sie das nach? Krämer: Das hängt vom Einzelfall ab. Kleine Fehlstellen schließen wir häufig so, dass man sie aus normaler Entfernung nicht bemerkt, aus der Nähe aber durchaus erkennt. Was wir grundsätzlich nicht tun, ist, ganze Motive zu erfinden, über deren Aussehen wir nichts wissen.";
const interviewSchwammstadt =
  "Moderatorin: Herr Brandner, nach jedem Starkregen sieht man Bilder von überfluteten Kellern und Unterführungen. Sie werben für das Konzept der sogenannten Schwammstadt. Was ist darunter zu verstehen? Brandner: Im Kern geht es um einen Perspektivwechsel. Bislang hat man Regenwasser in Städten vor allem als Problem betrachtet, das möglichst schnell über die Kanalisation abgeleitet werden muss. Die Schwammstadt behandelt es dagegen als Ressource. Das Wasser soll dort, wo es fällt, versickern, gespeichert und später wieder abgegeben werden, etwa über Pflanzen. Moderatorin: Wie sieht das in der Praxis aus? Brandner: Die Maßnahmen sind oft unspektakulär. Begrünte Dächer, Parkplätze mit durchlässigem Pflaster, Mulden am Straßenrand, in denen sich Wasser sammeln kann. Unter manchen Straßenbäumen werden zudem große Speicher angelegt, aus denen die Wurzeln in Trockenzeiten Wasser ziehen. Man schützt sich also gleichermaßen vor Überflutung und vor Dürre. Moderatorin: Kritiker sagen, das sei teuer und dauere Jahrzehnte. Brandner: Den Zeitfaktor bestreite ich gar nicht. Eine Stadt lässt sich nicht von heute auf morgen umbauen. Gerade deshalb plädiere ich dafür, bei jeder ohnehin anstehenden Sanierung von Straßen oder Plätzen die entsprechenden Elemente gleich mit einzuplanen. Dann halten sich die Mehrkosten in Grenzen. Und was die Kosten insgesamt betrifft, muss man gegenrechnen, welche Schäden ein einziges Unwetter verursachen kann. Moderatorin: Wo liegen aus Ihrer Sicht die größten Hindernisse? Brandner: Weniger in der Technik als in der Verwaltung. Für Straßen, Grünflächen und Abwasser sind in vielen Städten unterschiedliche Ämter zuständig, die jeweils ihr eigenes Budget verteidigen. Solange die nicht an einem Strang ziehen, bleibt es bei Einzelprojekten.";
const interviewGebaerden =
  "Moderator: Frau Yilmaz, Sie arbeiten seit fünfzehn Jahren als Gebärdensprachdolmetscherin. Viele Menschen glauben, die Gebärdensprache sei international und überall gleich. Yilmaz: Das ist tatsächlich eines der häufigsten Missverständnisse. Es gibt weltweit sehr viele verschiedene Gebärdensprachen, und selbst innerhalb Deutschlands gibt es regionale Unterschiede, ähnlich wie Dialekte. Außerdem ist die Deutsche Gebärdensprache keine Übertragung des Deutschen Wort für Wort, sondern eine eigenständige Sprache mit eigener Grammatik. Moderator: Wo werden Sie am häufigsten eingesetzt? Yilmaz: Ganz unterschiedlich. Arzttermine, Elternabende, Gerichtsverhandlungen, aber auch Hochzeiten oder Beerdigungen. Gerade das macht den Beruf so abwechslungsreich, aber auch anspruchsvoll, denn ich muss mich vor jedem Einsatz in ein neues Fachgebiet einarbeiten. Vor einer Verhandlung lese ich mich zum Beispiel in die juristischen Begriffe ein. Moderator: Ist das Dolmetschen körperlich anstrengend? Yilmaz: Mehr, als man denkt. Bei längeren Einsätzen arbeiten wir deshalb grundsätzlich zu zweit und wechseln uns etwa alle zwanzig Minuten ab. Das hat nicht nur mit den Armen zu tun, sondern vor allem mit der Konzentration. Nach einer gewissen Zeit lässt die Genauigkeit nach, und Fehler können vor Gericht schwerwiegende Folgen haben. Moderator: Was würden Sie sich für die Zukunft wünschen? Yilmaz: Dass gehörlose Menschen nicht mehr als Bittsteller auftreten müssen. Heute müssen sie oft wochenlang darum kämpfen, dass die Kosten für eine Dolmetscherin übernommen werden. Barrierefreiheit sollte selbstverständlich sein und nicht als Entgegenkommen gelten.";

const hoeren1: Question[] = [
  // Dasar
  choose(H1, 1, { audio: gespraechBeratung }, "Hören Sie das Gespräch. Wählen Sie die richtige Lösung. Warum möchte Herr Okafor das Fach wechseln?", ["Bei seinem Nebenjob hat er gemerkt, dass ihm die Arbeit mit Menschen mehr liegt.", "Er hat Prüfungen in Betriebswirtschaft nicht bestanden.", "Seine Stiftung hat ihm zu einem Wechsel geraten."], "Pekerjaan sampingannya di pusat remaja menunjukkan bahwa kerja dengan manusia lebih cocok daripada angka dan tabel."),
  choose(H1, 1, { audio: gespraechBeratung }, "Hören Sie das Gespräch. Wählen Sie die richtige Lösung. Was sagt die Beraterin über die Anrechnung bisheriger Leistungen?", ["Vermutlich wird nur wenig anerkannt.", "Alle Leistungen werden automatisch übernommen.", "Die Studienberatung entscheidet selbst darüber."], "„keine allzu großen Hoffnungen“; paling-paling modul statistik atau hukum. Yang berwenang adalah Prüfungsamt jurusan baru, bukan bagian konseling."),
  choose(H1, 1, { audio: gespraechBeratung }, "Hören Sie das Gespräch. Wählen Sie die richtige Lösung. Was empfiehlt die Beraterin zum Schluss?", ["Vorlesungen im neuen Fach zu besuchen", "das Studium für ein Jahr zu unterbrechen", "sich sofort beim Prüfungsamt einzuschreiben"], "Saran terakhir: menghadiri beberapa kuliah Soziale Arbeit untuk melihat apakah teorinya juga disukai."),
  // Menengah
  choose(H1, 2, { audio: interviewRestauratorin }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Welches Missverständnis spricht Frau Krämer an?", ["dass Restauratoren alte Bilder wie neu aussehen lassen wollen", "dass Restauratoren nur für Museen arbeiten", "dass eine Restaurierung meist nur wenige Tage dauert"], "Tujuannya bukan meremajakan lukisan, melainkan menjaga kondisinya; jejak usia adalah bagian dari sejarah karya."),
  choose(H1, 2, { audio: interviewRestauratorin }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Welcher Grundsatz ist für Frau Krämer am wichtigsten?", ["Jeder Eingriff soll sich später wieder rückgängig machen lassen.", "Es dürfen nur Materialien aus der Entstehungszeit verwendet werden.", "Fehlende Stellen müssen völlig unsichtbar ergänzt werden."], "„Der wichtigste lautet, dass jeder Eingriff möglichst rückgängig gemacht werden kann.“ Bagian yang hilang justru tetap terlihat dari dekat."),
  choose(H1, 2, { audio: interviewRestauratorin }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Was sagt sie über frühere Restaurierungen?", ["Alte Übermalungen machen zum Teil mehr Arbeit als die eigentlichen Schäden.", "Sie wurden fast immer vorbildlich ausgeführt.", "Sie lassen sich mit Röntgenaufnahmen nicht erkennen."], "Generasi dulu tidak selalu mematuhi prinsip itu, dan lapisan cat tambahan mereka kadang lebih merepotkan daripada kerusakannya."),
  // Mahir
  choose(H1, 3, { audio: interviewSchwammstadt }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Worin besteht laut Herrn Brandner der Kern der Schwammstadt?", ["Regenwasser soll vor Ort genutzt statt rasch abgeleitet werden.", "Die Kanalisation soll deutlich vergrößert werden.", "Neubauten sollen nur noch auf höher gelegenen Flächen entstehen."], "Perubahan cara pandang: air hujan bukan masalah yang dibuang lewat saluran, melainkan sumber daya yang meresap dan disimpan di tempat."),
  choose(H1, 3, { audio: interviewSchwammstadt }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Wie reagiert er auf den Einwand, der Umbau dauere zu lange?", ["Er räumt ihn ein und rät, die Maßnahmen mit ohnehin geplanten Sanierungen zu verbinden.", "Er hält ihn für unbegründet, weil der Umbau in wenigen Jahren möglich sei.", "Er schlägt vor, auf teure Maßnahmen ganz zu verzichten."], "„Den Zeitfaktor bestreite ich gar nicht“ (mengakui), lalu menyarankan menyisipkannya pada renovasi jalan yang memang sudah direncanakan."),
  choose(H1, 3, { audio: interviewSchwammstadt }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Wo sieht er das größte Hindernis?", ["in der mangelnden Zusammenarbeit der zuständigen Ämter", "in fehlenden technischen Lösungen", "im Widerstand der Bürgerinnen und Bürger"], "„Weniger in der Technik als in der Verwaltung“: dinas-dinas berbeda mempertahankan anggarannya masing-masing."),
  // Tambahan: satu wawancara, pertanyaan dari Dasar ke Mahir
  choose(H1, 1, { audio: interviewGebaerden }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Welches Missverständnis spricht Frau Yilmaz an?", ["dass es weltweit nur eine einzige Gebärdensprache gibt", "dass Gebärdensprache nur von Kindern gelernt wird", "dass Dolmetscherinnen nur vor Gericht arbeiten"], "Banyak orang mengira bahasa isyarat „international und überall gleich“, padahal ada banyak bahasa isyarat, bahkan variasi regional di Jerman."),
  choose(H1, 2, { audio: interviewGebaerden }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Was sagt sie über die Deutsche Gebärdensprache?", ["Sie hat eine eigene Grammatik und überträgt das Deutsche nicht Wort für Wort.", "Sie wird in ganz Deutschland völlig einheitlich verwendet.", "Sie ist eine vereinfachte Form des gesprochenen Deutsch."], "„keine Übertragung des Deutschen Wort für Wort, sondern eine eigenständige Sprache mit eigener Grammatik“. Ada pula perbedaan regional, jadi tidak seragam."),
  choose(H1, 2, { audio: interviewGebaerden }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Warum arbeiten Dolmetscherinnen bei längeren Einsätzen zu zweit?", ["weil die Konzentration nachlässt und Fehler vermieden werden sollen", "weil jede nur bestimmte Fachgebiete beherrscht", "weil das Gericht zwei Übersetzungen vergleichen möchte"], "Mereka bergantian kira-kira tiap dua puluh menit karena „lässt die Genauigkeit nach“, dan kesalahan di pengadilan bisa berakibat serius."),
  choose(H1, 3, { audio: interviewGebaerden }, "Hören Sie das Interview. Wählen Sie die richtige Lösung. Was wünscht sie sich für die Zukunft?", ["dass Barrierefreiheit als Selbstverständlichkeit und nicht als Gefälligkeit gilt", "dass sich mehr junge Menschen für ihren Beruf entscheiden", "dass gehörlose Menschen die Kosten künftig selbst tragen"], "Penyandang tuli tidak boleh lagi menjadi „Bittsteller“ (pemohon belas kasihan); aksesibilitas harus „selbstverständlich“, bukan „Entgegenkommen“. Biaya justru seharusnya ditanggung pihak lain."),
];

// ----- Teil 2: ceramah atau siaran radio, a/b/c -----

const radioPareidolie =
  "Haben Sie schon einmal in einer Steckdose ein erschrockenes Gesicht gesehen oder in den Wolken einen Hund? Dann geht es Ihnen wie den meisten Menschen. Das Phänomen hat einen Namen, Pareidolie. Gemeint ist die Neigung, in zufälligen Mustern vertraute Formen zu erkennen, besonders häufig Gesichter. Fachleute erklären das mit unserer Entwicklungsgeschichte. Für unsere Vorfahren war es überlebenswichtig, ein Gesicht im Gebüsch schnell zu bemerken, egal ob es zu einem Freund oder einem Feind gehörte. Ein Gesicht zu viel zu sehen, war dabei weit weniger gefährlich, als eines zu übersehen. Das Gehirn ist deshalb gewissermaßen darauf eingestellt, lieber einmal zu oft Alarm zu schlagen. Interessant ist, dass dieser Mechanismus offenbar sehr früh funktioniert. Schon Säuglinge schauen Mustern, die an ein Gesicht erinnern, länger nach als anderen Formen. Mit Aberglauben oder übermäßiger Fantasie hat Pareidolie also wenig zu tun. Sie ist vielmehr ein Zeichen dafür, dass unser Wahrnehmungssystem ganz normal arbeitet.";
const vortragFairness =
  "Meine Damen und Herren, stellen Sie sich folgendes Spiel vor. Zwei Personen, die sich nicht kennen, sollen sich hundert Euro teilen. Die erste Person macht einen Vorschlag, wie das Geld aufgeteilt wird. Die zweite kann diesen Vorschlag nur annehmen oder ablehnen. Lehnt sie ab, gehen beide leer aus. Nach der klassischen ökonomischen Theorie müsste die zweite Person jedes Angebot annehmen, selbst einen einzigen Euro, denn ein Euro ist mehr als nichts. In der Praxis sieht es jedoch anders aus. In zahlreichen Experimenten wurden Angebote, die als deutlich unfair empfunden wurden, häufig abgelehnt. Die Betroffenen verzichteten also lieber auf Geld, als eine ungerechte Verteilung hinzunehmen. Auch die erste Person verhält sich keineswegs rein eigennützig. Viele bieten von sich aus annähernd die Hälfte an. Ob aus echtem Gerechtigkeitssinn oder aus Furcht vor einer Ablehnung, lässt sich allerdings nicht immer sauber trennen. Aufschlussreich sind auch Vergleiche zwischen Kulturen. Studien in kleinen Gemeinschaften auf verschiedenen Kontinenten deuten darauf hin, dass das, was als faires Angebot gilt, je nach den Normen einer Gemeinschaft erheblich variieren kann. Für die Wirtschaftswissenschaft war das eine wichtige Lektion. Menschen sind keine reinen Nutzenmaximierer, und Modelle, die das übersehen, sagen ihr Verhalten nur unzureichend voraus.";
const vortragSprachwandel =
  "Meine Damen und Herren, die Klage über den Verfall der Sprache ist ungefähr so alt wie die Sprache selbst. Schon in Texten aus vergangenen Jahrhunderten beschweren sich Gelehrte darüber, dass die Jugend nicht mehr richtig spreche, dass fremde Wörter überhandnähmen und dass die Grammatik verwildere. Bemerkenswert ist, dass die Sprache diese angeblichen Katastrophen jedes Mal überstanden hat. Aus Sicht der Sprachwissenschaft ist das wenig überraschend. Sprachen verändern sich ständig, und zwar nicht, weil Sprecher nachlässig wären, sondern weil sich die Bedürfnisse einer Gemeinschaft wandeln. Was die eine Generation als Fehler empfindet, gilt der nächsten oft als völlig normal. Nehmen Sie die Präposition wegen. Viele empfinden »wegen dem Regen« als falsch, doch die Konstruktion mit dem Dativ ist in der gesprochenen Sprache weit verbreitet und keineswegs ein neues Phänomen. Damit will ich nicht sagen, dass alles gleichgültig sei. Wer eine Bewerbung oder eine wissenschaftliche Arbeit schreibt, tut gut daran, sich an die Normen der Standardsprache zu halten. Entscheidend ist aber die Unterscheidung zwischen Situationen. Jugendliche, die in Kurznachrichten untereinander anders schreiben als in der Schule, beweisen damit nicht etwa mangelnde Sprachbeherrschung, sondern im Gegenteil ein feines Gespür dafür, welche Sprache wohin passt. Sorgen sollten wir uns also weniger um den Wandel als vielmehr darum, ob alle Menschen die Chance erhalten, die Standardsprache zu erlernen, wenn sie sie brauchen.";
const radioLicht =
  "Liebe Hörerinnen und Hörer, wann haben Sie zum letzten Mal die Milchstraße gesehen? Wenn Sie in einer Stadt wohnen, lautet die Antwort vermutlich: noch nie oder vor langer Zeit. Schuld daran ist die sogenannte Lichtverschmutzung, also künstliches Licht, das nachts den Himmel aufhellt. Straßenlaternen, beleuchtete Reklametafeln und angestrahlte Gebäude erzeugen über den Städten eine Lichtglocke, die oft noch in vielen Kilometern Entfernung zu sehen ist. Lange galt das vor allem als Ärgernis für Astronomen. Inzwischen weiß man jedoch, dass die Folgen weit darüber hinausgehen. Nachtaktive Insekten etwa werden von Lampen angezogen und umkreisen sie, bis sie erschöpft zugrunde gehen. Zugvögel, die sich an den Sternen orientieren, verlieren die Richtung. Und auch der Mensch bleibt nicht verschont. Helles Licht am Abend hemmt die Bildung des Hormons Melatonin, das für einen gesunden Schlaf wichtig ist. Das Erfreuliche ist, dass sich Lichtverschmutzung vergleichsweise leicht verringern lässt. Anders als bei vielen anderen Umweltproblemen muss man nichts aufwendig beseitigen. Es genügt, Lampen so auszurichten, dass sie nur nach unten strahlen, wärmere Lichtfarben zu verwenden und Beleuchtung abzuschalten, wo sie niemand braucht. Einige Gemeinden haben solche Maßnahmen bereits umgesetzt und dabei nebenbei erhebliche Stromkosten eingespart. Die Sicherheit, so zeigt die Erfahrung, hat darunter nicht gelitten.";

const hoeren2: Question[] = [
  // Dasar
  choose(H2, 1, { audio: radioPareidolie }, "Was versteht man unter Pareidolie?", ["die Neigung, in zufälligen Mustern vertraute Formen zu sehen", "die Angst vor fremden Gesichtern", "die Fähigkeit, sich Gesichter besonders gut zu merken"], "Definisi dalam siaran: „die Neigung, in zufälligen Mustern vertraute Formen zu erkennen“, paling sering wajah."),
  choose(H2, 1, { audio: radioPareidolie }, "Wie wird das Phänomen erklärt?", ["Für unsere Vorfahren war es sicherer, ein Gesicht zu oft als zu selten zu erkennen.", "Es ist eine Folge von Aberglauben.", "Es entsteht, weil Menschen zu viel Zeit vor Bildschirmen verbringen."], "Melihat satu wajah terlalu banyak jauh kurang berbahaya daripada melewatkannya. Hubungan dengan takhayul justru dibantah di akhir."),
  choose(H2, 1, { audio: radioPareidolie }, "Was zeigen Beobachtungen an Säuglingen?", ["Sie reagieren schon früh besonders auf gesichtsähnliche Muster.", "Sie erkennen Gesichter erst nach einigen Monaten.", "Sie sehen in Wolken häufiger Tiere als Erwachsene."], "Bayi memandang pola mirip wajah lebih lama daripada bentuk lain, jadi mekanismenya tampaknya bekerja sangat awal."),
  // Menengah
  choose(H2, 2, { audio: vortragFairness }, "Was würde die klassische ökonomische Theorie erwarten?", ["dass die zweite Person jedes Angebot annimmt", "dass das Geld immer genau zur Hälfte geteilt wird", "dass unfaire Angebote abgelehnt werden"], "Menurut teori klasik, satu euro pun lebih baik daripada tidak ada, jadi semua tawaran mestinya diterima. Penolakan tawaran tidak adil adalah hasil eksperimen, bukan ramalan teori."),
  choose(H2, 2, { audio: vortragFairness }, "Was berichtet der Redner über das Verhalten der ersten Person?", ["Viele bieten freiwillig annähernd die Hälfte an.", "Die meisten bieten nur einen Euro an.", "Sie handelt nachweislich nur aus Gerechtigkeitssinn."], "„Viele bieten von sich aus annähernd die Hälfte an.“ Motifnya (adil atau takut ditolak) justru tidak selalu bisa dipisahkan."),
  choose(H2, 2, { audio: vortragFairness }, "Welche Schlussfolgerung zieht der Redner?", ["Ökonomische Modelle müssen berücksichtigen, dass Menschen nicht nur auf ihren Nutzen achten.", "In allen Kulturen gilt dasselbe Angebot als fair.", "Experimente sind für die Wirtschaftswissenschaft wenig aussagekräftig."], "Manusia bukan semata pemaksimal keuntungan; model yang mengabaikannya meramal perilaku dengan buruk. Ukuran adil berbeda antarbudaya."),
  // Mahir
  choose(H2, 3, { audio: vortragSprachwandel }, "Was sagt der Redner über die Klage über den Sprachverfall?", ["Sie wurde schon in früheren Jahrhunderten geäußert.", "Sie ist eine typische Erscheinung unserer Zeit.", "Sie wird von der Sprachwissenschaft geteilt."], "„ungefähr so alt wie die Sprache selbst“; para cendekiawan berabad-abad lalu sudah mengeluhkannya. Linguistik justru melihat perubahan sebagai hal biasa."),
  choose(H2, 3, { audio: vortragSprachwandel }, "Wozu dient das Beispiel »wegen dem Regen«?", ["Es zeigt, dass eine als falsch empfundene Form verbreitet und keineswegs neu ist.", "Es beweist, dass der Genitiv bald ganz verschwinden wird.", "Es soll einen typischen Fehler von Jugendlichen zeigen."], "Bentuk dengan Dativ dianggap salah oleh banyak orang, tetapi „weit verbreitet und keineswegs ein neues Phänomen“. Ramalan hilangnya Genitiv tidak disebut."),
  choose(H2, 3, { audio: vortragSprachwandel }, "Wie bewertet der Redner die Sprache Jugendlicher in Kurznachrichten?", ["als Zeichen dafür, dass sie ihre Sprache der Situation anpassen können", "als Beleg für mangelnde Sprachbeherrschung", "als ernste Gefahr für die Standardsprache"], "Remaja yang menulis berbeda di pesan singkat dan di sekolah menunjukkan „ein feines Gespür dafür, welche Sprache wohin passt“."),
  // Tambahan: satu siaran, pertanyaan dari Dasar ke Mahir
  choose(H2, 1, { audio: radioLicht }, "Was versteht man unter Lichtverschmutzung?", ["künstliches Licht, das den Nachthimmel aufhellt", "Staub in der Luft, der das Sonnenlicht abschwächt", "den nächtlichen Ausfall der Straßenbeleuchtung"], "Definisinya: „künstliches Licht, das nachts den Himmel aufhellt“, misalnya dari lampu jalan dan papan reklame."),
  choose(H2, 2, { audio: radioLicht }, "Welche Folgen hat künstliches Licht laut Beitrag für Tiere?", ["Insekten verenden an Lampen, und Zugvögel verlieren die Orientierung.", "Vögel brüten in beleuchteten Städten häufiger.", "Insekten meiden beleuchtete Gebiete vollständig."], "Serangga malam tertarik ke lampu dan mengitarinya sampai mati kelelahan; burung migran yang berpatokan pada bintang kehilangan arah."),
  choose(H2, 2, { audio: radioLicht }, "Wie wirkt sich helles Licht am Abend auf den Menschen aus?", ["Es hemmt die Bildung eines Hormons, das für den Schlaf wichtig ist.", "Es verbessert die Konzentration bei der Arbeit.", "Es schadet vor allem den Augen von Astronomen."], "Cahaya terang di malam hari „hemmt die Bildung des Hormons Melatonin“, hormon yang penting untuk tidur sehat. Astronom hanya disebut karena terganggu pengamatannya."),
  choose(H2, 3, { audio: radioLicht }, "Was unterscheidet Lichtverschmutzung laut Beitrag von vielen anderen Umweltproblemen?", ["Sie lässt sich mit einfachen Mitteln verringern, ohne dass etwas aufwendig beseitigt werden muss.", "Sie betrifft ausschließlich Menschen in Großstädten.", "Ihre Folgen sind bisher völlig unerforscht."], "„Anders als bei vielen anderen Umweltproblemen muss man nichts aufwendig beseitigen“: cukup mengarahkan lampu ke bawah, memakai warna cahaya hangat, dan mematikan lampu yang tidak perlu."),
].map((q) => ({ ...q, prompt: `Hören Sie den Beitrag. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ================= SCHREIBEN =================

// ----- Teil 1: tulisan argumentatif di forum, sekitar 230 kata -----

const schreiben1: Question[] = [
  // Dasar
  forum(
    1,
    "Sollten Supermärkte verpflichtet werden, unverkaufte Lebensmittel zu spenden?",
    "In einigen Ländern müssen große Supermärkte noch genießbare Lebensmittel, die sie nicht verkaufen können, an gemeinnützige Organisationen abgeben.",
    [
      "Gründe, warum so viele Lebensmittel weggeworfen werden",
      "Vor- und Nachteile einer gesetzlichen Spendenpflicht",
      "andere Möglichkeiten, Lebensmittelverschwendung zu verringern",
      "Bedeutung des Themas in Ihrem Heimatland",
    ],
    ["Isi pro dan kontra seimbang, lalu syarat yang jelas (… sofern …)."],
    "In vielen Geschäften und Haushalten landen Lebensmittel im Müll, die eigentlich noch genießbar wären. In diesem Forum wird deshalb gefragt, ob Supermärkte gesetzlich verpflichtet werden sollten, solche Waren zu spenden. Dazu möchte ich Stellung nehmen.\nZunächst stellt sich die Frage, warum überhaupt so viel weggeworfen wird. Ein wesentlicher Grund liegt darin, dass Kundinnen und Kunden volle Regale und makelloses Obst erwarten. Hinzu kommt, dass viele das Mindesthaltbarkeitsdatum mit einem Verfallsdatum verwechseln und Produkte entsorgen, obwohl diese noch einwandfrei sind. Nicht zuletzt kalkulieren Supermärkte bewusst mit Überschüssen, weil leere Regale am Abend als Umsatzverlust gelten.\nEine gesetzliche Spendenpflicht hätte zweifellos Vorteile. Bedürftige Menschen erhielten Zugang zu hochwertigen Lebensmitteln, und zugleich würden Ressourcen geschont. Allerdings darf man die Nachteile nicht übersehen. Viele Tafeln arbeiten ausschließlich mit Ehrenamtlichen und verfügen weder über genügend Kühlräume noch über Fahrzeuge, um zusätzliche Mengen abzuholen. Eine solche Pflicht müsste daher mit einer besseren Unterstützung dieser Organisationen einhergehen. Denkbar wäre etwa, dass der Staat Fahrzeuge und Kühltechnik bezuschusst.\nDarüber hinaus gibt es weitere Möglichkeiten, die Verschwendung zu verringern. Supermärkte könnten Produkte kurz vor Ablauf des Mindesthaltbarkeitsdatums deutlich günstiger anbieten, und in Schulen sollte vermittelt werden, wie man Lebensmittel richtig lagert und Reste sinnvoll verwertet.\nAlles in allem halte ich eine Spendenpflicht für sinnvoll, sofern zugleich die Strukturen für die Verteilung geschaffen werden. Entscheidend ist aber, dass wir alle – Handel wie Verbraucher – unseren Umgang mit Lebensmitteln grundlegend überdenken.",
  ),
  forum(
    1,
    "Bezahlen ohne Bargeld – ein Fortschritt?",
    "Viele Menschen bezahlen lieber mit Karte oder Smartphone. Einige fordern sogar, das Bargeld ganz abzuschaffen.",
    [
      "Ihre Erfahrungen mit verschiedenen Zahlungsarten",
      "Vorteile des bargeldlosen Bezahlens",
      "Risiken einer Gesellschaft ohne Bargeld",
      "Personengruppen, die von einer Abschaffung besonders betroffen wären",
    ],
    ["Menyebut kelompok yang terdampak dengan contoh konkret (ältere Menschen, Kinder, Menschen ohne Konto)."],
    "Ob an der Supermarktkasse oder im Café: Immer öfter wird mit Karte oder Smartphone bezahlt. Manche halten Bargeld daher für ein Auslaufmodell und fordern seine Abschaffung. Ich sehe diese Entwicklung mit gemischten Gefühlen.\nUnbestreitbar bietet das bargeldlose Bezahlen viele Vorteile. Es geht schnell, man muss kein Kleingeld suchen, und die eigenen Ausgaben lassen sich in der Banking-App jederzeit nachvollziehen. Auch für Händler ist es bequemer, da sie keine großen Geldbeträge zählen und zur Bank bringen müssen. Gerade auf Reisen schätze ich es außerdem, kein Wechselgeld in fremder Währung bei mir tragen zu müssen.\nDennoch birgt eine Gesellschaft ohne Bargeld erhebliche Risiken. Fällt das Netz oder das Zahlungssystem aus, kann man im schlimmsten Fall nicht einmal ein Brot kaufen. Hinzu kommt der Datenschutz: Jede Kartenzahlung hinterlässt Spuren, aus denen sich ablesen lässt, wo man sich aufhält und wofür man sein Geld ausgibt. Zudem sind digitale Zahlungen anfällig für Betrug und Hackerangriffe. Bargeld ist in dieser Hinsicht die einzige Zahlungsart, die wirklich anonym bleibt.\nBesonders betroffen von einer Abschaffung wären außerdem Menschen, die mit digitaler Technik wenig vertraut sind, etwa viele Ältere. Auch Kinder, die ihr Taschengeld bekommen, lernen mit Münzen und Scheinen deutlich anschaulicher, sparsam mit Geld umzugehen. Und wer kein eigenes Bankkonto besitzt, wäre vom Alltag praktisch ausgeschlossen.\nAus diesen Gründen plädiere ich dafür, beide Zahlungsarten nebeneinander bestehen zu lassen. Jeder sollte selbst entscheiden können, wie er bezahlt, ohne dass ihm daraus Nachteile entstehen.",
  ),
  // Menengah
  forum(
    2,
    "Anwesenheitspflicht an Hochschulen – sinnvoll oder überholt?",
    "An manchen Hochschulen müssen Studierende in Seminaren regelmäßig anwesend sein, an anderen entscheiden sie selbst, ob sie kommen.",
    [
      "Gründe für eine Anwesenheitspflicht",
      "Gründe, die gegen eine solche Pflicht sprechen",
      "die Situation von Studierenden, die arbeiten oder Kinder betreuen",
      "Regelungen in Ihrem Heimatland",
    ],
    ["Usul jalan tengah yang konkret (Denkbar wäre etwa …)."],
    "Die Frage, ob Studierende zur Teilnahme an Lehrveranstaltungen verpflichtet werden sollten, wird an vielen Hochschulen kontrovers diskutiert. Ich möchte im Folgenden beide Seiten beleuchten.\nFür eine Anwesenheitspflicht spricht zunächst, dass Seminare vom Austausch leben. Wenn regelmäßig nur die Hälfte der Gruppe erscheint, kommen Diskussionen kaum zustande, und Referate finden vor leeren Stühlen statt. Zudem fällt es manchen Studierenden leichter, kontinuierlich zu lernen, wenn sie einen festen Rahmen haben, statt alles kurz vor der Prüfung nachzuholen. In meinem eigenen Studium habe ich erlebt, wie lebendig ein Seminar sein kann, wenn alle vorbereitet erscheinen.\nAndererseits handelt es sich bei Studierenden um Erwachsene, denen man zutrauen sollte, ihr Lernen selbst zu organisieren. Eine Pflicht führt außerdem häufig dazu, dass Anwesende zwar körperlich da sind, gedanklich aber am Laptop mit anderen Dingen beschäftigt. Qualität lässt sich eben nicht durch Kontrolle erzwingen.\nBesonders problematisch ist eine strikte Regelung für Studierende, die ihren Lebensunterhalt selbst verdienen oder Kinder betreuen. Für sie kann eine einzige verpflichtende Sitzung am Vormittag bedeuten, eine Schicht absagen oder eine Betreuung organisieren zu müssen. Wer aus solchen Gründen fehlt, darf meiner Ansicht nach nicht benachteiligt werden.\nDenkbar wäre ein Kompromiss: Anwesenheit könnte in kleinen Seminaren erwartet werden, wohingegen große Vorlesungen aufgezeichnet und online zur Verfügung gestellt werden. Ausnahmen für Erwerbstätige und Eltern sollten unbürokratisch möglich sein; eine Bescheinigung des Arbeitgebers oder der Kita sollte genügen. So ließen sich die Vorteile beider Modelle miteinander verbinden.",
  ),
  forum(
    2,
    "Ein Recht auf Nichterreichbarkeit nach Feierabend?",
    "Diensthandy und E-Mail machen es möglich, Beschäftigte auch abends und am Wochenende zu erreichen. Einige Unternehmen haben deshalb Regeln eingeführt, nach denen nach Feierabend keine dienstlichen Nachrichten mehr verschickt werden.",
    [
      "Gründe für die ständige Erreichbarkeit",
      "Folgen für Gesundheit und Privatleben",
      "Sinn und Grenzen gesetzlicher Regelungen",
      "eigene Erfahrungen oder Beobachtungen",
    ],
    ["Membedakan jenis pekerjaan (Bereitschaftsdienst vs. kantor biasa) agar argumennya bernuansa."],
    "Kaum jemand würde bestreiten, dass Smartphones unser Berufsleben grundlegend verändert haben. Die Grenze zwischen Arbeit und Freizeit verschwimmt zusehends, weshalb in diesem Forum über ein Recht auf Nichterreichbarkeit diskutiert wird.\nDass viele Beschäftigte auch abends ihre E-Mails lesen, hat verschiedene Gründe. Manche Vorgesetzte erwarten schnelle Antworten, ohne dies ausdrücklich zu sagen. Andere Beschäftigte fürchten, als wenig engagiert zu gelten, wenn sie nicht sofort reagieren. Viele greifen sogar aus reiner Gewohnheit zum Diensthandy, obwohl niemand eine Antwort erwartet. Und nicht zuletzt arbeiten Teams häufig über Zeitzonen hinweg, sodass der Feierabend der einen der Arbeitsbeginn der anderen ist.\nDie Folgen sind nicht zu unterschätzen. Wer nie richtig abschaltet, kann sich kaum erholen, schläft schlechter und ist auf Dauer anfälliger für Erschöpfung. Auch das Privatleben leidet, wenn beim Abendessen das Handy auf dem Tisch liegt und jede Nachricht die Aufmerksamkeit von der Familie abzieht. Kinder bemerken sehr genau, wenn Eltern gedanklich abwesend sind.\nEine gesetzliche Regelung könnte hier einen verlässlichen Rahmen schaffen und vor allem jene schützen, die sich allein nicht trauen, Grenzen zu ziehen. Allerdings stößt ein starres Verbot an Grenzen: In Krankenhäusern, bei der Feuerwehr oder in der IT-Notfallbetreuung muss man auch nachts erreichbar sein. Diese Bereitschaft sollte dann jedoch klar geregelt und angemessen vergütet werden.\nUnterm Strich befürworte ich ein solches Recht, sofern es genügend Spielraum für begründete Ausnahmen lässt. Entscheidend ist, dass Erreichbarkeit zur bewussten Vereinbarung wird und nicht zur stillschweigenden Erwartung.",
  ),
  // Mahir
  forum(
    3,
    "Sollen Museen und Sender Werke umstrittener Künstler weiterhin zeigen?",
    "Immer wieder wird darüber gestritten, ob Werke von Künstlerinnen und Künstlern gezeigt werden sollen, deren Verhalten oder Ansichten als moralisch verwerflich gelten.",
    [
      "die Frage, ob man Werk und Person trennen kann",
      "mögliche Folgen eines Boykotts",
      "Alternativen zum vollständigen Verzicht",
      "ein Beispiel aus Ihrem Heimatland oder Ihrer Erfahrung",
    ],
    ["Argumentasi bernuansa yang mengakui kerumitan, bukan jawaban hitam-putih.", "Struktur C1 yang bervariasi: Partizipialattribut, Konjunktiv II, Passiv mit Modalverb (… sollte eingeordnet werden)."],
    "Darf man ein Gemälde bewundern oder ein Lied im Radio spielen, wenn sein Urheber sich nachweislich schwerer Verfehlungen schuldig gemacht hat? Diese Frage lässt sich, wie ich meine, nicht pauschal beantworten, so verlockend eine einfache Regel auch wäre.\nOft wird gefordert, Werk und Person strikt zu trennen. Dahinter steht die berechtigte Überzeugung, dass ein Kunstwerk eine eigene Bedeutung entfalten kann, die über die Absichten seines Schöpfers hinausgeht. Ganz so einfach ist es jedoch nicht. Wenn ein Werk die Haltungen seines Urhebers unmittelbar transportiert, etwa durch abwertende Darstellungen bestimmter Gruppen, wäre eine solche Trennung geradezu naiv.\nEin vollständiger Boykott hätte wiederum problematische Folgen. Zum einen träfe er häufig auch Beteiligte, die selbst nichts falsch gemacht haben, etwa Musikerinnen, Übersetzer oder Schauspielerinnen. Zum anderen bestünde die Gefahr, dass sich die Kultur stillschweigend von unbequemen Teilen ihrer eigenen Geschichte befreit, anstatt sich mit ihnen auseinanderzusetzen. Wer entscheidet zudem, ab welchem Grad an Fehlverhalten ein Werk aus dem Programm genommen wird?\nSinnvoller erscheint mir daher ein Mittelweg. Museen könnten umstrittene Werke weiterhin ausstellen, sie jedoch durch erläuternde Texte, Begleitveranstaltungen oder Gegenpositionen in einen Kontext stellen. Bei Lebenden ist zudem zu bedenken, ob sie durch Aufführungen und Verkäufe weiterhin finanziell profitieren; in solchen Fällen halte ich Zurückhaltung durchaus für angebracht.\nAbschließend lässt sich festhalten, dass weder blinde Verehrung noch vollständiges Verschweigen überzeugt. Gefragt ist vielmehr ein kritisches Publikum, dem man zutraut, sich ein eigenes Urteil zu bilden.",
  ),
  forum(
    3,
    "Wählen ab 16 – ein Gewinn für die Demokratie?",
    "In einigen Ländern und Regionen dürfen Jugendliche bereits ab 16 Jahren an bestimmten Wahlen teilnehmen. Befürworter sehen darin einen Gewinn für die Demokratie, Gegner bezweifeln die Reife der Jugendlichen.",
    [
      "Argumente für ein niedrigeres Wahlalter",
      "Argumente dagegen",
      "die Rolle der Schule bei der politischen Bildung",
      "andere Formen politischer Beteiligung junger Menschen",
    ],
    ["Membantah argumen lawan dengan argumen tandingan yang logis (Dem lässt sich entgegenhalten, dass …).", "Nominalstil yang wajar (die Absenkung des Wahlalters, die Teilnahme an …)."],
    "Ob Jugendliche schon mit 16 Jahren wählen dürfen sollten, ist eine Frage, an der sich die Geister scheiden. Ich möchte im Folgenden die wichtigsten Argumente abwägen und dabei auch auf die Rolle der Schule eingehen.\nFür eine Absenkung des Wahlalters spricht vor allem, dass politische Entscheidungen Jugendliche oft besonders lange betreffen, etwa in der Klima- oder Rentenpolitik. Es erscheint wenig gerecht, ausgerechnet ihnen ein Mitspracherecht zu verwehren. Zudem deuten Erfahrungen darauf hin, dass Menschen, die früh zum ersten Mal wählen, eher zu regelmäßigen Wählern werden.\nKritiker wenden ein, vielen Sechzehnjährigen fehle die nötige Reife, und sie ließen sich leichter von einfachen Parolen in sozialen Medien beeinflussen. Zudem sei fraglich, ob Jugendliche die Tragweite komplexer Entscheidungen bereits überblicken könnten. Dem lässt sich jedoch entgegenhalten, dass auch Erwachsene keineswegs immun gegen Populismus sind. Eine Altersgrenze, die nur bei Jüngeren nach der Urteilsfähigkeit fragt, misst letztlich mit zweierlei Maß.\nEntscheidend für das Gelingen wäre allerdings eine Stärkung der politischen Bildung. Schulen müssten nicht nur Institutionen erklären, sondern auch vermitteln, wie man Informationen prüft, Quellen vergleicht und kontroverse Positionen sachlich diskutiert. Planspiele, Debatten oder Besuche im Parlament könnten Politik dabei greifbar machen. Gerade weil Sechzehnjährige noch zur Schule gehen, ließe sich die erste Wahl dort hervorragend vorbereiten.\nAlles in allem befürworte ich ein Wahlrecht ab 16, sofern es mit einer ernsthaften Investition in politische Bildung einhergeht. Andernfalls bliebe die Reform ein bloßes Symbol.",
  ),
  // Tambahan
  forum(
    1,
    "Schuluniformen – sinnvoll oder überflüssig?",
    "An vielen Schulen weltweit tragen Schülerinnen und Schüler einheitliche Kleidung. In Deutschland ist das bisher selten, doch einige Schulen denken über eine Einführung nach.",
    [
      "Ihre eigenen Erfahrungen mit Kleidung in der Schule",
      "Vorteile einheitlicher Schulkleidung",
      "Nachteile und mögliche Kritik",
      "Situation in Ihrem Heimatland",
    ],
    ["Pengalaman pribadi atau dari negara asal dipakai sebagai contoh, bukan hanya pendapat umum."],
    "Ob Schülerinnen und Schüler eine einheitliche Kleidung tragen sollten, wird in diesem Forum lebhaft diskutiert. Da ich selbst zwölf Jahre lang eine Schuluniform getragen habe, möchte ich meine Sicht dazu schildern.\nIn meinem Heimatland Indonesien ist die Schuluniform an fast allen Schulen Pflicht. Montags trägt man zum Beispiel Weiß und Rot, an anderen Tagen eine Uniform aus Batikstoff. Als Kind fand ich das manchmal langweilig, heute sehe ich darin vor allem Vorteile.\nDer wichtigste Vorteil liegt darin, dass Unterschiede zwischen armen und reichen Familien weniger sichtbar sind. Niemand wird ausgelacht, weil er keine Markenkleidung besitzt, und der Druck, ständig mit der Mode mitzuhalten, entfällt. Hinzu kommt, dass eine Uniform das Gemeinschaftsgefühl stärkt, besonders bei Ausflügen oder Sportfesten, wenn man sofort erkennt, wer zur eigenen Schule gehört. Nicht zuletzt sparen viele Familien morgens Zeit, weil die Frage, was man anziehen soll, gar nicht erst aufkommt.\nAllerdings gibt es auch berechtigte Kritik. Jugendliche möchten ihre Persönlichkeit ausdrücken, und Kleidung ist dafür ein wichtiges Mittel. Zudem kann eine Uniform teuer sein, wenn sie nur in einem bestimmten Geschäft erhältlich ist. Für Familien mit mehreren Kindern wäre das eine zusätzliche Belastung.\nAlles in allem befürworte ich Schuluniformen, sofern sie bezahlbar sind und die Schülerinnen und Schüler bei der Gestaltung mitreden dürfen. So ließe sich der Wunsch nach Individualität mit dem Ziel der Gleichheit verbinden.",
  ),
  forum(
    3,
    "Organspende: Sollte jeder Spender sein, der nicht widerspricht?",
    "In manchen Ländern gilt jeder Mensch nach seinem Tod als Organspender, sofern er zu Lebzeiten nicht ausdrücklich widersprochen hat (Widerspruchslösung). In anderen Ländern ist eine ausdrückliche Zustimmung nötig.",
    [
      "Gründe für den Mangel an Spenderorganen",
      "Argumente für die Widerspruchslösung",
      "ethische Bedenken und Selbstbestimmung",
      "andere Wege, die Spendenbereitschaft zu erhöhen",
    ],
    ["Argumen etis ditimbang dengan serius dan bernuansa, bukan sekadar pro atau kontra.", "Struktur C1 yang bervariasi: Konjunktiv II, Passiv mit Modalverb, Partizipialattribut (die zu Lebzeiten getroffene Entscheidung)."],
    "Tausende Menschen warten auf ein Spenderorgan, und nicht wenige von ihnen sterben, bevor ein passendes gefunden wird. Vor diesem Hintergrund wird darüber gestritten, ob künftig jeder als Spender gelten sollte, der nicht ausdrücklich widerspricht. Ich möchte dazu Stellung nehmen.\nAuffällig ist zunächst, dass in Umfragen eine große Mehrheit der Organspende positiv gegenübersteht, aber nur ein Bruchteil tatsächlich einen Ausweis besitzt. Der Mangel beruht also weniger auf Ablehnung als auf Bequemlichkeit oder der Scheu, sich mit dem eigenen Tod zu beschäftigen.\nGenau hier setzt die Widerspruchslösung an. Sie würde niemanden zwingen, sondern lediglich die Voreinstellung ändern: Wer nicht spenden möchte, kann dies jederzeit festhalten lassen. Zudem würden Angehörige entlastet, die bislang in einer ohnehin schmerzhaften Situation entscheiden müssen, ohne den Willen des Verstorbenen zu kennen.\nDennoch sind die ethischen Bedenken nicht von der Hand zu weisen. Schweigen ist keine Zustimmung, und gerade Menschen, die schlecht informiert sind oder die Landessprache kaum beherrschen, könnten zu Spendern werden, ohne dies je bewusst entschieden zu haben. Eine solche Regelung dürfte daher nur eingeführt werden, wenn alle Bürgerinnen und Bürger umfassend und wiederholt aufgeklärt würden.\nAlternativ ließe sich die Bereitschaft auch dadurch erhöhen, dass etwa Hausärzte oder Bürgerämter regelmäßig nach der Entscheidung fragen.\nAbschließend lässt sich festhalten, dass ich die Widerspruchslösung für vertretbar halte, allerdings nur in Verbindung mit einer gründlichen Aufklärung, die die zu Lebzeiten getroffene Entscheidung wirklich zu einer bewussten macht.",
  ),
];

// ----- Teil 2: pesan formal, sekitar 120 kata -----

const schreiben2: Question[] = [
  // Dasar
  mitteilung(
    1,
    "Sie haben sich bei der Volkshochschule für den Abendkurs »Kreatives Schreiben« angemeldet und die Gebühr bereits bezahlt. Kurz vor Kursbeginn erfahren Sie, dass der Kurs auf einen anderen Wochentag verlegt wurde, an dem Sie arbeiten müssen. Schreiben Sie an die Kursverwaltung.",
    ["Bezug auf Ihre Anmeldung nehmen", "das Problem durch die Verlegung schildern", "um Erstattung der Gebühr oder einen Ersatzkurs bitten", "um eine zeitnahe Rückmeldung bitten"],
    ["Data konkret (nomor kursus, tanggal pendaftaran, jumlah biaya)."],
    "Sehr geehrte Damen und Herren,\nam 3. September habe ich mich für den Abendkurs »Kreatives Schreiben« (Kursnummer K-214) angemeldet und die Kursgebühr von 85 Euro umgehend überwiesen. Gestern wurde ich per E-Mail darüber in Kenntnis gesetzt, dass der Kurs nicht wie angekündigt dienstags, sondern donnerstags stattfinden soll. Da ich donnerstags bis 21 Uhr arbeite, ist mir eine Teilnahme leider nicht möglich, was ich sehr bedauere, da ich mich auf den Kurs gefreut hatte. Den Zahlungsbeleg füge ich dieser E-Mail bei. Ich bitte Sie daher, mir die bereits bezahlte Gebühr zu erstatten. Alternativ wäre ich auch an einem vergleichbaren Kurs an einem anderen Wochentag interessiert, sofern ein solcher angeboten wird. Für eine Rückmeldung bis Ende dieser Woche wäre ich Ihnen sehr dankbar.\nMit freundlichen Grüßen\nIntan Permata",
  ),
  mitteilung(
    1,
    "Sie leiten einen Lesekreis mit zwölf Mitgliedern, der einen Raum für monatliche Treffen sucht. Schreiben Sie an die Stadtbibliothek.",
    ["die Gruppe und Ihr Anliegen vorstellen", "Häufigkeit, Uhrzeit und Raumbedarf nennen", "nach Kosten und Bedingungen fragen", "eine Gegenleistung anbieten"],
    ["Tawaran timbal balik yang menarik bagi perpustakaan (öffentliche Lesung, Buchempfehlungen)."],
    "Sehr geehrte Damen und Herren,\nich leite einen privaten Lesekreis, in dem sich zwölf Literaturbegeisterte einmal im Monat treffen, um aktuelle Romane zu besprechen. Da unsere bisherige Räumlichkeit nicht mehr zur Verfügung steht, möchte ich anfragen, ob wir einen Gruppenraum Ihrer Bibliothek nutzen könnten. Wir würden uns jeweils am ersten Mittwoch des Monats von 19 bis 21 Uhr treffen und benötigen lediglich Tische und Stühle für etwa zwölf Personen. Könnten Sie mir mitteilen, ob für die Nutzung Gebühren anfallen und welche Bedingungen gelten? Gern würden wir uns im Gegenzug engagieren, etwa durch eine öffentliche Lesung oder durch Buchempfehlungen für Ihre Website. Über eine positive Antwort würde ich mich sehr freuen.\nMit freundlichen Grüßen\nDimas Saputra",
  ),
  // Menengah
  mitteilung(
    2,
    "Sie arbeiten im Kundenservice eines Möbelherstellers. Wegen eines Lieferengpasses bei einem Zulieferer kann eine bestellte Einbauküche erst vier Wochen später als vereinbart geliefert werden. Schreiben Sie an die Kundin, Frau Gerlach.",
    ["die Verzögerung mitteilen und sich entschuldigen", "die Ursache erklären", "eine Entschädigung anbieten", "Alternativen nennen"],
    ["Sudut pandang perusahaan: nada menyesal tetapi profesional, tanpa menyalahkan pihak lain secara berlebihan."],
    "Sehr geehrte Frau Gerlach,\nleider müssen wir Ihnen mitteilen, dass sich die Lieferung Ihrer Einbauküche (Auftragsnummer 58312) um etwa vier Wochen verzögern wird. Für die dadurch entstehenden Unannehmlichkeiten möchten wir uns aufrichtig entschuldigen. Ursache ist ein Engpass bei unserem Zulieferer für Arbeitsplatten, der die benötigten Teile nicht rechtzeitig bereitstellen kann. Einen verbindlichen neuen Liefertermin teilen wir Ihnen spätestens in zwei Wochen mit. Als Ausgleich bieten wir Ihnen einen Preisnachlass von zehn Prozent auf den Gesamtbetrag an. Sollten Sie die Küche dringender benötigen, könnten wir die bereits vorrätigen Schränke vorab liefern und montieren; die Arbeitsplatten würden dann nachgereicht. Selbstverständlich steht es Ihnen auch frei, vom Auftrag kostenfrei zurückzutreten. Bitte teilen Sie uns mit, welche Lösung Ihnen am meisten zusagt.\nMit freundlichen Grüßen\nAnisa Rahmawati\nKundenservice",
  ),
  mitteilung(
    2,
    "Sie sind Vorsitzende/Vorsitzender eines Sportvereins. Der Mitgliedsbeitrag muss im kommenden Jahr erhöht werden. Schreiben Sie an alle Mitglieder.",
    ["die Erhöhung ankündigen (Höhe und Zeitpunkt)", "die Gründe darlegen", "auf Ermäßigungen für bestimmte Gruppen hinweisen", "zur Mitgliederversammlung einladen"],
    ["Alasan yang dapat dipahami dan nada yang menjaga kepercayaan anggota."],
    "Sehr geehrte Vereinsmitglieder,\nnach reiflicher Überlegung hat der Vorstand beschlossen, der Mitgliederversammlung eine Erhöhung des Jahresbeitrags von 120 auf 144 Euro ab dem 1. Januar vorzuschlagen. Dieser Schritt ist uns nicht leichtgefallen. Allerdings sind die Kosten für Energie und die Hallenmiete deutlich gestiegen, und zudem muss die Flutlichtanlage unseres Sportplatzes dringend erneuert werden. Ohne zusätzliche Einnahmen könnten wir das bisherige Trainingsangebot nicht aufrechterhalten. Für Schülerinnen, Schüler, Studierende und Familien mit mehreren Mitgliedern bleiben die bisherigen Ermäßigungen selbstverständlich bestehen. Über den Vorschlag wird auf der Mitgliederversammlung am 14. November um 19 Uhr im Vereinsheim abgestimmt. Wir würden uns freuen, wenn möglichst viele von Ihnen teilnehmen und ihre Fragen einbringen.\nMit freundlichen Grüßen\nRizky Hidayat\n1. Vorsitzender",
  ),
  // Mahir
  mitteilung(
    3,
    "Eine Lokalzeitung hat über das von Ihnen geleitete Nachbarschaftsprojekt »Gemeinsam statt einsam« berichtet. Der Artikel enthält mehrere falsche Angaben. Schreiben Sie an die Redaktion.",
    ["Bezug auf den Artikel nehmen (Datum, Überschrift)", "die falschen Angaben richtigstellen", "die Folgen der falschen Darstellung schildern", "um eine Korrektur bitten"],
    ["Nada tegas tetapi tidak menuduh; berterima kasih atas liputan sebelum mengoreksi.", "Konjunktiv I untuk mengutip isi artikel (Im Artikel heißt es, das Projekt werde …)."],
    "Sehr geehrte Damen und Herren,\nzunächst möchte ich mich für Ihren Bericht »Wenn Nachbarn zu Freunden werden« vom 12. März bedanken, in dem Sie unser Projekt »Gemeinsam statt einsam« vorgestellt haben. Leider enthält der Artikel einige Angaben, die nicht zutreffen. So heißt es dort, das Projekt werde von der Stadt finanziert. Tatsächlich tragen wir uns ausschließlich durch Spenden und ehrenamtliches Engagement. Zudem finden unsere Treffen nicht täglich, sondern zweimal pro Woche statt. Infolge dieser Darstellung haben sich mehrere Spender zurückgezogen, und einige Interessierte standen vergeblich vor verschlossener Tür. Ich möchte Sie daher bitten, in einer der nächsten Ausgaben eine Richtigstellung zu veröffentlichen. Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.\nMit freundlichen Grüßen\nSri Wahyuni",
  ),
  mitteilung(
    3,
    "Sie haben ein Semester an einer ausländischen Universität studiert. Das Prüfungsamt Ihrer Hochschule hat die Anerkennung von zwei dort belegten Modulen abgelehnt. Schreiben Sie an das Prüfungsamt.",
    ["Bezug auf den Bescheid nehmen", "Ihren Widerspruch inhaltlich begründen", "zusätzliche Unterlagen anbieten", "um eine erneute Prüfung oder ein Gespräch bitten"],
    ["Argumen berbasis fakta (isi modul, SKS/ECTS, ujian) dan bahasa administratif (Widerspruch einlegen, Bescheid, Modulbeschreibung).", "Penghubung C1 untuk argumen (zumal, insofern, wohingegen)."],
    "Sehr geehrte Damen und Herren,\nmit Bescheid vom 2. Mai haben Sie die Anerkennung der Module »Empirische Sozialforschung« und »Statistik II«, die ich an der Universität Leiden belegt habe, abgelehnt. Gegen diese Entscheidung möchte ich hiermit Widerspruch einlegen. Als Begründung wird angeführt, die Inhalte entsprächen nicht unseren Modulen. Ein Vergleich der Modulbeschreibungen zeigt jedoch, dass die behandelten Themen weitgehend übereinstimmen, zumal beide Kurse mit einer schriftlichen Prüfung abgeschlossen wurden und denselben Umfang von sechs ECTS-Punkten haben. Eine Gegenüberstellung der Inhalte habe ich dieser Mitteilung beigefügt. Gern reiche ich die ausführlichen Kursunterlagen sowie meine Prüfungsleistungen nach. Ich bitte Sie daher, meinen Antrag erneut zu prüfen, und wäre Ihnen für die Möglichkeit eines persönlichen Gesprächs dankbar.\nMit freundlichen Grüßen\nFajar Nugroho",
  ),
  // Tambahan
  mitteilung(
    1,
    "In Ihrer Mietwohnung funktioniert die Heizung seit einer Woche nicht mehr. Sie haben den Hausmeister bereits zweimal informiert, aber nichts ist passiert. Schreiben Sie an die Hausverwaltung.",
    ["das Problem und seine Dauer beschreiben", "auf Ihre bisherigen Bemühungen hinweisen", "die Folgen für Sie schildern", "eine Frist für die Reparatur setzen"],
    ["Tenggat yang jelas dengan nada tegas tetapi sopan (Ich bitte Sie daher dringend, … bis spätestens …)."],
    "Sehr geehrte Damen und Herren,\nich wohne seit drei Jahren im zweiten Obergeschoss der Gartenstraße 14 und möchte Sie auf einen dringenden Mangel hinweisen. Seit dem 6. November funktioniert die Heizung in meiner Wohnung nicht mehr; sämtliche Heizkörper bleiben kalt. Ich habe den Hausmeister bereits am 7. und am 10. November darüber in Kenntnis gesetzt, eine Reparatur ist jedoch bis heute nicht erfolgt. Bei Außentemperaturen um den Gefrierpunkt sinkt die Raumtemperatur inzwischen unter 15 Grad, sodass ich im Homeoffice nur mit Mantel arbeiten kann. Ich bitte Sie daher dringend, die Heizung bis spätestens Freitag, den 17. November, instand setzen zu lassen. Sollte dies nicht möglich sein, behalte ich mir vor, die Miete für den betreffenden Zeitraum angemessen zu mindern.\nMit freundlichen Grüßen\nAyu Lestari",
  ),
  mitteilung(
    3,
    "Sie arbeiten in der Kundenbetreuung eines Anbieters von Online-Sprachkursen. Durch einen technischen Fehler wurde ein Newsletter so verschickt, dass die E-Mail-Adressen aller Empfänger für alle sichtbar waren. Schreiben Sie im Namen des Unternehmens an die betroffenen Kundinnen und Kunden.",
    ["den Vorfall sachlich darstellen", "sich entschuldigen", "über die ergriffenen Maßnahmen informieren", "eine Möglichkeit für Rückfragen nennen"],
    ["Kesalahan diakui dengan jelas, tanpa meremehkan dan tanpa istilah teknis berlebihan.", "Funktionsverbgefüge yang tepat untuk pemberitahuan resmi (Maßnahmen ergreifen, in Kenntnis setzen, zur Verfügung stehen)."],
    "Sehr geehrte Kundinnen und Kunden,\nam 4. März wurde unser Newsletter aufgrund eines technischen Fehlers so versandt, dass die E-Mail-Adressen sämtlicher Empfängerinnen und Empfänger für alle sichtbar waren. Weitere Daten, etwa Namen oder Zahlungsinformationen, waren nicht betroffen. Für diesen Vorfall möchten wir uns in aller Form entschuldigen; uns ist bewusst, dass Sie uns Ihre Daten im Vertrauen auf einen sorgfältigen Umgang überlassen haben. Unmittelbar nach Bekanntwerden des Fehlers haben wir die zuständige Datenschutzbehörde in Kenntnis gesetzt und unser Versandsystem so umgestellt, dass Adressen künftig nicht mehr eingesehen werden können. Zudem wird jeder Versand vorab von einer zweiten Person geprüft. Für Rückfragen steht Ihnen unser Datenschutzbeauftragter, Herr Wibowo, über das Kontaktformular in Ihrem Kundenkonto zur Verfügung.\nMit freundlichen Grüßen\nNadia Kusuma\nKundenbetreuung",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: presentasi sekitar 3–4 menit -----

const sprechen1: Question[] = [
  // Dasar
  vortrag(
    1,
    "Lebenslanges Lernen – Pflicht oder Chance?",
    ["Veränderungen in der Arbeitswelt", "Weiterbildung neben dem Beruf", "Kosten und Zeit", "Lernen im Alter", "Angebote in Ihrem Heimatland"],
    ["Contoh dari pengalaman sendiri atau keluarga (Meine Mutter hat mit fünfzig …)."],
    "Ich möchte heute über das Thema »Lebenslanges Lernen« sprechen. Zuerst erkläre ich, warum dieses Thema so wichtig geworden ist, dann spreche ich über Vor- und Nachteile, und zum Schluss sage ich Ihnen meine Meinung.\nFrüher hat man einen Beruf gelernt und ihn oft bis zur Rente ausgeübt. Heute verändern sich viele Berufe sehr schnell, vor allem durch die Digitalisierung. Wer nicht weiterlernt, hat es auf dem Arbeitsmarkt schwerer.\nEin großer Vorteil des lebenslangen Lernens ist, dass man flexibel bleibt und neue Chancen bekommt. Meine Mutter zum Beispiel hat mit fünfzig Jahren einen Computerkurs gemacht und konnte danach in einem Büro arbeiten. Außerdem hält Lernen geistig fit, und das ist gerade im Alter wichtig.\nEs gibt aber auch Nachteile. Weiterbildung kostet oft viel Geld und Zeit. Wer Vollzeit arbeitet und Kinder hat, findet kaum Gelegenheit, abends noch einen Kurs zu besuchen. Manche Menschen fühlen sich auch unter Druck gesetzt, weil sie das Gefühl haben, nie genug zu wissen.\nIn meinem Heimatland Indonesien gibt es viele Online-Kurse, die kostenlos oder sehr günstig sind. Das ist eine gute Entwicklung, weil auch Menschen auf dem Land davon profitieren.\nMeiner Meinung nach ist lebenslanges Lernen vor allem eine Chance, solange es freiwillig bleibt und Arbeitgeber ihre Mitarbeitenden dabei unterstützen, zum Beispiel mit Zeit oder Geld. Zusammenfassend kann man sagen, dass Lernen nie aufhört. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    1,
    "Teilzeitarbeit – ein Modell für alle?",
    ["Vereinbarkeit von Familie und Beruf", "Einkommen und Rente", "Karrierechancen", "Gesundheit", "Situation in Ihrem Heimatland"],
    ["Perbandingan sederhana dengan negara asal (In Deutschland …, in meinem Heimatland dagegen …)."],
    "In meinem Vortrag geht es um die Frage, ob Teilzeitarbeit ein gutes Modell für alle ist. Ich beginne mit einer kurzen Erklärung, danach nenne ich Vor- und Nachteile, und am Ende sage ich, was ich persönlich davon halte.\nTeilzeit bedeutet, dass man weniger Stunden arbeitet als in einer vollen Stelle, zum Beispiel nur zwanzig oder dreißig Stunden pro Woche. In Deutschland arbeiten viele Menschen so, besonders Eltern mit kleinen Kindern.\nDer wichtigste Vorteil ist, dass man mehr Zeit für die Familie, für Hobbys oder für die eigene Gesundheit hat. Eine Freundin von mir arbeitet seit der Geburt ihres Sohnes vier Tage pro Woche, und sie sagt, dass sie viel entspannter ist.\nAllerdings hat Teilzeit auch deutliche Nachteile. Man verdient weniger Geld, und später bekommt man auch eine kleinere Rente. Außerdem werden Teilzeitkräfte bei Beförderungen manchmal übersehen, weil sie weniger präsent sind.\nIn meinem Heimatland ist Teilzeitarbeit dagegen weniger verbreitet. Viele Menschen können es sich einfach nicht leisten, auf einen Teil ihres Gehalts zu verzichten. Deshalb helfen dort oft die Großeltern bei der Kinderbetreuung.\nMeiner Meinung nach ist Teilzeit ein gutes Modell für bestimmte Lebensphasen, aber nicht für alle und nicht für immer. Wichtig ist, dass man später wieder ohne Probleme in eine volle Stelle zurückkehren kann. Damit bin ich am Ende. Vielen Dank fürs Zuhören.",
  ),
  // Menengah
  vortrag(
    2,
    "Minimalismus – glücklicher mit weniger Besitz?",
    ["Konsumverhalten", "Platz und Ordnung", "finanzielle Freiheit", "Nachhaltigkeit", "Minimalismus als Modetrend"],
    ["Bersikap kritis terhadap topik itu sendiri (Minimalismus als Lifestyle-Trend), bukan hanya memuji."],
    "In meinem heutigen Vortrag möchte ich der Frage nachgehen, ob man mit weniger Besitz tatsächlich glücklicher lebt. Zunächst erläutere ich, was unter Minimalismus zu verstehen ist, anschließend wäge ich Vor- und Nachteile ab, und abschließend lege ich meine eigene Position dar.\nMinimalisten versuchen, nur die Dinge zu besitzen, die sie wirklich brauchen oder die ihnen etwas bedeuten. Manche reduzieren ihren Besitz auf wenige hundert Gegenstände, andere verzichten lediglich bewusst auf unnötige Käufe.\nFür diesen Lebensstil spricht einiges. Wer weniger kauft, spart Geld und gewinnt dadurch finanzielle Freiheit, etwa um weniger zu arbeiten oder zu reisen. Eine aufgeräumte Wohnung wird von vielen als entlastend empfunden, und nicht zuletzt schont ein bewussterer Konsum die Umwelt. Ich selbst habe vor meinem Umzug nach Deutschland fast die Hälfte meiner Sachen verschenkt und habe kaum etwas davon vermisst.\nAllerdings sollte man den Trend auch kritisch betrachten. Minimalismus wird inzwischen selbst vermarktet, mit teuren Designermöbeln und Ratgebern. Außerdem muss man sich Verzicht leisten können. Wer wenig Geld hat, behält Dinge, weil er sie später vielleicht noch braucht und nicht einfach neu kaufen kann. In meinem Heimatland wäre es für viele Familien geradezu absurd, funktionierende Gegenstände wegzugeben.\nUnterm Strich halte ich den Kern der Idee für wertvoll, nämlich bewusst zu entscheiden, was man wirklich braucht. Als strenge Lebensregel oder als Statussymbol überzeugt mich Minimalismus hingegen nicht. Vielen Dank für Ihre Aufmerksamkeit, ich freue mich auf Ihre Fragen.",
  ),
  vortrag(
    2,
    "Digital Detox – brauchen wir Pausen vom Internet?",
    ["Bildschirmzeit im Alltag", "Konzentration und Schlaf", "soziale Kontakte", "berufliche Erwartungen", "realistische Alternativen zum völligen Verzicht"],
    ["Usul praktis dan realistis di akhir, bukan larangan total."],
    "Mein Vortrag widmet sich dem Thema »Digital Detox«, also der bewussten Pause von Smartphone und Internet. Ich werde zuerst beschreiben, wie stark digitale Medien unseren Alltag prägen, danach auf Chancen und Grenzen solcher Pausen eingehen und zum Schluss meine Meinung äußern.\nViele von uns greifen morgens noch vor dem Frühstück zum Handy und legen es abends als Letztes aus der Hand. Nachrichten, soziale Netzwerke und E-Mails begleiten uns ununterbrochen.\nBefürworter einer digitalen Auszeit weisen darauf hin, dass ständige Unterbrechungen die Konzentration beeinträchtigen. Wer abends lange auf den Bildschirm schaut, schläft häufig schlechter ein. Ich habe selbst einmal eine Woche ohne soziale Netzwerke verbracht und war überrascht, wie viel Zeit ich plötzlich zum Lesen hatte.\nAndererseits ist ein vollständiger Verzicht für die meisten unrealistisch. Viele Berufe setzen voraus, dass man erreichbar ist, und für Menschen, die fern von ihrer Familie leben, so wie ich, ist das Smartphone die wichtigste Verbindung nach Hause. Zudem halten radikale Auszeiten oft nicht lange an, und danach kehren die alten Gewohnheiten zurück.\nSinnvoller als ein kompletter Verzicht erscheinen mir daher feste Regeln im Alltag, zum Beispiel kein Handy beim Essen oder im Schlafzimmer sowie das Abschalten unnötiger Benachrichtigungen. Zusammenfassend lässt sich sagen, dass nicht das Internet an sich das Problem ist, sondern ein unbewusster Umgang damit. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  // Mahir
  vortrag(
    3,
    "Bedingungsloses Grundeinkommen – Utopie oder Zukunftsmodell?",
    ["Finanzierbarkeit", "Motivation zu arbeiten", "Automatisierung der Arbeitswelt", "Ergebnisse von Pilotprojekten", "Alternativen zum Grundeinkommen"],
    ["Menyebut hasil uji coba dengan hati-hati (Erste Auswertungen deuten darauf hin, dass … ; allerdings lassen sich … nur bedingt übertragen).", "Struktur C1: Konjunktiv II untuk skenario, Partizipialattribut, Nominalstil."],
    "Ich möchte heute auf ein Konzept eingehen, das seit Langem kontrovers diskutiert wird, nämlich das bedingungslose Grundeinkommen. Nach einer kurzen Begriffsklärung werde ich die wichtigsten Argumente beider Seiten gegenüberstellen, auf die Erfahrungen aus Pilotprojekten eingehen und abschließend meine eigene Einschätzung darlegen.\nGemeint ist ein Betrag, den jeder Bürger regelmäßig vom Staat erhält, und zwar ohne Bedürftigkeitsprüfung und ohne Gegenleistung. Befürworter argumentieren, ein solches Einkommen würde Menschen von Existenzangst befreien und ihnen ermöglichen, sich weiterzubilden, Angehörige zu pflegen oder sich ehrenamtlich zu engagieren. Angesichts der fortschreitenden Automatisierung, so ein weiteres Argument, könnte es zudem den Wegfall vieler Arbeitsplätze abfedern.\nKritiker halten dem entgegen, ein Grundeinkommen in existenzsichernder Höhe sei kaum zu finanzieren und würde erhebliche Steuererhöhungen erfordern. Außerdem befürchten sie, dass gerade in schlecht bezahlten Berufen die Bereitschaft zu arbeiten sinken könnte.\nPilotprojekte in verschiedenen Ländern deuten zwar darauf hin, dass die meisten Teilnehmenden weiterhin arbeiten und sich psychisch entlastet fühlen. Allerdings lassen sich diese Ergebnisse nur bedingt übertragen, da die Projekte zeitlich begrenzt waren und die Teilnehmenden wussten, dass die Zahlungen wieder enden würden.\nIch selbst halte das Grundeinkommen in seiner radikalen Form für schwer umsetzbar. Überzeugender erscheint mir, bestehende Sozialleistungen zu vereinfachen und sie mit weniger bürokratischen Hürden zu versehen. Damit komme ich zum Schluss und freue mich auf Ihre Fragen.",
  ),
  vortrag(
    3,
    "Hat der Qualitätsjournalismus eine Zukunft?",
    ["Finanzierung durch Abonnements und Werbung", "Nachrichten in sozialen Medien", "Vertrauen in Medien", "Lokaljournalismus", "Rolle des öffentlich-rechtlichen Rundfunks"],
    ["Membedakan beberapa model pembiayaan dan menilai masing-masing.", "Ungkapan presentasi C1 (Ich möchte an dieser Stelle hervorheben … / Daraus ergibt sich …)."],
    "Mein Vortrag beschäftigt sich mit der Frage, ob gründlich recherchierter Journalismus in Zeiten kostenloser Informationen im Internet überleben kann. Ich werde zunächst die wirtschaftliche Lage der Medien skizzieren, dann auf die Folgen für die Gesellschaft eingehen und abschließend mögliche Lösungen bewerten.\nLange finanzierten sich Zeitungen vor allem über Abonnements und Anzeigen. Ein großer Teil der Werbeeinnahmen ist jedoch zu den großen Internetplattformen abgewandert, und viele Leserinnen und Leser sind daran gewöhnt, Nachrichten kostenlos in sozialen Medien zu konsumieren. Daraus ergibt sich ein Dilemma: Gründliche Recherche kostet Zeit und Geld, wird aber immer seltener direkt bezahlt.\nBesonders betroffen ist der Lokaljournalismus. Wo keine Lokalzeitung mehr erscheint, berichtet niemand mehr über Gemeinderatssitzungen oder Bauvorhaben. Ich möchte an dieser Stelle hervorheben, dass dies keine rein wirtschaftliche Frage ist, denn eine Demokratie ist auf informierte Bürgerinnen und Bürger angewiesen.\nEs gibt durchaus Lösungsansätze. Manche Zeitungen setzen erfolgreich auf digitale Abonnements, andere auf Spenden oder Stiftungen. Der öffentlich-rechtliche Rundfunk bietet ebenfalls eine verlässliche Grundversorgung, steht aber zugleich in der Kritik, zu teuer zu sein. In meinem Heimatland wiederum finanzieren sich viele Nachrichtenportale fast ausschließlich über Werbung, was die Unabhängigkeit nicht gerade stärkt.\nMeiner Auffassung nach hat Qualitätsjournalismus nur dann eine Zukunft, wenn die Gesellschaft bereit ist, für verlässliche Informationen zu bezahlen, sei es direkt oder über öffentliche Mittel. Ich danke Ihnen für Ihre Aufmerksamkeit.",
  ),
  // Tambahan
  vortrag(
    1,
    "Fast Fashion – billige Mode, hoher Preis?",
    ["Kaufverhalten junger Menschen", "Arbeitsbedingungen in der Produktion", "Folgen für die Umwelt", "Secondhand und Reparatur", "Situation in Ihrem Heimatland"],
    ["Kosakata sederhana tetapi tepat (Produktion, Arbeitsbedingungen, Altkleider) dengan contoh konkret."],
    "In meinem Vortrag geht es um das Thema »Fast Fashion«, also um billige Mode, die sehr schnell produziert und oft nur wenige Male getragen wird. Zuerst erkläre ich, warum diese Mode so beliebt ist, dann spreche ich über die Probleme, und am Ende sage ich, was man meiner Meinung nach tun kann.\nViele Modeketten bringen heute fast jede Woche neue Kollektionen in die Geschäfte. Ein T-Shirt kostet manchmal weniger als ein Kaffee. Besonders junge Menschen kaufen deshalb oft und viel, auch weil sie in sozialen Medien ständig neue Trends sehen.\nDer niedrige Preis hat aber Folgen. In den Fabriken arbeiten viele Menschen sehr lange für wenig Geld, oft unter gefährlichen Bedingungen. Außerdem braucht der Anbau von Baumwolle viel Wasser, und alte Kleidung landet in großen Mengen auf dem Müll.\nIn meinem Heimatland Indonesien gibt es viele Textilfabriken. Sie schaffen zwar Arbeitsplätze, aber Flüsse in ihrer Nähe sind manchmal durch Farbstoffe verschmutzt.\nWas kann man tun? Ich finde, jeder kann etwas beitragen: weniger kaufen, Kleidung länger tragen, reparieren oder secondhand kaufen. Ich selbst kaufe seit einem Jahr fast nur noch auf Flohmärkten. Gleichzeitig müssen aber auch die Unternehmen Verantwortung übernehmen, zum Beispiel durch faire Löhne.\nZusammenfassend kann man sagen, dass billige Mode in Wirklichkeit einen hohen Preis hat, nur bezahlen ihn andere. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    3,
    "Grüne Gentechnik – Chance gegen den Hunger oder unkalkulierbares Risiko?",
    ["Ernährungssicherheit und Klimawandel", "Risiken für Umwelt und Artenvielfalt", "Abhängigkeit von Saatgutkonzernen", "neue Verfahren wie die Genschere", "Akzeptanz in der Bevölkerung"],
    ["Risiko teknologi dipisahkan dari masalah ekonomi (paten, ketergantungan petani), lalu keduanya dinilai sendiri-sendiri.", "Struktur C1: Nominalstil, Konjunktiv II untuk skenario, penghubung seperti wohingegen, insofern, meines Erachtens."],
    "Mein Vortrag widmet sich einer Frage, die seit Jahrzehnten polarisiert: Kann die grüne Gentechnik dazu beitragen, den Hunger in der Welt zu bekämpfen, oder überwiegen die Risiken? Ich werde zunächst die Hoffnungen skizzieren, die sich mit ihr verbinden, anschließend auf die wichtigsten Einwände eingehen und abschließend eine differenzierte Position beziehen.\nAngesichts des Klimawandels nehmen Dürren und Überschwemmungen zu, wohingegen die Weltbevölkerung weiter wächst. Befürworter argumentieren, gentechnisch veränderte Pflanzen, die Trockenheit besser vertragen oder gegen Schädlinge resistent sind, könnten Ernten sichern und den Einsatz von Pestiziden verringern. Neue Verfahren wie die sogenannte Genschere ermöglichen zudem präzisere Eingriffe als frühere Methoden.\nKritiker halten dem entgegen, die langfristigen Folgen für Ökosysteme seien kaum abzuschätzen. Einmal freigesetzte Pflanzen lassen sich nicht zurückholen, und Eigenschaften könnten sich auf Wildpflanzen übertragen. Mindestens ebenso schwer wiegt meines Erachtens ein wirtschaftliches Argument: Patentiertes Saatgut kann Kleinbauern in die Abhängigkeit weniger Konzerne bringen, weil sie es jedes Jahr neu kaufen müssen. In meinem Heimatland, wo viele Familien von kleinen Reisfeldern leben, wäre das eine ernste Bedrohung.\nInsofern greift die Frage »Gentechnik ja oder nein« zu kurz. Hunger ist häufig weniger eine Frage der Produktionsmenge als eine der Verteilung, der Armut und der Infrastruktur.\nIch vertrete daher die Auffassung, dass man die Technik nicht pauschal verbieten, ihren Einsatz aber streng prüfen und Patente auf Grundnahrungsmittel begrenzen sollte. Zusammenfassend lässt sich sagen, dass Gentechnik allenfalls ein Baustein sein kann, keinesfalls aber eine Lösung für sich. Ich danke Ihnen und freue mich auf Ihre Fragen.",
  ),
];

// ----- Teil 2: diskusi dengan pasangan sekitar 5 menit -----

const sprechen2: Question[] = [
  // Dasar
  diskussion(
    1,
    "Sollten Hausaufgaben abgeschafft werden?",
    ["Lernerfolg und Übung", "Freizeit und Erholung", "Chancengleichheit", "Rolle der Eltern", "Alternativen in der Schule"],
    ["Contoh dari masa sekolah sendiri."],
    "A: Ich finde, Hausaufgaben sollten abgeschafft werden. Kinder sitzen schon den ganzen Tag in der Schule, sie brauchen am Nachmittag Zeit zum Spielen und für Sport.\nB: Da ist etwas dran. Aber ohne Übung zu Hause vergisst man vieles wieder. Ich habe Vokabeln jedenfalls nur gelernt, weil ich sie zu Hause wiederholen musste.\nA: Das stimmt schon. Allerdings haben nicht alle Kinder die gleichen Bedingungen. Manche Eltern können helfen, andere haben keine Zeit oder sprechen die Sprache nicht gut. Dann wird es ungerecht.\nB: Das ist ein wichtiges Argument. Wie wäre es, wenn die Übungszeit einfach in der Schule stattfindet, zum Beispiel in einer betreuten Lernstunde?\nA: Das fände ich eine gute Lösung. Dann können Lehrkräfte helfen, und zu Hause haben die Kinder wirklich frei.\nB: Gut, dann können wir uns darauf verständigen: klassische Hausaufgaben eher abschaffen, aber die Übungszeit in den Schultag verlegen.",
  ),
  diskussion(
    1,
    "Sollte das Trinkgeld abgeschafft und durch höhere Löhne ersetzt werden?",
    ["Einkommen der Beschäftigten", "Preise für die Gäste", "Motivation und Service", "Gewohnheiten in verschiedenen Ländern", "Gerechtigkeit zwischen Küche und Service"],
    ["Menyebut kebiasaan di negara lain sebagai pembanding."],
    "A: Ich wäre dafür, das Trinkgeld abzuschaffen. Die Beschäftigten in der Gastronomie sollten einen fairen Lohn bekommen und nicht von der Laune der Gäste abhängig sein.\nB: Im Prinzip haben Sie recht. Aber dann würden die Preise im Restaurant steigen, und die Gäste würden vielleicht seltener essen gehen.\nA: Das kann sein. Am Ende zahlt der Gast aber ohnehin, nur eben einmal über die Rechnung statt über das Trinkgeld. Außerdem bekommt bisher oft nur der Service etwas, die Köche in der Küche gehen leer aus.\nB: Das wusste ich nicht, das ist wirklich nicht gerecht. Trotzdem glaube ich, dass Trinkgeld motiviert, freundlich zu sein. Wie sehen Sie das?\nA: Ein guter Service hängt doch eher von guten Arbeitsbedingungen ab. In Japan zum Beispiel gibt man normalerweise kein Trinkgeld, und der Service gilt trotzdem als ausgezeichnet.\nB: Gut, dann fassen wir zusammen: Wir sind uns einig, dass die Löhne steigen müssen. Ob man das Trinkgeld ganz abschafft, sehen wir aber unterschiedlich.",
  ),
  // Menengah
  diskussion(
    2,
    "Sollten Städte Werbeplakate im öffentlichen Raum verbieten?",
    ["Stadtbild und Lebensqualität", "Einnahmen der Stadt", "Informationen für Bürger", "Einfluss auf Kinder", "Kultur- und Veranstaltungswerbung"],
    ["Membedakan jenis iklan (komersial vs. budaya/informasi publik)."],
    "A: Ich halte ein Verbot von Werbeplakaten für überlegenswert. Unsere Städte sind voll mit Reklame, und man kann sich ihr kaum entziehen. Ohne Plakate würden Straßen und Plätze viel ruhiger wirken.\nB: Das Stadtbild ist ein Argument, aber vergessen Sie nicht die Einnahmen. Viele Städte finanzieren mit den Werbeflächen zum Beispiel Bushaltestellen oder öffentliche Toiletten.\nA: Das ist richtig, allerdings handelt es sich dabei oft um vergleichsweise geringe Beträge. Mich stört vor allem, dass Kinder ständig mit Werbung für Süßigkeiten oder Spiele konfrontiert werden.\nB: Da stimme ich Ihnen zu. Trotzdem würde ich unterscheiden. Plakate für Theater, Konzerte oder Stadtfeste gehören für mich zum städtischen Leben dazu. Sollen die auch verschwinden?\nA: Nein, so weit würde ich nicht gehen. Man könnte kommerzielle Werbung stark einschränken und Kulturveranstaltungen ausnehmen.\nB: Mit dieser Unterscheidung kann ich mich anfreunden, sofern die Stadt die fehlenden Einnahmen auf andere Weise ausgleicht.\nA: Dann halten wir fest: weniger kommerzielle Werbung, aber weiterhin Platz für Kultur und öffentliche Informationen.",
  ),
  diskussion(
    2,
    "Sollten Klausuren an Hochschulen durch Projektarbeiten ersetzt werden?",
    ["Praxisnähe", "Vergleichbarkeit der Noten", "Teamarbeit und Trittbrettfahrer", "Prüfungsangst", "Aufwand für Lehrende"],
    ["Mengangkat masalah praktis (Wie stellt man sicher, dass alle mitarbeiten?) dan mencari solusi bersama."],
    "A: Meiner Ansicht nach sind Klausuren nicht mehr zeitgemäß. In zwei Stunden wird vor allem auswendig gelerntes Wissen abgefragt, das man eine Woche später wieder vergessen hat. Projektarbeiten bereiten viel besser auf das Berufsleben vor.\nB: Das sehe ich teilweise ähnlich. Allerdings sind Klausuren vergleichsweise fair, weil alle dieselben Aufgaben unter denselben Bedingungen lösen. Bei Projekten ist die Bewertung viel subjektiver.\nA: Man könnte doch klare Bewertungskriterien festlegen, die allen vorher bekannt sind.\nB: Schon, aber wie stellt man sicher, dass in einer Gruppe alle mitarbeiten? Ich habe oft erlebt, dass zwei Leute die ganze Arbeit machen und die anderen trotzdem dieselbe Note bekommen.\nA: Das kenne ich leider auch. Vielleicht sollte jedes Gruppenmitglied seinen eigenen Teil präsentieren und dazu einzeln befragt werden.\nB: Das wäre ein Ansatz. Ich würde aber nicht ganz auf Klausuren verzichten, zumal manche Grundlagen einfach sicher beherrscht werden müssen.\nA: Dann können wir uns darauf verständigen, beide Formen zu kombinieren: Klausuren für die Grundlagen, Projekte für die Anwendung.",
  ),
  // Mahir
  diskussion(
    3,
    "Sollten alle Gehälter in Unternehmen offengelegt werden?",
    ["Lohngerechtigkeit zwischen Männern und Frauen", "Privatsphäre", "Betriebsklima", "Verhandlungsposition der Beschäftigten", "mögliche Zwischenlösungen"],
    ["Membedakan transparansi penuh dan transparansi parsial (Gehaltsbänder), serta menanggapi argumen privasi dengan serius.", "Struktur C1: Konjunktiv II untuk skenario, Funktionsverbgefüge (zur Sprache bringen, in Kauf nehmen)."],
    "A: Ich spreche mich für eine vollständige Offenlegung der Gehälter aus. Solange niemand weiß, was die Kollegen verdienen, lassen sich ungerechtfertigte Unterschiede, etwa zwischen Männern und Frauen, kaum aufdecken.\nB: Das Ziel teile ich uneingeschränkt. Allerdings halte ich eine vollständige Offenlegung für einen erheblichen Eingriff in die Privatsphäre. Nicht jeder möchte, dass das ganze Büro weiß, was er verdient.\nA: Diesen Einwand nehme ich ernst. Man muss aber abwägen. Die Privatsphäre Einzelner darf nicht dazu führen, dass strukturelle Benachteiligung im Verborgenen bleibt.\nB: Und was ist mit dem Betriebsklima? Wenn plötzlich alle Zahlen bekannt sind, könnten Neid und Konflikte entstehen, die die Zusammenarbeit belasten.\nA: Möglicherweise kurzfristig. Langfristig würde Transparenz aber eher Vertrauen schaffen, weil Unterschiede begründet werden müssten. Gerade Beschäftigte, die sich nicht trauen, über Geld zu sprechen, wären in Verhandlungen besser gestellt.\nB: Ein Kompromiss wären vielleicht Gehaltsbänder, also veröffentlichte Spannen für jede Position, ohne dass einzelne Namen genannt werden.\nA: Das wäre ein gangbarer Weg, sofern die Spannen nicht so groß sind, dass sie nichts mehr aussagen.\nB: Dann verständigen wir uns darauf: Transparenz ja, aber in Form von Gehaltsbändern statt individueller Zahlen.",
  ),
  diskussion(
    3,
    "Sollte der Staat Kunst und Kultur stärker finanziell fördern?",
    ["Theater, Museen und Orchester", "freie Kunstszene", "Prioritäten im öffentlichen Haushalt", "Zugang für alle Bevölkerungsgruppen", "privates Sponsoring"],
    ["Menimbang prioritas anggaran publik dengan argumen yang bernuansa.", "Menantang klaim lawan dengan pertanyaan kritis (Woran wollen Sie das messen?)."],
    "A: Meiner Ansicht nach sollte der Staat deutlich mehr Geld in Kultur investieren. Theater, Museen und Orchester sind kein Luxus, sondern Orte, an denen eine Gesellschaft über sich selbst nachdenkt.\nB: Grundsätzlich stimme ich zu, dass Kultur wichtig ist. Aber angesichts knapper Kassen frage ich mich, ob mehr Geld für Opernhäuser Vorrang vor Schulen oder Krankenhäusern haben sollte.\nA: Das ist eine berechtigte Frage, allerdings ist sie etwas zugespitzt. Der Anteil der Kultur am Gesamthaushalt ist in der Regel gering. Und Kultur leistet durchaus auch Bildungsarbeit, etwa durch Schulprojekte.\nB: Mag sein. Mich stört eher, dass die Förderung oft bei großen, etablierten Häusern landet, deren Publikum ohnehin gut verdient. Die freie Szene geht dagegen häufig leer aus.\nA: Da gebe ich Ihnen recht. Mehr Förderung müsste gezielt an Projekte gehen, die neue Publikumsgruppen erreichen, zum Beispiel durch günstige Tickets für junge Leute.\nB: Und wie stehen Sie zu privatem Sponsoring? Unternehmen könnten einen Teil übernehmen.\nA: Als Ergänzung gern, aber ich hätte Bedenken, wenn Sponsoren Einfluss auf das Programm nehmen.\nB: Gut, dann halten wir fest: Wir sind uns einig, dass Förderung gerechter verteilt werden sollte. Ob insgesamt mehr Geld nötig ist, sehen wir weiterhin unterschiedlich.",
  ),
  // Tambahan
  diskussion(
    1,
    "Sollte Sport in der Schule benotet werden?",
    ["Motivation", "Gerechtigkeit bei unterschiedlichen körperlichen Voraussetzungen", "Gesundheit und Freude an Bewegung", "Bewertung von Einsatz statt Leistung", "Erfahrungen aus der eigenen Schulzeit"],
    ["Contoh dari masa sekolah sendiri untuk mendukung argumen."],
    "A: Ich finde, Sport sollte in der Schule nicht benotet werden. Manche Kinder sind von Natur aus weniger sportlich, und eine schlechte Note nimmt ihnen dann jede Freude an Bewegung.\nB: Das verstehe ich. Aber ohne Noten nehmen viele den Sportunterricht vielleicht nicht mehr ernst. In Mathe gibt es ja auch Noten, obwohl nicht jeder ein Talent dafür hat.\nA: Da ist etwas dran. Allerdings kann man in Mathe durch Üben viel erreichen. Wenn jemand klein ist oder Asthma hat, bekommt er im Hochsprung trotz aller Mühe nie eine Eins.\nB: Stimmt, das ist nicht gerecht. Ich erinnere mich an einen Mitschüler, der beim Laufen immer als Letzter ins Ziel kam und dafür auch noch eine Vier bekam, obwohl er sich enorm angestrengt hat. Wie wäre es, wenn man eher den Einsatz und die Fortschritte bewertet?\nA: Das fände ich viel besser. Dann lohnt sich Anstrengung für alle, nicht nur für die Talentierten.\nB: Gut, dann können wir uns darauf verständigen: Noten ja, aber für Einsatz und Fortschritt statt nur für die reine Leistung.",
  ),
  diskussion(
    3,
    "Sollten Unternehmen Künstliche Intelligenz bei der Auswahl von Bewerbern einsetzen dürfen?",
    ["Effizienz bei vielen Bewerbungen", "Diskriminierung durch alte Daten", "Nachvollziehbarkeit von Entscheidungen", "menschliche Vorurteile im Vergleich", "Regeln und Kontrolle"],
    ["Bias mesin dibandingkan secara adil dengan bias manusia, lalu syaratnya dirumuskan secara konkret.", "Struktur C1: Konjunktiv II untuk usul dan kemungkinan (Eine Software könnte … / Deshalb würde ich verlangen, dass …), penghubung seperti sofern, zumal, allerdings."],
    "A: Ich halte den Einsatz von KI bei der Vorauswahl von Bewerbungen für durchaus sinnvoll. Wenn auf eine Stelle fünfhundert Bewerbungen eingehen, kann niemand alle gründlich lesen. Eine Software könnte zumindest die formalen Kriterien zuverlässig prüfen.\nB: Bei formalen Kriterien gebe ich Ihnen recht. Problematisch wird es aber, sobald ein System lernt, welche Bewerber in der Vergangenheit erfolgreich waren. Wenn früher vor allem Männer eingestellt wurden, übernimmt die KI genau dieses Muster.\nA: Das ist ein ernstzunehmender Einwand. Allerdings sind auch Personalverantwortliche alles andere als vorurteilsfrei. Untersuchungen zeigen, dass Bewerber mit ausländisch klingenden Namen seltener eingeladen werden. Eine gut kontrollierte Software könnte solche Verzerrungen sogar verringern.\nB: Könnte, ja. Aber wie wollen Sie das kontrollieren, wenn niemand genau nachvollziehen kann, warum das System jemanden aussortiert hat? Bei einem Menschen kann ich wenigstens nachfragen.\nA: Deshalb würde ich verlangen, dass Unternehmen offenlegen, nach welchen Kriterien die KI entscheidet, und dass sie regelmäßig von unabhängiger Seite überprüft wird.\nB: Und die endgültige Entscheidung sollte immer ein Mensch treffen, zumal es um Lebenschancen geht.\nA: Damit bin ich einverstanden. Wir könnten uns also darauf verständigen: KI als Hilfsmittel bei der Vorauswahl, sofern sie transparent und kontrolliert ist, aber keine Entscheidung ohne Menschen.",
  ),
];

export const goetheC1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...lesen1, ...lesen2, ...lesen3, ...lesen4, ...hoeren1, ...hoeren2, ...schreiben1, ...schreiben2, ...sprechen1, ...sprechen2],
  taskGroups: [
    { name: "Lesen", tasks: [L1, L2, L3, L4] },
    { name: "Hören", tasks: [H1, H2] },
    { name: "Schreiben", tasks: [S1, S2] },
    { name: "Sprechen", tasks: [P1, P2] },
    // Bukan modul resmi Goethe-Zertifikat C1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama dan latihan tambahan.
    "Teil 2": L2,
    "Teil 1: Argumentation": S1,
    "Lesen Teil 1: Lückentext": L1,
    "Lesen Teil 3: Textverständnis": L3,
    "Hören Teil 1: Interview": H1,
    "Hören Teil 2: Vortrag": H2,
    "Sprechen Teil 1: Präsentation": P1,
    "Sprechen Teil 2: Diskussion": P2,
    // "Leseverstehen": teks pendek dengan pertanyaan isi, seperti Lesen Teil 3.
    Leseverstehen: L3,
    // "Hören": wawancara dan dialog pendek dengan pilihan ganda, seperti Hören Teil 1.
    Hören: H1,
    // Soal tata bahasa dan gaya pilihan ganda, bukan bagian resmi C1.
    Strukturen: "Grammatik",
    Nominalstil: "Grammatik",
    Stil: "Wortschatz",
  },
};
