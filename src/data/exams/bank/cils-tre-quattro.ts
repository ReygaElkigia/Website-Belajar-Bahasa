import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS TRE-C1 dan QUATTRO-C2: 9 soal per jenis tugas objektif, 6 per
 * tugas menulis, dan 6 per tugas berbicara, bertahap dari Dasar (C1 mantap)
 * lewat Menengah (C1) ke Mahir (mendekati C2). Semua soal ditulis tim Tutur
 * meniru jenis tugas resmi CILS, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const CONFERENZE = "Ascolto: conferenze e lezioni";
const DIBATTITI = "Ascolto: dibattiti e interviste";
const RADIO = "Ascolto: servizi radiofonici";
const SAGGI = "Lettura: saggi e articoli di opinione";
const LETTERARI = "Lettura: testi letterari e narrativi";
const RIORDINARE = "Lettura: riordinare un testo";
const FORME = "Strutture: forme complesse";
const LESSICO = "Strutture: lessico ed espressioni idiomatiche";
const REGISTRO = "Strutture: riformulazione di registro";
const SAGGIO = "Scritta: saggio breve";
const FORMALE = "Scritta: testo formale o lettera";
const ESPOSIZIONE = "Orale: esposizione su un tema";
const DISCUSSIONE = "Orale: discussione e argomentazione";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: Ask[]): Question[] =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Riordinare: `items` = bagian teks dalam urutan benar, ditampilkan acak. */
const riordina = (level: Lv, items: string[], explain: string): Question => ({
  type: "order",
  task: RIORDINARE,
  level,
  prompt: "Riordini le parti del testo.",
  items,
  joiner: " ",
  explain,
});

const forma = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: FORME, level, prompt, opts, explain });

const formaGap = (level: Lv, text: string, gaps: string[][], explain: string): Question =>
  gap({ task: FORME, level, prompt: "Completi il testo con la forma corretta.", text, gaps, explain });

const parola = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: LESSICO, level, prompt, opts, explain });

const registro = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: REGISTRO, level, prompt, opts, explain });

const saggio = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: SAGGIO,
  level,
  prompt,
  minWords: 220,
  maxWords: 290,
  minutes: 60,
  checklist: [
    ...points,
    "Struktur saggio: pengantar yang merumuskan masalah → argumen dan kontra-argumen dalam paragraf terpisah → kesimpulan yang menjawab pertanyaan.",
    "Penghubung tingkat lanjut yang bervariasi (anzitutto, d'altro canto, ne consegue che, beninteso, in definitiva).",
    "Struktur kompleks dipakai tepat: congiuntivo setelah verba pendapat, periodo ipotetico, bentuk pasif atau si passivante.",
    "Panjang sekitar 250 kata (220–290).",
  ],
  model,
});

const formale = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: FORMALE,
  level,
  prompt,
  minWords: 170,
  maxWords: 240,
  minutes: 45,
  checklist: [
    ...points,
    "Register formal konsisten: Lei/Voi dengan huruf kapital (Le scrivo, Vi chiedo), tanpa ungkapan sehari-hari.",
    "Salam pembuka dan penutup yang sesuai dengan penerima (Gentile…, Spettabile…, Egregio…; Distinti saluti, Con i migliori saluti).",
    "Panjang sekitar 200 kata (170–240).",
  ],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 90,
  speakSeconds: level === 1 ? 180 : 240,
  checklist,
  model,
});

// ================= ASCOLTO: CONFERENZE E LEZIONI =================

const BIAS =
  "Oggi parliamo di un meccanismo che riguarda tutti noi, nessuno escluso, il cosiddetto bias di conferma. Si tratta della tendenza a cercare, ricordare e interpretare le informazioni in modo da confermare ciò che pensiamo già. Facciamo un esempio. Chi è convinto che un certo quartiere sia pericoloso noterà ogni notizia di cronaca che lo riguarda e lascerà passare inosservate tutte le giornate tranquille. Attenzione, però. Il bias di conferma non è un segno di scarsa intelligenza. Anzi, le persone più istruite possono essere persino più abili nel trovare argomenti a sostegno delle proprie idee. Il rimedio non consiste nel non avere opinioni, il che sarebbe impossibile, ma nel chiedersi sistematicamente quale prova ci farebbe cambiare idea. Se non riusciamo a immaginarne nessuna, è probabile che la nostra non sia più un'opinione, ma una fede.";

const PROSPETTIVA =
  "Nella lezione di oggi vorrei soffermarmi su un esperimento che, secondo il racconto del suo primo biografo, Filippo Brunelleschi compì a Firenze all'inizio del Quattrocento. Brunelleschi dipinse su una tavoletta il Battistero visto dalla porta del Duomo e praticò un piccolo foro al centro del dipinto. L'osservatore doveva guardare attraverso il foro dal retro della tavoletta, tenendo davanti a sé uno specchio che rifletteva l'immagine dipinta. Abbassando lo specchio, vedeva il Battistero vero, e le due immagini coincidevano. Ora, non dobbiamo immaginare che prima di Brunelleschi nessuno sapesse rendere la profondità. I pittori la suggerivano da tempo, ma in modo empirico, a occhio. La novità fu trasformare un'intuizione in un metodo, con regole che chiunque poteva imparare e trasmettere. Ed è proprio questo, più del singolo esperimento, a segnare una svolta. La prospettiva diventa una disciplina, quasi una scienza, e il pittore comincia a non essere più considerato un semplice artigiano.";

const GOODHART =
  "Vorrei concludere il corso con un principio che porta il nome dell'economista britannico Charles Goodhart, anche se la formulazione che si cita più spesso è stata proposta da altri. Suona più o meno così, quando una misura diventa un obiettivo, cessa di essere una buona misura. Il ragionamento è meno banale di quanto sembri. Un indicatore funziona finché nessuno ha interesse a manipolarlo. Nel momento in cui vi si legano premi o sanzioni, le persone, del tutto razionalmente, cominciano a ottimizzare l'indicatore anziché ciò che esso doveva rappresentare. Pensate a un ospedale valutato sulla durata media dei ricoveri. È plausibile che i pazienti vengano dimessi prima, il che migliora il dato ma non necessariamente la loro salute. Ne consegue forse che dovremmo rinunciare a misurare? Niente affatto. Ne consegue, piuttosto, che nessun indicatore va preso da solo, che conviene affiancarne diversi, magari cambiandoli di tanto in tanto, e soprattutto che i numeri andrebbero letti insieme a chi conosce il lavoro dall'interno. Diffidate, insomma, tanto di chi venera i numeri quanto di chi li disprezza.";

const conferenze: Question[] = [
  // Dasar
  ...choose(CONFERENZE, 1, { audio: BIAS }, [
    ["Che cos'è il bias di conferma secondo il docente?", ["la tendenza a privilegiare le informazioni che confermano le proprie convinzioni", "l'abitudine di cambiare spesso opinione", "un errore tipico delle persone poco istruite", "la capacità di ricordare soprattutto le notizie negative"], "Definisinya: kecenderungan mencari, mengingat, dan menafsirkan informasi 'in modo da confermare ciò che pensiamo già'. Dosen justru menolak anggapan bahwa ini tanda kurang cerdas."],
    ["Che cosa dice il docente sul rapporto tra istruzione e bias di conferma?", ["Le persone istruite non ne sono immuni e possono essere più brave a difendere le proprie idee.", "L'istruzione elimina il bias di conferma.", "Il bias colpisce quasi esclusivamente chi ha studiato poco.", "Le persone istruite cambiano idea più facilmente."], "'Anzi, le persone più istruite possono essere persino più abili nel trovare argomenti a sostegno delle proprie idee.' Anzi di sini menguatkan, bukan membantah."],
    ["Quale rimedio propone il docente?", ["chiedersi quale prova ci farebbe cambiare idea", "rinunciare ad avere opinioni", "evitare di leggere le notizie di cronaca", "consultare soltanto fonti neutrali"], "Obatnya 'chiedersi sistematicamente quale prova ci farebbe cambiare idea'. Tidak punya pendapat sama sekali disebut 'impossibile'."],
  ]),
  // Menengah
  ...choose(CONFERENZE, 2, { audio: PROSPETTIVA }, [
    ["A che cosa serviva lo specchio nell'esperimento?", ["a confrontare l'immagine dipinta con l'edificio reale", "a illuminare meglio il dipinto", "a dipingere il Battistero al rovescio", "a nascondere il foro allo spettatore"], "Pengamat melihat lukisan lewat cermin, lalu menurunkan cermin dan melihat Battistero asli: 'le due immagini coincidevano'."],
    ["Secondo il docente, che cosa succedeva prima di Brunelleschi?", ["I pittori rendevano la profondità, ma senza un metodo codificato.", "Nessun pittore sapeva suggerire la profondità.", "La prospettiva era già insegnata con regole precise.", "I pittori rifiutavano di rappresentare la profondità."], "'Non dobbiamo immaginare che prima di Brunelleschi nessuno sapesse rendere la profondità.' Para pelukis sudah melakukannya, tetapi 'in modo empirico, a occhio'."],
    ["Qual è, per il docente, la vera svolta?", ["la trasformazione di un'intuizione in un metodo trasmissibile", "l'invenzione dello specchio", "la costruzione del Battistero", "la scomparsa delle botteghe artigiane"], "'La novità fu trasformare un'intuizione in un metodo… Ed è proprio questo, più del singolo esperimento, a segnare una svolta.'"],
  ]),
  // Mahir
  ...choose(CONFERENZE, 3, { audio: GOODHART }, [
    ["Che cosa afferma il principio citato dal docente?", ["Un indicatore perde affidabilità quando diventa un traguardo da raggiungere.", "I numeri sono sempre più affidabili dei giudizi personali.", "Ogni obiettivo va misurato con un solo indicatore.", "Gli indicatori economici non si possono applicare alla sanità."], "'Quando una misura diventa un obiettivo, cessa di essere una buona misura': begitu diberi hadiah atau sanksi, orang mengoptimalkan angkanya, bukan hal yang diwakilinya."],
    ["A che cosa serve l'esempio dell'ospedale?", ["a mostrare come si possa migliorare un dato senza migliorare ciò che dovrebbe misurare", "a dimostrare che i ricoveri brevi danneggiano sempre i pazienti", "a criticare la gestione di un ospedale preciso", "a spiegare perché i ricoveri lunghi costano troppo"], "Pasien dipulangkan lebih cepat 'il che migliora il dato ma non necessariamente la loro salute'. Dosen tidak mengatakan bahwa rawat inap singkat selalu merugikan."],
    ["Quale conclusione trae il docente?", ["Bisogna usare più indicatori e leggerli con chi conosce il lavoro, senza rifiutare i numeri.", "Bisognerebbe smettere di misurare i risultati.", "Basta trovare l'indicatore perfetto e non cambiarlo mai.", "Solo valutatori esterni dovrebbero interpretare i dati."], "Menolak berhenti mengukur ('Niente affatto'); usulnya: beberapa indikator, sesekali diganti, dan dibaca bersama 'chi conosce il lavoro dall'interno', jadi bukan hanya penilai luar."],
  ]),
];

// ================= ASCOLTO: DIBATTITI E INTERVISTE =================

const VOTI =
  "Donna: Io sono convinta che i voti numerici, almeno alle elementari, facciano più danni che altro. Un bambino che prende cinque non capisce che cosa ha sbagliato, capisce soltanto di valere cinque. Un giudizio descrittivo, invece, gli dice che cosa sa fare e su che cosa deve ancora lavorare. Uomo: Sul principio posso anche essere d'accordo. Il problema è che molti genitori quei giudizi non li capiscono. Certe formule ministeriali sono più oscure di qualsiasi numero. Donna: Allora il problema è come vengono scritti, non il giudizio in sé. Uomo: Può darsi. Però non illudiamoci. Appena arrivano alle medie, i ragazzi ritrovano i voti, e il passaggio rischia di essere ancora più brusco.";

const TRADUTTRICE =
  "Uomo: Lei traduce narrativa dal tedesco da molti anni. Le faccio subito la domanda più banale. Che cosa significa essere fedeli a un testo? Donna: Guardi, la domanda è tutt'altro che banale. Se per fedeltà intendiamo restare attaccati alle parole, allora una buona traduzione è quasi sempre infedele. Io cerco di essere fedele all'effetto, cioè di far provare al lettore italiano ciò che prova il lettore tedesco. Uomo: E quando un gioco di parole è intraducibile? Donna: Lo perdo lì e magari lo recupero tre pagine dopo, in un punto dove l'originale non ce l'ha. È una forma di compensazione. Uomo: Non è un arbitrio? Donna: Lo sarebbe se lo facessi per vanità. Lo faccio perché il tono complessivo del libro non vada perduto. E mi impongo una regola precisa, non aggiungere mai nulla che l'autore non avrebbe potuto scrivere.";

