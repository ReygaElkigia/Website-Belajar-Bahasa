import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS UNO-B1: 9 soal per jenis tugas objektif, 6 per tugas menulis,
 * dan 6 per tugas berbicara, bertahap dari Dasar (B1 awal) ke Mahir (B1 akhir).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi CILS, bukan salinan
 * soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const DIALOGHI = "Ascolto: dialoghi e interviste";
const ANNUNCI = "Ascolto: annunci e notiziari";
const INFO_ASCOLTO = "Ascolto: individuare informazioni";
const TESTI = "Lettura: testi informativi";
const RIORDINARE = "Lettura: riordinare un testo";
const INFO_TESTO = "Lettura: individuare informazioni in un testo";
const FORME = "Strutture: scegliere la forma giusta";
const COMPLETARE = "Strutture: completare un testo";
const LETTERA = "Scritta: lettera informale";
const TESTO = "Scritta: testo descrittivo o narrativo";
const DIALOGO = "Orale: dialogo con l'esaminatore";
const MONOLOGO = "Orale: monologo su un tema";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: Ask[]): Question[] =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Riordinare: `items` = bagian teks dalam urutan benar, ditampilkan acak. */
const riordina = (level: Lv, items: string[], explain: string): Question => ({
  type: "order",
  task: RIORDINARE,
  level,
  prompt: "Metti in ordine le parti del testo.",
  items,
  joiner: " ",
  explain,
});

/** Individuare informazioni: empat teks pendek A–D, urutan opsi tetap. */
const LETTERE = ["A", "B", "C", "D"];
const quale = (level: Lv, passage: string, list: [prompt: string, answer: "A" | "B" | "C" | "D", explain: string][]): Question[] =>
  list.map(([prompt, answer, explain]): Question => ({
    type: "mc",
    task: INFO_TESTO,
    level,
    passage,
    prompt,
    options: [...LETTERE],
    answer: LETTERE.indexOf(answer),
    explain,
  }));

const forma = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: FORME, level, prompt, opts, explain });

const formaGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: FORME, level, prompt: "Completa il testo con la forma giusta.", text, gaps, explain });

const testoGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: COMPLETARE, level, prompt: "Completa il testo con la preposizione o l'articolo giusto.", text, gaps, explain });

const lettera = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: LETTERA,
  level,
  prompt,
  minWords: 80,
  maxWords: 100,
  minutes: 30,
  checklist: [
    ...points,
    "Salam pembuka dan penutup informal (Caro/Cara…, Ciao…; Un abbraccio, A presto).",
    "Paragraf runtut dengan penghubung (perché, quindi, però, infatti).",
    "Panjang 80–100 kata.",
  ],
  model,
});

const testo = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: TESTO,
  level,
  prompt,
  minWords: 100,
  maxWords: 120,
  minutes: 35,
  checklist: [
    ...points,
    "Passato prossimo untuk peristiwa, imperfetto untuk latar dan kebiasaan; presente untuk deskripsi keadaan sekarang.",
    "Ada pembuka, isi, dan penutup; kalimat dihubungkan dengan penghubung (prima, poi, mentre, alla fine, inoltre).",
    "Panjang 100–120 kata.",
  ],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 60,
  speakSeconds: level === 3 ? 180 : 120,
  checklist,
  model,
});

// ================= ASCOLTO: DIALOGHI E INTERVISTE =================

const RITARDO =
  "Uomo: Scusa il ritardo! C'era un incidente sulla tangenziale e sono rimasto fermo mezz'ora. Donna: Non preoccuparti, il film comincia tra dieci minuti. Ho già comprato i biglietti, così non dobbiamo fare la fila.";

const GUIDA =
  "Giornalista: Lei fa la guida di montagna da vent'anni. Che cosa è cambiato in questo tempo? Uomo: Prima venivano soprattutto persone esperte. Oggi arrivano molti principianti, che hanno visto belle foto sui social e pensano che sia facile. Giornalista: E questo è un problema? Uomo: A volte sì. Molti partono con le scarpe sbagliate o senz'acqua. Per questo consiglio sempre di informarsi sul meteo e di non camminare mai da soli.";

const OGGETTI =
  "Giornalista: Silvia, lei ha aperto nel suo quartiere una biblioteca degli oggetti. Di che cosa si tratta? Donna: Funziona come una biblioteca normale, ma invece dei libri si prendono in prestito oggetti che si usano poco, come il trapano, la tenda da campeggio o la macchina per il pane. Giornalista: Com'è nata l'idea? Donna: Quando ho cambiato casa ho dovuto comprare un trapano solo per appendere tre quadri, e poi l'ho usato una volta sola. Ho pensato che fosse uno spreco, per me e per l'ambiente. Giornalista: Quanto costa? Donna: L'iscrizione è di venti euro all'anno. Noi non guadagniamo niente, i soldi servono a riparare gli oggetti che si rompono.";

const dialoghi: Question[] = [
  // Dasar
  ...choose(DIALOGHI, 1, { audio: "Donna: Paolo, hai già prenotato le vacanze? Uomo: Non ancora. Volevo andare in Grecia, ma ad agosto i voli costano troppo. Forse andrò in Puglia in treno. Donna: Buona idea, il mare lì è bellissimo." }, [
    ["Perché forse Paolo non andrà in Grecia?", ["Ad agosto i voli sono troppo cari.", "Non gli piace il mare greco.", "Non ha ferie ad agosto.", "Ha paura dell'aereo."], "'Ad agosto i voli costano troppo' = tiket pesawat terlalu mahal. Alasan lain tidak disebut."],
  ]),
  ...choose(DIALOGHI, 1, { audio: RITARDO }, [
    ["Perché l'uomo è arrivato tardi?", ["C'era un incidente sulla strada.", "Ha perso l'autobus.", "Si è svegliato tardi.", "Ha dovuto comprare i biglietti."], "'C'era un incidente sulla tangenziale e sono rimasto fermo mezz'ora' = ia terjebak karena kecelakaan."],
    ["Che cosa ha già fatto la donna?", ["Ha comprato i biglietti.", "Ha visto l'inizio del film.", "Ha fatto la fila alla cassa.", "Ha chiamato un taxi."], "'Ho già comprato i biglietti, così non dobbiamo fare la fila': justru karena tiket sudah dibeli, mereka tidak perlu antre."],
  ]),
  // Menengah
  ...choose(DIALOGHI, 2, { audio: GUIDA }, [
    ["Che cosa è cambiato secondo la guida?", ["Oggi vengono molti principianti.", "Oggi vengono più persone esperte.", "Le montagne sono più pericolose.", "Ci sono meno turisti."], "'Prima venivano soprattutto persone esperte. Oggi arrivano molti principianti.'"],
    ["Perché a volte i principianti sono un problema?", ["Partono senza l'attrezzatura giusta.", "Fanno troppe foto.", "Non vogliono pagare la guida.", "Camminano troppo in fretta."], "Mereka berangkat dengan sepatu yang salah atau tanpa air (le scarpe sbagliate, senz'acqua)."],
    ["Che cosa consiglia la guida?", ["informarsi sul meteo e non camminare da soli", "comprare scarpe molto costose", "guardare le foto sui social prima di partire", "partire sempre all'alba"], "'Consiglio sempre di informarsi sul meteo e di non camminare mai da soli.'"],
  ]),
  // Mahir
  ...choose(DIALOGHI, 3, { audio: OGGETTI }, [
    ["Che cosa si può prendere in prestito nella biblioteca di Silvia?", ["oggetti che si usano raramente", "solo libri e riviste", "mobili per la casa nuova", "quadri da appendere"], "'Invece dei libri si prendono in prestito oggetti che si usano poco' seperti bor, tenda, dan mesin roti."],
    ["Da quale esperienza è nata l'idea?", ["Ha comprato un trapano e l'ha usato una volta sola.", "Ha perso molti oggetti durante un trasloco.", "La biblioteca del quartiere ha chiuso.", "Ha ricevuto in regalo troppi attrezzi."], "Ia membeli bor hanya untuk memasang tiga lukisan lalu memakainya sekali saja, dan merasa itu pemborosan (uno spreco)."],
    ["A che cosa servono i soldi dell'iscrizione?", ["a riparare gli oggetti rotti", "a pagare lo stipendio di Silvia", "a comprare nuovi libri", "ad affittare il locale"], "'Noi non guadagniamo niente, i soldi servono a riparare gli oggetti che si rompono.' Jadi bukan untuk gaji."],
  ]),
];

// ================= ASCOLTO: ANNUNCI E NOTIZIARI =================

const TRENO_CANCELLATO =
  "Attenzione, prego. Il treno regionale delle diciassette e quindici per Bologna è stato cancellato a causa di un guasto. I passeggeri possono prendere il treno delle diciassette e quarantacinque con lo stesso biglietto. Ci scusiamo per il disagio.";

