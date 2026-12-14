import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS A1: 12 soal per jenis tugas objektif, 6 sampai 9 per tugas
 * menulis, dan 6 per tugas berbicara, bertahap dari Dasar (A1 awal) ke Mahir
 * (A1 akhir). Semua soal ditulis tim Tutur meniru jenis tugas resmi CILS,
 * bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const DIALOGHI = "Ascolto: dialoghi brevi";
const ANNUNCI = "Ascolto: annunci e messaggi";
const TESTI = "Lettura: testi brevi";
const VF = "Lettura: vero o falso";
const COMPLETARE = "Strutture: completare con la parola giusta";
const ABBINARE = "Strutture: abbinare domanda e risposta";
const MODULO = "Scritta: compilare un modulo";
const MESSAGGIO = "Scritta: messaggio breve";
const PRESENTARSI = "Orale: presentarsi";
const DIALOGO = "Orale: dialogo su una situazione";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: Ask[]): Question[] =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Vero o falso: urutan opsi tetap (Vero, Falso). */
const vf = (level: Lv, passage: string, list: [statement: string, vero: boolean, explain: string][]): Question[] =>
  list.map(([prompt, vero, explain]): Question => ({ type: "mc", task: VF, level, passage, prompt, options: ["Vero", "Falso"], answer: vero ? 0 : 1, explain }));

const st = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: COMPLETARE, level, prompt, opts, explain });

const stGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: COMPLETARE, level, prompt: "Completa il testo con la parola giusta.", text, gaps, explain });

const qa = (level: Lv, question: string, opts: string[], explain: string): Question =>
  mc({ task: ABBINARE, level, prompt: `«${question}» Qual è la risposta giusta?`, opts, explain });

/** Kebalikannya: jawaban diberikan, pilih pertanyaannya. */
const aq = (level: Lv, answer: string, opts: string[], explain: string): Question =>
  mc({ task: ABBINARE, level, prompt: `Risposta: «${answer}» Qual è la domanda giusta?`, opts, explain });

type Field = [display: string, answer: string, accept: string[] | undefined, explain: string];

const modulo = (level: Lv, passage: string, items: Field[]): Question[] =>
  items.map(([display, answer, accept, explain]): Question => ({
    type: "type",
    task: MODULO,
    level,
    passage,
    prompt: "Completa il modulo con le informazioni del testo.",
    display,
    answer,
    ...(accept ? { accept } : {}),
    explain,
  }));

const messaggio = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: MESSAGGIO,
  level,
  prompt,
  minWords: level === 3 ? 30 : 25,
  maxWords: level === 3 ? 50 : 40,
  minutes: 15,
  checklist: [...points, "Ada salam pembuka dan penutup (Ciao / Caro… / Gentile…, A presto / Cordiali saluti).", "Kata kerja presente dikonjugasikan dengan benar (io abito, noi andiamo)."],
  model,
});

const presentarsi = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: PRESENTARSI,
  level,
  prompt,
  prepSeconds: 30,
  speakSeconds: level === 3 ? 90 : 60,
  checklist,
  model,
});

const dialogo = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: DIALOGO,
  level,
  prompt,
  prepSeconds: 30,
  speakSeconds: 90,
  checklist: [...checklist, "Memakai sapaan sopan (Buongiorno, per favore, grazie, scusi)."],
  model,
});

// ================= ASCOLTO: DIALOGHI BREVI =================

