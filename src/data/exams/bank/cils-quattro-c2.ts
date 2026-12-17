import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS QUATTRO-C2: 10 soal per jenis tugas objektif dan 5 per tugas
 * menulis dan berbicara, bertahap dari Dasar (C2 bawah) lewat Menengah (C2) ke
 * Mahir (C2 atas). Semua bacaan, rekaman, dan soal ditulis tim Tutur meniru
 * jenis tugas resmi CILS, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const CONFERENZE = "Ascolto: conferenze e lezioni";
const DIBATTITI = "Ascolto: dibattiti e interviste";
const RADIO = "Ascolto: programmi culturali radiofonici";
const SAGGI = "Lettura: saggi e testi specialistici";
const LETTERARI = "Lettura: testi letterari";
const CONFRONTO = "Lettura: confronto tra testi";
const FORME = "Strutture: costrutti complessi";
const LESSICO = "Strutture: lessico, paronimi e modi di dire";
const STILE = "Strutture: registro e stile";
const ARGOMENTATIVO = "Scritta: testo argomentativo";
const RISCRITTURA = "Scritta: riscrittura e sintesi";
const ESPOSIZIONE = "Orale: esposizione su un tema";
const DISCUSSIONE = "Orale: discussione e argomentazione";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: Ask[]): Question[] =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

const forma = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: FORME, level, prompt, opts, explain });

const formaGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: FORME, level, prompt: "Completi il testo con la forma corretta.", text, gaps, explain });

const parola = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: LESSICO, level, prompt, opts, explain });

const stile = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: STILE, level, prompt, opts, explain });

const argomentativo = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: ARGOMENTATIVO,
  level,
  prompt,
  minWords: 260,
  maxWords: 350,
  minutes: 75,
  checklist: [
    ...points,
    "Struktur yang rapi: pengantar yang mempermasalahkan tema → argumen dan kontra-argumen yang ditimbang → kesimpulan yang orisinal, bukan ringkasan.",
    "Penghubung dan struktur tingkat tinggi yang bervariasi (ciò premesso, ne deriva, beninteso, laddove, pur + gerundio, congiuntivo dan periodo ipotetico yang tepat).",
    "Kosakata abstrak yang presisi dan register yang konsisten, tanpa ungkapan sehari-hari.",
    "Panjang sekitar 300 kata (260–350).",
  ],
  model,
});

const riscrittura = (level: Lv, prompt: string, passage: string, words: [number, number], points: string[], model: string): Question => ({
  type: "write",
  task: RISCRITTURA,
  level,
  prompt,
  passage,
  minWords: words[0],
  maxWords: words[1],
  minutes: 45,
  checklist: [
    ...points,
    "Semua informasi penting dari sumber tetap ada, tanpa menambah fakta baru.",
    "Tidak menyalin kalimat sumber: isinya dirumuskan ulang dengan kata dan struktur sendiri.",
    `Panjang ${words[0]}–${words[1]} kata.`,
  ],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 120,
  speakSeconds: level === 1 ? 240 : 300,
  checklist,
  model,
});

// ================= ASCOLTO: CONFERENZE E LEZIONI =================

const QUESTIONE =
  "Nella lezione di oggi affrontiamo la cosiddetta questione della lingua, cioè il dibattito, durato secoli, su quale lingua dovessero usare gli italiani per scrivere. Ricordiamo anzitutto un dato che spesso si dimentica. Per gran parte della sua storia l'Italia è stata un paese in cui si parlavano lingue diverse e in cui l'italiano era soprattutto una lingua scritta, conosciuta da una minoranza istruita. Nel Cinquecento Pietro Bembo propose come modello il fiorentino letterario del Trecento, quello di Petrarca per la poesia e di Boccaccio per la prosa. Notate bene: non il fiorentino parlato ai suoi tempi, ma una lingua di due secoli prima, già consacrata dai grandi autori. La proposta ebbe successo proprio perché offriva un modello stabile, sottratto ai mutamenti della lingua viva. Tre secoli più tardi Alessandro Manzoni rovesciò la prospettiva. Per lui la lingua comune doveva essere quella effettivamente parlata dai fiorentini colti del suo tempo, e per questo decise di rivedere il proprio romanzo, come disse con un'immagine celebre, risciacquando i panni in Arno. Due modelli opposti, dunque, uno fondato sulla tradizione letteraria, l'altro sull'uso vivo. Ma a unificare davvero la lingua degli italiani, come vedremo la prossima volta, contribuirono meno i letterati che la scuola, l'emigrazione interna, il servizio militare e, nel Novecento, la televisione.";

const TEMPO =
  "Vorrei partire oggi da una distinzione proposta da un grande storico francese del Novecento, quella tra il tempo della Chiesa e il tempo del mercante. Per buona parte del Medioevo il tempo era scandito dalle campane, che segnavano le ore della preghiera. Si trattava di un tempo elastico, legato al ciclo del sole e delle stagioni: un'ora d'estate non durava quanto un'ora d'inverno, e a nessuno sembrava strano. Con lo sviluppo delle città e dei commerci, questo tempo comincia a non bastare più. Il mercante deve calcolare la durata di un viaggio, gli interessi di un prestito, il salario di chi lavora a giornata. Ha bisogno, insomma, di un tempo misurabile, uniforme, divisibile. Non a caso i teologi condannavano l'usura anche con un argomento curioso: chi presta a interesse vende il tempo, che appartiene soltanto a Dio. E non è un caso che, a partire dal Trecento, sulle torri dei palazzi comunali compaiano i primi orologi meccanici, accanto e talvolta in concorrenza con i campanili. Attenzione, però, a non leggere questa storia come la semplice vittoria di un tempo laico su un tempo religioso. Per secoli le due misure convissero, e lo stesso mercante che calcolava gli interessi al giorno si preoccupava della salvezza della propria anima, tanto da lasciare nel testamento somme considerevoli alla Chiesa. Il punto, semmai, è un altro. Quando il tempo diventa una quantità da misurare, diventa anche qualcosa che si può perdere, risparmiare, vendere. E questa idea, che a noi pare ovvia, ha in realtà una storia piuttosto recente.";

const PRECAUZIONE =
  "Il principio di precauzione viene spesso riassunto con una formula rassicurante: nel dubbio, astieniti. Se una nuova tecnologia potrebbe causare danni gravi e irreversibili, l'assenza di certezze scientifiche non deve servire da pretesto per rinviare le misure di tutela. Fin qui, nulla da obiettare. Le difficoltà cominciano quando si prova ad applicarlo con coerenza. Ogni scelta, infatti, compresa quella di non fare nulla, comporta dei rischi. Vietare un pesticida sospetto può proteggere gli impollinatori, ma può anche spingere gli agricoltori verso sostanze meno studiate e forse più nocive. Rinunciare a una centrale può ridurre un rischio e aumentarne un altro, magari meno visibile perché diluito nel tempo e nello spazio. Se il principio viene applicato soltanto a ciò che è nuovo, finisce per trasformarsi, quasi senza che ce ne accorgiamo, in un pregiudizio a favore dello status quo, come se ciò che esiste già fosse per definizione innocuo. Non ne concludo che il principio vada abbandonato. Ne concludo che non può funzionare come un interruttore, acceso o spento, ma soltanto come un metodo: confrontare i rischi dell'azione con quelli dell'inazione, rendere esplicite le incertezze e, soprattutto, prevedere che una decisione presa oggi possa essere rivista domani, quando ne sapremo di più.";

const conferenze: Question[] = [
  // Dasar
  ...choose(CONFERENZE, 1, { audio: QUESTIONE }, [
    ["Quale situazione linguistica descrive il docente per gran parte della storia italiana?", ["L'italiano era soprattutto una lingua scritta, nota a una minoranza istruita.", "Tutti parlavano italiano, ma pochi sapevano scriverlo.", "Il fiorentino era la lingua parlata in tutta la penisola.", "Il latino era la lingua parlata dal popolo."], "Dosen menyebut Italia lama sebagai negeri banyak bahasa, dan bahasa Italia 'soprattutto una lingua scritta, conosciuta da una minoranza istruita'. Jadi justru kebanyakan orang tidak berbicara bahasa Italia."],
    ["Perché, secondo il docente, la proposta di Bembo ebbe successo?", ["Offriva un modello stabile, non soggetto ai cambiamenti della lingua parlata.", "Si basava sul fiorentino parlato nel Cinquecento.", "Era sostenuta dalla scuola pubblica.", "Era più vicina alla lingua del popolo."], "Bembo memilih bahasa Firenze abad ke-14 yang sudah 'dikuduskan' para pengarang besar, bukan bahasa lisan zamannya. Keunggulannya: model yang stabil, 'sottratto ai mutamenti della lingua viva'."],
    ["Che cosa intende Manzoni con l'immagine dei panni «risciacquati in Arno»?", ["Rivedere la lingua del romanzo sul modello del fiorentino colto parlato.", "Ambientare il romanzo a Firenze.", "Eliminare dal romanzo le parole di origine latina.", "Tornare alla lingua di Petrarca e Boccaccio."], "Arno adalah sungai Firenze. 'Membilas pakaian di Arno' berarti merevisi bahasa novelnya mengikuti bahasa lisan orang Firenze terpelajar. Kembali ke Petrarca dan Boccaccio itu usul Bembo, yang justru dibalik Manzoni."],
  ]),
  // Menengah
  ...choose(CONFERENZE, 2, { audio: TEMPO }, [
    ["Che caratteristica aveva il «tempo della Chiesa»?", ["Era elastico e seguiva il ciclo del sole e delle stagioni.", "Era misurato con precisione dagli orologi meccanici.", "Era uguale in ogni stagione dell'anno.", "Era stabilito dalle autorità comunali."], "Waktu gereja ditandai lonceng dan 'elastico': satu jam di musim panas tidak sama panjang dengan satu jam di musim dingin. Jam mekanis di menara balai kota justru lambang waktu pedagang."],
    ["Perché il mercante aveva bisogno di un tempo diverso?", ["Doveva calcolare con precisione durate, interessi e salari.", "Voleva liberarsi dall'influenza della religione.", "Lavorava soprattutto di notte.", "Doveva rispettare gli orari delle campane."], "Pedagang harus menghitung lama perjalanan, bunga pinjaman, dan upah harian, jadi perlu waktu yang 'misurabile, uniforme, divisibile'. Dosen menegaskan ia tetap religius, jadi bukan soal melepaskan diri dari agama."],
    ["Su quale argomento si basava, secondo il docente, una delle condanne dell'usura?", ["Chi presta a interesse vende il tempo, che appartiene soltanto a Dio.", "Gli interessi impoverivano le città.", "I mercanti non pagavano le tasse alla Chiesa.", "Il prestito era vietato dagli statuti comunali."], "Para teolog mengutuk riba dengan argumen yang 'curioso': orang yang meminjamkan dengan bunga sama dengan menjual waktu, padahal waktu milik Tuhan."],
    ["Quale interpretazione il docente invita a evitare?", ["Che si sia trattato della semplice vittoria del tempo laico su quello religioso.", "Che i primi orologi meccanici siano comparsi nel Trecento.", "Che il tempo misurabile sia legato allo sviluppo dei commerci.", "Che i mercanti fossero spesso anche molto religiosi."], "'Attenzione, però, a non leggere questa storia come la semplice vittoria…'. Tiga pilihan lain adalah hal yang justru ditegaskan dosen: jam abad ke-14, kaitan dengan perdagangan, dan pedagang yang mewariskan uang kepada Gereja."],
  ]),
  // Mahir
  ...choose(CONFERENZE, 3, { audio: PRECAUZIONE }, [
    ["Dove nascono, secondo il docente, le difficoltà del principio di precauzione?", ["Nel fatto che anche la scelta di non agire comporta dei rischi.", "Nell'assenza di leggi che lo prevedano.", "Nel rifiuto degli scienziati di applicarlo.", "Nel costo eccessivo delle misure di tutela."], "Kesulitan muncul saat prinsip itu diterapkan secara konsisten, karena 'ogni scelta, compresa quella di non fare nulla, comporta dei rischi'. Soal hukum, ilmuwan, atau biaya tidak disebut."],
    ["Che cosa vuole mostrare l'esempio del pesticida?", ["Un divieto può spostare il rischio verso alternative meno conosciute.", "Tutti i pesticidi andrebbero vietati.", "Gli impollinatori non sono minacciati dai pesticidi.", "Gli agricoltori non rispettano le regole."], "Larangan pestisida bisa melindungi serangga penyerbuk, tetapi juga mendorong petani memakai zat 'meno studiate e forse più nocive'. Risikonya tidak hilang, hanya berpindah."],
    ["In che senso il principio, applicato solo al nuovo, diventa «un pregiudizio a favore dello status quo»?", ["Tratta ciò che esiste già come se fosse privo di rischi.", "Favorisce sempre l'innovazione tecnologica.", "Impedisce di rivedere le decisioni prese.", "Obbliga a mantenere in vigore le leggi esistenti."], "Kalau yang dicurigai hanya hal baru, yang sudah ada dianggap 'per definizione innocuo'. Itulah bias yang menguntungkan keadaan sekarang. Meninjau ulang keputusan malah termasuk usul dosen."],
  ]),
];

// ================= ASCOLTO: DIBATTITI E INTERVISTE =================

const RESTAURO =
  "Uomo: Lei ha lavorato per anni al restauro di affreschi molto danneggiati. Quando manca un pezzo di pittura, che cosa si fa? Si ridipinge? Donna: È la domanda che ci fanno tutti. La risposta è no, almeno non nel senso in cui lo si intende comunemente. Noi non inventiamo ciò che non c'è più. Se una lacuna è piccola e possiamo ricostruirla con sicurezza, la integriamo, ma con una tecnica che, vista da vicino, si distingue dall'originale, per esempio con sottili tratteggi verticali. Da lontano l'occhio ricompone l'immagine; da vicino, chiunque può capire dove finisce il pittore e dove comincia il restauratore. Uomo: E se la lacuna è grande? Donna: Allora la lasciamo, attenuandola con un tono neutro perché non disturbi la lettura dell'insieme. Uomo: Non è frustrante? Donna: Un po', lo ammetto. Ma un restauro deve essere onesto e, per quanto possibile, reversibile. Quello che facciamo oggi, fra cinquant'anni qualcuno con strumenti migliori deve poterlo togliere senza danneggiare l'opera.";