const CALDO =
  "E ora il notiziario regionale. Nel fine settimana arriva il caldo. Sabato le temperature supereranno i trentacinque gradi in pianura. Il Comune consiglia agli anziani di non uscire nelle ore centrali della giornata e di bere molta acqua. Per chi non ha l'aria condizionata, le biblioteche comunali resteranno aperte anche la domenica, dalle dieci alle diciotto.";

const ZTL =
  "Notizie dalla città. Da lunedì prossimo nel centro storico entrerà in vigore la nuova zona a traffico limitato. Dalle sette alle venti potranno entrare solo i residenti, i taxi e i mezzi pubblici. Chi viene da fuori potrà lasciare l'auto nei due nuovi parcheggi vicino alla stazione, dove la sosta costa un euro al giorno per chi compra anche il biglietto dell'autobus. Il sindaco ha spiegato che l'obiettivo è ridurre l'inquinamento, ma i commercianti del centro temono di perdere clienti e chiedono un periodo di prova di sei mesi.";

const annunci: Question[] = [
  // Dasar
  ...choose(ANNUNCI, 1, { audio: "Gentili clienti, vi informiamo che oggi il supermercato chiuderà alle diciannove invece che alle ventuno, per un problema all'impianto elettrico. Domani l'orario sarà quello normale. Ci scusiamo per il disagio." }, [
    ["Perché oggi il supermercato chiude prima?", ["per un problema all'impianto elettrico", "per una festa nazionale", "per uno sciopero dei dipendenti", "per lavori di pulizia"], "'Per un problema all'impianto elettrico' = ada masalah instalasi listrik."],
  ]),
  ...choose(ANNUNCI, 1, { audio: TRENO_CANCELLATO }, [
    ["Che cosa è successo al treno delle 17.15?", ["È stato cancellato.", "Parte in ritardo.", "Parte da un altro binario.", "Arriva a Bologna in anticipo."], "'È stato cancellato a causa di un guasto' = dibatalkan karena kerusakan."],
    ["Che cosa possono fare i passeggeri?", ["prendere il treno successivo con lo stesso biglietto", "chiedere il rimborso alla biglietteria", "prendere un autobus sostitutivo", "partire domani alla stessa ora"], "Mereka boleh naik kereta 17.45 'con lo stesso biglietto' (dengan tiket yang sama). Pengembalian uang dan bus tidak disebut."],
  ]),
  // Menengah
  ...choose(ANNUNCI, 2, { audio: CALDO }, [
    ["Che tempo farà nel fine settimana?", ["Farà molto caldo.", "Pioverà in pianura.", "Farà più fresco.", "Ci sarà vento forte."], "'Arriva il caldo … le temperature supereranno i trentacinque gradi.'"],
    ["Che cosa consiglia il Comune agli anziani?", ["di non uscire nelle ore più calde", "di andare in montagna", "di comprare un condizionatore", "di uscire solo la domenica"], "'Non uscire nelle ore centrali della giornata' = jam-jam tengah hari, saat paling panas."],
    ["Perché le biblioteche restano aperte la domenica?", ["per offrire un posto fresco a chi non ha l'aria condizionata", "per un evento speciale dedicato agli anziani", "perché ci sono più studenti in estate", "per prestare libri sul clima"], "'Per chi non ha l'aria condizionata, le biblioteche … resteranno aperte': perpustakaan menjadi tempat sejuk."],
  ]),
  // Mahir
  ...choose(ANNUNCI, 3, { audio: ZTL }, [
    ["Chi potrà entrare nel centro storico durante il giorno?", ["residenti, taxi e mezzi pubblici", "tutti, pagando un euro", "solo i commercianti del centro", "solo chi ha il biglietto dell'autobus"], "'Potranno entrare solo i residenti, i taxi e i mezzi pubblici.' Satu euro adalah tarif parkir dekat stasiun."],
    ["Quando la sosta costa un euro al giorno?", ["se si compra anche il biglietto dell'autobus", "solo per i residenti", "solo dopo le venti", "solo la domenica"], "Tarif satu euro berlaku 'per chi compra anche il biglietto dell'autobus'."],
    ["Che cosa chiedono i commercianti?", ["un periodo di prova di sei mesi", "più parcheggi in centro", "di vietare i taxi in centro", "di restare aperti la sera"], "Pedagang khawatir kehilangan pelanggan dan 'chiedono un periodo di prova di sei mesi' (masa uji coba)."],
  ]),
];

// ================= ASCOLTO: INDIVIDUARE INFORMAZIONI =================

const CENA_MARTA =
  "Ciao Elena, sono Marta. Ti chiamo per la cena di venerdì a casa mia. Siamo in otto, quindi ho bisogno di un aiuto. Potresti portare il dolce? Io preparo la lasagna e Luca porta il vino. Ah, ricordati che ho cambiato casa! Il nuovo indirizzo è via Verdi venti, terzo piano. Il citofono non funziona, quindi quando arrivi mandami un messaggio. Ci vediamo alle otto e mezza!";

const CASTELLO =
  "Benvenuti alla visita guidata del castello. La visita dura circa un'ora e mezza. Cominceremo dal cortile, poi saliremo sulla torre. Sono centoventi scalini, quindi chi ha problemi a camminare può aspettarci nella sala delle armi, dove c'è una mostra di spade antiche. All'interno del castello è vietato fare foto con il flash, ma dalla torre potete fotografare liberamente il panorama. Alla fine della visita troverete il negozio del museo, dove gli studenti hanno uno sconto del dieci per cento.";

const CORSO_CUOCO =
  "Donna: Centro per l'impiego, buongiorno. Uomo: Buongiorno, ho visto sul vostro sito il corso gratuito per diventare cuoco. Vorrei qualche informazione. Donna: Certo. Il corso dura sei mesi, tre di lezione e tre di tirocinio in un ristorante. Le lezioni sono dal lunedì al giovedì, il pomeriggio. Uomo: E per iscriversi che cosa serve? Donna: Bisogna avere almeno diciotto anni ed essere disoccupati. Poi c'è un colloquio, perché i posti sono solo quindici. Uomo: Devo comprare qualcosa? Donna: No, la divisa e i coltelli li dà la scuola. Però deve portare un certificato medico, che costa circa trenta euro.";

const infoAscolto: Question[] = [
  // Dasar
  ...choose(INFO_ASCOLTO, 1, { audio: CENA_MARTA }, [
    ["Che cosa deve portare Elena?", ["il dolce", "la lasagna", "il vino", "il pane"], "'Potresti portare il dolce?' Lasagna dibuat Marta, anggur dibawa Luca."],
    ["Quale informazione dà Marta sulla casa?", ["Ha un nuovo indirizzo.", "È al primo piano.", "Ha un grande giardino.", "È vicina alla stazione."], "'Ho cambiato casa! Il nuovo indirizzo è via Verdi venti, terzo piano.' Lantainya tiga, bukan satu."],
    ["Che cosa deve fare Elena quando arriva?", ["mandare un messaggio a Marta", "suonare il citofono", "telefonare a Luca", "salire subito al terzo piano"], "Interkomnya rusak, jadi 'quando arrivi mandami un messaggio'."],
  ]),
  // Menengah
  ...choose(INFO_ASCOLTO, 2, { audio: CASTELLO }, [
    ["Quanto dura la visita?", ["circa un'ora e mezza", "un'ora esatta", "centoventi minuti", "mezz'ora"], "'La visita dura circa un'ora e mezza.' Seratus dua puluh adalah jumlah anak tangga, bukan menit."],
    ["Che cosa può fare chi ha problemi a camminare?", ["aspettare nella sala delle armi", "prendere l'ascensore per la torre", "aspettare nel negozio del museo", "fare la visita un altro giorno"], "Yang sulit berjalan 'può aspettarci nella sala delle armi', tempat pameran pedang kuno."],
    ["Quale regola sulle foto viene data?", ["Dentro il castello non si può usare il flash.", "Dalla torre non si possono fare foto.", "Le foto sono vietate in tutto il castello.", "Si può fotografare solo nel cortile."], "'All'interno … è vietato fare foto con il flash', sedangkan dari menara boleh memotret bebas."],
  ]),
  // Mahir
  ...choose(INFO_ASCOLTO, 3, { audio: CORSO_CUOCO }, [
    ["Com'è organizzato il corso?", ["tre mesi di lezione e tre di tirocinio", "sei mesi di lezione in aula", "tre mesi di tirocinio e poi un esame", "lezioni tutte le mattine per sei mesi"], "'Il corso dura sei mesi, tre di lezione e tre di tirocinio in un ristorante.' Pelajaran berlangsung siang hari (il pomeriggio)."],
    ["Perché c'è un colloquio?", ["perché i posti sono pochi", "per controllare l'età dei candidati", "per scegliere il ristorante del tirocinio", "per decidere il prezzo del corso"], "'Poi c'è un colloquio, perché i posti sono solo quindici.'"],
    ["Quale spesa deve sostenere l'uomo?", ["il certificato medico", "la divisa", "i coltelli", "l'iscrizione al corso"], "Seragam dan pisau disediakan sekolah, kursusnya gratis; yang harus dibayar hanya surat keterangan dokter (sekitar tiga puluh euro)."],
  ]),
];