const dialoghi: Question[] = [
  // Dasar
  ...choose(DIALOGHI, 1, { audio: "Donna: Ciao, come ti chiami? Uomo: Mi chiamo Paolo. E tu? Donna: Io sono Anna." }, [
    ["Come si chiama l'uomo?", ["Paolo", "Anna", "Paola", "Marco"], "Ia berkata 'Mi chiamo Paolo'. Anna adalah nama si perempuan."],
  ]),
  ...choose(DIALOGHI, 1, { audio: "Uomo: Quanti anni hai? Donna: Ho ventidue anni. E tu? Uomo: Io ho venticinque anni." }, [
    ["Quanti anni ha la donna?", ["22", "25", "20", "12"], "Perempuan menjawab 'ventidue' (22). 25 adalah umur si laki-laki."],
  ]),
  ...choose(DIALOGHI, 1, { audio: "Donna: Buongiorno, vorrei una pizza margherita e un'acqua. Uomo: Naturale o frizzante? Donna: Naturale, grazie." }, [
    ["Che cosa beve la donna?", ["acqua naturale", "acqua frizzante", "un caffè", "una birra"], "Ia memesan air dan memilih 'naturale' (tanpa soda), bukan frizzante."],
  ]),
  ...choose(DIALOGHI, 1, { audio: "Uomo: Di dove sei? Donna: Sono indonesiana, di Surabaya. E tu? Uomo: Io sono di Torino." }, [
    ["Di dov'è l'uomo?", ["di Torino", "di Surabaya", "di Roma", "di Milano"], "Laki-laki berkata 'Io sono di Torino'. Surabaya adalah kota si perempuan."],
  ]),
  // Menengah
  ...choose(DIALOGHI, 2, { audio: "Donna: Scusi, a che ora apre la banca? Uomo: Apre alle otto e mezza e chiude all'una e mezza." }, [
    ["A che ora apre la banca?", ["alle 8.30", "alle 13.30", "alle 8.00", "alle 9.30"], "'Alle otto e mezza' = pukul 8.30. 13.30 adalah jam tutupnya."],
  ]),
  ...choose(DIALOGHI, 2, { audio: "Uomo: Cosa fai sabato? Donna: La mattina lavoro, ma il pomeriggio sono libera. Uomo: Andiamo al parco? Donna: Sì, volentieri!" }, [
    ["Quando va al parco la donna?", ["sabato pomeriggio", "sabato mattina", "domenica pomeriggio", "venerdì sera"], "Sabtu pagi ia bekerja, sore harinya bebas, jadi ke taman Sabtu sore."],
  ]),
  ...choose(DIALOGHI, 2, { audio: "Donna: Buongiorno, quanto costano le mele? Uomo: Due euro al chilo. Donna: Allora due chili, per favore." }, [
    ["Quanto paga la donna?", ["4 €", "2 €", "6 €", "12 €"], "2 euro per kilo × 2 kilo = 4 euro."],
  ]),
  ...choose(DIALOGHI, 2, { audio: "Uomo: Pronto, Giulia? Sono Luca. Sei a casa? Donna: No, sono in biblioteca con Sara. Studiamo per l'esame." }, [
    ["Dov'è Giulia?", ["in biblioteca", "a casa", "a scuola", "al bar"], "Giulia menjawab 'No, sono in biblioteca': ia tidak di rumah."],
  ]),
  // Mahir
  ...choose(DIALOGHI, 3, { audio: "Donna: Che cosa prendi? Uomo: Un panino al prosciutto. E tu? Donna: Io non mangio carne. Prendo un'insalata e un succo d'arancia." }, [
    ["Perché la donna non prende il panino al prosciutto?", ["Non mangia carne.", "Non ha fame.", "Costa troppo.", "Non c'è più."], "'Io non mangio carne': prosciutto adalah daging, jadi ia memilih salad."],
  ]),
  ...choose(DIALOGHI, 3, { audio: "Uomo: Scusi, dov'è la farmacia? Donna: È in via Roma, vicino alla posta, di fronte al supermercato. Uomo: È lontano? Donna: No, cinque minuti a piedi." }, [
    ["Dov'è la farmacia?", ["vicino alla posta", "vicino alla stazione", "dentro il supermercato", "accanto alla chiesa"], "Apotek ada di dekat kantor pos, di seberang (di fronte) supermarket, bukan di dalamnya."],
  ]),
  ...choose(DIALOGHI, 3, { audio: "Uomo: Marta, andiamo in pizzeria giovedì sera? Donna: Giovedì non posso, ho lezione di inglese. Venerdì va bene? Uomo: Sì, perfetto. Allora venerdì alle otto." }, [
    ["Quando vanno in pizzeria?", ["venerdì alle otto", "giovedì sera", "giovedì alle otto", "venerdì a pranzo"], "Kamis Marta ada les bahasa Inggris, jadi mereka sepakat Jumat pukul delapan malam."],
  ]),
  ...choose(DIALOGHI, 3, { audio: "Donna: Buonasera, ha una camera singola per due notti? Uomo: Mi dispiace, la singola non c'è. Abbiamo una camera doppia a ottanta euro a notte. Donna: Va bene, la prendo." }, [
    ["Quanto paga la donna in tutto?", ["160 €", "80 €", "120 €", "200 €"], "Kamar dobel 80 euro per malam, dua malam = 160 euro."],
  ]),
];

// ================= ASCOLTO: ANNUNCI E MESSAGGI =================

const FESTA =
  "Ciao Rina, sono Francesca. Domani è il compleanno di Matteo. Facciamo una festa a casa mia alle otto di sera. Porti tu la torta? Io compro le bibite. Il mio indirizzo è via Garibaldi, numero quindici. A domani!";

const SUPERMERCATO =
  "Gentili clienti, il supermercato chiude tra quindici minuti. Il reparto del pane è già chiuso. La cassa numero tre è aperta solo per chi paga con la carta. Domenica il supermercato apre alle nove e chiude alle tredici. Grazie e buona serata.";