const SCHWA =
  "Uomo: Professoressa, da qualche anno c'è chi propone di usare lo schwa, quella e rovesciata, per evitare il cosiddetto maschile sovraesteso, cioè il maschile usato per indicare gruppi misti. Lei che ne pensa? Donna: Penso che il problema sollevato sia reale e la soluzione proposta, almeno per ora, poco praticabile. Reale, perché dire «i professori» per indicare cento docenti di cui novanta sono donne qualche domanda la pone. Poco praticabile, perché lo schwa non ha una pronuncia condivisa in gran parte d'Italia e crea difficoltà a chi ha disturbi della lettura e a chi usa sintetizzatori vocali. Uomo: Però le lingue cambiano. Anche molte forme che oggi usiamo senza pensarci, all'inizio sembravano strane. Donna: Certo, ma cambiano dal basso, per l'uso dei parlanti, non per decisione di qualcuno. Se lo schwa si diffonderà spontaneamente, i grammatici lo registreranno, come hanno sempre fatto. Quello che mi lascia perplessa è l'idea di imporlo nei documenti ufficiali, che devono essere leggibili da tutti. Uomo: Quindi non c'è niente da fare? Donna: Al contrario, ci sono molte strade già disponibili: nomi collettivi come «il personale docente», la doppia forma quando serve, una maggiore attenzione ai femminili professionali come «avvocata» o «sindaca», che sono perfettamente regolari ma che a qualcuno suonano ancora strani.";

const PROCESSO =
  "Donna: Lei, da magistrato, accusa spesso i giornalisti di celebrare i processi in televisione prima che si celebrino in tribunale. Non le sembra un'accusa un po' generica? Uomo: Generica no, la definirei piuttosto prudente. Quello che accade è sotto gli occhi di tutti: un'indagine appena aperta diventa uno spettacolo serale, con plastici, esperti e ricostruzioni, e l'indagato, che per la Costituzione è presunto innocente, è già colpevole agli occhi di milioni di spettatori. Se poi viene assolto, la notizia finisce in fondo a una pagina interna. Donna: Ma l'informazione ha il dovere di raccontare le indagini, soprattutto quando riguardano persone che hanno un ruolo pubblico. Il silenzio non ha mai protetto i cittadini; ha protetto semmai i potenti. Uomo: Non le chiedo il silenzio, le chiedo misura. Raccontare un'indagine è un conto, emettere una sentenza al posto del giudice è un altro. Donna: Mi permetta di osservare, però, che le notizie che lei deplora non arrivano ai giornalisti per opera dello Spirito Santo. Qualcuno, dentro gli uffici giudiziari, le fa uscire. Uomo: Su questo, glielo concedo, non posso darle torto.";

const dibattiti: Question[] = [
  // Dasar
  ...choose(DIBATTITI, 1, { audio: RESTAURO }, [
    ["Come integra la restauratrice le piccole lacune?", ["con una tecnica riconoscibile da vicino, come il tratteggio", "imitando perfettamente lo stile del pittore", "con colori più vivaci di quelli originali", "lasciandole sempre visibili e prive di colore"], "Lubang kecil diisi dengan garis-garis vertikal halus: dari jauh gambar tampak utuh, dari dekat 'chiunque può capire dove finisce il pittore'. Jadi tidak meniru sempurna."],
    ["Che cosa fa quando la lacuna è grande?", ["La lascia, attenuandola con un tono neutro.", "La ricostruisce sulla base di fotografie antiche.", "La copre con un altro affresco.", "Chiede a un pittore di completarla."], "'Allora la lasciamo, attenuandola con un tono neutro', supaya tidak mengganggu pembacaan keseluruhan karya."],
    ["Perché, secondo lei, un restauro deve essere reversibile?", ["Perché in futuro lo si possa rimuovere con mezzi migliori senza danneggiare l'opera.", "Perché i materiali moderni durano poco.", "Perché la legge vieta qualsiasi intervento permanente.", "Perché il pubblico possa scegliere quale versione preferire."], "Restorasi hari ini harus bisa dilepas lima puluh tahun lagi oleh orang 'con strumenti migliori' tanpa merusak karya. Hukum dan daya tahan bahan tidak disebut."],
  ]),
  // Menengah
  ...choose(DIBATTITI, 2, { audio: SCHWA }, [
    ["Qual è la posizione generale della linguista?", ["Riconosce il problema, ma ritiene lo schwa, per ora, poco praticabile.", "Considera il problema del tutto inesistente.", "Propone di usare lo schwa in tutti i documenti ufficiali.", "Ritiene che il maschile sovraesteso vada vietato per legge."], "'Il problema sollevato è reale e la soluzione proposta, almeno per ora, poco praticabile.' Ia menolak mewajibkan schwa di dokumen resmi."],
    ["Quali difficoltà pratiche dello schwa cita la linguista?", ["la pronuncia incerta e i problemi per chi ha disturbi della lettura o usa sintetizzatori vocali", "il costo di stampa dei documenti", "l'opposizione dell'Accademia della Crusca", "l'impossibilità di scriverlo al computer"], "Ia menyebut tiga hal: tidak ada pelafalan yang disepakati, menyulitkan penderita gangguan membaca, dan menyulitkan pengguna pembaca suara (sintetizzatore vocale)."],
    ["Come risponde la linguista all'argomento che «le lingue cambiano»?", ["I cambiamenti nascono dall'uso dei parlanti, non da decisioni imposte.", "Le lingue moderne non cambiano più.", "Soltanto i grammatici possono cambiare una lingua.", "Ogni cambiamento linguistico è un impoverimento."], "'Cambiano dal basso, per l'uso dei parlanti, non per decisione di qualcuno.' Ahli tata bahasa hanya 'mencatat' perubahan, bukan membuatnya."],
    ["Che cosa osserva a proposito di forme come «avvocata» o «sindaca»?", ["Sono grammaticalmente regolari, anche se a qualcuno suonano ancora insolite.", "Sono errori da evitare nei testi formali.", "Sono neologismi nati insieme allo schwa.", "Sono forme dialettali poco diffuse."], "Bentuk feminin profesi itu 'perfettamente regolari ma che a qualcuno suonano ancora strani'. Ia justru menganjurkannya sebagai jalan yang sudah tersedia."],
  ]),
  // Mahir
  ...choose(DIBATTITI, 3, { audio: PROCESSO }, [
    ["Che cosa rimprovera il magistrato al giornalismo televisivo?", ["Di presentare come colpevole chi è ancora soltanto indagato.", "Di non occuparsi abbastanza di cronaca giudiziaria.", "Di criticare le sentenze dei giudici.", "Di rivelare l'identità dei testimoni."], "Penyidikan yang baru dibuka menjadi tontonan, dan tersangka yang menurut konstitusi 'presunto innocente' sudah dianggap bersalah oleh jutaan penonton."],
    ["Come replica la giornalista sul dovere di informare?", ["Il silenzio sulle indagini ha favorito più i potenti che i cittadini.", "I giornalisti dovrebbero evitare di parlare delle indagini.", "Le persone con un ruolo pubblico meritano più riservatezza.", "Solo i giudici dovrebbero decidere che cosa pubblicare."], "'Il silenzio non ha mai protetto i cittadini; ha protetto semmai i potenti.' Ia justru menekankan kewajiban memberitakan tokoh publik."],
    ["Che cosa insinua la giornalista con l'espressione «per opera dello Spirito Santo»?", ["Le notizie riservate escono grazie a persone interne agli uffici giudiziari.", "I giornalisti ricevono informazioni da ambienti ecclesiastici.", "Le notizie arrivano per caso e nessuno ne è responsabile.", "I magistrati sono troppo influenzati dalla religione."], "Ungkapan ironis: berita itu tidak datang 'dengan sendirinya seperti mukjizat'. Ada orang di dalam kantor kehakiman yang membocorkannya, dan hakim pun mengakuinya ('non posso darle torto')."],
  ]),
];

// ================= ASCOLTO: PROGRAMMI CULTURALI RADIOFONICI =================

const LIUTAI =
  "A Cremona, città di Stradivari, le botteghe di liuteria sono oggi più di cento, e una buona parte dei maestri viene dall'estero: Giappone, Corea, Germania, Stati Uniti. Molti sono arrivati per frequentare la scuola internazionale di liuteria e non sono più ripartiti. Il saper fare tradizionale cremonese, riconosciuto dall'UNESCO come patrimonio immateriale dell'umanità, non consiste soltanto nella costruzione di violini secondo modelli antichi. Riguarda un intero metodo di lavoro: ogni strumento viene realizzato a mano, dall'inizio alla fine, da un unico liutaio, che sceglie il legno, lo lavora e lo vernicia. Un violino può richiedere anche due o tre mesi. Chiediamo a un giovane liutaio coreano se non tema la concorrenza degli strumenti prodotti in serie. Sorride. Uno strumento di fabbrica, dice, può suonare bene il primo giorno. Uno strumento fatto a mano deve ancora cominciare a suonare. Migliora con gli anni, con chi lo suona.";

const PETALOSO =
  "Bentornati alla nostra rubrica sulla lingua. Qualche anno fa un bambino di una scuola elementare del Ferrarese, descrivendo un fiore, lo definì «petaloso». La maestra segnò la parola come errore, ma con una nota gentile, e decise di scrivere all'Accademia della Crusca. La risposta arrivò, e fece il giro d'Italia. Gli accademici spiegavano che la parola era ben formata, costruita come «peloso» o «coraggioso», e che, se fosse piaciuta e molti avessero cominciato a usarla, sarebbe potuta entrare nel vocabolario. Il giorno dopo diversi giornali titolavano, con un certo entusiasmo, che la Crusca aveva approvato una nuova parola. Ma non era affatto così. La Crusca non approva e non boccia le parole, e soprattutto non decide che cosa entra nei dizionari. Una parola nuova vi entra quando i lessicografi registrano che è usata stabilmente, da molte persone e per un certo periodo. E qui viene il bello. A distanza di anni, «petaloso» si trova in alcuni dizionari, ma quasi sempre accompagnato dalla sua storia. È diventata, più che una parola per descrivere i fiori, una parola per raccontare come nascono le parole.";

const CENTENARI =
  "Quest'anno, come ogni anno, ricorre un anniversario importante. Non importa quale: un centenario della nascita, un cinquantenario della morte, un bicentenario della prima edizione. Il calendario della cultura ne offre a getto continuo, e a ciascuno corrisponde un rituale ormai collaudato. Un comitato nazionale, un francobollo commemorativo, un convegno con relatori che si citano a vicenda, una serie di eventi dal titolo vagamente poetico. Il festeggiato, nel frattempo, gode di ottima salute mediatica: compare nei telegiornali, nelle vetrine delle librerie, perfino nei menù di qualche ristorante, che per l'occasione propone il suo piatto preferito, ricostruito con ampia libertà filologica. Tutto, insomma, tranne la cosa più semplice e più faticosa, cioè leggerlo. Non vorrei sembrare ingeneroso. Gli anniversari hanno il merito di riportare alla luce autori dimenticati, e qualche lettore, tra un convegno e un francobollo, finisce davvero per aprire un libro. Mi chiedo soltanto se non sarebbe più onesto, per una volta, celebrare un autore in un anno qualsiasi, senza ricorrenze, solo perché vale la pena leggerlo. Ma temo che non si troverebbe nessuno disposto a finanziare il comitato.";

const radio: Question[] = [
  // Dasar
  ...choose(RADIO, 1, { audio: LIUTAI }, [
    ["Che cosa caratterizza oggi le botteghe di liuteria di Cremona?", ["Molti dei maestri liutai vengono da altri paesi.", "Sono quasi tutte gestite da discendenti di Stradivari.", "Producono soprattutto strumenti in serie.", "Stanno chiudendo per mancanza di allievi."], "'Una buona parte dei maestri viene dall'estero': Jepang, Korea, Jerman, Amerika Serikat. Banyak yang datang untuk sekolah dan menetap."],
    ["In che cosa consiste, secondo il servizio, il metodo tradizionale cremonese?", ["Ogni strumento è costruito interamente a mano da un solo liutaio.", "Più artigiani si dividono le diverse fasi del lavoro.", "Si copiano esclusivamente violini antichi originali.", "Il legno si lavora a macchina e la vernice a mano."], "Satu pembuat biola mengerjakan satu instrumen 'dall'inizio alla fine': memilih kayu, mengolahnya, dan memernisnya. Bukan pembagian kerja."],
    ["Che cosa intende il liutaio coreano quando dice che uno strumento fatto a mano «deve ancora cominciare a suonare»?", ["Il suo suono matura con il tempo e con l'uso.", "Appena finito, non produce alcun suono.", "Ha bisogno di essere riparato spesso.", "Suonerà sempre peggio di uno strumento di fabbrica."], "Kalimat berikutnya menjelaskannya: 'Migliora con gli anni, con chi lo suona.' Instrumen buatan tangan makin bagus seiring waktu dan pemakaian."],
  ]),
  // Menengah
  ...choose(RADIO, 2, { audio: PETALOSO }, [
    ["Come reagì inizialmente la maestra alla parola «petaloso»?", ["La considerò un errore, ma scrisse all'Accademia per avere un parere.", "La corresse duramente e punì l'alunno.", "La propose subito per il dizionario.", "Finse di non averla notata."], "Guru menandainya sebagai kesalahan 'con una nota gentile', lalu menulis surat ke Accademia della Crusca."],
    ["Che cosa spiegò l'Accademia della Crusca?", ["La parola era ben formata e avrebbe potuto affermarsi con l'uso.", "La parola era sbagliata e andava evitata.", "La parola era stata ufficialmente approvata.", "La parola esisteva già nell'italiano antico."], "Kata itu dibentuk dengan benar (seperti peloso, coraggioso) dan bisa masuk kamus 'se molti avessero cominciato a usarla'. Klaim 'disetujui resmi' adalah salah tafsir koran."],
    ["Quale errore commisero, secondo il conduttore, diversi giornali?", ["Attribuirono alla Crusca un potere di approvazione che non ha.", "Sbagliarono il nome del bambino.", "Scrissero che la parola era un errore.", "Non diedero alcuna notizia della vicenda."], "'La Crusca non approva e non boccia le parole.' Kata baru masuk kamus karena penyusun kamus mencatat pemakaiannya yang stabil."],
    ["Che cosa osserva il conduttore sulla sorte attuale della parola?", ["È registrata soprattutto come esempio di come nascono le parole.", "È diventata di uso comune nella botanica.", "È stata cancellata da tutti i dizionari.", "Si usa ormai solo nel dialetto ferrarese."], "Kata itu ada di beberapa kamus, 'quasi sempre accompagnato dalla sua storia': lebih menjadi contoh lahirnya kata daripada kata untuk bunga."],
  ]),
  // Mahir
  ...choose(RADIO, 3, { audio: CENTENARI }, [
    ["Qual è il tono prevalente del commento?", ["ironico, con una critica alla ritualità delle celebrazioni", "entusiasta verso le iniziative culturali", "neutrale e puramente informativo", "nostalgico verso gli anniversari del passato"], "Daftar ritual (komite, prangko, konferensi yang pembicaranya saling mengutip) disajikan dengan sindiran. Kritiknya: semua dilakukan 'tranne… leggerlo'."],
    ["Che cosa intende il commentatore con «ricostruito con ampia libertà filologica»?", ["Il piatto è ricostruito in modo poco fedele, nonostante la pretesa di autenticità storica.", "La ricetta è stata trovata in un manoscritto originale.", "Alcuni filologi hanno collaborato con il ristorante.", "Il piatto viene offerto gratuitamente agli studiosi."], "Filologi menuntut ketepatan pada sumber. 'Ampia libertà filologica' adalah ironi: rekonstruksinya bebas sekali, jadi tidak setia."],
    ["Che cosa suggerisce la battuta finale sul comitato?", ["Le celebrazioni dipendono più dalle ricorrenze e dai finanziamenti che dal valore dell'autore.", "I comitati nazionali sono formati da lettori appassionati.", "Gli autori senza anniversario sono meno importanti.", "Il commentatore vorrebbe presiedere un comitato."], "Merayakan pengarang 'in un anno qualsiasi' tidak akan didanai siapa pun. Sindirannya: perayaan digerakkan tanggal peringatan dan dana, bukan oleh mutu karya."],
  ]),
];

