import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal Goethe-Zertifikat C2 (Großes Deutsches Sprachdiplom), per Teil di
 * keempat modul (Lesen, Hören, Schreiben, Sprechen), bertahap dari Dasar (C1
 * kuat) ke Mahir (C2 menuntut: ironi, register akademik, Nominalstil,
 * Konjunktiv I dalam kalimat tak langsung, Funktionsverbgefüge yang jarang,
 * penghubung dan partikel modal yang bernuansa).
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
const H3 = "Hören Teil 3";
const S1 = "Schreiben Teil 1: Erörterung";
const S2 = "Schreiben Teil 2: Umformulierung";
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
    prompt: `Lesen Sie den Abschnitt ${n} von 3 aus dem Text »${titel}«. Wählen Sie für jede Lücke das passende Wort.`,
    text,
    gaps,
    explain,
  });

/** Lesen Teil 2: kalimat mana (a–e) yang mengisi celah bernomor; dua kalimat tersisa. */
const einfuegen = (level: Lv, passage: string, saetze: string[], nr: number, key: string, explain: string): Question =>
  fixed(
    L2,
    level,
    { passage },
    `Lesen Sie den Text. Welcher Satz passt in Lücke (${nr})? Jeder Satz passt nur an eine Stelle; zwei Sätze bleiben übrig.`,
    saetze,
    saetze.find((s) => s.startsWith(`${key})`)) ?? key,
    explain,
  );

/** Lesen Teil 4: setiap pernyataan cocok dengan tepat satu teks a–e. */
const passt = (level: Lv, passage: string, namen: string[], aussage: string, key: string, explain: string): Question =>
  fixed(
    L4,
    level,
    { passage },
    `Lesen Sie die Texte a–e. Welcher Text passt zu der Aussage? ${aussage}`,
    namen,
    namen.find((n) => n.startsWith(`${key} `)) ?? key,
    explain,
  );

const eroerterung = (level: Lv, thema: string, impuls: string, aspekte: string[], extra: string[], model: string): Question => ({
  type: "write",
  task: S1,
  level,
  passage: `Thema: »${thema}«\n${impuls}\n\nMögliche Aspekte:\n${aspekte.map((a) => `– ${a}`).join("\n")}`,
  prompt:
    "Verfassen Sie zum Thema oben einen argumentativen Text für die Debattenseite einer Zeitschrift (circa 350 Wörter). Erörtern Sie das Thema differenziert, gehen Sie auf mindestens drei der Aspekte ein, wägen Sie die Argumente gegeneinander ab und kommen Sie zu einem begründeten Urteil.",
  minWords: 300,
  maxWords: 420,
  minutes: 50,
  checklist: [
    "Pembuka yang memancing minat dan merumuskan pertanyaan pokok secara tajam (Vor diesem Hintergrund stellt sich die Frage, ob …).",
    "Minimal tiga aspek dibahas mendalam: klaim, alasan, contoh, lalu ditimbang (Zwar …, doch … / Dem lässt sich entgegenhalten, dass …).",
    ...extra,
    "Gaya C2: kosakata tepat dan bervariasi, Nominalstil dan Funktionsverbgefüge secukupnya, penghubung bernuansa (gleichwohl, mithin, insofern, wohingegen).",
    "Penutup dengan penilaian yang jelas dan beralasan, bukan sekadar ringkasan; sekitar 350 kata, paragraf tertata.",
  ],
  model,
});

const umformulierung = (level: Lv, quelle: string, ausgangstext: string, auftrag: string, extra: string[], model: string): Question => ({
  type: "write",
  task: S2,
  level,
  passage: `Ausgangstext (${quelle}):\n${ausgangstext}`,
  prompt: `${auftrag} Übernehmen Sie alle wichtigen Informationen, passen Sie Stil, Register und Aufbau aber vollständig der neuen Textsorte an (circa 200 Wörter). Fügen Sie keine wesentlichen neuen Fakten hinzu.`,
  minWords: 150,
  maxWords: 260,
  minutes: 30,
  checklist: [
    "Semua informasi penting dari teks sumber muncul, tidak ada fakta penting baru yang dikarang.",
    "Register berubah total sesuai jenis teks sasaran: tidak ada lagi ungkapan, singkatan, atau nada teks sumber.",
    ...extra,
    "Struktur khas jenis teks sasaran (judul/sapaan, urutan informasi, penutup) dan kohesi yang rapi.",
    "Sekitar 200 kata; ketepatan tata bahasa dan ejaan setara C2.",
  ],
  model,
});

const vortrag = (level: Lv, thema: string, aspekte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P1,
  level,
  passage: `Thema: »${thema}«\nMögliche Aspekte: ${aspekte.join(" · ")}\n\nAufbau:\n– Einleitung: Thema, Fragestellung und Gliederung\n– zwei oder drei Aspekte vertieft erläutern, mit Beispielen\n– Gegenpositionen einbeziehen und abwägen\n– begründetes Fazit`,
  prompt:
    "Halten Sie einen Vortrag (circa 4 Minuten) zum Thema oben. Entwickeln Sie eine klare Fragestellung, erläutern Sie ausgewählte Aspekte differenziert, beziehen Sie Gegenpositionen ein und schließen Sie mit einem begründeten Fazit. Anschließend stellt man Ihnen Fragen.",
  prepSeconds: 300,
  speakSeconds: 240,
  checklist: [
    "Pembukaan yang menarik, pertanyaan pokok, dan peta presentasi (Ich möchte der Frage nachgehen, inwiefern … Dazu werde ich zunächst …).",
    "Dua atau tiga aspek dibahas mendalam dengan contoh konkret, termasuk dari negara asal.",
    "Posisi lawan disebut secara adil lalu ditanggapi (Man könnte einwenden, dass … Dem ist entgegenzuhalten, …).",
    ...extra,
    "Fazit yang menimbang, bukan hanya mengulang (Unterm Strich spricht vieles dafür, dass …).",
    "Berbicara bebas dari kata kunci sekitar 4 menit; register tinggi tetapi tetap lisan dan lancar.",
  ],
  model,
});

const diskussion = (level: Lv, frage: string, stichpunkte: string[], extra: string[], model: string): Question => ({
  type: "speak",
  task: P2,
  level,
  passage: `Diskussionsfrage: »${frage}«\nStichpunkte:\n${stichpunkte.map((s) => `– ${s}`).join("\n")}`,
  prompt:
    "Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Frage oben (circa 6 Minuten). Vertreten Sie Ihre Position, gehen Sie genau auf die Argumente Ihres Gegenübers ein, hinterfragen Sie sie und versuchen Sie, zu einem Ergebnis zu kommen.",
  prepSeconds: 60,
  speakSeconds: 360,
  checklist: [
    "Posisi dinyatakan dengan alasan yang bernuansa (Ich vertrete die Auffassung, dass … / Ausschlaggebend ist für mich …).",
    "Menanggapi argumen pasangan secara tepat: mengakui sebagian lalu membantah (Das ist ein berechtigter Einwand, greift aber zu kurz, weil …).",
    "Bertanya balik dan menguji klaim (Woran machen Sie das fest? / Was folgt daraus konkret?).",
    ...extra,
    "Di akhir merumuskan hasil: kompromi atau perbedaan yang tersisa (Wir könnten uns darauf verständigen, dass … / In diesem Punkt bleiben wir uneins.).",
  ],
  model,
});

// ================= LESEN =================

// ----- Teil 1: teks dengan rumpang kata -----

const T_LANGEWEILE = "Lob der Langeweile";
const T_UEBERSETZEN = "Die unsichtbare Kunst";
const T_HOEFLICHKEIT = "Verteidigung der Höflichkeit";
const T_VERGESSEN = "Vom Nutzen des Vergessens";

const lesen1: Question[] = [
  // Dasar
  luecke(
    1,
    T_LANGEWEILE,
    1,
    "Kaum ein Gefühl genießt einen so schlechten Ruf wie die Langeweile. Wer zugibt, sich zu langweilen, setzt sich rasch dem Verdacht [0], ein einfallsloser Mensch zu sein. Entsprechend groß ist die Versuchung, jede Wartezeit mit dem Blick aufs Smartphone zu überbrücken. Psychologen geben [1] zu bedenken, dass gerade diese leeren Momente eine wichtige Funktion [2]: In ihnen schweifen die Gedanken ab, und das Gehirn verknüpft Eindrücke, die im Alltag unverbunden nebeneinanderstehen.",
    [
      ["aus", "an", "vor", "zu"],
      ["jedoch", "deshalb", "nämlich", "also"],
      ["erfüllen", "befolgen", "einhalten", "verrichten"],
    ],
    "[0] „sich einem Verdacht aussetzen“ = membuat diri dicurigai; partikel „aus“ terpisah ke akhir. [1] „jedoch“ menandai pertentangan: orang ingin mengisi waktu kosong, para psikolog justru membela waktu kosong itu. „deshalb“, „nämlich“ dan „also“ menyatakan akibat atau penjelasan yang tidak cocok. [2] Kolokasi „eine Funktion erfüllen“. „befolgen“ dan „einhalten“ dipakai untuk aturan atau nasihat.",
  ),
  luecke(
    1,
    T_LANGEWEILE,
    2,
    "Dass die besten Einfälle häufig beim Duschen oder Spazierengehen kommen, ist [0] kein Zufall. Sobald der Verstand nicht mehr auf eine bestimmte Aufgabe gerichtet ist, schaltet das Gehirn in einen Modus, [1] es frei assoziiert. Einige Untersuchungen deuten darauf hin, dass Versuchspersonen, die zuvor eine eintönige Tätigkeit verrichtet hatten, bei anschließenden Kreativitätsaufgaben [2] Ideen entwickelten.",
    [
      ["demnach", "dennoch", "hingegen", "obwohl"],
      ["in dem", "an dem", "den", "dem"],
      ["originellere", "originelleren", "originellerer", "originellstes"],
    ],
    "[0] „demnach“ = dengan demikian; kalimat ini menyimpulkan dari paragraf sebelumnya. „dennoch“ dan „hingegen“ menandai pertentangan, „obwohl“ adalah konjungsi anak kalimat. [1] „in einem Modus“ (posisi, Dativ) → „ein Modus, in dem“; tanpa preposisi „in“ anak kalimatnya tidak gramatikal. [2] Komparatif jamak tanpa artikel, Akkusativ: „originellere Ideen“.",
  ),
  luecke(
    1,
    T_LANGEWEILE,
    3,
    "Daraus zu folgern, man solle Kinder möglichst oft sich selbst überlassen, wäre [0] voreilig. Langeweile entfaltet ihr Potenzial nur, wenn sie nicht in Dauerfrust [1]. Entscheidend ist offenbar, ob man die leere Zeit als Freiraum erlebt [2] als Strafe.",
    [
      ["freilich", "folglich", "zumal", "deswegen"],
      ["umschlägt", "umschlagt", "einschlägt", "anschlägt"],
      ["oder", "als", "wie", "noch"],
    ],
    "[0] „freilich“ = tentu saja, namun; membatasi kesimpulan yang terlalu jauh. „folglich“ dan „deswegen“ menyatakan akibat yang tidak logis di sini, „zumal“ adalah konjungsi. [1] „in etwas umschlagen“ = berubah menjadi; orang ketiga tunggal memakai Umlaut: „umschlägt“. [2] Pasangan „ob … oder …“.",
  ),
  // Menengah
  luecke(
    2,
    T_UEBERSETZEN,
    1,
    "Wer einen Roman in Übersetzung liest, vergisst meist, dass er streng genommen gar nicht die Worte des Autors vor sich hat. Im Idealfall tritt die Übersetzerin völlig hinter den Text [0]. Darin liegt das Paradox ihres Berufs: Je besser sie arbeitet, [1] weniger nimmt man ihre Arbeit wahr. Erst wenn eine Wendung holpert, wird ihr Anteil am Text [2].",
    [
      ["zurück", "hervor", "heran", "hinaus"],
      ["desto", "als", "dann", "wie"],
      ["augenfällig", "augenblicklich", "anfällig", "einfältig"],
    ],
    "[0] „hinter etwas zurücktreten“ = mundur ke belakang, tidak menonjol. „hervortreten“ justru berarti tampil ke depan. [1] Pasangan „je … desto“. [2] „augenfällig“ = mencolok mata. „augenblicklich“ = seketika, „anfällig“ = rentan, „einfältig“ = naif.",
  ),
  luecke(
    2,
    T_UEBERSETZEN,
    2,
    "Über die Frage, wie frei eine Übersetzung sein darf, wird seit Jahrhunderten gestritten. Die einen fordern größtmögliche Treue zum Wortlaut, die anderen [0] es mit der Devise, man müsse so übersetzen, wie der Autor geschrieben hätte, wäre er der Zielsprache mächtig gewesen. Beide Lager haben gute Argumente auf ihrer [1]. Wer allzu wörtlich überträgt, erzeugt leicht Sätze, die in der Zielsprache gestelzt [2]; wer zu frei verfährt, läuft Gefahr, dem Original seine Fremdheit zu nehmen.",
    [
      ["halten", "nehmen", "machen", "tun"],
      ["Seite", "Hand", "Stelle", "Bahn"],
      ["klingen", "lauten", "hören", "läuten"],
    ],
    "[0] „es mit etwas halten“ = berpegang pada, memihak. [1] „etwas auf seiner Seite haben“ = memiliki sesuatu yang mendukung. [2] „gestelzt klingen“ = terdengar kaku. „lauten“ dipakai untuk isi bunyi teks („Der Satz lautet …“), bukan kesan.",
  ),
  luecke(
    2,
    T_UEBERSETZEN,
    3,
    "Hinzu kommt ein Problem, das sich [0] Regel lösen lässt: das Unübersetzbare. Wortspiele, Dialektfärbungen oder Anspielungen auf Lieder, die jedes Kind im Herkunftsland kennt, haben in der Zielsprache oft keine Entsprechung. Manche Übersetzer behelfen sich mit Fußnoten, andere ersetzen die Anspielung [1] eine gleichwertige Pointe in der eigenen Sprache. Dass dabei etwas verloren geht, lässt sich nicht vermeiden; dass mitunter auch etwas gewonnen wird, wird hingegen gern [2].",
    [
      ["durch keine", "in keiner", "an keiner", "um keine"],
      ["durch", "für", "gegen", "als"],
      ["übersehen", "versehen", "nachgesehen", "abgesehen"],
    ],
    "[0] Pelaku/sarana dalam konstruksi „sich lösen lassen“ memakai „durch“ + Akkusativ: „durch keine Regel“. [1] „etwas durch etwas ersetzen“ = mengganti dengan. „gegen etwas“ dipakai dengan „austauschen“, bukan „ersetzen“. [2] „übersehen“ = luput diperhatikan. „versehen“ = melengkapi atau keliru, „abgesehen“ hanya dalam „abgesehen von“.",
  ),
  // Mahir
  luecke(
    3,
    T_HOEFLICHKEIT,
    1,
    "Die Höflichkeit hat es schwer in einer Kultur, die Authentizität zur obersten Tugend erhoben hat. Wer höflich sei, so lautet der Vorwurf, verstelle sich; wer hingegen sage, was er denke, sei wenigstens ehrlich. Man mag diesem Gedanken einen gewissen Charme nicht [0], doch hält er einer näheren Prüfung kaum [1]. Denn Höflichkeit war nie als Ausdruck innerer Zuneigung gedacht, sondern als Form, die den Umgang auch [2] Menschen ermöglicht, die einander nicht besonders mögen.",
    [
      ["absprechen", "zusprechen", "versprechen", "aussprechen"],
      ["stand", "aus", "fest", "durch"],
      ["zwischen", "gegenüber", "neben", "seitens"],
    ],
    "[0] „jemandem etwas nicht absprechen“ = mengakui bahwa sesuatu memang ada; bersama „mag … doch“ membentuk konsesif (diakui …, tetapi …). „nicht zusprechen“ justru menyangkal, jadi „doch“ tidak lagi bermakna. [1] „einer Prüfung standhalten“ (Dativ). „aushalten“ memakai Akkusativ. [2] „den Umgang zwischen Menschen ermöglichen“. „seitens“ = dari pihak.",
  ),
  luecke(
    3,
    T_HOEFLICHKEIT,
    2,
    "Man hat die Höflichkeit nicht zu Unrecht als Schmiermittel des Zusammenlebens bezeichnet: Sie verhindert, dass jede Meinungsverschiedenheit sogleich in offene Feindseligkeit [0]. Wer seinem Gegenüber den Vortritt lässt, obwohl er es eilig hat, [1] damit keine Gesinnung, sondern erkennt eine Regel an, von der beide profitieren. Gerade weil sie von den Gefühlen absieht, ist die Höflichkeit [2] demokratisch: Sie schuldet jedem dasselbe, ob man ihn schätzt oder nicht.",
    [
      ["ausartet", "entartet", "abartet", "ausfällt"],
      ["bekundet", "beurkundet", "bekommt", "bewirkt"],
      ["zutiefst", "zuunterst", "zusehends", "zutage"],
    ],
    "[0] „in etwas ausarten“ = memburuk menjadi. [1] „eine Gesinnung bekunden“ = menyatakan sikap batin. „beurkunden“ = mengesahkan dengan akta. [2] „zutiefst“ = sangat, secara mendasar. „zusehends“ = makin terlihat (perubahan), „zutage“ hanya dalam „zutage treten/fördern“.",
  ),
  luecke(
    3,
    T_HOEFLICHKEIT,
    3,
    "Nicht selten entpuppt sich die vielgepriesene Offenheit [0] besehen als bloße Bequemlichkeit. Wer jedem ungefragt seine Meinung ins Gesicht sagt, erspart sich die Mühe, Rücksicht zu nehmen, und verbucht dies obendrein als Charakterstärke. Insofern ließe sich die Höflichkeit geradezu als Form der Aufmerksamkeit [1]: Sie verlangt, sich in den anderen hineinzuversetzen, [2] man den Mund aufmacht.",
    [
      ["bei Licht", "im Lichte", "ans Licht", "zu Licht"],
      ["begreifen", "ergreifen", "angreifen", "zugreifen"],
      ["bevor", "nachdem", "obwohl", "indem"],
    ],
    "[0] Ungkapan tetap „bei Licht besehen“ = bila dicermati baik-baik. „ans Licht“ dipakai dengan „kommen/bringen“. [1] „etwas als etwas begreifen“ = memahami sebagai. [2] „bevor“: menempatkan diri pada posisi orang lain dulu, baru bicara. „indem“ (dengan cara), „nachdem“ (setelah) dan „obwohl“ (meskipun) tidak sesuai logikanya.",
  ),
  // Tambahan: satu teks, tiap bagian naik satu tingkat (Dasar, Menengah, Mahir)
  luecke(
    1,
    T_VERGESSEN,
    1,
    "Das Vergessen gilt gemeinhin als Makel, als Versagen eines Gedächtnisses, das seinen Pflichten nicht ordnungsgemäß [0]. Wer einen Termin versäumt oder den Namen eines Bekannten nicht mehr parat hat, entschuldigt sich, als habe er sich etwas zuschulden kommen lassen. Die Hirnforschung zeichnet [1] ein deutlich freundlicheres Bild. Ein Gedächtnis, das jede Einzelheit aufbewahrte, wäre nicht etwa leistungsfähiger, sondern hoffnungslos [2]: Es könnte das Wichtige vom Unwichtigen nicht mehr unterscheiden.",
    [
      ["nachkommt", "nachgibt", "nachsieht", "nachstellt"],
      ["indes", "folglich", "mithin", "demnach"],
      ["überfordert", "überholt", "übertrieben", "überlegen"],
    ],
    "[0] „einer Pflicht nachkommen“ = memenuhi kewajiban. „nachgeben“ = mengalah, „nachsehen“ = memeriksa atau memaafkan. [1] „indes“ = namun; ilmu otak memberi gambaran yang berlawanan dengan anggapan umum. „folglich“, „mithin“ dan „demnach“ menyatakan kesimpulan. [2] Ingatan yang menyimpan segalanya akan „überfordert“ (kewalahan), sehingga tidak bisa memilah yang penting. „überlegen“ (lebih unggul) justru dibantah oleh „nicht etwa leistungsfähiger“.",
  ),
  luecke(
    2,
    T_VERGESSEN,
    2,
    "Tatsächlich ist das Vergessen kein bloßes Verblassen, sondern zu einem guten Teil ein aktiver Vorgang. Das Gehirn baut Verbindungen, die nicht mehr [0] werden, gezielt ab und schafft so Raum für Neues. Wer nach einem Umzug seine alte Telefonnummer nicht mehr weiß, hat sie nicht etwa verloren, sondern gewissermaßen [1] der neuen aufgegeben. Insofern ist es [2] irreführend, das Gedächtnis mit einem Archiv zu vergleichen, in dem die Akten bloß verstauben.",
    [
      ["beansprucht", "beantragt", "beanstandet", "beauftragt"],
      ["zugunsten", "ungeachtet", "infolge", "mangels"],
      ["durchaus", "keineswegs", "kaum", "schwerlich"],
    ],
    "[0] „beansprucht werden“ = dipakai, dibebani. „beantragt“ (diajukan), „beanstandet“ (dikeluhkan) dan „beauftragt“ (ditugasi) tidak cocok untuk sambungan saraf. [1] „zugunsten + Genitiv“ = demi kepentingan; nomor lama dilepas demi nomor baru. Ketiga preposisi Genitiv lain bermakna „tanpa menghiraukan“, „akibat“ dan „karena tidak ada“. [2] „Insofern“ menarik kesimpulan dari kalimat sebelumnya: perbandingan dengan arsip „durchaus irreführend“. „keineswegs“, „kaum“ dan „schwerlich“ membalik maknanya.",
  ),
  luecke(
    3,
    T_VERGESSEN,
    3,
    "Daraus nun eine Apologie der Vergesslichkeit abzuleiten, hieße freilich, das Kind mit dem Bade [0]. Es gibt ein Vergessen, das entlastet, und eines, das [1] Substanz geht, wie jeder weiß, der einen Angehörigen mit Demenz begleitet hat. Auch kollektiv ist das Vergessen nicht per se heilsam: Was eine Gesellschaft dem Vergessen [2], entscheidet mit darüber, welche Lehren sie aus ihrer Geschichte zu ziehen vermag.",
    [
      ["auszuschütten", "auszugießen", "auszuspülen", "auszuleeren"],
      ["an die", "auf die", "um die", "in die"],
      ["preisgibt", "beimisst", "zuschreibt", "abverlangt"],
    ],
    "[0] Idiom tetap „das Kind mit dem Bade ausschütten“ = membuang yang baik bersama yang buruk; kata kerjanya tidak bisa diganti sinonim. [1] „an die Substanz gehen“ = menggerogoti hal yang paling mendasar. [2] „etwas dem Vergessen preisgeben“ = membiarkan sesuatu terlupakan. „beimessen“ dipakai untuk „Bedeutung beimessen“, „abverlangen“ = menuntut dari seseorang.",
  ),
];

// ----- Teil 2: menyisipkan kalimat ke dalam teks -----