const annunci: Question[] = [
  // Dasar
  ...choose(ANNUNCI, 1, { audio: "Gentili clienti, il negozio chiude alle sette. Grazie e arrivederci." }, [
    ["A che ora chiude il negozio?", ["alle sette", "alle sei", "alle otto", "alle undici"], "'Il negozio chiude alle sette' = toko tutup pukul tujuh."],
  ]),
  ...choose(ANNUNCI, 1, { audio: "Ciao, sono Elena. Oggi sto male e non vengo a lezione. Ci vediamo domani." }, [
    ["Perché Elena non va a lezione?", ["Sta male.", "Lavora.", "È in vacanza.", "Non ha il libro."], "'Sto male' = saya sakit, karena itu ia tidak masuk kelas."],
  ]),
  ...choose(ANNUNCI, 1, { audio: "Benvenuti al supermercato Sole. Oggi le banane costano un euro al chilo." }, [
    ["Che cosa costa un euro al chilo?", ["le banane", "le mele", "le arance", "le patate"], "Pengumuman hanya menyebut pisang (banane) seharga satu euro per kilo."],
  ]),
  ...choose(ANNUNCI, 1, { audio: "Signori passeggeri, l'autobus numero dodici arriva tra cinque minuti." }, [
    ["Quale autobus arriva?", ["il 12", "il 2", "il 5", "il 20"], "'Dodici' = 12. Angka 5 adalah menitnya (tra cinque minuti)."],
  ]),
  // Menengah
  ...choose(ANNUNCI, 2, { audio: FESTA }, [
    ["Che cosa deve portare Rina?", ["la torta", "le bibite", "un regalo", "la pizza"], "Francesca bertanya 'Porti tu la torta?'; minuman (bibite) dibeli Francesca sendiri."],
    ["Dov'è la festa?", ["a casa di Francesca", "a casa di Matteo", "in un ristorante", "a casa di Rina"], "'Facciamo una festa a casa mia': mia = milik Francesca, yang menelepon."],
  ]),
  ...choose(ANNUNCI, 2, { audio: "Attenzione, il treno regionale per Bologna delle dieci e quindici parte con venti minuti di ritardo." }, [
    ["A che ora parte il treno?", ["alle 10.35", "alle 10.15", "alle 10.20", "alle 10.55"], "Jadwalnya 10.15, terlambat (ritardo) 20 menit, jadi berangkat 10.35."],
  ]),
  ...choose(
    ANNUNCI,
    2,
    { audio: "Buongiorno, qui è lo studio del dottor Bianchi. Lo studio è aperto dal lunedì al venerdì, dalle nove alle dodici. Per un appuntamento, chiamate la mattina." },
    [["Quando è aperto lo studio?", ["dal lunedì al venerdì, la mattina", "tutti i giorni", "il sabato e la domenica", "il pomeriggio"], "Buka Senin sampai Jumat pukul 9 sampai 12, yaitu pagi hari."]],
  ),
  // Mahir
  ...choose(ANNUNCI, 3, { audio: SUPERMERCATO }, [
    ["Che cosa è già chiuso?", ["il reparto del pane", "la cassa numero tre", "tutto il supermercato", "il bar"], "'Il reparto del pane è già chiuso'. Supermarketnya baru tutup lima belas menit lagi."],
    ["A che ora chiude il supermercato domenica?", ["alle 13", "alle 9", "tra quindici minuti", "alle 3"], "Hari Minggu buka pukul sembilan dan tutup 'alle tredici' (13.00)."],
    ["Chi può pagare alla cassa numero tre?", ["solo chi paga con la carta", "solo chi paga in contanti", "tutti i clienti", "nessuno"], "Kasir tiga 'aperta solo per chi paga con la carta': hanya untuk pembayaran kartu."],
  ]),
  ...choose(
    ANNUNCI,
    3,
    { audio: "Ciao papà, sono Davide. Sono in stazione, ma oggi non ci sono treni per Pisa. Prendo l'autobus delle sei e arrivo a casa alle otto e mezza. Non aspettare per la cena!" },
    [["Come torna a casa Davide?", ["in autobus", "in treno", "in macchina con il papà", "a piedi"], "Hari ini tidak ada kereta ke Pisa, jadi ia naik bus pukul enam."]],
  ),
];

// ================= LETTURA: TESTI BREVI =================

const SMS_SOFIA = "Ciao Luca! Stasera non vengo in palestra, sono stanca. Ci vediamo giovedì? Baci, Sofia";

const AFFITTO =
  "AFFITTASI\nAppartamento in centro: due camere, cucina e bagno.\nSecondo piano, con ascensore.\n600 euro al mese.\nTel. 333 4567890 (la sera)";

const EMAIL_DEWI =
  "Cara Maria,\ncome stai? Io sto bene. Da settembre abito a Perugia e studio italiano all'università. La mia classe è piccola: siamo dodici studenti di otto paesi diversi. Le lezioni sono dal lunedì al giovedì, dalle nove all'una. Il venerdì non ho lezione e di solito vado in giro per la città con la mia amica Keiko, che è giapponese. Il cibo qui è buonissimo, ma la sera fa già freddo!\nUn abbraccio,\nDewi";