// ================= LETTURA: SAGGI E TESTI SPECIALISTICI =================

const PAESAGGIO =
  "IL PAESAGGIO COME DOCUMENTO\nSi è soliti contrapporre la natura all'opera dell'uomo, come se la prima fosse ciò che resta là dove la seconda non è ancora arrivata. Ben pochi paesaggi italiani, tuttavia, si lasciano descrivere in questi termini. Le colline toscane con i loro filari di cipressi, i terrazzamenti delle Cinque Terre, le risaie della pianura vercellese sono il risultato di secoli di lavoro, di bonifiche, di scelte economiche e perfino di conflitti sociali. Già a metà del Novecento uno storico dell'agricoltura proponeva di leggere il paesaggio agrario come un documento, al pari di un archivio: chi sa interpretarlo vi trova le tracce dei sistemi di proprietà, delle tecniche di coltivazione, dei rapporti tra città e campagna. Questa prospettiva ha una conseguenza che va oltre l'interesse storico. Se il paesaggio è un prodotto culturale, tutelarlo non può significare congelarlo, impedendo ogni trasformazione: significherebbe trattare come natura immobile ciò che è nato dal cambiamento. Significa piuttosto governare il cambiamento, distinguendo le trasformazioni che proseguono una storia da quelle che la cancellano. Quando i terrazzamenti vengono abbandonati, del resto, non torna la natura incontaminata, ma la frana.";

const NARRATIVA =
  "MEDICINA NARRATIVA: OLTRE L'ANEDDOTO\nCon l'espressione «medicina narrativa» si indica un insieme di pratiche cliniche che attribuiscono valore al racconto della malattia fatto dal paziente, dai familiari e dagli stessi operatori sanitari. Il presupposto è che la malattia non coincida con la patologia: alla dimensione biologica, oggetto della diagnosi, si accompagna un vissuto soggettivo che condiziona l'aderenza alle terapie, la percezione del dolore, la relazione di cura. Raccogliere questi racconti in modo sistematico, attraverso colloqui strutturati o diari, consentirebbe di individuare bisogni che i parametri clinici non rilevano. Sarebbe tuttavia improprio presentare la medicina narrativa come un'alternativa alla medicina basata sulle prove di efficacia. Gran parte dei suoi sostenitori la concepisce, al contrario, come un'integrazione: il racconto non sostituisce l'esame, ma ne orienta l'interpretazione e la comunicazione. Restano aperte questioni metodologiche non trascurabili. Come valutare l'efficacia di un intervento il cui oggetto è, per definizione, soggettivo? E come evitare che l'ascolto, in reparti cronicamente a corto di personale, si riduca a un adempimento formale, l'ennesimo modulo da compilare?";

const COMPROMESSO =
  "ELOGIO DEL COMPROMESSO\nNel lessico politico contemporaneo poche parole godono di cattiva fama quanto «compromesso». Lo si associa alla rinuncia, alla mediocrità, quando non alla complicità, e non a caso la lingua conosce il verbo «compromettersi», che indica il macchiarsi di qualcosa di poco onorevole. Eppure conviene distinguere. Il compromesso, nella sua accezione propria, è l'accordo con cui due parti rinunciano ciascuna a una porzione delle proprie pretese pur di raggiungere un risultato comune; presuppone, dunque, che entrambe riconoscano nell'altra un interlocutore legittimo. La compromissione, invece, è la rinuncia ai propri principi in cambio di un vantaggio, ed è tanto più insidiosa quanto più si traveste da realismo. Confondere i due concetti produce un effetto paradossale: chi rifiuta per principio ogni compromesso si crede intransigente e finisce, non di rado, per lasciare il campo a chi non si fa scrupolo di compromettersi. Una democrazia, del resto, non è che un'istituzionalizzazione del compromesso: le sue procedure servono a rendere tollerabile, per chi perde, la vittoria altrui. Ciò non significa che ogni compromesso sia virtuoso. Esistono questioni su cui transigere equivale a tradire, e il vero esercizio di giudizio consiste proprio nel riconoscerle, senza estenderne arbitrariamente il numero fino a farne un alibi per l'immobilità.";

const saggi: Question[] = [
  // Dasar
  ...choose(SAGGI, 1, { passage: PAESAGGIO }, [
    ["Quale idea comune l'autore mette in discussione?", ["che il paesaggio sia natura separata dall'intervento umano", "che l'Italia abbia paesaggi molto vari", "che l'agricoltura italiana abbia una lunga storia", "che le colline toscane siano famose nel mondo"], "Kalimat pembuka menyebut kebiasaan memisahkan alam dari karya manusia, lalu 'ben pochi paesaggi italiani… si lasciano descrivere in questi termini'."],
    ["Che cosa significa leggere il paesaggio «come un documento»?", ["Ricavarne informazioni sulla storia economica e sociale di un territorio.", "Studiare i documenti d'archivio che descrivono il paesaggio.", "Fotografarlo per conservarne la memoria.", "Descriverlo in un testo letterario."], "Seperti arsip, bentang alam menyimpan 'le tracce dei sistemi di proprietà, delle tecniche di coltivazione, dei rapporti tra città e campagna'. Yang dibaca adalah lanskapnya sendiri, bukan dokumen tentangnya."],
    ["Che cosa vuole dimostrare la frase finale sui terrazzamenti?", ["Che l'abbandono non restituisce una natura intatta, ma produce degrado.", "Che i terrazzamenti sono pericolosi e andrebbero eliminati.", "Che la natura incontaminata è sempre preferibile.", "Che le frane sono rare nelle Cinque Terre."], "Kalau terasering ditinggalkan, yang datang bukan 'la natura incontaminata, ma la frana' (longsor). Ini mendukung gagasan bahwa melindungi lanskap berarti mengelola perubahan."],
  ]),
  // Menengah
  ...choose(SAGGI, 2, { passage: NARRATIVA }, [
    ["Su quale distinzione si fonda la medicina narrativa?", ["tra la patologia come fatto biologico e il vissuto soggettivo della malattia", "tra il lavoro dei medici e quello degli infermieri", "tra malattie acute e malattie croniche", "tra diagnosi e terapia farmacologica"], "Premisnya: 'la malattia non coincide con la patologia'. Di samping dimensi biologis ada 'un vissuto soggettivo', yaitu pengalaman batin pasien."],
    ["Che rapporto ha la medicina narrativa con la medicina basata sulle prove, secondo il testo?", ["La integra, orientando interpretazione e comunicazione, senza sostituirla.", "Ne è un'alternativa più umana e completa.", "La rifiuta perché la considera troppo tecnica.", "Ne è una branca nata per ridurre i costi."], "Menyebutnya alternatif 'sarebbe improprio'. Para pendukungnya melihatnya sebagai 'un'integrazione': cerita tidak menggantikan pemeriksaan, tetapi mengarahkan tafsir dan komunikasinya."],
    ["Perché l'autore usa il condizionale in «consentirebbe di individuare bisogni»?", ["Per presentare un vantaggio attribuito alla pratica senza darlo per dimostrato.", "Perché descrive un fatto avvenuto nel passato.", "Per rivolgere un invito cortese ai medici.", "Perché la frase dipende da un verbo di desiderio."], "Condizionale dalam teks ilmiah dipakai untuk menjaga jarak: manfaat itu diklaim, belum terbukti. Ini sejalan dengan 'questioni metodologiche' yang ia sebut sesudahnya."],
    ["Quale rischio indica l'ultima domanda del testo?", ["Che l'ascolto diventi una formalità burocratica per mancanza di personale.", "Che i pazienti rifiutino di raccontare la propria storia.", "Che i diari sostituiscano gli esami clinici.", "Che i medici dedichino troppo tempo ai pazienti."], "Di bangsal yang selalu kekurangan staf, mendengarkan pasien bisa menjadi 'un adempimento formale, l'ennesimo modulo da compilare', sekadar formulir tambahan."],
  ]),
  // Mahir
  ...choose(SAGGI, 3, { passage: COMPROMESSO }, [
    ["Quale distinzione è centrale nel testo?", ["tra compromesso come accordo fra interlocutori legittimi e compromissione come rinuncia ai principi", "tra politica nazionale e politica locale", "tra democrazia diretta e democrazia rappresentativa", "tra realismo e idealismo nella filosofia antica"], "Compromesso: kedua pihak melepas sebagian tuntutan dan saling mengakui sebagai lawan bicara yang sah. Compromissione: menjual prinsip demi keuntungan, sering 'travestita da realismo'."],
    ["Quale «effetto paradossale» descrive l'autore?", ["Chi rifiuta ogni compromesso può favorire, di fatto, chi è pronto a compromettersi.", "Chi accetta i compromessi diventa intransigente.", "Le democrazie finiscono per rifiutare i compromessi.", "Il realismo politico coincide sempre con la virtù."], "Orang yang menolak segala kompromi merasa teguh, tetapi 'finisce… per lasciare il campo a chi non si fa scrupolo di compromettersi'."],
    ["Che cosa intende l'autore nell'ultima frase?", ["Bisogna saper riconoscere le questioni non negoziabili, senza farne un pretesto per non decidere.", "Ogni compromesso è, in fondo, un tradimento.", "Non esiste alcuna questione su cui sia impossibile transigere.", "L'immobilità è preferibile a un cattivo accordo."], "Ada soal yang tidak bisa ditawar, tetapi jumlahnya tidak boleh diperluas sampai menjadi 'un alibi per l'immobilità'. Jadi intinya kemampuan menimbang, bukan menolak atau menerima semuanya."],
  ]),
];

// ================= LETTURA: TESTI LETTERARI =================

const QUANTO_BASTA =
  "Il quaderno delle ricette di nonna Ada era una delusione per chiunque cercasse delle istruzioni. Accanto agli ingredienti non c'erano grammi né cucchiai, ma soltanto due lettere ripetute con ostinazione: q.b., quanto basta. Farina q.b., zucchero q.b., perfino «uova q.b.», il che, per una torta, mi sembrava un'imprudenza. Quando, ragazzina, le chiedevo quanto fosse quel quanto, lei alzava le spalle e diceva che l'avrei capito impastando. Ho impiegato vent'anni e un numero imprecisato di torte crollate per capire che non mi stava nascondendo nulla. Il segreto non era nel quaderno, ma nelle sue mani, che sapevano riconoscere al tatto il momento in cui l'impasto smetteva di attaccarsi alle dita. Oggi il quaderno è sul mio tavolo di cucina. Non l'ho mai completato con le dosi esatte, anche se ormai le conosco. Mi sembrerebbe di correggerla.";

const TESTAMENTO =
  "Lo zio Ettore aveva passato la vita a ripetere che i soldi non fanno la felicità, e a dimostrarlo con l'esempio, visto che ne aveva moltissimi e non era mai sembrato felice. Alla lettura del testamento, nello studio del notaio, eravamo in undici, cioè più di quanti lo avessero visitato negli ultimi dieci anni messi insieme. Mia cugina Lavinia, che lo chiamava «il mio zio preferito» da quando aveva saputo dell'esistenza di un terreno edificabile, sedeva in prima fila con un fazzoletto pronto all'uso. Il notaio lesse con voce piatta. La villa andava a un istituto per ciechi, il terreno a un'associazione di ornitologi, le azioni a una fondazione per la ricerca sulle malattie rare. A noi nipoti, in parti uguali, lasciava «la sua biblioteca, nella speranza che venga finalmente aperta». Lavinia ripose il fazzoletto, intatto. Io, che dello zio avevo ricordi confusi ma non sgradevoli, fui l'unico a scoppiare a ridere, e credo che lui, ovunque fosse, me ne sarebbe stato grato.";

