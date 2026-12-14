import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS A2: 9 soal per jenis tugas objektif, 6 per tugas menulis, dan
 * 6 per tugas berbicara, bertahap dari Dasar (A2 awal) ke Mahir (A2 akhir).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi CILS, bukan salinan
 * soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const DIALOGHI = "Ascolto: dialoghi brevi";
const ANNUNCI = "Ascolto: annunci e messaggi";
const INTERVISTE = "Ascolto: interviste brevi";
const TESTI = "Lettura: testi brevi";
const VF = "Lettura: vero o falso";
const TITOLI = "Lettura: abbinare testi e titoli";
const COMPLETARE = "Strutture: completare con la parola giusta";
const FRASI = "Strutture: abbinare frasi";
const MESSAGGIO = "Scritta: messaggio o e-mail";
const RACCONTO = "Scritta: racconto di un'esperienza";
const PRESENTARSI = "Orale: presentarsi e parlare di sé";
const DIALOGO = "Orale: dialogo su una situazione";
const ESPERIENZA = "Orale: descrivere un'esperienza";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: Ask[]): Question[] =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Vero o falso: urutan opsi tetap (Vero, Falso). */
const vf = (level: Lv, passage: string, list: [statement: string, vero: boolean, explain: string][]): Question[] =>
  list.map(([prompt, vero, explain]): Question => ({ type: "mc", task: VF, level, passage, prompt, options: ["Vero", "Falso"], answer: vero ? 0 : 1, explain }));

/** Abbinare testi e titoli: satu teks pendek, pilih judul yang paling cocok. */
const titolo = (level: Lv, passage: string, opts: string[], explain: string): Question =>
  mc({ task: TITOLI, level, passage, prompt: "Qual è il titolo giusto per questo testo?", opts, explain });

const st = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: COMPLETARE, level, prompt, opts, explain });

const stGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: COMPLETARE, level, prompt: "Completa il testo con la forma giusta.", text, gaps, explain });

/** Abbinare frasi: pilih bagian kedua yang melengkapi kalimat dengan benar dan logis. */
const frase = (level: Lv, start: string, opts: string[], explain: string): Question =>
  mc({ task: FRASI, level, prompt: `Scegli la fine giusta della frase: «${start} …»`, opts, explain });

const messaggio = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: MESSAGGIO,
  level,
  prompt,
  minWords: 40,
  maxWords: 60,
  minutes: 20,
  checklist: [...points, "Ada salam pembuka dan penutup yang cocok (Ciao / Caro… / Gentile…, A presto / Cordiali saluti).", "Panjang 40–60 kata."],
  model,
});

const racconto = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: RACCONTO,
  level,
  prompt,
  minWords: 50,
  maxWords: 70,
  minutes: 25,
  checklist: [
    ...points,
    "Passato prossimo untuk kejadian (sono andato, ho visto), imperfetto untuk keadaan atau suasana (era, c'era, faceva caldo).",
    "Kata kerja gerak memakai essere dan participio-nya cocok dengan subjek (sono partita, siamo arrivati).",
    "Panjang 50–70 kata.",
  ],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 30,
  speakSeconds: level === 3 ? 120 : 90,
  checklist,
  model,
});

// ================= ASCOLTO: DIALOGHI BREVI =================

const COLLOQUIO =
  "Uomo: Allora, com'è andato il colloquio di lavoro? Donna: Bene, credo. All'inizio ero un po' nervosa, ma il direttore era molto gentile. Uomo: E quando ti danno la risposta? Donna: Mi ha detto che mi telefonerà la settimana prossima.";

const ALBERGO =
  "Donna: Buongiorno, ho prenotato una camera a nome Rossi. Uomo: Sì, una camera doppia per tre notti. La colazione è dalle sette alle dieci, al primo piano. Donna: Grazie. E il parcheggio quanto costa? Uomo: Niente, è gratuito. È dietro l'albergo.";

const dialoghi: Question[] = [
  // Dasar
  ...choose(DIALOGHI, 1, { audio: "Donna: Ciao Marco, che cosa hai fatto ieri sera? Uomo: Sono rimasto a casa e ho guardato un film. E tu? Donna: Io sono uscita con Giulia." }, [
    ["Che cosa ha fatto Marco ieri sera?", ["Ha guardato un film a casa.", "È uscito con Giulia.", "È andato al cinema.", "Ha lavorato fino a tardi."], "'Sono rimasto a casa e ho guardato un film'. Yang keluar dengan Giulia adalah si perempuan."],
  ]),
  ...choose(DIALOGHI, 1, { audio: "Uomo: Buongiorno, vorrei un biglietto per Firenze. Donna: Solo andata o andata e ritorno? Uomo: Andata e ritorno, per favore. Donna: Sono trenta euro." }, [
    ["Che biglietto compra l'uomo?", ["andata e ritorno per Firenze", "solo andata per Firenze", "andata e ritorno per Roma", "due biglietti di sola andata"], "Ia memilih 'andata e ritorno' (pulang-pergi) ke Firenze, bukan sekali jalan."],
  ]),
  ...choose(DIALOGHI, 1, { audio: "Donna: Scusi, il museo è aperto il lunedì? Uomo: No, il lunedì è chiuso. È aperto dal martedì alla domenica, dalle nove alle diciannove." }, [
    ["Quando è chiuso il museo?", ["il lunedì", "la domenica", "il martedì", "il sabato"], "'Il lunedì è chiuso'. Selasa sampai Minggu museum buka."],
  ]),
  // Menengah
  ...choose(DIALOGHI, 2, { audio: "Uomo: Laura, vieni con noi in montagna domenica? Donna: Mi piacerebbe, ma domenica devo aiutare mia madre a cambiare casa. Uomo: Peccato! Allora la prossima volta." }, [
    ["Perché Laura non va in montagna?", ["Deve aiutare sua madre.", "Non le piace la montagna.", "Deve lavorare.", "È malata."], "'Mi piacerebbe, ma devo aiutare mia madre': ia sebenarnya mau, tetapi harus membantu ibunya pindah rumah."],
  ]),
  ...choose(DIALOGHI, 2, { audio: ALBERGO }, [
    ["Dove si fa colazione?", ["al primo piano", "dietro l'albergo", "in camera", "al piano terra"], "'La colazione è … al primo piano'. Di belakang hotel (dietro l'albergo) adalah tempat parkir."],
    ["Quanto costa il parcheggio?", ["Non costa niente.", "Dieci euro al giorno.", "Cinque euro a notte.", "Non c'è il parcheggio."], "'Niente, è gratuito' = gratis."],
  ]),
  // Mahir
  ...choose(DIALOGHI, 3, { audio: COLLOQUIO }, [
    ["Come si sentiva la donna all'inizio del colloquio?", ["nervosa", "stanca", "arrabbiata", "tranquilla"], "'All'inizio ero un po' nervosa'. Imperfetto 'ero' menggambarkan perasaannya saat itu."],
    ["Quando saprà la risposta?", ["la settimana prossima", "domani", "stasera", "fra un mese"], "'Mi telefonerà la settimana prossima' (futuro): direktur akan menelepon minggu depan."],
  ]),
  ...choose(DIALOGHI, 3, { audio: "Donna: Ti è piaciuto il ristorante di ieri? Uomo: La pizza era buona, ma il servizio era lento. Abbiamo aspettato quasi un'ora! La prossima volta andiamo da Gino, è più vicino e costa meno." }, [
    ["Perché l'uomo vuole andare da Gino la prossima volta?", ["È più vicino e più economico.", "La pizza di ieri non era buona.", "Conosce il proprietario.", "È aperto anche a pranzo."], "'È più vicino e costa meno'. Pizza kemarin justru enak; masalahnya pelayanan yang lambat."],
  ]),
];