const testi: Question[] = [
  // Dasar
  ...choose(TESTI, 1, { passage: "BAR CENTRALE\nCaffè 1,20 €\nCappuccino 1,50 €\nCornetto 1,30 €\nSpremuta d'arancia 3,00 €" }, [
    ["Quanto costa un cappuccino?", ["1,50 €", "1,20 €", "1,30 €", "3,00 €"], "Di daftar harga, cappuccino 1,50 €. 1,20 € adalah harga kopi biasa."],
  ]),
  ...choose(TESTI, 1, { passage: "VIETATO FUMARE" }, [
    ["Che cosa significa questo cartello?", ["Qui non si può fumare.", "Qui si può fumare.", "Qui si vendono sigarette.", "Qui non si può mangiare."], "'Vietato' = dilarang, 'fumare' = merokok."],
  ]),
  ...choose(TESTI, 1, { passage: "Ciao, sono Ahmad. Ho trent'anni e sono egiziano. Abito a Genova con mia moglie e mio figlio. Lavoro in un albergo." }, [
    ["Con chi abita Ahmad?", ["con la moglie e il figlio", "da solo", "con i genitori", "con un amico"], "'Abito a Genova con mia moglie e mio figlio' = dengan istri dan anak laki-lakinya."],
  ]),
  ...choose(TESTI, 1, { passage: "BIBLIOTECA COMUNALE\nLunedì–venerdì 9.00–19.00\nSabato 9.00–13.00\nDomenica chiuso" }, [
    ["A che ora chiude la biblioteca il sabato?", ["alle 13.00", "alle 19.00", "alle 9.00", "alle 12.00"], "Baris 'Sabato 9.00–13.00': hari Sabtu tutup pukul 13.00. 19.00 berlaku Senin sampai Jumat."],
  ]),
  // Menengah
  ...choose(TESTI, 2, { passage: SMS_SOFIA }, [
    ["Perché Sofia non va in palestra?", ["È stanca.", "Lavora.", "È malata.", "Non ha tempo."], "'Sono stanca' = saya capek. Ia tidak bilang sakit (malata)."],
    ["Che giorno propone Sofia per vedere Luca?", ["giovedì", "stasera", "domani", "sabato"], "'Ci vediamo giovedì?' = ketemu hari Kamis? Malam ini justru ia tidak datang."],
  ]),
  ...choose(TESTI, 2, { passage: AFFITTO }, [
    ["Quante camere ha l'appartamento?", ["due", "una", "tre", "sei"], "'Due camere, cucina e bagno': dua kamar, ditambah dapur dan kamar mandi."],
    ["Quanto costa l'appartamento?", ["600 euro al mese", "600 euro alla settimana", "200 euro al mese", "60 euro al giorno"], "'600 euro al mese' = per bulan, bukan per minggu."],
  ]),
  // Mahir
  ...choose(TESTI, 3, { passage: EMAIL_DEWI }, [
    ["Perché Dewi è a Perugia?", ["Studia italiano.", "Lavora in un ristorante.", "È in vacanza con Keiko.", "Abita con la famiglia."], "'Studio italiano all'università': ia di Perugia untuk belajar. Keiko teman sekelasnya, bukan teman liburan."],
    ["Che cosa fa Dewi il venerdì?", ["Visita la città con un'amica.", "Va a lezione.", "Lavora all'università.", "Cucina per gli amici."], "Hari Jumat tidak ada kelas; ia berkeliling kota (va in giro) bersama Keiko."],
    ["Quanti studenti ci sono nella classe di Dewi?", ["dodici", "otto", "nove", "venti"], "'Siamo dodici studenti di otto paesi': 12 mahasiswa, 8 adalah jumlah negaranya."],
  ]),
  ...choose(
    TESTI,
    3,
    { passage: "AVVISO\nMercoledì 12 marzo, dalle 8 alle 14, non c'è acqua nel palazzo per lavori.\nPer informazioni telefonare al signor Rossi, interno 4.\nGrazie." },
    [["Che cosa succede mercoledì mattina?", ["Non c'è acqua.", "Non c'è luce.", "Il palazzo è chiuso.", "Il signor Rossi fa una festa."], "'Non c'è acqua nel palazzo' pukul 8 sampai 14 karena ada perbaikan (lavori)."]],
  ),
];

// ================= LETTURA: VERO O FALSO =================

const LUCIA = "Mi chiamo Lucia e sono italiana. Ho diciannove anni. Abito a Bari con i miei genitori e mia sorella Paola. Studio all'università. Mi piace molto la musica.";

const CARTOLINA =
  "Ciao Giorgio!\nSono a Venezia con Laura per tre giorni. L'albergo è piccolo ma molto bello, vicino a piazza San Marco. Oggi fa caldo e c'è il sole. La mattina visitiamo i musei e la sera mangiamo il pesce in un ristorante sul canale. Torniamo a Milano lunedì.\nUn saluto,\nAnna";

const FERRARI =
  "Il signor Ferrari ha sessantacinque anni e non lavora più. Ogni mattina si alza alle sette, compra il giornale e fa colazione al bar sotto casa. Poi va al mercato con sua moglie. Il pomeriggio, quando non piove, va in bicicletta al parco con il nipote Tommaso. La sera guarda la televisione, ma va a letto presto, verso le dieci.";

const veroFalso: Question[] = [
  ...vf(1, LUCIA, [
    ["Lucia ha diciannove anni.", true, "'Ho diciannove anni' = umurnya 19 tahun."],
    ["Lucia abita da sola.", false, "Ia tinggal bersama orang tua dan adik/kakaknya, jadi tidak sendirian (da sola)."],
    ["La sorella di Lucia si chiama Anna.", false, "Teks menyebut 'mia sorella Paola': saudara perempuannya bernama Paola, bukan Anna."],
    ["A Lucia piace la musica.", true, "'Mi piace molto la musica.'"],
  ]),
  ...vf(2, CARTOLINA, [
    ["Anna è a Venezia da sola.", false, "Anna di Venezia 'con Laura', jadi tidak sendirian."],
    ["L'albergo è vicino a piazza San Marco.", true, "'L'albergo è … vicino a piazza San Marco.'"],
    ["Oggi piove.", false, "'Oggi fa caldo e c'è il sole': cerah, tidak hujan."],
    ["Anna torna a Milano lunedì.", true, "'Torniamo a Milano lunedì.'"],
  ]),
  ...vf(3, FERRARI, [
    ["Il signor Ferrari lavora ogni mattina.", false, "'Non lavora più' = ia sudah tidak bekerja (pensiun)."],
    ["Il signor Ferrari fa colazione a casa.", false, "Ia sarapan 'al bar sotto casa', di bar bawah rumah, bukan di rumah."],
    ["Il signor Ferrari va al parco anche quando piove.", false, "Ia ke taman 'quando non piove' (kalau tidak hujan), jadi bukan juga saat hujan."],
    ["Il signor Ferrari va a letto verso le dieci.", true, "'Va a letto presto, verso le dieci.'"],
  ]),
];

// ================= STRUTTURE: COMPLETARE CON LA PAROLA GIUSTA =================