const TRIESTE =
  "Esistono città che si visitano e città che si attraversano, e Trieste appartiene, ostinatamente, a una terza categoria: quella delle città in cui si resta senza aver mai deciso di restare. Sta sul bordo della carta geografica come una parola in fondo alla riga, che non sa se andare a capo. Nel giro di un secolo ha cambiato bandiera più volte, senza che i caffè della piazza cambiassero tazzine; e i suoi abitanti, quando parlano della città, usano un plurale che non è mai del tutto inclusivo, come se ciascuno sospettasse che gli altri vi abitino con qualche titolo in meno. Il vento che scende dal Carso non spazza via niente: solleva, rimescola, deposita altrove. Così fa la città con le lingue, con le memorie, con i rancori, che non dimentica e non sistema, ma tiene in un ordine tutto suo, come una vecchia signora che non butta via le lettere e non le rilegge mai.";

const letterari: Question[] = [
  // Dasar
  ...choose(LETTERARI, 1, { passage: QUANTO_BASTA }, [
    ["Perché il quaderno della nonna era «una delusione»?", ["Non indicava le quantità precise degli ingredienti.", "Le ricette erano scritte in dialetto.", "Mancavano molte pagine.", "Conteneva soltanto ricette di torte."], "Tidak ada gram atau sendok, hanya 'q.b.' (quanto basta, secukupnya). Bagi yang mencari petunjuk pasti, itu mengecewakan."],
    ["Che cosa ha capito la narratrice dopo molti anni?", ["Le dosi dipendevano da un'esperienza pratica che non si poteva mettere per iscritto.", "La nonna le aveva nascosto di proposito i suoi segreti.", "Le ricette del quaderno erano sbagliate.", "Le torte riescono solo con le dosi esatte."], "'Non mi stava nascondendo nulla': rahasianya ada di tangan nenek yang mengenali adonan lewat sentuhan, pengetahuan yang tidak bisa ditulis."],
    ["Perché la narratrice non ha aggiunto le dosi esatte al quaderno?", ["Le sembrerebbe di mancare di rispetto al modo di cucinare della nonna.", "Non conosce ancora le dosi giuste.", "Ha smarrito il quaderno da tempo.", "Vuole che i suoi figli imparino dagli errori."], "Ia sudah tahu takarannya, tetapi 'mi sembrerebbe di correggerla'. Menambahkan angka terasa seperti mengoreksi neneknya."],
  ]),
  // Menengah
  ...choose(LETTERARI, 2, { passage: TESTAMENTO }, [
    ["Che cosa suggerisce il narratore con l'osservazione sui «soldi che non fanno la felicità»?", ["Lo zio, ricco e infelice, ne era una conferma involontaria e un po' comica.", "Lo zio era povero ma felice.", "Lo zio disprezzava chi lavorava.", "Il narratore è convinto che i soldi facciano la felicità."], "Paman membuktikan pepatahnya 'con l'esempio': sangat kaya tetapi tidak pernah tampak bahagia. Ironinya halus dan lucu."],
    ["Che cosa rivela l'osservazione sul numero dei presenti alla lettura del testamento?", ["Molti parenti si interessavano allo zio solo in vista dell'eredità.", "La famiglia era molto unita intorno allo zio.", "Lo zio riceveva molte visite negli ultimi anni.", "Il notaio aveva invitato persone sconosciute."], "Yang hadir sebelas orang, 'più di quanti lo avessero visitato negli ultimi dieci anni'. Mereka datang demi warisan."],
    ["Perché il fazzoletto di Lavinia resta «intatto»?", ["La sua commozione era di circostanza e svanisce quando capisce di non ereditare nulla di valore.", "Lavinia aveva dimenticato il fazzoletto a casa.", "Il fazzoletto era un regalo dello zio da conservare.", "Lavinia piange senza usare il fazzoletto."], "Saputangan itu disiapkan 'pronto all'uso', lalu disimpan lagi tanpa terpakai setelah tanah warisan jatuh ke perkumpulan pengamat burung. Tangisnya hanya untuk pertunjukan."],
    ["Che significato ha il lascito della biblioteca «nella speranza che venga finalmente aperta»?", ["È una frecciata ironica ai nipoti, giudicati poco interessati alla cultura.", "Indica che la biblioteca era chiusa a chiave da anni.", "Lo zio voleva che i nipoti vendessero i libri.", "La biblioteca era un luogo pubblico della città."], "'Akhirnya dibuka' maksudnya buku-bukunya akhirnya dibaca. Ini sindiran terakhir sang paman, dan narator yang tertawa menangkap leluconnya."],
  ]),
  // Mahir
  ...choose(LETTERARI, 3, { passage: TRIESTE }, [
    ["Che cosa suggerisce l'immagine della «parola in fondo alla riga, che non sa se andare a capo»?", ["La condizione di confine e di incertezza della città.", "La difficoltà della lingua parlata a Trieste.", "La posizione centrale di Trieste in Italia.", "Il carattere moderno e dinamico della città."], "Trieste ada 'sul bordo della carta geografica', seperti kata di ujung baris yang ragu pindah ke baris berikutnya: kota perbatasan yang identitasnya menggantung."],
    ["Che cosa indica il fatto che i caffè non abbiano «cambiato tazzine»?", ["La continuità della vita quotidiana nonostante i mutamenti politici.", "La povertà dei caffè triestini.", "Il rifiuto dei triestini di bere caffè straniero.", "Il cambiamento delle abitudini dopo ogni guerra."], "Bendera negara berganti beberapa kali, tetapi cangkir kafe tetap sama. Kehidupan sehari-hari berjalan terus melewati pergantian kekuasaan."],
    ["Che cosa accomuna la città alla «vecchia signora» dell'ultima immagine?", ["Conserva il proprio passato senza risolverlo né cancellarlo.", "Dimentica facilmente ciò che le è accaduto.", "Rilegge continuamente la propria storia.", "Vive isolata dal resto del mondo."], "Seperti perempuan tua yang 'non butta via le lettere e non le rilegge mai', kota itu menyimpan bahasa, kenangan, dan dendam: tidak dilupakan, tidak pula diselesaikan."],
  ]),
];

// ================= LETTURA: CONFRONTO TRA TESTI =================

const SETTIMANA =
  "TESTO A\nLe sperimentazioni della settimana lavorativa di quattro giorni, a parità di stipendio, hanno dato risultati incoraggianti: in molte delle aziende coinvolte la produttività è rimasta stabile, mentre sono diminuite le assenze per malattia e le dimissioni. Lavorare meno ore, ma con maggiore concentrazione, sembra convenire tanto ai dipendenti quanto alle imprese.\n\nTESTO B\nNessuno contesta i dati raccolti, ma occorre leggerli con cautela. Le aziende che hanno aderito alle sperimentazioni lo hanno fatto volontariamente, e si tratta in prevalenza di uffici e servizi digitali. Difficile immaginare lo stesso modello in un ospedale, in una scuola o in una catena di montaggio, dove ridurre l'orario significa, semplicemente, assumere altro personale.";

const LUPO =
  "TESTO A (una biologa)\nIl ritorno del lupo sulle Alpi e sull'Appennino è uno dei successi più significativi della conservazione in Europa. Il lupo non è stato reintrodotto: è tornato da solo, grazie alla tutela legale e allo spopolamento delle montagne, che ha restituito spazio a cervi e caprioli, le sue prede naturali. Gli attacchi al bestiame esistono, ma si riducono drasticamente dove si adottano recinzioni elettrificate e cani da guardiania, misure che le amministrazioni dovrebbero finanziare in modo stabile.\n\nTESTO B (un allevatore)\nChi scrive del lupo dalla città dimentica spesso che le recinzioni costano, vanno spostate di continuo e non funzionano su pascoli ripidi e vasti. I rimborsi per i capi uccisi arrivano dopo mesi, e non compensano il tempo perso né lo stress degli animali sopravvissuti. Non chiedo di sterminare il lupo, che ha diritto di esistere quanto me; chiedo che chi vive in montagna non sia lasciato solo a pagare il prezzo di una conquista celebrata da tutti.";

const TRAVIATA =
  "RECENSIONE A\nAmbientare «La traviata» in uno studio televisivo, con Violetta trasformata in conduttrice di un talk show e il coro in pubblico pagato per applaudire, poteva sembrare una provocazione gratuita. Si rivela invece un'intuizione felice: la società che consuma e poi scarta la protagonista non è mai sembrata così vicina a noi. Qualche forzatura c'è, ma lo spettacolo costringe a riascoltare un'opera che credevamo di conoscere a memoria.\n\nRECENSIONE B\nFinalmente qualcuno ha avuto il coraggio di liberarci dalla noiosa Parigi dell'Ottocento. Del resto, che bisogno c'è di carrozze e salotti, quando si può avere un bel bancone da talk show? Peccato solo per la musica di Verdi, che si ostina a raccontare un'altra storia e che, a tratti, sembra quasi chiedere scusa per il disturbo. Il pubblico, comunque, ha applaudito con convinzione: almeno quello in sala, non pagato.";

const confronto: Question[] = [
  // Dasar
  ...choose(CONFRONTO, 1, { passage: SETTIMANA }, [
    ["Su che cosa concordano i due testi?", ["Sui risultati positivi osservati nelle aziende che hanno sperimentato la settimana corta.", "Sull'opportunità di estendere subito il modello a tutti i settori.", "Sul calo della produttività nelle aziende coinvolte.", "Sulla necessità di ridurre gli stipendi."], "Teks B membuka dengan 'nessuno contesta i dati raccolti'. Jadi keduanya menerima hasil positif uji coba; bedanya ada pada cara menafsirkannya."],
    ["Quale limite delle sperimentazioni evidenzia il testo B?", ["Le aziende vi hanno partecipato volontariamente e appartengono soprattutto ad alcuni settori.", "I dati raccolti erano stati falsificati.", "I dipendenti si sono ammalati più spesso.", "Le sperimentazioni sono durate troppo poco."], "Pesertanya sukarela dan kebanyakan kantor serta layanan digital, jadi hasilnya belum tentu berlaku untuk rumah sakit, sekolah, atau pabrik."],
    ["Quale conclusione è compatibile con entrambi i testi?", ["La settimana corta funziona in alcuni contesti, ma la sua estensione generale resta da verificare.", "La settimana corta è un fallimento in ogni settore.", "La settimana corta conviene soprattutto agli ospedali.", "La settimana corta riduce sempre i costi delle imprese."], "A melaporkan keberhasilan di perusahaan peserta; B tidak membantahnya, hanya meragukan penerapannya di semua sektor. Pilihan lain bertentangan dengan salah satu teks."],
  ]),
  // Menengah
  ...choose(CONFRONTO, 2, { passage: LUPO }, [
    ["Secondo il testo A, come è tornato il lupo?", ["spontaneamente, favorito dalla tutela legale e dall'aumento delle prede", "grazie a un programma di reintroduzione", "grazie all'aumento del bestiame nei pascoli", "attraverso l'importazione di esemplari dall'estero"], "'Il lupo non è stato reintrodotto: è tornato da solo', berkat perlindungan hukum dan pegunungan yang sepi sehingga rusa dan kijang bertambah."],
    ["Quale misura proposta nel testo A viene messa in dubbio nel testo B?", ["le recinzioni elettrificate", "la tutela legale del lupo", "lo sterminio dei lupi", "lo spopolamento delle montagne"], "A menyebut pagar listrik efektif; B membalas bahwa pagar itu mahal, harus terus dipindah, dan tidak berfungsi di padang yang curam dan luas."],
    ["Qual è la richiesta principale dell'allevatore?", ["Che i costi della convivenza con il lupo non ricadano solo su chi vive in montagna.", "Che il lupo venga eliminato dalle Alpi.", "Che i rimborsi per i capi uccisi vengano aboliti.", "Che i biologi smettano di occuparsi del lupo."], "'Non chiedo di sterminare il lupo'. Ia meminta agar warga pegunungan tidak menanggung sendiri harga 'di una conquista celebrata da tutti'."],
    ["Su quale punto i due autori sono, in fondo, vicini?", ["Entrambi accettano la presenza del lupo e chiedono un sostegno pubblico per gli allevatori.", "Entrambi considerano inutili le recinzioni.", "Entrambi vorrebbero ridurre il numero dei lupi.", "Entrambi criticano lo spopolamento delle montagne."], "A ingin pemerintah mendanai langkah pencegahan secara tetap; B mengakui hak serigala untuk hidup dan meminta tidak dibiarkan sendirian. Dukungan publik adalah titik temu mereka."],
  ]),
  // Mahir
  ...choose(CONFRONTO, 3, { passage: TRAVIATA }, [
    ["Quale procedimento usa prevalentemente l'autore della recensione B?", ["l'ironia, affermando il contrario di ciò che pensa", "la descrizione tecnica della partitura", "il confronto tra diverse edizioni dell'opera", "l'elogio sincero della scenografia"], "'Finalmente qualcuno ha avuto il coraggio…' dan 'un bel bancone da talk show' adalah pujian palsu (antifrasi). Sebenarnya ia mengejek pilihan sutradara."],
    ["Che cosa vuol dire la recensione B quando afferma che la musica di Verdi «sembra quasi chiedere scusa per il disturbo»?", ["La musica contraddice l'ambientazione scelta dal regista, che le resta estranea.", "L'orchestra ha suonato a un volume troppo basso.", "Verdi aveva composto l'opera pensando alla televisione.", "Il pubblico ha disturbato l'esecuzione."], "Musik Verdi 'si ostina a raccontare un'altra storia': musik dan latar panggung tidak cocok, seolah musiknya tamu yang mengganggu di pertunjukan sendiri."],
    ["Su quale aspetto dello spettacolo le due recensioni danno giudizi opposti?", ["l'efficacia dell'ambientazione televisiva", "la qualità musicale della partitura di Verdi", "la reazione del pubblico in sala", "la durata complessiva dello spettacolo"], "A menilai latar studio TV sebagai 'un'intuizione felice'; B mengejeknya. Tidak ada yang mencela mutu musik Verdi, reaksi penonton hanya disebut B, dan durasi tidak dibahas."],
  ]),
];

// ================= STRUTTURE: COSTRUTTI COMPLESSI =================