const RESTITUZIONE =
  "Uomo: Continuare a esporre oggetti sottratti in epoca coloniale come se nulla fosse è, a mio avviso, indifendibile. Non si tratta di un gesto simbolico, ma di riconoscere che quei pezzi sono stati acquisiti in condizioni che oggi definiremmo senza esitazioni un saccheggio. Donna: Nessuno, credo, nega le responsabilità storiche. Ma ridurre la questione a un trasferimento di proprietà rischia di semplificarla. Ci sono casi in cui lo Stato d'origine non esiste più nella stessa forma, o in cui le comunità interessate non sono d'accordo tra loro su chi debba ricevere l'oggetto. Uomo: Mi permetta, ma questo argomento è stato usato per decenni proprio per non restituire nulla. Donna: Non lo nego, ed è per questo che non lo uso come alibi. Dico soltanto che la restituzione dovrebbe essere l'esito di un dialogo, caso per caso, e non un atto unilaterale con cui il museo si lava la coscienza. Uomo: Su questo, paradossalmente, siamo meno lontani di quanto sembri.";

const dibattiti: Question[] = [
  // Dasar
  ...choose(DIBATTITI, 1, { audio: VOTI }, [
    ["Perché la donna critica i voti numerici alle elementari?", ["Non spiegano al bambino che cosa deve migliorare.", "Sono troppo severi rispetto ai giudizi.", "I genitori non riescono a interpretarli.", "Cambiano troppo da una scuola all'altra."], "Anak yang dapat lima 'capisce soltanto di valere cinque'; penilaian deskriptif memberi tahu apa yang masih harus dikerjakan. Bahwa orang tua tidak paham adalah keberatan si pria tentang penilaian deskriptif."],
    ["Qual è la prima obiezione dell'uomo?", ["I giudizi descrittivi sono spesso scritti in modo poco chiaro per le famiglie.", "I numeri sono più giusti dei giudizi.", "I bambini preferiscono ricevere un voto.", "Scrivere giudizi richiede troppo tempo agli insegnanti."], "'Molti genitori quei giudizi non li capiscono. Certe formule ministeriali sono più oscure di qualsiasi numero.'"],
    ["Che cosa teme l'uomo alla fine della discussione?", ["che il ritorno ai voti alle medie sia difficile da affrontare", "che i bambini studino meno senza voti", "che i voti vengano aboliti anche alle medie", "che i genitori protestino contro la scuola"], "'Il passaggio rischia di essere ancora più brusco' = peralihan kembali ke nilai angka di SMP bisa makin mengejutkan."],
  ]),
  // Menengah
  ...choose(DIBATTITI, 2, { audio: TRADUTTRICE }, [
    ["Come intende la fedeltà la traduttrice?", ["come fedeltà all'effetto che il testo produce sul lettore", "come rispetto letterale di ogni parola", "come libertà di riscrivere il testo a piacere", "come adattamento ai gusti del traduttore"], "'Io cerco di essere fedele all'effetto.' Setia pada kata justru membuat terjemahan 'quasi sempre infedele'."],
    ["Che cosa fa quando un gioco di parole è intraducibile?", ["Lo compensa con un altro effetto in un punto diverso del testo.", "Aggiunge una nota a piè di pagina.", "Lo traduce comunque alla lettera.", "Lo elimina senza sostituirlo."], "'Lo perdo lì e magari lo recupero tre pagine dopo… È una forma di compensazione.'"],
    ["Quale limite si impone la traduttrice?", ["non introdurre nulla di estraneo allo stile e al mondo dell'autore", "non usare mai la compensazione", "non cambiare l'ordine delle frasi", "consultare l'autore per ogni scelta"], "'Non aggiungere mai nulla che l'autore non avrebbe potuto scrivere.' Kompensasi tetap ia pakai, tetapi dalam batas itu."],
  ]),
  // Mahir
  ...choose(DIBATTITI, 3, { audio: RESTITUZIONE }, [
    ["Qual è la posizione dell'uomo?", ["È ingiustificabile esporre quegli oggetti senza riconoscere come sono stati acquisiti.", "La restituzione sarebbe un gesto puramente simbolico.", "Gli oggetti dovrebbero restare nei musei con didascalie più chiare.", "La questione riguarda soltanto gli storici dell'arte."], "Ia menyebutnya 'indifendibile' dan menegaskan 'non si tratta di un gesto simbolico', melainkan mengakui adanya penjarahan."],
    ["Con quale argomento la donna complica la questione?", ["Non sempre è chiaro a chi debba essere restituito l'oggetto.", "Gli oggetti erano stati acquistati legalmente.", "I paesi d'origine non hanno musei adeguati.", "Il pubblico europeo ne sentirebbe la mancanza."], "Negara asal kadang tidak ada lagi dalam bentuk yang sama, atau komunitas tidak sepakat 'su chi debba ricevere l'oggetto'."],
    ["Che cosa intende la donna quando rifiuta un atto «con cui il museo si lava la coscienza»?", ["Una restituzione decisa da soli servirebbe più all'immagine del museo che alla giustizia.", "Il museo non ha nulla da rimproverarsi.", "Il museo dovrebbe pagare un risarcimento invece di restituire.", "Ogni restituzione è inutile."], "Ia mendukung restitusi sebagai hasil dialog 'caso per caso', bukan tindakan sepihak yang hanya menenangkan nurani museum. Karena itu si pria merasa mereka 'meno lontani di quanto sembri'."],
  ]),
];

// ================= ASCOLTO: SERVIZI RADIOFONICI =================

const ATTREZZI =
  "In un quartiere periferico di Parma ha aperto una biblioteca un po' particolare. Sugli scaffali non ci sono libri, ma trapani, scale, macchine da cucire e perfino tende da campeggio. Funziona come una normale biblioteca. Ci si iscrive con una piccola quota annuale, si prende in prestito l'attrezzo per una settimana e lo si restituisce. L'idea è nata da un gruppo di residenti che si è accorto di una cosa semplice. Molti attrezzi restano chiusi in un armadio per quasi tutto l'anno, e comprarli tutti è uno spreco di denaro e di materiali. I volontari controllano ogni oggetto al rientro e, se serve, lo riparano. E il sabato mattina organizzano laboratori in cui insegnano agli iscritti a fare piccole riparazioni da soli.";

const CASE_UN_EURO =
  "Case in vendita a un euro. La formula, lanciata da alcuni piccoli comuni per contrastare lo spopolamento, ha fatto il giro del mondo e ha attirato acquirenti da ogni continente. Ma come stanno andando davvero le cose? Il prezzo simbolico, va detto, è soltanto l'inizio. Chi acquista si impegna a ristrutturare l'immobile entro un termine fissato dal comune e a versare una cauzione, che perde se non rispetta l'accordo. I costi dei lavori, in edifici spesso disabitati da decenni, possono superare di gran lunga le previsioni, e non sorprende che una parte dei compratori abbia rinunciato. Chi è rimasto, tuttavia, racconta un'esperienza diversa. Più che una casa, dicono, hanno comprato un modo di vivere. Resta il nodo principale, sottolineato dagli stessi sindaci. Senza una scuola, un medico e una connessione internet decente, le case ristrutturate rischiano di diventare seconde case abitate un mese all'anno, e il paese di restare vuoto per gli altri undici.";

const RESILIENZA =
  "Ci sono parole che, a forza di essere ripetute, finiscono per non dire più nulla. Prendiamo resilienza. In origine era un termine tecnico, usato nello studio dei materiali per indicare la capacità di resistere a un urto senza spezzarsi. Dalla tecnica è passato alla psicologia e da lì, in un batter d'occhio, al linguaggio della politica e della pubblicità. Ed ecco che diventano resilienti le città, le aziende, le filiere, perfino le vacanze. Si dirà che è il destino di ogni lingua viva, e in parte è vero. Il guaio è che una parola buona per tutto rischia di diventare una parola che non impegna a nulla. Lodare la resilienza di una comunità colpita da un'alluvione può essere un modo elegante per elogiarne la sopportazione, invece di chiedersi perché l'alluvione abbia fatto tanti danni. Non propongo di bandire la parola, sarebbe ridicolo. Propongo soltanto, ogni volta che ci viene sulla punta della lingua, di domandarci che cosa, esattamente, stiamo cercando di non dire.";

const radio: Question[] = [
  // Dasar
  ...choose(RADIO, 1, { audio: ATTREZZI }, [
    ["Che cosa si può prendere in prestito nella biblioteca descritta?", ["attrezzi e oggetti di uso occasionale", "manuali di bricolage", "soltanto materiale da campeggio", "mobili usati"], "Di raknya bukan buku, melainkan bor, tangga, mesin jahit, bahkan tenda: alat yang jarang dipakai."],
    ["Da quale constatazione è nata l'idea?", ["Molti attrezzi restano inutilizzati per gran parte dell'anno.", "Gli attrezzi costano sempre di più.", "Nel quartiere mancavano negozi di ferramenta.", "La biblioteca comunale stava per chiudere."], "'Molti attrezzi restano chiusi in un armadio per quasi tutto l'anno', jadi membeli semuanya adalah pemborosan."],
    ["Che cosa fanno i volontari oltre a gestire i prestiti?", ["Controllano e riparano gli attrezzi e insegnano agli iscritti a ripararli.", "Vendono gli attrezzi che non servono più.", "Consegnano gli attrezzi a domicilio.", "Raccolgono fondi per acquistare libri."], "Mereka memeriksa dan memperbaiki alat yang kembali, dan setiap Sabtu pagi mengadakan lokakarya perbaikan."],
  ]),
  // Menengah
  ...choose(RADIO, 2, { audio: CASE_UN_EURO }, [
    ["Quali impegni ha chi compra una casa a un euro?", ["ristrutturarla entro un termine e versare una cauzione", "abitarci per tutto l'anno", "pagare una tassa speciale per dieci anni", "aprire un'attività commerciale in paese"], "Pembeli wajib merenovasi 'entro un termine fissato dal comune' dan membayar jaminan yang hangus bila melanggar."],
    ["Perché alcuni acquirenti hanno rinunciato?", ["I lavori si sono rivelati molto più costosi del previsto.", "Il comune ha alzato il prezzo delle case.", "Gli abitanti del paese erano ostili.", "Non hanno ottenuto i permessi edilizi."], "Biaya renovasi gedung yang lama kosong 'possono superare di gran lunga le previsioni'."],
    ["Qual è il problema principale secondo i sindaci?", ["Senza servizi essenziali, il paese rischia di restare vuoto gran parte dell'anno.", "Le case disponibili sono troppo poche.", "Gli acquirenti stranieri fanno salire i prezzi.", "I compratori non rispettano le regole edilizie."], "Tanpa sekolah, dokter, dan internet, rumah-rumah itu bisa menjadi rumah kedua yang dihuni sebulan dalam setahun."],
  ]),
  // Mahir
  ...choose(RADIO, 3, { audio: RESILIENZA }, [
    ["Da quale ambito proviene originariamente la parola «resilienza», secondo il commentatore?", ["dallo studio dei materiali", "dalla psicologia", "dal linguaggio pubblicitario", "dal lessico politico"], "Awalnya istilah teknis untuk ketahanan bahan terhadap benturan; psikologi, politik, dan iklan datang sesudahnya."],
    ["Quale rischio vede il commentatore nell'uso esteso della parola?", ["Che diventi un termine vago che non obbliga a nessuna riflessione.", "Che sostituisca parole straniere più precise.", "Che venga capito soltanto dagli specialisti.", "Che perda il suo significato tecnico originario."], "'Una parola buona per tutto rischia di diventare una parola che non impegna a nulla.'"],
    ["Che cosa suggerisce l'esempio dell'alluvione?", ["Esaltare la capacità di sopportazione può distogliere l'attenzione dalle cause del danno.", "Le comunità colpite non sono davvero resilienti.", "Le alluvioni sono eventi inevitabili.", "La parola andrebbe vietata nei giornali."], "Memuji ketahanan bisa menggantikan pertanyaan 'perché l'alluvione abbia fatto tanti danni'. Ia tegas tidak ingin melarang kata itu ('sarebbe ridicolo')."],
  ]),
];

// ================= LETTURA: SAGGI E ARTICOLI DI OPINIONE =================

const NOIA =
  "ELOGIO DELLA NOIA\nC'è una frase che quasi tutti i genitori temono più di un capriccio: «Mi annoio». Davanti a essa la reazione istintiva è riempire il vuoto con un'attività, un corso, uno schermo. Eppure la noia, purché non diventi una condizione permanente, ha una funzione preziosa. È nel tempo vuoto che un bambino impara a inventarsi un gioco, a osservare ciò che lo circonda, a tollerare l'attesa. Un'agenda piena dal lunedì al sabato, per quanto ricca di stimoli, gli toglie proprio questa possibilità, insegnandogli implicitamente che il divertimento deve sempre arrivare dall'esterno. Non si tratta di abbandonare i figli a sé stessi, né di demonizzare le attività organizzate. Si tratta, più modestamente, di lasciare libero qualche pomeriggio e di resistere alla tentazione di riempirlo al primo lamento.";