const completare: Question[] = [
  // Dasar
  st(1, "Noi ___ studenti.", ["siamo", "sono", "siete", "è"], "Essere untuk noi adalah 'siamo'. 'Siete' untuk voi, 'è' untuk lui/lei."),
  st(1, "___ zaino di Marco è nero.", ["Lo", "Il", "La", "L'"], "Kata maskulin yang diawali z memakai artikel 'lo': lo zaino."),
  st(1, "Tu ___ una macchina?", ["hai", "ha", "ho", "abbiamo"], "Avere untuk tu adalah 'hai'. 'Ho' untuk io, 'ha' untuk lui/lei."),
  st(1, "Ogni giorno vado ___ scuola a piedi.", ["a", "in", "di", "su"], "Ungkapan tetap 'andare a scuola' (pergi ke sekolah)."),
  // Menengah
  stGap(
    2,
    "Ciao! Io [0] Kenji e [1] giapponese. [2] a Roma da un anno.",
    [
      ["mi chiamo", "si chiama", "ti chiami"],
      ["sono", "ho", "è"],
      ["Abito", "Abita", "Abitiamo"],
    ],
    "Subjeknya io: mi chiamo, sono, abito. Kebangsaan memakai essere, bukan avere.",
  ),
  st(2, "Questa è ___ madre. Si chiama Rosa.", ["mia", "mio", "la mia", "miei"], "Anggota keluarga tunggal tidak memakai artikel: mia madre (bukan la mia madre). Madre feminin, jadi mia."),
  st(2, "Marco e Lucia ___ in un ristorante.", ["lavorano", "lavora", "lavoriamo", "lavorate"], "Marco e Lucia = loro, jadi 'lavorano'."),
  st(2, "Il libro è ___ tavolo.", ["sul", "sulla", "sui", "dal"], "Su + il = sul. Tavolo maskulin tunggal, jadi bukan sulla atau sui."),
  // Mahir
  stGap(
    3,
    "Sabato mattina io e mia sorella [0] al mercato. Lei compra la frutta e io [1] il pane. Poi [2] un caffè al bar [3] piazza.",
    [
      ["andiamo", "vanno", "andate"],
      ["compro", "compra", "compri"],
      ["prendiamo", "prendono", "prende"],
      ["in", "su", "per"],
    ],
    "Io e mia sorella = noi (andiamo, prendiamo); io compro; 'al bar in piazza' = bar di alun-alun.",
  ),
  st(3, "Le ragazze sono molto ___.", ["stanche", "stanca", "stanchi", "stanco"], "Ragazze feminin jamak, jadi adjektivanya juga feminin jamak: stanche."),
  st(3, "La lezione comincia ___ nove.", ["alle", "a", "le", "nelle"], "Jam memakai a + le = alle: alle nove."),
  stGap(
    3,
    "Gli amici di Paolo [0] simpatici. [1] fratello [2] diciotto anni e studia [3] Bologna.",
    [
      ["sono", "è", "siamo"],
      ["Suo", "Sua", "Il suo"],
      ["ha", "è", "fa"],
      ["a", "in", "da"],
    ],
    "Gli amici = loro (sono); fratello maskulin tunggal tanpa artikel (suo fratello); umur memakai avere (ha); kota memakai 'a'.",
  ),
];

// ================= STRUTTURE: ABBINARE DOMANDA E RISPOSTA =================

const abbinare: Question[] = [
  // Dasar
  qa(1, "Come stai?", ["Bene, grazie. E tu?", "Mi chiamo Anna.", "Ho vent'anni.", "Sono di Roma."], "'Come stai?' menanyakan kabar, jawabannya 'Bene, grazie'."),
  qa(1, "Quanti anni hai?", ["Ho diciotto anni.", "Sono le diciotto.", "Sono alto.", "Ho due fratelli."], "Umur dijawab dengan avere: 'Ho … anni'. 'Sono le diciotto' menjawab jam berapa."),
  qa(1, "Di dove sei?", ["Sono di Bandung.", "Vado a Bandung.", "Sto a casa.", "Sono studente."], "'Di dove sei?' menanyakan asal, dijawab 'Sono di …'."),
  qa(1, "Che lavoro fai?", ["Sono infermiera.", "Lavoro dalle nove alle cinque.", "Mi piace molto.", "Sì, lavoro."], "Pertanyaan tentang pekerjaan dijawab dengan nama profesi."),
  // Menengah
  qa(2, "A che ora parte l'autobus?", ["Alle otto e un quarto.", "Dalla piazza.", "Per Napoli.", "Due euro."], "'A che ora' menanyakan jam, jadi jawabannya waktu."),
  qa(2, "Quanto costa il biglietto?", ["Un euro e cinquanta.", "Un'ora e mezza.", "Alla stazione.", "Uno, per favore."], "'Quanto costa' menanyakan harga."),
  qa(2, "Vuoi un caffè?", ["No, grazie, preferisco un tè.", "Sì, sono un caffè.", "Prego, si accomodi.", "Il caffè è al bar."], "Tawaran dijawab menerima atau menolak dengan sopan."),
  qa(2, "Dove abiti?", ["In via Mazzini, vicino al parco.", "Da tre anni.", "Con mia madre.", "Sono a scuola."], "'Dove abiti?' menanyakan alamat tinggal. 'Con mia madre' menjawab dengan siapa."),
  // Mahir
  aq(3, "In autobus, è più comodo.", ["Come vai al lavoro?", "Quando vai al lavoro?", "Con chi vai al lavoro?", "Perché lavori?"], "'In autobus' menjelaskan cara/kendaraan, jadi pertanyaannya 'Come…?'."),
  aq(3, "Perché domani ho un esame.", ["Perché studi stasera?", "Quando hai l'esame?", "Dove studi?", "Che cosa studi?"], "Jawaban diawali 'Perché' (karena), jadi pertanyaannya juga 'Perché…?' (mengapa)."),
  aq(3, "Mi dispiace, sabato lavoro.", ["Vieni alla festa sabato?", "Che giorno è oggi?", "Ti piace il tuo lavoro?", "Dove lavori?"], "'Mi dispiace' adalah penolakan halus atas sebuah ajakan."),
  aq(3, "È la seconda strada a destra.", ["Scusi, dov'è la posta?", "Scusi, che ore sono?", "Scusi, quanto costa?", "Scusi, come si chiama?"], "Jawaban berupa petunjuk arah, jadi pertanyaannya 'dov'è…?'."),
];