const textVorsaetze =
  "Gute Vorsätze, alte Gewohnheiten\nZu Jahresbeginn nehmen sich viele Menschen vor, mehr Sport zu treiben, gesünder zu essen oder weniger Zeit am Bildschirm zu verbringen. (1) Woran liegt das? Gewohnheiten sind Handlungen, die wir so oft wiederholt haben, dass sie gleichsam automatisch ablaufen. Das spart dem Gehirn Energie, macht es aber auch schwer, eingeschliffene Muster zu verändern. (2) Wer etwa abends regelmäßig vor dem Fernseher Süßigkeiten isst, reagiert auf den Reiz »Sofa« beinahe zwangsläufig mit dem Griff in die Schublade.\nFachleute raten deshalb, nicht allein auf Willenskraft zu setzen. Erfolgversprechender sei es, die Umgebung so zu gestalten, dass das erwünschte Verhalten leichtfällt und das unerwünschte mühsam wird. (3) Zudem empfiehlt es sich, mit kleinen Schritten zu beginnen. Fünf Minuten Bewegung täglich lassen sich leichter durchhalten als ein ehrgeiziger Trainingsplan, der nach zwei Wochen in der Schublade verschwindet.";
const saetzeVorsaetze = [
  "a) Viele dieser Vorsätze sind allerdings schon nach wenigen Wochen wieder vergessen.",
  "b) Hinzu kommt, dass Gewohnheiten oft an bestimmte Auslöser gekoppelt sind.",
  "c) Wer die Laufschuhe abends neben das Bett stellt, wird morgens eher an den Lauf erinnert als jemand, der sie erst im Keller suchen muss.",
  "d) Deshalb gelingt es den meisten Menschen mühelos, ihre Vorsätze das ganze Jahr über einzuhalten.",
  "e) Diese Ergebnisse überraschten selbst die beteiligten Forscher.",
];

const textBibliothek =
  "Totgesagte leben länger\nAls das Internet seinen Siegeszug antrat, prophezeiten nicht wenige den öffentlichen Bibliotheken ein baldiges Ende. Wozu sollte man noch in ein Gebäude gehen, um Informationen zu suchen, die sich bequem vom Sofa aus abrufen ließen? (1) Zwar wird dort nach wie vor ausgeliehen, doch hat sich das Selbstverständnis vieler Häuser grundlegend gewandelt.\nViele Bibliotheken verstehen sich als sogenannte dritte Orte, also als Räume neben Wohnung und Arbeitsplatz, in denen man sich aufhalten kann, ohne etwas kaufen zu müssen. (2) Schülerinnen und Schüler machen hier Hausaufgaben, Rentner lesen Zeitung, Neuankömmlinge üben in Sprachcafés Deutsch, und in manchen Häusern lassen sich sogar Nähmaschinen oder 3D-Drucker ausleihen.\nNicht alle sehen diese Entwicklung mit ungeteilter Freude. (3) Die Verantwortlichen halten dagegen, Bibliotheken hätten schon immer auf die Bedürfnisse ihrer Zeit reagiert und blieben sich gerade darin treu.";
const saetzeBibliothek = [
  "a) Eingetreten ist diese Prophezeiung jedoch nicht, zumindest nicht in der vorhergesagten Form.",
  "b) Entsprechend vielfältig ist das Publikum, das sich in den Räumen einfindet.",
  "c) Manche Kritiker befürchten, das Buch gerate über all den Veranstaltungen und Geräten ins Hintertreffen.",
  "d) Die Ausleihe von Büchern wurde daraufhin in den meisten Häusern vollständig eingestellt.",
  "e) Ruhe ist in den Lesesälen deshalb oberstes Gebot; Gespräche sind nur im Foyer erlaubt.",
];

const textKennzahlen =
  "Was sich nicht messen lässt\nKaum eine Institution kommt ohne Kennzahlen aus. Krankenhäuser werden nach Fallzahlen beurteilt, Hochschulen nach eingeworbenen Drittmitteln und Publikationen, Schulen nach Prüfungsergebnissen. Dahinter steht ein durchaus ehrenwertes Anliegen: Leistung soll transparent und vergleichbar werden, statt im Ermessen Einzelner zu verschwinden. (1)\nProblematisch wird es indes, sobald eine Kennzahl nicht mehr bloß beschreibt, sondern belohnt. In der Ökonomie kursiert hierfür eine bekannte Faustregel, der zufolge ein Maß, das zum Ziel erhoben wird, aufhört, ein gutes Maß zu sein. (2) Eine Klinik, die nach der Zahl der Eingriffe bezahlt wird, operiert womöglich auch dort, wo Abwarten die klügere Wahl gewesen wäre; eine Forscherin, deren Laufbahn an der Zahl ihrer Aufsätze hängt, zerlegt ihre Ergebnisse in möglichst viele kleine Veröffentlichungen.\nDaraus folgt freilich nicht, man solle auf Kennzahlen gänzlich verzichten. (3) Wer dagegen jede Zahl für die Sache selbst hält, verwechselt das Thermometer mit dem Wetter.";
const saetzeKennzahlen = [
  "a) Wer wollte schon ernsthaft dafür plädieren, öffentliche Mittel nach Gutdünken und ohne jede Rechenschaft zu vergeben?",
  "b) Denn wer weiß, woran er gemessen wird, richtet sein Handeln über kurz oder lang an der Messgröße aus und nicht mehr an dem Zweck, dem sie dienen sollte.",
  "c) Entscheidend ist vielmehr, sie als Indizien zu lesen, die der Deutung bedürfen, und nicht als Urteile, die keiner Begründung mehr bedürfen.",
  "d) Kennzahlen sind demnach grundsätzlich ungeeignet, irgendetwas über die Qualität einer Arbeit auszusagen.",
  "e) Insofern hat sich die Einführung von Kennzahlen als voller Erfolg erwiesen, den niemand mehr ernsthaft bestreitet.",
];

const textSchallplatte =
  "Die Rückkehr der Schallplatte\nTotgesagt war sie schon mehrfach: erst durch die CD, dann durch die MP3-Datei und schließlich durch die Streamingdienste, die nahezu die gesamte Musikgeschichte für eine monatliche Gebühr verfügbar machen. Umso erstaunlicher ist es, dass die Schallplatte seit einigen Jahren wieder steigende Verkaufszahlen verzeichnet. (1) Viele der Käuferinnen und Käufer sind zudem jünger als das Medium, das sie für sich entdecken.\nWorin liegt der Reiz? Mit dem besseren Klang allein lässt sich der Boom kaum erklären, zumal Fachleute darüber seit Jahrzehnten uneins sind. (2) Wer eine Platte auflegt, entscheidet sich für ein Album als Ganzes, hört eine Seite in der vorgesehenen Reihenfolge und muss nach zwanzig Minuten aufstehen, um sie umzudrehen. Was nach Umständlichkeit klingt, wird von vielen gerade als Gewinn erlebt: als bewusste Unterbrechung eines Alltags, in dem Musik meist nebenbei läuft.\nFreilich hat die Nostalgie ihre Kehrseite. Die Presswerke sind vielerorts überlastet, Neuerscheinungen kommen mit monatelanger Verspätung in die Läden, und die Preise sind kräftig gestiegen. (3) So bleibt die Platte, was sie in ihren Anfängen schon einmal war: ein Liebhaberstück für jene, die es sich leisten können.";
const saetzeSchallplatte = [
  "a) Zwar macht der Umsatz mit Vinyl nach wie vor nur einen kleinen Teil des gesamten Musikmarkts aus, doch die Richtung ist eindeutig.",
  "b) Überzeugender ist der Hinweis auf das Ritual, das mit dem Hören verbunden ist.",
  "c) Ein Album, das vor zwanzig Jahren für einen schmalen Betrag zu haben war, kostet heute nicht selten so viel wie mehrere Monate Streaming.",
  "d) Die Streamingdienste haben ihre Preise daraufhin spürbar gesenkt, um die abgewanderte Kundschaft zurückzugewinnen.",
  "e) Die meisten Käufer hören ihre Platten allerdings nie an, sondern stellen sie lediglich als Dekoration ins Regal.",
];

const lesen2: Question[] = [
  // Dasar
  einfuegen(1, textVorsaetze, saetzeVorsaetze, 1, "a", "Kalimat a menjelaskan bahwa niat itu cepat dilupakan, lalu „Woran liegt das?“ menanyakan penyebabnya. Kalimat d bertentangan dengan seluruh teks yang membahas sulitnya mengubah kebiasaan."),
  einfuegen(1, textVorsaetze, saetzeVorsaetze, 2, "b", "„Hinzu kommt“ menambah alasan kedua, dan kalimat berikutnya („Wer etwa …“) memberi contoh pemicu (Auslöser): sofa memicu camilan. Kalimat e merujuk pada „Ergebnisse“ yang tidak pernah disebut."),
  einfuegen(1, textVorsaetze, saetzeVorsaetze, 3, "c", "Kalimat c adalah contoh konkret „die Umgebung so gestalten, dass das erwünschte Verhalten leichtfällt“: sepatu lari diletakkan di samping tempat tidur."),
  // Menengah
  einfuegen(2, textBibliothek, saetzeBibliothek, 1, "a", "Ramalan tentang akhir perpustakaan ternyata tidak terjadi, lalu „Zwar wird dort nach wie vor ausgeliehen“ melanjutkannya. Kalimat d bertentangan dengan „nach wie vor ausgeliehen“."),
  einfuegen(2, textBibliothek, saetzeBibliothek, 2, "b", "„Entsprechend vielfältig ist das Publikum“ disusul daftar pengunjung (pelajar, pensiunan, pendatang baru). Kalimat e tidak cocok karena di Sprachcafés (pertemuan untuk bercakap-cakap) orang justru berbicara, dan „deshalb“ tidak punya alasan di kalimat sebelumnya."),
  einfuegen(2, textBibliothek, saetzeBibliothek, 3, "c", "Setelah „Nicht alle sehen diese Entwicklung mit ungeteilter Freude“ dibutuhkan isi kritiknya, dan „Die Verantwortlichen halten dagegen“ menjawab kritik itu."),
  // Mahir
  einfuegen(3, textKennzahlen, saetzeKennzahlen, 1, "a", "Pertanyaan retoris a menguatkan „ehrenwertes Anliegen“: tidak ada yang ingin dana publik dibagi sesuka hati. Kalimat e tidak mungkin karena paragraf berikutnya justru mengkritik („Problematisch wird es indes“)."),
  einfuegen(3, textKennzahlen, saetzeKennzahlen, 2, "b", "Kalimat b menjelaskan mekanisme kaidah tadi (orang mengejar angka, bukan tujuan), lalu contoh klinik dan peneliti menggambarkannya."),
  einfuegen(3, textKennzahlen, saetzeKennzahlen, 3, "c", "Penulis menolak meninggalkan angka sama sekali, maka dibutuhkan jalan tengah: angka sebagai petunjuk yang perlu ditafsirkan. Kalimat d bertentangan dengan „Daraus folgt freilich nicht, man solle … verzichten“."),
  // Tambahan: satu teks, celah dari Dasar ke Mahir
  einfuegen(1, textSchallplatte, saetzeSchallplatte, 1, "a", "Setelah „steigende Verkaufszahlen“ kalimat a membatasinya (pangsa pasar masih kecil) sekaligus menegaskan arahnya, lalu „zudem“ menambah fakta lain tentang pembeli. Kalimat e bertentangan dengan paragraf kedua yang menggambarkan ritual mendengarkan."),
  einfuegen(2, textSchallplatte, saetzeSchallplatte, 3, "c", "Sesudah „die Preise sind kräftig gestiegen“ dibutuhkan contoh kenaikan harga, dan kesimpulan „für jene, die es sich leisten können“ bertumpu pada contoh itu. Kalimat d tidak didukung teks dan tidak berkaitan dengan pabrik piringan yang kewalahan."),
  einfuegen(3, textSchallplatte, saetzeSchallplatte, 2, "b", "„Überzeugender“ mengontraskan penjelasan kedua dengan penjelasan lewat kualitas suara yang baru saja ditolak („kaum erklären“). Kalimat sesudahnya („Wer eine Platte auflegt …“) lalu merinci ritual tersebut."),
];

// ----- Teil 3: pemahaman teks panjang, a/b/c -----

const textHandschrift =
  "Mit der Hand denken\nIn vielen Schulen wird darüber gestritten, wie viel Zeit noch auf das Schreiben mit der Hand verwendet werden soll. Schließlich, so argumentieren manche, würden Texte im Berufsleben ohnehin fast ausschließlich getippt. Warum also Kinder mühsam Schleifen und Bögen üben lassen, wenn die Tastatur schneller ans Ziel führt?\nGegen diese Sichtweise wenden Lernforscher ein, dass das Schreiben mit der Hand mehr ist als eine veraltete Technik zur Textproduktion. Wer von Hand mitschreibt, kann nicht jedes Wort festhalten und ist daher gezwungen, das Gehörte zu verdichten, also schon während des Zuhörens zu entscheiden, was wesentlich ist. Mehrere Untersuchungen deuten darauf hin, dass sich Studierende Inhalte, die sie auf diese Weise notiert hatten, besser einprägten als Kommilitonen, die nahezu wortwörtlich am Laptop mitgetippt hatten.\nFreilich lässt sich daraus kein Generalverdikt gegen die Tastatur ableiten. Für Menschen mit motorischen Beeinträchtigungen etwa ist sie ein unschätzbares Hilfsmittel, und beim Überarbeiten längerer Texte ist der Computer kaum zu schlagen. Die Frage sei daher nicht, ob, sondern wofür man welches Werkzeug einsetze, betont eine Grundschulpädagogin. Sie plädiert dafür, die Handschrift nicht als Selbstzweck zu pflegen, sondern als Werkzeug des Denkens.";
const textRuine =
  "Vom Reiz der Ruine\nWarum zieht es Menschen zu Orten, an denen etwas zerfallen ist? Verlassene Fabrikhallen, überwucherte Bahnhöfe und eingestürzte Klostermauern üben eine Anziehungskraft aus, die sich mit bloßem historischem Interesse kaum erklären lässt. Schon die Maler der Romantik stellten Ruinen mit Vorliebe in Mondlicht und Nebel dar, und manche Fürsten ließen sich in ihren Parks eigens künstliche Ruinen errichten – Verfall als Kulisse, gewissermaßen auf Bestellung.\nEine naheliegende Deutung lautet, die Ruine halte dem Betrachter die eigene Vergänglichkeit vor Augen und erlaube es ihm zugleich, diese aus sicherer Distanz zu betrachten. Man erschauert, bleibt aber unversehrt. Doch das allein erklärt den Reiz nicht. Die Ruine ist auch ein Ort der Unbestimmtheit: Weil das Ganze fehlt, ist die Fantasie gefordert, es zu ergänzen. Ein vollständig erhaltenes Schloss sagt dem Besucher, was er zu sehen hat; die Ruine lässt ihm Raum.\nNicht ohne Ironie ist, dass gerade diese Offenheit durch ihre Beliebtheit bedroht wird. Wo einst Moos und Brombeeren wucherten, weisen nun Infotafeln den Weg, Geländer sichern die Mauerkronen, und ein Kiosk verkauft Postkarten mit jenem stimmungsvollen Morgennebel, der sich zu den Öffnungszeiten leider nur selten einstellt. Die Ruine, einmal zum Ausflugsziel geadelt, verliert, was sie anziehend machte. Sie wird zum Museum ihrer selbst.";
const textNachbar =
  "Der Nachbar\nHerr Albrecht aus dem dritten Stock gehörte zu jenen Menschen, die ihre Hilfsbereitschaft wie ein Ordensband trugen. Kein Paket, das er nicht angenommen, keine Topfpflanze, die er während unseres Urlaubs nicht gegossen hätte – und keine dieser Gefälligkeiten, die er nicht bei nächster Gelegenheit im Treppenhaus erwähnte, laut genug, dass auch die Mieter im Erdgeschoss davon erfuhren. Man war ihm dankbar, gewiss. Man war ihm sogar so dankbar, dass man nach einer Weile begann, Pakete lieber in die Postfiliale umleiten zu lassen.\nMeine Mutter, die in allem das Gute zu sehen pflegte, behauptete, er sei nicht aufdringlich, sondern einsam. Mein Vater meinte, das eine schließe das andere nicht aus. Ich selbst war damals zwölf und fand, dass ein Mensch, der so viel half, eigentlich glücklicher aussehen müsste.\nErst Jahre später, als ich nach dem Tod meiner Eltern die Wohnung auflöste, stand er wieder vor der Tür. Er sei, sagte er, nur gekommen, um zu fragen, ob er die Geranien vom Balkon haben dürfe; die würden ja sonst eingehen. Er trug sie einzeln die Treppe hinauf, jede mit beiden Händen, als fürchte er, sie könnten ihm im letzten Moment noch genommen werden. Erwähnt hat er diese Gefälligkeit nie.";
const textSterne =
  "Fünf Sterne für alles\nEs gibt kaum noch etwas, das wir nicht bewerten dürfen – oder sollen. Kaum hat man ein Paket entgegengenommen, eine Taxifahrt beendet oder beim Zahnarzt den Mund wieder geschlossen, fragt eine freundliche Nachricht, wie zufrieden man gewesen sei. Die Idee dahinter ist bestechend: Wo Kunden ihre Erfahrungen teilen, soll sich Qualität durchsetzen und Nachlässigkeit rächen. Der Markt, so die Verheißung, werde gewissermaßen demokratisiert.\nDie Praxis sieht nüchterner aus. Da eine Bewertung von vier Sternen auf vielen Plattformen bereits als Warnsignal gilt, vergeben die meisten Nutzer aus Höflichkeit oder Mitleid die Höchstnote, sofern nicht etwas gründlich schiefgegangen ist. Die Skala, die doch differenzieren sollte, schrumpft so faktisch auf zwei Werte: fünf Sterne oder Empörung. Wer wissen will, wie gut ein Restaurant tatsächlich ist, liest deshalb längst nicht mehr die Durchschnittsnote, sondern die Verrisse, und zwar in der Hoffnung, aus ihnen herauszulesen, ob ihr Verfasser ein Querulant war.\nAm schwersten wiegt indes, was das System mit jenen macht, die bewertet werden. Für einen Fahrer, dessen Auftragslage von einem Durchschnitt knapp unter fünf abhängt, wird jede Fahrt zur Prüfung, jede Laune des Fahrgasts zum Risiko. Die Bewertung, die Machtgefälle hätte ausgleichen sollen, schafft ein neues: Der Kunde wird zum Vorgesetzten auf Zeit, nur dass er für sein Urteil niemandem Rechenschaft schuldet.";