const RECENSIONI =
  "IL TIRANNO A CINQUE STELLE\nNon c'è ristorante, albergo o idraulico che sfugga al giudizio delle recensioni online. In teoria si tratta di una conquista democratica: il parere del cliente comune, un tempo irrilevante, pesa quanto quello del critico di professione. In pratica il sistema mostra crepe evidenti. Le recensioni false sono difficili da individuare, e una manciata di giudizi negativi può affossare un piccolo esercizio senza che il titolare abbia strumenti efficaci per replicare. C'è poi un effetto più sottile. Sapendo di essere valutati su una scala da uno a cinque, molti gestori finiscono per inseguire ciò che il cliente medio premia, rinunciando a scelte coraggiose che potrebbero spiazzarlo. Il risultato è un'uniformità rassicurante, in cui tutto è «buono» e quasi nulla è memorabile. Il problema, dunque, non è la recensione in sé, ma l'abitudine di trattare una media numerica come se fosse un verdetto.";

const MERITO =
  "LE AMBIGUITÀ DEL MERITO\nChi potrebbe dichiararsi contrario al merito? La parola gode di un consenso pressoché unanime, ed è proprio questa unanimità a renderla sospetta. Va ricordato, intanto, che il termine «meritocrazia» nacque con un'intenzione critica: il sociologo britannico che lo rese celebre, alla fine degli anni Cinquanta, descriveva una distopia, non un ideale. In una società che seleziona rigorosamente i più capaci, osservava, chi resta in basso non può più consolarsi attribuendo la propria posizione alla sorte o all'ingiustizia, mentre chi sta in alto si convince di meritare ogni privilegio. Il punto, beninteso, non è difendere il nepotismo o le raccomandazioni, che restano una piaga. Il punto è che il merito non è una grandezza che si misura nel vuoto: le capacità che una società premia dipendono da ciò che essa valorizza, e le opportunità di svilupparle sono distribuite in modo tutt'altro che uniforme. Una meritocrazia che ignori questi presupposti finisce per legittimare, con il linguaggio dell'equità, le disuguaglianze di partenza che dovrebbe invece correggere.";

const saggi: Question[] = [
  // Dasar
  ...choose(SAGGI, 1, { passage: NOIA }, [
    ["Qual è, secondo l'autore, la reazione istintiva dei genitori alla noia dei figli?", ["proporre subito qualcosa per occupare il tempo", "rimproverare i figli per la loro pigrizia", "lasciare i figli da soli", "ignorare del tutto il lamento"], "'La reazione istintiva è riempire il vuoto con un'attività, un corso, uno schermo.'"],
    ["Che cosa insegna implicitamente un'agenda troppo piena?", ["che il divertimento deve sempre venire dall'esterno", "che lo studio conta più del gioco", "che la noia è un segno di intelligenza", "a organizzare da soli il proprio tempo"], "Jadwal penuh 'insegnandogli implicitamente che il divertimento deve sempre arrivare dall'esterno'. Mengatur waktu sendiri justru yang hilang."],
    ["Che cosa propone l'autore?", ["lasciare ai figli qualche pomeriggio non programmato", "eliminare le attività organizzate", "vietare gli schermi in casa", "iscrivere i figli a corsi di creatività"], "Penulis menolak 'demonizzare le attività organizzate'; usulnya sederhana: 'lasciare libero qualche pomeriggio'."],
  ]),
  // Menengah
  ...choose(SAGGI, 2, { passage: RECENSIONI }, [
    ["Perché le recensioni online sono, «in teoria», una conquista democratica?", ["Danno al parere di ogni cliente un peso paragonabile a quello di un esperto.", "Sono gratuite per tutti i consumatori.", "Sono scritte soprattutto da critici professionisti.", "Permettono ai titolari di rispondere facilmente."], "'Il parere del cliente comune… pesa quanto quello del critico di professione.' Pemilik usaha justru 'senza strumenti efficaci per replicare'."],
    ["Quale «effetto più sottile» descrive l'autore?", ["Molti gestori evitano le scelte originali per piacere al cliente medio.", "I clienti smettono di frequentare i ristoranti.", "I critici professionisti perdono il lavoro.", "Le recensioni diventano sempre più lunghe."], "Pengelola 'finiscono per inseguire ciò che il cliente medio premia, rinunciando a scelte coraggiose', hasilnya keseragaman."],
    ["Quale tesi sostiene l'autore nella conclusione?", ["L'errore sta nel considerare un punteggio medio come un giudizio definitivo.", "Le recensioni online andrebbero abolite.", "I gestori dovrebbero ignorare le recensioni.", "Solo i critici dovrebbero poter scrivere recensioni."], "'Il problema… non è la recensione in sé, ma l'abitudine di trattare una media numerica come se fosse un verdetto.'"],
  ]),
  // Mahir
  ...choose(SAGGI, 3, { passage: MERITO }, [
    ["Che cosa ricorda l'autore sull'origine del termine «meritocrazia»?", ["Fu reso celebre per descrivere in chiave critica una società immaginaria.", "Nacque per celebrare un modello di società ideale.", "Fu introdotto da un economista per misurare la produttività.", "Nacque nel linguaggio politico italiano."], "Sosiolog Inggris itu 'descriveva una distopia, non un ideale': istilahnya lahir dengan maksud kritis."],
    ["Secondo il sociologo citato, quale conseguenza avrebbe una selezione rigorosa dei più capaci?", ["Chi sta in basso perderebbe ogni giustificazione consolatoria e chi sta in alto si sentirebbe legittimato.", "Le disuguaglianze sociali scomparirebbero.", "Il nepotismo diventerebbe più diffuso.", "Tutti avrebbero finalmente le stesse opportunità."], "Yang di bawah tak bisa lagi menyalahkan nasib atau ketidakadilan, yang di atas merasa pantas atas semua hak istimewanya."],
    ["Qual è la tesi centrale dell'autore?", ["Se ignora le disuguaglianze di partenza, il merito può finire per giustificarle.", "Le raccomandazioni sono preferibili a una selezione rigida.", "Il merito è un concetto privo di qualsiasi valore.", "Ogni forma di selezione andrebbe abolita."], "Kalimat terakhir: meritokrasi yang mengabaikan prasyarat itu 'finisce per legittimare… le disuguaglianze'. Nepotisme tetap disebut 'una piaga', dan penulis tidak menolak merit sama sekali."],
  ]),
];

// ================= LETTURA: TESTI LETTERARI E NARRATIVI =================

const BOTTEGA =
  "Il giorno in cui chiuse la bottega, Arturo arrivò alle sette come sempre, alzò la saracinesca a metà e si sedette dietro il bancone. Non c'era più niente da vendere. Gli scaffali, che per quarant'anni avevano ospitato bottoni, nastri e rocchetti di filo di ogni colore, mostravano adesso il legno chiaro dei ripiani, segnato qua e là dai cerchi della polvere. Verso le dieci entrò la signora Bice, che non comprava nulla da anni ma passava ogni mattina «per vedere se era ancora vivo». Si guardò intorno, non disse niente e gli posò sul bancone un sacchetto di biscotti ancora caldi. Arturo la ringraziò con un cenno del capo. Rimasero lì, lui da una parte e lei dall'altra del bancone, come avevano fatto mille altre volte, finché il sole non arrivò a illuminare il pavimento fino alla porta.";

const RITORNO =
  "Tornai in paese dopo undici anni, convinto di trovarlo cambiato. Era cambiato, infatti, ma non come avevo immaginato. Il bar della piazza aveva un'insegna nuova e lo stesso barista, più calvo e più gentile; la scuola elementare era stata chiusa e trasformata in un centro per anziani, il che, mi dissi, aveva una sua logica crudele. Quello che non era cambiato affatto era il modo in cui mi guardavano. Per tutti restavo «il figlio del maestro, quello che è andato a Milano», come se in quegli undici anni non avessi fatto altro che andarci, a Milano, senza mai arrivarci davvero. All'inizio la cosa mi irritò. Poi, una sera, sorpresi me stesso a chiamare il barista con il soprannome che aveva da ragazzo e che lui, probabilmente, detestava. Capii allora che anch'io li avevo lasciati fermi lì, al giorno della mia partenza, e che non avevo alcun diritto di lamentarmi.";

const CASSETTO =
  "Mia madre aveva un rapporto singolare con gli oggetti rotti. Non li buttava, ma neppure li aggiustava: li riponeva in un cassetto della credenza che in famiglia chiamavamo, con un'ironia che lei sola fingeva di non cogliere, «l'ospedale». Vi finivano tazze senza manico, orologi fermi, un ventaglio con due stecche spezzate, gli occhiali di mio nonno, morto prima che io nascessi. Ogni tanto, la domenica pomeriggio, apriva il cassetto, ne estraeva un oggetto, lo rigirava tra le mani con l'aria di chi valuta una diagnosi e lo rimetteva al suo posto. Solo molti anni dopo, svuotando la casa, ho capito che quel cassetto non era un ospedale ma un luogo di sepoltura differita, un modo per non decidere, per non ammettere che certe cose erano finite. E ho capito, con un certo sgomento, che anch'io, nel mio cassetto, conservavo le stesse cose. Non oggetti, beninteso. Conversazioni.";

const letterari: Question[] = [
  // Dasar
  ...choose(LETTERARI, 1, { passage: BOTTEGA }, [
    ["Che cosa vendeva la bottega di Arturo?", ["articoli di merceria", "dolci e biscotti", "mobili di legno", "giornali e riviste"], "Raknya dulu berisi kancing, pita, dan gulungan benang: toko perlengkapan jahit (merceria). Biskuit dibawa oleh Bice."],
    ["Perché la signora Bice passava ogni mattina dalla bottega?", ["per accertarsi che Arturo stesse bene", "per comprare bottoni e nastri", "per aiutarlo a chiudere il negozio", "per portargli il giornale"], "Ia 'non comprava nulla da anni' dan datang 'per vedere se era ancora vivo', ungkapan setengah bercanda untuk memastikan Arturo baik-baik saja."],
    ["Quale atmosfera prevale nella scena finale?", ["una malinconia quieta, fatta di gesti abituali più che di parole", "una rabbia trattenuta per la chiusura", "l'allegria per l'inizio della pensione", "una tensione crescente tra i due personaggi"], "Mereka diam berdua 'come avevano fatto mille altre volte' sampai matahari menerangi lantai: sedih tetapi tenang, tanpa kata-kata."],
  ]),
  // Menengah
  ...choose(LETTERARI, 2, { passage: RITORNO }, [
    ["Che cosa intende il narratore con «una sua logica crudele»?", ["La trasformazione della scuola in centro per anziani riflette l'invecchiamento del paese.", "La scuola era stata chiusa per punire gli abitanti.", "Nel centro per anziani lavorano gli ex maestri.", "Il centro per anziani è più bello della vecchia scuola."], "Sekolah dasar tutup (tak ada anak) dan diganti panti lansia: logis tetapi pahit, karena desa menua."],
    ["Come vedono il narratore gli abitanti del paese?", ["Lo identificano ancora con suo padre e con la sua partenza.", "Come uno sconosciuto appena arrivato.", "Come un uomo che ha avuto successo in città.", "Come il nuovo maestro della scuola."], "Ia tetap 'il figlio del maestro, quello che è andato a Milano', seolah hidupnya terhenti pada hari kepergiannya."],
    ["Che cosa capisce il narratore alla fine?", ["Anche lui aveva fissato gli altri nell'immagine del passato.", "Il barista era sempre stato un suo nemico.", "Non avrebbe mai dovuto tornare in paese.", "Il paese era rimasto identico a prima."], "Saat memanggil barista dengan julukan masa remajanya, ia sadar 'anch'io li avevo lasciati fermi lì', jadi tak berhak mengeluh."],
  ]),
  // Mahir
  ...choose(LETTERARI, 3, { passage: CASSETTO }, [
    ["Che cosa faceva la madre con gli oggetti rotti?", ["Li conservava senza buttarli né ripararli.", "Li riparava la domenica pomeriggio.", "Li regalava ai vicini di casa.", "Li vendeva a un rigattiere."], "'Non li buttava, ma neppure li aggiustava.' Pada hari Minggu ia hanya mengamatinya lalu mengembalikannya."],
    ["Come reinterpreta il narratore, da adulto, il cassetto?", ["come un modo per rinviare all'infinito la presa d'atto di una perdita", "come un luogo dove gli oggetti venivano curati", "come una collezione di oggetti di valore", "come una mania priva di qualsiasi significato"], "'Un luogo di sepoltura differita, un modo per non decidere, per non ammettere che certe cose erano finite.'"],
    ["Che cosa rivela la parola finale, «Conversazioni»?", ["Il narratore riconosce in sé la stessa incapacità di chiudere i conti, ma con questioni affettive irrisolte.", "Il narratore conserva le registrazioni delle telefonate con la madre.", "Il narratore parlava spesso con la madre del cassetto.", "Il narratore non ha ereditato nulla dalla madre."], "'Anch'io… conservavo le stesse cose. Non oggetti… Conversazioni': percakapan yang belum tuntas yang tak berani ia akhiri, sama seperti benda rusak sang ibu."],
  ]),
];

// ================= LETTURA: RIORDINARE UN TESTO =================