// ================= LETTURA: TESTI INFORMATIVI =================

const BICI_LIBRI =
  "BIBLIOTECA IN BICICLETTA\nDa maggio a settembre la biblioteca comunale arriva nei parchi della città con una bicicletta speciale piena di libri. Ogni sabato mattina, dalle 9 alle 12, i bibliotecari prestano libri per bambini e per adulti. Per prendere un libro basta la tessera della biblioteca; chi non ce l'ha può farla sul posto, gratis, mostrando un documento. I libri si possono restituire in qualsiasi biblioteca della città.";

const NONNI_DIGITALI =
  "NONNI DIGITALI\nIn molte città italiane le scuole superiori organizzano corsi di informatica in cui gli insegnanti sono gli studenti e gli alunni sono i pensionati del quartiere. L'idea è semplice: i ragazzi spiegano come si usa lo smartphone, come si prenota una visita medica online o come si fa una videochiamata ai nipoti lontani. In cambio, gli anziani raccontano com'era la città cinquant'anni fa e aiutano gli studenti nei progetti di storia locale. Secondo gli organizzatori, il vantaggio non è solo pratico: molti anziani si sentono meno soli e i ragazzi imparano a spiegare con pazienza. Il prossimo anno il progetto arriverà anche nelle scuole medie.";

const BORSA_SORPRESA =
  "CENA A PREZZO RIDOTTO\nOgni giorno bar, panetterie e ristoranti buttano via cibo ancora buono che non sono riusciti a vendere. Per ridurre questo spreco, da qualche anno esistono applicazioni che mettono in contatto i negozi con i clienti: verso l'ora di chiusura il negozio prepara una «borsa sorpresa» con i prodotti rimasti, il cliente la prenota sul telefono e la ritira pagando circa un terzo del prezzo normale. Il cliente non sa esattamente che cosa troverà nella borsa, e proprio questa sorpresa piace a molti giovani. I negozianti, da parte loro, recuperano almeno una parte dei costi e si fanno conoscere da nuovi clienti. Non mancano però le critiche: alcuni esperti fanno notare che la soluzione migliore sarebbe produrre di meno, invece di vendere a poco ciò che avanza. Altri ricordano che molte persone anziane, che non usano lo smartphone, restano escluse.";

const testi: Question[] = [
  // Dasar
  ...choose(TESTI, 1, { passage: BICI_LIBRI }, [
    ["Quando passa la bicicletta nei parchi?", ["il sabato mattina, da maggio a settembre", "tutti i giorni d'estate", "la domenica pomeriggio", "il sabato mattina, tutto l'anno"], "'Da maggio a settembre … ogni sabato mattina, dalle 9 alle 12.'"],
    ["Che cosa deve fare chi non ha la tessera?", ["farla sul posto mostrando un documento", "pagare una piccola quota", "andare prima in biblioteca", "prendere solo libri per bambini"], "'Chi non ce l'ha può farla sul posto, gratis, mostrando un documento.'"],
    ["Dove si possono restituire i libri?", ["in qualsiasi biblioteca della città", "solo alla bicicletta, il sabato dopo", "solo nella biblioteca centrale", "in una cassetta nel parco"], "'I libri si possono restituire in qualsiasi biblioteca della città.'"],
  ]),
  // Menengah
  ...choose(TESTI, 2, { passage: NONNI_DIGITALI }, [
    ["Chi insegna nei corsi di informatica?", ["gli studenti delle scuole superiori", "i professori di informatica", "i pensionati del quartiere", "i nipoti degli anziani"], "'Gli insegnanti sono gli studenti e gli alunni sono i pensionati': perannya dibalik."],
    ["Che cosa fanno gli anziani in cambio?", ["aiutano i ragazzi nei progetti di storia locale", "pagano una piccola quota alla scuola", "insegnano ai ragazzi a usare lo smartphone", "organizzano gite in città"], "'In cambio, gli anziani raccontano com'era la città … e aiutano gli studenti nei progetti di storia locale.'"],
    ["Secondo gli organizzatori, quale altro vantaggio ha il progetto?", ["Gli anziani si sentono meno soli.", "Gli studenti prendono voti migliori.", "Le scuole risparmiano soldi.", "Gli anziani trovano un lavoro."], "Selain manfaat praktis, 'molti anziani si sentono meno soli' dan anak muda belajar sabar menjelaskan."],
  ]),
  // Mahir
  ...choose(TESTI, 3, { passage: BORSA_SORPRESA }, [
    ["Come funziona il servizio descritto nel testo?", ["Il cliente prenota una borsa di prodotti rimasti e la paga meno.", "Il negozio porta a casa del cliente il cibo avanzato.", "Il cliente sceglie i prodotti uno per uno e paga a fine mese.", "I prodotti invenduti vengono regalati alle famiglie povere."], "Pelanggan memesan 'borsa sorpresa' lewat ponsel lalu mengambilnya dengan harga sekitar sepertiga harga normal. Isinya tidak bisa dipilih."],
    ["Che vantaggio hanno i negozianti?", ["Recuperano parte dei costi e trovano nuovi clienti.", "Vendono il cibo al prezzo normale.", "Non devono più preparare cibo fresco.", "Ricevono un contributo dal Comune."], "'Recuperano almeno una parte dei costi e si fanno conoscere da nuovi clienti.'"],
    ["Quale critica fanno alcuni esperti?", ["Sarebbe meglio produrre meno cibo.", "Le borse costano troppo.", "I giovani non usano queste applicazioni.", "Il cibo avanzato non è sicuro."], "'La soluzione migliore sarebbe produrre di meno, invece di vendere a poco ciò che avanza.' Kritik lain menyangkut lansia yang tidak memakai ponsel pintar."],
  ]),
];

// ================= LETTURA: RIORDINARE UN TESTO =================