const forme: Question[] = [
  // Dasar
  forma(1, "Non che il progetto ___ privo di meriti, ma i costi sono decisamente eccessivi.", ["sia", "è", "sarà", "fosse stato"], "'Non che' (bukan berarti) selalu diikuti congiuntivo. Kalimat utama di masa kini, jadi congiuntivo presente 'sia'. 'Fosse stato' merujuk masa lampau yang tidak cocok dengan 'sono'."),
  forma(1, "Checché ne ___ i critici, il film ha avuto un successo straordinario.", ["dicano", "dicono", "diranno", "direbbero"], "'Checché' (apa pun yang) adalah penghubung konsesif yang menuntut congiuntivo: checché ne dicano. Indikatif dan condizionale tidak dipakai di sini."),
  formaGap(
    1,
    "Quando il messaggero [0] la notizia, il re [1] a lungo; poi, senza dire una parola, [2] di convocare il consiglio.",
    [
      ["ebbe recato", "avesse recato", "avrebbe recato"],
      ["tacque", "tacé", "tacesse"],
      ["decise", "decidé", "decidesse"],
    ],
    "Setelah 'quando' dengan kalimat utama passato remoto, peristiwa yang selesai tepat sebelumnya memakai trapassato remoto: ebbe recato. Tacere dan decidere punya passato remoto tak beraturan: tacque, decise.",
  ),
  // Menengah
  forma(2, "Ove ___ necessario, la commissione potrà richiedere ulteriore documentazione.", ["fosse", "è", "sarà", "sarebbe"], "'Ove' dalam ragam resmi dan hukum berarti 'jika' dan diikuti congiuntivo (ove fosse / ove sia necessario). Indikatif dan condizionale salah di sini."),
  forma(2, "In casi del genere ci si è sempre ___ di aver taciuto.", ["pentiti", "pentito", "pentita", "pentendo"], "Kata kerja refleksif dengan si impersonale menjadi 'ci si'. Di kala majemuk, participionya jamak maskulin: ci si è pentiti, walau kata kerjanya tunggal."),
  formaGap(
    2,
    "Ieri Luca mi ha detto: «Domani passo a prendere il libro che ti ho prestato». Oggi lo racconto così: mi disse che il giorno [0] [1] a prendere il libro che mi [2] prestato.",
    [
      ["dopo", "prima", "stesso"],
      ["sarebbe passato", "passerà", "passasse"],
      ["aveva", "avrebbe", "avesse"],
    ],
    "Dalam kalimat tak langsung dengan 'disse' (lampau): domani → il giorno dopo; masa depan dari sudut pandang lampau → condizionale passato (sarebbe passato); 'ho prestato' → trapassato prossimo (aveva prestato).",
  ),
  forma(2, "Dovesse ___ il maltempo, la cerimonia si terrà al chiuso.", ["persistere", "persistendo", "persistito", "persista"], "'Dovesse + infinito' di awal kalimat sama dengan 'se dovesse persistere': syarat yang kemungkinannya kecil. Setelah 'dovesse' selalu infinitif."),
  // Mahir
  forma(3, "Gli studiosi negano che il manoscritto ___ autografo, sebbene la grafia ___ a quella dell'autore.", ["sia / somigli", "è / somiglia", "fosse / somigliava", "sia / somiglia"], "'Negare che' dan 'sebbene' sama-sama menuntut congiuntivo. Kalimat utama di masa kini, jadi congiuntivo presente untuk keduanya: sia, somigli. 'Sia / somiglia' salah karena sebbene + indikatif."),
  forma(3, "Fosse stato per me, ___ la proposta senza pensarci due volte.", ["avrei accettato", "avessi accettato", "avrò accettato", "ebbi accettato"], "'Fosse stato per me' adalah syarat lampau tanpa 'se' (= se fosse dipeso da me). Akibat di masa lampau memakai condizionale passato: avrei accettato."),
  formaGap(
    3,
    "Il trattato, la [0] prima edizione risale al 1842, fu ristampato più volte. Gli esemplari [1] disponiamo presentano varianti [2] gli studiosi non hanno ancora trovato una spiegazione convincente.",
    [
      ["cui", "sua", "quale"],
      ["di cui", "che", "dei cui"],
      ["per le quali", "le quali", "che"],
    ],
    "'La cui prima edizione' = yang edisi pertamanya (cui di antara artikel dan kata benda). 'Disporre di' → di cui. 'Trovare una spiegazione per qualcosa' → per le quali; 'che' dan 'le quali' tanpa preposisi tidak gramatikal.",
  ),
];

// ================= STRUTTURE: LESSICO, PARONIMI E MODI DI DIRE =================

const lessico: Question[] = [
  // Dasar
  parola(1, "Il nuovo direttore è una persona molto ___: tratta tutti con rispetto e un'attenzione quasi cerimoniosa.", ["deferente", "differente", "diffidente", "indifferente"], "Paronim: deferente = penuh hormat dan sopan. Differente = berbeda, diffidente = curiga, indifferente = acuh. Hanya 'deferente' cocok dengan 'rispetto… cerimoniosa'."),
  parola(1, "L'alluvione ha causato danni ___, stimati in diversi milioni di euro.", ["ingenti", "indigenti", "incipienti", "indulgenti"], "Ingente = sangat besar (danni ingenti, somme ingenti). Indigente = miskin papa, incipiente = baru mulai, indulgente = pemaaf."),
  parola(1, "«Essere un Carneade» significa:", ["essere una persona sconosciuta ai più", "essere un grande filosofo", "essere molto avaro", "essere un oratore brillante"], "Dari I promessi sposi karya Manzoni: Don Abbondio membaca nama filsuf Carneade dan bertanya 'Carneade! Chi era costui?'. Sejak itu 'un Carneade' berarti orang yang tidak dikenal."),
  // Menengah
  parola(2, "Il governo ha ___ le misure d'emergenza per altri sei mesi, suscitando polemiche.", ["prorogato", "derogato", "surrogato", "abrogato"], "Prorogare = memperpanjang masa berlaku. Derogare = menyimpang dari aturan, surrogare = menggantikan, abrogare = mencabut. 'Per altri sei mesi' hanya cocok dengan prorogare."),
  parola(2, "Una «vittoria di Pirro» è:", ["un successo ottenuto a un prezzo così alto da equivalere quasi a una sconfitta", "una vittoria ottenuta con l'inganno", "una vittoria inattesa di chi era sfavorito", "una vittoria festeggiata prima del tempo"], "Pirro, raja Epirus, mengalahkan Romawi tetapi kehilangan begitu banyak pasukan sehingga kemenangan itu hampir sama dengan kekalahan."),
  parola(2, "In quale frase il verbo «perpetrare» è usato correttamente?", ["Il delitto fu perpetrato di notte, senza testimoni.", "La tradizione è stata perpetrata per secoli.", "Vogliamo perpetrare la memoria dei caduti.", "Il monumento perpetra il ricordo dell'eroe."], "Perpetrare = melakukan kejahatan (perpetrare un delitto, una frode). Untuk tradisi dan kenangan yang dilestarikan dipakai paronimnya, perpetuare."),
  parola(2, "Quale aggettivo rende meglio «pervicace» in «una pervicace resistenza al cambiamento»?", ["ostinata", "coraggiosa", "silenziosa", "momentanea"], "Pervicace = keras kepala, bertahan pada sikap yang keliru, dengan konotasi negatif. 'Coraggiosa' bernada positif dan maknanya lain."),
  // Mahir
  parola(3, "L'aggettivo «gattopardesco», riferito a una riforma, indica che essa:", ["cambia tutto in apparenza perché nulla cambi davvero", "è stata imposta con la forza", "favorisce soprattutto i più poveri", "è stata ideata da un aristocratico"], "Dari novel Il Gattopardo (Tomasi di Lampedusa): tokoh Tancredi berkata segalanya harus berubah supaya semuanya tetap sama. 'Gattopardesco' = perubahan semu yang menjaga keadaan lama."),
  parola(3, "«Passare sotto le forche caudine» significa:", ["subire un'umiliazione inevitabile", "sfuggire a un grave pericolo", "essere condannati a morte", "vincere grazie all'astuzia"], "Pada 321 SM pasukan Romawi yang kalah di celah Caudium dipaksa lewat di bawah kuk tombak, tanda penghinaan. Kini berarti terpaksa menerima kondisi yang memalukan."),
  parola(3, "Nella frase «Le sue parole hanno ingenerato un equivoco», «ingenerare» può essere sostituito da:", ["far nascere", "chiarire", "ingigantire", "evitare"], "Ingenerare = menimbulkan, melahirkan (ingenerare un dubbio, un equivoco). 'Ingigantire' (membesar-besarkan) mirip bunyinya tetapi lain artinya."),
];

// ================= STRUTTURE: REGISTRO E STILE =================

const stili: Question[] = [
  // Dasar
  stile(1, "Quale frase appartiene allo stile burocratico-amministrativo?", ["Si comunica che codesto Ufficio provvederà all'evasione della pratica entro trenta giorni.", "Ti faccio sapere che sistemiamo la pratica entro un mese.", "La pratica, finalmente libera, prese il volo come un uccello.", "In media la pratica richiede trenta giorni (n = 120; DS = 4,2)."], "Ciri birokrasi: 'si comunica che', 'codesto Ufficio', 'provvedere all'evasione della pratica' (= menyelesaikan berkas). Pilihan lain bergaya lisan, sastra, dan ilmiah."),
  stile(1, "Quale titolo rispetta lo stile nominale tipico della stampa italiana?", ["Sanità, stop ai ticket per gli over 65", "Il governo ha deciso che gli anziani non pagheranno più il ticket", "Ma voi lo sapevate che i ticket spariscono?", "Si informano i cittadini dell'abolizione del ticket"], "Judul koran Italia sering tanpa kata kerja: topik, koma, lalu frasa nomina ('stop ai ticket'). Pilihan lain berupa kalimat lengkap, gaya lisan, atau gaya pengumuman."),
  stile(1, "Quale termine è un eufemismo tipico del linguaggio aziendale per indicare i lavoratori da licenziare?", ["esuberi", "assunzioni", "promozioni", "trasferte"], "'Esuberi' (kelebihan tenaga kerja) adalah eufemisme untuk karyawan yang akan diberhentikan. Tiga kata lain bermakna netral atau positif dan tidak menutupi apa pun."),
  // Menengah
  stile(2, "Quale riformulazione rende in registro accademico, con la dovuta cautela, la frase «Questo studio dimostra che i social rendono depressi i ragazzi»?", ["I risultati suggeriscono un'associazione tra uso intensivo dei social e sintomi depressivi negli adolescenti.", "Lo studio prova al cento per cento che i social fanno venire la depressione.", "È ormai chiaro a tutti che i social rovinano i ragazzi.", "I social, si sa, deprimono i giovani: lo dice anche la scienza."], "Gaya akademik memakai kata yang hati-hati ('suggeriscono') dan membedakan hubungan (associazione) dari sebab-akibat. Pilihan lain membesar-besarkan atau bergaya lisan."),
  stile(2, "Quale frase, inserita in una lettera formale, rappresenta una caduta di registro?", ["Insomma, vediamo di chiudere 'sta faccenda in tempi decenti.", "Confido in un Suo sollecito riscontro.", "Resto a disposizione per ogni eventuale chiarimento.", "Mi pregio di trasmetterLe la documentazione richiesta."], "'Insomma', bentuk pendek 'sta, dan 'in tempi decenti' adalah bahasa lisan santai. Tiga kalimat lain adalah formula surat resmi yang lazim."),
  stile(2, "Quale frase semplifica correttamente, per i passeggeri, l'avviso «È fatto obbligo ai sigg. utenti di esibire il titolo di viaggio a richiesta del personale preposto al controllo»?", ["Se il controllore lo chiede, dovete mostrare il biglietto.", "Gli utenti hanno l'obbligo di esibizione del titolo.", "Il personale preposto può esibire il biglietto agli utenti.", "Potete mostrare il biglietto, se lo desiderate."], "Titolo di viaggio = tiket, personale preposto al controllo = petugas pemeriksa. Makna wajibnya harus tetap ada. Pilihan kedua masih birokratis, ketiga membalik pelaku, keempat menghapus kewajiban."),
  stile(2, "Quale frase contiene un'antifrasi ironica?", ["Complimenti per la puntualità: sei arrivato solo due ore dopo!", "Sei arrivato con due ore di ritardo.", "Mi dispiace che tu sia arrivato così tardi.", "Sei arrivato in perfetto orario, come sempre."], "Antifrasi = mengatakan kebalikan dari maksudnya. 'Complimenti per la puntualità' untuk orang yang terlambat dua jam adalah sindiran. Pilihan lain bermakna harfiah."),
  // Mahir
  stile(3, "Quale frase è adatta a un testo giuridico, ad esempio un contratto di locazione?", ["Il conduttore è tenuto a restituire l'immobile nello stato in cui l'ha ricevuto, salvo il deterioramento derivante dall'uso.", "L'inquilino deve ridare la casa come l'ha trovata, a parte l'usura normale.", "Chi prende in affitto dovrebbe cercare di tenere bene la casa.", "Va da sé che la casa, alla fine, torna com'era, più o meno."], "Bahasa hukum memakai istilah teknis (conduttore = penyewa, immobile), kewajiban tegas (è tenuto a), dan pengecualian yang jelas (salvo…). Pilihan kedua isinya benar tetapi registernya sehari-hari."),
  stile(3, "Quale frase usa una litote per attenuare un giudizio negativo?", ["Il suo intervento non è stato dei più brillanti.", "Il suo intervento è stato pessimo.", "Il suo intervento è stato brillantissimo.", "Il suo intervento è stato brillante come il sole."], "Litotes menyangkal kebalikannya untuk memperhalus: 'non dei più brillanti' = cukup buruk, tetapi diucapkan sopan. Pilihan lain berupa penilaian langsung, superlatif, dan perbandingan."),
  stile(3, "Un giornalista scrive: «Il ministro, noto per la sua proverbiale modestia, ha paragonato la propria riforma alla Costituzione». Che cosa comunica, in realtà?", ["Critica ironicamente la presunzione del ministro.", "Elogia sinceramente la modestia del ministro.", "Riporta in modo del tutto neutro una dichiarazione.", "Sostiene che la riforma abbia valore costituzionale."], "Menyandingkan reformasinya sendiri dengan Konstitusi jelas tidak rendah hati. Jadi 'proverbiale modestia' adalah ironi yang mengecam kesombongan sang menteri."),
];