// ================= ASCOLTO: ANNUNCI E MESSAGGI =================

const DENTISTA =
  "Buongiorno signora Bianchi, sono Paola dello studio dentistico. Purtroppo domani il dottore non c'è. Possiamo spostare il suo appuntamento a giovedì alle quattro e mezza del pomeriggio? Ci richiami, per favore. Grazie e arrivederci.";

const SCUOLA_DANTE =
  "Buongiorno a tutti e benvenuti alla scuola di lingua Dante. Oggi alle nove c'è il test di livello in aula quattro. Dopo il test, alle dieci e mezza, offriamo un caffè a tutti i nuovi studenti in giardino. Le lezioni cominciano domani alle nove. Ricordate di portare un documento per la tessera della biblioteca.";

const annunci: Question[] = [
  // Dasar
  ...choose(ANNUNCI, 1, { audio: "Attenzione, il treno regionale per Verona oggi parte dal binario sette e non dal binario tre. Ripetiamo, binario sette." }, [
    ["Da quale binario parte il treno?", ["dal binario 7", "dal binario 3", "dal binario 1", "dal binario 13"], "Kereta berangkat dari jalur tujuh (sette), bukan jalur tiga seperti biasanya."],
  ]),
  ...choose(ANNUNCI, 1, { audio: "Ciao Sara, sono Giulio. Stasera non posso venire al cinema perché devo finire un lavoro per domani. Ti chiamo domani. Ciao!" }, [
    ["Perché Giulio non va al cinema?", ["Deve finire un lavoro.", "È stanco.", "Non ha soldi.", "Ha già visto il film."], "'Devo finire un lavoro per domani' = harus menyelesaikan pekerjaan."],
  ]),
  ...choose(ANNUNCI, 1, { audio: "Gentili clienti, oggi tutte le scarpe da donna sono in sconto del trenta per cento. L'offerta è valida fino a sabato." }, [
    ["Che cosa è in sconto?", ["le scarpe da donna", "le scarpe da uomo", "le borse", "tutti i vestiti"], "Diskon tiga puluh persen hanya untuk 'le scarpe da donna' (sepatu perempuan)."],
  ]),
  // Menengah
  ...choose(ANNUNCI, 2, { audio: DENTISTA }, [
    ["Perché telefona Paola?", ["per spostare un appuntamento", "per confermare l'appuntamento di domani", "per chiedere un pagamento", "per fissare un primo appuntamento"], "Dokter besok tidak ada, jadi Paola ingin memindahkan (spostare) janji temu."],
    ["Quando è il nuovo appuntamento?", ["giovedì alle 16.30", "domani alle 16.30", "giovedì alle 14.30", "martedì alle 16.30"], "'Giovedì alle quattro e mezza del pomeriggio' = Kamis pukul 16.30."],
  ]),
  ...choose(ANNUNCI, 2, { audio: "Si informano i signori passeggeri che, a causa della nebbia, il volo per Palermo delle undici e venti partirà con un'ora di ritardo. I passeggeri sono pregati di andare all'uscita numero otto." }, [
    ["A che ora parte il volo per Palermo?", ["alle 12.20", "alle 11.20", "alle 13.20", "alle 8.00"], "Jadwalnya 11.20, terlambat satu jam (un'ora di ritardo), jadi berangkat 12.20. Angka delapan adalah nomor gerbang."],
  ]),
  // Mahir
  ...choose(ANNUNCI, 3, { audio: SCUOLA_DANTE }, [
    ["Dove si fa il test di livello?", ["in aula quattro", "in giardino", "in biblioteca", "in aula nove"], "'Il test di livello in aula quattro'. Pukul sembilan adalah jamnya, bukan nomor ruangannya."],
    ["Che cosa devono portare gli studenti?", ["un documento", "un dizionario", "una foto", "il caffè"], "Mereka perlu membawa dokumen identitas untuk kartu perpustakaan. Kopinya disediakan sekolah."],
    ["Quando cominciano le lezioni?", ["domani alle nove", "oggi alle nove", "oggi alle dieci e mezza", "subito dopo il caffè"], "Hari ini hanya tes dan kopi; 'le lezioni cominciano domani alle nove'."],
  ]),
];

// ================= ASCOLTO: INTERVISTE BREVI =================

const TOMAS =
  "Giornalista: Come ti chiami e di dove sei? Uomo: Mi chiamo Tomás e sono spagnolo, di Valencia. Giornalista: Da quanto tempo abiti in Italia? Uomo: Da due anni. Abito a Bologna. Giornalista: E che lavoro fai? Uomo: Faccio il cameriere in un ristorante del centro. Mi piace perché parlo con tante persone.";

const NERI =
  "Giornalista: Signora Neri, lei ha settant'anni e corre ancora le maratone. Quando ha cominciato? Donna: A cinquant'anni. Prima non facevo sport, lavoravo tutto il giorno in ufficio. Giornalista: Quante volte alla settimana si allena? Donna: Tre volte, sempre con mio marito. Giornalista: E il prossimo anno? Donna: Il prossimo anno farò la maratona di New York!";

const GELATERIA =
  "Giornalista: Marco, tu hai aperto una gelateria a ventiquattro anni. Com'è nata l'idea? Uomo: Da piccolo passavo le estati da mio nonno in Sicilia. Lui faceva il gelato, io lo aiutavo sempre e così ho imparato. Giornalista: Che cosa c'è di speciale nel tuo gelato? Uomo: Uso solo frutta di stagione e il latte di una fattoria qui vicino. Per questo in inverno ho meno gusti. Giornalista: Progetti per il futuro? Uomo: Vorrei aprire un secondo negozio, ma prima devo trovare un aiutante bravo.";

const interviste: Question[] = [
  // Dasar
  ...choose(INTERVISTE, 1, { audio: TOMAS }, [
    ["Di dov'è Tomás?", ["di Valencia", "di Bologna", "di Madrid", "di Roma"], "'Sono spagnolo, di Valencia'. Bologna adalah kota tempat ia tinggal sekarang."],
    ["Da quanto tempo abita in Italia?", ["da due anni", "da dieci anni", "da due mesi", "da un anno"], "'Da quanto tempo…?' dijawab 'Da due anni' = sejak dua tahun."],
    ["Perché a Tomás piace il suo lavoro?", ["Parla con tante persone.", "Guadagna molto.", "Lavora vicino a casa.", "Mangia gratis al ristorante."], "'Mi piace perché parlo con tante persone.'"],
  ]),
  // Menengah
  ...choose(INTERVISTE, 2, { audio: NERI }, [
    ["Quando ha cominciato a correre la signora Neri?", ["a cinquant'anni", "a settant'anni", "da bambina", "l'anno scorso"], "Ia mulai berlari umur lima puluh. Tujuh puluh adalah umurnya sekarang."],
    ["Con chi si allena?", ["con il marito", "da sola", "con i figli", "con le colleghe dell'ufficio"], "'Tre volte, sempre con mio marito.'"],
    ["Che cosa farà il prossimo anno?", ["la maratona di New York", "smetterà di correre", "tornerà a lavorare in ufficio", "una gara a Roma con il marito"], "'Farò la maratona di New York' (futuro dari fare)."],
  ]),
  // Mahir
  ...choose(INTERVISTE, 3, { audio: GELATERIA }, [
    ["Dove ha imparato a fare il gelato Marco?", ["da suo nonno, in Sicilia", "in una scuola di cucina", "in una fattoria", "in una gelateria del centro"], "Saat kecil ia menghabiskan musim panas di rumah kakeknya di Sisilia dan membantunya membuat gelato."],
    ["Perché in inverno ha meno gusti?", ["Usa solo frutta di stagione.", "In inverno ci sono meno clienti.", "Il negozio è più piccolo.", "Il latte costa di più."], "'Uso solo frutta di stagione … Per questo in inverno ho meno gusti': buah musiman lebih sedikit di musim dingin."],
    ["Che cosa deve fare prima di aprire un secondo negozio?", ["trovare un aiutante bravo", "comprare una fattoria", "tornare in Sicilia", "inventare nuovi gusti"], "'Ma prima devo trovare un aiutante bravo' = ia harus mencari asisten yang cakap dulu."],
  ]),
];