const riordinare: Question[] = [
  // Dasar
  riordina(
    1,
    [
      "Sabato scorso sono andata al lago di Garda con le mie amiche.",
      "Siamo partite presto la mattina e siamo arrivate verso le dieci.",
      "Prima abbiamo fatto il giro del lago in battello e poi abbiamo pranzato in una trattoria sul porto.",
      "La sera, stanche ma contente, siamo tornate a casa in treno.",
    ],
    "Urutan waktu: pembuka (sabato scorso) → berangkat dan tiba → kegiatan (prima … poi) → pulang malam hari (la sera).",
  ),
  riordina(
    1,
    [
      "Caro Marco, grazie per la tua lettera, mi ha fatto molto piacere.",
      "Mi chiedi come va il nuovo lavoro: per ora sono molto contento.",
      "I colleghi sono simpatici e l'ufficio è a dieci minuti da casa mia.",
      "Scrivimi presto e salutami tutta la famiglia. Un abbraccio, Andrea",
    ],
    "Surat dibuka dengan salam dan terima kasih, lalu menjawab pertanyaan Marco, memberi detail (colleghi, ufficio), dan ditutup dengan salam.",
  ),
  riordina(
    1,
    [
      "Per preparare una buona pasta al pomodoro, per prima cosa metti sul fuoco una pentola d'acqua.",
      "Mentre l'acqua si scalda, cuoci il pomodoro in una padella con olio e aglio.",
      "Quando l'acqua bolle, aggiungi il sale e butta la pasta.",
      "Infine scola la pasta, mettila nella padella con il sugo e servila con un po' di basilico.",
    ],
    "Penanda urutan: per prima cosa → mentre l'acqua si scalda → quando l'acqua bolle → infine.",
  ),
  // Menengah
  riordina(
    2,
    [
      "Ieri mattina un gatto è rimasto bloccato per ore sul tetto di una scuola elementare di Padova.",
      "Se ne sono accorti i bambini durante la ricreazione, quando lo hanno sentito miagolare.",
      "Le maestre hanno subito chiamato i vigili del fuoco, che sono arrivati in pochi minuti con una lunga scala.",
      "Dopo averlo recuperato, i vigili hanno consegnato l'animale ai bambini, che lo hanno chiamato «Pompiere».",
      "Ora il gatto vive nel giardino della scuola e tutte le classi si occupano di lui a turno.",
    ],
    "Berita: peristiwa → siapa yang menyadari ('se ne sono accorti', merujuk ke kejadian tadi) → pemadam kebakaran dipanggil → kucing diselamatkan ('dopo averlo recuperato') → keadaan sekarang (ora).",
  ),
  riordina(
    2,
    [
      "Gentile direttore, Le scrivo per segnalare un problema nel parcheggio del vostro supermercato.",
      "Da alcune settimane, infatti, la sera i lampioni sono spenti e il parcheggio è completamente al buio.",
      "Ieri, per esempio, una signora anziana è caduta perché non ha visto un gradino.",
      "Per questo motivo Le chiedo di far riparare l'illuminazione il prima possibile.",
      "La ringrazio per l'attenzione e Le porgo distinti saluti.",
    ],
    "Surat formal: tujuan → penjelasan masalah ('infatti') → contoh ('per esempio') → permintaan ('per questo motivo') → penutup.",
  ),
  riordina(
    2,
    [
      "Quando sono arrivato in Italia, non conoscevo nessuno e parlavo pochissimo italiano.",
      "I primi mesi sono stati difficili: anche comprare il pane mi sembrava un'impresa.",
      "Poi un collega mi ha invitato a giocare a calcio con la sua squadra il martedì sera.",
      "Lì ho conosciuto molte persone e, a poco a poco, ho cominciato a capire le loro battute.",
      "Oggi quei compagni di squadra sono i miei migliori amici.",
    ],
    "Cerita bergerak dari awal yang sulit → titik balik ('poi un collega…') → 'lì' merujuk ke tim sepak bola → keadaan hari ini ('oggi quei compagni').",
  ),
  // Mahir
  riordina(
    3,
    [
      "Il caffè è arrivato in Italia tra la fine del Cinquecento e l'inizio del Seicento, attraverso il porto di Venezia.",
      "All'inizio era considerato quasi una medicina e si comprava dagli speziali.",
      "Nel giro di qualche decennio, però, la bevanda divenne così popolare che a Venezia aprirono le prime botteghe del caffè.",
      "Questi locali diventarono presto luoghi d'incontro per artisti, commercianti e intellettuali.",
      "Lì si leggevano i giornali, si discuteva di politica e si concludevano affari.",
      "Da allora il bar è rimasto, per gli italiani, molto più di un posto dove bere un caffè.",
    ],
    "Kronologi: kedatangan kopi → 'all'inizio' dianggap obat → 'però' menjadi populer dan kedai dibuka → 'questi locali' merujuk ke kedai tadi → 'lì' kegiatan di dalamnya → 'da allora' kesimpulan.",
  ),
  riordina(
    3,
    [
      "Sempre più aziende permettono ai dipendenti di lavorare da casa alcuni giorni alla settimana.",
      "I vantaggi sono evidenti: si risparmia il tempo del viaggio e si inquina meno.",
      "Inoltre molti lavoratori dicono di concentrarsi meglio lontano dai rumori dell'ufficio.",
      "Tuttavia il lavoro da casa presenta anche dei rischi.",
      "Chi lavora sempre da solo, per esempio, può sentirsi isolato e perdere il contatto con i colleghi.",
      "Per questo molti esperti consigliano una soluzione mista, con alcuni giorni in ufficio e altri a casa.",
    ],
    "Teks argumentatif: topik → keuntungan → 'inoltre' (keuntungan tambahan) → 'tuttavia' (kebalikan: risiko) → 'per esempio' (contoh risiko) → 'per questo' (saran sebagai kesimpulan).",
  ),
  riordina(
    3,
    [
      "Quella mattina Giulia era uscita di casa di corsa, come sempre.",
      "Solo quando è arrivata davanti all'ufficio si è accorta di non avere le chiavi.",
      "Ha cercato nella borsa, nelle tasche, perfino in macchina, ma niente.",
      "Allora ha telefonato al marito, che però era già partito per Milano.",
      "Non le è rimasto che chiamare un fabbro, che le ha chiesto ottanta euro per aprire la porta.",
      "La sera, tornata a casa, ha trovato le chiavi: erano ancora attaccate alla porta di casa, dall'esterno.",
    ],
    "Rangkaian sebab-akibat: keluar terburu-buru → sadar kunci tidak ada → mencari → 'allora' menelepon suami → satu-satunya jalan, tukang kunci → kejutan di akhir (la sera).",
  ),
];

// ================= LETTURA: INDIVIDUARE INFORMAZIONI IN UN TESTO =================

const SPORT =
  "A. PISCINA AZZURRA – Corsi di nuoto per bambini dai 4 anni. Lezioni il sabato mattina. Il primo mese è gratis.\n\nB. PALESTRA FORMA – Aperta 24 ore su 24, anche la domenica. Abbonamento annuale 300 euro.\n\nC. YOGA AL PARCO – Lezioni all'aperto ogni domenica alle 8. Portare un tappetino. Se piove, la lezione è annullata.\n\nD. CENTRO DANZA – Corsi di tango e salsa per adulti, il lunedì e il mercoledì sera. Non è necessario venire in coppia.";

const CASE =
  "A. Studentessa cerca camera singola vicino all'università da ottobre. Massimo 350 euro al mese, spese comprese. Non fumo e non ho animali.\n\nB. Affittasi monolocale arredato in centro, adatto a una persona. 500 euro al mese più le spese. Niente animali.\n\nC. Famiglia offre una camera a uno studente straniero in cambio di aiuto con i compiti dei figli due pomeriggi alla settimana.\n\nD. Coppia con cane cerca appartamento con giardino in periferia. Possiamo trasferirci subito.";

const COMPITI =
  "Compiti per le vacanze: sì o no?\n\nA. Luisa, insegnante: «Qualche esercizio d'estate è utile, ma dovrebbero essere attività diverse da quelle della scuola: leggere un romanzo, tenere un diario di viaggio, visitare un museo.»\n\nB. Franco, padre di due bambini: «Ogni estate è la stessa storia: a fine agosto facciamo tutti i compiti in una settimana, tra lacrime e litigi. Sarebbe meglio abolirli.»\n\nC. Sara, 15 anni: «A me non pesano. Ne faccio un po' ogni mattina e poi ho il resto della giornata libera. Così a settembre non ho dimenticato tutto.»\n\nD. Marco Neri, pedagogista: «Dopo tre mesi senza esercizio molti alunni perdono una parte di ciò che hanno imparato. I compiti in sé non sono sbagliati: il problema è che spesso se ne danno troppi.»";

const infoTesto: Question[] = [
  ...quale(1, SPORT, [
    ["In quale annuncio si dice che non serve avere un compagno?", "D", "'Non è necessario venire in coppia': kursus dansa bisa diikuti sendirian."],
    ["Quale attività dipende dal tempo atmosferico?", "C", "'Se piove, la lezione è annullata': yoga di taman batal kalau hujan."],
    ["Quale offerta è adatta a chi vuole allenarsi di notte?", "B", "Pusat kebugaran buka '24 ore su 24', jadi bisa dipakai malam hari."],
  ]),
  ...quale(2, CASE, [
    ["Chi offre una camera senza chiedere soldi?", "C", "Kamar diberikan 'in cambio di aiuto con i compiti' = imbalannya membantu PR anak, bukan uang."],
    ["Chi cerca casa e indica un prezzo massimo con le spese incluse?", "A", "'Massimo 350 euro al mese, spese comprese.' B juga menyebut harga, tetapi ia menyewakan dan biaya tambahan belum termasuk."],
    ["Chi ha bisogno di un posto dove possa stare un animale?", "D", "Pasangan ini punya anjing (con cane) dan mencari apartemen dengan taman. B justru menolak hewan."],
  ]),
  ...quale(3, COMPITI, [
    ["Chi propone un tipo di compiti diverso da quello tradizionale?", "A", "Luisa mengusulkan kegiatan yang berbeda dari sekolah: membaca novel, menulis catatan perjalanan, mengunjungi museum."],
    ["Chi descrive un'abitudine che rende i compiti meno pesanti?", "C", "Sara mengerjakan sedikit setiap pagi, sehingga PR tidak terasa berat ('a me non pesano')."],
    ["Chi pensa che i compiti non siano sbagliati, ma che spesso siano troppi?", "D", "'I compiti in sé non sono sbagliati: il problema è che spesso se ne danno troppi.' Franco (B) justru ingin menghapusnya."],
  ]),
];

// ================= STRUTTURE: SCEGLIERE LA FORMA GIUSTA =================