const riordinare: Question[] = [
  // Dasar
  riordina(
    1,
    [
      "Il consiglio comunale di una cittadina veneta ha approvato un regolamento che vieta piatti e bicchieri di plastica monouso durante le sagre e le feste di quartiere.",
      "La misura, che entrerà in vigore dopo un periodo di prova di sei mesi, ha suscitato reazioni contrastanti.",
      "Le associazioni ambientaliste l'hanno accolta con favore, ricordando che una sola festa può produrre migliaia di stoviglie da buttare.",
      "Gli organizzatori delle sagre, al contrario, lamentano costi aggiuntivi difficili da sostenere per realtà che si reggono sul volontariato.",
      "Per venire incontro a queste preoccupazioni, il Comune ha annunciato che metterà a disposizione gratuitamente lavastoviglie mobili e stoviglie riutilizzabili.",
    ],
    "Berita: keputusan → 'la misura' memicu reaksi berbeda → pihak yang setuju → 'al contrario' pihak yang keberatan → 'queste preoccupazioni' merujuk keluhan penyelenggara.",
  ),
  riordina(
    1,
    [
      "Gentile dottoressa Ferraro, La ringrazio per avermi concesso il colloquio di martedì scorso e per il tempo che mi ha dedicato.",
      "Come Le avevo anticipato, sono molto interessata alla posizione di responsabile della comunicazione, che corrisponde pienamente al mio percorso professionale.",
      "Proprio per questo mi dispiace che, quando mi è stato chiesto un esempio di campagna da me curata, io non ne abbia illustrato a sufficienza i risultati.",
      "Mi permetto pertanto di allegare una breve scheda che ne riassume obiettivi, strumenti ed esiti.",
      "Resto a Sua disposizione per qualsiasi chiarimento e Le porgo i miei più cordiali saluti.",
    ],
    "Surat formal: terima kasih → minat pada posisi → 'proprio per questo' (karena sangat berminat) menyesali penjelasan yang kurang → 'pertanto' lampiran ('ne' = kampanye tadi) → penutup.",
  ),
  riordina(
    1,
    [
      "Quando Giulia ricevette la lettera dell'università di Uppsala, la lasciò chiusa sul tavolo per un'intera giornata.",
      "Non aveva paura di un rifiuto; aveva paura, semmai, di essere accettata.",
      "Essere accettata, infatti, avrebbe significato partire e lasciare il lavoro, l'appartamento appena arredato e, soprattutto, Marco.",
      "La sera, quando lui rientrò, fu proprio Marco ad aprire la busta, dopo averle chiesto il permesso con lo sguardo.",
      "Lesse in silenzio, poi sorrise e le disse soltanto: «Allora si parte, tutti e due».",
    ],
    "Surat tak dibuka → alasannya: takut justru diterima → 'essere accettata, infatti' menjelaskan ketakutan itu, Marco disebut pertama kali → 'lui… Marco' membuka amplop → reaksi Marco.",
  ),
  // Menengah
  riordina(
    2,
    [
      "Si sente spesso dire che i traduttori automatici renderanno superfluo lo studio delle lingue straniere.",
      "L'argomento ha una sua plausibilità: per leggere un menù o chiedere un'indicazione, uno smartphone basta e avanza.",
      "Ridurre una lingua a uno strumento per scambiare informazioni, però, significa ignorarne la dimensione più profonda.",
      "Imparare una lingua vuol dire anche entrare in un altro modo di organizzare l'esperienza, di scherzare, di essere gentili o scortesi.",
      "Ed è proprio questo ingresso in un altro mondo che nessun dispositivo, per quanto sofisticato, può compiere al posto nostro.",
    ],
    "Tesis umum → 'l'argomento' diakui sebagian → 'però' bantahan → penjelasan 'dimensione più profonda' (entrare in un altro modo…) → 'questo ingresso' merangkum kalimat sebelumnya.",
  ),
  riordina(
    2,
    [
      "Tra il Seicento e l'Ottocento, per molti giovani aristocratici del Nord Europa, il viaggio in Italia era una tappa quasi obbligata della formazione.",
      "Il cosiddetto Grand Tour poteva durare mesi o persino anni, e toccava di solito Venezia, Firenze, Roma e Napoli.",
      "Lo scopo dichiarato di un viaggio così lungo era studiare l'arte classica e rinascimentale, perfezionare le lingue e frequentare la buona società.",
      "Non di rado, però, i viaggiatori si dedicavano anche a passatempi assai meno edificanti, con grande preoccupazione delle famiglie rimaste a casa.",
      "Di queste esperienze restano numerosi diari e lettere, che costituiscono una fonte preziosa per gli storici.",
    ],
    "'Il viaggio in Italia' → diberi nama 'il cosiddetto Grand Tour' → 'lo scopo dichiarato di un viaggio così lungo' (merujuk 'mesi o persino anni') → 'però… anche' kenyataan yang kurang terpuji → 'queste esperienze' sebagai penutup.",
  ),
  riordina(
    2,
    [
      "Il nuovo romanzo di Elisa Martelli si apre con una scena apparentemente banale: una donna che aspetta un autobus sotto la pioggia.",
      "Per una cinquantina di pagine sembra che non accada nulla, e il lettore impaziente potrebbe essere tentato di abbandonare il libro.",
      "Sarebbe un errore, perché è proprio in quella lentezza che l'autrice costruisce, dettaglio dopo dettaglio, il mondo interiore della protagonista.",
      "Quando finalmente l'autobus arriva, e con esso la notizia che le cambierà la vita, il lettore è ormai così vicino alla protagonista da sentirne il colpo come proprio.",
      "Non tutto, beninteso, è riuscito: il finale, troppo frettoloso, lascia irrisolti alcuni fili importanti.",
      "Resta comunque uno dei romanzi più intensi e meno prevedibili tra quelli che ci è capitato di leggere.",
    ],
    "Resensi: adegan pembuka → kesan lambat → 'sarebbe un errore' (meninggalkan buku) → bus akhirnya datang → 'beninteso' kelemahan → 'resta comunque' penilaian akhir.",
  ),
  // Mahir
  riordina(
    3,
    [
      "Si tende a considerare l'oblio come un semplice difetto della memoria, una falla da riparare.",
      "Eppure una memoria che trattenesse ogni cosa sarebbe, più che un dono, una condanna.",
      "Lo sa bene chi ha letto il racconto di Borges sull'uomo incapace di dimenticare, prigioniero di un presente gremito di dettagli e perciò quasi incapace di pensare.",
      "Pensare, infatti, significa anzitutto astrarre, cioè trascurare le differenze per cogliere ciò che accomuna.",
      "Ne deriva che dimenticare non è soltanto un limite, ma la condizione stessa di ogni generalizzazione.",
      "Il che, beninteso, non autorizza a celebrare l'amnesia: anche l'oblio, come la memoria, va esercitato con discernimento.",
    ],
    "Anggapan umum → 'eppure' pembalikan → 'lo sa bene' ('lo' = gagasan sebelumnya) contoh Borges → 'pensare, infatti' mengambil kata 'pensare' → 'ne deriva' kesimpulan → 'il che, beninteso' pembatasan akhir.",
  ),
  riordina(
    3,
    [
      "Che una pastiglia priva di principi attivi possa alleviare alcuni sintomi è noto da tempo: è il cosiddetto effetto placebo.",
      "Meno noto è il suo rovescio, l'effetto nocebo, per cui l'aspettativa di un danno finisce per produrlo, almeno in parte.",
      "Nelle sperimentazioni cliniche, ad esempio, non pochi pazienti che ricevono una semplice pastiglia di zucchero riferiscono disturbi simili agli effetti collaterali descritti per il farmaco vero.",
      "Il fenomeno pone ai medici un dilemma tutt'altro che teorico.",
      "Da un lato, infatti, essi hanno il dovere di informare il paziente dei possibili effetti collaterali; dall'altro, sanno che proprio quell'informazione può contribuire a provocarli.",
      "La soluzione, secondo alcuni studiosi, non sta nel tacere, ma nel modo di comunicare: presentare i rischi senza drammatizzarli e ricordare che la maggior parte dei pazienti non ne soffre.",
    ],
    "Placebo (sudah dikenal) → 'meno noto… il suo rovescio' nocebo → 'ad esempio' bukti → 'il fenomeno' menimbulkan dilema → 'da un lato… dall'altro' isi dilema → 'la soluzione'.",
  ),
  riordina(
    3,
    [
      "Mio nonno non parlava mai della guerra, e noi avevamo imparato presto a non chiedergliene.",
      "Fu dunque con stupore che, il giorno del suo novantesimo compleanno, lo sentimmo cominciare un racconto con le parole «Nell'inverno del '44».",
      "Non raccontò battaglie né atti di eroismo, ma una notte passata in un fienile con un soldato nemico, più giovane di lui, che piangeva in una lingua che non capiva.",
      "Quando ebbe finito, nessuno di noi osò fare domande, e lui tornò a tagliare la torta come se niente fosse.",
      "Solo anni dopo, riordinando le sue carte, trovai la fotografia sbiadita di un ragazzo in divisa, con un nome tedesco scritto a matita sul retro.",
      "Non ho mai saputo se fosse lui, il soldato del fienile, e ho deciso che, in fondo, preferisco non saperlo.",
    ],
    "Kakek tak pernah bercerita → 'dunque con stupore' ia mulai bercerita → isi cerita → 'quando ebbe finito' → 'solo anni dopo' foto → refleksi akhir tentang 'il soldato del fienile'.",
  ),
];

// ================= STRUTTURE: FORME COMPLESSE =================

const forme: Question[] = [
  // Dasar
  forma(1, "Era impossibile che Paolo non ___ niente: era presente quando ne abbiamo parlato.", ["sapesse", "sa", "sappia", "saprebbe"], "'Era impossibile che' (kalimat utama lampau) + kejadian bersamaan → congiuntivo imperfetto 'sapesse'. 'Sappia' cocok bila kalimat utama di masa kini (È impossibile che…)."),
  forma(1, "In questo negozio, da sempre, ___ soltanto prodotti del territorio.", ["si vendono", "si vende", "si vendano", "vengono venduto"], "Si passivante: kata kerja mengikuti subjek jamak 'prodotti' → si vendono. 'Si vende prodotti' terdengar dalam ragam lisan, tetapi dalam bahasa baku dianggap salah."),
  formaGap(
    1,
    "[0] la lettera, Marta scoppiò a ridere. [1] di aver capito male, la rilesse ad alta voce. Gli ospiti, [2] dalla scena, le chiesero di che cosa si trattasse.",
    [
      ["Letta", "Letto", "Leggente"],
      ["Temendo", "Temuta", "Temente"],
      ["incuriositi", "incuriosendo", "incuriosenti"],
    ],
    "Participio assoluto 'letta la lettera' menyesuaikan dengan objeknya (feminin). Gerundio 'temendo' = karena khawatir, subjeknya sama (Marta). 'Incuriositi dalla scena' adalah participio pasif jamak untuk 'gli ospiti'.",
  ),
  // Menengah
  forma(2, "Se tu fossi una persona più prudente, ieri non ___ quel contratto senza leggerlo.", ["avresti firmato", "firmeresti", "avessi firmato", "firmavi"], "Periodo ipotetico campuran: syarat yang berlaku umum/sekarang (fossi più prudente) + akibat di masa lalu (ieri) → condizionale passato 'avresti firmato'."),
  formaGap(
    2,
    "Il direttore voleva che tutti [0] il rapporto entro venerdì, ma temo che finora nessuno lo [1]. Se lo [2] in tempo, adesso non ci troveremmo in questa situazione.",
    [
      ["leggessero", "leggano", "avranno letto"],
      ["abbia letto", "ha letto", "avrebbe letto"],
      ["avessimo letto", "avremmo letto", "abbiamo letto"],
    ],
    "'Voleva che' (lampau) → congiuntivo imperfetto. 'Temo che' (kini) + kejadian yang sudah lewat ('finora') → congiuntivo passato 'abbia letto'. Syarat lampau dengan akibat kini (adesso… troveremmo) → se + congiuntivo trapassato.",
  ),
  forma(2, "Il quadro, ___ da un collezionista privato negli anni Trenta, è stato poi donato al museo.", ["acquistato", "acquistando", "avendo acquistato", "acquistante"], "Lukisan itu dibeli (pasif), jadi dipakai participio passato 'acquistato'. 'Avendo acquistato' bermakna aktif: seolah lukisan yang membeli."),
  // Mahir
  forma(3, "Quel giorno mi salutò freddamente, come se non ci ___ mai visti prima.", ["fossimo", "saremmo", "siamo", "eravamo"], "'Come se' selalu diikuti congiuntivo; peristiwa sebelum waktu cerita → congiuntivo trapassato 'ci fossimo visti'."),
  formaGap(
    3,
    "Chiunque [0] l'autore di quel messaggio, non ha certo agito in buona fede. Che io [1], nessuno ha ancora rivendicato la responsabilità, e il messaggio è stato diffuso senza che nessuno se ne [2] accorto.",
    [
      ["sia", "è", "sarà"],
      ["sappia", "so", "sapessi"],
      ["sia", "è", "sarebbe"],
    ],
    "'Chiunque' sebagai pronomina tak tentu + congiuntivo (sia). 'Che io sappia' = sejauh yang saya tahu, ungkapan tetap. 'Senza che' dalam bahasa baku menuntut congiuntivo → se ne sia accorto.",
  ),
  forma(3, "Quando si è giovani, si è spesso ___ e poco disposti ad aspettare.", ["impazienti", "impaziente", "impazientemente", "impazienza"], "Dengan si impersonale + essere, adjektiva atau participio pelengkap memakai bentuk jamak (si è stanchi, si è impazienti), walau kata kerjanya tunggal."),
];