// ================= SCRITTA: COMPILARE UN MODULO =================

const BUDI = "Mi chiamo Budi Santoso. Sono indonesiano e ho venticinque anni. Studio italiano a Firenze.";
const SARI = "Sono Sari, sono di Medan, in Indonesia. Faccio la cuoca in un ristorante a Napoli.";
const THOMAS = "Ciao, sono Thomas Weber. Sono nato a Vienna, in Austria, ma adesso abito a Trieste, in via Dante 8.";
const HANA = "Mi chiamo Hana Kim e sono coreana. Per il corso di italiano potete chiamarmi al numero 347 1234567.";
const CARLOS = "Sono Carlos Ruiz e sono messicano. Sono in Italia per studiare: frequento un corso di cucina a Parma da gennaio a giugno.";
const AIKO = "Mi chiamo Aiko e sono giapponese. Sono sposata con Marco e abbiamo due figli. Lavoro in banca dal lunedì al venerdì. Il sabato e la domenica sono libera.";

const moduli: Question[] = [
  // Dasar
  ...modulo(1, BUDI, [
    ["Età: ___ anni", "25", ["venticinque"], "'Ho venticinque anni' = 25 tahun."],
    ["Cognome: ___", "Santoso", undefined, "Cognome = nama keluarga (nama belakang). Nome (nama depan) adalah Budi."],
  ]),
  ...modulo(1, SARI, [["Professione: ___", "cuoca", ["la cuoca", "cuoco"], "'Faccio la cuoca' = pekerjaannya juru masak."]]),
  // Menengah
  ...modulo(2, THOMAS, [
    ["Città di residenza: ___", "Trieste", undefined, "Residenza = tempat tinggal sekarang (adesso abito a Trieste), bukan tempat lahir (Vienna)."],
    ["Nazionalità: ___", "austriaco", ["austriaca"], "Lahir di Austria, laki-laki, jadi kebangsaannya austriaco."],
  ]),
  ...modulo(2, HANA, [["Telefono: ___", "347 1234567", ["3471234567", "347 123 4567", "347-1234567"], "Nomor telepon disebut di kalimat terakhir."]]),
  // Mahir
  ...modulo(3, CARLOS, [
    ["Motivo del soggiorno in Italia: ___", "studio", ["studiare", "per studiare", "studi", "per studio", "motivi di studio", "corso", "corso di cucina", "un corso di cucina", "studiare cucina"], "Motivo = alasan. 'Sono in Italia per studiare' → studio."],
  ]),
  ...modulo(3, AIKO, [
    ["Stato civile: ___", "sposata", ["coniugata", "sposato", "coniugato", "sposata con Marco"], "Stato civile = status perkawinan. 'Sono sposata' = sudah menikah."],
    ["Giorni liberi: ___", "sabato e domenica", ["il sabato e la domenica", "sabato domenica", "fine settimana", "il fine settimana", "weekend", "sab e dom"], "Ia bekerja Senin sampai Jumat, jadi hari liburnya Sabtu dan Minggu."],
  ]),
];

// ================= SCRITTA: MESSAGGIO BREVE =================