// ================= SCRITTA: TESTO ARGOMENTATIVO =================

const argomentativi: Question[] = [
  argomentativo(
    1,
    "«Sbagliando s'impara»: quale spazio dovrebbe avere l'errore nella scuola e nel mondo del lavoro? Scriva un testo argomentativo sul tema. (circa 300 parole)",
    ["Membuka dengan ketegangan antara pepatah dan praktik nyata.", "Membedakan jenis kesalahan (kelalaian vs mencoba hal baru), tidak menyamaratakan.", "Usulan konkret untuk sekolah dan tempat kerja."],
    "«Sbagliando s'impara», recita il proverbio, eppure né la scuola né il mondo del lavoro sembrano crederci fino in fondo. A scuola l'errore si traduce quasi sempre in un voto più basso; in azienda, troppo spesso, in un richiamo o in una carriera rallentata. Ne deriva una paradossale educazione alla prudenza: si impara, prima ancora della materia, a non esporsi.\nSarebbe ingenuo, beninteso, sostenere che tutti gli errori si equivalgano. Un chirurgo o un pilota non possono permettersi di sbagliare per imparare, e nessuno vorrebbe che lo facessero. Esistono contesti in cui la tolleranza dell'errore deve essere pressoché nulla, e in cui le procedure servono proprio a ridurlo al minimo. È significativo, però, che proprio in questi settori, come l'aviazione, si sia sviluppata una cultura della segnalazione: chi commette un errore, o lo sfiora, è incoraggiato a dichiararlo, perché solo così il sistema può correggersi.\nÈ questa, a mio avviso, la lezione da trarre. Il punto non è premiare l'errore, ma distinguere quello che nasce dalla negligenza da quello che nasce dal tentativo. Uno studente che affronta un problema difficile e sbaglia il procedimento ha spesso imparato più di chi ha ricopiato correttamente una soluzione. Un dipendente che propone un'idea nuova e fallisce ha comunque prodotto informazioni utili, a patto che qualcuno si prenda la briga di analizzarle.\nCiò richiede alcuni cambiamenti concreti. Nella scuola, valutare anche il percorso e non soltanto il risultato, e concedere la possibilità di rifare una prova dopo averne compreso gli errori. Nelle aziende, separare l'analisi di ciò che non ha funzionato dalla ricerca di un colpevole.\nIn definitiva, una società che punisce ogni sbaglio non ne produce di meno: ne produce di nascosti, che sono i più pericolosi.",
  ),
  argomentativo(
    1,
    "«Il rumore è un problema sociale sottovalutato?» Scriva un testo argomentativo sul diritto al silenzio nelle città contemporanee. (circa 300 parole)",
    ["Menunjukkan dimensi kesehatan dan ketimpangan sosial dari kebisingan.", "Menanggapi keberatan 'kota yang sunyi adalah kota mati' secara adil.", "Kesimpulan dengan usulan kebijakan yang spesifik."],
    "Quando si parla di inquinamento, si pensa quasi sempre all'aria o all'acqua. Il rumore, invece, resta ai margini del dibattito pubblico, come se fosse un fastidio inevitabile, il prezzo da pagare per vivere in città. Si tratta, al contrario, di un problema tutt'altro che marginale, e non soltanto per ragioni di comodità.\nDiversi studi indicano che l'esposizione prolungata al rumore del traffico, soprattutto notturno, è associata a disturbi del sonno, stress e malattie cardiovascolari. Il rumore, inoltre, non colpisce tutti allo stesso modo: chi può permetterselo sceglie una casa su un cortile interno o in un quartiere tranquillo, mentre chi ha meno mezzi abita spesso lungo le strade di grande scorrimento o vicino agli aeroporti. Il silenzio, in altre parole, è diventato un bene distribuito in modo diseguale.\nSi potrebbe obiettare che una città silenziosa è una città morta, e che il brusio dei mercati, delle piazze e dei locali fa parte della sua vitalità. L'obiezione coglie un aspetto reale: nessuno vorrebbe vivere in un quartiere dormitorio, e chi sceglie il centro storico sa di non trovarvi la quiete della campagna. Occorre però distinguere tra i suoni della vita sociale e il rumore continuo e indifferenziato del traffico, che non comunica nulla e non appartiene a nessuno.\nLe soluzioni non mancano, e molte sono note da tempo: asfalti fonoassorbenti, limiti di velocità più bassi nelle zone residenziali, un trasporto pubblico elettrico, regole chiare e fatte rispettare per i locali notturni. Quello che spesso manca è la volontà di considerare il silenzio un bene comune da tutelare, al pari del verde pubblico.\nIn conclusione, ritengo che il diritto al silenzio meriti di entrare a pieno titolo nelle politiche urbane. Non si tratta di zittire la città, ma di restituirle la possibilità di ascoltarsi.",
  ),
  argomentativo(
    2,
    "Gli scienziati dovrebbero intervenire nel dibattito pubblico o mantenere una posizione di riserbo? Scriva un testo argomentativo sul rapporto tra scienza e opinione pubblica. (circa 300 parole)",
    ["Menjelaskan perbedaan bahasa sains (probabilitas, ketidakpastian) dan bahasa media.", "Menimbang risiko tampil di media dan risiko diam.", "Kriteria konkret tentang cara berkomunikasi, bukan sekadar 'ya' atau 'tidak'."],
    "Negli ultimi anni gli scienziati sono usciti dai laboratori per entrare negli studi televisivi, nei talk show e sui social. La pandemia ha accelerato un processo già in corso, mostrando insieme i vantaggi e i rischi di questa esposizione. Ci si chiede ora se sia opportuno che chi fa ricerca intervenga nel dibattito pubblico, o se non sarebbe meglio che si limitasse a comunicare i risultati attraverso i canali istituzionali.\nGli argomenti a favore del riserbo non sono trascurabili. Il linguaggio della scienza è fatto di probabilità, margini di errore e ipotesi provvisorie, mentre quello dei media premia la certezza e la sintesi. Uno scienziato che accetta le regole del dibattito televisivo rischia di semplificare oltre il lecito, o di essere trascinato in contrapposizioni che con il metodo scientifico hanno poco a che vedere. Lo spettacolo di esperti in disaccordo, inoltre, può alimentare nel pubblico l'idea che ogni opinione si equivalga.\nEppure il silenzio avrebbe costi ancora maggiori. Se gli scienziati abbandonano lo spazio pubblico, quello spazio non resta vuoto: viene occupato da chi non ha scrupoli metodologici e dispone, spesso, di una retorica più efficace. In una democrazia, poi, molte decisioni politiche, dalla sanità all'energia, richiedono conoscenze che i cittadini hanno il diritto di comprendere.\nIl problema, dunque, non è se intervenire, ma come. Occorrerebbe distinguere con chiarezza tra ciò che la ricerca ha accertato, ciò che è ancora oggetto di discussione e ciò che è un'opinione personale dello scienziato, magari legittima ma non più autorevole di quella di qualsiasi altro cittadino. Spiegare il disaccordo, anziché nasconderlo, aiuterebbe il pubblico a capire che il dubbio non è una debolezza della scienza, ma il suo motore.\nIn definitiva, la scienza ha bisogno di una comunicazione più onesta, non di una presenza più discreta.",
  ),
  argomentativo(
    3,
    "«La bellezza salverà il mondo»: ha ancora senso questa affermazione in tempi di crisi? Scriva un testo argomentativo sul ruolo dell'esperienza estetica nella società contemporanea. (circa 300 parole)",
    ["Mempermasalahkan kutipan itu sendiri (konteks aslinya, apa arti 'menyelamatkan').", "Mengakui keberatan terkuat (estetika tidak menjamin moralitas) sebelum menjawabnya.", "Tesis akhir yang orisinal dan dirumuskan dengan register tinggi."],
    "La frase che Dostoevskij mette in bocca a uno dei suoi personaggi, «la bellezza salverà il mondo», è diventata una di quelle citazioni che si ripetono tanto più volentieri quanto meno ci si interroga sul loro significato. Nel romanzo, del resto, essa viene riferita con un'ironia che i calendari e le cartoline tendono a dimenticare. Prenderla sul serio, oggi, significa anzitutto chiedersi da che cosa, e in che modo, la bellezza potrebbe salvarci.\nLa tentazione di liquidarla come un'illusione estetizzante è comprensibile. Di fronte alle guerre, alla crisi climatica, alle disuguaglianze crescenti, invocare la bellezza può sembrare un lusso o, peggio, una fuga. La storia, d'altronde, offre esempi inquietanti di regimi che coltivavano con cura le arti mentre perpetravano i peggiori crimini: la sensibilità estetica non garantisce di per sé alcuna superiorità morale.\nCiò premesso, ridurre la bellezza a un ornamento significherebbe fraintenderne la funzione. L'esperienza estetica, quando è autentica, ci costringe a sospendere lo sguardo utilitario con cui valutiamo ogni cosa in base al suo rendimento. Davanti a un paesaggio o a un'opera d'arte impariamo, almeno per un momento, a riconoscere un valore che non coincide con l'utilità. Ed è proprio questa capacità a mancare in una cultura che tratta la natura come una risorsa da sfruttare e le persone come capitale umano.\nSe la bellezza può salvare qualcosa, dunque, non lo farà sostituendosi alla politica o all'etica, ma educando uno sguardo che rende intollerabile ciò che prima ci sembrava normale: un fiume ridotto a una discarica, una periferia senza piazze, una vita senza tempo per contemplare.\nIn questo senso, più che salvare il mondo, la bellezza potrebbe ricordarci che vale la pena salvarlo. Il che, a ben vedere, non è poco.",
  ),
  argomentativo(
    3,
    "Competenza e consenso: in una democrazia, chi dovrebbe decidere su questioni tecniche complesse? Scriva un testo argomentativo sul tema. (circa 300 parole)",
    ["Merumuskan dua posisi ekstrem (teknokrasi dan kecurigaan terhadap ahli) secara adil.", "Pembedaan konseptual yang tajam antara pertanyaan teknis dan pertanyaan nilai.", "Usulan pembagian peran yang jelas, dengan contoh mekanisme konkret."],
    "Le democrazie contemporanee sembrano oscillare tra due tentazioni opposte. Da un lato, l'idea che le questioni complesse, dalla politica monetaria alla gestione di un'emergenza sanitaria, vadano affidate a chi possiede le competenze necessarie, al riparo dalle pressioni dell'opinione pubblica. Dall'altro, il sospetto crescente verso gli esperti, accusati di formare un'élite autoreferenziale e lontana dai problemi concreti dei cittadini.\nLa prima posizione ha argomenti solidi. Nessuno affiderebbe la progettazione di un ponte a un'assemblea popolare, e molte decisioni pubbliche richiedono conoscenze altrettanto specialistiche. Ma la tecnocrazia, portata alle sue estreme conseguenze, trascura un dato essenziale: quasi nessuna decisione politica è puramente tecnica. Stabilire quanto rischio sia accettabile, quali costi siano tollerabili e chi debba sostenerli sono questioni di valori, non di calcolo, e su questioni di valori il parere dell'esperto non vale più di quello di qualsiasi altro cittadino.\nLa seconda posizione, d'altro canto, coglie un problema reale, ossia il deficit di legittimità di decisioni prese lontano dai cittadini, ma ne trae una conclusione pericolosa. Se ogni competenza è sospetta, il dibattito pubblico diventa uno scontro di opinioni equivalenti, in cui prevale non chi ha ragione, ma chi grida più forte.\nUna via d'uscita, a mio avviso, passa per una divisione dei compiti più trasparente. Agli esperti spetta descrivere le alternative possibili e le loro probabili conseguenze, rendendo esplicite le incertezze; ai rappresentanti eletti, e in ultima istanza ai cittadini, scegliere tra quelle alternative e risponderne. Strumenti come le assemblee deliberative, in cui cittadini estratti a sorte discutono con gli esperti prima di formulare raccomandazioni, mostrano che competenza e partecipazione non sono necessariamente in conflitto.\nIn conclusione, la democrazia non ha bisogno di meno competenza né di meno consenso, ma di un rapporto più onesto tra le due.",
  ),
];

// ================= SCRITTA: RISCRITTURA E SINTESI =================