// ================= LETTURA: TESTI BREVI =================

const CONDOMINIO =
  "AVVISO AI CONDOMINI\nDa lunedì 3 a venerdì 7 aprile l'ascensore non funzionerà per lavori. Ci scusiamo per il disturbo.\nLe persone anziane che hanno bisogno di aiuto per portare la spesa possono chiamare il portiere, signor Gallo, dalle 8 alle 12.\nL'amministratore";

const EMAIL_NADIA =
  "Cara Silvia,\nscusa se non ti ho scritto prima, ma questo periodo è stato pieno di novità. A marzo ho cambiato lavoro: adesso lavoro in un'agenzia di viaggi vicino al Duomo. Prima facevo la commessa in un supermercato e finivo sempre tardi la sera; ora finisco alle cinque e ho più tempo per me. Il lavoro è più interessante, ma devo parlare spesso inglese al telefono e all'inizio era difficile. Per questo il martedì sera frequento un corso. Ad agosto avrò due settimane di ferie: perché non vieni a trovarmi a Milano?\nUn abbraccio,\nNadia";

const testi: Question[] = [
  // Dasar
  ...choose(TESTI, 1, { passage: "FARMACIA SAN MARCO\nDal lunedì al sabato 8.30–20.00\nDomenica solo la mattina, 9.00–12.30" }, [
    ["Quando è aperta la farmacia la domenica?", ["dalle 9.00 alle 12.30", "dalle 8.30 alle 20.00", "tutto il giorno", "non è mai aperta"], "Hari Minggu hanya pagi hari (solo la mattina), pukul 9.00 sampai 12.30."],
  ]),
  ...choose(TESTI, 1, { passage: "Ciao Anna, sono uscita a fare la spesa. Il pranzo è nel frigorifero, devi solo scaldarlo. Torno alle due.\nMamma" }, [
    ["Che cosa deve fare Anna per il pranzo?", ["scaldarlo", "comprarlo", "cucinarlo dall'inizio", "andare al supermercato"], "'Devi solo scaldarlo' = kamu hanya perlu menghangatkannya. Yang berbelanja adalah ibunya."],
  ]),
  ...choose(TESTI, 1, { passage: "CERCASI commessa per negozio di abbigliamento in centro.\nOrario: dal martedì al sabato, 15.00–19.30.\nNecessaria esperienza.\nPortare il curriculum in negozio." }, [
    ["Che cosa è necessario per questo lavoro?", ["l'esperienza", "la macchina", "un diploma di lingue", "la patente"], "'Necessaria esperienza' = wajib berpengalaman. Syarat lain tidak disebut."],
  ]),
  // Menengah
  ...choose(TESTI, 2, { passage: CONDOMINIO }, [
    ["Perché l'ascensore non funziona?", ["Ci sono dei lavori.", "Manca la corrente.", "Il portiere è in vacanza.", "È rotto da un mese."], "'Non funzionerà per lavori' = karena ada pekerjaan perbaikan."],
    ["Chi può chiamare il signor Gallo?", ["le persone anziane che hanno bisogno di aiuto", "tutti quelli che hanno un problema in casa", "chi vuole fare i lavori", "i bambini che tornano da scuola"], "Pak Gallo membantu orang lanjut usia yang perlu bantuan membawa belanjaan."],
  ]),
  ...choose(TESTI, 2, { passage: "Gentile cliente,\nil suo pacco è arrivato, ma lei non era a casa. Può ritirarlo all'ufficio postale di via Manzoni da domani, con un documento d'identità. Il pacco resta all'ufficio per dieci giorni." }, [
    ["Che cosa deve portare il cliente all'ufficio postale?", ["un documento d'identità", "dieci euro", "la ricevuta del pagamento", "il pacco"], "'Può ritirarlo … con un documento d'identità'. Sepuluh adalah jumlah hari paket disimpan."],
  ]),
  // Mahir
  ...choose(TESTI, 3, { passage: EMAIL_NADIA }, [
    ["Che lavoro faceva Nadia prima?", ["la commessa in un supermercato", "l'impiegata in un'agenzia di viaggi", "l'insegnante di inglese", "la guida turistica"], "'Prima facevo la commessa in un supermercato'. Agen perjalanan adalah pekerjaan barunya."],
    ["Perché Nadia frequenta un corso il martedì sera?", ["Al lavoro deve parlare spesso inglese.", "Vuole cambiare di nuovo lavoro.", "La sera finisce tardi.", "Vuole conoscere persone nuove."], "Ia sering harus berbahasa Inggris di telepon dan awalnya sulit; 'per questo' ia ikut kursus."],
    ["Che cosa propone Nadia a Silvia?", ["di andarla a trovare ad agosto", "di lavorare nella sua agenzia", "di fare il corso con lei", "di fare un viaggio insieme a marzo"], "'Ad agosto avrò due settimane di ferie: perché non vieni a trovarmi a Milano?'"],
  ]),
];

// ================= LETTURA: VERO O FALSO =================

const KARIM =
  "Mi chiamo Karim e ho ventotto anni. Sono marocchino, ma da cinque anni abito a Torino. Lavoro in una fabbrica di automobili. Il fine settimana gioco a calcio con i miei colleghi. L'estate scorsa sono tornato in Marocco per il matrimonio di mio fratello.";

const CORSO_CUCINA =
  "CORSO DI CUCINA ITALIANA PER STRANIERI\nQuando: ogni giovedì di ottobre, dalle 18.30 alle 21.00\nDove: Centro culturale Insieme, via Po 12\nPrezzo: 80 euro per tutto il corso (ingredienti compresi)\nAlla fine di ogni lezione mangiamo insieme i piatti preparati. Massimo 12 persone.\nIscrizioni entro il 25 settembre.";

const PAESE =
  "Quando ero piccola, abitavo in un paese di montagna con i miei nonni. La scuola era lontana e ogni mattina andavo a piedi con mio cugino Luca: camminavamo quasi un'ora. D'inverno faceva molto freddo e qualche volta la neve chiudeva la strada. A quattordici anni mi sono trasferita in città con i miei genitori. All'inizio ero triste perché non conoscevo nessuno, ma poi ho trovato nuove amiche. Oggi vivo ancora in città, ma ogni estate torno al paese dei nonni.";