const lesen3: Question[] = [
  // Dasar
  choose(L3, 1, { passage: textHandschrift }, "Warum kann Mitschreiben mit der Hand laut Text das Lernen fördern?", ["Man muss das Gehörte schon beim Notieren auswählen und verdichten.", "Handschriftliche Notizen lassen sich später leichter lesen.", "Mit der Hand kann man mehr Wörter festhalten als am Laptop."], "Karena tidak bisa mencatat setiap kata, penulis tangan „gezwungen, das Gehörte zu verdichten“ dan memilih yang penting. Justru dengan laptop orang mencatat hampir kata per kata."),
  choose(L3, 1, { passage: textHandschrift }, "Wie äußert sich der Text über die Tastatur?", ["Sie hat in bestimmten Bereichen klare Vorzüge.", "Sie sollte aus dem Unterricht verbannt werden.", "Sie ist der Handschrift in jeder Hinsicht überlegen."], "„kein Generalverdikt“: papan ketik sangat berguna bagi penyandang gangguan motorik dan untuk menyunting teks panjang. Teks tidak menolak maupun memuja papan ketik secara mutlak."),
  choose(L3, 1, { passage: textHandschrift }, "Wofür plädiert die Grundschulpädagogin?", ["die Handschrift gezielt als Mittel zum Denken einzusetzen", "mehr Zeit für Übungen in Schönschrift vorzusehen", "Computer erst in höheren Klassen zu verwenden"], "Ia ingin tulisan tangan dipelihara „nicht als Selbstzweck …, sondern als Werkzeug des Denkens“. Latihan menulis indah justru adalah „Selbstzweck“ yang ia tolak."),
  // Menengah
  choose(L3, 2, { passage: textRuine }, "Was zeigen die künstlichen Ruinen in fürstlichen Parks?", ["Verfall wurde bewusst als ästhetische Wirkung inszeniert.", "Die Fürsten wollten an zerstörte Klöster erinnern.", "Die Maler der Romantik entwarfen die Parkanlagen."], "„Verfall als Kulisse, gewissermaßen auf Bestellung“: keruntuhan dibangun sengaja demi suasana. Teks tidak menyebut tujuan mengenang biara atau pelukis sebagai perancang taman."),
  choose(L3, 2, { passage: textRuine }, "Welchen weiteren Grund für den Reiz der Ruine nennt der Autor?", ["Weil sie unvollständig ist, regt sie die Fantasie an.", "Sie ist sicherer als ein bewohntes Schloss.", "Sie vermittelt genaueres historisches Wissen als ein erhaltenes Gebäude."], "„Weil das Ganze fehlt, ist die Fantasie gefordert, es zu ergänzen.“ Rasa aman hanya ada pada tafsiran pertama (melihat kefanaan dari jarak aman), bukan soal bangunan yang lebih aman."),
  choose(L3, 2, { passage: textRuine }, "Welche Funktion hat die Bemerkung über den Morgennebel auf den Postkarten?", ["Sie macht ironisch deutlich, dass die vermarktete Stimmung mit dem Besuch wenig zu tun hat.", "Sie empfiehlt, die Ruine möglichst früh am Morgen zu besuchen.", "Sie kritisiert, dass die Postkarten am Kiosk zu teuer sind."], "Kabut pagi yang dijual di kartu pos „sich zu den Öffnungszeiten leider nur selten einstellt“: suasana romantis itu hanya jadi barang dagangan. Ini ironi, bukan saran berkunjung."),
  // Mahir
  choose(L3, 3, { passage: textNachbar }, "Was deutet der Satz über das Umleiten der Pakete an?", ["Die Nachbarn versuchten, Herrn Albrechts Hilfe zu umgehen.", "Die Nachbarn wollten Herrn Albrecht aus Dankbarkeit Arbeit ersparen.", "Die Post stellte im Haus keine Pakete mehr zu."], "Ironi: „so dankbar, dass …“ sebenarnya berarti para tetangga menghindari bantuannya, karena ia selalu menyiarkan setiap kebaikannya di tangga. Membaca kalimat itu secara harfiah melewatkan ironinya."),
  choose(L3, 3, { passage: textNachbar }, "Wie ist die Bemerkung des Vaters zu verstehen?", ["Herr Albrecht kann zugleich einsam und aufdringlich sein.", "Die Mutter hat mit ihrer Einschätzung völlig recht.", "Herr Albrecht ist weder einsam noch aufdringlich."], "Ibu berkata ia „nicht aufdringlich, sondern einsam“. Ayah menjawab „das eine schließe das andere nicht aus“ (Konjunktiv I, kalimat tak langsung): keduanya bisa benar sekaligus."),
  choose(L3, 3, { passage: textNachbar }, "Welche Bedeutung hat die Schlussszene?", ["Seine Hilfe erscheint zum ersten Mal frei von dem Wunsch, bemerkt zu werden.", "Er nutzt den Todesfall, um sich wieder ins Gespräch zu bringen.", "Er will die Geranien verkaufen, um die Ich-Figur zu unterstützen."], "Kalimat terakhir „Erwähnt hat er diese Gefälligkeit nie“ berlawanan dengan kebiasaannya dulu. Cara ia membawa bunga „mit beiden Händen“ menunjukkan kesepian dan kepedulian, bukan pamer."),
  // Tambahan: satu teks, pertanyaan dari Dasar ke Mahir
  choose(L3, 1, { passage: textSterne }, "Welche Erwartung war ursprünglich mit Bewertungssystemen verbunden?", ["Gute Leistungen sollten sich durchsetzen und Nachlässigkeit Folgen haben.", "Unternehmen sollten ihre Kundschaft besser überwachen können.", "Kunden sollten für ihre Bewertungen bezahlt werden."], "„Wo Kunden ihre Erfahrungen teilen, soll sich Qualität durchsetzen und Nachlässigkeit rächen.“ Pengawasan pelanggan atau imbalan tidak disebut."),
  choose(L3, 2, { passage: textSterne }, "Was meint der Autor damit, dass die Skala »auf zwei Werte« schrumpfe?", ["Fast alle vergeben die Höchstnote, und nur bei groben Mängeln wird negativ geurteilt.", "Die Plattformen haben die Zahl der Sterne offiziell verringert.", "Nutzer können technisch nur noch zwischen »gut« und »schlecht« wählen."], "Empat bintang sudah dianggap tanda bahaya, jadi orang memberi nilai tertinggi kecuali ada yang „gründlich schiefgegangen“. Skala itu „faktisch“ menyusut, bukan secara resmi atau teknis."),
  choose(L3, 3, { passage: textSterne }, "Welche Kritik äußert der Autor im letzten Absatz?", ["Die Bewertung schafft eine neue Abhängigkeit, ohne dass die Urteilenden Verantwortung tragen.", "Fahrer bewerten ihre Fahrgäste ungerecht streng.", "Bewertungen haben das Machtgefälle zwischen Kunden und Anbietern erfolgreich ausgeglichen."], "Penilaian yang „hätte ausgleichen sollen“ (Konjunktiv II: seharusnya, tetapi tidak) justru menciptakan ketimpangan baru: pelanggan menjadi „Vorgesetzter auf Zeit“ yang „niemandem Rechenschaft schuldet“."),
].map((q) => ({ ...q, prompt: `Lesen Sie den Text. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 4: pendapat, mencocokkan pernyataan dengan tepat satu teks -----

const meinungMuseum =
  "Thema: Sollten Museen auf Eintrittsgeld verzichten?\na) Ines, Museumsdirektorin: »Freier Eintritt klingt verlockend. Aber wer bisher nicht ins Museum gegangen ist, bleibt meist nicht wegen zwölf Euro weg, sondern weil er glaubt, dort nichts verloren zu haben. Wenn wir neue Besuchergruppen gewinnen wollen, müssen wir auf die Menschen zugehen, etwa mit Veranstaltungen in den Stadtteilen. Und die fehlenden Einnahmen müsste ohnehin jemand ausgleichen.«\nb) Farid, Lehrer: »Mit meinen Klassen besuche ich regelmäßig Ausstellungen, und für Schulgruppen ist der Eintritt bei uns bereits frei. Ärgerlich finde ich etwas anderes. Viele Häuser bieten Führungen für Klassen nur zu festen Zeiten an, und die sind oft auf Monate ausgebucht. Hier müssten die Museen deutlich flexibler werden.«\nc) Gerda, Rentnerin: »Ich gehe gern ins Museum, aber bei jedem Besuch den vollen Preis zu zahlen, kann ich mir nicht oft leisten. Eine günstige Jahreskarte wäre für mich die ideale Lösung. Dann würde ich auch einmal nur für eine halbe Stunde hineingehen, um mir ein einziges Bild anzusehen.«\nd) Paul, Hotelier: »In unsere Stadt kommen viele Besucher von weit her, und die zahlen den Eintritt gern, das gehört zum Urlaub dazu. Die Einheimischen dagegen sollten die Sammlungen, die ja mit ihren Steuern unterhalten werden, kostenlos besuchen dürfen. Das wäre nur gerecht.«\ne) Svenja, Kunststudentin: »Ich war einmal an einem Tag mit freiem Eintritt in einer großen Ausstellung, und ehrlich gesagt war das kein Vergnügen. Man wird vor den Bildern von der Menge weitergeschoben und sieht vor lauter Köpfen kaum etwas. Wären alle Häuser dauerhaft kostenlos, hätten wir diese Zustände jeden Tag.«";
const namenMuseum = ["a – Ines", "b – Farid", "c – Gerda", "d – Paul", "e – Svenja"];

const meinungErreichbarkeit =
  "Thema: Brauchen wir ein Recht auf Nichterreichbarkeit nach Feierabend?\na) Bernd, Personalleiter: »Unser Unternehmen arbeitet mit Teams auf drei Kontinenten. Ein starres Gesetz, das jede dienstliche Nachricht nach achtzehn Uhr untersagt, würde dieser Realität schlicht nicht gerecht. Sinnvoller finde ich es, wenn Belegschaft und Geschäftsleitung im eigenen Haus Regeln aushandeln, die zu den jeweiligen Abläufen passen.«\nb) Yasemin, Pflegekraft: »Bei uns ist die Rufbereitschaft klar geregelt und wird bezahlt. Was mich viel mehr belastet, sind die Nachrichten in der Gruppe der Kolleginnen, wer am Wochenende eine Schicht tauschen kann. Da antwortet man eben, weil man niemanden hängen lassen will.«\nc) Konrad, Arbeitspsychologe: »Für die Erholung ist nicht entscheidend, wie viele Nachrichten abends eingehen, sondern ob man glaubt, darauf reagieren zu müssen. Diese Erwartung entsteht vor allem durch das Verhalten der Vorgesetzten. Wer selbst um dreiundzwanzig Uhr Mails verschickt, braucht sich über eine erschöpfte Abteilung nicht zu wundern.«\nd) Mira, Übersetzerin: »Ich arbeite selbstständig, ein solches Recht würde für mich also ohnehin nicht gelten. Wenn ich auf eine Anfrage erst am nächsten Morgen antworte, hat der Kunde den Auftrag womöglich schon jemand anderem gegeben. Manchmal beneide ich Angestellte um diese Debatte.«\ne) Tobias, Gewerkschaftssekretär: »Freiwillige Selbstverpflichtungen der Unternehmen haben wenig gebracht. Deshalb fordern wir eine verbindliche gesetzliche Regelung, und zwar mit spürbaren Konsequenzen für Arbeitgeber, die dagegen verstoßen.«";
const namenErreichbarkeit = ["a – Bernd", "b – Yasemin", "c – Konrad", "d – Mira", "e – Tobias"];

const meinungWerk =
  "Thema: Lässt sich ein Werk von seinem Urheber trennen?\na) Henrike, Literaturkritikerin: »Ein gelungener Roman ist klüger als sein Verfasser – das ist keine Ausrede, sondern eine Erfahrung, die jeder ernsthafte Leser kennt. Gewiss, die Biografie kann eine Lektüre schärfen. Wer aber jedes Buch nur noch daraufhin abklopft, ob sein Autor ein anständiger Mensch war, liest nicht, sondern führt Akten.«\nb) Malte, Verleger: »Boykottaufrufe treffen selten den, auf den sie zielen. Leidtragende sind die Übersetzerinnen, die kleinen Buchhandlungen, mitunter auch die Angestellten im Verlag. Ich will damit nicht sagen, dass Verlage sich alles erlauben dürfen. Aber wer zum Boykott aufruft, sollte wissen, wen er tatsächlich trifft.«\nc) Ruth, Deutschlehrerin: »Im Unterricht kann ich die Lebensgeschichte eines Autors gar nicht ausblenden, die Jugendlichen fragen ohnehin danach. Ich greife solche Debatten deshalb gezielt auf: Woran messen wir einen Menschen, woran einen Text? Selten lässt sich so anschaulich üben, zwischen Urteil und Vorurteil zu unterscheiden.«\nd) Deniz, Schriftsteller: »Bei Verstorbenen ist die Frage eine rein ästhetische. Wer hingegen das Buch eines lebenden Autors kauft, finanziert ihn – das sollte man sich wenigstens klarmachen, bevor man sich auf die Autonomie der Kunst beruft. Ich selbst entscheide in solchen Fällen von Fall zu Fall, ohne daraus eine Regel für andere abzuleiten.«\ne) Clara, Philosophin: »Die Frage ist schief gestellt. Niemand hindert uns daran, ein Werk zu lesen, zu analysieren und zu bewundern. Etwas anderes ist es, seinen Urheber mit Preisen, Straßennamen oder Festakten zu ehren. Lektüre ist Auseinandersetzung, Ehrung ist ein Bekenntnis – wer beides vermengt, führt eine Scheindebatte.«";
const namenWerk = ["a – Henrike", "b – Malte", "c – Ruth", "d – Deniz", "e – Clara"];

const meinungKunstRaum =
  "Thema: Sollten Bürgerinnen und Bürger über Kunst im öffentlichen Raum mitbestimmen?\na) Johanna, Bildhauerin: »Hätte man über jede Skulptur, die heute als Wahrzeichen gilt, vorab abstimmen lassen, stünden die meisten nicht. Kunst, die niemandem wehtut, ist in der Regel auch niemandem im Gedächtnis geblieben. Beteiligung ist gut gemeint, sie läuft aber Gefahr, das Gefällige zu prämieren.«\nb) Wolfgang, Stadtrat: »Es geht um öffentliche Mittel, und dafür sind wir gewählt. Eine Fachjury berät uns, die Entscheidung aber trifft der Rat, und er muss sie vor den Wählern verantworten. Eine zusätzliche Abstimmung würde diese Verantwortung nur verwischen.«\nc) Selin, Kuratorin: »Mitbestimmung muss nicht heißen, dass am Ende per Mausklick zwischen drei Entwürfen gewählt wird. In unseren Projekten sprechen die Künstlerinnen schon in der Entwurfsphase mit den Menschen im Viertel, über die Geschichte des Ortes und über ihre Wünsche. Das Werk bleibt das der Künstlerin, aber es entsteht nicht im luftleeren Raum.«\nd) Ralf, Anwohner: »Vor unserem Haus steht seit drei Jahren ein rostiger Stahlklotz, der angeblich die Industriegeschichte des Viertels symbolisiert. Anfangs habe ich mich jeden Morgen darüber geärgert. Inzwischen klettern meine Enkel darauf herum, und ich würde ihn fast vermissen. Gefragt worden wäre ich trotzdem gern.«\ne) Miriam, Kunsthistorikerin: »Die Geschichte lehrt Demut. Viele Werke, die bei ihrer Aufstellung einen Sturm der Entrüstung auslösten, gelten heute als unverzichtbar. Ob ein Werk gelungen ist, erweist sich oft erst nach Jahrzehnten, also gerade nicht in dem Moment, in dem abgestimmt würde.«";
const namenKunstRaum = ["a – Johanna", "b – Wolfgang", "c – Selin", "d – Ralf", "e – Miriam"];

const lesen4: Question[] = [
  // Dasar
  passt(1, meinungMuseum, namenMuseum, "Jemand möchte Einheimische und auswärtige Gäste beim Eintritt unterschiedlich behandeln.", "d", "Paul: wisatawan membayar, penduduk lokal yang membiayai museum lewat pajak masuk gratis. Gerda juga bicara soal harga, tetapi mengusulkan kartu tahunan untuk semua."),
  passt(1, meinungMuseum, namenMuseum, "Jemand glaubt, dass der Preis nicht der Hauptgrund ist, warum manche Menschen Museen meiden.", "a", "Ines: orang tidak datang „nicht wegen zwölf Euro“, melainkan karena merasa tidak punya tempat di sana. Bagi Gerda, harga justru alasan utamanya."),
  passt(1, meinungMuseum, namenMuseum, "Jemand berichtet von einer unangenehmen Erfahrung mit großem Andrang.", "e", "Svenja pernah datang pada hari masuk gratis dan terdorong-dorong oleh kerumunan. Tidak ada orang lain yang bercerita tentang keramaian."),
  // Menengah
  passt(2, meinungErreichbarkeit, namenErreichbarkeit, "Jemand hält Absprachen innerhalb des Unternehmens für geeigneter als ein Gesetz.", "a", "Bernd menolak „ein starres Gesetz“ dan ingin aturan dirundingkan „im eigenen Haus“. Tobias justru menuntut undang-undang karena komitmen sukarela gagal."),
  passt(2, meinungErreichbarkeit, namenErreichbarkeit, "Jemand meint, dass Vorgesetzte durch ihr eigenes Verhalten den Maßstab setzen.", "c", "Konrad: harapan untuk selalu menjawab muncul terutama dari perilaku atasan yang mengirim surel pukul sebelas malam. Yasemin melihat tekanan datang dari rekan kerja, bukan atasan."),
  passt(2, meinungErreichbarkeit, namenErreichbarkeit, "Jemand wäre von der geforderten Regelung gar nicht betroffen.", "d", "Mira bekerja lepas, „ein solches Recht würde für mich also ohnehin nicht gelten“. Yasemin terdampak sebagai karyawan, hanya masalahnya lain."),
  // Mahir
  passt(3, meinungWerk, namenWerk, "Jemand macht die Antwort davon abhängig, ob der Urheber noch lebt.", "d", "Deniz membedakan pengarang yang sudah wafat (soal estetika semata) dan yang masih hidup (membeli bukunya berarti membiayainya)."),
  passt(3, meinungWerk, namenWerk, "Jemand hält es für entscheidend, zwischen der Beschäftigung mit einem Werk und der öffentlichen Ehrung seines Urhebers zu unterscheiden.", "e", "Clara: membaca dan mengagumi karya itu sah, tetapi memberi penghargaan kepada penciptanya adalah „ein Bekenntnis“. Henrike membedakan membaca dan menghakimi moral pengarang, bukan penghormatan publik."),
  passt(3, meinungWerk, namenWerk, "Jemand gibt zu bedenken, dass die Folgen eines Boykotts häufig Unbeteiligte treffen.", "b", "Malte: korban boikot adalah penerjemah, toko buku kecil, dan pegawai penerbit, bukan sasaran sebenarnya. Deniz membahas dampak pembelian bagi pengarang sendiri."),
  // Tambahan: satu tema, pernyataan dari Dasar ke Mahir
  passt(1, meinungKunstRaum, namenKunstRaum, "Jemand berichtet, dass sich seine Einstellung zu einem Kunstwerk im Lauf der Zeit gewandelt hat.", "d", "Ralf awalnya kesal setiap pagi, kini cucunya memanjat patung itu dan ia „würde ihn fast vermissen“. Miriam juga bicara soal penilaian yang berubah, tetapi secara umum dalam sejarah, bukan pengalaman pribadi."),
  passt(2, meinungKunstRaum, namenKunstRaum, "Jemand sieht die Entscheidung bei den gewählten Vertretern am richtigen Platz.", "b", "Wolfgang: dewan kota dipilih untuk mengelola dana publik dan harus mempertanggungjawabkannya; pemungutan suara tambahan hanya „diese Verantwortung nur verwischen“."),
  passt(3, meinungKunstRaum, namenKunstRaum, "Jemand plädiert für eine Beteiligung, die schon während der Entstehung eines Werks ansetzt, statt erst über fertige Entwürfe abstimmen zu lassen.", "c", "Selin menolak sekadar memilih „per Mausklick zwischen drei Entwürfen“; seniman sudah berbicara dengan warga „schon in der Entwurfsphase“. Johanna dan Miriam sama-sama skeptis terhadap pemungutan suara, tetapi tidak mengusulkan bentuk keterlibatan lain."),
];

// ================= HÖREN =================

// ----- Teil 1: teks pendek (pesan, pengumuman, komentar), melengkapi catatan -----

const notiz = (level: Lv, audio: string, note: string, opts: string[], explain: string): Question =>
  choose(H1, level, { audio }, `Hören Sie den kurzen Text. Ergänzen Sie die Notiz. ${note}`, opts, explain);

const hoeren1: Question[] = [
  // Dasar
  notiz(
    1,
    "Guten Tag, hier spricht Frau Wendt von der Hausverwaltung Kröger. Ich rufe an wegen der Sanierung der Wasserleitungen in Ihrem Haus. Anders als angekündigt beginnen die Arbeiten nicht am Montag, sondern erst am Mittwoch, weil der Installationsbetrieb kurzfristig Personal auf eine andere Baustelle abziehen musste. Das Wasser wird dann an drei aufeinanderfolgenden Tagen jeweils von acht bis sechzehn Uhr abgestellt. Im Hof steht in dieser Zeit ein Toilettenwagen bereit. Bei Rückfragen erreichen Sie mich vormittags unter der bekannten Nummer.",
    "Notiz zur Sanierung der Wasserleitungen. Grund für die Verschiebung … ?",
    ["Der Betrieb hat sein Personal kurzfristig anderswo eingesetzt.", "Ersatzteile wurden nicht rechtzeitig geliefert.", "Mehrere Mieter haben Einspruch erhoben."],
    "„weil der Installationsbetrieb kurzfristig Personal auf eine andere Baustelle abziehen musste“. Suku cadang atau keberatan penghuni tidak disebut.",
  ),
  notiz(
    1,
    "Und nun zur Kultur. Das Stadttheater muss die für Samstag geplante Premiere des Stücks »Die Erben« verschieben. Grund ist nicht, wie zunächst vermutet worden war, eine Erkrankung im Ensemble, sondern ein Defekt an der Drehbühne, der sich nicht rechtzeitig beheben lässt. Neuer Termin ist der Samstag in zwei Wochen. Bereits gekaufte Karten gelten für den neuen Termin, können aber auch bis Ende des Monats an der Theaterkasse zurückgegeben werden.",
    "Notiz zur verschobenen Premiere. Bereits gekaufte Karten … ?",
    ["gelten weiter oder werden bis Monatsende an der Kasse zurückgenommen", "verfallen, wenn man zum neuen Termin nicht kommen kann", "können nur online gegen andere Vorstellungen getauscht werden"],
    "Tiket berlaku untuk jadwal baru „können aber auch bis Ende des Monats an der Theaterkasse zurückgegeben werden“. Penukaran online tidak disebut.",
  ),
  notiz(
    1,
    "Frau: Ist die Präsentation für Donnerstag schon fertig? Mann: Fast. Aber Herr Lindner hat gestern noch angerufen. Der Kunde möchte statt der Zahlen aus dem letzten Quartal lieber eine Prognose für das kommende Jahr sehen. Frau: Oh nein, dann müssen wir ja alle Grafiken neu machen. Mann: Nicht alle. Die Übersicht am Anfang und die Zusammenfassung bleiben, wie sie sind. Nur der Mittelteil ändert sich. Frau: Gut, dann übernehme ich die Prognose, und du schickst Herrn Lindner bis morgen Mittag die neue Gliederung.",
    "Notiz zur Präsentation am Donnerstag. Zu ändern ist … ?",
    ["nur der Mittelteil, mit einer Prognose statt der Quartalszahlen", "jede einzelne Grafik der Präsentation", "die Übersicht am Anfang und die Zusammenfassung"],
    "Si perempuan mengira semua grafik harus diganti, tetapi si laki-laki meluruskan: „Nicht alle … Nur der Mittelteil ändert sich.“ Bagian awal dan ringkasan tetap.",
  ),
  // Menengah
  notiz(
    2,
    "Liebe Tagungsgäste, eine kurze organisatorische Mitteilung. Das Podium zur Zukunft der Lehrerbildung, ursprünglich für Saal B vorgesehen, findet wegen des großen Andrangs im Auditorium im Erdgeschoss statt. Die Workshops am Nachmittag bleiben in den angegebenen Räumen, beginnen aber eine Viertelstunde später, damit niemand das Ende des Podiums verpassen muss. Und noch eine Bitte. Wer sich für die Exkursion am Samstag angemeldet hat und doch nicht teilnehmen kann, möge sich bis heute Abend am Empfang abmelden, da es eine Warteliste gibt.",
    "Notiz zur Tagung. Workshops am Nachmittag … ?",
    ["in denselben Räumen, aber fünfzehn Minuten später", "im Auditorium im Erdgeschoss statt in Saal B", "fallen zugunsten des Podiums aus"],
    "Workshop tetap di ruangan semula tetapi mulai „eine Viertelstunde später“. Yang pindah ke auditorium adalah diskusi panel (Podium), bukan workshop.",
  ),
  notiz(
    2,
    "Wer von diesem Roman einen klassischen Kriminalfall erwartet, dürfte enttäuscht werden, doch das ist gewollt, denn darauf legt es die Autorin offenkundig gar nicht an. Wer der Täter ist, erfährt man bereits auf den ersten Seiten. Was folgt, ist das genaue Porträt eines Dorfes, das lieber schweigt, als sich zu erinnern. Gelegentlich verliert sich die Erzählung in Nebensträngen, die man getrost hätte streichen können. Doch die Sprache ist von einer Präzision, die man in diesem Genre selten findet.",
    "Notiz zur Buchkritik. Kritikpunkt der Rezension … ?",
    ["einige überflüssige Nebenhandlungen", "der zu früh verratene Täter", "eine ungenaue, umständliche Sprache"],
    "Kritiknya: alur sampingan „die man getrost hätte streichen können“. Pelaku yang terungkap di awal bukan kekurangan, karena penulis memang tidak berniat menulis kisah detektif biasa; bahasanya justru dipuji tepat.",
  ),
  notiz(
    2,
    "Hallo Jonas, hier ist Bettina. Kurz zu unserem Antrag. Die Frist ist, anders als wir gehofft hatten, nicht verlängert worden, wir müssen also bis Freitag einreichen. Das Budget habe ich überarbeitet. Die Reisekosten habe ich deutlich gekürzt, dafür ist jetzt eine halbe Stelle für eine Hilfskraft drin. Was noch fehlt, ist dein Abschnitt zum Forschungsstand. Wenn du ihn mir bis Mittwoch schickst, kann ich ihn noch gegenlesen. Ach, und bitte nicht über zehn Seiten kommen, sonst wird der Antrag gar nicht erst begutachtet.",
    "Notiz zum Förderantrag. Änderung im Budget … ?",
    ["weniger Reisekosten, dafür eine halbe Hilfskraftstelle", "mehr Reisekosten, dafür keine Hilfskraft", "keine Änderung, weil die Frist verlängert wurde"],
    "Biaya perjalanan „deutlich gekürzt“, sebagai gantinya ada setengah posisi asisten. Tenggat justru tidak diperpanjang.",
  ),
  // Mahir
  notiz(
    3,
    "Es ist schon bemerkenswert. Da beschließt der Stadtrat nach jahrelangem Ringen endlich ein Konzept für mehr Radwege, und kaum ist die Tinte trocken, wird eine Arbeitsgruppe eingesetzt, die prüfen soll, ob sich das Konzept überhaupt umsetzen lässt. Man hätte diese Frage, so behaupten böse Zungen jedenfalls, womöglich auch vor dem Beschluss klären können. Aber wer wollte schon kleinlich sein. Immerhin, das sei zugestanden, liegt nun ein Zeitplan vor. Ob er das Papier wert ist, auf dem er steht, wird sich zeigen.",
    "Notiz zum Radiokommentar. Haltung zum Vorgehen des Stadtrats … ?",
    ["spöttisch, weil die Machbarkeit erst nach dem Beschluss geprüft wird", "zufrieden, weil endlich ein verlässlicher Zeitplan vorliegt", "neutral, weil nur die Fakten wiedergegeben werden"],
    "Ironi: „Es ist schon bemerkenswert“, „wer wollte schon kleinlich sein“. Jadwal memang diakui („das sei zugestanden“), tetapi langsung diragukan („Ob er das Papier wert ist …“).",
  ),
  notiz(
    3,
    "Frau: Und, wie fandest du den Vortrag? Mann: Rhetorisch brillant, keine Frage. Frau: Aber? Mann: Na ja, er hat seine ganze These an zwei Fallbeispielen festgemacht, und ausgerechnet die passen ihm natürlich wunderbar ins Konzept. Frau: Das hat er doch am Ende selbst eingeräumt. Mann: Eingeräumt schon, aber eher so im Nebensatz, und dann ging es gleich weiter zur nächsten steilen These. Frau: Gut, ganz unrecht hast du nicht. Aber anregend war es trotzdem.",
    "Notiz zum Gespräch. Kritik des Mannes am Vortrag … ?",
    ["Die These stützt sich auf zu wenige, passend ausgewählte Beispiele.", "Der Redner hat langweilig und unsicher vorgetragen.", "Der Redner hat die Schwäche seiner Belege ganz verschwiegen."],
    "Hanya dua contoh kasus yang kebetulan cocok dengan konsepnya. Pembicara tidak diam sama sekali: kelemahannya „eingeräumt schon“, hanya sambil lalu. Gaya bicaranya justru dipuji „brillant“.",
  ),
  notiz(
    3,
    "Wie das Institut für Bodenforschung mitteilte, sei das neue Verfahren zur Bindung von Schadstoffen im Labor zwar erfolgreich erprobt worden, eine Übertragung auf landwirtschaftliche Flächen stehe jedoch noch aus. Mit belastbaren Ergebnissen aus Feldversuchen rechne man frühestens in einigen Jahren. Dass einzelne Medien bereits von einem Durchbruch sprächen, sei, so die Institutsleitung, zumindest verfrüht.",
    "Notiz zur Meldung. Stand des Verfahrens laut Institut … ?",
    ["im Labor erprobt, Feldversuche stehen noch aus", "auf Äckern bereits mit Erfolg eingesetzt", "vom Institut selbst als Durchbruch bezeichnet"],
    "Laporan memakai Konjunktiv I: „im Labor zwar erfolgreich erprobt …, eine Übertragung … stehe jedoch noch aus“. Sebutan „Durchbruch“ berasal dari media, dan institut menyebutnya „verfrüht“.",
  ),
  // Tambahan: Dasar, Menengah, Mahir
  notiz(
    1,
    "Liebe Bürgerinnen und Bürger, aufgrund einer Umstellung der Computersysteme bleibt das Bürgeramt am kommenden Montag und Dienstag geschlossen. Bereits vereinbarte Termine werden nicht automatisch verschoben; die Betroffenen werden gebeten, über das Online-Portal selbst einen neuen Termin zu buchen. Wer seinen Reisepass dringend für eine bevorstehende Reise benötigt, kann sich ausnahmsweise am Mittwoch ab sieben Uhr ohne Termin an Schalter drei wenden. Wir bitten um Ihr Verständnis.",
    "Notiz zur Schließung des Bürgeramts. Wer bereits einen Termin hatte, … ?",
    ["muss selbst online einen neuen Termin buchen", "erhält automatisch einen neuen Termin", "kann am Mittwoch ohne Termin an jeden Schalter kommen"],
    "Janji temu „werden nicht automatisch verschoben“; warga harus memesan sendiri lewat portal. Datang tanpa janji pada hari Rabu hanya untuk paspor yang mendesak, dan hanya di loket tiga.",
  ),
  notiz(
    2,
    "Die neue Ausstellung im Landesmuseum widmet sich der Geschichte des Salzes, und wer nun eine trockene Aneinanderreihung von Vitrinen befürchtet, wird angenehm überrascht. Die Kuratoren erzählen vom Salzhandel als einer Geschichte von Macht, Steuern und Aufständen, und zwar mit einer Anschaulichkeit, die auch Kinder fesselt. Weniger geglückt ist der letzte Raum, der sich der Gegenwart widmet. Hier häufen sich Texttafeln, die man im Stehen kaum bewältigt. Wer die Ausstellung am Wochenende besuchen möchte, sollte sein Ticket unbedingt vorab online buchen, denn die Zeitfenster sind regelmäßig ausverkauft.",
    "Notiz zur Ausstellungskritik. Schwäche der Ausstellung … ?",
    ["zu viele Texttafeln im Raum zur Gegenwart", "eine trockene Aneinanderreihung von Vitrinen", "für Kinder schwer zugänglich"],
    "Kelemahannya ada di ruang terakhir: „Hier häufen sich Texttafeln, die man im Stehen kaum bewältigt.“ Deretan vitrin yang membosankan hanya dikhawatirkan orang, lalu dibantah, dan pameran justru memikat anak-anak.",
  ),
  notiz(
    3,
    "Mann: Hast du die Mail von der Geschäftsführung gelesen? Frau: Die über die »Optimierung der Teamstrukturen«? Mann: Genau die. Frau: Ja. Drei Absätze darüber, wie sehr man unsere Arbeit schätzt, und im vierten steht dann, dass zwei Stellen nicht nachbesetzt werden. Mann: Na ja, gekündigt wird ja niemand. Frau: Nein, natürlich nicht. Die Arbeit der beiden verteilt sich nur auf uns übrige. Aber das nennt man dann wohl Wertschätzung. Mann: Vielleicht sollten wir das in der Teamsitzung ansprechen. Frau: Unbedingt. Aber sachlich, sonst heißt es wieder, wir sträubten uns gegen jede Veränderung.",
    "Notiz zum Gespräch. Einschätzung der Frau … ?",
    ["Die betonte Wertschätzung verschleiert eine Mehrbelastung des Teams.", "Die Geschäftsführung plant, mehreren Beschäftigten zu kündigen.", "Die Umstrukturierung wird die Arbeit des Teams erleichtern."],
    "Ironi: „Nein, natürlich nicht“ dan „das nennt man dann wohl Wertschätzung“. Tidak ada PHK, tetapi dua posisi tidak diisi lagi sehingga pekerjaannya dibebankan ke anggota tim yang tersisa.",
  ),
];

// ----- Teil 2: wawancara, pilihan ganda -----

const interviewHoerbuch =
  "Moderator: Frau Lorenz, Sie haben weit über hundert Hörbücher eingesprochen. Viele Menschen denken, Sie würden im Studio einfach ein Buch vorlesen. Lorenz: Das höre ich oft, und es ist ein verständliches Missverständnis. Tatsächlich beginnt die Arbeit lange vor der Aufnahme. Ich lese jedes Buch zuerst vollständig, meistens sogar zweimal, und markiere mir dabei, wer wann spricht, wo die Stimmung umschlägt und welche Wörter ich nachschlagen muss. Wenn ich erst im Studio merke, dass eine Figur, die ich bisher gemütlich gesprochen habe, sich am Ende als Mörder entpuppt, ist es zu spät. Moderator: Wie unterscheiden Sie die vielen Figuren? Verstellen Sie Ihre Stimme? Lorenz: Viel weniger, als man glaubt. Wenn ich jedem Bösewicht ein Knurren und jeder alten Dame ein Zittern verpasse, wird es schnell zur Karikatur. Mir genügen oft kleine Unterschiede, etwas mehr Tempo, eine andere Klangfarbe, eine bestimmte Art zu atmen. Die Zuhörer sollen die Figuren unterscheiden können, aber nicht über meine Kunststücke staunen. Moderator: Ist die Arbeit anstrengend? Lorenz: Körperlich mehr, als man denkt. Nach etwa fünf Stunden konzentrierten Sprechens wird die Stimme müde, und das hört man. Deshalb ist dann Schluss, auch wenn der Zeitplan drängt. Lieber nehme ich einen Tag mehr, als dass das letzte Kapitel klingt, als hätte ich es im Halbschlaf gelesen.";
const interviewArchaeologie =
  "Moderatorin: Herr Seidel, wenn auf einer Baustelle Archäologen auftauchen, schrillen bei Bauherren oft die Alarmglocken. Zu Recht? Seidel: Die Sorge kann ich nachvollziehen, aber sie beruht häufig auf einem falschen Bild. Wir legen keine Baustelle für Jahre still. In den allermeisten Fällen arbeiten wir kurz vor oder parallel zu den Bauarbeiten, nach einem Zeitplan, der mit allen Beteiligten abgestimmt ist. Spektakuläre Funde, die einen Baustopp nach sich ziehen, sind die große Ausnahme. Moderatorin: Und was geschieht mit dem, was Sie finden? Seidel: Das meiste wird nicht erhalten, sondern dokumentiert. Das überrascht viele. Aber man muss sich klarmachen, dass eine Ausgrabung immer auch eine Zerstörung ist. Eine Bodenschicht, die wir abgetragen haben, lässt sich nicht wiederherstellen. Es ist ein bisschen, als läse man ein Buch, dessen Seiten man beim Umblättern herausreißt. Man hat nur einen Versuch, und deshalb muss jede Seite vorher genau festgehalten werden, mit Zeichnungen, Fotos und Messdaten. Moderatorin: Wie stehen Sie zu Hobbysuchern, die mit Metalldetektoren über die Felder ziehen? Seidel: Da bin ich zwiegespalten. Manche von ihnen arbeiten eng mit uns zusammen und haben schon wichtige Fundstellen gemeldet. Andere graben auf eigene Faust und nehmen Münzen oder Schmuck einfach mit. Das eigentliche Problem ist dabei gar nicht der Gegenstand, sondern die verlorene Information. Eine Münze ohne Angabe, wo und in welcher Tiefe sie lag, ist für die Forschung nahezu wertlos.";
const interviewEuphemismen =
  "Moderatorin: Herr Professor Brenner, Sie beschäftigen sich mit beschönigenden Ausdrücken in Politik und Wirtschaft. Ist ein Euphemismus nicht einfach eine höfliche Form der Lüge? Brenner: Das wäre zu einfach. Das Tückische an einem gut gemachten Euphemismus ist ja gerade, dass er sachlich nicht falsch ist. Wenn ein Unternehmen von Freisetzungen spricht, dann sind die Leute tatsächlich frei, nur eben nicht so, wie sie es sich gewünscht hätten. Der Ausdruck lügt nicht, er lenkt. Er rückt einen Aspekt ins Licht und lässt den anderen im Schatten. Moderatorin: Haben Sie ein Lieblingsbeispiel? Brenner: Lieblingsbeispiel wäre vielleicht zu viel der Ehre. Aber die Preisanpassung finde ich bemerkenswert. Anpassung klingt nach etwas Neutralem, beinahe nach einer technischen Korrektur, so als hätte sich der Preis bisher in einem bedauerlichen Zustand der Unangepasstheit befunden. Dass es fast immer nach oben geht, verschweigt das Wort mit großer Eleganz. Moderatorin: Was folgt daraus? Sollte man solche Wörter meiden oder gar verbieten? Brenner: Von Verboten halte ich wenig, und zwar nicht nur aus Prinzip. Die Erfahrung lehrt, dass ein Ersatzwort, sobald es sich eingebürgert hat, früher oder später die Färbung des alten annimmt. Dann braucht man wieder ein neues, und das Spiel beginnt von vorn. Wirksamer ist es, beharrlich nachzufragen. Wer eine Preisanpassung ankündigt, dem sollte man die schlichte Frage stellen, um wie viel es denn teurer wird.";
const interviewWetter =
  "Moderator: Frau Hartwig, wenn der Wetterbericht Sonne verspricht und es dann regnet, ist der Ärger groß. Wie zuverlässig sind Wettervorhersagen eigentlich? Hartwig: Deutlich zuverlässiger, als ihr Ruf vermuten lässt. Eine Vorhersage für die nächsten drei Tage trifft heute etwa so genau zu wie vor einigen Jahrzehnten eine für den nächsten Tag. Dass sich der Eindruck hartnäckig hält, wir lägen ständig daneben, hat auch mit unserem Gedächtnis zu tun. An den einen verregneten Grillabend erinnert man sich, an die zwanzig zutreffenden Prognosen davor nicht. Moderator: Was bedeutet eigentlich die Angabe »Regenwahrscheinlichkeit dreißig Prozent«? Hartwig: Da gibt es viele Missverständnisse. Manche glauben, es regne dann während dreißig Prozent der Zeit oder auf dreißig Prozent der Fläche. Gemeint ist aber, dass es an einem bestimmten Ort bei einer solchen Wetterlage in etwa drei von zehn Fällen regnet. Mit anderen Worten, wir geben ehrlich an, wie unsicher wir sind. Ich halte das für eine Stärke, auch wenn viele Menschen lieber ein klares Ja oder Nein hören würden. Moderator: Wo stößt die Vorhersage an ihre Grenzen? Hartwig: Bei kleinräumigen Ereignissen wie Gewittern. Dass sich irgendwo in der Region Gewitter bilden werden, können wir oft gut vorhersagen. Über welchem Dorf genau das Unwetter niedergeht, hängt aber von so winzigen Unterschieden in der Atmosphäre ab, dass es sich Stunden vorher schlicht nicht seriös sagen lässt. Wer etwas anderes verspricht, verkauft Scheingenauigkeit.";

const hoeren2: Question[] = [
  // Dasar
  choose(H2, 1, { audio: interviewHoerbuch }, "Warum liest Frau Lorenz ein Buch vor der Aufnahme vollständig?", ["Sie muss wissen, wie sich Figuren und Stimmungen entwickeln.", "Der Verlag verlangt von ihr eine Zusammenfassung.", "Sie möchte entscheiden, ob sie den Auftrag annimmt."], "Ia menandai siapa berbicara dan di mana suasana berubah; kalau baru di studio tahu tokoh ramah itu ternyata pembunuh, „ist es zu spät“."),
  choose(H2, 1, { audio: interviewHoerbuch }, "Wie gestaltet sie die unterschiedlichen Figuren?", ["mit feinen Unterschieden in Tempo, Klang und Atmung", "mit stark verstellten Stimmen für jede Figur", "indem für manche Figuren andere Sprecher eingesetzt werden"], "„Mir genügen oft kleine Unterschiede, etwas mehr Tempo, eine andere Klangfarbe …“. Suara yang dibuat-buat justru ia hindari karena jadi karikatur."),
  choose(H2, 1, { audio: interviewHoerbuch }, "Was tut sie, wenn ihre Stimme ermüdet?", ["Sie hört für den Tag auf, auch wenn es zeitlich eng wird.", "Sie spricht weiter, um den Zeitplan einzuhalten.", "Sie liest die letzten Kapitel bewusst leiser."], "Setelah sekitar lima jam „ist dann Schluss, auch wenn der Zeitplan drängt“; ia lebih memilih menambah satu hari."),
  // Menengah
  choose(H2, 2, { audio: interviewArchaeologie }, "Was sagt Herr Seidel über Baustopps?", ["Sie kommen nur in seltenen Ausnahmefällen vor.", "Sie dauern in der Regel mehrere Jahre.", "Sie werden von den Bauherren meist begrüßt."], "„Spektakuläre Funde, die einen Baustopp nach sich ziehen, sind die große Ausnahme.“ Ia membantah gambaran proyek terhenti bertahun-tahun."),
  choose(H2, 2, { audio: interviewArchaeologie }, "Was soll der Vergleich mit dem Buch verdeutlichen?", ["Eine Grabung zerstört den Befund, deshalb muss alles genau dokumentiert werden.", "Archäologen lesen vor jeder Grabung alte Schriftquellen.", "Funde gehören möglichst bald in ein Museum."], "Halaman yang dirobek saat dibalik = lapisan tanah yang sudah digali tak bisa dikembalikan. Karena hanya ada satu kesempatan, semuanya harus dicatat dengan gambar, foto dan data ukur."),
  choose(H2, 2, { audio: interviewArchaeologie }, "Wie beurteilt er Hobbysucher mit Metalldetektoren?", ["unterschiedlich, denn problematisch sind vor allem Funde ohne Angaben zum Fundort", "durchweg positiv, weil sie viele Münzen finden", "ausschließlich negativ, weil sie die Gegenstände beschädigen"], "„Da bin ich zwiegespalten“: sebagian bekerja sama, sebagian membawa pulang temuan. Masalah utamanya „die verlorene Information“ tentang tempat dan kedalaman, bukan kerusakan benda."),
  // Mahir
  choose(H2, 3, { audio: interviewEuphemismen }, "Warum hält Herr Brenner Euphemismen nicht einfach für Lügen?", ["Sie sind sachlich korrekt, lenken aber die Wahrnehmung.", "Sie werden meist ohne jede Absicht verwendet.", "Die Zuhörer durchschauen sie in der Regel sofort."], "„Der Ausdruck lügt nicht, er lenkt“: isinya benar, tetapi satu aspek disorot dan aspek lain disembunyikan."),
  choose(H2, 3, { audio: interviewEuphemismen }, "Wie ist seine Bemerkung über den »Zustand der Unangepasstheit« gemeint?", ["ironisch, um zu zeigen, dass das Wort eine Preiserhöhung als bloße Korrektur erscheinen lässt", "ernsthaft, weil viele Preise tatsächlich falsch berechnet worden seien", "anerkennend, weil das Wort besonders präzise sei"], "Ia mengejek: seolah-olah harga sebelumnya berada dalam keadaan „belum disesuaikan“ yang menyedihkan. Kata itu „verschweigt … mit großer Eleganz“ bahwa harga hampir selalu naik."),
  choose(H2, 3, { audio: interviewEuphemismen }, "Warum hält er Verbote solcher Wörter für wenig wirksam?", ["Ersatzwörter nehmen mit der Zeit die Färbung der alten Wörter an.", "Unternehmen würden sich an solche Verbote nicht halten.", "Es gebe für viele Sachverhalte keine neutralen Wörter."], "Kata pengganti yang sudah lazim „früher oder später die Färbung des alten annimmt“, jadi permainan dimulai lagi. Lebih efektif bertanya terus: naiknya berapa?"),
  // Tambahan: satu wawancara, pertanyaan dari Dasar ke Mahir
  choose(H2, 1, { audio: interviewWetter }, "Warum halten viele Menschen Wettervorhersagen für unzuverlässig?", ["Falsche Prognosen bleiben stärker im Gedächtnis als zutreffende.", "Die Vorhersagen sind heute ungenauer als früher.", "Die Wetterdienste geben ihre Fehler nicht zu."], "Orang ingat satu malam acara bakar-bakar yang kehujanan, tetapi lupa dua puluh ramalan tepat sebelumnya. Ramalan justru jauh lebih akurat daripada dulu."),
  choose(H2, 2, { audio: interviewWetter }, "Was bedeutet eine Regenwahrscheinlichkeit von dreißig Prozent laut Frau Hartwig?", ["Bei einer solchen Wetterlage regnet es an einem Ort in etwa drei von zehn Fällen.", "Es regnet während knapp eines Drittels des Tages.", "Auf etwa einem Drittel der Fläche fällt Regen."], "Dua opsi lain adalah salah paham yang ia sebut sendiri. Maksudnya: pada situasi cuaca seperti itu, di satu tempat hujan turun „in etwa drei von zehn Fällen“."),
  choose(H2, 3, { audio: interviewWetter }, "Wie beurteilt sie Ortsangaben für Gewitter, die Stunden im Voraus gemacht werden?", ["als unseriös, weil sie eine Genauigkeit vortäuschen, die es nicht gibt", "als technisch schwierig, aber inzwischen meist zutreffend", "als wünschenswert, weil Menschen klare Aussagen bevorzugen"], "Lokasi tepat badai beberapa jam sebelumnya „nicht seriös sagen lässt“; siapa yang menjanjikannya „verkauft Scheingenauigkeit“ (menjual ketepatan semu)."),
].map((q) => ({ ...q, prompt: `Hören Sie das Interview. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ----- Teil 3: ceramah, pilihan ganda -----

const vortragZeitzonen =
  "Meine Damen und Herren, wenn wir in einen Zug steigen, verlassen wir uns selbstverständlich darauf, dass die Uhr am Bahnsteig dieselbe Zeit anzeigt wie die Uhr am Zielort. Das war keineswegs immer so. Bis weit ins neunzehnte Jahrhundert hinein richtete sich jede Stadt nach ihrer eigenen Ortszeit, also nach dem Stand der Sonne. Mittag war, wenn die Sonne am höchsten stand, und das war in einer Stadt im Osten eben ein paar Minuten früher als in einer Stadt im Westen. Solange man mit der Postkutsche reiste, störte das kaum jemanden, denn die wenigen Minuten Unterschied fielen bei einer tagelangen Reise nicht ins Gewicht. Mit der Eisenbahn änderte sich das grundlegend. Fahrpläne, die über Hunderte von Kilometern abgestimmt sein mussten, ließen sich mit Dutzenden verschiedener Ortszeiten kaum noch erstellen, und manche Bahnhöfe hatten zeitweise mehrere Uhren nebeneinander hängen. Die Lösung bestand schließlich darin, große Gebiete zu Zonen mit einer einheitlichen Zeit zusammenzufassen. Das klingt nach einer rein technischen Maßnahme, war aber umstritten. Nicht wenige empfanden es als Anmaßung, dass ihnen eine ferne Behörde vorschreiben wollte, wann Mittag sei. Mir scheint, an dieser Geschichte lässt sich etwas Grundsätzliches ablesen. Die Zeit, nach der wir leben, ist keine Naturgegebenheit, sondern eine gesellschaftliche Vereinbarung, die sich nach den Bedürfnissen von Verkehr und Wirtschaft richtet.";
const vortragRisiko =
  "Guten Abend, meine Damen und Herren. Lassen Sie mich mit einer kleinen Frage beginnen. Wovor fürchten Sie sich mehr, vor einem Flug oder vor der Autofahrt zum Flughafen? Die meisten nennen den Flug, obwohl Fachleute seit Langem darauf hinweisen, dass die Fahrt auf der Straße in aller Regel das größere Risiko birgt. Woher kommt diese Verzerrung? Ein wichtiger Grund liegt darin, wie unser Gedächtnis arbeitet. Wir schätzen die Wahrscheinlichkeit eines Ereignisses häufig danach ein, wie leicht uns passende Beispiele einfallen. Ein Flugzeugunglück beherrscht tagelang die Nachrichten, die vielen kleinen Unfälle auf den Straßen dagegen schaffen es selten über die Lokalseite hinaus. Was uns lebhaft vor Augen steht, halten wir für häufig. Hinzu kommt die Art, wie Informationen präsentiert werden. In Experimenten stimmten deutlich mehr Menschen einer Operation zu, wenn es hieß, neunzig von hundert Patienten überlebten sie, als wenn es hieß, zehn von hundert stürben, und das, obwohl beide Aussagen exakt dasselbe bedeuten. Was folgt daraus? Ich plädiere nicht dafür, Gefühlen grundsätzlich zu misstrauen. Angst hat Menschen über Jahrtausende das Leben gerettet. Aber wo es um folgenreiche Entscheidungen geht, lohnt es sich, zwei schlichte Fragen zu stellen. Erstens, wie viele Fälle sind das in absoluten Zahlen? Und zweitens, im Vergleich wozu?";
const vortragTradition =
  "Meine sehr verehrten Damen und Herren, wer von Tradition spricht, beschwört in der Regel etwas Uraltes, etwas, das sich über Generationen gleichsam von selbst weitergegeben habe. Die Geschichtswissenschaft hat diese Vorstellung gründlich erschüttert. Eine ganze Reihe von Bräuchen, die als jahrhundertealt gelten, erweist sich bei näherem Hinsehen als Schöpfung des neunzehnten Jahrhunderts, mitunter sogar als bewusste Inszenierung. Man hat dafür den Begriff der erfundenen Tradition geprägt. Nun wäre es ein Missverständnis, daraus abzuleiten, solche Traditionen seien bloßer Schwindel und folglich wertlos. Die interessantere Frage lautet, warum sie gerade dann entstehen, wenn sie entstehen. Auffällig ist, dass erfundene Traditionen gehäuft in Zeiten des Umbruchs auftreten, wenn alte Bindungen zerfallen, etwa durch Industrialisierung und Landflucht. Sie stiften Zusammenhalt, indem sie eine Kontinuität behaupten, die es so nie gegeben hat. Die Erfindung antwortet, wenn Sie so wollen, auf einen Mangel. Ich möchte daher für eine nüchterne Haltung werben. Dass ein Brauch jung ist, spricht nicht gegen ihn, so wenig, wie sein Alter für ihn spräche. Kritisch wird es erst, wenn die behauptete Ursprünglichkeit als Argument dient, um festzulegen, wer dazugehört und wer nicht. Dann nämlich wird aus einer Geschichte, die man sich erzählt, ein Ausweis, den man anderen abverlangt.";
const vortragKaffeehaus =
  "Meine Damen und Herren, als im siebzehnten Jahrhundert die ersten Kaffeehäuser in europäischen Städten eröffneten, ahnte wohl niemand, welche Rolle sie spielen würden. Auf den ersten Blick boten sie nur ein neues, anregendes Getränk. Bedeutsamer war jedoch etwas anderes. Anders als in vielen Gasthäusern, in denen man nach Stand und Herkunft getrennt saß, kamen im Kaffeehaus Kaufleute, Handwerker und Gelehrte an denselben Tischen zusammen. Man las die ausliegenden Zeitungen, die sich ein Einzelner kaum hätte leisten können, und diskutierte über Politik, Handel und Wissenschaft. Nicht ohne Grund beäugten manche Herrscher diese Orte mit Misstrauen, und vereinzelt versuchte man sogar, sie zu schließen, freilich ohne nachhaltigen Erfolg. Historiker haben das Kaffeehaus deshalb als eine Keimzelle der bürgerlichen Öffentlichkeit beschrieben, also eines Raums, in dem Privatleute sich zu einem Publikum versammeln und über Angelegenheiten von allgemeinem Interesse urteilen. Man sollte dieses Bild allerdings nicht verklären. Frauen waren in vielen dieser Häuser nicht willkommen, und wer sich den Kaffee nicht leisten konnte, blieb ohnehin draußen. Die vielgerühmte Offenheit hatte also klare Grenzen. Gerade das macht die Geschichte für uns heute lehrreich. Wenn wir darüber klagen, dass sich öffentliche Debatten in sozialen Netzwerken in abgeschottete Kreise zersplittern, sollten wir uns daran erinnern, dass auch die vermeintlich goldene Vergangenheit der Debattenkultur nie alle einschloss.";

const hoeren3: Question[] = [
  // Dasar
  choose(H3, 1, { audio: vortragZeitzonen }, "Warum störten die verschiedenen Ortszeiten vor der Eisenbahn kaum?", ["Bei langsamen, langen Reisen fielen wenige Minuten nicht ins Gewicht.", "Die meisten Städte besaßen damals noch keine Uhren.", "Alle Städte hatten bereits dieselbe Zeit."], "Dengan kereta kuda perjalanan memakan berhari-hari, jadi selisih beberapa menit „fielen … nicht ins Gewicht“."),
  choose(H3, 1, { audio: vortragZeitzonen }, "Welches Problem brachte die Eisenbahn mit sich?", ["Fahrpläne ließen sich mit vielen Ortszeiten kaum abstimmen.", "Züge durften nur zur Mittagszeit abfahren.", "Bahnhöfe durften keine eigenen Uhren aufhängen."], "Jadwal yang mencakup ratusan kilometer sulit disusun dengan puluhan waktu lokal; beberapa stasiun bahkan memasang beberapa jam berdampingan."),
  choose(H3, 1, { audio: vortragZeitzonen }, "Welche Schlussfolgerung zieht der Redner?", ["Die geltende Zeit ist eine gesellschaftliche Vereinbarung.", "Die Zeitzonen sollten wieder abgeschafft werden.", "Die Ortszeit war genauer und daher besser."], "Penutupnya: waktu „keine Naturgegebenheit, sondern eine gesellschaftliche Vereinbarung“. Ia tidak menuntut zona waktu dihapus."),
  // Menengah
  choose(H3, 2, { audio: vortragRisiko }, "Warum halten viele Menschen Flugzeugunglücke für häufiger, als sie sind?", ["Solche Ereignisse sind in den Medien präsent und fallen einem leicht ein.", "Flugzeuge sind technisch unsicherer als Autos.", "Die meisten Menschen fahren nur selten Auto."], "Kita menilai peluang menurut seberapa mudah contoh teringat; kecelakaan pesawat menguasai berita berhari-hari, sedangkan kecelakaan jalan jarang diberitakan."),
  choose(H3, 2, { audio: vortragRisiko }, "Was zeigt das Beispiel mit der Operation?", ["Dieselbe Information wirkt je nach Formulierung unterschiedlich.", "Patienten verstehen Zahlenangaben grundsätzlich nicht.", "Operationen sind riskanter, als Ärzte zugeben."], "„neunzig von hundert überleben“ dan „zehn von hundert sterben“ sama artinya, tetapi rumusan pertama membuat lebih banyak orang setuju (efek pembingkaian)."),
  choose(H3, 2, { audio: vortragRisiko }, "Was empfiehlt der Redner?", ["bei wichtigen Entscheidungen nach absoluten Zahlen und Vergleichsgrößen zu fragen", "Gefühlen bei Entscheidungen grundsätzlich zu misstrauen", "auf Flugreisen möglichst zu verzichten"], "Dua pertanyaan: berapa kasus secara absolut, dan dibandingkan dengan apa. Ia tegas „Ich plädiere nicht dafür, Gefühlen grundsätzlich zu misstrauen.“"),
  // Mahir
  choose(H3, 3, { audio: vortragTradition }, "Was hat die Geschichtswissenschaft laut Vortrag gezeigt?", ["Viele angeblich uralte Bräuche sind erheblich jünger, als man annimmt.", "Traditionen werden in der Regel unverändert weitergegeben.", "Die meisten Bräuche des neunzehnten Jahrhunderts sind verschwunden."], "Banyak tradisi yang dianggap berabad-abad ternyata „Schöpfung des neunzehnten Jahrhunderts“. Gagasan tradisi yang diwariskan begitu saja justru „gründlich erschüttert“."),
  choose(H3, 3, { audio: vortragTradition }, "Warum entstehen erfundene Traditionen laut Vortrag besonders in Umbruchzeiten?", ["Sie gleichen den Verlust alter Bindungen aus, indem sie Kontinuität behaupten.", "In solchen Zeiten wird mehr historische Forschung betrieben.", "Sie werden vor allem zu Werbezwecken geschaffen."], "Saat ikatan lama runtuh (industrialisasi, urbanisasi), tradisi ciptaan „stiften Zusammenhalt“; penemuan itu menjawab „einen Mangel“."),
  choose(H3, 3, { audio: vortragTradition }, "Welche Haltung wird im Vortrag vertreten?", ["Das Alter eines Brauchs sagt nichts über seinen Wert; problematisch ist sein Gebrauch zur Ausgrenzung.", "Erfundene Traditionen sollten als Schwindel entlarvt und abgeschafft werden.", "Nur wirklich alte Bräuche verdienen es, gepflegt zu werden."], "„Dass ein Brauch jung ist, spricht nicht gegen ihn, so wenig, wie sein Alter für ihn spräche.“ Bermasalah bila keaslian dipakai untuk menentukan siapa yang boleh menjadi bagian dan siapa tidak."),
  // Tambahan: satu ceramah, pertanyaan dari Dasar ke Mahir
  choose(H3, 1, { audio: vortragKaffeehaus }, "Was unterschied das Kaffeehaus laut Vortrag von vielen Gasthäusern?", ["Menschen unterschiedlicher Stände saßen an denselben Tischen.", "Dort wurden keine alkoholischen Getränke ausgeschenkt.", "Es war ausschließlich Gelehrten vorbehalten."], "Di banyak penginapan orang duduk terpisah menurut golongan, sedangkan di kedai kopi „kamen … Kaufleute, Handwerker und Gelehrte an denselben Tischen zusammen“."),
  choose(H3, 2, { audio: vortragKaffeehaus }, "Warum betrachteten manche Herrscher die Kaffeehäuser mit Misstrauen?", ["Weil dort offen über Politik diskutiert wurde.", "Weil dort Steuern auf Kaffee hinterzogen wurden.", "Weil dort verbotene Zeitungen gedruckt wurden."], "Alasannya tersirat: tepat sebelum „Nicht ohne Grund beäugten manche Herrscher …“ disebutkan bahwa orang membaca koran dan berdiskusi soal politik. Pajak atau percetakan tidak disebut."),
  choose(H3, 3, { audio: vortragKaffeehaus }, "Welche Schlussfolgerung zieht der Redner für die Gegenwart?", ["Auch frühere Debattenräume waren nie für alle offen, was vor Verklärung warnen sollte.", "Soziale Netzwerke sollten nach dem Vorbild der Kaffeehäuser gestaltet werden.", "Die Debattenkultur war früher grundsätzlich offener als heute."], "Perempuan dan orang miskin tidak ikut, jadi masa lalu yang „vermeintlich golden“ pun „nie alle einschloss“. Opsi terakhir adalah justru pandangan yang ia koreksi."),
].map((q) => ({ ...q, prompt: `Hören Sie den Vortrag. Wählen Sie die richtige Lösung. ${q.prompt}` }));

// ================= SCHREIBEN =================

// ----- Teil 1: teks argumentatif (Erörterung), sekitar 350 kata -----

const schreiben1: Question[] = [
  // Dasar
  eroerterung(
    1,
    "Brauchen wir ein Recht auf ein analoges Leben?",
    "Viele Dienstleistungen, vom Bankgeschäft über den Fahrkartenkauf bis zum Arzttermin, sind nur noch digital erreichbar. Manche fordern deshalb ein gesetzlich verankertes Recht, wichtige Leistungen auch ohne Smartphone und Internet nutzen zu können.",
    [
      "Gründe für die Digitalisierung von Dienstleistungen",
      "Menschen, die digitale Angebote nicht nutzen können oder wollen",
      "Kosten und Verantwortung",
      "Erfahrungen in Ihrem Heimatland",
    ],
    ["Membedakan layanan dasar publik (Daseinsvorsorge) dan layanan komersial, sehingga tuntutannya tidak mutlak."],
    "Ob Bahnticket, Arzttermin oder Kontoauszug: Wer kein Smartphone besitzt, stößt im Alltag rasch an Grenzen. Vor diesem Hintergrund wird die Forderung laut, ein Recht auf ein analoges Leben gesetzlich zu verankern. Ich möchte im Folgenden erörtern, ob ein solches Recht sinnvoll ist.\nZunächst ist anzuerkennen, dass die Digitalisierung von Dienstleistungen gute Gründe hat. Online-Formulare sind rund um die Uhr verfügbar, ersparen lange Wartezeiten und senken die Kosten für Unternehmen wie Behörden. Wer berufstätig ist und Kinder betreut, empfindet es als Erleichterung, einen Antrag abends vom Sofa aus stellen zu können, statt sich einen Vormittag freizunehmen.\nAllerdings übersieht diese Perspektive jene, für die der digitale Weg eine Hürde darstellt. Dazu zählen nicht nur viele ältere Menschen, sondern auch Menschen mit Sehbehinderungen, mit geringen Lesekenntnissen oder schlicht ohne das Geld für ein aktuelles Gerät. Für sie wird der Abbau von Schaltern und Filialen zu einer Form des Ausschlusses, die umso schwerer wiegt, als es häufig um grundlegende Leistungen geht.\nHinzu kommt ein Argument, das gern übersehen wird: Wer vollständig auf digitale Kanäle setzt, macht sich verwundbar. Fällt das Netz aus oder wird ein System angegriffen, steht im schlimmsten Fall der gesamte Betrieb still.\nFreilich hat ein Recht auf analoge Zugänge seinen Preis. Schalter, Telefonhotlines und Papierformulare müssen weiter finanziert werden, und diese Kosten tragen am Ende alle. Gleichwohl halte ich diesen Preis für gerechtfertigt, zumindest bei Leistungen der Daseinsvorsorge. Bei rein kommerziellen Angeboten wie Online-Shops dagegen erschiene mir eine gesetzliche Pflicht überzogen.\nIn meinem Heimatland Indonesien prägen digitale Zahlungssysteme den Alltag in den Städten stark. Gerade auf dem Land sind viele Menschen jedoch nach wie vor auf Bargeld und persönliche Beratung angewiesen.\nAlles in allem plädiere ich für ein Recht auf analoge Zugänge, das sich auf wesentliche öffentliche Leistungen beschränkt. Digitalisierung sollte ein zusätzliches Angebot sein, nicht ein Zwang, dem man sich nur um den Preis der gesellschaftlichen Teilhabe entziehen kann.",
  ),
  eroerterung(
    1,
    "Mehrgenerationenwohnen – ein Modell für die Zukunft?",
    "In Mehrgenerationenhäusern leben Familien, Alleinstehende und ältere Menschen, die nicht miteinander verwandt sind, unter einem Dach. Sie teilen Gemeinschaftsräume und unterstützen sich gegenseitig im Alltag.",
    [
      "Vorteile für Jung und Alt",
      "mögliche Konflikte im Zusammenleben",
      "Rolle von Staat und Kommunen",
      "Wohnformen in Ihrem Heimatland",
    ],
    ["Tidak mengidealkan: konflik dan syarat keberhasilan dibahas sama seriusnya dengan keuntungan."],
    "Viele ältere Menschen leben allein, während junge Familien händeringend nach Unterstützung im Alltag suchen. Mehrgenerationenhäuser, in denen Jung und Alt unter einem Dach wohnen und sich gegenseitig helfen, scheinen hier eine naheliegende Antwort zu sein. Doch taugen sie tatsächlich als Modell für die breite Bevölkerung?\nDie Vorteile liegen auf der Hand. Ältere Menschen bleiben eingebunden, statt in ihrer Wohnung zu vereinsamen, und können ihre Erfahrung weitergeben, etwa indem sie Kinder bei den Hausaufgaben begleiten. Junge Familien wiederum gewinnen Entlastung: Wenn die Kita schließt oder ein Kind krank ist, ist oft jemand im Haus, der einspringen kann. Umgekehrt erledigen die Jüngeren Einkäufe oder helfen bei technischen Problemen. So entsteht ein Geben und Nehmen, das früher die Großfamilie leistete.\nAllerdings wäre es naiv, das Zusammenleben zu idealisieren. Unterschiedliche Lebensrhythmen bergen Konfliktstoff: Was die einen als lebhaftes Familienleben empfinden, ist für die anderen schlicht Lärm. Zudem besteht die Gefahr, dass sich die Hilfsbereitschaft einseitig verteilt und einige sich ausgenutzt fühlen. Ohne klare Absprachen und gelegentlich auch eine Vermittlung von außen können solche Projekte rasch scheitern.\nEine wichtige Rolle kommt deshalb den Kommunen zu. Sie könnten Grundstücke bevorzugt an gemeinschaftliche Wohnprojekte vergeben und Beratung anbieten, damit nicht nur gut vernetzte Gruppen von dieser Wohnform profitieren. Gerade Menschen mit geringem Einkommen, für die gegenseitige Hilfe besonders wertvoll wäre, fehlen häufig das Kapital und die Zeit, ein solches Projekt aus eigener Kraft zu stemmen.\nIn meinem Heimatland Indonesien ist das Zusammenleben mehrerer Generationen vielerorts selbstverständlich, allerdings meist innerhalb der eigenen Familie. Reizvoll finde ich am Mehrgenerationenhaus, dass es dieses Prinzip auf Menschen überträgt, die nicht verwandt sind.\nAlles in allem halte ich Mehrgenerationenhäuser für ein zukunftsfähiges Modell, wenn auch nicht für ein Allheilmittel. Wer sich darauf einlässt, muss bereit sein, Rücksicht zu nehmen und Konflikte offen auszutragen. Unter diesen Voraussetzungen kann eine Hausgemeinschaft entstehen, die mehr ist als die Summe ihrer Wohnungen.",
  ),
  // Menengah
  eroerterung(
    2,
    "Wie viel Besuch verträgt ein Ort?",
    "Manche beliebten Reiseziele begrenzen inzwischen den Andrang: mit Eintrittsgebühren für Altstädte, Obergrenzen für Reisegruppen oder einem Verbot neuer Ferienwohnungen. Kritiker sprechen von einem Angriff auf die Reisefreiheit.",
    [
      "wirtschaftliche Bedeutung des Tourismus",
      "Folgen für Einwohner und Umwelt",
      "Wirksamkeit von Beschränkungen",
      "Verantwortung der Reisenden",
    ],
    ["Menilai efektivitas tiap jenis pembatasan secara terpisah, bukan menyamaratakannya."],
    "Gassen, in denen man nur im Gänsemarsch vorankommt, Strände, an denen kein Handtuch mehr Platz findet: An manchen Reisezielen ist der Andrang so groß geworden, dass die Behörden gegensteuern. Ist das eine vernünftige Reaktion oder ein Angriff auf die Reisefreiheit?\nZunächst sollte man die wirtschaftliche Bedeutung des Tourismus nicht kleinreden. Für viele Regionen ist er die wichtigste Einnahmequelle; Hotels, Restaurants und Handwerksbetriebe hängen von ihm ab. Wer Besucher pauschal als Plage darstellt, verkennt, dass ganze Familien von ihnen leben.\nGleichwohl sind die Schattenseiten unübersehbar. Wo Wohnungen dauerhaft an Feriengäste vermietet werden, steigen die Mieten mitunter so stark, dass Einheimische verdrängt werden. Bäckereien weichen Souvenirläden, und aus lebendigen Vierteln werden Kulissen, die nach Ladenschluss verwaist sind. Hinzu kommen Belastungen für die Umwelt, etwa durch Müll, Wasserknappheit oder Verkehr.\nOb Beschränkungen helfen, hängt maßgeblich von ihrer Ausgestaltung ab. Eine bescheidene Eintrittsgebühr dürfte kaum jemanden abschrecken; sie spült allenfalls Geld in die Stadtkasse, das dann allerdings sinnvoll eingesetzt werden muss. Wirksamer erscheinen mir Regeln für Ferienwohnungen, weil sie unmittelbar am Wohnungsmarkt ansetzen. Problematisch wird es dagegen, wenn hohe Preise dazu führen, dass sich nur noch Wohlhabende eine Reise an bestimmte Orte leisten können.\nIn meinem Heimatland Indonesien lässt sich dieses Spannungsfeld gut beobachten. Auf Bali leben viele Familien vom Tourismus, zugleich klagen manche Einheimische über Staus, knappes Wasser und steigende Grundstückspreise. Ein Einreisestopp wäre dort undenkbar, eine klügere Lenkung der Besucherströme dagegen dringend geboten.\nNicht zuletzt tragen auch die Reisenden selbst Verantwortung. Wer außerhalb der Hauptsaison reist, auch weniger bekannte Orte besucht und in familiengeführten Unterkünften übernachtet, entlastet die Brennpunkte und stärkt zugleich die lokale Wirtschaft.\nUnterm Strich halte ich gezielte Beschränkungen für legitim, sofern sie die Lebensqualität der Einheimischen schützen und nicht bloß als neue Einnahmequelle dienen. Gastfreundschaft setzt voraus, dass es noch Gastgeber gibt. Ein Ort, der nur noch für Besucher existiert, hat am Ende auch ihnen nichts mehr zu bieten.",
  ),
  eroerterung(
    2,
    "Leistungsdruck im Kindersport – Ansporn oder Überforderung?",
    "In manchen Vereinen trainieren schon Grundschulkinder mehrmals pro Woche und nehmen an Wettkämpfen mit Ranglisten teil. Einige Sportverbände diskutieren, Wettbewerbe für jüngere Kinder ohne offizielle Ergebnislisten auszutragen.",
    [
      "Bedeutung von Wettbewerb für die Entwicklung",
      "Rolle der Eltern und Trainer",
      "Gefahren einseitiger Förderung",
      "Alternativen zu Ranglisten",
    ],
    ["Memisahkan kompetisi itu sendiri dari sikap orang dewasa di sekitarnya."],
    "Eltern, die am Spielfeldrand brüllen, Achtjährige, die nach einer Niederlage in Tränen ausbrechen, Trainingspläne wie im Profisport: Solche Szenen haben eine Debatte darüber ausgelöst, ob Wettkämpfe für jüngere Kinder ohne Ergebnislisten ausgetragen werden sollten. Ich möchte abwägen, ob Leistungsdruck im Kindersport eher anspornt oder überfordert.\nWettbewerb gehört zweifellos zum Sport. Kinder lernen, sich Ziele zu setzen, sich anzustrengen und mit Niederlagen umzugehen, also Fähigkeiten, die weit über den Sportplatz hinaus von Bedeutung sind. Wer Ergebnisse abschafft, nimmt ihnen zudem eine Rückmeldung, die sie durchaus einfordern. Kinder zählen ohnehin mit, ob es eine Tabelle gibt oder nicht.\nAndererseits hängt viel davon ab, wie Erwachsene mit Ergebnissen umgehen. Problematisch ist weniger der Wettkampf an sich als der Ehrgeiz mancher Eltern und Trainer, die Siege zum Maßstab des Selbstwerts machen. Erfährt ein Kind nur dann Anerkennung, wenn es gewinnt, verliert es schnell die Freude an der Bewegung und kehrt dem Sport womöglich genau in dem Alter den Rücken, in dem der Druck am größten ist. Hinzu kommt, dass Erwachsene nicht selten eigene unerfüllte Träume auf die Kinder übertragen. Ein Trainer, der vor allem an die nächste Tabelle denkt, setzt schwächere Spieler eher auf die Bank, obwohl gerade sie Spielpraxis am dringendsten bräuchten.\nHinzu kommt die Gefahr einer zu frühen Spezialisierung. Wer schon im Grundschulalter ausschließlich eine Sportart betreibt, riskiert einseitige Belastungen und verpasst die Gelegenheit, vielfältige Bewegungserfahrungen zu sammeln. Für die langfristige Entwicklung wäre es klüger, Kinder verschiedene Sportarten ausprobieren zu lassen.\nAls Alternative zu klassischen Ranglisten bieten sich Formate an, die individuelle Fortschritte sichtbar machen, etwa persönliche Bestleistungen oder Mannschaftsaufgaben, bei denen alle zum Einsatz kommen. Das Ergebnis muss dabei nicht verschwiegen werden; es sollte nur nicht das Einzige sein, was zählt.\nMein Fazit lautet daher: Wettkampf ja, Ranglistenwahn nein. Für die jüngsten Altersgruppen halte ich Wettbewerbe ohne offizielle Tabellen für sinnvoll, ab einem gewissen Alter können sie schrittweise eingeführt werden. Entscheidend ist aber weniger die Regel als die Haltung der Erwachsenen am Spielfeldrand.",
  ),
  // Mahir
  eroerterung(
    3,
    "Sanfte Lenkung – darf der Staat seine Bürger zu ›besserem‹ Verhalten anstupsen?",
    "Unter dem Schlagwort »Nudging« werden Maßnahmen diskutiert, die Verhalten beeinflussen, ohne etwas zu verbieten: etwa Obst auf Augenhöhe in der Kantine oder eine voreingestellte Altersvorsorge, aus der man aktiv austreten muss.",
    [
      "Wirksamkeit im Vergleich zu Verboten und Steuern",
      "Freiheit und Bevormundung",
      "Transparenz und demokratische Kontrolle",
      "Missbrauchsgefahr, etwa durch Unternehmen",
    ],
    ["Merumuskan kriteria sendiri untuk membedakan dorongan yang sah dari manipulasi (mis. transparansi).", "Register akademik: Nominalstil, Konjunktiv untuk menjaga jarak (was »besser« sei), konektor seperti indes, demgegenüber, mithin."],
    "Wer in der Kantine zum Obst statt zum Pudding greift, tut dies nicht immer aus freien Stücken. Mitunter wurde die Auslage schlicht so gestaltet, dass der Apfel auf Augenhöhe liegt und die Süßspeise am Ende der Theke. Solches Nudging, das sanfte Anstupsen zu erwünschtem Verhalten, wird auch von staatlichen Stellen erprobt. Doch darf ein Staat seine Bürgerinnen und Bürger auf diese Weise lenken?\nSeine Befürworter verweisen darauf, dass Nudges weder verbieten noch finanziell bestrafen. Die Wahlfreiheit bleibt formal unangetastet: Wer Pudding möchte, bekommt Pudding. Wird etwa die betriebliche Altersvorsorge zur Voreinstellung, aus der man aktiv austreten muss, sorgen erfahrungsgemäß deutlich mehr Menschen vor als bei einer bloßen Einladung. Ein Verbot oder eine Steuer wäre demgegenüber der weitaus massivere Eingriff. Überdies beeinflusst jede Umgebung ohnehin unsere Entscheidungen: Irgendetwas muss in der Kantine nun einmal auf Augenhöhe liegen. Neutralität ist hier gar nicht möglich; fraglich ist nur, nach welchen Kriterien gestaltet wird.\nIndes ist gerade diese Sanftheit der Kern des Problems. Ein Verbot wird öffentlich beschlossen, begründet und kann angefochten werden. Ein Nudge hingegen wirkt im Verborgenen; er setzt auf Denkabkürzungen, die uns gar nicht bewusst sind. Damit gerät er in Konflikt mit dem Ideal mündiger Bürger, die auf Grundlage von Argumenten entscheiden. Der Vorwurf der Bevormundung wiegt umso schwerer, als die Frage, was »besser« sei, keineswegs immer eindeutig zu beantworten ist.\nHinzu kommt die Missbrauchsgefahr. Dieselben Techniken nutzen Unternehmen, um Kundinnen und Kunden zu Abonnements oder zur Preisgabe von Daten zu verleiten. Wer staatliches Nudging rechtfertigt, sollte mithin Kriterien benennen, nach denen sich legitime von manipulativen Anstößen unterscheiden lassen.\nZentral scheint mir dabei die Transparenz. Ein Nudge, der offengelegt werden kann, ohne seine Wirkung einzubüßen, und der demokratischer Kontrolle unterliegt, ist weit weniger bedenklich als einer, der nur funktioniert, solange niemand ihn bemerkt.\nIm Ergebnis halte ich staatliches Nudging für vertretbar, sofern es offen kommuniziert, wissenschaftlich überprüft und auf Bereiche beschränkt wird, in denen über das Ziel weitgehend Einigkeit herrscht. Als Ersatz für politische Überzeugungsarbeit taugt es indes nicht.",
  ),
  eroerterung(
    3,
    "Expertise und Demokratie – sollte die Politik der Wissenschaft folgen?",
    "In Krisen wird regelmäßig gefordert, die Politik müsse »auf die Wissenschaft hören«. Andere warnen vor einer Herrschaft der Fachleute, die sich demokratischer Kontrolle entziehe.",
    [
      "Rolle wissenschaftlicher Erkenntnisse bei politischen Entscheidungen",
      "Unsicherheit und Dissens in der Forschung",
      "Wertfragen, die sich nicht wissenschaftlich klären lassen",
      "Vertrauen der Öffentlichkeit",
    ],
    ["Membedakan fakta dan penilaian nilai (aus Tatsachen folgen keine Entscheidungen) serta merumuskan pembagian peran yang jelas.", "Register akademik dengan Funktionsverbgefüge yang jarang (zur Disposition stellen, in Abrede stellen, Rechenschaft schulden)."],
    "»Hört auf die Wissenschaft!« Kaum eine Forderung ist in Krisenzeiten so populär und zugleich so missverständlich. Denn so sehr politische Entscheidungen auf gesichertem Wissen beruhen sollten, so wenig lassen sich die meisten von ihnen allein wissenschaftlich begründen. Im Folgenden möchte ich ausloten, wie weit die Politik der Wissenschaft folgen sollte.\nNiemand wird ernsthaft in Abrede stellen, dass Entscheidungen ohne Kenntnis der Faktenlage leichtfertig wären. Wer über Hochwasserschutz, Impfprogramme oder Energieversorgung befindet, ist auf Expertise angewiesen, die er selbst nicht besitzt. Eine Politik, die Befunde ignoriert, weil sie unbequem sind, gefährdet nicht nur das Gemeinwohl, sondern auch das Vertrauen in die Institutionen.\nAllerdings spricht die Wissenschaft selten mit einer Stimme. Gerade in jungen Forschungsfeldern ist Dissens nicht die Ausnahme, sondern der Normalfall, und Erkenntnisse sind stets vorläufig. Wer von der Forschung eindeutige Handlungsanweisungen erwartet, verkennt ihre Arbeitsweise. Revidiert sie dann ihre Einschätzung, wie es ihrem Wesen entspricht, wird ihr dies als Versagen ausgelegt.\nNoch gewichtiger ist ein grundsätzlicher Einwand: Aus Tatsachen allein folgen keine Entscheidungen. Die Wissenschaft kann darlegen, welche Folgen die Schließung von Schulen voraussichtlich hätte; ob der Gesundheitsschutz schwerer wiegt als das Recht auf Bildung, ist hingegen eine Wertfrage. Solche Abwägungen obliegen in einer Demokratie gewählten Vertretern, die sich dafür verantworten müssen, und nicht Fachgremien, die niemandem Rechenschaft schulden.\nDaraus folgt eine klare Arbeitsteilung. Die Wissenschaft liefert Befunde, benennt Unsicherheiten und zeigt Optionen samt ihren voraussichtlichen Folgen auf. Die Politik trifft auf dieser Grundlage Entscheidungen und legt offen, welche Werte sie dabei leiten. Verwischt man diese Grenze, nehmen beide Seiten Schaden: Die Politik versteckt sich hinter vermeintlichen Sachzwängen, und die Wissenschaft wird für Entscheidungen haftbar gemacht, die sie nie getroffen hat. Letztlich stünde damit ihre Glaubwürdigkeit selbst zur Disposition.\nNicht zuletzt hängt auch das Vertrauen der Öffentlichkeit an dieser Klarheit. Wer erlebt, dass politische Entscheidungen als alternativlose Folge wissenschaftlicher Erkenntnis ausgegeben werden, wird sich bei der nächsten Kehrtwende getäuscht fühlen, und zwar von beiden Seiten.\nDie Politik sollte der Wissenschaft also nicht folgen, wohl aber auf sie hören – ein feiner, doch entscheidender Unterschied.",
  ),
  // Tambahan
  eroerterung(
    3,
    "Studium für alle? Über den Wert der beruflichen Ausbildung",
    "Der Anteil junger Menschen, die ein Studium aufnehmen, ist in vielen Ländern stark gestiegen. Zugleich klagen Handwerksbetriebe und Pflegeeinrichtungen über fehlenden Nachwuchs. Manche sprechen bereits von einem »Akademisierungswahn«.",
    [
      "gesellschaftliches Ansehen von Studium und Ausbildung",
      "Bedarf des Arbeitsmarkts",
      "Bildungsgerechtigkeit und Aufstiegschancen",
      "Durchlässigkeit zwischen beiden Wegen",
    ],
    ["Istilah polemis dalam soal („Akademisierungswahn“) dikritisi sendiri, dan masalah gengsi dibedakan dari masalah struktur.", "Register akademik: Nominalstil, Konjunktiv untuk menjaga jarak, konektor seperti indes, mithin, demgegenüber."],
    "Dass immer mehr junge Menschen ein Studium aufnehmen, galt lange als Ausweis gesellschaftlichen Fortschritts. Inzwischen mehren sich die Stimmen, die von einem »Akademisierungswahn« sprechen und vor einem Mangel an Fachkräften im Handwerk und in der Pflege warnen. Vor diesem Hintergrund stellt sich die Frage, ob die Expansion der Hochschulen tatsächlich zu weit gegangen ist.\nZunächst verdient der polemische Begriff selbst eine kritische Betrachtung. Wer von »Wahn« spricht, unterstellt den Betroffenen, sie folgten einer irrationalen Mode. Demgegenüber handeln die meisten Abiturientinnen und Abiturienten durchaus rational: Ein Hochschulabschluss verspricht im Durchschnitt höhere Einkommen, ein geringeres Risiko der Arbeitslosigkeit und nicht zuletzt gesellschaftliches Ansehen. Das Problem liegt mithin weniger in den Entscheidungen Einzelner als in den Anreizen, auf die sie reagieren.\nGleichwohl ist nicht zu bestreiten, dass der Arbeitsmarkt ein Ungleichgewicht aufweist. Während in manchen Fächern Absolventinnen und Absolventen jahrelang befristete Stellen aneinanderreihen, bleiben Ausbildungsplätze für Elektrikerinnen oder Pflegekräfte unbesetzt. Ein Gemeinwesen, dessen Heizungen niemand mehr repariert, wird mit noch so vielen Masterabschlüssen wenig anfangen können. Hinzu kommt die Gefahr einer schleichenden Entwertung: Wo nahezu jeder einen Bachelor vorweisen kann, verlangen Arbeitgeber bald einen Master für Tätigkeiten, für die früher eine Lehre genügte.\nWenig überzeugend wäre es indes, den Zugang zu den Hochschulen künstlich zu verknappen. Gerade für Kinder aus Familien ohne akademische Tradition war die Öffnung der Universitäten ein entscheidender Weg zum sozialen Aufstieg; ihn wieder zu verengen, hieße, Bildungsgerechtigkeit einem kurzfristigen Arbeitsmarktkalkül zu opfern.\nZielführender erscheint mir, die berufliche Ausbildung aufzuwerten, und zwar nicht nur rhetorisch. Dazu gehören eine angemessene Bezahlung, echte Aufstiegsmöglichkeiten, etwa über den Meistertitel, und eine Durchlässigkeit, die es erlaubt, nach einer Ausbildung ohne Umwege ein Studium aufzunehmen und umgekehrt. In meinem Heimatland Indonesien gilt ein Universitätsabschluss vielen Familien als einzig respektabler Weg, was die Fixierung auf Titel noch verstärkt.\nAlles in allem halte ich nicht die Zahl der Studierenden für das Problem, sondern die Geringschätzung der Alternativen. Solange ein Handwerksberuf als zweite Wahl gilt, werden ihn nur wenige als erste wählen.",
  ),
];

// ----- Teil 2: menulis ulang teks ke jenis teks dan register lain -----

const schreiben2: Question[] = [
  // Dasar
  umformulierung(
    1,
    "Nachricht eines Kollegen an das Team",
    "Hi Leute,\nkurzes Update zum Betriebsausflug: Wird leider nix mit der Bootstour am 14. Juni, der Veranstalter hat uns abgesagt (Boot kaputt, ausgerechnet!). Wir haben aber schnell umgeplant. Wir gehen jetzt am selben Tag ins Freilichtmuseum, Führung ist um 10 gebucht, danach gibt's Grillen im Museumshof. Treffpunkt bleibt wie gehabt um halb neun vorm Haupteingang, Bus ist organisiert. Wer Vegetarier ist oder irgendwas nicht verträgt, bitte bis Freitag bei Sandra melden, sonst gibt's nur Würstchen ;-) Und unbedingt feste Schuhe, das Gelände ist riesig!\nLG Tom",
    "Formulieren Sie die Nachricht als offizielles Rundschreiben der Personalabteilung an alle Beschäftigten um.",
    ["Ungkapan santai (nix, Boot kaputt, ausgerechnet, ;-)) diganti bahasa resmi (aufgrund eines technischen Defekts, wir bitten Sie …)."],
    "Rundschreiben der Personalabteilung\nAn alle Mitarbeiterinnen und Mitarbeiter\n\nBetriebsausflug am 14. Juni: geänderter Programmablauf\n\nSehr geehrte Kolleginnen und Kollegen,\n\nleider müssen wir Ihnen mitteilen, dass die im Rahmen unseres Betriebsausflugs geplante Bootsfahrt nicht stattfinden kann. Der Veranstalter hat die Fahrt aufgrund eines technischen Defekts am Schiff kurzfristig abgesagt.\n\nWir freuen uns jedoch, Ihnen für denselben Tag ein Ersatzprogramm anbieten zu können. Um 10 Uhr beginnt eine Führung durch das Freilichtmuseum, im Anschluss laden wir Sie zu einem gemeinsamen Grillen im Museumshof ein.\n\nDer Treffpunkt bleibt unverändert: Wir treffen uns um 8.30 Uhr vor dem Haupteingang. Für die An- und Abreise steht ein Bus zur Verfügung.\n\nSollten Sie sich vegetarisch ernähren oder bestimmte Lebensmittel nicht vertragen, bitten wir Sie, dies bis Freitag unserer Kollegin Sandra aus dem Organisationsteam mitzuteilen, damit wir die Verpflegung entsprechend planen können. Da das Museumsgelände sehr weitläufig ist, empfehlen wir Ihnen zudem festes Schuhwerk.\n\nWir freuen uns auf einen abwechslungsreichen gemeinsamen Tag.\n\nMit freundlichen Grüßen\nIhre Personalabteilung",
  ),
  umformulierung(
    1,
    "Sprachnachricht an eine Freundin aus dem Urlaub",
    "Du glaubst nicht, was wir hier erleben! Im Prospekt stand ja »ruhige Lage mit Meerblick«, von wegen. Vom Zimmer aus guckt man genau auf die Baustelle nebenan, und ab sieben Uhr morgens wird gehämmert. Die Klimaanlage ist seit Dienstag hinüber, wir haben's dreimal an der Rezeption gesagt, passiert ist null. Und das Frühstück, na ja, um halb zehn ist das Buffet praktisch leer geräumt. Für 140 Euro die Nacht ist das echt eine Frechheit. Ich schreib denen nach dem Urlaub, so viel steht fest. Ein Teil vom Geld muss zurück!",
    "Schreiben Sie nach Ihrer Rückkehr auf Grundlage dieser Sprachnachricht eine formelle Beschwerde an die Hotelleitung.",
    ["Keluhan disusun berurutan dengan fakta yang bisa diperiksa, lalu tuntutan yang jelas (angemessene Teilerstattung) tanpa nada marah."],
    "Beschwerde über meinen Aufenthalt in Ihrem Hotel\n\nSehr geehrte Damen und Herren,\n\nhiermit möchte ich mich über erhebliche Mängel während meines Aufenthalts in Ihrem Haus beschweren.\n\nIn Ihrem Prospekt wird das Hotel mit einer »ruhigen Lage mit Meerblick« beworben. Tatsächlich blickte man von unserem Zimmer jedoch unmittelbar auf eine benachbarte Baustelle, auf der bereits ab sieben Uhr morgens gearbeitet wurde. An Erholung war unter diesen Umständen nicht zu denken.\n\nDarüber hinaus fiel die Klimaanlage in unserem Zimmer ab Dienstag vollständig aus. Obwohl wir den Defekt insgesamt dreimal an der Rezeption gemeldet haben, wurde er nicht behoben.\n\nAuch das Frühstück entsprach nicht den Erwartungen, die man an ein Hotel dieser Preisklasse stellen darf. Bereits gegen halb zehn war das Buffet weitgehend leer.\n\nAngesichts eines Zimmerpreises von 140 Euro pro Nacht halte ich diese Mängel für nicht hinnehmbar. Ich bitte Sie daher, mir einen angemessenen Teil des Reisepreises zu erstatten, und sehe Ihrer Stellungnahme innerhalb von zwei Wochen entgegen.\n\nMit freundlichen Grüßen",
  ),
  // Menengah
  umformulierung(
    2,
    "Stichwortartige Notizen aus einer Vereinssitzung",
    "Sitzung Bürgerverein Nordviertel\n– Spielplatz Lindenstraße: Geräte seit Monaten gesperrt (Sicherheitsprüfung), Stadt: kein Geld vor nächstem Haushalt\n– Idee: Spendenaktion + Arbeitseinsatz der Mitglieder (Rasen neu, Bänke streichen)\n– Holzbau Krüger: Material zum Selbstkostenpreis\n– Ziel: 8.000 € bis Ende Mai\n– Auftakt: Sommerfest 3. Mai, Kuchenverkauf, Tombola\n– Genehmigung der Stadt nötig, Antrag läuft\n– Kontakt: Frau Demir (Vorsitzende)",
    "Verfassen Sie auf Grundlage der Notizen eine Pressemitteilung des Bürgervereins für die Lokalzeitung.",
    ["Bentuk siaran pers: judul informatif, paragraf pembuka yang menjawab siapa–apa–mengapa, rincian, lalu kontak; sudut pandang orang ketiga."],
    "Pressemitteilung des Bürgervereins Nordviertel\n\nBürgerverein will Spielplatz in der Lindenstraße wieder nutzbar machen\n\nSeit Monaten sind die Spielgeräte auf dem Spielplatz in der Lindenstraße nach einer Sicherheitsprüfung gesperrt. Da die Stadt nach eigenen Angaben vor dem nächsten Haushalt keine Mittel für eine Instandsetzung bereitstellen kann, ergreift nun der Bürgerverein Nordviertel die Initiative. Das hat der Verein auf seiner jüngsten Sitzung beschlossen.\n\nGeplant ist eine Kombination aus Spendenaktion und ehrenamtlichem Arbeitseinsatz. Vereinsmitglieder wollen unter anderem den Rasen erneuern und die Bänke streichen. Unterstützung erhält der Verein von der Firma Holzbau Krüger, die das benötigte Material zum Selbstkostenpreis liefert. Ziel ist es, bis Ende Mai 8.000 Euro zu sammeln.\n\nDen Auftakt bildet das Sommerfest am 3. Mai, bei dem ein Kuchenverkauf und eine Tombola stattfinden. Die Einnahmen sind für die Sanierung des Spielplatzes bestimmt.\n\nVoraussetzung für die Arbeiten ist eine Genehmigung der Stadt; ein entsprechender Antrag wurde bereits gestellt.\n\nFür Rückfragen steht die Vorsitzende des Bürgervereins, Frau Demir, zur Verfügung.",
  ),
  umformulierung(
    2,
    "Amtliche Bekanntmachung der Stadtverwaltung",
    "Zur Gewährleistung der Verkehrssicherheit sowie zur Durchführung von Instandsetzungsmaßnahmen an der Fahrbahndecke erfolgt im Zeitraum vom 2. bis einschließlich 20. September eine Vollsperrung der Bahnhofstraße im Abschnitt zwischen Marktplatz und Schillerstraße. Die Umleitung des Fahrzeugverkehrs erfolgt über die Ringstraße. Die Erreichbarkeit der Anliegergrundstücke für Rettungsfahrzeuge ist jederzeit sichergestellt. Für Anwohnerinnen und Anwohner besteht nach vorheriger Anmeldung beim Ordnungsamt die Möglichkeit der Inanspruchnahme von Ersatzparkflächen auf dem Gelände des ehemaligen Güterbahnhofs. Die Haltestelle »Bahnhofstraße« der Buslinie 4 entfällt für die Dauer der Maßnahme ersatzlos. Für entstehende Beeinträchtigungen wird um Verständnis gebeten.",
    "Schreiben Sie die Bekanntmachung für die Rubrik »Kurz erklärt« im Gemeindeblatt um: verständlich, freundlich und im Verbalstil, ohne Informationen wegzulassen.",
    ["Arah kebalikan: Nominalstil diurai menjadi kalimat verbal (erfolgt eine Vollsperrung → wird gesperrt), pasif kaku diganti sapaan langsung (Sie können …), tanpa kehilangan satu pun informasi."],
    "Kurz erklärt: Bahnhofstraße fast drei Wochen gesperrt\n\nVom 2. bis zum 20. September ist die Bahnhofstraße zwischen Marktplatz und Schillerstraße komplett gesperrt. Der Grund: Die Fahrbahn ist beschädigt und wird repariert, damit alle dort wieder sicher unterwegs sein können. Betroffen sind Autofahrer, Anwohnerinnen und Anwohner sowie alle, die mit dem Bus fahren. Hier die wichtigsten Informationen im Überblick.\n\nWas bedeutet das für Sie?\n\nWenn Sie mit dem Auto unterwegs sind, nehmen Sie bitte die Umleitung über die Ringstraße. Krankenwagen und Feuerwehr kommen aber jederzeit zu allen Häusern in der Straße durch.\n\nSie wohnen in der Bahnhofstraße und brauchen einen Parkplatz? Dann können Sie auf dem Gelände des ehemaligen Güterbahnhofs parken. Melden Sie sich dafür bitte vorher beim Ordnungsamt an.\n\nWenn Sie mit dem Bus fahren, beachten Sie bitte: Die Linie 4 hält während der Bauarbeiten nicht an der Haltestelle »Bahnhofstraße«. Eine Ersatzhaltestelle gibt es leider nicht.\n\nWir wissen, dass die Bauarbeiten für viele von Ihnen Umstände bedeuten, und danken Ihnen für Ihr Verständnis.",
  ),
  // Mahir
  umformulierung(
    3,
    "Beitrag aus einem Tierblog",
    "Leute, haltet euch fest: Kraken sind die heimlichen Genies der Meere! Die Viecher können Schraubgläser aufdrehen, aus Aquarien ausbüxen und angeblich sogar Menschen auseinanderhalten. Und jetzt kommt's: Der Großteil ihrer Nervenzellen sitzt gar nicht im Kopf, sondern in den Armen. Jeder Arm denkt quasi selbst mit! Krass, oder? Manche Forscher sagen sogar, Kraken hätten so was wie Bewusstsein. Ob das stimmt, weiß natürlich keiner so genau, aber ehrlich, wer so clever ist, muss doch irgendwas fühlen. Schade nur, dass die meisten bloß ein, zwei Jahre alt werden.",
    "Formulieren Sie den Blogbeitrag in einen sachlichen Abschnitt für ein populärwissenschaftliches Sachbuch um. Unterscheiden Sie dabei klar zwischen Beobachtungen, Vermutungen und persönlicher Meinung.",
    ["Tingkat kepastian ditandai dengan tepat: belegen, deuten darauf hin, gilt als umstritten; opini pribadi penulis blog tidak diambil sebagai fakta.", "Gaya ilmiah populer: Nominalstil wajar, tanpa sapaan, seruan, atau kata seperti Viecher, krass, quasi."],
    "Kraken gelten als außergewöhnlich lernfähige Tiere. Beobachtungen in Labor und Aquarium zeigen, dass sie in der Lage sind, Schraubverschlüsse von Gläsern zu öffnen, und es wird immer wieder berichtet, dass Tiere aus ihren Becken entweichen. Diese Berichte beruhen allerdings überwiegend auf Einzelbeobachtungen und lassen sich daher nur mit Vorsicht verallgemeinern. Einige Untersuchungen deuten zudem darauf hin, dass Kraken einzelne Menschen voneinander unterscheiden können; dieser Befund gilt allerdings noch nicht als abschließend gesichert.\n\nBemerkenswert ist der Aufbau ihres Nervensystems. Der überwiegende Teil der Nervenzellen befindet sich nicht im Gehirn, sondern in den Armen. Diese verfügen dadurch über ein beträchtliches Maß an Eigenständigkeit und können bestimmte Bewegungsabläufe weitgehend selbstständig steuern.\n\nOb Kraken über eine Form von Bewusstsein oder Empfindungsfähigkeit verfügen, ist in der Forschung umstritten. Während einige Fachleute dies für möglich halten, geben andere zu bedenken, dass sich aus komplexem Verhalten nicht ohne Weiteres auf inneres Erleben schließen lässt.\n\nAuffällig ist schließlich die vergleichsweise kurze Lebensdauer: Die meisten Arten werden lediglich ein bis zwei Jahre alt. Sie steht damit in bemerkenswertem Kontrast zu den kognitiven Fähigkeiten der Tiere.",
  ),
  umformulierung(
    3,
    "Wörtliche Aussagen der Bürgermeisterin in einem Gespräch",
    "Auszüge aus einem Gespräch mit Bürgermeisterin Dr. Petra Hollmann:\n»Wir werden die Stadtbibliothek nicht schließen, das kann ich Ihnen versprechen.«\n»Die Öffnungszeiten müssen wir allerdings einschränken, weil uns zwei Stellen fehlen.«\n»Ich habe den Eindruck, dass einige im Stadtrat den Wert der Bibliothek unterschätzen.«\n»Wenn das Land seine Zuschüsse nicht erhöht, können wir auch das Programm für Schulklassen nicht mehr in vollem Umfang anbieten.«\n»Ob ein Förderverein helfen kann, prüfen wir gerade.«",
    "Schreiben Sie auf Grundlage der Aussagen einen kurzen Zeitungsbericht. Geben Sie die Aussagen in indirekter Rede wieder, variieren Sie die redeeinleitenden Verben und ordnen Sie die Informationen sinnvoll.",
    ["Kalimat tak langsung dengan Konjunktiv I (sie werde, komme, könne); bila Konjunktiv I sama dengan indikatif, dipakai Konjunktiv II (fehlten, unterschätzten).", "Kata pengantar kutipan bervariasi dan bermakna tepat (versichern, einräumen, kritisieren, warnen); kata ganti dan keterangan waktu/tempat disesuaikan (wir → die Stadt)."],
    "Stadtbibliothek bleibt geöffnet, aber mit kürzeren Öffnungszeiten\n\nDie Stadtbibliothek wird nicht geschlossen. Das hat Bürgermeisterin Dr. Petra Hollmann im Gespräch mit unserer Zeitung versichert. Eine Schließung komme nicht in Frage, betonte sie; dies könne sie den Bürgerinnen und Bürgern ausdrücklich versprechen. Eine uneingeschränkte Entwarnung ist das allerdings nicht.\n\nSo räumte Hollmann ein, dass die Stadt die Öffnungszeiten einschränken müsse. Der Bibliothek fehlten derzeit zwei Stellen. Wie stark die Öffnungszeiten verkürzt werden sollen, ließ die Bürgermeisterin offen.\n\nDeutliche Kritik übte die Bürgermeisterin an Teilen des Stadtrats. Sie habe den Eindruck, dass einige Ratsmitglieder den Wert der Bibliothek unterschätzten.\n\nZugleich nahm sie das Land in die Pflicht. Sollten die Zuschüsse nicht erhöht werden, könne die Stadt auch das Programm für Schulklassen nicht mehr in vollem Umfang anbieten, warnte Hollmann. Eine konkrete Summe nannte sie dabei nicht.\n\nOb ein Förderverein die Bibliothek unterstützen könne, werde zurzeit geprüft, so die Bürgermeisterin. Eine Entscheidung darüber steht demnach noch aus.",
  ),
  // Tambahan
  umformulierung(
    2,
    "Zusammenfassung einer Studie in einer Fachzeitschrift",
    "Ziel der vorliegenden Untersuchung war es, den Effekt kurzer Bewegungseinheiten nach Mahlzeiten auf den postprandialen Blutzuckerverlauf zu evaluieren. Hierzu absolvierten 48 Probandinnen und Probanden im Alter von 45 bis 70 Jahren über einen Zeitraum von zwölf Wochen im Anschluss an Mittag- und Abendessen einen jeweils zehnminütigen Spaziergang. Die Kontrollgruppe (n = 46) behielt ihre gewohnte Lebensweise bei. In der Interventionsgruppe zeigte sich ein signifikant geringerer Anstieg der Blutzuckerwerte nach den Mahlzeiten. Ein Effekt auf das Körpergewicht konnte im Untersuchungszeitraum nicht nachgewiesen werden. Limitierend ist anzumerken, dass die Studie nicht verblindet durchgeführt werden konnte und Teilnehmende mit Diabetes-Medikation ausgeschlossen wurden. Weitere Untersuchungen an größeren Stichproben sind erforderlich.",
    "Formulieren Sie die Zusammenfassung in einen kurzen Beitrag für das Mitgliedermagazin einer Krankenkasse um: allgemein verständlich, ansprechend und ohne Fachjargon.",
    ["Istilah teknis diurai menjadi bahasa sehari-hari (postprandial → nach dem Essen, Kontrollgruppe → Vergleichsgruppe, nicht verblindet → die Teilnehmenden wussten, zu welcher Gruppe sie gehörten).", "Keterbatasan studi tetap disebut dengan jujur; hasilnya tidak dilebih-lebihkan menjadi janji kesehatan."],
    "Nach dem Essen eine Runde um den Block\n\nEin kurzer Spaziergang nach dem Essen kann sich offenbar günstig auf den Blutzucker auswirken. Das legt eine neue Studie nahe, die kürzlich in einer Fachzeitschrift erschienen ist.\n\nFür die Untersuchung gingen 48 Frauen und Männer zwischen 45 und 70 Jahren zwölf Wochen lang nach dem Mittag- und dem Abendessen jeweils zehn Minuten spazieren. Eine Vergleichsgruppe von 46 Personen lebte wie gewohnt weiter. Das Ergebnis: Bei den Spaziergängerinnen und Spaziergängern stieg der Blutzucker nach den Mahlzeiten deutlich weniger stark an als in der Vergleichsgruppe. Abgenommen haben sie in dieser Zeit allerdings nicht.\n\nGanz so eindeutig, wie es zunächst klingt, ist das Ergebnis jedoch noch nicht. Die Teilnehmenden wussten nämlich, zu welcher Gruppe sie gehörten, und das könnte das Ergebnis beeinflusst haben. Außerdem durften Menschen, die Medikamente gegen Diabetes einnehmen, an der Studie nicht teilnehmen. Ob der Spaziergang auch ihnen hilft, ist also noch offen. Die Forschenden betonen deshalb selbst, dass weitere Studien mit deutlich mehr Teilnehmenden nötig sind.\n\nWer an Diabetes erkrankt ist und seinen Alltag umstellen möchte, sollte das am besten vorher mit der Ärztin oder dem Arzt besprechen.",
  ),
];

// ================= SPRECHEN =================

// ----- Teil 1: presentasi sekitar 4 menit -----

const sprechen1: Question[] = [
  // Dasar
  vortrag(
    1,
    "Ehrenamt – unbezahlbar oder ausgenutzt?",
    ["Bedeutung für die Gesellschaft", "Motive der Ehrenamtlichen", "Ehrenamt als Ersatz für bezahlte Arbeit", "Formen der Anerkennung", "Ehrenamt in Ihrem Heimatland"],
    ["Contoh konkret dari negara asal (mis. gotong royong) yang dikaitkan dengan pertanyaan pokok, bukan sekadar cerita."],
    "Mein Vortrag widmet sich dem Ehrenamt, und zwar unter der Frage, ob freiwilliges Engagement eine unbezahlbare Stütze der Gesellschaft ist oder ob es mitunter ausgenutzt wird. Ich werde zunächst auf die Bedeutung des Ehrenamts eingehen, anschließend eine kritische Seite beleuchten und zum Schluss meine eigene Einschätzung darlegen.\nOhne Ehrenamtliche würde vieles schlicht nicht funktionieren. Man denke an die freiwillige Feuerwehr, an Sportvereine, an Tafeln oder an Menschen, die Neuankömmlinge bei Behördengängen begleiten. Dabei profitieren nicht nur die Empfänger. Viele Engagierte berichten, dass sie Sinn erfahren, neue Kontakte knüpfen und Fähigkeiten erwerben, die ihnen auch beruflich zugutekommen.\nAllerdings hat das Ehrenamt auch eine Schattenseite. Wenn in Pflegeheimen oder Schulen Freiwillige Aufgaben übernehmen, für die eigentlich Fachpersonal eingestellt werden müsste, wird Engagement zum Lückenbüßer. Der Staat spart, und die Ehrenamtlichen tragen eine Verantwortung, für die sie weder ausgebildet noch abgesichert sind. Man könnte einwenden, jede Hilfe sei besser als keine. Kurzfristig mag das stimmen, langfristig aber verdeckt es strukturelle Probleme.\nIn meinem Heimatland Indonesien spielt gegenseitige Hilfe, das sogenannte Gotong Royong, traditionell eine große Rolle. Nachbarn bauen gemeinsam, reinigen Straßen oder unterstützen Familien bei Festen. Auch dort stellt sich aber die Frage, wo Nachbarschaftshilfe endet und staatliche Verantwortung beginnt.\nUnterm Strich halte ich das Ehrenamt für unverzichtbar, aber nicht für einen Ersatz. Es sollte dort wirken, wo es menschliche Zuwendung ergänzt, und nicht dort, wo es fehlende Stellen kaschiert. Dafür braucht es klare Grenzen und eine Anerkennung, die über warme Worte hinausgeht, etwa durch Weiterbildungen oder Vergünstigungen. Vielen Dank für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    1,
    "Fremdsprachen lernen, wenn Maschinen übersetzen – lohnt sich das noch?",
    ["Leistungen und Grenzen von Übersetzungsprogrammen", "Sprache und Kultur", "Beruf und Karriere", "Sprachenlernen als geistiges Training", "Mehrsprachigkeit in Ihrem Heimatland"],
    ["Menyebut kelebihan program penerjemah secara adil sebelum membahas batasnya."],
    "In meinem Vortrag möchte ich der Frage nachgehen, ob es sich noch lohnt, Fremdsprachen zu lernen, wenn Übersetzungsprogramme uns in Sekunden jeden Text übertragen. Ich gehe zuerst auf die Leistungen dieser Programme ein, danach auf das, was sie nicht leisten können, und schließe mit meinem Fazit.\nZunächst muss man fair sein. Übersetzungsprogramme sind für viele Zwecke eine enorme Hilfe. Wer im Ausland eine Speisekarte entziffern oder eine einfache E-Mail verstehen möchte, kommt damit oft gut zurecht. Für Reisende und für den schnellen Austausch von Informationen haben sie vieles erleichtert.\nAllerdings ist Kommunikation mehr als der Austausch von Informationen. Wer eine Sprache beherrscht, versteht auch Anspielungen, Humor und das, was zwischen den Zeilen steht. In einem Gespräch, das über ein Gerät läuft, geht genau das häufig verloren. Außerdem entsteht Vertrauen eher, wenn man sich direkt anspricht, als wenn jeder Satz durch ein Programm wandert. Das gilt im Privatleben ebenso wie bei geschäftlichen Verhandlungen.\nMan könnte einwenden, dass die Programme immer besser werden. Das mag sein. Doch selbst eine perfekte Übersetzung ersetzt nicht die Erfahrung, sich in einer anderen Sprache selbst auszudrücken. Wer eine Sprache lernt, lernt nämlich auch eine andere Art, die Welt zu sehen.\nIn Indonesien sprechen viele Menschen neben der Landessprache noch eine Regionalsprache, und ich habe oft erlebt, wie anders man behandelt wird, wenn man jemanden in seiner eigenen Sprache anspricht. Diese Erfahrung kann mir kein Gerät abnehmen.\nMein Fazit lautet: Übersetzungsprogramme sind nützliche Werkzeuge, aber kein Ersatz für Sprachkenntnisse. Wer eine Fremdsprache lernt, investiert nicht nur in seine Karriere, sondern in Begegnungen, die kein Programm vermitteln kann. Vielen Dank.",
  ),
  // Menengah
  vortrag(
    2,
    "Die Stadt der kurzen Wege – Zukunftsmodell oder Utopie?",
    ["Alltag ohne lange Wege", "Klima und Gesundheit", "Mieten und Verdrängung", "Unterschiede zwischen Stadt und Land", "Beispiele aus Ihrem Heimatland"],
    ["Menunjukkan efek samping yang tidak langsung terlihat (mis. sewa naik di kawasan yang ideal)."],
    "Stellen Sie sich vor, Sie könnten Ihren Arbeitsplatz, die Schule Ihrer Kinder, den Supermarkt und die Arztpraxis in einer Viertelstunde zu Fuß oder mit dem Fahrrad erreichen. Genau das verspricht das Konzept der Stadt der kurzen Wege. In meinem Vortrag möchte ich erörtern, ob es sich dabei um ein tragfähiges Zukunftsmodell oder um eine schöne Utopie handelt. Ich beginne mit den Chancen, gehe dann auf die Hindernisse ein und ziehe abschließend ein Fazit.\nDie Vorteile sind auf den ersten Blick bestechend. Wer nicht täglich lange pendeln muss, gewinnt Zeit, spart Geld und bewegt sich mehr. Zugleich nimmt der Autoverkehr ab, was die Luft verbessert und Platz für Grünflächen schafft. Und Viertel, in denen Menschen nicht nur schlafen, sondern auch einkaufen und arbeiten, sind belebter und oft auch sicherer.\nBei näherem Hinsehen zeigen sich jedoch erhebliche Schwierigkeiten. Arbeitsplätze lassen sich nicht beliebig verteilen; ein Krankenhaus oder eine Universität kann nicht in jedem Viertel stehen. Zudem besteht die Gefahr, dass gerade gut ausgestattete Viertel so begehrt werden, dass die Mieten steigen und Menschen mit geringem Einkommen an den Stadtrand ausweichen müssen, wo die Wege dann umso länger sind. Auf dem Land stößt das Konzept ohnehin an Grenzen, weil schlicht zu wenige Menschen in der Nähe wohnen.\nIn Jakarta verbringen viele Menschen täglich Stunden im Stau. Gerade dort würde ich mir mehr Nähe zwischen Wohnen und Arbeiten wünschen. Allerdings sehe ich auch, dass sich eine über Jahrzehnte gewachsene Metropole nicht von heute auf morgen umbauen lässt.\nUnterm Strich halte ich die Stadt der kurzen Wege weniger für einen fertigen Bauplan als für eine Richtschnur. Wer neue Viertel plant oder alte umgestaltet, sollte sich an ihr orientieren, ohne zu erwarten, dass jede Stadt vollständig nach diesem Muster funktionieren kann. Ich danke Ihnen für Ihre Aufmerksamkeit.",
  ),
  vortrag(
    2,
    "Wie sollte eine Gesellschaft an schwierige Kapitel ihrer Geschichte erinnern?",
    ["Gedenkstätten und Denkmäler", "Schule und Unterricht", "Zeitzeugen", "Erinnerung und Versöhnung", "Erinnerungskultur in Ihrem Heimatland"],
    ["Menanggapi argumen „lebih baik melihat ke depan“ secara serius sebelum membantahnya."],
    "Jede Gesellschaft hat Kapitel in ihrer Geschichte, auf die sie nicht stolz sein kann. Die Frage ist, wie sie mit ihnen umgeht: Soll man an sie erinnern, auch wenn es schmerzt, oder ist es klüger, nach vorn zu schauen? Ich möchte zunächst einige Formen des Erinnerns vorstellen, dann auf die Schwierigkeiten eingehen und schließlich meine eigene Position darlegen.\nErinnerung kann viele Formen annehmen. Gedenkstätten machen das Geschehene an einem konkreten Ort sichtbar. Im Unterricht lernen junge Menschen, wie es zu Unrecht kommen konnte und welche Rolle gewöhnliche Menschen dabei spielten. Besonders eindrücklich sind Begegnungen mit Zeitzeugen, die aus eigener Erfahrung berichten. Deutschland wird in diesem Zusammenhang häufig genannt, weil die Auseinandersetzung mit der eigenen Vergangenheit dort einen festen Platz im öffentlichen Leben hat.\nDoch Erinnern ist nicht ohne Tücken. Wenn die Zeitzeugen nicht mehr leben, droht die Erinnerung zu einem Ritual zu erstarren, das vor allem aus Gedenktagen und Kranzniederlegungen besteht. Zudem wird oft darüber gestritten, wessen Leid erinnert wird und wessen nicht. Man könnte daher einwenden, ständiges Erinnern halte alte Wunden offen und erschwere die Versöhnung.\nDiesem Einwand möchte ich widersprechen. Wunden, über die nicht gesprochen wird, heilen nicht, sie werden nur verdeckt. Auch in meinem Heimatland gibt es Kapitel, über die lange kaum offen gesprochen wurde, und ich habe den Eindruck, dass gerade dieses Schweigen das Misstrauen zwischen manchen Gruppen bewahrt hat.\nMein Fazit lautet daher: Eine Gesellschaft sollte erinnern, aber nicht nur in feierlichen Formen. Lebendig bleibt Erinnerung vor allem dann, wenn sie Fragen an die Gegenwart stellt, etwa die, wie wir mit Minderheiten umgehen. Vielen Dank.",
  ),
  // Mahir
  vortrag(
    3,
    "Vom Wert des Scheiterns",
    ["Fehlerkultur in Schule und Beruf", "Scheitern in Wissenschaft und Unternehmertum", "Grenzen der Verklärung des Scheiterns", "soziale Absicherung", "kulturelle Unterschiede"],
    ["Bersikap kritis terhadap slogan populer itu sendiri dan menawarkan pembedaan konseptual (risiko terukur vs. kejatuhan eksistensial).", "Register tinggi dengan ironi yang terkendali dan Funktionsverbgefüge (Rechnung tragen, in Verruf geraten)."],
    "»Scheitern als Chance« – kaum eine Formel hat in Ratgebern und auf Konferenzbühnen eine solche Karriere gemacht. Ich möchte der Frage nachgehen, was am Lob des Scheiterns berechtigt ist und wo es in Verklärung umschlägt. Dazu beleuchte ich zunächst den Nutzen von Fehlern, betrachte dann die Kehrseite des Arguments und schlage schließlich eine Unterscheidung vor, die mir weiterführend erscheint.\nDass man aus Fehlern lernt, ist eine Binsenweisheit, und doch wird ihr in der Praxis erstaunlich wenig Rechnung getragen. In vielen Schulen gilt der Fehler nach wie vor als Makel, der mit Punktabzug geahndet wird, nicht als Hinweis darauf, wo das Verständnis noch hakt. Die Wissenschaft hingegen lebt geradezu vom Scheitern: Eine widerlegte Hypothese ist kein Unglück, sondern ein Erkenntnisgewinn. Und in Bereichen, in denen Fehler fatale Folgen haben können, etwa in der Luftfahrt, hat man gelernt, dass offen gemeldete Beinahe-Unfälle die Sicherheit erhöhen.\nAllerdings hat die Feier des Scheiterns eine eigentümliche Schlagseite. Erzählt wird sie meist von jenen, die es am Ende doch geschafft haben. Die Gründerin, deren drittes Unternehmen floriert, spricht gern über die ersten beiden Pleiten; wer nach der ersten in der Privatinsolvenz landete, wird selten auf Podien eingeladen. Scheitern ist eben vor allem dann eine Chance, wenn man es sich leisten kann.\nIch schlage daher vor, zwischen zwei Arten des Scheiterns zu unterscheiden: dem kalkulierten Risiko, das abgesichert ist, und dem existenziellen Absturz, der Lebensentwürfe zerstört. Ersteres sollten Schulen und Unternehmen ermutigen. Letzteres zu verklären, wäre zynisch; hier sind soziale Sicherungssysteme gefragt, nicht Motivationssprüche.\nMein Fazit lautet: Eine Kultur, die Fehler zulässt, ist klüger als eine, die sie bestraft. Wer das Scheitern aber zur Tugend an sich erhebt, verwechselt die Ausnahme mit der Regel. Vielen Dank.",
  ),
  vortrag(
    3,
    "Kann Journalismus neutral sein?",
    ["Objektivität als Ideal", "Auswahl und Gewichtung von Nachrichten", "Bericht und Kommentar", "Vertrauen in Medien", "Medienlandschaft in Ihrem Heimatland"],
    ["Merumuskan tesis yang tajam lalu menolak kesimpulan keliru yang tampak dekat (kalau tidak netral, berarti semua hanya opini).", "Bahasa akademik: Nominalstil, penghubung seperti indes, mithin, meines Erachtens; ungkapan seperti zu erkennen geben."],
    "Neutralität gilt als Gütesiegel des Journalismus. Wer einem Medium Parteilichkeit vorwirft, will es in der Regel diskreditieren. Ich möchte die These vertreten, dass vollständige Neutralität eine Illusion ist, dass daraus aber keineswegs folgt, jeder Bericht sei bloße Meinung. Dazu zeige ich zunächst, wo Neutralität an ihre Grenzen stößt, weise dann einen naheliegenden Fehlschluss zurück und lege schließlich dar, was an ihre Stelle treten könnte.\nBereits bevor ein einziger Satz geschrieben ist, fallen Entscheidungen, die nicht neutral sein können. Welches Ereignis wird berichtet, welches nicht? Wer kommt zu Wort, an welcher Stelle, mit wie vielen Zeilen? Selbst die Wortwahl ist niemals unschuldig: Ob man von einer Reform oder von Kürzungen spricht, lenkt die Wahrnehmung, bevor das erste Argument fällt.\nDaraus zu schließen, Journalismus sei ohnehin nur Meinung im Gewand der Information, wäre indes ein Fehlschluss, und zwar ein folgenreicher. Denn zwischen der unerreichbaren vollkommenen Neutralität und bloßer Parteinahme liegt ein weites Feld handwerklicher Standards: Fakten prüfen, die Gegenseite anhören, Quellen offenlegen, Bericht und Kommentar trennen. Wer diese Unterscheidung einebnet, liefert all jenen ein bequemes Argument, die jede unliebsame Nachricht als Propaganda abtun wollen.\nAn die Stelle der Neutralität sollte meines Erachtens die Transparenz treten. Ein Medium, das offenlegt, wie es zu seiner Auswahl kommt, und Fehler sichtbar korrigiert, verdient mehr Vertrauen als eines, das Unparteilichkeit lediglich behauptet. Auch mit Blick auf die vielfältige Medienlandschaft in Indonesien scheint mir das die entscheidende Frage zu sein: nicht, ob ein Medium eine Haltung hat, sondern ob es sie zu erkennen gibt.\nMein Fazit: Neutralität ist kein Zustand, den man erreicht, sondern ein Maßstab, an dem man sich abarbeitet. Gerade weil sie unerreichbar ist, darf man sie nicht aufgeben. Vielen Dank.",
  ),
  // Tambahan
  vortrag(
    1,
    "Draußen lernen – sollte Unterricht öfter im Freien stattfinden?",
    ["Gesundheit und Bewegung", "Lernerfolg und Konzentration", "Organisation und Sicherheit", "Rolle der Lehrkräfte", "Schulalltag in Ihrem Heimatland"],
    ["Hambatan praktis (cuaca, pengawasan, kurikulum) disebut dengan jujur sebelum menarik kesimpulan."],
    "Ich möchte heute der Frage nachgehen, ob Unterricht häufiger im Freien stattfinden sollte, etwa im Wald, im Park oder auf dem Schulhof. Dazu werde ich zunächst die Vorteile des Lernens draußen erläutern, dann auf einige praktische Einwände eingehen und schließlich mein Fazit ziehen.\nViele Kinder verbringen heute den größten Teil ihres Tages in geschlossenen Räumen, erst in der Schule, dann zu Hause vor Bildschirmen. Unterricht im Freien bringt sie in Bewegung, und Lehrkräfte berichten, dass sich Kinder danach oft besser konzentrieren können. Hinzu kommt, dass sich manche Inhalte draußen viel anschaulicher vermitteln lassen. Wer im Wald die Höhe eines Baumes schätzt und dann nachmisst, versteht Geometrie vermutlich besser als mit einem Arbeitsblatt.\nMan könnte einwenden, dass Unterricht im Freien schwer zu organisieren sei. Bei Regen oder großer Hitze ist er kaum möglich, und eine Lehrkraft allein kann eine Klasse von dreißig Kindern im Wald nur schwer beaufsichtigen. Außerdem eignen sich nicht alle Fächer gleichermaßen dafür. Diese Einwände sind berechtigt, sprechen aber eher für eine kluge Planung als gegen die Idee selbst.\nIn meinem Heimatland Indonesien ist es tagsüber oft sehr heiß, weshalb Unterricht draußen meist nur am frühen Morgen sinnvoll ist. Trotzdem gibt es dort Schulen, die Schulgärten angelegt haben, in denen die Kinder Gemüse anbauen und dabei viel über Biologie lernen.\nUnterm Strich spricht vieles dafür, regelmäßig, etwa einmal pro Woche, im Freien zu unterrichten, ohne den Unterricht im Klassenzimmer ganz zu ersetzen. Vielen Dank für Ihre Aufmerksamkeit, ich freue mich auf Ihre Fragen.",
  ),
];

// ----- Teil 2: diskusi dengan pasangan sekitar 6 menit -----

const sprechen2: Question[] = [
  // Dasar
  diskussion(
    1,
    "Sollten soziale Netzwerke erst ab 16 Jahren erlaubt sein?",
    ["psychische Gesundheit", "Kontrolle der Altersgrenze", "Rolle von Eltern und Schule", "Medienkompetenz", "Verantwortung der Plattformen"],
    ["Mengangkat masalah praktis (bagaimana mengawasi batas usia?) dan mencari solusi bersama."],
    "A: Ich bin dafür, soziale Netzwerke erst ab sechzehn zu erlauben. Jüngere Kinder vergleichen sich ständig mit anderen und geraten unter Druck, perfekt auszusehen.\nB: Das Problem sehe ich auch. Aber wie soll ein solches Verbot kontrolliert werden? Kinder geben einfach ein falsches Geburtsdatum an.\nA: Ganz verhindern kann man das sicher nicht. Trotzdem würde eine klare Altersgrenze den Eltern helfen. Sie könnten sich darauf berufen, wenn ihr Kind sagt, alle anderen dürften es auch.\nB: Das ist ein interessanter Punkt. Ich befürchte nur, dass Jugendliche dann heimlich online sind und mit ihren Eltern gar nicht mehr darüber sprechen. Wäre es nicht sinnvoller, ihnen früh beizubringen, kritisch mit solchen Plattformen umzugehen?\nA: Medienkompetenz ist zweifellos wichtig. Aber man kann die Verantwortung nicht allein den Familien und Schulen überlassen. Die Plattformen verdienen schließlich daran, dass junge Menschen möglichst lange online bleiben.\nB: Da stimme ich Ihnen zu. Vielleicht sollte man die Anbieter stärker in die Pflicht nehmen, zum Beispiel mit besonderen Einstellungen für Jugendliche, ohne personalisierte Werbung und mit Zeitlimits.\nA: Das wäre ein guter Anfang. Ganz auf eine Altersgrenze verzichten möchte ich aber nicht.\nB: Dann könnten wir uns vielleicht darauf verständigen: eine Altersgrenze für jüngere Kinder, strengere Regeln für die Plattformen und mehr Medienbildung in der Schule. Nur ob die Grenze bei sechzehn oder bei vierzehn liegen sollte, sehen wir noch unterschiedlich.",
  ),
  diskussion(
    1,
    "Sollten Haustiere in Mietwohnungen grundsätzlich erlaubt sein?",
    ["Rechte von Mietern und Vermietern", "Lärm und Schäden", "Allergien und Rücksicht auf Nachbarn", "Bedeutung von Tieren für allein lebende Menschen", "Kaution oder Versicherung"],
    ["Membedakan jenis hewan dan situasi, bukan hanya ya atau tidak."],
    "A: Ich finde, Mieter sollten selbst entscheiden dürfen, ob sie ein Haustier halten. Die Wohnung ist schließlich ihr Zuhause, auch wenn sie ihnen nicht gehört.\nB: Das verstehe ich. Aber der Vermieter trägt das Risiko, wenn ein Hund die Türen zerkratzt oder eine Katze den Teppich ruiniert. Die Renovierung bezahlt am Ende oft er.\nA: Dafür gibt es doch Lösungen, zum Beispiel eine höhere Kaution oder eine Haftpflichtversicherung für das Tier.\nB: Das wäre ein Ansatz. Mir geht es aber auch um die Nachbarn. Ein Hund, der stundenlang bellt, wenn sein Besitzer arbeitet, kann ein ganzes Haus belasten. Und manche Menschen haben starke Allergien.\nA: Das stimmt, aber deswegen alle Tiere zu verbieten, finde ich übertrieben. Bei einem Hamster oder einem Aquarium stört sich doch niemand. Und für viele ältere Menschen, die allein leben, ist ein Tier ein wichtiger Gefährte.\nB: Da haben Sie recht, Kleintiere sollte man nicht verbieten. Bei Hunden würde ich aber verlangen, dass der Vermieter zustimmen muss und nur aus wichtigen Gründen ablehnen darf.\nA: Damit könnte ich leben, solange »wichtige Gründe« nicht einfach heißt, dass der Vermieter keine Tiere mag.\nB: Einverstanden. Dann halten wir fest: Kleintiere grundsätzlich erlaubt, größere Tiere mit Zustimmung, die nur begründet verweigert werden darf, und eine Versicherung für mögliche Schäden.",
  ),
  // Menengah
  diskussion(
    2,
    "Sollten Städte Werbeplakate im öffentlichen Raum verbieten?",
    ["Stadtbild und Lebensqualität", "Einnahmen der Stadt", "Werbung und Konsum", "Hinweise auf Kultur und Veranstaltungen", "mögliche Ausnahmen"],
    ["Menguji klaim lawan (Woran machen Sie fest, dass …?) dan memisahkan iklan komersial dari informasi budaya."],
    "A: Ich wäre dafür, kommerzielle Werbeplakate aus dem Stadtbild zu verbannen. Wir werden ohnehin ständig mit Werbung überflutet, und der öffentliche Raum sollte allen gehören, nicht denen, die am meisten bezahlen.\nB: Das klingt sympathisch, aber Sie unterschätzen die finanzielle Seite. Viele Städte finanzieren mit den Werbeflächen zum Beispiel Wartehäuschen an Bushaltestellen oder Fahrradverleihsysteme. Fällt das weg, fehlt das Geld an anderer Stelle.\nA: Das ist ein berechtigter Einwand. Allerdings frage ich mich, ob die Einnahmen tatsächlich so hoch sind, dass sie die Nachteile aufwiegen. Woran machen Sie fest, dass es ohne Werbung nicht ginge?\nB: Genaue Zahlen kenne ich nicht, das gebe ich zu. Aber selbst wenn die Summen überschaubar wären, müsste man sie aus Steuern ersetzen. Und es gibt noch einen anderen Punkt: Plakate weisen auch auf Theaterstücke, Konzerte oder Ausstellungen hin. Gerade kleinere Kultureinrichtungen sind darauf angewiesen.\nA: Da gebe ich Ihnen recht. Ein Verbot müsste zwischen Produktwerbung und kulturellen Hinweisen unterscheiden. Für Kulturveranstaltungen könnte die Stadt eigene Flächen kostenlos oder günstig anbieten.\nB: Das wäre ein vernünftiger Kompromiss. Ich würde allerdings nicht alles auf einmal verbieten, sondern zunächst die großen, beleuchteten Bildschirme, die nachts stören und viel Strom verbrauchen.\nA: Gut, dann könnten wir uns darauf verständigen: Leuchtwerbung zuerst einschränken, Flächen für Kultur sichern und genau prüfen, welche Einnahmen tatsächlich wegfallen würden. Ob ein vollständiges Verbot am Ende richtig ist, bleibt zwischen uns offen.",
  ),
  diskussion(
    2,
    "Sollten Inlandsflüge verboten werden, wenn es eine gute Bahnverbindung gibt?",
    ["Klimaschutz", "Reisezeit und Komfort", "Preise von Bahn und Flug", "Anbindung ländlicher Regionen", "Freiheit der Verkehrsmittelwahl"],
    ["Mendefinisikan istilah yang kabur bersama-sama (Was heißt eigentlich »gute Bahnverbindung«?)."],
    "A: Meiner Ansicht nach ist es nicht mehr zu rechtfertigen, für Strecken zu fliegen, die man in wenigen Stunden mit dem Zug zurücklegen kann. Ein Verbot wäre ein klares Signal für den Klimaschutz.\nB: Das Ziel teile ich. Nur stellt sich die Frage, was eine gute Bahnverbindung eigentlich ist. Zwei Stunden? Vier Stunden? Und was ist, wenn die Züge regelmäßig ausfallen oder verspätet sind?\nA: Man müsste eine klare Grenze festlegen, etwa eine bestimmte Fahrzeit, und die gilt natürlich nur, wenn die Verbindung auch zuverlässig ist.\nB: Dann sind wir schon beim eigentlichen Problem. Solange die Bahn teurer und unzuverlässiger ist als das Flugzeug, bestraft ein Verbot die Reisenden für die Versäumnisse der Verkehrspolitik.\nA: Das sehe ich teilweise anders. Gerade ein Verbot könnte Druck erzeugen, die Bahn auszubauen. Wenn alles bleibt, wie es ist, ändert sich doch nie etwas.\nB: Ein Argument, das ich nachvollziehen kann. Trotzdem halte ich es für die falsche Reihenfolge. Erst müssen die Alternativen da sein, dann kann man über Verbote reden. Außerdem denke ich an Menschen in ländlichen Regionen, die oft gar keinen Fernbahnhof in der Nähe haben.\nA: Für sie würde die Regel ohnehin kaum greifen, weil sie ja nur Strecken mit guter Bahnverbindung betrifft.\nB: Stimmt, das räume ich ein. Vielleicht können wir uns so einigen: Verbote für Strecken, auf denen es schon heute eine schnelle und zuverlässige Alternative gibt, und gleichzeitig Investitionen in die Bahn. Über den Zeitpunkt werden wir uns wohl nicht ganz einig.",
  ),
  // Mahir
  diskussion(
    3,
    "Sollten Denkmäler umstrittener historischer Persönlichkeiten entfernt werden?",
    ["historische Bildung", "Würde der Opfer", "Kontextualisierung durch Tafeln oder Kunst", "Wer entscheidet?", "Museum statt öffentlicher Platz"],
    ["Membedakan antara menghapus sejarah dan berhenti memberi penghormatan di ruang publik.", "Bahasa sangat bernuansa: mengakui sebagian (Insofern gebe ich Ihnen recht, als …) dan Konjunktiv II untuk skenario."],
    "A: Ich halte es für richtig, Denkmäler von Personen zu entfernen, die für Unterdrückung oder Gewalt verantwortlich waren. Ein Denkmal auf einem zentralen Platz ist keine neutrale Geschichtsstunde, sondern eine Ehrung.\nB: Insofern gebe ich Ihnen recht, als ein Denkmal tatsächlich ehrt. Ich befürchte aber, dass mit dem Abriss auch die Gelegenheit verschwindet, sich mit dieser Geschichte auseinanderzusetzen. Was nicht mehr sichtbar ist, gerät leicht in Vergessenheit.\nA: Aber Geschichte findet doch nicht auf Sockeln statt, sondern in Schulbüchern, Archiven und Museen. Niemand verlangt, die Person aus den Geschichtsbüchern zu tilgen.\nB: Das nicht. Dennoch erreicht ein Denkmal Menschen, die nie ein Museum betreten würden. Wäre es nicht klüger, es stehen zu lassen und durch eine Tafel oder eine künstlerische Intervention zu kommentieren?\nA: Eine Tafel neben einem prachtvollen Reiterstandbild wirkt oft wie eine Fußnote zu einer Verherrlichung. Man muss sich auch fragen, wie das auf die Nachfahren der Opfer wirkt, die täglich daran vorbeigehen.\nB: Diesen Einwand nehme ich ernst. Allerdings stellt sich dann die Frage, wer entscheidet. Wenn jede Mehrheit die Denkmäler der vorigen abräumt, wird Erinnerung zum Spielball tagespolitischer Stimmungen.\nA: Deshalb plädiere ich für ein transparentes Verfahren mit Historikern, Betroffenen und Öffentlichkeit, nicht für spontane Entscheidungen.\nB: Darauf können wir uns verständigen. Vielleicht wäre der Umzug ins Museum ein Mittelweg: Das Denkmal bleibt erhalten, verliert aber seinen Ehrenplatz.\nA: Als Regelfall kann ich mir das gut vorstellen. Dass in besonders krassen Fällen auch ein Abriss möglich sein muss, sehen Sie vermutlich anders.\nB: In der Tat, da bleiben wir uneins.",
  ),
  diskussion(
    3,
    "Sollten große Erbschaften stärker besteuert werden?",
    ["Chancengleichheit", "Familienunternehmen und Arbeitsplätze", "Leistungsgerechtigkeit", "Freibeträge für gewöhnliche Erbschaften", "Verwendung der Einnahmen"],
    ["Memisahkan prinsip (keadilan) dari desain kebijakan (ambang bebas pajak, pembayaran bertahap) dan menanggapi kekhawatiran lawan secara konkret.", "Register tinggi: Funktionsverbgefüge (in Kauf nehmen, zur Last fallen), penghubung bernuansa (gleichwohl, sofern, zumal)."],
    "A: Ich vertrete die Auffassung, dass große Erbschaften deutlich stärker besteuert werden sollten. Wer viel erbt, hat für dieses Vermögen keine eigene Leistung erbracht. Wenn wir Chancengleichheit ernst nehmen, darf die Herkunft nicht über die Lebensaussichten entscheiden.\nB: Das Prinzip leuchtet mir ein. Gleichwohl sehe ich ein praktisches Problem. Ein großer Teil großer Vermögen steckt in Familienunternehmen. Wenn die Erben hohe Steuern zahlen müssen, sind sie womöglich gezwungen, Teile des Betriebs zu verkaufen, und das kann Arbeitsplätze kosten.\nA: Das ist ein ernstzunehmender Einwand, der sich aber lösen ließe, etwa indem man die Steuer über viele Jahre gestreckt zahlen lässt. Ein Betrieb müsste dann nicht zerschlagen werden.\nB: Mag sein. Dennoch frage ich mich, ob es gerecht ist, Geld, das bereits versteuert wurde, ein zweites Mal zu besteuern. Viele empfinden das als Bestrafung derjenigen, die für ihre Kinder vorsorgen.\nA: Ich verstehe dieses Empfinden, halte das Argument aber für nicht ganz stichhaltig. Auch beim Einkauf wird bereits versteuertes Geld erneut besteuert. Entscheidend ist, wer die Steuer trägt, und das ist beim Erbe jemand, der nichts dafür getan hat.\nB: Zugespitzt formuliert, aber nicht ganz von der Hand zu weisen. Wichtig wäre mir allerdings, dass gewöhnliche Erbschaften, etwa das Elternhaus, durch hohe Freibeträge geschützt bleiben.\nA: Da sind wir uns einig. Es geht mir um sehr große Vermögen, nicht um die Eigentumswohnung der Großeltern.\nB: Dann halten wir fest: hohe Freibeträge, Stundungsregeln für Unternehmen und eine stärkere Besteuerung sehr großer Erbschaften. Wie hoch der Steuersatz sein sollte, bleibt zwischen uns allerdings strittig.",
  ),
  // Tambahan
  diskussion(
    3,
    "Sollten Gerichte Algorithmen einsetzen, etwa um das Rückfallrisiko von Straftätern einzuschätzen?",
    ["Konsistenz und Objektivität", "Verzerrungen in historischen Daten", "Transparenz und Begründungspflicht", "Verantwortung der Richterinnen und Richter", "Grenzen der Prognose im Einzelfall"],
    ["Membedakan bantuan informasi dari pengalihan tanggung jawab, dan menguji konsep „objektivitas“ secara kritis.", "Register tinggi: Funktionsverbgefüge (in Abrede stellen, zur Rechenschaft ziehen), Konjunktiv II, penghubung bernuansa (insofern, gleichwohl, mithin)."],
    "A: Ich vertrete die Auffassung, dass Algorithmen Richterinnen und Richtern durchaus helfen könnten. Untersuchungen deuten darauf hin, dass menschliche Urteile von erstaunlich sachfremden Faktoren beeinflusst werden, etwa von der Tageszeit oder der Müdigkeit. Ein System, das jeden Fall nach denselben Kriterien bewertet, wäre insofern konsistenter.\nB: Konsistenter vielleicht, aber nicht zwangsläufig gerechter. Ein Algorithmus lernt aus vergangenen Urteilen und Polizeidaten. Wurden bestimmte Stadtteile oder Gruppen in der Vergangenheit stärker kontrolliert, erscheint ihr Risiko in den Daten höher, als es tatsächlich ist. Das System schreibt alte Ungerechtigkeiten fort und verleiht ihnen obendrein den Anschein von Objektivität.\nA: Diesen Einwand will ich gar nicht in Abrede stellen. Daraus folgt aber eher, dass man die Daten prüfen und korrigieren muss, nicht, dass man auf das Instrument verzichtet.\nB: Selbst dann bleibt ein grundsätzliches Problem. Eine Prognose sagt etwas über Gruppen aus, ein Urteil betrifft aber einen einzelnen Menschen. Woran wollen Sie festmachen, dass dieser Angeklagte zu den sieben von zehn gehört, die rückfällig werden, und nicht zu den drei anderen?\nA: Das ist ein berechtigter Punkt, gilt aber für menschliche Einschätzungen ebenso. Der Unterschied ist, dass sich die Kriterien eines Algorithmus offenlegen lassen.\nB: Sofern die Hersteller das zulassen, was bei kommerzieller Software keineswegs selbstverständlich ist. Ein Urteil, dessen Gründe niemand nachvollziehen kann, ist mit dem Rechtsstaat schwer vereinbar. Und wen zieht man zur Rechenschaft, wenn die Prognose falsch war?\nA: Dann könnten wir uns darauf verständigen: Algorithmen allenfalls als offengelegtes Hilfsmittel, dessen Ergebnis das Gericht begründet würdigen muss, während die Verantwortung stets bei ihm bleibt.\nB: Damit kann ich leben, auch wenn ich skeptischer bleibe als Sie, ob das in der Praxis gelingt.",
  ),
];

export const goetheC2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lesen1,
    ...lesen2,
    ...lesen3,
    ...lesen4,
    ...hoeren1,
    ...hoeren2,
    ...hoeren3,
    ...schreiben1,
    ...schreiben2,
    ...sprechen1,
    ...sprechen2,
  ],
  taskGroups: [
    { name: "Lesen", tasks: [L1, L2, L3, L4] },
    { name: "Hören", tasks: [H1, H2, H3] },
    { name: "Schreiben", tasks: [S1, S2] },
    { name: "Sprechen", tasks: [P1, P2] },
    // Bukan modul resmi Goethe-Zertifikat C2, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammatik und Wortschatz (latihan dasar)", tasks: ["Grammatik", "Wortschatz"] },
  ],
  taskAlias: {
    // Soal lama di bagian utama dan latihan tambahan.
    "Lesen: Textverständnis": L3,
    // "Leseverstehen": teks pendek dengan pertanyaan isi, seperti Lesen Teil 3.
    Leseverstehen: L3,
    // "Hören": dialog dan pengumuman pendek dengan pilihan ganda, seperti Hören Teil 1.
    Hören: H1,
    "Schreiben: Stellungnahme": S1,
    "Sprechen: Vortrag": P1,
    "Sprechen: Diskussion": P2,
    // Latihan tambahan di goethe.ts: rumpang kata, siaran radio pendek, menulis ulang pesan.
    Lückentext: L1,
    "Hören: Radiofeature": H1,
    "Schreiben: Umformulieren": S2,
    // Soal tata bahasa, ungkapan, dan gaya pilihan ganda, bukan bagian resmi C2.
    Strukturen: "Grammatik",
    Nominalstil: "Grammatik",
    Redewendung: "Wortschatz",
    Redewendungen: "Wortschatz",
    Register: "Wortschatz",
    Stil: "Wortschatz",
  },
};