const riscritture: Question[] = [
  riscrittura(
    1,
    "Riscriva il messaggio del collega sotto forma di e-mail formale indirizzata allo Studio Bellini. Mantenga tutte le informazioni ed elimini ogni tratto colloquiale. (150–230 parole)",
    "Messaggio di Marco (collega): «Allora, brutte notizie: il fornitore ci ha mollato all'ultimo, quindi la consegna del software slitta di tre settimane, minimo. Il cliente (Studio Bellini) va avvisato oggi, che sennò si arrabbia di brutto. Digli che non è colpa nostra ma che ci prendiamo comunque le nostre responsabilità, e offrigli lo sconto del 10% sul canone di assistenza. Ah, e proponi una videochiamata giovedì o venerdì per spiegare tutto per bene.»",
    [150, 230],
    ["Ungkapan lisan diganti padanan formal (ci ha mollato → interruzione della fornitura; slitta → subirà un rinvio).", "Sapaan dan penutup resmi untuk klien (Spettabile…, Distinti saluti), dengan Voi atau Lei yang konsisten."],
    "Oggetto: Rinvio della consegna del software gestionale\nSpettabile Studio Bellini,\ncon la presente siamo spiacenti di comunicarVi che la consegna del software concordato subirà un rinvio di almeno tre settimane.\nIl ritardo è dovuto all'improvvisa interruzione della fornitura da parte di un nostro partner tecnico, avvenuta a ridosso della scadenza e indipendente dalla nostra volontà. Pur trattandosi di una circostanza che non dipende da noi, ci assumiamo pienamente la responsabilità del disagio arrecato e desideriamo porvi rimedio nel modo più concreto possibile.\nA titolo di compensazione, Vi proponiamo pertanto una riduzione del 10% sul canone di assistenza. Saremmo inoltre lieti di illustrarVi nel dettaglio la situazione e il nuovo calendario dei lavori nel corso di una videochiamata, da fissare, se per Voi è possibile, giovedì o venerdì prossimi, nell'orario che riterrete più opportuno.\nNel rinnovarVi le nostre scuse, restiamo a disposizione per qualsiasi chiarimento e porgiamo distinti saluti.\nMarco Rinaldi\nResponsabile di progetto",
  ),
  riscrittura(
    2,
    "Riscriva l'avviso in un linguaggio chiaro e semplice, comprensibile a tutti i cittadini, per il sito del Comune. Mantenga tutte le informazioni. (100–170 parole)",
    "AVVISO. Si rende noto che, a far data dal 1° marzo p.v., in ottemperanza alle disposizioni di cui alla delibera n. 47/2026, le istanze finalizzate al rilascio del contrassegno per la sosta dei residenti dovranno essere inoltrate esclusivamente in modalità telematica, per il tramite dell'apposito portale istituzionale. Le istanze pervenute con modalità difformi non saranno prese in considerazione. Coloro i quali non siano in possesso degli strumenti informatici necessari potranno avvalersi dell'assistenza del personale preposto presso lo Sportello del Cittadino, previa prenotazione telefonica, nei giorni feriali dalle ore 9.00 alle ore 12.00. Il contrassegno in corso di validità conserverà efficacia fino alla naturale scadenza.",
    [100, 170],
    ["Istilah birokrasi diganti kata sehari-hari (istanza → domanda, contrassegno → permesso, modalità telematica → online).", "Kalimat pendek dengan subjek yang jelas; judul yang langsung menyebut isi pokok."],
    "Permesso di sosta per i residenti: dal 1° marzo la domanda si fa solo online\nDal 1° marzo la domanda per avere il permesso di sosta riservato ai residenti si potrà presentare soltanto online, sul sito del Comune. Lo stabilisce la delibera comunale n. 47/2026.\nLe domande presentate in altri modi, per esempio allo sportello o per posta, non saranno accettate.\nSe non hai un computer o non sai come fare, puoi chiedere aiuto al personale dello Sportello del Cittadino. Prima, però, devi prenotare un appuntamento per telefono. Lo sportello riceve dal lunedì al sabato, festivi esclusi, dalle 9 alle 12.\nHai già un permesso valido? Non devi fare niente: puoi continuare a usarlo fino alla data di scadenza indicata sul permesso.",
  ),
  riscrittura(
    2,
    "Riassuma il testo in circa 130 parole per la newsletter di un'associazione ambientalista, senza copiare intere frasi dell'originale. (110–160 parole)",
    "Nelle giornate estive, la temperatura nel centro di una grande città può superare di diversi gradi quella delle campagne circostanti. Il fenomeno, noto come isola di calore urbana, dipende da più fattori che si sommano. L'asfalto e il cemento assorbono la radiazione solare durante il giorno e la restituiscono lentamente durante la notte, impedendo all'aria di rinfrescarsi. La scarsità di vegetazione riduce l'evaporazione, che è uno dei principali meccanismi naturali di raffreddamento. Gli edifici alti e ravvicinati ostacolano la circolazione dell'aria, mentre il traffico, i condizionatori e le attività industriali producono ulteriore calore. Le conseguenze non sono soltanto una questione di comfort. Durante le ondate di calore aumentano i ricoveri e la mortalità, soprattutto tra gli anziani, i malati cronici e le persone che vivono sole o in abitazioni poco isolate. Paradossalmente, il ricorso massiccio ai condizionatori, che riscaldano l'aria esterna e aumentano i consumi di energia, rischia di aggravare il problema che dovrebbe alleviare. Le strategie di mitigazione sono note: piantare alberi lungo le strade e nei cortili, creare parchi e tetti verdi, sostituire le superfici scure con materiali chiari e riflettenti, recuperare corsi d'acqua interrati. Alcune città hanno inoltre predisposto piani di emergenza che prevedono l'apertura di luoghi climatizzati e il monitoraggio telefonico delle persone fragili. Gli esperti sottolineano, tuttavia, che si tratta di interventi i cui benefici si misurano nel lungo periodo e che richiedono una pianificazione coordinata, difficilmente compatibile con l'orizzonte breve di molte amministrazioni.",
    [110, 160],
    ["Empat inti dipertahankan: sebab, akibat, solusi, dan batasannya.", "Contoh dan rincian dipadatkan menjadi kategori (nominalisasi, daftar ringkas)."],
    "Isole di calore: perché le città scottano\nD'estate i centri urbani possono essere molto più caldi delle campagne vicine. Le cause sono diverse: cemento e asfalto accumulano calore di giorno e lo rilasciano di notte, il verde scarseggia, gli edifici fitti bloccano la ventilazione, mentre traffico, impianti e condizionatori aggiungono altro calore.\nNon è solo una questione di benessere: durante le ondate di calore crescono ricoveri e decessi, in particolare tra anziani, malati e persone sole. L'uso diffuso dei condizionatori, inoltre, finisce per peggiorare la situazione.\nLe soluzioni esistono: più alberi, parchi e tetti verdi, superfici chiare, riapertura dei corsi d'acqua coperti, oltre a piani di emergenza con spazi rinfrescati e assistenza telefonica ai più fragili. Si tratta però di interventi che danno frutti nel tempo e richiedono una programmazione coordinata, spesso poco conciliabile con i tempi brevi della politica locale.",
  ),
  riscrittura(
    3,
    "Sulla base delle due fonti, scriva un articolo informativo ed equilibrato (circa 200 parole) per il giornale di un liceo, presentando le diverse posizioni senza schierarsi apertamente. (170–240 parole)",
    "FONTE 1 (editoriale)\nAbbassare l'età del voto a sedici anni significherebbe dare voce a una generazione che subirà più a lungo di chiunque altro le conseguenze delle scelte di oggi, dal debito pubblico al clima. A sedici anni si può lavorare e pagare le tasse; non si vede perché non si debba poter votare. L'esperienza di alcuni paesi europei mostra, inoltre, che chi vota presto tende a mantenere l'abitudine nel tempo.\n\nFONTE 2 (intervista a una politologa)\n«Non credo che il problema sia l'età, ma la partecipazione. Già oggi i giovani tra i diciotto e i venticinque anni votano meno della media. Abbassare l'età senza investire sull'educazione civica rischia di essere un gesto simbolico. E c'è un'altra questione, raramente discussa: in un paese che invecchia, i sedicenni resterebbero comunque una piccola minoranza dell'elettorato.»",
    [170, 240],
    ["Kedua sumber disajikan seimbang dan dengan atribusi yang jelas (secondo…, osserva…, si fa notare che…).", "Sikap netral: tanpa 'io penso', dengan penutup yang merangkum titik temu."],
    "Votare a sedici anni? Le ragioni di un dibattito\nDa qualche tempo si discute della possibilità di abbassare l'età del voto da diciotto a sedici anni. La proposta divide commentatori ed esperti, e vale la pena esaminarne gli argomenti.\nChi è favorevole sottolinea anzitutto una questione di giustizia: le decisioni prese oggi su temi come il clima o il debito pubblico peseranno soprattutto su chi oggi è giovane. Si fa notare, inoltre, che a sedici anni è già possibile lavorare e pagare le tasse, e che, secondo l'esperienza di alcuni paesi europei, chi comincia a votare presto tende a continuare a farlo.\nPiù cauti sono altri osservatori, secondo i quali il nodo non è l'età, bensì la scarsa partecipazione. Già adesso, osserva una politologa, i giovani tra i diciotto e i venticinque anni si recano alle urne meno degli altri: senza un serio investimento nell'educazione civica, la riforma rischierebbe di restare un gesto simbolico. C'è poi un dato demografico spesso trascurato: in una società che invecchia, i sedicenni costituirebbero comunque una quota ridotta degli elettori.\nIl confronto resta aperto. Ciò su cui tutti sembrano concordare è che il coinvolgimento dei giovani nella vita pubblica non può dipendere soltanto da una data di nascita.",
  ),
  riscrittura(
    3,
    "Trasformi l'abstract in un breve articolo divulgativo per le pagine culturali di un quotidiano (circa 200 parole). Il testo deve essere accessibile a un lettore non specialista, ma non deve esagerare né travisare i risultati. (170–240 parole)",
    "ABSTRACT. Il presente studio indaga gli effetti del bilinguismo precoce sulle funzioni esecutive in un campione di 412 bambini di età compresa tra i 6 e i 9 anni. I partecipanti sono stati sottoposti a una batteria di compiti volti a misurare il controllo inibitorio, la flessibilità cognitiva e la memoria di lavoro. I risultati evidenziano un vantaggio modesto ma statisticamente significativo dei bambini bilingui nei compiti di flessibilità cognitiva, mentre non emergono differenze rilevanti per quanto concerne il controllo inibitorio e la memoria di lavoro. Controllando per lo status socioeconomico delle famiglie, l'entità dell'effetto si riduce ulteriormente. Gli autori concludono che il cosiddetto vantaggio bilingue, ampiamente enfatizzato nella letteratura divulgativa, appare circoscritto a specifiche componenti delle funzioni esecutive e invitano a interpretare con cautela i risultati di studi precedenti condotti su campioni ridotti.",
    [170, 240],
    ["Istilah teknis dijelaskan dengan bahasa sehari-hari (funzioni esecutive, controllo inibitorio, status socioeconomico).", "Hasil tidak dibesar-besarkan: keuntungan kecil, hanya pada satu kemampuan, dan makin kecil setelah faktor ekonomi diperhitungkan.", "Gaya jurnalistik: judul yang menarik, pertanyaan retoris, penutup yang jelas."],
    "Bambini bilingui, menti più agili? Sì, ma meno di quanto si dica\nCrescere con due lingue rende il cervello più allenato? È una convinzione diffusa, rilanciata spesso da articoli e manuali per genitori. Un nuovo studio invita però a ridimensionarla.\nI ricercatori hanno coinvolto oltre quattrocento bambini tra i sei e i nove anni, alcuni bilingui fin da piccoli, altri no, e li hanno sottoposti a una serie di prove. Lo scopo era misurare le cosiddette funzioni esecutive, cioè le capacità che ci permettono di resistere alle distrazioni, di passare rapidamente da un compito all'altro e di tenere a mente più informazioni contemporaneamente.\nIl risultato? I bambini bilingui se la cavano un po' meglio soltanto in una di queste abilità, la flessibilità, ossia la capacità di cambiare strategia quando cambiano le regole del gioco. Nelle altre prove non si osservano differenze di rilievo. E anche quel piccolo vantaggio si riduce ulteriormente se si tiene conto delle condizioni economiche delle famiglie.\nNiente da buttare, dunque: imparare due lingue resta un'enorme ricchezza, per molte altre ragioni. Ma chi promette ai genitori figli «più intelligenti» grazie al bilinguismo farebbe bene, secondo gli autori, a usare un po' più di prudenza.",
  ),
];

// ================= ORALE: ESPOSIZIONE SU UN TEMA =================