const messaggi: Question[] = [
  messaggio(
    1,
    "Sei un nuovo studente del corso di italiano. Scrivi un breve messaggio al gruppo della classe: come ti chiami, di dove sei, quanti anni hai e che cosa ti piace. (25–40 parole)",
    ["Menyebut nama, asal, umur, dan kesukaan (keempat poin).", "Umur memakai avere: Ho … anni."],
    "Ciao a tutti! Mi chiamo Dewi e sono indonesiana, di Yogyakarta. Ho ventitré anni e studio economia. Mi piacciono la musica e il cinema. Nel tempo libero cucino. Sono contenta di essere qui! A presto, Dewi",
  ),
  messaggio(
    1,
    "Scrivi un messaggio al tuo amico italiano Marco. Parla della tua famiglia: quante persone siete, chi sono e che lavoro fanno. (25–40 parole)",
    ["Menyebut jumlah anggota keluarga dan siapa saja.", "Menyebut pekerjaan minimal dua orang.", "Posesif tanpa artikel untuk keluarga tunggal: mio padre, mia madre."],
    "Caro Marco, la mia famiglia è grande. Siamo in cinque: mio padre, mia madre, due sorelle e io. Mio padre è insegnante e mia madre lavora in un negozio. Le mie sorelle studiano. Ciao, Rizki",
  ),
  messaggio(
    2,
    "Scrivi un messaggio al tuo amico Paolo: lo inviti a cena a casa tua. Scrivi che giorno, a che ora e che cosa mangiate. (25–40 parole)",
    ["Ajakan yang jelas (Vieni a cena…? / Ti invito…).", "Menyebut hari, jam, dan makanan.", "Jam ditulis dengan 'alle' (alle otto)."],
    "Ciao Paolo! Sabato sera faccio una cena a casa mia. Vieni? Ti aspetto alle otto. Cucino un piatto indonesiano, il nasi goreng, e preparo anche un dolce. Porta tu le bibite, per favore! A sabato, Ayu",
  ),
  messaggio(
    2,
    "Oggi non puoi andare a lezione. Scrivi un messaggio alla tua insegnante: spiega perché e chiedi i compiti per la prossima lezione. (25–40 parole)",
    ["Menyebut tidak bisa hadir dan alasannya (perché…).", "Menanyakan tugas (compiti).", "Ragam sopan untuk guru: Gentile professoressa, Cordiali saluti."],
    "Gentile professoressa, oggi non vengo a lezione perché sto male e ho la febbre. Spero di tornare domani. Quali sono i compiti per giovedì? Grazie mille. Cordiali saluti, Bayu",
  ),
  messaggio(
    3,
    "Scrivi un'email a un amico italiano e descrivi la tua giornata tipica: che cosa fai la mattina, il pomeriggio e la sera. (30–50 parole)",
    ["Membahas pagi, siang/sore, dan malam.", "Memakai penanda waktu (la mattina, dopo il lavoro, la sera) dan jam (alle sei e mezza).", "Kata kerja refleksif benar: mi alzo, mi lavo."],
    "Ciao Luca, come stai? La mattina mi alzo alle sei e mezza, faccio colazione e vado in ufficio in autobus. Lavoro fino alle cinque. Dopo il lavoro vado in palestra. La sera ceno con la mia famiglia e guardo un film. A presto! Nina",
  ),
  messaggio(
    3,
    "Abiti in un appartamento della signora Conti. In cucina la luce non funziona. Scrivi un messaggio alla signora Conti: spiega il problema e scrivi quando sei a casa. (30–50 parole)",
    ["Memperkenalkan diri dan menjelaskan masalahnya.", "Meminta ia datang dan menyebut kapan kamu di rumah.", "Ragam formal dengan Lei: Gentile signora, Può venire…?"],
    "Gentile signora Conti, sono Rina e abito nel suo appartamento in via Verdi. In cucina c'è un problema: la luce non funziona da ieri sera. Può venire a vedere? Io sono a casa domani mattina o venerdì pomeriggio. Grazie e cordiali saluti, Rina Putri",
  ),
];

// ================= ORALE: PRESENTARSI =================

const presentazioni: Question[] = [
  presentarsi(
    1,
    "Presentati: come ti chiami, quanti anni hai, di dove sei e dove abiti.",
    ["Mi chiamo… / Sono…", "Ho … anni (memakai avere).", "Sono indonesiano/a, di…", "Abito a…"],
    "Buongiorno! Mi chiamo Andi e ho ventisei anni. Sono indonesiano, di Bandung. Adesso abito a Giacarta con mio fratello. Studio italiano da sei mesi.",
  ),
  presentarsi(
    1,
    "Parla della tua famiglia: quante persone siete e chi sono?",
    ["Siamo in…", "Mio padre / mia madre / mio fratello / mia sorella tanpa artikel.", "Satu informasi tambahan per orang (umur atau pekerjaan)."],
    "Nella mia famiglia siamo in quattro: mio padre, mia madre, mia sorella e io. Mio padre lavora in banca. Mia madre è casalinga. Mia sorella ha quindici anni e va a scuola.",
  ),
  presentarsi(
    2,
    "Parla della tua casa: dove abiti? Com'è la casa? Quante stanze ci sono?",
    ["Abito in un appartamento / in una casa a…", "Menyebut ruangan (camera, cucina, bagno, soggiorno).", "Adjektiva yang cocok gendernya (una casa piccola, un bagno grande)."],
    "Abito in un appartamento a Surabaya, vicino al centro. Non è molto grande, ma è comodo. Ci sono due camere, una cucina, un bagno e un piccolo soggiorno. La mia camera ha una grande finestra.",
  ),
  presentarsi(
    2,
    "Che cosa fai nel tempo libero? Che cosa ti piace e che cosa non ti piace?",
    ["Nel tempo libero…", "Mi piace + kata kerja / mi piacciono + benda jamak.", "Menyebut satu hal yang tidak disukai (non mi piace…)."],
    "Nel tempo libero mi piace leggere e andare in bicicletta. Il fine settimana vedo gli amici e andiamo al cinema. Mi piacciono i film italiani. Non mi piace guardare la televisione.",
  ),
  presentarsi(
    3,
    "Descrivi la tua giornata tipica, dalla mattina alla sera.",
    ["Urutan waktu jelas (la mattina, poi, il pomeriggio, la sera).", "Kata kerja refleksif: mi alzo, mi lavo, mi riposo.", "Menyebut jam (alle sette, verso mezzanotte).", "Berbicara sekitar 1 menit tanpa jeda panjang."],
    "La mattina mi alzo alle sei. Faccio la doccia, faccio colazione e alle sette vado all'università in moto. Le lezioni finiscono all'una. Il pomeriggio studio in biblioteca. La sera ceno con la mia famiglia, poi guardo un film o leggo. Vado a letto verso le undici.",
  ),
  presentarsi(
    3,
    "Parla della tua città: dov'è, com'è, che cosa c'è da vedere. Che cosa ti piace e che cosa non ti piace?",
    ["Lokasi kota (è nel nord / al centro di…).", "Deskripsi dan tempat menarik (c'è… / ci sono…).", "Pendapat suka dan tidak suka dengan alasan sederhana (perché…)."],
    "Sono di Yogyakarta, una città al centro dell'isola di Giava. È una città antica e tranquilla. Ci sono molti studenti, perché ci sono tante università. Vicino alla città c'è il tempio di Borobudur. Mi piace il cibo per strada, ma non mi piace il traffico.",
  ),
];