// ================= STRUTTURE: LESSICO ED ESPRESSIONI IDIOMATICHE =================

const lessico: Question[] = [
  // Dasar
  parola(1, "«Avere le mani bucate» significa:", ["spendere il denaro con troppa facilità", "essere molto maldestri", "lavorare senza sosta", "rubare piccole somme"], "'Tangan berlubang': uang cepat habis karena boros. Bukan soal ceroboh (maldestro)."),
  parola(1, "Dopo lo scandalo, il ministro ha ___ le dimissioni.", ["rassegnato", "rinunciato", "riscosso", "rassicurato"], "Kolokasi baku: rassegnare le dimissioni = mengajukan pengunduran diri. 'Rinunciare' perlu 'a' (rinunciare all'incarico)."),
  parola(1, "«Essere al verde» significa:", ["non avere più soldi", "essere inesperti", "vivere in campagna", "essere in ottima salute"], "Essere al verde = tidak punya uang sama sekali. Untuk 'belum berpengalaman' biasanya dipakai 'alle prime armi'."),
  // Menengah
  parola(2, "«Tagliare la testa al toro» significa:", ["risolvere una questione in modo netto e definitivo", "affrontare un pericolo con coraggio", "litigare in modo violento", "rinviare una decisione difficile"], "Tagliare la testa al toro = memutus perdebatan dengan keputusan tegas, mengakhiri keraguan."),
  parola(2, "Nel suo intervento, il relatore si è limitato ad ___ al problema, senza approfondirlo.", ["accennare", "accertare", "accedere", "accorgersi"], "Accennare a qualcosa = menyinggung sekilas. 'Accedere a' = mengakses/masuk; 'accertare' = memastikan, tanpa 'a'."),
  parola(2, "Nella frase «Le sue visite erano sporadiche», «sporadiche» ha un significato vicino a:", ["saltuarie", "regolari", "brevi", "improvvise"], "Sporadico = jarang dan tidak teratur, sinonimnya saltuario. 'Improvviso' berarti mendadak, bukan jarang."),
  // Mahir
  parola(3, "«Menare il can per l'aia» significa:", ["tirarla per le lunghe senza arrivare al punto", "cambiare continuamente opinione", "lavorare duramente in campagna", "costringere qualcuno a obbedire"], "Menare il can per l'aia = mengulur-ulur waktu, berputar-putar tanpa menyelesaikan masalah."),
  parola(3, "«Questa traduzione è un lavoro da certosino.» Si tratta di un lavoro:", ["che richiede pazienza e precisione minuziosa", "svolto in completo isolamento", "pagato pochissimo", "fatto in fretta e senza cura"], "Para biarawan Kartusian (certosini) terkenal dengan kerja tangan yang teliti dan sabar; ungkapan ini memuji ketelitian."),
  parola(3, "Le dichiarazioni del portavoce hanno ___ un acceso dibattito sui social.", ["innescato", "inserito", "insinuato", "intercettato"], "Innescare (harfiah: menyalakan sumbu) = memicu, berkolokasi dengan dibattito, polemica, reazione. Insinuare = menyindir/menyiratkan."),
];

// ================= STRUTTURE: RIFORMULAZIONE DI REGISTRO =================

const registri: Question[] = [
  // Dasar
  registro(1, "Frase informale: «Mi dispiace, ma domani non ce la faccio a venire.» Quale riformulazione è adatta a un'e-mail formale a un docente?", ["Mi rincresce comunicarLe che domani non mi sarà possibile essere presente.", "Mi rincresce comunicarti che domani non mi sarà possibile essere presente.", "Purtroppo domani non ce la faccio proprio, mi scusi.", "Le comunico che domani non vengo, va bene?"], "Formal penuh memakai Lei (comunicarLe) dan ungkapan baku 'non mi sarà possibile'. Opsi 'comunicarti' memakai tu; 'non ce la faccio' dan 'va bene?' khas lisan."),
  registro(1, "Quale frase è l'equivalente informale di «La invitiamo a prendere visione del regolamento allegato»?", ["Dai un'occhiata al regolamento che ti ho mandato.", "Si prega di consultare il regolamento allegato.", "Ti invitiamo a prendere visione del regolamento allegato.", "Le chiediamo cortesemente di leggere il regolamento."], "'Dai un'occhiata' + tu = santai. Opsi lain tetap formal, atau hanya mengganti Lei menjadi tu tanpa mengubah kosakata birokratis (prendere visione)."),
  registro(1, "In una relazione formale, quale espressione sostituisce meglio «un sacco di gente»?", ["un numero considerevole di persone", "tantissima gente", "un mucchio di persone", "una marea di gente"], "'Un numero considerevole di persone' netral dan baku. 'Un mucchio', 'una marea', dan 'tantissima gente' khas ragam lisan."),
  // Menengah
  registro(2, "Riformulazione in registro burocratico di «Se non paghi entro il 30, ti tocca pagare la multa»:", ["In caso di mancato pagamento entro il giorno 30, sarà applicata la sanzione prevista.", "Se non paga entro il 30, Le tocca pagare la multa.", "Qualora non pagasse entro il 30, si beccherà una multa.", "Nel caso che non paghi entro il 30, ti verrà fatta la multa."], "Gaya birokratis memakai nominalisasi (in caso di mancato pagamento) dan pasif impersonal (sarà applicata la sanzione). 'Ti tocca', 'si beccherà', 'ti verrà fatta' tetap informal."),
  registro(2, "Quale frase è adatta a un verbale di riunione al posto di «Sul bilancio abbiamo litigato per ore»?", ["La discussione sul bilancio si è protratta a lungo, con posizioni divergenti.", "Sul bilancio ci siamo scannati per ore.", "Sul bilancio si è discusso tantissimo, un vero casino.", "Sul bilancio è venuta fuori una lunga litigata."], "Notulen memakai bahasa netral dan impersonal: 'si è protratta', 'posizioni divergenti'. Opsi lain memakai kata kasar atau sehari-hari (scannarsi, casino, litigata)."),
  registro(2, "«Il dottor Rossi si è momentaneamente allontanato dall'ufficio.» Come lo direbbe, con lo stesso significato, un collega a un amico comune?", ["Rossi è uscito un attimo.", "Rossi si è momentaneamente allontanato dalla sede.", "Il dottor Rossi risulta assente.", "Rossi è venuto a mancare."], "'È uscito un attimo' = santai dan maknanya sama. Awas: 'è venuto a mancare' berarti meninggal dunia; 'risulta assente' tetap formal dan tidak menyebut 'sebentar'."),
  // Mahir
  registro(3, "Riformulazione in registro accademico di «Questa teoria non sta in piedi perché si basa su pochi dati»:", ["La teoria appare scarsamente fondata, poiché poggia su una base empirica limitata.", "La teoria non regge, dato che i dati sono pochini.", "Questa teoria è campata in aria, visto che ha pochi dati.", "La teoria non sta in piedi, poggiando su una base empirica limitata."], "Ragam akademik: penilaian yang diperhalus (appare scarsamente fondata) dan istilah teknis (base empirica). 'La teoria non sta in piedi, poggiando su…' mencampur idiom lisan 'non sta in piedi' dengan bahasa akademik."),
  registro(3, "Quale formula di chiusura è adatta a una lettera ufficiale indirizzata a un'alta autorità, ad esempio un prefetto?", ["Con osservanza", "Un caro saluto", "A presto", "Con affetto"], "'Con osservanza' adalah penutup sangat formal untuk pejabat tinggi. Tiga lainnya untuk kenalan atau teman."),
  registro(3, "Riformulazione colloquiale, con lo stesso significato, di «Si fa presente che l'accesso ai locali è consentito esclusivamente al personale autorizzato»:", ["Guarda che lì dentro possono entrare solo quelli che hanno il permesso.", "Si ricorda che possono accedere ai locali soltanto gli autorizzati.", "Ti faccio presente che l'accesso è consentito esclusivamente al personale autorizzato.", "Guarda che lì dentro non può entrare nessuno."], "Harus santai dan maknanya tetap. 'Si ricorda che… soltanto gli autorizzati' dan 'Ti faccio presente che l'accesso è consentito…' masih birokratis; 'Guarda che lì dentro non può entrare nessuno' santai tetapi mengubah makna (tidak ada yang boleh masuk)."),
];

// ================= SCRITTA: SAGGIO BREVE =================