const veroFalso: Question[] = [
  ...vf(1, KARIM, [
    ["Karim abita a Torino da cinque anni.", true, "'Da cinque anni abito a Torino.'"],
    ["Karim lavora in un ristorante.", false, "Ia bekerja 'in una fabbrica di automobili' (pabrik mobil)."],
    ["L'estate scorsa Karim è andato al matrimonio di suo fratello.", true, "'L'estate scorsa sono tornato in Marocco per il matrimonio di mio fratello.'"],
  ]),
  ...vf(2, CORSO_CUCINA, [
    ["Il corso c'è una volta alla settimana.", true, "Kursus diadakan 'ogni giovedì' (setiap Kamis), jadi seminggu sekali."],
    ["Gli studenti devono comprare gli ingredienti.", false, "'Ingredienti compresi' = bahan sudah termasuk dalam harga 80 euro."],
    ["Ci si può iscrivere anche a metà ottobre.", false, "Pendaftaran 'entro il 25 settembre', jadi pertengahan Oktober sudah terlambat."],
  ]),
  ...vf(3, PAESE, [
    ["Da bambina andava a scuola in autobus.", false, "'Ogni mattina andavo a piedi': ia berjalan kaki hampir satu jam."],
    ["Quando si è trasferita in città, all'inizio era contenta.", false, "'All'inizio ero triste perché non conoscevo nessuno.'"],
    ["Ogni estate torna al paese dei nonni.", true, "'Ogni estate torno al paese dei nonni.'"],
  ]),
];

// ================= LETTURA: ABBINARE TESTI E TITOLI =================

const titoli: Question[] = [
  // Dasar
  titolo(
    1,
    "Domenica in piazza Garibaldi c'è il mercato dei prodotti biologici: frutta, verdura, formaggi e pane fatto in casa. Dalle 8 alle 13.",
    ["Mercato bio in piazza", "Nuovo supermercato in centro", "Corso di cucina in piazza", "Chiusa piazza Garibaldi"],
    "Teks mengumumkan pasar produk organik (biologici) di alun-alun hari Minggu.",
  ),
  titolo(
    1,
    "Da lunedì gli autobus della linea 5 passano ogni dieci minuti e non più ogni venti. Il biglietto costa sempre 1,70 euro.",
    ["Più autobus sulla linea 5", "Aumenta il prezzo del biglietto", "Chiude la linea 5", "Una nuova linea di autobus"],
    "Bus lewat lebih sering (setiap 10 menit, bukan 20). Harga tiket tetap (costa sempre), tidak naik.",
  ),
  titolo(
    1,
    "La biblioteca comunale cerca volontari per leggere libri ai bambini il sabato mattina. Non serve esperienza, basta amare la lettura.",
    ["Volontari per leggere ai bambini", "Libri gratis per tutti", "La biblioteca chiude il sabato", "Corso di lettura per adulti"],
    "Perpustakaan mencari relawan (volontari) untuk membacakan buku kepada anak-anak.",
  ),
  // Menengah
  titolo(
    2,
    "Ieri pomeriggio un forte temporale ha colpito la città. Alcuni alberi sono caduti nel parco e due strade sono rimaste chiuse fino a sera. Per fortuna nessuno si è fatto male.",
    ["Temporale in città, nessun ferito", "Un nuovo parco in città", "Alberi tagliati nel parco", "Una giornata di sole al parco"],
    "Badai (temporale) melanda kota; 'nessuno si è fatto male' = tidak ada yang terluka.",
  ),
  titolo(
    2,
    "Secondo un'indagine, oggi gli italiani leggono di più: il sessanta per cento ha letto almeno un libro nell'ultimo anno. Dieci anni fa era il cinquanta per cento.",
    ["Gli italiani leggono di più", "Gli italiani leggono di meno", "I libri costano di più", "Poche librerie in Italia"],
    "Dari 50% menjadi 60%: orang Italia membaca lebih banyak (di più).",
  ),
  titolo(
    2,
    "Luca Ferri, cuoco di Napoli, ha vinto il premio per la migliore pizza d'Europa. «Uso la ricetta di mia nonna», ha detto ai giornalisti.",
    ["Un napoletano vince con la pizza della nonna", "Una nonna apre una pizzeria", "Una nuova pizza senza formaggio", "I giornalisti imparano a fare la pizza"],
    "Juru masak dari Napoli menang lomba memakai resep neneknya. Neneknya tidak membuka pizzeria.",
  ),
  // Mahir
  titolo(
    3,
    "Sempre più giovani lasciano la città per vivere in campagna. Molti lavorano da casa con il computer e preferiscono una vita più tranquilla, con meno traffico e case meno care.",
    ["Dalla città alla campagna", "Più traffico nelle città", "Case più care in campagna", "I giovani cercano lavoro in città"],
    "Inti teks: anak muda pindah dari kota ke desa. Rumah di desa justru lebih murah (meno care).",
  ),
  titolo(
    3,
    "Il museo archeologico ha deciso: la prima domenica del mese l'ingresso sarà gratuito per tutti, mentre gli studenti pagheranno metà prezzo anche negli altri giorni.",
    ["Museo: novità sui prezzi", "Il museo chiude la domenica", "Nuova mostra per gli studenti", "Biglietti più cari al museo"],
    "Teks membahas perubahan harga tiket: gratis tiap Minggu pertama dan setengah harga untuk pelajar. Tidak ada yang lebih mahal.",
  ),
  titolo(
    3,
    "Molti genitori dicono che i loro figli passano troppo tempo davanti allo schermo. Una scuola di Trento ha trovato una soluzione: un pomeriggio alla settimana, niente telefono e tutti nel bosco a giocare e a osservare la natura.",
    ["Una scuola porta i bambini nella natura", "Nuovi telefoni per gli studenti", "I genitori giocano nel bosco", "Una scuola chiude il pomeriggio"],
    "Solusinya: seminggu sekali murid diajak ke hutan tanpa ponsel. Yang ke hutan adalah murid, bukan orang tua.",
  ),
];

// ================= STRUTTURE: COMPLETARE CON LA PAROLA GIUSTA =================