const esposizioni: Question[] = [
  speak(
    ESPOSIZIONE,
    1,
    "Presenti un luogo del Suo paese che, secondo Lei, racconta la storia della comunità che lo abita. Lo descriva e spieghi quali tracce del passato vi si possono leggere.",
    ["Deskripsi tempat yang hidup dan tertata (lokasi, kesan pertama, detail).", "Lapisan sejarah dijelaskan dengan kala lampau yang tepat (passato remoto atau prossimo, imperfetto, trapassato).", "Refleksi pribadi tentang apa arti tempat itu sekarang."],
    "Vorrei parlare della Città Vecchia di Semarang, sulla costa settentrionale di Giava. Chi ci arriva oggi vede prima di tutto edifici bianchi di epoca coloniale, una grande chiesa con la cupola e vecchi magazzini, alcuni restaurati, altri ancora in rovina. … Ma, se si osserva con attenzione, vi si leggono diversi strati di storia. I magazzini ricordano che la città era stata uno dei porti principali per il commercio dello zucchero e del tabacco; a pochi passi si trova il quartiere cinese, con i suoi templi, e poco più in là il quartiere arabo, intorno alla moschea. … Per molti anni la zona è stata abbandonata e regolarmente allagata dalle maree. Il recente restauro l'ha resa di nuovo viva, ma ha anche sollevato una domanda: si sta conservando una memoria o si sta costruendo una cartolina per i turisti? … Per me questo luogo racconta una comunità nata dall'incontro, e talvolta dallo scontro, di culture diverse, ed è proprio questa mescolanza che vale la pena tramandare.",
  ),
  speak(
    ESPOSIZIONE,
    1,
    "Che cosa si tramanda e che cosa si perde nel passaggio da una generazione all'altra? Faccia esempi tratti dalla Sua famiglia o dal Suo paese.",
    ["Pembedaan jelas antara yang diwariskan dan yang hilang, dengan contoh konkret.", "Perbandingan masa lalu dan sekarang (mentre i miei nonni…, oggi invece…).", "Kesimpulan yang bernuansa, tanpa nostalgia berlebihan."],
    "Nella mia famiglia la cosa che si è tramandata con più forza è, credo, il cibo. Mia nonna cucinava per giorni prima delle feste, e oggi mia madre prepara gli stessi piatti, anche se con qualche scorciatoia. … Altre cose, invece, si stanno perdendo. Mio nonno parlava il giavanese raffinato, il krama, che si usa con le persone più anziane o di rango superiore. Io lo capisco, ma lo parlo male, e i miei cugini più giovani quasi non lo usano più. Con quella lingua si perde anche un modo di esprimere il rispetto. … D'altra parte, non tutto ciò che scompare va rimpianto. Le generazioni precedenti avevano anche regole molto rigide, per esempio sul ruolo delle donne, e sono contento che oggi le mie cugine possano scegliere liberamente che cosa studiare. … In conclusione, direi che ogni generazione eredita molto, ma sceglie anche, consapevolmente o no, che cosa lasciare cadere.",
  ),
  speak(
    ESPOSIZIONE,
    2,
    "Il senso dell'umorismo cambia da una cultura all'altra? Esponga la Sua opinione con esempi concreti, considerando anche le difficoltà di tradurre una battuta.",
    ["Sikap yang jelas dan bernuansa (in parte…, ma…).", "Contoh lelucon atau situasi dari dua budaya, dengan penjelasan mengapa lucu.", "Kosakata yang tepat untuk analisis humor (gioco di parole, ironia, sottinteso, comicità)."],
    "Credo che il bisogno di ridere sia universale, ma che le ragioni per cui ridiamo cambino molto da una cultura all'altra. … Prendiamo i giochi di parole. In indonesiano sono molto diffusi, perché molte parole si somigliano e la lingua permette abbreviazioni creative. Ma un gioco di parole è quasi impossibile da tradurre: o si spiega, e allora non fa più ridere, o si inventa una battuta diversa nella lingua d'arrivo. … Poi c'è l'ironia. Quando sono arrivata in Italia, all'inizio non capivo quando i miei compagni scherzavano: dicevano esattamente il contrario di ciò che pensavano, con un tono serissimo. In Indonesia l'ironia esiste, ma è spesso più indiretta, perché si cerca di non mettere in imbarazzo nessuno. … Infine, l'umorismo dipende dal sottinteso, da ciò che una comunità condivide senza dirlo. Per questo capire le battute è, secondo me, l'ultimo traguardo nello studio di una lingua: significa avere accesso a tutto ciò che resta non detto.",
  ),
  speak(
    ESPOSIZIONE,
    3,
    "Dante fa dire a Ulisse: «Fatti non foste a viver come bruti, ma per seguir virtute e canoscenza». Ha ancora senso oggi l'ideale di una conoscenza perseguita per sé stessa, indipendentemente dalla sua utilità? Sviluppi un'esposizione articolata.",
    ["Menempatkan kutipan dalam konteksnya (Ulisse dalam Inferno, nasib tragisnya) tanpa sekadar mengulangnya.", "Menimbang tekanan utilitarian zaman sekarang dan contoh pengetahuan 'tak berguna' yang kemudian berguna.", "Kesimpulan yang orisinal dengan struktur kompleks (ammesso che, laddove, periodo ipotetico)."],
    "Vorrei partire da un dettaglio che spesso si dimentica. Ulisse pronuncia queste parole nell'Inferno, per convincere i compagni a superare i limiti del mondo conosciuto, e il viaggio finisce con un naufragio. Dante, dunque, ammira la sete di conoscenza, ma ne mostra anche il rischio. … Oggi la domanda si pone in termini diversi. Viviamo in una società che tende a giudicare ogni sapere in base alla sua utilità immediata: si chiede a uno studente di filosofia o di lettere a che cosa servano i suoi studi, mai a uno studente di economia. … Eppure la storia della scienza è piena di ricerche nate dalla pura curiosità che si sono rivelate utilissime decenni dopo: la teoria dei numeri, considerata a lungo un gioco per matematici, oggi protegge le nostre comunicazioni. … Ma non vorrei difendere la conoscenza solo perché, prima o poi, diventa utile: sarebbe un modo di accettare il criterio che si vuole criticare. Ammesso che serva una giustificazione, direi che conoscere fa parte di ciò che ci rende umani, come dice proprio quel verso. … In conclusione, l'ideale di Ulisse resta attuale, a patto di ricordare la lezione di Dante: la conoscenza non è un diritto senza limiti, ma una responsabilità.",
  ),
  speak(
    ESPOSIZIONE,
    3,
    "L'identità è qualcosa che si eredita o che si costruisce? Sviluppi un'esposizione articolata, considerando la dimensione personale, culturale e linguistica.",
    ["Menolak dikotomi sederhana dengan argumen yang tertata.", "Contoh dari pengalaman pribadi atau sosial (migrasi, bahasa, agama, keluarga).", "Register tinggi dan penghubung yang canggih (non già… bensì, nella misura in cui, ne consegue)."],
    "La domanda contiene, secondo me, una falsa alternativa. Nessuno sceglie la lingua in cui ha imparato a parlare, la famiglia in cui è nato o la storia del proprio paese: in questo senso una parte dell'identità ci viene data, prima ancora che ce ne rendiamo conto. … Ma ciò che ereditiamo non è un oggetto finito, bensì un materiale che ciascuno rielabora. Io sono cresciuto in una famiglia di origine minangkabau a Giacarta; parlo il minang con i miei genitori e l'indonesiano con tutti gli altri. Per molto tempo ho vissuto questa doppia appartenenza come una mancanza, come se non fossi del tutto né l'una né l'altra cosa. … Studiare l'italiano ha cambiato questa percezione. Imparando una terza lingua mi sono accorto che l'identità non si somma come una serie di etichette, ma si costruisce nelle relazioni, nella misura in cui ci riconosciamo negli altri e gli altri si riconoscono in noi. … Ne consegue, a mio avviso, che l'identità non è né un destino né una scelta arbitraria: è piuttosto un racconto che continuiamo a riscrivere, partendo da pagine che non abbiamo scritto noi.",
  ),
];

// ================= ORALE: DISCUSSIONE E ARGOMENTAZIONE =================

const discussioni: Question[] = [
  speak(
    DISCUSSIONE,
    1,
    "L'esaminatore sostiene che lo smartphone andrebbe vietato completamente a scuola, anche durante l'intervallo. Lei ritiene che un divieto totale sia sbagliato. Sostenga la Sua posizione e risponda alle obiezioni.",
    ["Tesis jelas sejak awal dan pengakuan atas masalah yang nyata.", "Menanggapi keberatan penguji dengan sopan (Capisco la Sua preoccupazione, tuttavia…).", "Usulan jalan tengah yang konkret dan bisa diterapkan."],
    "Capisco la Sua preoccupazione, e sono d'accordo che lo smartphone in classe, durante la lezione, sia soprattutto una distrazione. Ma vietarlo completamente, anche nell'intervallo, mi sembra una scorciatoia. … La scuola dovrebbe insegnare a usare questi strumenti, non fingere che non esistano. I ragazzi li useranno comunque appena usciti dal cancello, e senza nessuno che li aiuti a riflettere. … Lei dice che i ragazzi non parlano più tra loro durante l'intervallo. È vero in parte, ma non credo che il divieto basti a farli parlare: servono spazi, attività, occasioni. … Proporrei piuttosto regole chiare: telefoni spenti e consegnati durante le lezioni, uso libero ma limitato nell'intervallo, e qualche ora dedicata all'educazione digitale, per esempio su come riconoscere una notizia falsa.",
  ),
  speak(
    DISCUSSIONE,
    2,
    "L'esaminatore sostiene che le università italiane dovrebbero offrire i corsi di laurea magistrale soltanto in inglese, per attrarre studenti e docenti internazionali. Lei è contrario/a. Discutete.",
    ["Mengakui manfaat internasionalisasi sebelum membantah.", "Argumen kebahasaan dan budaya (bahasa ilmu, hak mahasiswa lokal, kosakata teknis bahasa Italia).", "Mencapai posisi akhir yang jelas, misalnya model dua bahasa."],
    "Riconosco che l'inglese è oggi la lingua della ricerca internazionale e che un'università che non offre corsi in inglese rischia di restare isolata. Su questo siamo d'accordo. Quello che non mi convince è la parola «soltanto». … Se un intero ciclo di studi si svolge esclusivamente in inglese, l'italiano smette, a poco a poco, di essere una lingua in cui si può fare scienza. Fra vent'anni un ingegnere italiano saprà descrivere il proprio lavoro in inglese, ma forse non più nella propria lingua, e questo avrà conseguenze anche sul modo in cui la scienza viene spiegata ai cittadini. … Lei obietta che gli studenti stranieri non verrebbero, se dovessero imparare l'italiano. Ma molti studenti stranieri scelgono l'Italia proprio per la sua cultura, e imparare la lingua fa parte dell'esperienza. Io stesso ne sono un esempio. … Potremmo forse trovarci d'accordo su un modello misto: corsi in inglese accanto a corsi in italiano, e per gli studenti stranieri un percorso di lingua italiana integrato nel piano di studi.",
  ),
  speak(
    DISCUSSIONE,
    2,
    "Alcuni editori ripubblicano libri del passato modificando le espressioni oggi considerate offensive. L'esaminatore è favorevole; Lei è contrario/a. Discutete.",
    ["Membedakan dengan tajam antara mengubah teks dan memberi konteks (prefazione, note).", "Menanggapi argumen 'melindungi pembaca muda' dengan serius.", "Bahasa yang hati-hati untuk topik sensitif (mi rendo conto che…, non intendo minimizzare…)."],
    "Mi rendo conto che certe espressioni possano ferire, soprattutto i lettori più giovani o chi appartiene ai gruppi colpiti, e non intendo minimizzare il problema. Ma modificare il testo mi sembra la soluzione sbagliata. … Un libro è anche un documento del suo tempo. Se cancelliamo le parole offensive, cancelliamo anche la prova di come si pensava e si parlava allora, e rischiamo di far sembrare il passato più innocente di quanto fosse. … Lei dice che un bambino non ha gli strumenti per capire il contesto. È vero, ed è per questo che esistono le prefazioni, le note, gli insegnanti e i genitori. Spiegare perché una parola oggi è inaccettabile è più educativo che farla sparire. … E poi, chi decide che cosa cambiare? Oggi una parola, domani un personaggio, dopodomani un finale. … Proporrei di lasciare intatti i testi e di accompagnarli con apparati critici adeguati, magari distinguendo tra edizioni per la scuola e edizioni per gli adulti.",
  ),
  speak(
    DISCUSSIONE,
    3,
    "Un'università ha invitato un relatore noto per posizioni che molti studenti ritengono inaccettabili. L'esaminatore sostiene che l'invito vada ritirato; Lei pensa che l'università debba confermarlo. Discutete, distinguendo tra libertà di espressione e legittimazione.",
    ["Pembedaan konseptual eksplisit (libertà di parola vs tribuna, confutazione vs censura).", "Konsesi yang tulus terhadap argumen penguji (Ammetto che…, Non le nascondo che…).", "Syarat konkret dan register tinggi (a patto che, purché, laddove)."],
    "Vorrei innanzitutto chiarire che non condivido affatto le idee di quel relatore. Il punto, però, non è se le sue idee siano giuste, ma se un'università debba essere il luogo in cui si ascoltano soltanto le idee che riteniamo giuste. … Ammetto che invitare qualcuno significa, in una certa misura, offrirgli una tribuna e quindi una forma di legittimazione. È un argomento serio. Ma l'alternativa, ritirare l'invito, produce spesso l'effetto opposto: trasforma il relatore in un martire della censura e regala alle sue idee una visibilità che altrimenti non avrebbero. … C'è poi una questione di principio. Un'università che rinuncia al confronto con le idee che considera sbagliate rinuncia anche alla possibilità di confutarle davanti ai propri studenti. … Tutto ciò vale, beninteso, a patto che non si tratti di incitamento all'odio o alla violenza, che è un reato, non un'opinione. … Proporrei dunque di confermare l'invito, ma di trasformare la conferenza in un dibattito, con un contraddittorio preparato e ampio spazio per le domande degli studenti.",
  ),
  speak(
    DISCUSSIONE,
    3,
    "L'esaminatore sostiene che il lavoro è soltanto un mezzo per guadagnarsi da vivere e che attribuirgli un valore identitario sia un'illusione, se non una trappola. Lei ritiene che il lavoro abbia anche un valore per l'identità della persona. Discutete.",
    ["Mengakui sisi kuat posisi penguji (eksploitasi, budaya kerja berlebihan).", "Membedakan pekerjaan sebagai identitas tunggal dan pekerjaan sebagai salah satu sumber makna.", "Kesimpulan yang matang dengan kosakata abstrak (realizzazione, dignità, alienazione, riconoscimento)."],
    "Le concedo subito una cosa: l'idea che il lavoro debba essere una passione è stata usata, e viene usata ancora, per giustificare stipendi bassi e orari infiniti. Quando un'azienda dice di essere «una famiglia», c'è da preoccuparsi. In questo senso la Sua diffidenza è più che legittima. … Ma da qui a dire che il lavoro sia soltanto un mezzo, ce ne corre. Per molte persone il lavoro è anche il luogo in cui si sentono utili, in cui imparano, in cui vengono riconosciute dagli altri. Non a caso la disoccupazione non è solo un problema economico: chi perde il lavoro spesso perde anche una parte della propria dignità sociale. … Il problema, semmai, nasce quando il lavoro diventa l'unica fonte di identità. Allora sì, diventa una trappola, perché basta un licenziamento o la pensione per sentirsi nessuno. … Direi quindi che il lavoro può contribuire a definire chi siamo, purché non sia l'unica risposta alla domanda. E perché questo sia possibile, serve un lavoro dignitoso, che lasci anche il tempo di essere qualcos'altro.",
  ),
];

export const cilsQuattroBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...conferenze,
    ...dibattiti,
    ...radio,
    ...saggi,
    ...letterari,
    ...confronto,
    ...forme,
    ...lessico,
    ...stili,
    ...argomentativi,
    ...riscritture,
    ...esposizioni,
    ...discussioni,
  ],
  taskGroups: [
    { name: "Ascolto", tasks: [CONFERENZE, DIBATTITI, RADIO] },
    { name: "Comprensione della lettura", tasks: [SAGGI, LETTERARI, CONFRONTO] },
    { name: "Analisi delle strutture di comunicazione", tasks: [FORME, LESSICO, STILE] },
    { name: "Produzione scritta", tasks: [ARGOMENTATIVO, RISCRITTURA] },
    { name: "Produzione orale", tasks: [ESPOSIZIONE, DISCUSSIONE] },
  ],
  taskAlias: {
    // Nama tugas di bagian latihan (cilsQuattro.ts).
    "Ascolto: lezione": CONFERENZE,
    "Ascolto: intervista": DIBATTITI,
    "Lettura: saggio": SAGGI,
    "Lettura: testo letterario": LETTERARI,
    Strutture: FORME,
    Lessico: LESSICO,
    Registro: STILE,
    "Produzione scritta: testo argomentativo": ARGOMENTATIVO,
    "Produzione scritta: riscrittura": RISCRITTURA,
    "Produzione orale: esposizione": ESPOSIZIONE,
    "Produzione orale: discussione": DISCUSSIONE,
    // Soal tanpa task jatuh ke nama bagiannya.
    Ascolto: DIBATTITI,
    "Comprensione della lettura": SAGGI,
    "Analisi delle strutture di comunicazione": FORME,
    "Produzione scritta": ARGOMENTATIVO,
    "Produzione orale": ESPOSIZIONE,
  },
};