const forme: Question[] = [
  // Dasar
  forma(1, "Bisogna che tu ___ prima delle otto, altrimenti perdiamo il treno.", ["arrivi", "arrivare", "arriverai", "arrivato"], "'Bisogna che' selalu diikuti congiuntivo: che tu arrivi."),
  forma(1, "Al posto tuo, io ___ il treno: è più comodo dell'autobus.", ["prenderei", "prendessi", "prenderò", "prenda"], "Memberi saran 'al posto tuo' (kalau aku jadi kamu) memakai condizionale presente: prenderei."),
  forma(1, "Stasera resto a casa ___ sono molto stanco.", ["perché", "quindi", "però", "invece"], "Kalimat kedua adalah alasan, jadi penghubungnya 'perché'. 'Quindi' menyatakan akibat, arahnya terbalik."),
  // Menengah
  forma(2, "Hai restituito i libri a Marta? Sì, ___ ho restituiti ieri.", ["glieli", "gliele", "glielo", "le"], "A Marta = le, i libri = li → glieli (le + li). Participio 'restituiti' cocok dengan 'li' (maskulin jamak)."),
  forma(2, "Mi presti la macchina? Mi dispiace, non posso ___: serve a mio fratello.", ["prestartela", "prestarmela", "prestartelo", "prestargliela"], "Meminjamkan kepadamu (ti → te) mobilnya (la macchina → la): prestartela. 'Prestargliela' = kepada dia."),
  formaGap(
    2,
    "In questo ristorante [0] bene e [1] spende poco. [2] è sempre pieno: se [3] vuole un tavolo il sabato, bisogna prenotare.",
    [
      ["si mangia", "si mangiano", "mangia si"],
      ["si", "ci", "ne"],
      ["Per questo", "Invece", "Anche se"],
      ["si", "ci", "lo"],
    ],
    "Si impersonale: si mangia, si spende, se si vuole (kata kerja tunggal, tanpa objek jamak). 'Per questo' (karena itu) menghubungkan sebab dan akibat: enak dan murah, maka selalu penuh.",
  ),
  // Mahir
  forma(3, "Benché ___ poco stanotte, oggi mi sento in forma.", ["abbia dormito", "ho dormito", "avrei dormito", "dormissi"], "'Benché' memerlukan congiuntivo. Kejadiannya sudah lewat (stanotte) dan kalimat utama di presente, jadi congiuntivo passato: abbia dormito."),
  formaGap(
    3,
    "Sono felice che tu [0] venuto alla festa, [1] mi dispiace che Luca non [2] potuto venire. Spero che la prossima volta [3] libero anche lui.",
    [
      ["sia", "sei", "fossi"],
      ["ma", "quindi", "perché"],
      ["abbia", "ha", "avrebbe"],
      ["sia", "è stato", "fosse"],
    ],
    "Ungkapan perasaan (sono felice che, mi dispiace che) dan harapan (spero che) diikuti congiuntivo. Kejadian yang sudah lewat → congiuntivo passato (sia venuto, abbia potuto); harapan ke depan → congiuntivo presente (sia). 'Ma' mempertentangkan senang dan sedih.",
  ),
  forma(3, "Vuoi ancora un po' di torta? No, grazie, ___ hai già data tanta.", ["me ne", "mi ne", "me la", "ne mi"], "A me = mi → me di depan 'ne'; 'ne' menggantikan 'di torta'. Urutannya selalu me ne, dan participio 'data' cocok dengan torta (feminin)."),
];

// ================= STRUTTURE: COMPLETARE UN TESTO =================

const completare: Question[] = [
  // Dasar
  testoGap(
    1,
    "Abito [0] Milano, [1] un appartamento vicino [2] stazione. Ogni mattina vado [3] ufficio [4] metro.",
    [
      ["a", "in", "di"],
      ["in", "a", "su"],
      ["alla", "della", "nella"],
      ["in", "a", "al"],
      ["in", "a", "su"],
    ],
    "Kota memakai 'a' (a Milano); di dalam apartemen 'in'; 'vicino a' + la = alla; 'in ufficio' tanpa artikel; kendaraan memakai 'in' (in metro).",
  ),
  testoGap(
    1,
    "[0] sorella di Marco si chiama Laura. Lavora come infermiera [1] ospedale, vicino [2] casa sua. [3] sabato pomeriggio va spesso [4] cinema con le amiche.",
    [
      ["La", "Il", "Lo"],
      ["in", "a", "nel"],
      ["a", "di", "da"],
      ["Il", "Lo", "La"],
      ["al", "in", "nel"],
    ],
    "Sorella feminin → la; 'in ospedale' tanpa artikel; 'vicino a casa'; kebiasaan setiap Sabtu → il sabato; 'andare al cinema'.",
  ),
  testoGap(
    1,
    "Domani parto [0] Roma [1] treno delle otto. Resterò [2] mia zia [3] una settimana.",
    [
      ["per", "a", "in"],
      ["con il", "nel", "dal"],
      ["da", "a", "di"],
      ["per", "da", "di"],
    ],
    "'Partire per' + tujuan; 'con il treno' = naik kereta; 'stare/restare da' + orang = di rumah orang itu; lama waktu di masa depan → 'per una settimana'.",
  ),
  // Menengah
  testoGap(
    2,
    "L'estate scorsa sono andato [0] Stati Uniti [1] miei cugini. Siamo partiti [2] aeroporto di Roma e siamo arrivati [3] New York dopo nove ore [4] volo.",
    [
      ["negli", "in", "agli"],
      ["con i", "con", "dei"],
      ["dall'", "dell'", "nell'"],
      ["a", "in", "per"],
      ["di", "da", "in"],
    ],
    "Negara jamak memakai artikel: negli Stati Uniti. 'Con i miei cugini' (posesif jamak tetap berartikel). Partire da + l' = dall'; kota memakai 'a'; 'nove ore di volo'.",
  ),
  testoGap(
    2,
    "[0] Italia la colazione è spesso un pasto veloce: molte persone prendono [1] cappuccino e [2] cornetto [3] bar, in piedi [4] bancone.",
    [
      ["In", "A", "Nell'"],
      ["un", "uno", "una"],
      ["un", "uno", "una"],
      ["al", "del", "sul"],
      ["al", "sul", "dal"],
    ],
    "Negara tanpa keterangan: in Italia. Cappuccino dan cornetto maskulin, diawali konsonan biasa → un. 'Al bar' dan 'in piedi al bancone' (berdiri di depan meja bar).",
  ),
  testoGap(
    2,
    "Ho comprato [0] zaino nuovo per [1] gita in montagna. Dentro ho messo [2] acqua, [3] panini e [4] occhiali da sole.",
    [
      ["uno", "un", "il"],
      ["la", "il", "l'"],
      ["l'", "lo", "la"],
      ["i", "gli", "le"],
      ["gli", "i", "le"],
    ],
    "Zaino diawali z → uno/lo. Gita feminin → la. Acqua diawali vokal → l'. Panini maskulin jamak dengan konsonan → i. Occhiali diawali vokal → gli.",
  ),
  // Mahir
  testoGap(
    3,
    "Gentile signora, La ringrazio [0] Sua e-mail. Purtroppo la camera è già occupata [1] 10 [2] 15 agosto, ma è libera [3] fine del mese. Se Le interessa, posso tenerla [4] Lei fino [5] venerdì.",
    [
      ["per la", "alla", "sulla"],
      ["dal", "del", "al"],
      ["al", "dal", "nel"],
      ["alla", "della", "nella"],
      ["per", "a", "da"],
      ["a", "da", "per"],
    ],
    "'Ringraziare per' sesuatu; rentang tanggal 'dal … al …'; 'alla fine del mese'; 'tenere per Lei' = menyimpankan untuk Anda; 'fino a' = sampai.",
  ),
  testoGap(
    3,
    "Il Palio di Siena si corre due volte [0] anno, [1] 2 luglio e [2] 16 agosto, [3] piazza del Campo. [4] gara partecipano dieci contrade, che si sfidano [5] cavallo.",
    [
      ["l'", "nell'", "dall'"],
      ["il", "al", "nel"],
      ["il", "lo", "la"],
      ["in", "a", "su"],
      ["Alla", "Della", "Nella"],
      ["a", "in", "di"],
    ],
    "'Due volte l'anno' = dua kali setahun; tanggal memakai artikel 'il'; 'in piazza'; 'partecipare a' → alla gara; 'a cavallo' = berkuda.",
  ),
  testoGap(
    3,
    "Mio nonno è nato [0] 1950 [1] piccolo paese [2] Calabria. [3] vent'anni si è trasferito [4] Torino per lavorare [5] fabbrica di automobili, e lì ha conosciuto [6] nonna.",
    [
      ["nel", "in", "al"],
      ["in un", "a un", "su un"],
      ["della", "alla", "dalla"],
      ["A", "Da", "In"],
      ["a", "in", "per"],
      ["in una", "a una", "da una"],
      ["la", "il", "lo"],
    ],
    "Tahun memakai 'nel'; 'in un paese'; 'paese della Calabria' (wilayah berartikel); usia memakai 'a' (a vent'anni); kota memakai 'a'; 'lavorare in una fabbrica'; 'la nonna'.",
  ),
];

// ================= SCRITTA: LETTERA INFORMALE =================