const saggiBrevi: Question[] = [
  saggio(
    1,
    "«I classici della letteratura a scuola: un obbligo ancora sensato?» Scriva un saggio breve sul tema, discutendo argomenti a favore e contro e motivando la Sua posizione. (circa 250 parole)",
    ["Pengantar yang memunculkan pertanyaan pokok, bukan langsung opini.", "Argumen pihak yang ingin mengurangi karya klasik diakui dengan adil.", "Usulan konkret di kesimpulan (a condizione che… + congiuntivo)."],
    "Ogni generazione di studenti, prima o poi, si pone la stessa domanda: perché dobbiamo leggere Manzoni o Dante, quando potremmo leggere autori più vicini a noi? La questione merita una risposta seria, non un'alzata di spalle.\nChi propone di ridurre lo spazio dei classici ha alcune ragioni. Una lingua lontana e contesti storici poco familiari possono allontanare dalla lettura proprio i ragazzi che si vorrebbe avvicinare. Molti adulti, del resto, ricordano i Promessi sposi più come una fatica che come un piacere, e non è detto che un libro imposto diventi un libro amato.\nTuttavia, rinunciare ai classici significherebbe privare gli studenti di qualcosa che difficilmente troverebbero da soli. Un classico non è soltanto un testo antico, ma un'opera che continua a interrogare lettori di epoche diverse: la paura del potere, l'amore contrastato, la ricerca di senso non hanno data di scadenza. Inoltre, confrontarsi con una lingua complessa allena a una lettura lenta e attenta, competenza preziosa in un mondo di testi brevi e veloci.\nIl problema, a mio avviso, non riguarda dunque che cosa si legge, ma come lo si legge. Un classico presentato come un monumento da ammirare in silenzio annoia; lo stesso testo, messo a confronto con un film, una canzone o un'esperienza degli studenti, può rivelarsi sorprendentemente attuale.\nIn conclusione, ritengo che i classici debbano restare nei programmi, a condizione che la scuola sappia affiancarli ad autori contemporanei e trasformarli da obbligo in occasione di dialogo.",
  ),
  saggio(
    1,
    "«Vivere in una grande città o in un piccolo centro: quale scelta garantisce una migliore qualità della vita?» Scriva un saggio breve sul tema. (circa 250 parole)",
    ["Membandingkan dua pilihan secara seimbang dengan contoh konkret.", "Mengakui batas masing-masing pilihan (sarebbe ingenuo…, d'altra parte…).", "Kesimpulan yang bernuansa, bukan jawaban mutlak."],
    "Per molto tempo la città è stata sinonimo di opportunità: lavoro, università, cultura, servizi. Chi nasceva in un piccolo paese sapeva che, per realizzarsi, avrebbe probabilmente dovuto andarsene. Questa equazione, tuttavia, non appare più così scontata.\nIl lavoro a distanza, almeno per alcune professioni, ha reso possibile ciò che prima era impensabile: guadagnare uno stipendio cittadino vivendo in un borgo di collina. I vantaggi sono evidenti. Gli affitti sono più bassi, l'aria è più pulita, i ritmi sono più umani e i rapporti di vicinato più solidi. Per una famiglia con bambini piccoli, poter uscire di casa senza il timore del traffico non è un dettaglio.\nD'altra parte, sarebbe ingenuo idealizzare la vita di provincia. Nei piccoli centri mancano spesso servizi essenziali: l'ospedale può trovarsi a un'ora di macchina, le scuole superiori sono lontane e i trasporti pubblici scarsi. Chi cerca stimoli culturali, incontri, occasioni impreviste rischia di sentirsi isolato. Inoltre, il controllo sociale tipico delle comunità ristrette può risultare soffocante per chi è abituato all'anonimato della metropoli.\nA mio parere, la risposta dipende dalla fase della vita e dal tipo di lavoro. Non esiste un modello migliore in assoluto, ma esistono scelte più o meno consapevoli. Perché la vita nei piccoli centri diventi una vera alternativa, e non un privilegio per pochi, sarebbe però necessario investire in connessioni veloci, trasporti e sanità di prossimità. Solo così la libertà di scegliere dove vivere sarebbe davvero di tutti.",
  ),
  saggio(
    2,
    "«L'intelligenza artificiale nella creazione artistica: minaccia o nuovo strumento?» Scriva un saggio breve sul tema. (circa 250 parole)",
    ["Membuka dengan perbandingan historis atau contoh yang relevan.", "Membedakan aspek estetika dari aspek etika/ekonomi (hak cipta, pekerjaan).", "Kesimpulan dengan periodo ipotetico atau pembedaan tajam (non sostituirà l'arte, ma potrebbe…)."],
    "Quando comparve la fotografia, nell'Ottocento, non pochi critici annunciarono la morte della pittura. La storia andò diversamente: liberata dal compito di riprodurre fedelmente la realtà, la pittura si aprì all'impressionismo e, più tardi, all'astrazione. Il dibattito sull'intelligenza artificiale generativa ricorda per molti aspetti quella vicenda, ma non coincide del tutto con essa.\nÈ innegabile che questi strumenti offrano possibilità inedite. Un illustratore può esplorare decine di varianti in pochi minuti, un musicista può sperimentare arrangiamenti che non avrebbe saputo scrivere, uno scrittore può usarli come interlocutori per superare il blocco della pagina bianca. In questa prospettiva, l'IA sarebbe un pennello più sofisticato, non un artista.\nTuttavia, l'analogia con la fotografia ha un limite. I sistemi generativi vengono addestrati su enormi quantità di opere create da persone che, nella maggior parte dei casi, non hanno dato alcun consenso né ricevuto alcun compenso. Si pone dunque una questione di giustizia prima ancora che di estetica. C'è poi il rischio, tutt'altro che teorico, che committenti attenti soprattutto ai costi preferiscano un'immagine generata in pochi secondi al lavoro di un professionista, impoverendo un settore già fragile.\nRitengo, in conclusione, che l'IA non sostituirà l'arte, perché l'arte nasce da un'intenzione e da un'esperienza vissuta che nessun algoritmo possiede. Potrebbe però sostituire molti artisti, se non si stabiliranno regole chiare sul diritto d'autore e sulla trasparenza. La vera sfida non è tecnologica, ma politica: decidere quale valore vogliamo attribuire al lavoro creativo umano.",
  ),
  saggio(
    2,
    "«La pubblicità rivolta ai bambini dovrebbe essere vietata?» Scriva un saggio breve sul tema, considerando anche il ruolo delle piattaforme digitali. (circa 250 parole)",
    ["Argumen pro dan kontra disajikan dengan kosakata yang tepat (manipolare, reclamizzare, legislatore).", "Klaim faktual diperhalus (diversi studi suggeriscono…), bukan angka yang tidak pasti.", "Jalan tengah yang dirinci menjadi beberapa usulan."],
    "I bambini trascorrono molto tempo davanti agli schermi, e dove ci sono schermi c'è pubblicità. Giocattoli, merendine, videogiochi e prodotti promossi da giovanissimi influencer raggiungono un pubblico che non ha ancora gli strumenti per difendersi. È lecito chiedersi, allora, se lo Stato non debba intervenire con un divieto.\nGli argomenti a favore sono solidi. Diversi studi suggeriscono che i bambini più piccoli faticano a distinguere un messaggio pubblicitario da un contenuto di intrattenimento, soprattutto quando la promozione è mascherata da gioco o da video amatoriale. Una pubblicità rivolta a loro, in questa prospettiva, non persuade: manipola. Inoltre, molti degli alimenti reclamizzati sono ricchi di zuccheri e grassi e favoriscono abitudini difficili da correggere in età adulta.\nChi si oppone al divieto ricorda però che la pubblicità finanzia buona parte dei programmi per ragazzi e che una proibizione totale sarebbe difficile da far rispettare su piattaforme internazionali. Sostiene, inoltre, che il compito di educare al consumo spetti anzitutto alle famiglie e alla scuola, non al legislatore.\nA mio avviso, entrambe le posizioni colgono una parte di verità. Un divieto generalizzato rischierebbe di restare sulla carta; tuttavia, lasciare il mercato senza regole significherebbe accettare che i bambini vengano trattati come semplici consumatori. Una via intermedia potrebbe consistere nel vietare la pubblicità di cibi poco salutari sui canali destinati ai minori, nell'obbligare gli influencer a segnalare chiaramente i contenuti sponsorizzati e nell'introdurre a scuola un'educazione ai media che insegni a riconoscere la persuasione.",
  ),
  saggio(
    3,
    "«Monumenti e memoria collettiva: che cosa fare delle statue dedicate a figure storiche controverse?» Scriva un saggio breve sul tema. (circa 250 parole)",
    ["Merumuskan dua posisi berlawanan lalu menunjukkan batas keduanya.", "Pembedaan konseptual yang tajam (memoria vs celebrazione, documento vs monumento).", "Kesimpulan dengan rangkaian usulan dan kalimat penutup yang berbobot."],
    "In diverse città del mondo statue di esploratori, generali o politici del passato sono state imbrattate, rimosse o abbattute, perché celebravano figure legate al colonialismo o alla schiavitù. Il fenomeno ha diviso l'opinione pubblica tra chi parla di giustizia storica e chi denuncia una pericolosa cancellazione del passato. Entrambe le posizioni, a mio giudizio, meritano di essere prese sul serio, ma nessuna delle due, da sola, è soddisfacente.\nOccorre anzitutto ricordare che un monumento non è un documento neutrale. Una statua collocata in una piazza non si limita a ricordare un personaggio: lo propone all'ammirazione collettiva. Non sorprende, quindi, che i discendenti di chi da quel personaggio fu oppresso vivano la sua presenza come un'offesa quotidiana. Difendere ogni monumento in nome della storia significa confondere la memoria con la celebrazione.\nD'altro canto, la rimozione pura e semplice presenta rischi non trascurabili. Una città che elimina le tracce scomode del proprio passato rischia di consegnare alle generazioni future un racconto edulcorato, in cui il male è sempre altrove. Paradossalmente, una statua rimossa non insegna più nulla, mentre una statua contestualizzata può diventare un'occasione di riflessione.\nNe consegue che le soluzioni più convincenti sono forse quelle intermedie: trasferire alcune opere nei musei, dove possono essere studiate anziché venerate; affiancare ad altre pannelli che ne spieghino criticamente il significato; commissionare nuovi monumenti che diano voce a chi è stato escluso dal racconto ufficiale. La storia non si cancella abbattendo una statua, ma neppure si onora lasciandola indisturbata sul suo piedistallo.",
  ),
  saggio(
    3,
    "«Il diritto all'oblio in rete: tutela della persona o censura del passato?» Scriva un saggio breve sul tema. (circa 250 parole)",
    ["Mendefinisikan konsep kunci dengan jelas di pengantar.", "Menimbang hak individu terhadap kepentingan publik (giornalismo, trasparenza).", "Kriteria penyelesaian yang eksplisit (proporzionalità) dengan register akademik."],
    "Basta digitare un nome in un motore di ricerca per veder riaffiorare, accanto ai successi professionali, un errore commesso vent'anni prima, una vicenda giudiziaria conclusa, una vecchia foto imbarazzante. La rete, a differenza della memoria umana, non dimentica. Da questa constatazione è nato il cosiddetto diritto all'oblio, cioè la possibilità di chiedere che informazioni non più attuali vengano rese meno accessibili.\nLe ragioni di chi lo difende sono evidenti. Una società civile riconosce che le persone cambiano e che un errore lontano non dovrebbe definire per sempre un'identità. Se l'ordinamento prevede la riabilitazione di chi ha scontato una pena, sarebbe contraddittorio che un algoritmo continuasse a infliggerne una supplementare, senza limiti di tempo.\nLe obiezioni, tuttavia, non sono meno serie. Il passato di un politico o di un imprenditore può essere rilevante per i cittadini che devono votarlo o affidargli i propri risparmi. Se ciascuno potesse ripulire a piacimento la propria immagine, il diritto all'oblio diventerebbe uno strumento di censura al servizio dei potenti, e il giornalismo d'inchiesta ne uscirebbe indebolito. C'è inoltre il problema di chi debba decidere: affidare la valutazione alle stesse piattaforme significa delegare a soggetti privati un bilanciamento che spetterebbe alle istituzioni.\nRitengo che la soluzione stia in un criterio di proporzionalità. L'oblio andrebbe garantito ai privati cittadini per fatti di scarso interesse pubblico e lontani nel tempo, mentre dovrebbe essere molto più limitato per chi esercita un potere. In ogni caso, non dovrebbe mai tradursi nella distruzione degli archivi: rendere un'informazione meno visibile non equivale a riscrivere la storia.",
  ),
];

// ================= SCRITTA: TESTO FORMALE O LETTERA =================