const completare: Question[] = [
  // Dasar
  st(1, "Ieri sera ___ una pizza con gli amici.", ["ho mangiato", "sono mangiato", "mangio", "mangerò"], "'Ieri sera' menandakan masa lalu → passato prossimo. Mangiare memakai avere: ho mangiato."),
  st(1, "Il quaderno è ___ zaino.", ["nello", "nel", "nella", "negli"], "In + lo = nello. Zaino maskulin dan diawali z, jadi memakai artikel lo."),
  st(1, "L'anno prossimo noi ___ in Italia.", ["andremo", "siamo andati", "andavamo", "andate"], "'L'anno prossimo' = masa depan → futuro: noi andremo."),
  // Menengah
  st(2, "Hai comprato le mele? Sì, ___ ho comprate stamattina.", ["le", "li", "gli", "l'"], "Le mele feminin jamak → pronomina langsung 'le'. Participio ikut menyesuaikan: comprate."),
  st(2, "Ho telefonato a Paola e ___ ho detto di venire alle otto.", ["le", "la", "gli", "lo"], "Dire a qualcuno: objek tak langsung. A Paola (perempuan) = le. 'La' adalah objek langsung."),
  stGap(
    2,
    "Quando [0] piccolo, [1] in un paese vicino al mare. Ogni estate [2] a nuotare con mio padre.",
    [
      ["ero", "sarò", "sia"],
      ["abitavo", "abiterò", "abiti"],
      ["andavo", "andrò", "vada"],
    ],
    "Masa kecil dan kebiasaan di masa lalu (quando ero piccolo, ogni estate) memakai imperfetto: ero, abitavo, andavo.",
  ),
  // Mahir
  st(3, "Roma è ___ Firenze.", ["più grande di", "più grande che", "la più grande di", "grande più di"], "Membandingkan dua kota (kata benda) memakai 'più + adjektiva + di'. 'Che' dipakai sebelum adjektiva, kata kerja, atau preposisi."),
  stGap(
    3,
    "Sabato scorso [0] alla festa di Marta. C'era molta gente e la musica [1] bellissima. [2] ho portato un regalo, un libro [3] cucina.",
    [
      ["sono andato", "ho andato", "andrò"],
      ["era", "sarà", "sia"],
      ["Le", "La", "Gli"],
      ["di", "da", "con"],
    ],
    "Andare memakai essere (sono andato); deskripsi suasana memakai imperfetto (era); a Marta = le (objek tak langsung, huruf besar di awal kalimat); 'libro di cucina' = buku masak.",
  ),
  stGap(
    3,
    "Il treno parte [0] stazione centrale [1] otto e mezza e arriva [2] aeroporto dopo quaranta minuti. I biglietti sono [3] tavolo in cucina.",
    [
      ["dalla", "della", "nella"],
      ["alle", "sulle", "nelle"],
      ["all'", "dall'", "nell'"],
      ["sul", "sulla", "nel"],
    ],
    "Partire da + la = dalla; jam memakai a + le = alle; arrivare a + l' = all'; di atas meja = su + il = sul (tavolo maskulin).",
  ),
];

// ================= STRUTTURE: ABBINARE FRASI =================

const frasi: Question[] = [
  // Dasar
  frase(1, "Sono andata in farmacia perché", ["avevo mal di testa.", "domani piove.", "il cinema era chiuso.", "mi piace la pizza."], "Ke apotek karena sakit kepala: hanya alasan ini yang logis."),
  frase(1, "Quando ho finito di lavorare,", ["sono tornato a casa.", "torno a casa ieri.", "tornerò a casa ieri sera.", "sono tornare a casa."], "Kalimat pertama memakai passato prossimo, jadi lanjutannya juga masa lalu: sono tornato. 'Ieri' tidak cocok dengan presente atau futuro."),
  frase(1, "Mi piace molto questo vestito, ma", ["costa troppo.", "è molto bello.", "mi piace anche il colore.", "lo compro subito."], "'Ma' (tetapi) membutuhkan kontras: suka bajunya, tetapi terlalu mahal."),
  // Menengah
  frase(2, "Da bambino abitavo in campagna e", ["giocavo sempre all'aperto.", "domani giocherò all'aperto.", "ho giocato all'aperto domani.", "giocheremo all'aperto."], "Kebiasaan di masa kecil memakai imperfetto, sama seperti 'abitavo': giocavo."),
  frase(2, "Se domani fa bel tempo,", ["andremo al mare.", "siamo andati al mare.", "andavamo al mare ieri.", "andati al mare."], "Syarat untuk besok (se domani…) diikuti rencana masa depan: andremo (futuro)."),
  frase(2, "Mentre guardavo la televisione,", ["è arrivato mio fratello.", "arriverà mio fratello.", "arriva domani mio fratello.", "mio fratello è arrivare."], "Imperfetto (guardavo) = latar kegiatan yang sedang berlangsung; peristiwa yang menyela memakai passato prossimo: è arrivato."),
  // Mahir
  frase(3, "Marta è più alta", ["di sua sorella.", "che sua sorella.", "come sua sorella.", "della sua sorella."], "Perbandingan dengan orang memakai 'di'. Sorella tunggal dengan posesif tidak memakai artikel, jadi bukan 'della sua sorella'."),
  frase(3, "Ho chiesto a Luca di aiutarmi, ma", ["lui non aveva tempo.", "lui mi ha aiutato subito.", "gli ho chiesto di aiutarmi.", "domani mi aiutava."], "'Ma' menuntut kontras: aku minta tolong, tetapi ia tidak punya waktu. 'Domani' tidak cocok dengan imperfetto."),
  frase(3, "Questo esercizio è difficile, quindi", ["lo faccio con l'insegnante.", "la faccio da solo subito.", "è molto facile.", "non lo è per niente."], "'Quindi' (jadi) menyatakan akibat. Esercizio maskulin, jadi pronominanya 'lo', bukan 'la'."),
];

// ================= SCRITTA: MESSAGGIO O E-MAIL =================

const messaggi: Question[] = [
  messaggio(
    1,
    "Sei arrivato in una nuova città per studiare. Scrivi un messaggio a un amico italiano: dove abiti, com'è la casa e come stai. (40–60 parole)",
    ["Menyebut tempat tinggal, keadaan rumah, dan perasaanmu (ketiga poin).", "Kata kerja presente dan passato prossimo dikonjugasikan dengan benar (sono arrivato/a, abito)."],
    "Ciao Paolo! Sono arrivata a Perugia tre giorni fa. Abito in un appartamento vicino all'università con due ragazze spagnole. La casa è piccola ma luminosa e la mia camera ha un balcone. Sto bene, ma la sera fa già freddo! Quando vieni a trovarmi? Un abbraccio, Sinta",
  ),
  messaggio(
    1,
    "Scrivi un messaggio a un'amica: la inviti alla tua festa di compleanno. Scrivi il giorno, l'ora, il posto e che cosa può portare. (40–60 parole)",
    ["Ajakan yang jelas (Ti invito… / Vieni…?).", "Menyebut hari, jam, tempat, dan apa yang bisa dibawa.", "Jam memakai 'alle' (alle otto) dan tempat memakai preposisi yang tepat (a casa mia, in pizzeria)."],
    "Cara Giulia, sabato prossimo compio venticinque anni e faccio una festa a casa mia, in via Roma 14. Ti invito! Cominciamo alle otto di sera. Io preparo la cena indonesiana, tu puoi portare un dolce o qualcosa da bere. Dimmi se vieni, per favore! Baci, Ayu",
  ),
  messaggio(
    2,
    "Ieri non sei andato alla lezione di italiano. Scrivi un'e-mail all'insegnante: spiega perché e chiedi che cosa avete fatto e quali sono i compiti. (40–60 parole)",
    ["Menjelaskan ketidakhadiran dengan alasan (perché…), memakai passato prossimo.", "Menanyakan materi kemarin dan tugas.", "Ragam sopan untuk guru: Gentile professoressa, Cordiali saluti."],
    "Gentile professoressa, ieri non sono venuto a lezione perché avevo la febbre e sono rimasto a letto tutto il giorno. Adesso sto meglio. Che cosa avete fatto in classe? Ci sono compiti per venerdì? Leggerò le pagine del libro stasera. Grazie mille e cordiali saluti, Bayu Pratama",
  ),
  messaggio(
    2,
    "Hai passato un fine settimana a casa di un'amica italiana. Scrivile un messaggio: ringraziala, scrivi che cosa ti è piaciuto e invitala nel tuo paese. (40–60 parole)",
    ["Mengucapkan terima kasih dengan jelas (Grazie per…).", "Menyebut minimal dua hal yang disukai (mi è piaciuto / mi sono piaciuti).", "Undangan memakai futuro atau presente (Quando verrai…? / Vieni…?)."],
    "Cara Chiara, grazie mille per il bellissimo fine settimana! Mi è piaciuta molto la passeggiata sul lago e la cena di tua madre era buonissima. Mi sono piaciuti anche i tuoi amici, sono molto simpatici. L'anno prossimo vieni in Indonesia? Ti porterò a Bali! Un abbraccio forte, Dewi",
  ),
  messaggio(
    3,
    "Vuoi fare un corso estivo di italiano a Siena. Scrivi un'e-mail alla scuola e chiedi informazioni: le date, il prezzo e la possibilità di dormire in una famiglia. (40–60 parole)",
    ["Memperkenalkan diri dan menyebut tujuan email.", "Tiga pertanyaan: tanggal, harga, dan menginap di keluarga.", "Ragam formal dengan Lei / voi: Vorrei sapere…, Potete…?"],
    "Gentile segreteria, mi chiamo Rizal e studio italiano da un anno. Quest'estate vorrei frequentare un corso di quattro settimane nella vostra scuola. Vorrei sapere quando comincia il corso di luglio e quanto costa. È possibile anche dormire presso una famiglia italiana? Grazie per la risposta. Cordiali saluti, Rizal Hakim",
  ),
  messaggio(
    3,
    "Hai comprato una giacca su un sito internet, ma ti è arrivata la taglia sbagliata. Scrivi al negozio: che cosa hai ordinato, qual è il problema e che cosa vuoi. (40–60 parole)",
    ["Menyebut barang yang dipesan dan kapan (passato prossimo: ho ordinato).", "Menjelaskan masalah dengan jelas.", "Permintaan sopan (Vorrei cambiare… / Potete mandarmi…?)."],
    "Gentili signori, la settimana scorsa ho ordinato sul vostro sito una giacca blu, taglia M. Ieri è arrivato il pacco, ma dentro c'era una giacca taglia XL, troppo grande per me. Vorrei cambiarla con la taglia giusta. Potete dirmi come rimandare la giacca? Grazie e cordiali saluti, Nina Wijaya",
  ),
];