const lettere: Question[] = [
  lettera(
    1,
    "Hai cambiato casa da poco. Scrivi una lettera a un amico italiano: descrivi la nuova casa e il quartiere, racconta come ti trovi e invitalo a venirti a trovare. (80–100 parole)",
    ["Mendeskripsikan rumah dan lingkungan (c'è, ci sono, è vicino a…).", "Menceritakan perasaan tentang tempat baru.", "Ada undangan yang jelas (Perché non vieni…? / Ti aspetto…)."],
    "Caro Luca, come stai? Ti scrivo per darti una bella notizia: il mese scorso ho cambiato casa! Adesso abito in un appartamento al secondo piano, con due camere, una cucina grande e un balcone pieno di piante. Il quartiere è tranquillo e molto verde: sotto casa c'è un parco e a cinque minuti ci sono il mercato e la fermata dell'autobus. Mi trovo benissimo, anche perché i vicini sono gentili. Perché non vieni a trovarmi a maggio? Ti preparo una cena indonesiana! Scrivimi presto. Un abbraccio, Rina",
  ),
  lettera(
    1,
    "Una tua amica italiana ti ha mandato un regalo per il compleanno. Scrivile per ringraziarla, raccontale come hai festeggiato e chiedile sue notizie. (80–100 parole)",
    ["Terima kasih atas hadiah dan alasan menyukainya.", "Cerita perayaan memakai passato prossimo.", "Pertanyaan tentang kabar teman (E tu, come stai? Che cosa fai di bello?)."],
    "Cara Francesca, grazie mille per il bellissimo libro di cucina che mi hai mandato! È arrivato proprio il giorno del mio compleanno e mi è piaciuto tantissimo: ho già provato a fare il risotto ai funghi. Per festeggiare ho invitato alcuni amici a casa e abbiamo mangiato insieme in giardino. Mia sorella ha preparato una torta al cioccolato enorme e abbiamo ballato fino a mezzanotte. E tu, come stai? Hai finito gli esami all'università? Che cosa farai quest'estate? Raccontami tutto! Un bacio, Dewi",
  ),
  lettera(
    2,
    "Un amico italiano vuole visitare il tuo paese la prossima estate. Scrivigli una lettera: consiglia il periodo migliore, che cosa vedere e dagli qualche consiglio pratico. (80–100 parole)",
    ["Tiga poin: waktu terbaik, tempat yang dikunjungi, saran praktis.", "Saran memakai condizionale atau imperativo (ti consiglierei di…, porta…, dovresti…).", "Alasan untuk setiap saran (perché…, infatti…)."],
    "Caro Matteo, che bella notizia! Sono felicissimo che tu voglia venire in Indonesia. Ti consiglierei di venire a luglio o ad agosto, perché è la stagione secca e piove poco. Prima dovresti visitare Yogyakarta, con i templi di Borobudur e Prambanan, e poi andare a Lombok, dove il mare è meraviglioso e c'è meno gente che a Bali. Un consiglio pratico: porta vestiti leggeri, ma anche una giacca per la sera in montagna. Se vuoi, posso venire con te per qualche giorno! A presto, Bayu",
  ),
  lettera(
    2,
    "Un tuo amico si sposa, ma tu non puoi andare al matrimonio. Scrivigli per scusarti, spiegare perché non puoi andare, fargli gli auguri e proporre di vedervi più avanti. (80–100 parole)",
    ["Permintaan maaf dan alasan yang jelas (Mi dispiace tantissimo, ma…).", "Ucapan selamat (Tanti auguri a te e a…).", "Usulan bertemu nanti dengan condizionale atau futuro (Potremmo…, Quando tornerete…)."],
    "Caro Davide, ho ricevuto il tuo invito e sono davvero felice per te e Chiara! Purtroppo non potrò venire al matrimonio, e mi dispiace tantissimo. Proprio quella settimana devo partecipare a un corso di formazione in Germania per il mio lavoro, e non posso spostarlo. Vi faccio tantissimi auguri: spero che passiate una giornata bellissima e che il viaggio di nozze sia indimenticabile. Quando tornerete, potremmo organizzare una cena insieme? Così mi farete vedere tutte le foto. Un abbraccio forte a tutti e due, Nadia",
  ),
  lettera(
    3,
    "Un'amica ti scrive che deve scegliere tra un lavoro ben pagato in un'altra città e un lavoro meno pagato nella sua città, vicino alla famiglia. Rispondile: dalle la tua opinione e spiega perché. (80–100 parole)",
    ["Menanggapi masalah teman dengan empati.", "Pendapat dengan congiuntivo (Penso che…, Credo che sia…) dan condizionale (Io al posto tuo…).", "Menimbang dua pilihan (da una parte… dall'altra…) lalu memberi kesimpulan."],
    "Cara Elisa, ho letto la tua lettera e capisco bene i tuoi dubbi. Da una parte, il lavoro a Milano è un'occasione importante: guadagneresti di più e faresti un'esperienza nuova. Dall'altra, so quanto sei legata alla tua famiglia e ai tuoi amici. Io al posto tuo accetterei il lavoro a Milano, almeno per un paio d'anni. Penso che sia il momento giusto per provare, perché sei giovane e non hai figli. E poi Milano non è così lontana: potresti tornare a casa ogni fine settimana. Fammi sapere che cosa decidi! Un abbraccio, Sari",
  ),
  lettera(
    3,
    "Da qualche mese vivi in Italia per studio o per lavoro. Scrivi a un amico italiano che hai conosciuto in vacanza: racconta come ti trovi, quali difficoltà hai incontrato e quali sono i tuoi progetti. (80–100 parole)",
    ["Kontras masa lalu dan sekarang (all'inizio…, adesso invece…).", "Kesulitan dijelaskan dengan contoh konkret.", "Rencana memakai futuro atau 'vorrei / spero di…'."],
    "Caro Stefano, ti ricordi di me? Ci siamo conosciuti l'anno scorso a Bali. Ti scrivo perché da tre mesi vivo a Bologna, dove frequento un master in ingegneria. All'inizio non è stato facile: capivo poco quando la gente parlava velocemente e la burocrazia per il permesso di soggiorno mi ha fatto impazzire. Adesso invece mi trovo bene, ho dei compagni simpatici e ho perfino imparato a cucinare i tortellini! Dopo il master vorrei restare in Italia e cercare lavoro qui. Quando vieni a Bologna? A presto, Arif",
  ),
];

// ================= SCRITTA: TESTO DESCRITTIVO O NARRATIVO =================