const testiFormali: Question[] = [
  formale(
    1,
    "Ha frequentato un semestre di scambio in un'università italiana. Rientrato/a nel Suo paese, scopre che nel certificato degli esami che Le è stato inviato mancano due esami superati. Scriva alla segreteria studenti: spieghi la situazione, indichi gli esami mancanti con i dati necessari e chieda di ricevere un certificato corretto entro una data precisa, motivando l'urgenza. (circa 200 parole)",
    ["Identitas pengirim dan konteks (program pertukaran, nomor induk mahasiswa).", "Data yang hilang disebut lengkap: nama mata kuliah, tanggal, nilai.", "Permintaan dengan tenggat dan alasan mendesak (Vi sarei grata se poteste…)."],
    "Spettabile Segreteria Studenti,\nmi chiamo Rina Kusuma e nel secondo semestre dello scorso anno accademico ho frequentato il Dipartimento di Lettere della Vostra università nell'ambito del programma di scambio con l'Università di Indonesia.\nVi scrivo in merito al certificato degli esami sostenuti, che mi è stato inviato per posta elettronica il 3 ottobre. Dal documento risultano infatti soltanto quattro dei sei esami che ho superato. Mancano, in particolare, l'esame di Storia della lingua italiana, sostenuto il 12 giugno con la votazione di 28/30, e quello di Letteratura italiana contemporanea, sostenuto il 20 giugno con la votazione di 27/30. Entrambi risultano regolarmente registrati sul mio libretto elettronico, di cui allego una copia.\nIl certificato completo mi è indispensabile per ottenere il riconoscimento dei crediti presso la mia università, che ha fissato al 15 novembre il termine ultimo per la presentazione della documentazione. Vi sarei pertanto molto grata se poteste verificare la questione e inviarmi un certificato corretto entro il 10 novembre.\nResto a disposizione per qualsiasi ulteriore informazione e Vi ringrazio anticipatamente per la cortese collaborazione.\nDistinti saluti,\nRina Kusuma\nNumero di matricola 2045187",
  ),
  formale(
    1,
    "Nella bolletta del Suo operatore telefonico compare, per il secondo mese consecutivo, l'addebito di un servizio che non ha mai richiesto. Scriva una lettera di reclamo: descriva il problema, ricordi i contatti già avuti con il servizio clienti e indichi con precisione che cosa chiede. (circa 200 parole)",
    ["Data kontrak dan tagihan yang dipersoalkan disebut jelas.", "Kronologi upaya sebelumnya (trapassato prossimo: avevo segnalato…).", "Tuntutan bertahap dan konsekuensi bila tidak ditanggapi (in mancanza di un riscontro…)."],
    "Spettabile Servizio Clienti,\nsono titolare del contratto n. 4471 2290 per la linea fissa e internet della mia abitazione di Via Garibaldi 14, a Perugia.\nVi scrivo per contestare la fattura di settembre, nella quale mi è stato addebitato un importo di 4,90 euro per un servizio di «assistenza tecnica premium» che non ho mai richiesto né attivato. Già il mese precedente avevo segnalato un addebito analogo al numero verde: l'operatore mi aveva assicurato che si trattava di un errore e che l'importo sarebbe stato stornato, ma nella fattura successiva la voce compare di nuovo.\nDesidero precisare che non ho sottoscritto alcuna offerta aggiuntiva. Qualora disponiate di un mio consenso, Vi chiedo di inviarmene copia.\nVi chiedo pertanto di disattivare immediatamente il servizio, di rimborsarmi le somme addebitate indebitamente e di confermarmi per iscritto l'avvenuta regolarizzazione entro trenta giorni dal ricevimento della presente. In mancanza di un riscontro, mi vedrò costretto a rivolgermi a un'associazione di consumatori per tutelare i miei diritti.\nIn attesa di una Vostra risposta, porgo distinti saluti.\nFajar Nugroho",
  ),
  formale(
    2,
    "Un quotidiano ha pubblicato un editoriale intitolato «Lasciamo morire i dialetti», secondo cui i dialetti ostacolano l'apprendimento dell'italiano. Scriva una lettera al direttore per esprimere il Suo dissenso in modo argomentato e rispettoso. (circa 200 parole)",
    ["Merujuk artikel dan merumuskan tesis penulisnya dengan adil.", "Bantahan yang berdasar, dengan klaim yang diperhalus (secondo molti studiosi…).", "Konsesi (Non intendo, beninteso, sostenere che…) sebelum menegaskan posisi."],
    "Egregio Direttore,\nho letto con attenzione l'editoriale «Lasciamo morire i dialetti», pubblicato domenica sul Suo quotidiano, e vorrei esprimere alcune perplessità su una tesi che mi pare tanto netta quanto discutibile.\nL'autore sostiene che il dialetto sia un ostacolo alla piena padronanza dell'italiano e, di conseguenza, alla mobilità sociale. Mi permetto di osservare che questa convinzione, molto diffusa in passato, è stata ampiamente ridimensionata dagli studi linguistici: crescere in un ambiente bilingue, anche quando una delle due lingue è un dialetto, non impedisce di imparare bene l'altra e, secondo molti studiosi, può persino favorire la riflessione sulla lingua.\nNon intendo, beninteso, sostenere che la scuola debba insegnare il dialetto al posto dell'italiano. Credo però che un patrimonio fatto di parole, proverbi, canti e modi di guardare il mondo meriti qualcosa di meglio di un'indifferenza compiaciuta. Lasciar morire un dialetto non rende più moderni i suoi parlanti, ma soltanto più poveri.\nConfido che il Suo giornale vorrà ospitare anche voci diverse su un tema che riguarda la memoria di tutti noi.\nCon i migliori saluti,\nLorenzo Wibowo",
  ),
  formale(
    2,
    "Lei è il segretario o la segretaria di un'associazione culturale. Il presidente Le ha lasciato questo appunto: «Ciao! Scrivi tu ai soci? Di' che la gita a Ravenna del 18 maggio salta, perché il pullman costa il doppio di quello che pensavamo. La facciamo il 15 giugno, stesso programma. Chi ha già pagato può farsi ridare i soldi o tenere buono il pagamento per la nuova data, ma ce lo deve dire entro il 10 maggio. Ah, chiedi scusa da parte di tutti per il casino.» Trasformi l'appunto in una comunicazione formale ai soci, completa di tutte le informazioni. (circa 200 parole)",
    ["Semua informasi dari catatan tetap ada: tanggal lama dan baru, alasan, dua pilihan, tenggat.", "Ungkapan lisan diganti padanan formal (salta → non potrà svolgersi; ridare i soldi → rimborso; il casino → il disagio).", "Struktur surat edaran: oggetto, salam, isi, permintaan maaf, penutup."],
    "Oggetto: rinvio della visita guidata a Ravenna\nGentili Socie e gentili Soci,\ncon la presente siamo spiacenti di comunicarVi che la visita guidata a Ravenna, prevista per il 18 maggio, non potrà svolgersi nella data stabilita.\nIn seguito alla richiesta dei preventivi definitivi è infatti emerso che il costo del noleggio del pullman risulta pressoché doppio rispetto a quanto inizialmente stimato. Il Consiglio direttivo ha pertanto ritenuto opportuno rinviare l'iniziativa, così da individuare una soluzione più sostenibile senza gravare sulle quote dei partecipanti.\nLa visita avrà luogo il 15 giugno, con il medesimo programma: partenza al mattino, visita ai mosaici delle basiliche, pranzo libero e rientro in serata. Gli orari dettagliati Vi saranno comunicati quanto prima.\nColoro che hanno già versato la quota di partecipazione potranno scegliere se richiederne il rimborso integrale oppure mantenerla valida per la nuova data. Vi preghiamo di comunicare la Vostra scelta alla segreteria entro il 10 maggio, rispondendo a questo indirizzo di posta elettronica.\nA nome del Presidente e dell'intero Consiglio direttivo, Vi porgiamo le nostre più sentite scuse per il disagio arrecato e Vi ringraziamo per la comprensione.\nCordiali saluti,\nLa Segreteria",
  ),
  formale(
    3,
    "Un'associazione di quartiere di cui fa parte vuole partecipare a un bando di una fondazione privata per progetti culturali. Scriva la lettera di presentazione del progetto: descriva l'iniziativa, il bisogno a cui risponde, i risultati attesi e i costi. (circa 200 parole)",
    ["Bahasa proposal resmi: nominalisasi dan kosakata administratif (allestimento, cadenza, piano finanziario).", "Hubungan logis kebutuhan → kegiatan → hasil yang diharapkan.", "Rincian biaya dan lampiran, penutup yang meminta penilaian positif."],
    "Spettabile Fondazione,\nin risposta al bando «Cultura di prossimità», l'associazione Ponti di Carta, attiva da sei anni nel quartiere San Michele, presenta la propria candidatura con il progetto «Leggere in due lingue».\nL'iniziativa nasce da un bisogno che riscontriamo quotidianamente: nel quartiere vivono numerose famiglie di origine straniera i cui figli, pur frequentando la scuola italiana, leggono poco sia in italiano sia nella lingua dei genitori. Il progetto prevede l'allestimento di uno scaffale di libri bilingui presso la nostra sede e l'organizzazione, con cadenza settimanale, di letture animate condotte da volontari e da genitori madrelingua.\nI risultati attesi sono molteplici. Da un lato intendiamo avvicinare i bambini al piacere della lettura; dall'altro, valorizzare le lingue d'origine come risorsa anziché come ostacolo, coinvolgendo attivamente le famiglie nella vita culturale del quartiere.\nIl costo complessivo del progetto, della durata di dodici mesi, ammonta a 18.500 euro, di cui il 20 per cento sarà coperto con fondi propri dell'associazione. Il piano finanziario dettagliato e i curricula dei responsabili sono riportati in allegato.\nConfidando in una valutazione favorevole, restiamo a disposizione per un eventuale colloquio di approfondimento e porgiamo distinti saluti.\nIl Presidente dell'associazione Ponti di Carta",
  ),
  formale(
    3,
    "Un Suo compagno di corso ha pubblicato questo sfogo sui social: «Ma è possibile che in questa università la biblioteca chiuda alle sei?! Chi lavora di giorno come me quando ci dovrebbe andare, di notte? E le aule studio sono sempre strapiene, ti siedi per terra. Paghiamo le tasse come tutti e ci trattano da studenti di serie B. Qualcuno dica qualcosa al Rettore!» Riformuli il contenuto in una lettera formale al Rettore, a nome dei rappresentanti degli studenti lavoratori, con toni pacati e proposte concrete. (circa 200 parole)",
    ["Semua keluhan diolah ulang tanpa nada emosional (strapiene → occupate fino alla capienza massima; serie B → penalizzare).", "Sapaan protokoler yang tepat untuk rektor (Magnifico Rettore) dan penutup yang hormat.", "Usulan konkret dengan bahasa hati-hati (ci permettiamo di avanzare…, in via sperimentale)."],
    "Magnifico Rettore,\nin qualità di rappresentanti degli studenti lavoratori, desideriamo sottoporre alla Sua attenzione alcune difficoltà che incidono in modo significativo sul percorso di studio di numerosi iscritti.\nL'attuale orario della Biblioteca centrale, che chiude alle ore 18, risulta di fatto incompatibile con le esigenze di chi svolge un'attività lavorativa durante il giorno. A ciò si aggiunge la carenza di posti nelle aule studio, spesso occupate fino alla capienza massima già nel primo pomeriggio, al punto che non di rado gli studenti sono costretti a studiare in condizioni inadeguate.\nRiteniamo che tale situazione, pur non derivando certamente da una volontà discriminatoria, finisca per penalizzare una componente della comunità studentesca che contribuisce, al pari delle altre, al sostegno dell'Ateneo.\nCi permettiamo pertanto di avanzare due proposte: prolungare, almeno in via sperimentale, l'apertura serale della biblioteca fino alle ore 22, eventualmente con il supporto di studenti collaboratori; rendere inoltre disponibili nelle ore serali alcune aule oggi inutilizzate.\nCerti della Sua sensibilità, restiamo a disposizione per un incontro e Le porgiamo i nostri più deferenti saluti.\nI rappresentanti degli studenti lavoratori",
  ),
];

// ================= ORALE: ESPOSIZIONE SU UN TEMA =================

const esposizioni: Question[] = [
  speak(
    ESPOSIZIONE,
    1,
    "Parli di un libro, un film o un'opera d'arte che ha cambiato il Suo modo di vedere qualcosa. Spieghi di che cosa si tratta, perché L'ha colpita e che cosa ha cambiato in Lei.",
    ["Presentasi karya yang ringkas (judul, pengarang, isi pokok).", "Alasan karya itu berkesan, dengan contoh atau kutipan yang diparafrasekan.", "Perubahan cara pandang dijelaskan dengan kontras prima/adesso (prima pensavo che… + congiuntivo)."],
    "Vorrei parlare di un romanzo che mi ha segnato, «Il Gattopardo» di Giuseppe Tomasi di Lampedusa. Racconta il declino di una famiglia aristocratica siciliana negli anni dell'unificazione d'Italia. All'inizio l'ho trovato lento, perché le descrizioni sono lunghissime, ma a poco a poco mi ha conquistato. Mi ha colpito soprattutto l'idea, espressa dal nipote del principe, che a volte bisogna cambiare tutto perché nulla cambi davvero. Prima di leggerlo, pensavo che i cambiamenti politici fossero sempre rotture nette con il passato. Il romanzo mi ha fatto capire che chi detiene il potere è spesso disposto a cambiarne la forma pur di conservarne la sostanza. Da allora, quando leggo le notizie, mi chiedo chi guadagni davvero da una riforma. In questo senso, un libro scritto da un aristocratico siciliano mi ha insegnato a guardare con occhi più critici anche la politica del mio paese.",
  ),
  speak(
    ESPOSIZIONE,
    1,
    "Esponga vantaggi e svantaggi dello studiare all'estero, facendo riferimento alla Sua esperienza o a quella di persone che conosce.",
    ["Struktur jelas: pengantar → keuntungan → kerugian → kesimpulan.", "Contoh pribadi yang konkret.", "Penghubung argumentatif (innanzitutto, inoltre, d'altra parte, tutto sommato)."],
    "Studiare all'estero è un'esperienza che consiglierei a tutti, ma non è priva di difficoltà. Innanzitutto, permette di imparare una lingua in modo molto più rapido e naturale, perché si è costretti a usarla ogni giorno, dal supermercato alla segreteria dell'università. Inoltre, insegna a cavarsela da soli. Mia cugina, che ha fatto un anno di master a Bologna, mi racconta che prima non sapeva nemmeno cucinare, mentre lì ha dovuto gestire l'affitto, le bollette e la burocrazia italiana, che non è proprio semplice. D'altra parte, i costi sono alti e non tutte le famiglie possono permetterseli, anche se esistono borse di studio. C'è poi la solitudine, soprattutto nei primi mesi, quando non si conosce nessuno e la famiglia è lontana. Tutto sommato, credo che i vantaggi superino gli svantaggi, a patto di prepararsi bene e di non aspettarsi che tutto sia facile fin dall'inizio.",
  ),
  speak(
    ESPOSIZIONE,
    2,
    "«In ogni lingua che parliamo siamo un po' persone diverse.» Commenti questa affermazione: parlare più lingue cambia il modo di pensare o di esprimere la propria personalità?",
    ["Sikap yang jelas terhadap kutipan, dengan nuansa (in parte…, ma…).", "Contoh dari pengalaman berbahasa sendiri (bahasa Indonesia, bahasa daerah, Italia).", "Klaim ilmiah diperhalus (alcuni studi sembrano indicare…), bukan dinyatakan mutlak."],
    "Credo che in questa affermazione ci sia una parte di verità, anche se non la prenderei alla lettera. Io parlo indonesiano, giavanese con i miei nonni e italiano, e mi accorgo che in ciascuna lingua mi comporto in modo leggermente diverso. In giavanese, per esempio, esistono livelli di cortesia molto precisi, e quando lo parlo con persone anziane divento automaticamente più riservato e attento alle forme. In italiano, invece, mi sento più diretto, gesticolo di più e interrompo gli altri con meno imbarazzo, forse perché ho imparato la lingua proprio in conversazioni molto vivaci. Alcuni studi sembrano indicare che i bilingui descrivano sé stessi in modo diverso a seconda della lingua usata, ma non direi che diventiamo persone diverse. Piuttosto, ogni lingua ci offre un repertorio diverso di gesti, parole e abitudini sociali, e noi scegliamo, spesso senza accorgercene, quale parte di noi mettere in primo piano.",
  ),
  speak(
    ESPOSIZIONE,
    2,
    "Il cibo come patrimonio culturale: come si possono conciliare tradizione e innovazione in cucina? Faccia esempi tratti dall'Italia e dal Suo paese.",
    ["Mendefinisikan apa yang dimaksud 'tradisi' dalam masakan.", "Contoh dari dua negara yang dibandingkan.", "Pendapat akhir dengan struttura concessiva (pur riconoscendo…, sebbene…)."],
    "Quando si parla di cucina tradizionale, si tende a immaginare ricette immutabili, tramandate identiche di generazione in generazione. In realtà, quasi ogni tradizione è il risultato di innovazioni passate. La cucina italiana, per esempio, non esisterebbe nella forma che conosciamo senza il pomodoro, che arrivò dall'America. Anche in Indonesia molti piatti considerati tipici nascono da incontri con altre culture, come certi dolci di origine olandese o l'uso di spezie e tecniche arrivate dall'India e dalla Cina. Detto questo, capisco chi difende le ricette originali. Quando un piatto viene modificato solo per seguire una moda, rischia di perdere il legame con il territorio e con la memoria di una comunità. Secondo me la soluzione sta nel conoscere bene la tradizione prima di cambiarla. Pur riconoscendo il valore della sperimentazione, credo che si possa innovare in modo rispettoso solo se si sa esattamente che cosa si sta trasformando e perché.",
  ),
  speak(
    ESPOSIZIONE,
    3,
    "«Il progresso tecnologico ci rende più liberi o più dipendenti?» Sviluppi un'esposizione articolata, considerando più punti di vista e giungendo a una conclusione personale.",
    ["Pengantar yang mempermasalahkan konsep 'libertà' itu sendiri.", "Argumen dari beberapa sudut pandang dengan penghubung tingkat lanjut (d'altro canto, ne consegue, eppure).", "Kesimpulan yang orisinal, dengan periodo ipotetico atau congiuntivo yang kompleks."],
    "Per rispondere a questa domanda bisognerebbe prima chiarire che cosa intendiamo per libertà. Se la intendiamo come possibilità di fare cose, la tecnologia ci ha resi indubbiamente più liberi: possiamo comunicare con chiunque, lavorare a distanza, accedere a una quantità di informazioni che un tempo era riservata a pochi. D'altro canto, ogni nuova possibilità crea anche una nuova dipendenza. Chi di noi saprebbe orientarsi in una città sconosciuta senza navigatore, o ricordare a memoria il numero di telefono di un familiare? Eppure la dipendenza in sé non è necessariamente un male, visto che dipendiamo anche dall'acqua corrente o dall'elettricità. Il problema nasce quando dipendiamo da strumenti che non comprendiamo e che sono controllati da pochi soggetti privati, i cui interessi non coincidono per forza con i nostri. Ne consegue, a mio avviso, che la tecnologia ci renderà davvero più liberi solo se sapremo conservare la capacità di capirla, di scegliere quando usarla e, all'occorrenza, di farne a meno.",
  ),
  speak(
    ESPOSIZIONE,
    3,
    "Di fronte a problemi globali come il cambiamento climatico, ha ancora senso l'impegno del singolo cittadino? Sviluppi un'esposizione argomentata.",
    ["Menyajikan argumen skeptis secara adil sebelum menanggapinya.", "Membedakan tingkat tindakan (individu, kolektif, politik).", "Register tinggi: nominalisasi, konektor konsesif (ammesso che, per quanto), kesimpulan yang tegas."],
    "È una domanda che molti si pongono, spesso con un certo scoraggiamento. L'argomento scettico è noto: che senso ha rinunciare all'auto o ridurre il consumo di carne, se le emissioni dipendono soprattutto da grandi industrie e da decisioni politiche su cui il singolo non ha alcun controllo? Per quanto questo ragionamento contenga una parte di verità, credo che si basi su una falsa alternativa. L'impegno individuale non va valutato soltanto per il suo impatto diretto, che è effettivamente modesto, ma per il suo effetto sociale. Le abitudini si diffondono per imitazione, e i comportamenti di molti cittadini finiscono per orientare il mercato e le scelte dei politici, che difficilmente approvano misure impopolari se non percepiscono un consenso. Ammesso, dunque, che il gesto del singolo non basti, esso rimane la condizione di quel cambiamento collettivo senza il quale nessuna politica ambientale è sostenibile. Il vero errore, a mio avviso, sarebbe usare le scelte individuali come alibi per non chiedere alle istituzioni di fare la loro parte.",
  ),
];