// ================= ORALE: DIALOGO SU UNA SITUAZIONE =================

const dialoghiOrali: Question[] = [
  dialogo(
    1,
    "Sei in un bar. L'esaminatore è il barista. Ordina da bere e da mangiare e chiedi quanto costa.",
    ["Memesan dengan Vorrei… / Un…, per favore.", "Menanyakan harga: Quanto costa? / Quant'è?"],
    "Buongiorno! Vorrei un cappuccino e un cornetto alla crema, per favore. … Grazie. Quant'è? … Ecco a lei. Buona giornata!",
  ),
  dialogo(
    1,
    "Il primo giorno di corso incontri un nuovo compagno (l'esaminatore). Salutalo e fagli tre domande: il nome, di dov'è e che cosa fa.",
    ["Menyapa dan memperkenalkan diri.", "Tiga pertanyaan dengan bentuk tu: Come ti chiami? Di dove sei? Che cosa fai?"],
    "Ciao! Io sono Maya. Come ti chiami? … Piacere! Di dove sei? … Io sono indonesiana. Che cosa fai, studi o lavori? … Ah, bello!",
  ),
  dialogo(
    2,
    "Sei in un negozio di abbigliamento. Vuoi comprare una maglietta. Chiedi la taglia, il colore e il prezzo.",
    ["Menyebut barang yang dicari (Cerco una maglietta).", "Menanyakan ukuran, warna, dan harga.", "Menutup percakapan: La prendo / Grazie, ci penso."],
    "Buongiorno, cerco una maglietta. … La media, per favore. Ce l'ha anche in blu? … Quanto costa? … Va bene, la prendo. Grazie!",
  ),
  dialogo(
    2,
    "Sei in una città italiana e non trovi la stazione. Chiedi informazioni a un passante (l'esaminatore).",
    ["Membuka dengan Scusi.", "Menanyakan lokasi dan jarak: Dov'è…? È lontano?", "Mengulang atau memastikan arah (a destra, a sinistra, dritto)."],
    "Scusi, dov'è la stazione? … Allora vado dritto e poi giro a destra? … È lontano? … Dieci minuti a piedi, va bene. Grazie mille!",
  ),
  dialogo(
    3,
    "Telefoni a un ristorante per prenotare un tavolo. Di' il giorno, l'ora, quante persone siete e il tuo nome.",
    ["Membuka telepon dengan sopan (Buonasera, vorrei prenotare…).", "Menyebut hari, jam, jumlah orang, dan nama.", "Menanggapi jika jam yang diminta penuh (Allora alle nove va bene?)."],
    "Buonasera, vorrei prenotare un tavolo per sabato sera. … Siamo in quattro. … Alle otto, è possibile? … Ah, alle otto no? Allora alle otto e mezza va bene. … Mi chiamo Putri, P-U-T-R-I. Grazie, a sabato!",
  ),
  dialogo(
    3,
    "Sei alla reception di un albergo. Chiedi una camera per due notti, il prezzo, a che ora è la colazione e se c'è il wifi.",
    ["Menyebut jenis kamar dan jumlah malam.", "Empat informasi ditanyakan semua.", "Bentuk formal Lei (Ha una camera…? / C'è…?)."],
    "Buonasera, ha una camera singola per due notti? … Quanto costa a notte? … La colazione è compresa? A che ora è? … C'è il wifi in camera? … Perfetto, la prendo. Grazie!",
  ),
];

export const cilsA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...dialoghi, ...annunci, ...testi, ...veroFalso, ...completare, ...abbinare, ...moduli, ...messaggi, ...presentazioni, ...dialoghiOrali],
  taskGroups: [
    { name: "Ascolto", tasks: [DIALOGHI, ANNUNCI] },
    { name: "Comprensione della lettura", tasks: [TESTI, VF] },
    { name: "Analisi delle strutture di comunicazione", tasks: [COMPLETARE, ABBINARE] },
    { name: "Produzione scritta", tasks: [MODULO, MESSAGGIO] },
    { name: "Produzione orale", tasks: [PRESENTARSI, DIALOGO] },
  ],
  taskAlias: {
    Ascolto: DIALOGHI,
    "Comprensione della lettura": TESTI,
    Lettura: TESTI,
    Strutture: COMPLETARE,
    Lessico: COMPLETARE,
    // Soal tanpa task jatuh ke nama bagiannya.
    "Analisi delle strutture": COMPLETARE,
    "Produzione scritta: modulo": MODULO,
    "Produzione scritta": MESSAGGIO,
    "Produzione orale": PRESENTARSI,
  },
};