// ================= SCRITTA: RACCONTO DI UN'ESPERIENZA =================

const racconti: Question[] = [
  racconto(
    1,
    "Racconta il tuo ultimo fine settimana: dove sei andato, con chi e che cosa hai fatto. (50–70 parole)",
    ["Menjawab di mana, dengan siapa, dan apa yang dilakukan."],
    "Lo scorso fine settimana sono andata al mare con la mia famiglia. Siamo partiti sabato mattina presto in macchina. Faceva caldo e c'era il sole. Abbiamo fatto il bagno e abbiamo mangiato il pesce in un piccolo ristorante sulla spiaggia. Domenica pomeriggio siamo tornati a casa. Ero stanca, ma molto contenta. È stato un bel fine settimana!",
  ),
  racconto(
    1,
    "Racconta una festa importante a cui sei andato (un matrimonio, un compleanno…): quando era, dove e che cosa avete fatto. (50–70 parole)",
    ["Menyebut jenis pesta, waktu, tempat, dan kegiatan."],
    "Il mese scorso sono andato al matrimonio di mio cugino a Semarang. La festa era in un grande giardino e c'erano più di trecento invitati. La sposa portava un vestito tradizionale molto bello. Abbiamo mangiato tanti piatti diversi e poi abbiamo ballato fino a mezzanotte. Ho rivisto molti parenti che non vedevo da anni. Mi sono divertito tantissimo!",
  ),
  racconto(
    2,
    "Racconta un viaggio che hai fatto: dove sei andato, con chi, che cosa avete visto e com'era il tempo. (50–70 parole)",
    ["Empat poin: tujuan, teman perjalanan, yang dilihat, dan cuaca.", "Penanda urutan waktu (il primo giorno, poi, alla fine)."],
    "Due anni fa sono andata in Giappone con la mia migliore amica. Siamo rimaste dieci giorni. Il primo giorno abbiamo visitato Tokyo: era enorme e c'era tantissima gente. Poi abbiamo preso il treno per Kyoto e abbiamo visto molti templi antichi. Era primavera, non faceva freddo e gli alberi erano pieni di fiori. È stato un viaggio indimenticabile!",
  ),
  racconto(
    2,
    "Racconta il tuo primo giorno di scuola o di lavoro: com'eri, che cosa è successo e come ti sei sentito alla fine. (50–70 parole)",
    ["Menggambarkan perasaan di awal dan di akhir hari.", "Minimal dua peristiwa yang terjadi."],
    "Il mio primo giorno di lavoro in banca ero molto nervoso. Sono arrivato in ufficio alle otto meno un quarto, troppo presto! Il direttore mi ha presentato ai colleghi e una collega gentile mi ha spiegato il computer. A pranzo siamo andati tutti insieme in un bar vicino. La sera ero stanco, ma contento, perché i colleghi erano simpatici.",
  ),
  racconto(
    3,
    "Racconta un giorno in cui hai avuto un problema (hai perso il treno, le chiavi, il telefono…). Che cosa è successo e come l'hai risolto? (50–70 parole)",
    ["Urutan cerita jelas: situasi, masalah, solusi.", "Penghubung sederhana (mentre, quando, allora, alla fine)."],
    "L'anno scorso, a Roma, ho perso il portafoglio. Ero sull'autobus e c'era molta gente. Quando sono scesa, ho cercato i soldi per un caffè, ma il portafoglio non c'era più! Allora sono andata alla polizia e ho fatto la denuncia. Per fortuna, il giorno dopo un signore ha trovato il portafoglio e l'ha portato alla polizia. Che sollievo!",
  ),
  racconto(
    3,
    "Racconta com'era la tua vita da bambino e che cosa è cambiato oggi. (50–70 parole)",
    ["Kontras masa lalu dan sekarang (da bambino… / oggi invece…).", "Imperfetto untuk kebiasaan masa kecil (abitavo, giocavo), presente untuk keadaan sekarang."],
    "Da bambino abitavo in un villaggio vicino a Malang. La mia casa era piccola e non avevamo la televisione. Ogni pomeriggio giocavo a calcio con i miei amici nei campi e la sera ascoltavo le storie di mia nonna. Oggi invece vivo a Giacarta, lavoro in un ufficio e passo molte ore al computer. Qualche volta mi manca la vita tranquilla del villaggio.",
  ),
];

// ================= ORALE: PRESENTARSI E PARLARE DI SÉ =================