const testiScritti: Question[] = [
  testo(
    1,
    "Descrivi la città o il paese dove abiti: dove si trova, com'è, che cosa si può fare e che cosa ti piace o non ti piace. (100–120 parole)",
    ["Deskripsi lokasi dan ciri kota (si trova…, c'è…, ci sono…).", "Kegiatan yang bisa dilakukan dengan si impersonale (si può…, si mangia…).", "Pendapat pribadi: yang disukai dan tidak disukai."],
    "Abito a Bandung, una città che si trova nella parte occidentale dell'isola di Giava, a circa tre ore da Giacarta. Bandung è circondata dalle montagne, quindi il clima è più fresco che nella capitale. In centro ci sono molti negozi, caffè e università, perché è una città di studenti. Nel fine settimana si può andare in montagna a vedere i vulcani o le piantagioni di tè. Si mangia benissimo e costa poco, soprattutto nei mercati della sera. Mi piace molto la mia città perché la gente è creativa e amichevole. Purtroppo, però, il traffico è terribile, soprattutto il sabato, quando arrivano tantissimi turisti da Giacarta. Nonostante questo, non vorrei mai vivere altrove.",
  ),
  testo(
    1,
    "Racconta una gita o una giornata speciale che hai passato con amici o con la famiglia: dove siete andati, che cosa avete fatto e perché la ricordi. (100–120 parole)",
    ["Urutan waktu jelas (la mattina, poi, nel pomeriggio, alla fine).", "Latar dan suasana dengan imperfetto (era una giornata…, c'era…).", "Alasan mengapa hari itu diingat."],
    "L'anno scorso, per il compleanno di mia madre, abbiamo fatto una gita al lago Toba con tutta la famiglia. Era una giornata di sole e faceva caldo, ma vicino all'acqua c'era un vento piacevole. La mattina abbiamo preso il traghetto per l'isola di Samosir, dove abbiamo visitato un villaggio tradizionale con le case dai tetti a punta. Poi abbiamo pranzato in un piccolo ristorante sul lago e abbiamo mangiato pesce alla griglia. Nel pomeriggio i miei fratelli hanno fatto il bagno, mentre io e mia madre abbiamo fatto una passeggiata. Ricordo quella giornata perché eravamo tutti insieme dopo molto tempo e mia madre era felicissima.",
  ),
  testo(
    2,
    "Descrivi una persona che è stata importante nella tua vita: chi è, com'è fisicamente e di carattere e perché è stata importante per te. (100–120 parole)",
    ["Deskripsi fisik dan karakter dengan kosakata yang bervariasi (paziente, generoso, ha i capelli…).", "Contoh konkret yang menunjukkan karakternya.", "Penjelasan mengapa orang itu penting."],
    "La persona più importante della mia infanzia è stata mia nonna Siti. Era una donna piccola e magra, con i capelli bianchi sempre raccolti e gli occhi vivaci. Di carattere era molto paziente, ma anche severa quando era necessario. Ogni pomeriggio, dopo la scuola, andavo a casa sua: lei mi aiutava con i compiti e poi mi raccontava storie della sua giovinezza. È stata lei a insegnarmi a cucinare e, soprattutto, ad amare i libri. Anche se aveva studiato poco, leggeva tutto quello che trovava. Quando è morta, cinque anni fa, ho capito quanto le dovevo. Ancora oggi, quando devo prendere una decisione difficile, mi chiedo che cosa mi direbbe lei.",
  ),
  testo(
    2,
    "Racconta un viaggio in cui qualcosa non è andato come previsto: che cosa è successo, come hai reagito e come è finita. (100–120 parole)",
    ["Struktur cerita: situasi awal → masalah → reaksi → akhir.", "Penghubung waktu dan sebab (mentre, all'improvviso, quindi, alla fine).", "Perasaan atau pelajaran di akhir cerita."],
    "Due anni fa sono partito con un amico per una vacanza di una settimana in Thailandia. Avevamo prenotato tutto con attenzione: voli, alberghi e perfino le escursioni. Il primo giorno, però, mentre eravamo in fila all'aeroporto di Giacarta, ho scoperto che il mio passaporto era scaduto da un mese! Non ci potevo credere. Il mio amico voleva rinunciare alla vacanza, ma io gli ho detto di partire da solo. Il giorno dopo sono andato all'ufficio passaporti, dove ho aspettato per ore, e alla fine ho ottenuto un documento nuovo. Così l'ho raggiunto a Bangkok con tre giorni di ritardo. Da allora controllo sempre i documenti prima di prenotare un viaggio.",
  ),
  testo(
    3,
    "Descrivi una festa o una tradizione del tuo paese: come si festeggia, che cosa rappresenta e come è cambiata rispetto a quando eri bambino. (100–120 parole)",
    ["Penjelasan tradisi dengan si impersonale / passivante (si prepara, si visitano i parenti).", "Kontras dulu dan sekarang (quando ero bambino…, oggi invece…).", "Pendapat pribadi tentang perubahan itu."],
    "In Indonesia la festa più importante per molte famiglie è Lebaran, che si celebra alla fine del Ramadan. È il momento in cui si chiede perdono ai genitori e ai parenti per gli errori dell'anno. Per l'occasione si preparano piatti speciali, come il ketupat, e si visitano i parenti, anche quelli che abitano lontano. Quando ero bambino, tutta la famiglia si riuniva nel paese dei nonni e restavamo lì per una settimana. Oggi invece molti miei cugini lavorano all'estero e mandano gli auguri con una videochiamata. Secondo me la tecnologia è utile, perché ci permette di sentirci vicini, ma non può sostituire un abbraccio. Per questo spero che le nuove generazioni continuino a tornare a casa.",
  ),
  testo(
    3,
    "Racconta una decisione importante che hai preso (cambiare scuola, città, lavoro…): perché l'hai presa, che cosa è successo dopo e se oggi la rifaresti. (100–120 parole)",
    ["Alasan keputusan dengan penghubung (poiché, siccome, dato che).", "Akibat dan perubahan setelahnya.", "Penilaian sekarang dengan condizionale (la rifarei, avrei potuto…)."],
    "Tre anni fa ho deciso di lasciare il mio lavoro in banca per diventare insegnante di inglese. Il lavoro in banca era sicuro e ben pagato, ma lo trovavo noioso e tornavo a casa sempre stanca e di cattivo umore. Siccome da ragazza davo lezioni private e mi piaceva molto, ho deciso di riprovarci. All'inizio i miei genitori erano preoccupati, perché guadagnavo la metà e dovevo seguire un corso di formazione la sera. I primi mesi sono stati davvero difficili. Oggi però insegno in una scuola superiore e ogni giorno imparo qualcosa dai miei studenti. Certo, avrei potuto pensarci meglio prima, ma rifarei la stessa scelta senza dubbio.",
  ),
];

// ================= ORALE: DIALOGO CON L'ESAMINATORE =================

const dialoghiOrali: Question[] = [
  speak(
    DIALOGO,
    1,
    "Sei in un albergo. Nella tua camera l'aria condizionata non funziona e dalla strada arriva molto rumore. L'esaminatore è il receptionist: spiega il problema e chiedi una soluzione.",
    ["Menjelaskan masalah dengan jelas (non funziona, c'è troppo rumore).", "Meminta solusi dengan sopan (Potrebbe…? Sarebbe possibile…?).", "Menanggapi tawaran resepsionis dan menyepakati solusi."],
    "Buonasera, sono nella camera 214. Mi dispiace disturbarla, ma l'aria condizionata non funziona e fa molto caldo. Inoltre la camera dà sulla strada e c'è troppo rumore, non riesco a dormire. … Sarebbe possibile cambiare camera? … Una camera sul cortile sarebbe perfetta. … Non importa se è più piccola. … Va bene, allora preparo le valigie. Grazie mille, è stato molto gentile.",
  ),
  speak(
    DIALOGO,
    1,
    "Sei all'ufficio informazioni turistiche. Vuoi fare una gita di un giorno nei dintorni. Chiedi all'impiegato (l'esaminatore) che cosa ti consiglia, come arrivarci e quanto costa.",
    ["Menyebut keinginan dan minat (Mi interessano…, vorrei vedere…).", "Menanyakan transportasi, jadwal, dan harga.", "Memutuskan pilihan dan berterima kasih."],
    "Buongiorno, vorrei fare una gita di un giorno qui vicino. Mi interessano soprattutto la natura e i piccoli paesi. Che cosa mi consiglia? … Ah, il lago sembra bello. Come ci posso arrivare? C'è un autobus? … A che ora parte la mattina? … E quanto costa il biglietto di andata e ritorno? … Perfetto. Avete anche una cartina dei sentieri? … Grazie, molto gentile.",
  ),
  speak(
    DIALOGO,
    2,
    "Un vostro collega va in pensione. Con un altro collega (l'esaminatore) dovete organizzare una festa d'addio. Proponi idee, discuti le sue proposte e decidete insieme luogo, data e regalo.",
    ["Mengajukan usul (Che ne dici di…? Potremmo…).", "Menyetujui atau menolak dengan alasan (Sono d'accordo, però…; Non so se…).", "Mencapai keputusan bersama tentang tempat, tanggal, dan hadiah."],
    "Allora, per la festa di Giorgio che ne dici di prenotare un ristorante? … Hai ragione, forse costa troppo per tutti. Potremmo farla qui in ufficio, nella sala riunioni, venerdì pomeriggio. … Sì, sono d'accordo, ognuno porta qualcosa da mangiare. Per il regalo pensavo a una bicicletta, perché so che vuole fare lunghi giri in campagna. … È vero, è cara, però se partecipano tutti, sono venti euro a testa. … Perfetto, allora scrivo io a tutti i colleghi.",
  ),
  speak(
    DIALOGO,
    2,
    "Frequenti un corso di italiano la mattina, ma hai trovato un lavoro e vorresti passare al corso della sera. Telefoni alla segreteria della scuola (l'esaminatore): spiega la situazione e chiedi se è possibile.",
    ["Menjelaskan situasi dan alasan (Ho appena trovato lavoro, quindi…).", "Permintaan formal memakai condizionale (Vorrei sapere se…, Sarebbe possibile…?).", "Menanyakan detail praktis: jadwal, level, biaya tambahan."],
    "Buongiorno, sono Maya Putri, frequento il corso B1 del mattino. Le telefono perché ho appena trovato un lavoro e non posso più venire la mattina. Vorrei sapere se è possibile passare al corso della sera. … Il livello è lo stesso? … E in quali giorni sono le lezioni? … Devo pagare qualcosa in più? … Va bene, allora vengo lunedì a firmare il modulo. Grazie mille, arrivederci.",
  ),
  speak(
    DIALOGO,
    3,
    "Il tuo vicino (l'esaminatore) fa spesso feste rumorose fino a tardi e tu la mattina presto devi andare al lavoro. Parlagli in modo gentile ma deciso e cercate insieme una soluzione.",
    ["Membuka percakapan dengan sopan dan menjelaskan masalah tanpa menyerang.", "Congiuntivo untuk permintaan dan perasaan (Vorrei che…, Mi dispiace che…).", "Menegosiasikan kompromi yang konkret (jam, hari)."],
    "Buonasera, scusi se la disturbo. Sono la sua vicina del terzo piano. Volevo parlarle delle feste del fine settimana… e anche del mercoledì. Capisco che lei voglia divertirsi, ma io mi alzo alle cinque per andare al lavoro e con la musica alta non riesco a dormire. … No, non voglio che smetta di invitare gli amici. Le chiederei solo di abbassare la musica dopo le undici, almeno nei giorni feriali. … Il sabato va bene, certo. … Grazie, apprezzo molto la sua disponibilità.",
  ),
  speak(
    DIALOGO,
    3,
    "Un amico (l'esaminatore) vuole comprare una macchina per andare al lavoro in centro. Tu pensi che sia meglio usare la bicicletta o i mezzi pubblici. Discutete: ognuno difende la sua opinione con argomenti.",
    ["Menyatakan pendapat dengan congiuntivo (Secondo me è meglio che…, Penso che…).", "Menanggapi argumen lawan (Hai ragione, ma…; Non sono d'accordo perché…).", "Memakai contoh atau angka untuk mendukung argumen, lalu mencari jalan tengah."],
    "Davvero vuoi comprare una macchina? Secondo me non ti conviene. Per andare in centro ci metteresti più tempo, perché c'è sempre traffico, e poi devi pagare il parcheggio. … Sì, capisco che quando piove la bici sia scomoda, ma c'è la metro proprio sotto casa tua. … L'abbonamento costa trenta euro al mese, la macchina molto di più tra benzina e assicurazione. … Va bene, allora facciamo così: prova per un mese con la bici e la metro, e poi decidi.",
  ),
];