// ================= ORALE: DISCUSSIONE E ARGOMENTAZIONE =================

const discussioni: Question[] = [
  speak(
    DISCUSSIONE,
    1,
    "L'esaminatore sostiene che i compiti a casa andrebbero aboliti nella scuola dell'obbligo. Lei non è d'accordo. Sostenga la Sua posizione e risponda alle obiezioni.",
    ["Tesis yang jelas sejak awal.", "Menanggapi keberatan penguji (Capisco il Suo punto di vista, però…).", "Mengusulkan jalan tengah yang masuk akal."],
    "Capisco il Suo punto di vista, ma non credo che abolire i compiti sia la soluzione. A scuola si spiega, ma è a casa che lo studente verifica se ha capito davvero. … Sì, è vero che alcuni ragazzi passano tutto il pomeriggio sui libri, ma questo dipende dalla quantità, non dai compiti in sé. … Anche sull'argomento delle disuguaglianze ha ragione in parte. Le famiglie che possono aiutare i figli sono avvantaggiate. Però, invece di eliminare i compiti, si potrebbero organizzare spazi di studio pomeridiano a scuola, con un insegnante a disposizione. … In conclusione, proporrei compiti più brevi e mirati, magari concordati tra i docenti, perché i ragazzi abbiano anche il tempo di fare sport e di riposarsi.",
  ),
  speak(
    DISCUSSIONE,
    1,
    "Lei e l'esaminatore discutete se sia meglio lavorare come dipendente in una grande azienda o mettersi in proprio. L'esaminatore preferisce la sicurezza del posto fisso; Lei sostiene l'attività in proprio.",
    ["Argumen dengan contoh nyata.", "Mengakui risiko yang disebut penguji (È vero che…, tuttavia…).", "Kalimat pengandaian (Se potessi scegliere…, preferirei…)."],
    "Secondo me mettersi in proprio offre una libertà che nessun posto fisso può dare. Si decide che cosa fare, con chi lavorare e come organizzare il proprio tempo. … È vero che il rischio è più alto e che i primi anni possono essere difficili dal punto di vista economico. Tuttavia, anche le grandi aziende ormai licenziano, e la sicurezza del posto fisso non è più quella di una volta. … Certo, uno stipendio sicuro alla fine del mese dà tranquillità, su questo ha ragione. Ma se potessi scegliere, preferirei guadagnare un po' meno all'inizio e fare un lavoro che sento davvero mio. … Forse la soluzione ideale è fare esperienza come dipendente per qualche anno e poi, con le competenze e i contatti giusti, avviare un'attività propria.",
  ),
  speak(
    DISCUSSIONE,
    2,
    "Alcune città limitano gli affitti brevi per turisti nei centri storici. L'esaminatore, proprietario di un appartamento in centro, è contrario. Lei è favorevole. Discutete.",
    ["Argumen sosial (penduduk tergusur, harga sewa) dengan congiuntivo.", "Menghormati kepentingan pihak lawan (Comprendo che per Lei…).", "Kompromi konkret (limiti di giorni, licenze, incentivi)."],
    "Comprendo che per Lei l'affitto ai turisti sia una fonte di reddito importante, e non credo che si debba vietarlo del tutto. Il problema è la proporzione. Quando in un centro storico la maggior parte degli appartamenti diventa una casa vacanze, i residenti se ne vanno, chiudono i negozi di quartiere e restano solo bar e negozi di souvenir. … Lei dice che il proprietario deve essere libero di fare ciò che vuole della propria casa. In linea di principio è giusto, ma la città è un bene comune, e le scelte di molti singoli possono svuotarla. … Si potrebbe fissare un numero massimo di giorni all'anno per gli affitti brevi, oppure offrire sgravi fiscali a chi affitta a lungo termine a studenti e famiglie. Così Lei non perderebbe tutto il reddito e il quartiere resterebbe vivo.",
  ),
  speak(
    DISCUSSIONE,
    2,
    "L'esaminatore propone di rendere obbligatorio un anno di servizio civile per tutti i giovani. Lei ha molti dubbi. Discutete, cercando di arrivare a una posizione condivisa.",
    ["Menyatakan keraguan dengan bahasa yang diperhalus (Non sono del tutto convinto che…).", "Mengajukan pertanyaan praktis dan etis (obbligo vs scelta, costi, organizzazione).", "Mencapai posisi bersama yang jelas."],
    "Non sono del tutto convinto che renderlo obbligatorio sia una buona idea. Il servizio civile funziona proprio perché nasce da una scelta. Un volontario motivato aiuta davvero, mentre un ragazzo costretto rischia di fare il minimo indispensabile. … Capisco che Lei veda in questo anno un'occasione per conoscere realtà diverse e sentirsi parte di una comunità, e sono d'accordo sull'obiettivo. Ma mi chiedo chi pagherebbe e chi organizzerebbe il lavoro di centinaia di migliaia di giovani. … E poi, per chi deve lavorare per aiutare la famiglia, perdere un anno potrebbe essere un problema serio. … Forse potremmo trovarci d'accordo su questo, rendere il servizio civile molto più attraente, con un compenso dignitoso e crediti universitari riconosciuti, senza però imporlo a nessuno.",
  ),
  speak(
    DISCUSSIONE,
    3,
    "La satira deve avere dei limiti? L'esaminatore sostiene che la satira debba poter colpire tutto e tutti; Lei ritiene che esistano dei limiti. Argomenti la Sua posizione distinguendo tra limiti legali e limiti di opportunità.",
    ["Pembedaan konseptual yang eksplisit (limiti legali vs limiti di opportunità).", "Menyanggah dengan konsesi (Ammesso che…, Anche ammettendo che…).", "Struktur kompleks dan kosakata abstrak (bersaglio, potere, dileggio, vulnerabile)."],
    "Vorrei innanzitutto distinguere due piani che spesso si confondono. Sul piano legale, credo anch'io che la satira debba godere di una libertà molto ampia, perché il suo bersaglio storico è il potere, e un potere che non tollera di essere deriso è un potere pericoloso. … Ammesso però che la legge non debba vietare quasi nulla, questo non significa che tutto sia opportuno. C'è una differenza sostanziale tra ridicolizzare un ministro e deridere le vittime di una tragedia o una minoranza già discriminata. Nel primo caso la satira smaschera chi è forte, nel secondo rischia di accanirsi contro chi è vulnerabile. … Lei obietta che decidere che cosa sia opportuno è soggettivo. È vero, ma è proprio per questo che il limite non deve essere imposto da un giudice, bensì dal senso di responsabilità dell'autore e dalla reazione del pubblico. In sintesi, massima libertà davanti alla legge, ma non un'immunità dal giudizio morale.",
  ),
  speak(
    DISCUSSIONE,
    3,
    "Lo Stato dovrebbe finanziare con denaro pubblico l'arte contemporanea anche quando risulta incomprensibile al grande pubblico? L'esaminatore è contrario; Lei è favorevole. Discutete.",
    ["Menanggapi argumen 'uang pembayar pajak' secara langsung.", "Contoh historis atau perbandingan yang tepat.", "Kesimpulan dengan syarat yang jelas (purché, a patto che) dan register tinggi."],
    "Capisco la Sua obiezione: con risorse pubbliche limitate, finanziare opere che la maggior parte dei cittadini non apprezza può sembrare uno spreco. Tuttavia, se il criterio fosse il gradimento immediato del pubblico, lo Stato finirebbe per sostenere soltanto ciò che il mercato premia già da solo. … Non dimentichiamo che molte opere oggi considerate capolavori furono accolte, al loro tempo, con incomprensione o perfino con scherno. Una parte della ricerca artistica, come della ricerca scientifica, ha bisogno di tempo e di libertà dal successo commerciale. … Lei dice che così si finanziano anche opere mediocri. Probabilmente sì, come accade in ogni campo della ricerca. Il punto non è eliminare il rischio, ma governarlo, con commissioni competenti e procedure trasparenti. … In conclusione, sono favorevole al finanziamento pubblico, purché accompagnato da un serio impegno nella mediazione culturale, affinché ciò che oggi appare incomprensibile possa diventare, almeno in parte, accessibile a tutti.",
  ),
];

export const cilsTreBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...conferenze,
    ...dibattiti,
    ...radio,
    ...saggi,
    ...letterari,
    ...riordinare,
    ...forme,
    ...lessico,
    ...registri,
    ...saggiBrevi,
    ...testiFormali,
    ...esposizioni,
    ...discussioni,
  ],
  taskGroups: [
    { name: "Ascolto", tasks: [CONFERENZE, DIBATTITI, RADIO] },
    { name: "Comprensione della lettura", tasks: [SAGGI, LETTERARI, RIORDINARE] },
    { name: "Analisi delle strutture di comunicazione", tasks: [FORME, LESSICO, REGISTRO] },
    { name: "Produzione scritta", tasks: [SAGGIO, FORMALE] },
    { name: "Produzione orale", tasks: [ESPOSIZIONE, DISCUSSIONE] },
  ],
  taskAlias: {
    Ascolto: DIBATTITI,
    "Comprensione della lettura": SAGGI,
    Comprensione: SAGGI,
    Lettura: SAGGI,
    Strutture: FORME,
    Connettivi: FORME,
    "Periodo ipotetico": FORME,
    Congiuntivo: FORME,
    Lessico: LESSICO,
    Espressioni: LESSICO,
    Registro: REGISTRO,
    "Riformulazione di registro": REGISTRO,
    "Produzione scritta: saggio breve": SAGGIO,
    "Produzione scritta: testo argomentativo": SAGGIO,
    "Produzione scritta": SAGGIO,
    "Produzione orale: monologo": ESPOSIZIONE,
    "Produzione orale": ESPOSIZIONE,
    // Soal tanpa task jatuh ke nama bagiannya.
    "Analisi delle strutture": FORME,
  },
};