const presentazioni: Question[] = [
  speak(
    PRESENTARSI,
    1,
    "Presentati: come ti chiami, quanti anni hai, di dove sei, che cosa fai e perché studi l'italiano.",
    ["Data diri lengkap: nama, umur, asal, pekerjaan atau studi.", "Alasan belajar bahasa Italia dengan perché…", "Kalimat lengkap, bukan daftar kata."],
    "Buongiorno! Mi chiamo Andi, ho ventisette anni e sono indonesiano, di Bandung. Lavoro in un'azienda che vende caffè in Europa. Studio l'italiano da un anno perché lavoro spesso con clienti italiani e perché mi piace molto la cucina italiana. L'anno scorso sono stato a Milano per lavoro.",
  ),
  speak(
    PRESENTARSI,
    1,
    "Parla della tua famiglia: chi sono, dove abitano e che cosa fanno.",
    ["Menyebut anggota keluarga dengan posesif tanpa artikel (mio padre, mia sorella).", "Satu-dua informasi per orang (pekerjaan, tempat tinggal, umur).", "Kalimat lengkap dengan kata kerja yang benar (abitano, lavora)."],
    "La mia famiglia non è molto grande. Mio padre ha sessant'anni ed è in pensione; prima faceva l'insegnante. Mia madre lavora in un piccolo negozio. Ho un fratello più grande, si chiama Dimas: è sposato e abita a Surabaya con sua moglie e due bambini. Io abito ancora con i miei genitori.",
  ),
  speak(
    PRESENTARSI,
    2,
    "Parla del tuo lavoro o dei tuoi studi: che cosa fai, dove, com'è la tua giornata e che cosa ti piace o non ti piace.",
    ["Menjelaskan pekerjaan atau studi dan tempatnya.", "Rutinitas dengan penanda waktu (la mattina, di solito, spesso).", "Pendapat dengan alasan (mi piace… perché / non mi piace…)."],
    "Studio informatica all'università di Yogyakarta, sono al terzo anno. Di solito ho lezione la mattina, dalle otto all'una. Il pomeriggio studio in biblioteca con i miei compagni. Mi piace molto il mio corso perché è pratico e i professori sono bravi. Non mi piace il traffico: per arrivare all'università ci metto quasi un'ora.",
  ),
  speak(
    PRESENTARSI,
    2,
    "Che cosa fai nel tempo libero? Quante volte, con chi e perché ti piace?",
    ["Menyebut hobi dan frekuensinya (una volta alla settimana, ogni sabato).", "Dengan siapa dan mengapa.", "Mi piace + kata kerja / mi piacciono + benda jamak."],
    "Nel tempo libero mi piace fare fotografie. Ogni domenica mattina esco con la mia macchina fotografica e cammino per la città. Qualche volta vado con un gruppo di amici che hanno la stessa passione. Mi piace perché posso vedere i posti in un modo diverso. Mi piacciono anche i film, di solito vado al cinema una volta al mese.",
  ),
  speak(
    PRESENTARSI,
    3,
    "Parla della tua città e confrontala con una città italiana che conosci (o che hai visto in foto): è più grande, più tranquilla, più cara…?",
    ["Deskripsi kotamu (c'è…, ci sono…).", "Minimal dua perbandingan dengan più/meno… di.", "Pendapat pribadi di akhir (preferisco… perché…)."],
    "Abito a Giacarta, la capitale dell'Indonesia. È una città enorme, con più di dieci milioni di abitanti. Firenze invece è molto più piccola e più tranquilla di Giacarta. A Giacarta ci sono più centri commerciali, ma a Firenze ci sono più musei e monumenti. Giacarta è meno cara di Firenze, ma il traffico è terribile. Per una vacanza preferisco Firenze, ma per lavorare preferisco la mia città.",
  ),
  speak(
    PRESENTARSI,
    3,
    "Parla dei tuoi progetti per il futuro: che cosa farai l'anno prossimo e tra cinque anni?",
    ["Futuro semplice dikonjugasikan benar (farò, andrò, comincerò).", "Dua rentang waktu: tahun depan dan lima tahun lagi.", "Alasan atau harapan (perché…, spero di…)."],
    "L'anno prossimo finirò l'università e cercherò un lavoro in un'agenzia di viaggi. Continuerò a studiare l'italiano perché vorrei fare l'esame B1. Tra cinque anni spero di lavorare in Italia, magari a Roma. Prima però dovrò risparmiare un po' di soldi. Quando avrò abbastanza esperienza, aprirò una piccola agenzia tutta mia.",
  ),
];

// ================= ORALE: DIALOGO SU UNA SITUAZIONE =================

const dialoghiOrali: Question[] = [
  speak(
    DIALOGO,
    1,
    "Sei in farmacia. Hai mal di gola e un po' di febbre. L'esaminatore è il farmacista: spiega il problema e chiedi una medicina.",
    ["Menjelaskan gejala (ho mal di gola, ho la febbre da ieri).", "Meminta obat dan menanyakan cara minum (Quante volte al giorno?).", "Sapaan sopan (Buongiorno, grazie, arrivederci)."],
    "Buongiorno. Da ieri ho mal di gola e stamattina avevo anche un po' di febbre. Ha qualcosa per la gola? … Quante volte al giorno devo prenderlo? … Prima o dopo i pasti? … Va bene. Quanto costa? … Ecco a lei. Grazie, arrivederci!",
  ),
  speak(
    DIALOGO,
    1,
    "Sei alla stazione. Vuoi andare a Napoli domani mattina. Chiedi all'impiegato (l'esaminatore) gli orari, il prezzo e da quale binario parte il treno.",
    ["Menyebut tujuan dan waktu (domani mattina).", "Tiga pertanyaan: jam, harga, jalur.", "Memilih jenis tiket (solo andata / andata e ritorno)."],
    "Buongiorno, vorrei andare a Napoli domani mattina. A che ora ci sono i treni? … Quello delle nove va bene. Quanto costa il biglietto di andata e ritorno? … Da quale binario parte? … Perfetto, prendo un biglietto, per favore. Posso pagare con la carta? … Grazie mille!",
  ),
  speak(
    DIALOGO,
    2,
    "Telefoni a un amico (l'esaminatore) per organizzare un'uscita sabato sera. Proponi qualcosa, decidete insieme dove e a che ora vi incontrate.",
    ["Mengajukan usul (Ti va di…? / Perché non andiamo…?).", "Menanggapi usul teman dan mencapai kesepakatan.", "Menyepakati tempat dan jam bertemu."],
    "Ciao Luca, sono Maya! Che cosa fai sabato sera? … Ti va di andare al cinema? C'è un film italiano nuovo. … Ah, preferisci mangiare fuori? Va bene, allora andiamo in pizzeria e dopo, se vuoi, facciamo una passeggiata. … Ci vediamo davanti alla pizzeria alle otto? … Perfetto, a sabato!",
  ),
  speak(
    DIALOGO,
    2,
    "Ieri hai comprato un maglione, ma è troppo piccolo. Torni al negozio: spiega il problema al commesso (l'esaminatore) e chiedi di cambiarlo.",
    ["Menjelaskan kapan membeli dan apa masalahnya (passato prossimo: ho comprato).", "Meminta tukar ukuran atau warna (Posso cambiarlo con…?).", "Menanggapi jika ukuran tidak ada (Allora…)."],
    "Buongiorno, ieri ho comprato questo maglione, ma a casa l'ho provato ed è troppo piccolo. Ecco lo scontrino. Posso cambiarlo con una taglia più grande? … Non c'è la L in rosso? Allora va bene anche in blu. … Sì, questo mi sta bene. Grazie, è stato molto gentile!",
  ),
  speak(
    DIALOGO,
    3,
    "Sei dal medico. L'esaminatore è il dottore. Spiega come ti senti, da quando stai male e che cosa hai già fatto. Rispondi alle sue domande.",
    ["Menjelaskan gejala dan sejak kapan (da tre giorni, da martedì).", "Menyebut apa yang sudah dilakukan (ho preso…, sono rimasto a letto).", "Menanyakan saran dokter (Che cosa devo fare? Devo restare a casa?)."],
    "Buongiorno dottore. Non sto bene da tre giorni: ho mal di testa, tosse e mi sento molto stanco. Martedì avevo anche la febbre a trentotto. Ho preso un'aspirina e sono rimasto a letto, ma non sto meglio. … No, non ho allergie. … Che cosa devo fare? Posso andare al lavoro domani? … Va bene, grazie.",
  ),
  speak(
    DIALOGO,
    3,
    "Hai letto un annuncio per una stanza in affitto. Telefoni al proprietario (l'esaminatore): chiedi il prezzo, che cosa è compreso, chi abita nell'appartamento e prendi un appuntamento per vederla.",
    ["Membuka telepon dan menyebut iklan yang dibaca (Ho letto il suo annuncio…).", "Empat informasi: harga, yang termasuk (spese), penghuni lain, janji temu.", "Bentuk formal Lei (Può dirmi…? Quando posso venire?)."],
    "Buongiorno, ho letto il suo annuncio per la stanza in via Garibaldi. È ancora libera? … Quanto costa al mese? … Le spese sono comprese? … E chi abita nell'appartamento? … Ah, due studentesse, bene. Posso venire a vedere la stanza? … Domani alle sei va bene. Mi chiamo Putri. Grazie, a domani!",
  ),
];