// ================= ORALE: MONOLOGO SU UN TEMA =================

const monologhi: Question[] = [
  speak(
    MONOLOGO,
    1,
    "Descrivi una tua giornata tipo durante la settimana. Che cosa ti piace e che cosa vorresti cambiare?",
    ["Rutinitas dengan penanda waktu dan verba riflessivi (mi alzo, mi preparo).", "Pendapat tentang rutinitas (mi piace…, non sopporto…).", "Keinginan memakai condizionale (vorrei…, mi piacerebbe…)."],
    "Di solito mi alzo alle sei, faccio la doccia e preparo la colazione per me e per mio figlio. Alle sette lo porto a scuola e poi vado in ufficio in moto. Lavoro dalle otto alle cinque, con un'ora di pausa per il pranzo, che di solito mangio con i colleghi. La sera cucino, aiuto mio figlio con i compiti e, se ho tempo, studio un po' d'italiano. Mi piace la mia giornata perché è piena, ma non sopporto il traffico. Vorrei abitare più vicino all'ufficio, così avrei più tempo per fare sport e per stare con la mia famiglia.",
  ),
  speak(
    MONOLOGO,
    1,
    "Parla della cucina del tuo paese: quali sono i piatti tipici, come si preparano e qual è il tuo piatto preferito.",
    ["Menjelaskan hidangan dengan si impersonale (si prepara con…, si mangia…).", "Menyebut bahan dan cara memasak secara sederhana.", "Hidangan favorit dan alasannya."],
    "La cucina indonesiana è molto varia, perché ogni isola ha i suoi piatti. In generale si mangia molto riso e si usano tante spezie, come lo zenzero, l'aglio e il peperoncino. Un piatto famoso è il nasi goreng, cioè il riso fritto con verdure, uova e a volte pollo. Il mio piatto preferito però è il rendang, che viene da Sumatra. È carne di manzo cotta per molte ore nel latte di cocco con le spezie. Si prepara soprattutto per le feste, perché ci vuole tanto tempo. Mi piace perché è saporito e mi ricorda le feste in famiglia.",
  ),
  speak(
    MONOLOGO,
    2,
    "Vivere in città o in campagna? Parla dei vantaggi e degli svantaggi e di' dove preferiresti vivere.",
    ["Membandingkan dua pilihan (più… di, meno… di, mentre).", "Penghubung argumen (da una parte… dall'altra, inoltre, però).", "Kesimpulan dengan condizionale (preferirei…, mi piacerebbe…)."],
    "Secondo me sia la città sia la campagna hanno vantaggi e svantaggi. In città ci sono più servizi: ospedali, scuole, cinema, e i trasporti pubblici funzionano meglio. Inoltre è più facile trovare lavoro. Dall'altra parte, la vita è più cara, c'è traffico e l'aria è inquinata. In campagna invece si vive in modo più tranquillo, le case costano meno e si mangiano prodotti freschi. Però spesso bisogna usare la macchina per tutto e i giovani si annoiano. Io adesso preferisco la città per il lavoro, ma tra qualche anno mi piacerebbe vivere in un paese vicino a una città, per avere un po' tutte e due le cose.",
  ),
  speak(
    MONOLOGO,
    2,
    "Parla di un libro, un film o una serie che ti è piaciuto molto: di che cosa parla, chi sono i personaggi e perché lo consiglieresti.",
    ["Ringkasan isi dengan presente naratif (racconta la storia di…).", "Deskripsi tokoh dan pendapat pribadi.", "Rekomendasi dengan condizionale (lo consiglierei a… perché…)."],
    "Qualche mese fa ho visto un film italiano che mi è piaciuto moltissimo, «La vita è bella». Racconta la storia di Guido, un uomo allegro e pieno di fantasia, che durante la guerra viene deportato in un campo di concentramento con il suo bambino. Per proteggerlo, Guido gli fa credere che sia tutto un gioco. Il film è divertente nella prima parte e molto triste nella seconda. Mi ha colpito il coraggio del padre, che riesce a sorridere anche nei momenti peggiori. Lo consiglierei a tutti, perché fa ridere e piangere, e fa pensare all'amore dei genitori.",
  ),
  speak(
    MONOLOGO,
    3,
    "Che ruolo hanno i social network nella vita dei giovani? Parla degli aspetti positivi e negativi, con esempi, e di' qual è la tua opinione.",
    ["Struktur argumen: pengantar → sisi positif → sisi negatif → pendapat.", "Congiuntivo setelah ungkapan pendapat (penso che, credo che, è importante che).", "Contoh konkret dari pengalaman sendiri atau orang sekitar."],
    "Oggi quasi tutti i giovani passano diverse ore al giorno sui social network, e credo che questo abbia aspetti positivi e negativi. Da una parte, i social permettono di restare in contatto con amici lontani, di informarsi e anche di imparare: io per esempio seguo alcuni insegnanti d'italiano che pubblicano brevi video. Dall'altra parte, molti ragazzi si confrontano continuamente con vite che sembrano perfette e si sentono insoddisfatti. Inoltre, passare troppo tempo davanti allo schermo può togliere ore al sonno e allo sport. Secondo me il problema non sono i social in sé, ma come si usano. Penso che sia importante che la scuola e i genitori insegnino ai ragazzi a usarli in modo consapevole.",
  ),
  speak(
    MONOLOGO,
    3,
    "Se potessi vivere per un anno in un altro paese, dove andresti e perché? Che cosa faresti e che cosa ti mancherebbe di più?",
    ["Kalimat pengandaian: se + congiuntivo imperfetto, condizionale presente (se potessi…, andrei…).", "Alasan pilihan yang dikembangkan, bukan sekadar daftar.", "Hal yang akan dirindukan dan perasaan tentang itu."],
    "Se potessi vivere per un anno in un altro paese, sceglierei senza dubbio l'Italia, e in particolare Firenze. Prima di tutto perché studio italiano da due anni e vorrei finalmente usarlo ogni giorno, non solo in classe. Inoltre mi interessano molto l'arte e la storia, e a Firenze ci sono musei e chiese a ogni angolo. Cercherei un lavoro part-time, magari in un ristorante, e frequenterei un corso di storia dell'arte. Nel fine settimana viaggerei in treno per scoprire i piccoli paesi della Toscana. Che cosa mi mancherebbe? Sicuramente la mia famiglia e anche il cibo piccante di casa mia! Però penso che sarebbe un'esperienza che mi cambierebbe la vita.",
  ),
];

export const cilsB1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...dialoghi,
    ...annunci,
    ...infoAscolto,
    ...testi,
    ...riordinare,
    ...infoTesto,
    ...forme,
    ...completare,
    ...lettere,
    ...testiScritti,
    ...dialoghiOrali,
    ...monologhi,
  ],
  taskGroups: [
    { name: "Ascolto", tasks: [DIALOGHI, ANNUNCI, INFO_ASCOLTO] },
    { name: "Comprensione della lettura", tasks: [TESTI, RIORDINARE, INFO_TESTO] },
    { name: "Analisi delle strutture di comunicazione", tasks: [FORME, COMPLETARE] },
    { name: "Produzione scritta", tasks: [LETTERA, TESTO] },
    { name: "Produzione orale", tasks: [DIALOGO, MONOLOGO] },
  ],
  taskAlias: {
    Ascolto: DIALOGHI,
    "Comprensione della lettura": TESTI,
    Lettura: TESTI,
    Strutture: FORME,
    Pronomi: FORME,
    Congiuntivo: FORME,
    Connettivi: FORME,
    "Strutture: testo": COMPLETARE,
    Preposizioni: COMPLETARE,
    // Soal tanpa task jatuh ke nama bagiannya.
    "Analisi delle strutture": FORME,
    "Produzione scritta": LETTERA,
    "Produzione orale": DIALOGO,
  },
};