// ================= ORALE: DESCRIVERE UN'ESPERIENZA =================

const esperienze: Question[] = [
  speak(
    ESPERIENZA,
    1,
    "Racconta la tua ultima vacanza: dove sei andato, con chi e che cosa hai fatto.",
    ["Passato prossimo dengan essere/avere yang tepat (sono andato, ho visitato).", "Menjawab di mana, dengan siapa, dan apa yang dilakukan.", "Penilaian singkat di akhir (È stata una bella vacanza)."],
    "L'estate scorsa sono andata a Lombok con le mie amiche. Siamo rimaste una settimana in un piccolo albergo vicino al mare. Ogni giorno facevamo il bagno e la sera mangiavamo il pesce sulla spiaggia. Un giorno abbiamo fatto una gita in barca. È stata una vacanza bellissima e voglio tornare l'anno prossimo.",
  ),
  speak(
    ESPERIENZA,
    1,
    "Racconta che cosa hai fatto ieri, dalla mattina alla sera.",
    ["Urutan waktu jelas (la mattina, poi, dopo pranzo, la sera).", "Refleksif di passato prossimo memakai essere (mi sono alzato).", "Minimal lima kegiatan berbeda."],
    "Ieri mi sono alzato alle sei e mezza. Ho fatto colazione e sono andato al lavoro in moto. In ufficio ho avuto una riunione lunga. A pranzo ho mangiato con un collega. Dopo il lavoro sono andato in palestra. La sera ho cenato con la mia famiglia, ho guardato un po' la televisione e sono andato a letto verso le undici.",
  ),
  speak(
    ESPERIENZA,
    2,
    "Racconta come hai festeggiato una festa importante del tuo paese l'anno scorso (per esempio Lebaran o il Capodanno).",
    ["Menjelaskan sedikit tentang perayaannya.", "Apa yang dilakukan dan dengan siapa (passato prossimo).", "Suasana dengan imperfetto (c'era, erano tutti…)."],
    "L'anno scorso ho festeggiato Lebaran a casa dei miei nonni, in un paese di Giava. Lebaran è la festa alla fine del Ramadan. La mattina siamo andati alla moschea, poi abbiamo chiesto scusa ai nonni e ai parenti. C'erano tanti dolci e piatti tradizionali. I bambini erano contentissimi perché hanno ricevuto un po' di soldi. È stata una giornata molto speciale.",
  ),
  speak(
    ESPERIENZA,
    2,
    "Racconta un concerto, una partita o uno spettacolo che hai visto dal vivo. Com'era e che cosa ti è piaciuto?",
    ["Kapan, di mana, dan dengan siapa.", "Deskripsi suasana dengan imperfetto (c'era molta gente, faceva caldo).", "Mi è piaciuto / mi sono piaciuti dengan persesuaian yang benar."],
    "Due mesi fa sono andato a un concerto rock allo stadio con mio fratello. C'erano migliaia di persone e faceva molto caldo. Il cantante era bravissimo e ha cantato tutte le canzoni più famose. Mi è piaciuta soprattutto l'ultima canzone: tutti cantavano insieme. Siamo tornati a casa tardissimo, ma eravamo felici.",
  ),
  speak(
    ESPERIENZA,
    3,
    "Racconta un'esperienza strana, difficile o divertente durante un viaggio. Che cosa è successo e come è finita?",
    ["Latar (imperfetto) dan peristiwa (passato prossimo) dibedakan dengan benar.", "Urutan cerita jelas dengan penghubung (quando, allora, alla fine).", "Menyebut perasaan atau pelajaran di akhir cerita."],
    "Due anni fa ero in viaggio in Thailandia con un amico. Una sera eravamo in un mercato molto grande e io ho perso il mio amico tra la gente. Il mio telefono era scarico e non sapevo il nome del nostro albergo! Allora ho chiesto aiuto a una signora che parlava un po' di inglese. Lei mi ha accompagnato alla polizia turistica e, dopo un'ora, il mio amico è arrivato lì. Alla fine abbiamo riso molto.",
  ),
  speak(
    ESPERIENZA,
    3,
    "Racconta un ricordo della tua infanzia: dove abitavi, che cosa facevi di solito e un fatto particolare che ricordi.",
    ["Imperfetto untuk kebiasaan dan deskripsi (abitavo, giocavo).", "Passato prossimo untuk satu peristiwa khusus (un giorno è successo…).", "Berbicara sekitar 2 menit dengan urutan yang jelas."],
    "Da bambina abitavo in una casa con un grande giardino. Ogni pomeriggio giocavo con mio fratello sotto un albero di mango. Di solito mia nonna ci preparava la merenda. Un giorno mio fratello è salito sull'albero ed è caduto. Si è fatto male a un braccio e siamo andati all'ospedale. Ricordo che avevo molta paura, ma per fortuna non era niente di grave.",
  ),
];

export const cilsA2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...dialoghi,
    ...annunci,
    ...interviste,
    ...testi,
    ...veroFalso,
    ...titoli,
    ...completare,
    ...frasi,
    ...messaggi,
    ...racconti,
    ...presentazioni,
    ...dialoghiOrali,
    ...esperienze,
  ],
  taskGroups: [
    { name: "Ascolto", tasks: [DIALOGHI, ANNUNCI, INTERVISTE] },
    { name: "Comprensione della lettura", tasks: [TESTI, VF, TITOLI] },
    { name: "Analisi delle strutture di comunicazione", tasks: [COMPLETARE, FRASI] },
    { name: "Produzione scritta", tasks: [MESSAGGIO, RACCONTO] },
    { name: "Produzione orale", tasks: [PRESENTARSI, DIALOGO, ESPERIENZA] },
  ],
  taskAlias: {
    Ascolto: DIALOGHI,
    "Comprensione della lettura": TESTI,
    Lettura: TESTI,
    Strutture: COMPLETARE,
    Lessico: COMPLETARE,
    "Passato prossimo": COMPLETARE,
    Preposizioni: COMPLETARE,
    // Soal tanpa task jatuh ke nama bagiannya.
    "Analisi delle strutture": COMPLETARE,
    "Produzione scritta": MESSAGGIO,
    "Produzione orale": PRESENTARSI,
  },
};
