import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CILS DUE-B2: 9 soal per jenis tugas objektif, 6 per tugas menulis,
 * dan 6 per tugas berbicara, bertahap dari Dasar (B2 awal) ke Mahir (B2 akhir).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi CILS, bukan salinan
 * soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const INTERVISTE = "Ascolto: interviste e dibattiti";
const NOTIZIARI = "Ascolto: notiziari e servizi radio";
const CONFERENZE = "Ascolto: conferenze brevi";
const ARTICOLI = "Lettura: articoli";
const RIORDINARE = "Lettura: riordinare un testo";
const INFO_TESTO = "Lettura: individuare informazioni in un testo";
const FORME = "Strutture: scegliere la forma giusta";
const COMPLETARE = "Strutture: completare un testo";
const LESSICO = "Strutture: lessico";
const ARGOMENTATIVO = "Scritta: testo argomentativo";
const LETTERA = "Scritta: lettera formale";
const DIALOGO = "Orale: dialogo argomentativo";
const MONOLOGO = "Orale: monologo su un tema o un'immagine";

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
  gap({ task: COMPLETARE, level, prompt: "Completa il testo con il connettivo o la forma verbale giusta.", text, gaps, explain });

const parola = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: LESSICO, level, prompt, opts, explain });

const argomenta = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: ARGOMENTATIVO,
  level,
  prompt,
  minWords: 150,
  maxWords: 180,
  minutes: 45,
  checklist: [
    ...points,
    "Struktur: pengantar dengan pertanyaan/tesis → argumen pro dan kontra → kesimpulan pribadi.",
    "Penghubung argumen yang bervariasi (in primo luogo, inoltre, tuttavia, d'altra parte, quindi, in conclusione).",
    "Panjang 150–180 kata.",
  ],
  model,
});

const lettera = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: LETTERA,
  level,
  prompt,
  minWords: 120,
  maxWords: 150,
  minutes: 35,
  checklist: [
    ...points,
    "Register formal dengan Lei/Voi (Le scrivo, Vi chiedo) dan condizionale sopan (vorrei, Vi sarei grato se…).",
    "Salam pembuka dan penutup formal (Gentile…, Spettabile…; Distinti saluti, Cordiali saluti).",
    "Panjang 120–150 kata.",
  ],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds: 60,
  speakSeconds: level === 1 ? 120 : 180,
  checklist,
  model,
});

// ================= ASCOLTO: INTERVISTE E DIBATTITI =================

const SERVIZIO_CIVILE =
  "Giornalista: Martina, dopo la maturità lei ha scelto di fare un anno di servizio civile invece di iscriversi subito all'università. Perché? Donna: Sinceramente non sapevo ancora che cosa studiare. Avevo paura di scegliere una facoltà a caso e di abbandonarla dopo pochi mesi, come è successo a molti miei amici. Giornalista: Dove ha lavorato? Donna: In un centro per anziani della mia città. Organizzavo attività, accompagnavo le persone alle visite mediche, ascoltavo le loro storie. Giornalista: E adesso ha le idee più chiare? Donna: Sì, mi sono iscritta a Scienze infermieristiche. Senza quell'esperienza non avrei mai pensato a questa professione.";

const SETTIMANA_CORTA =
  "Donna: Nella mia azienda abbiamo introdotto la settimana di quattro giorni un anno fa, a parità di stipendio. I risultati sono stati sorprendenti. Le assenze per malattia si sono dimezzate e la produttività non è calata, anzi è leggermente aumentata. Uomo: Non metto in dubbio i suoi dati, ma la sua è un'azienda di software. In un ospedale o in un supermercato non si può semplicemente chiudere il venerdì. Bisognerebbe assumere altro personale, e chi paga? Donna: Certo, non è una formula valida per tutti. Però anche nei servizi si possono organizzare turni diversi. Il punto è smettere di misurare il lavoro in ore e cominciare a misurarlo in risultati. Uomo: Su questo sono d'accordo solo a metà. Temo che, con un giorno in meno, molti finirebbero per lavorare dieci ore al giorno, con più stress e non meno.";

const QUINDICI_MINUTI =
  "Giornalista: Professoressa Galli, si parla molto di città dei quindici minuti. Di che cosa si tratta, esattamente? Donna: È l'idea che ogni abitante debba poter raggiungere a piedi o in bicicletta, in un quarto d'ora, tutto ciò di cui ha bisogno ogni giorno, cioè la scuola, il medico, i negozi, il verde pubblico. Non significa chiudere i quartieri, come qualcuno ha scritto sui social, ma renderli più completi. Giornalista: Eppure molti la accusano di voler limitare la libertà di movimento. Donna: È un equivoco. Nessuno vieta di attraversare la città, si tratta semplicemente di non esserne costretti. Il problema reale, semmai, è un altro. Quando un quartiere diventa più vivibile, gli affitti salgono e le famiglie con meno risorse rischiano di doversene andare. Giornalista: E come si evita? Donna: Con l'edilizia pubblica, e soprattutto coinvolgendo gli abitanti fin dall'inizio, non a progetto concluso.";

const interviste: Question[] = [
  // Dasar
  ...choose(INTERVISTE, 1, { audio: SERVIZIO_CIVILE }, [
    ["Perché Martina non si è iscritta subito all'università?", ["Non sapeva ancora che cosa studiare.", "Non aveva superato la maturità.", "Doveva lavorare per mantenersi.", "I suoi amici gliel'avevano sconsigliato."], "'Non sapevo ancora che cosa studiare' dan ia takut memilih jurusan asal-asalan. Teman-temannya justru contoh orang yang berhenti kuliah, bukan pemberi nasihat."],
    ["Che cosa faceva Martina nel centro per anziani?", ["Organizzava attività e accompagnava gli anziani alle visite.", "Curava gli anziani come infermiera.", "Dirigeva il centro.", "Insegnava agli anziani a usare il computer."], "'Organizzavo attività, accompagnavo le persone alle visite mediche.' Ia belum menjadi perawat; itu baru jurusan yang dipilih sesudahnya."],
    ["Che cosa ha deciso dopo il servizio civile?", ["di studiare per diventare infermiera", "di continuare a lavorare nel centro", "di iscriversi a Medicina", "di prendersi un altro anno di pausa"], "'Mi sono iscritta a Scienze infermieristiche' = ilmu keperawatan, bukan kedokteran (Medicina)."],
  ]),
  // Menengah
  ...choose(INTERVISTE, 2, { audio: SETTIMANA_CORTA }, [
    ["Quale risultato riferisce la donna?", ["Le assenze per malattia sono diminuite.", "Gli stipendi sono aumentati.", "La produttività è calata leggermente.", "L'azienda ha assunto nuovo personale."], "'Le assenze per malattia si sono dimezzate' = berkurang setengahnya. Gaji tetap (a parità di stipendio) dan produktivitas justru naik."],
    ["Qual è la principale obiezione dell'uomo?", ["La formula non funziona in tutti i settori.", "I dati della donna sono falsi.", "I lavoratori guadagnerebbero meno.", "Le aziende di software sono in crisi."], "Ia tidak meragukan datanya ('non metto in dubbio'), tetapi rumah sakit atau supermarket tidak bisa tutup hari Jumat."],
    ["Che cosa teme l'uomo?", ["che le giornate di lavoro diventino più lunghe e stressanti", "che le aziende chiudano anche il giovedì", "che i lavoratori si ammalino più spesso", "che nessuno misuri più i risultati"], "'Molti finirebbero per lavorare dieci ore al giorno, con più stress e non meno.'"],
  ]),
  // Mahir
  ...choose(INTERVISTE, 3, { audio: QUINDICI_MINUTI }, [
    ["Secondo l'urbanista, che cosa prevede la città dei quindici minuti?", ["servizi quotidiani raggiungibili a piedi o in bici in poco tempo", "quartieri chiusi a chi arriva da fuori", "un limite di quindici minuti per gli spostamenti in auto", "un autobus ogni quindici minuti in ogni quartiere"], "Setiap warga bisa mencapai sekolah, dokter, toko, dan taman dalam seperempat jam dengan jalan kaki atau sepeda. Ia menegaskan ini bukan menutup lingkungan."],
    ["Come risponde all'accusa di voler limitare la libertà di movimento?", ["Spiega che nessuno sarebbe obbligato a restare nel proprio quartiere.", "Ammette che alcune limitazioni sono necessarie.", "Dice che le critiche vengono solo dai social.", "Propone di vietare l'auto solo in centro."], "'Nessuno vieta di attraversare la città, si tratta di non esserne costretti' = tidak dilarang, hanya tidak lagi terpaksa."],
    ["Quale rischio reale indica l'urbanista?", ["l'aumento degli affitti, che allontana le famiglie meno ricche", "lo spopolamento dei quartieri periferici", "il costo eccessivo delle piste ciclabili", "la scarsa partecipazione degli abitanti ai progetti"], "Lingkungan yang lebih nyaman membuat sewa naik sehingga keluarga kurang mampu terpaksa pindah. Keterlibatan warga adalah solusinya, bukan risikonya."],
  ]),
];

// ================= ASCOLTO: NOTIZIARI E SERVIZI RADIO =================

const SCIOPERO =
  "Giornata difficile domani per chi viaggia in treno. Dalle nove di stasera alle nove di domani sera è previsto uno sciopero nazionale del personale ferroviario. Sono garantiti soltanto i treni regionali nelle fasce dei pendolari, cioè dalle sei alle nove del mattino e dalle diciotto alle ventuno. Chi decide di rinunciare al viaggio può chiedere il rimborso del biglietto fino all'ora di partenza del treno.";

const SONNO =
  "Secondo uno studio condotto in venti licei italiani, gli adolescenti dormono in media meno di sette ore per notte, quando ne avrebbero bisogno di almeno otto o nove. La colpa non è solo degli smartphone. Durante l'adolescenza l'orologio biologico si sposta in avanti, perciò i ragazzi tendono naturalmente ad addormentarsi e a svegliarsi più tardi. Per questo motivo i ricercatori propongono di far cominciare le lezioni alle nove anziché alle otto. In due scuole di Bologna la sperimentazione è già partita, ma le famiglie sono divise. Molti genitori, infatti, temono di non riuscire più ad accompagnare i figli prima di andare al lavoro.";

const SICCITA =
  "Dopo un inverno con pochissima neve sulle Alpi, il livello del Po è sceso in alcuni punti di oltre tre metri sotto la media del periodo. Nel delta l'acqua salata del mare risale il fiume per decine di chilometri e rende inutilizzabile l'acqua per irrigare i campi. Le associazioni agricole stimano perdite fino al trenta per cento per il riso e il mais. Il governo ha promesso fondi straordinari, ma secondo molti esperti l'emergenza è ormai diventata la normalità. Più che di aiuti, sostengono, ci sarebbe bisogno di riparare una rete idrica che perde quasi il quaranta per cento dell'acqua e di costruire piccoli bacini per raccogliere la pioggia quando arriva. Alcuni agricoltori, intanto, hanno già deciso di sostituire il mais con colture che richiedono meno acqua, come il sorgo.";

const notiziari: Question[] = [
  // Dasar
  ...choose(NOTIZIARI, 1, { audio: "Notizie dal mondo dello sport. La maratona di Firenze di domenica è stata vinta da un'atleta di ventitré anni, che correva per la prima volta su questa distanza. A causa del forte vento, però, nessuno è riuscito a migliorare il record della gara." }, [
    ["Che cosa si dice della maratona di Firenze?", ["Il vento ha impedito di battere il record.", "La vincitrice ha migliorato il record della gara.", "La gara è stata rinviata per il vento.", "La vincitrice correva la maratona per l'ultima volta."], "'A causa del forte vento … nessuno è riuscito a migliorare il record.' Pemenangnya justru baru pertama kali berlari maraton."],
  ]),
  ...choose(NOTIZIARI, 1, { audio: SCIOPERO }, [
    ["Quali treni circoleranno sicuramente?", ["i regionali in alcune fasce del mattino e della sera", "tutti i treni fino alle nove di sera", "solo i treni ad alta velocità", "nessun treno per tutta la giornata"], "Yang dijamin hanya kereta regional pada jam komuter: 06.00–09.00 dan 18.00–21.00."],
    ["Che cosa può fare chi decide di non partire?", ["chiedere il rimborso prima della partenza del treno", "usare lo stesso biglietto il giorno dopo", "prendere un autobus sostitutivo gratuito", "cambiare il biglietto entro una settimana"], "'Può chiedere il rimborso del biglietto fino all'ora di partenza del treno.' Pilihan lain tidak disebut."],
  ]),
  // Menengah
  ...choose(NOTIZIARI, 2, { audio: SONNO }, [
    ["Quanto dormono in media gli adolescenti secondo lo studio?", ["meno di sette ore per notte", "almeno otto ore per notte", "circa nove ore per notte", "più dei loro genitori"], "'Dormono in media meno di sette ore', padahal butuh delapan sampai sembilan jam."],
    ["Che cosa succede all'orologio biologico durante l'adolescenza?", ["Si sposta in avanti, e i ragazzi hanno sonno più tardi.", "Viene disturbato soltanto dagli smartphone.", "Si sposta indietro, e i ragazzi si svegliano prima.", "Resta uguale a quello dei bambini."], "Jam biologis bergeser maju, jadi remaja secara alami tidur dan bangun lebih larut. 'La colpa non è solo degli smartphone.'"],
    ["Perché alcuni genitori sono contrari alla proposta?", ["Avrebbero difficoltà a conciliare l'orario con il lavoro.", "Pensano che i figli dormirebbero ancora meno.", "Non credono ai risultati dello studio.", "Temono che le lezioni finiscano troppo tardi."], "Mereka khawatir tidak bisa lagi mengantar anak sebelum berangkat kerja."],
  ]),
  // Mahir
  ...choose(NOTIZIARI, 3, { audio: SICCITA }, [
    ["Quale conseguenza ha il basso livello del fiume nel delta?", ["L'acqua del mare risale il fiume e non si può usare per irrigare.", "Le navi non riescono più a raggiungere il mare.", "Il fiume esce dagli argini e allaga i campi.", "La neve delle Alpi si scioglie troppo in fretta."], "Air laut naik ke sungai puluhan kilometer sehingga airnya tidak bisa dipakai untuk mengairi sawah."],
    ["Che cosa sostengono molti esperti?", ["Servono interventi strutturali più che aiuti d'emergenza.", "I fondi del governo basteranno a risolvere il problema.", "L'emergenza finirà con la prossima stagione delle piogge.", "Bisogna smettere di coltivare riso nel delta."], "'Più che di aiuti' perlu memperbaiki jaringan air yang bocor dan membangun waduk kecil, karena darurat sudah 'diventata la normalità'."],
    ["Come stanno reagendo alcuni agricoltori?", ["Coltivano piante che hanno bisogno di meno acqua.", "Scavano pozzi più profondi.", "Abbandonano i campi vicino al fiume.", "Chiedono di usare l'acqua salata per irrigare."], "Sebagian petani mengganti jagung dengan tanaman yang butuh lebih sedikit air, seperti sorgum."],
  ]),
];

// ================= ASCOLTO: CONFERENZE BREVI =================

const POMODORO =
  "Oggi il pomodoro ci sembra il simbolo stesso della cucina italiana, ma la sua storia in Italia è relativamente recente. La pianta arrivò dall'America nel Cinquecento e per molto tempo fu coltivata soltanto come pianta ornamentale, perché molti la consideravano velenosa. Solo tra il Seicento e il Settecento, soprattutto nel Sud, si cominciò a mangiarlo, e una delle prime ricette di salsa di pomodoro compare in un libro di cucina napoletano della fine del Seicento. La pizza con il pomodoro, insomma, è molto più giovane di quanto si pensi.";

const OBLIO =
  "Alla fine dell'Ottocento lo psicologo tedesco Hermann Ebbinghaus fece un esperimento su sé stesso. Imparava a memoria liste di sillabe senza senso e poi controllava quante ne ricordava dopo alcune ore o alcuni giorni. Scoprì che la maggior parte delle informazioni si perde molto in fretta, già nelle prime ventiquattro ore, e che poi il ritmo dell'oblio rallenta. Scoprì anche, però, che ogni ripasso rende il ricordo più stabile. Ecco perché, per voi studenti, è molto più efficace ripassare un argomento poco ma spesso, a distanza di qualche giorno, che studiarlo per otto ore di fila la sera prima dell'esame. Rileggere gli appunti, inoltre, serve meno che provare a ricordarli senza guardarli.";

const LINGUA_UNITA =
  "Quando l'Italia fu unificata, nel 1861, secondo le stime più diffuse soltanto una piccola minoranza della popolazione era in grado di parlare italiano. La lingua della vita quotidiana era il dialetto, mentre l'italiano era soprattutto una lingua scritta e letteraria, basata sul fiorentino del Trecento. A diffondere l'italiano parlato non furono tanto la scuola o i libri, quanto alcuni grandi fenomeni sociali. Il servizio militare obbligatorio mise in contatto giovani di regioni diverse, che dovevano capirsi. Le migrazioni interne portarono milioni di persone dal Sud alle città industriali del Nord. E infine, dagli anni Cinquanta, la televisione fece entrare l'italiano in ogni casa, anche in quelle dove nessuno sapeva leggere. Oggi la situazione si è rovesciata, e sono semmai i dialetti a dover essere protetti.";

const conferenze: Question[] = [
  // Dasar
  ...choose(CONFERENZE, 1, { audio: POMODORO }, [
    ["Perché all'inizio il pomodoro non si mangiava?", ["Molti pensavano che fosse velenoso.", "Era troppo caro.", "Non cresceva nel clima italiano.", "Era vietato dalla legge."], "'Molti la consideravano velenosa', jadi awalnya hanya ditanam sebagai tanaman hias."],
    ["Dove e quando si cominciò a mangiarlo?", ["soprattutto nel Sud, tra Seicento e Settecento", "nel Nord, già nel Cinquecento", "in tutta Italia, solo dopo l'Ottocento", "solo a Napoli, nel Novecento"], "'Solo tra il Seicento e il Settecento, soprattutto nel Sud.' Abad ke-16 (Cinquecento) adalah saat tanaman itu tiba."],
    ["Qual è l'idea principale della conferenza?", ["L'uso del pomodoro in cucina è più recente di quanto si creda.", "Il pomodoro è originario del Sud Italia.", "La pizza è nata nel Cinquecento.", "Il pomodoro è ancora oggi una pianta ornamentale."], "Pembicara menekankan bahwa sejarahnya 'relativamente recente' dan pizza tomat 'molto più giovane di quanto si pensi'. Tomat berasal dari Amerika."],
  ]),
  // Menengah
  ...choose(CONFERENZE, 2, { audio: OBLIO }, [
    ["Che cosa scoprì Ebbinghaus sull'oblio?", ["Si dimentica soprattutto nel primo giorno dopo lo studio.", "Si dimentica allo stesso ritmo per settimane.", "Le sillabe senza senso si ricordano meglio delle parole.", "Dopo un giorno non si dimentica più nulla."], "Sebagian besar informasi hilang dalam 24 jam pertama, lalu laju lupa melambat (tetapi tidak berhenti)."],
    ["Quale metodo consiglia il docente?", ["ripassare spesso, a intervalli di qualche giorno", "studiare molte ore la sera prima dell'esame", "imparare a memoria liste di parole", "studiare ogni argomento una volta sola, ma a fondo"], "'Ripassare un argomento poco ma spesso, a distanza di qualche giorno.' Belajar delapan jam semalam sebelum ujian justru dianggap kurang efektif."],
    ["Secondo il docente, che cosa è più utile che rileggere gli appunti?", ["cercare di ricordarli senza guardarli", "ricopiarli in bella copia", "ascoltarli registrati", "sottolinearli con colori diversi"], "'Rileggere gli appunti serve meno che provare a ricordarli senza guardarli.'"],
  ]),
  // Mahir
  ...choose(CONFERENZE, 3, { audio: LINGUA_UNITA }, [
    ["Qual era la situazione linguistica al momento dell'Unità?", ["Pochi parlavano italiano e la lingua quotidiana era il dialetto.", "Tutti parlavano italiano, ma pochi lo scrivevano.", "Il fiorentino si parlava in tutta la penisola.", "L'italiano era già la lingua della vita quotidiana."], "Hanya minoritas kecil yang bisa berbahasa Italia; sehari-hari orang memakai dialek. Bahasa Italia terutama bahasa tulis."],
    ["Secondo il docente, che cosa ha diffuso maggiormente l'italiano parlato?", ["fenomeni sociali come il servizio militare, le migrazioni e la televisione", "soprattutto la scuola e i libri", "le opere letterarie del Trecento", "le leggi che vietavano i dialetti"], "'Non furono tanto la scuola o i libri, quanto alcuni grandi fenomeni sociali': wajib militer, migrasi dalam negeri, dan televisi."],
    ["Che cosa intende il docente con «la situazione si è rovesciata»?", ["Oggi sono i dialetti a rischiare di scomparire.", "Oggi l'italiano si parla meno dei dialetti.", "Oggi la televisione diffonde soprattutto i dialetti.", "Oggi il Sud è più industrializzato del Nord."], "Dulu bahasa Italia yang minoritas; sekarang 'sono semmai i dialetti a dover essere protetti'."],
  ]),
];

// ================= LETTURA: ARTICOLI =================

const TRENI_NOTTE =
  "IL RITORNO DEI TRENI NOTTURNI\nFino a pochi anni fa sembravano destinati a scomparire, schiacciati dalla concorrenza dei voli low cost. Oggi invece i treni notturni stanno vivendo una seconda giovinezza in tutta Europa. Nuove linee collegano Roma e Milano a Vienna, Monaco e Parigi, e le prenotazioni sono in continuo aumento, soprattutto tra i giovani. Il motivo principale è ambientale: un viaggio in treno produce molta meno anidride carbonica di uno in aereo. Ma c'è anche una ragione pratica: si parte la sera dal centro città e si arriva la mattina dopo, senza perdere una giornata e senza pagare una notte in albergo. Restano però alcuni problemi. I biglietti, specialmente quelli per le cabine private, costano spesso più di un volo, e i ritardi non sono rari.";

const ANGLICISMI =
  "PARLARE ITALIANO… IN INGLESE?\nMeeting, week-end, location, call: nella lingua di tutti i giorni gli anglicismi sono sempre più numerosi, e non tutti ne sono contenti. Secondo molti linguisti, però, il problema non sono le parole straniere in sé. Ogni lingua viva prende in prestito parole dalle altre, e l'italiano lo ha sempre fatto, dall'arabo, dal francese, dallo spagnolo. Il problema nasce quando l'inglese sostituisce parole italiane che esistono già e funzionano benissimo, come «riunione» o «luogo», e soprattutto quando a usarlo sono le istituzioni pubbliche, che dovrebbero farsi capire da tutti i cittadini, compresi gli anziani che l'inglese non l'hanno mai studiato. Nelle comunicazioni ufficiali, concludono gli esperti, la chiarezza dovrebbe venire prima della moda.";

const CERVELLI =
  "PIÙ CHE FUGA, MANCATO RITORNO\nOgni anno decine di migliaia di giovani laureati italiani si trasferiscono all'estero. Il fenomeno viene di solito raccontato come una «fuga dei cervelli», un'espressione che evoca un'emorragia da fermare a ogni costo. Eppure, a ben vedere, che un giovane ricercatore vada a lavorare a Berlino o a Londra non è di per sé una cattiva notizia: la circolazione delle competenze arricchisce chi parte e, potenzialmente, anche il paese da cui parte. Il vero problema dell'Italia è un altro. Mentre la Germania o la Francia perdono laureati ma ne attraggono altrettanti da tutto il mondo, l'Italia ne esporta molti e ne attira pochissimi. A scoraggiare sia il ritorno degli italiani sia l'arrivo degli stranieri sono stipendi d'ingresso bassi, carriere lente e una burocrazia che trasforma ogni concorso in una corsa a ostacoli. Gli incentivi fiscali per chi rientra, introdotti negli ultimi anni, hanno dato qualche risultato, ma da soli non bastano: finché non cambieranno le condizioni di lavoro, chi è partito continuerà a considerare il ritorno un sacrificio più che un'opportunità.";

const articoli: Question[] = [
  // Dasar
  ...choose(ARTICOLI, 1, { passage: TRENI_NOTTE }, [
    ["Perché i treni notturni sembravano destinati a scomparire?", ["per la concorrenza dei voli economici", "perché inquinavano troppo", "perché le linee internazionali erano chiuse", "perché i giovani non li prenotavano"], "'Schiacciati dalla concorrenza dei voli low cost' = kalah bersaing dengan penerbangan murah."],
    ["Quale vantaggio pratico offrono i treni notturni?", ["Si viaggia di notte senza perdere tempo né pagare l'albergo.", "Costano sempre meno dell'aereo.", "Partono vicino agli aeroporti.", "Non hanno mai ritardi."], "Berangkat malam dari pusat kota, tiba pagi, 'senza perdere una giornata e senza pagare una notte in albergo'."],
    ["Quale problema resta secondo l'articolo?", ["Il prezzo, che spesso supera quello dell'aereo.", "Il numero ridotto di prenotazioni.", "La mancanza di collegamenti con l'estero.", "L'inquinamento prodotto dai treni."], "'I biglietti … costano spesso più di un volo, e i ritardi non sono rari.' Pemesanan justru terus naik."],
  ]),
  // Menengah
  ...choose(ARTICOLI, 2, { passage: ANGLICISMI }, [
    ["Qual è la posizione di molti linguisti sulle parole straniere?", ["Non sono un problema in sé, perché ogni lingua prende parole in prestito.", "Andrebbero vietate in ogni contesto.", "Sono sempre utili perché rendono la lingua più moderna.", "Sono accettabili solo se vengono dal francese o dallo spagnolo."], "'Il problema non sono le parole straniere in sé. Ogni lingua viva prende in prestito parole dalle altre.'"],
    ["In quale caso l'uso dell'inglese diventa un problema?", ["quando sostituisce parole italiane che esistono già", "quando si parla con amici stranieri", "quando una parola non ha un equivalente italiano", "quando si usa nella lingua scritta"], "Masalah muncul bila bahasa Inggris menggantikan kata Italia yang sudah ada dan berfungsi baik, seperti 'riunione' atau 'luogo'."],
    ["Perché le istituzioni pubbliche dovrebbero evitare gli anglicismi?", ["Perché devono farsi capire da tutti i cittadini.", "Perché l'inglese non è una lingua ufficiale in Italia.", "Perché una legge lo vieta.", "Perché le parole inglesi sono più difficili da scrivere."], "Lembaga publik 'dovrebbero farsi capire da tutti i cittadini', termasuk lansia yang tidak pernah belajar bahasa Inggris."],
  ]),
  // Mahir
  ...choose(ARTICOLI, 3, { passage: CERVELLI }, [
    ["Che cosa pensa l'autore dell'espressione «fuga dei cervelli»?", ["Presenta come un danno assoluto un fenomeno che non lo è.", "Descrive perfettamente la situazione italiana.", "Andrebbe usata anche per la Germania e la Francia.", "Sottovaluta il numero di laureati che partono."], "Ungkapan itu menggambarkan 'emorragia da fermare a ogni costo', padahal menurut penulis pindah ke luar negeri 'non è di per sé una cattiva notizia'."],
    ["Secondo l'autore, qual è il vero problema dell'Italia?", ["Attira pochissimi laureati, italiani o stranieri, in cambio di quelli che partono.", "Perde più laureati di qualsiasi altro paese europeo.", "Non forma abbastanza laureati.", "Impedisce ai giovani di trasferirsi all'estero."], "Jerman dan Prancis juga kehilangan lulusan 'ma ne attraggono altrettanti'; Italia mengekspor banyak dan menarik sangat sedikit."],
    ["Come giudica l'autore gli incentivi fiscali per chi rientra?", ["Utili, ma insufficienti senza migliori condizioni di lavoro.", "Inutili, perché nessuno è rientrato.", "La soluzione definitiva al problema.", "Ingiusti verso chi non è mai partito."], "'Hanno dato qualche risultato, ma da soli non bastano: finché non cambieranno le condizioni di lavoro…'"],
  ]),
];

// ================= LETTURA: RIORDINARE UN TESTO =================

const riordinare: Question[] = [
  // Dasar
  riordina(
    1,
    [
      "Il Comune di Verona ha presentato un progetto per piantare diecimila alberi entro tre anni.",
      "Le nuove piante saranno messe soprattutto nei quartieri periferici, dove oggi il verde è più scarso.",
      "In queste zone, infatti, d'estate le temperature sono di alcuni gradi più alte che nei parchi del centro.",
      "Per la cura degli alberi, infine, il Comune chiederà l'aiuto dei cittadini, che potranno adottarne uno vicino a casa.",
    ],
    "Berita: proyek → lokasi penanaman → 'in queste zone, infatti' merujuk ke pinggiran kota tadi dan memberi alasan → 'infine' penutup.",
  ),
  riordina(
    1,
    [
      "Gentile professoressa, Le scrivo per chiederLe un'informazione sull'esame di letteratura del 12 giugno.",
      "Purtroppo quel giorno devo sostenere un colloquio di lavoro a Torino che non posso rimandare.",
      "Vorrei quindi sapere se è possibile sostenere l'esame all'appello di luglio senza perdere la frequenza al corso.",
      "La ringrazio fin d'ora per la disponibilità e Le porgo cordiali saluti.",
    ],
    "Surat formal: tujuan menulis → masalah ('quel giorno' = 12 Juni) → permintaan ('quindi') → penutup.",
  ),
  riordina(
    1,
    [
      "Lo scorso inverno Andrea ha deciso di vendere la sua macchina.",
      "Abitava in centro e ormai la usava solo una o due volte al mese.",
      "Con i soldi della vendita ha comprato una bicicletta elettrica e un abbonamento ai mezzi pubblici.",
      "Dopo un anno ha fatto i conti: aveva risparmiato quasi tremila euro tra benzina, assicurazione e parcheggio.",
    ],
    "Nama Andrea muncul di kalimat pertama → alasan menjual mobil → uang hasil penjualan ('con i soldi della vendita') → hasil setahun kemudian.",
  ),
  // Menengah
  riordina(
    2,
    [
      "Un gruppo di ricercatori dell'Università di Padova ha studiato la salute delle api in città.",
      "Contrariamente a quanto si potrebbe pensare, le api urbane sono spesso più sane di quelle che vivono in campagna.",
      "Il motivo principale è che nei parchi e nei giardini cittadini si usano molti meno pesticidi che nei campi coltivati.",
      "Inoltre, grazie alla varietà di piante su balconi e aiuole, in città le api trovano fiori per un periodo più lungo dell'anno.",
      "Per questo i ricercatori invitano i cittadini a coltivare piante fiorite anche sul più piccolo terrazzo.",
    ],
    "Penelitian → temuan yang mengejutkan ('contrariamente…') → 'il motivo principale' → 'inoltre' alasan kedua → 'per questo' ajakan sebagai kesimpulan.",
  ),
  riordina(
    2,
    [
      "Spettabile Servizio Clienti, il 3 marzo ho acquistato sul vostro sito una lavatrice, pagandola in anticipo.",
      "Al momento dell'ordine mi era stata garantita la consegna entro dieci giorni lavorativi.",
      "A distanza di oltre un mese, tuttavia, la lavatrice non mi è ancora stata consegnata.",
      "Ho cercato più volte di contattarvi, ma né il numero verde né le mie e-mail hanno ottenuto una risposta concreta.",
      "Vi chiedo pertanto di effettuare la consegna entro sette giorni; in caso contrario, chiederò l'annullamento dell'ordine e il rimborso. Distinti saluti.",
    ],
    "Surat keluhan: pembelian → janji pengiriman → 'tuttavia' janji tidak ditepati → upaya menghubungi → 'pertanto' tuntutan dan penutup.",
  ),
  riordina(
    2,
    [
      "Quando Elena ha aperto una libreria in un piccolo paese dell'Appennino, tutti le hanno detto che era una follia.",
      "Il paese aveva meno di mille abitanti e l'ultima libreria della zona aveva chiuso dieci anni prima.",
      "Elena, però, non si è limitata a vendere libri: ha organizzato presentazioni, letture per bambini e un piccolo festival estivo.",
      "In poco tempo la libreria è diventata un punto d'incontro, non solo per gli abitanti ma anche per i turisti.",
      "Oggi, cinque anni dopo, i conti sono in ordine ed Elena sta pensando di assumere una persona.",
    ],
    "Awal cerita → alasan disebut 'follia' (trapassato prossimo untuk latar) → 'però' tindakan Elena → hasilnya ('in poco tempo') → keadaan sekarang ('oggi').",
  ),
  // Mahir
  riordina(
    3,
    [
      "Leggiamo ogni giorno più testi che mai, ma quasi sempre su uno schermo.",
      "Alcune ricerche suggeriscono che questo cambiamento non sia privo di conseguenze.",
      "Chi legge un testo lungo su carta, infatti, tende a ricordarne meglio il contenuto rispetto a chi lo legge su un tablet.",
      "Secondo gli studiosi, ciò dipende in parte dal fatto che sullo schermo leggiamo più in fretta, saltando da una riga all'altra.",
      "Questo non significa, tuttavia, che il digitale vada demonizzato: per testi brevi o per cercare informazioni la differenza è minima.",
      "La sfida, semmai, è insegnare ai ragazzi a scegliere il supporto adatto allo scopo della lettura.",
    ],
    "Fakta → 'questo cambiamento' → 'infatti' bukti → 'ciò dipende' penjelasan bukti → 'tuttavia' pembatasan → 'semmai' kesimpulan.",
  ),
  riordina(
    3,
    [
      "Nel 1945 l'Italia usciva dalla guerra con le strade distrutte e pochissimi soldi.",
      "In quel contesto l'industriale Enrico Piaggio, che fino ad allora aveva prodotto aerei, decise di costruire un mezzo di trasporto economico per tutti.",
      "Il progettista Corradino D'Ascanio, che non amava le motociclette, ne disegnò uno completamente nuovo, con il motore coperto e una pedana per i piedi.",
      "Quando Piaggio vide il prototipo, pare che abbia esclamato «Sembra una vespa!», e il nome rimase.",
      "Lanciata nel 1946, la Vespa ebbe un successo enorme, anche grazie al cinema, che la rese protagonista di film come «Vacanze romane».",
      "Ancora oggi, a decenni di distanza, è considerata uno dei simboli del design italiano nel mondo.",
    ],
    "Kronologi: latar 1945 → 'in quel contesto' Piaggio memutuskan → 'ne disegnò uno' (ne = mezzo di trasporto) → prototipe dan nama → peluncuran 1946 → 'ancora oggi'.",
  ),
  riordina(
    3,
    [
      "Ogni anno nel mondo si producono oltre cento miliardi di capi di abbigliamento.",
      "Gran parte di questi vestiti costa così poco che molti consumatori li indossano poche volte e poi li buttano.",
      "Il prezzo basso, però, nasconde costi che non compaiono sull'etichetta.",
      "Da un lato ci sono quelli ambientali: per produrre una sola maglietta di cotone servono, secondo alcune stime, oltre duemila litri d'acqua.",
      "Dall'altro ci sono quelli sociali, pagati da lavoratori che in molti paesi guadagnano pochi euro al giorno.",
      "Per questo cresce il numero di persone che scelgono di comprare meno, preferendo capi usati o di qualità più alta.",
    ],
    "Data → 'questi vestiti' murah → 'però' biaya tersembunyi → 'da un lato' (lingkungan) … 'dall'altro' (sosial) → 'per questo' kesimpulan.",
  ),
];

// ================= LETTURA: INDIVIDUARE INFORMAZIONI IN UN TESTO =================

const LAVORO =
  "A. CERCASI receptionist per hotel a quattro stelle a Rimini, da maggio a settembre. Richiesta buona conoscenza dell'inglese e del tedesco. Offriamo vitto e alloggio.\n\nB. Studio di architettura cerca stagista per sei mesi, con rimborso spese mensile. Requisito indispensabile: laurea in architettura o ingegneria edile.\n\nC. Agenzia di traduzioni cerca traduttori freelance dall'indonesiano all'italiano. Si lavora interamente da casa, con orari flessibili.\n\nD. Ristorante del centro cerca camerieri per il fine settimana. Non è richiesta esperienza: la formazione la offriamo noi.";

const LINGUE =
  "Come avete imparato una lingua straniera?\n\nA. Giorgio: «Ho imparato lo spagnolo vivendo un anno a Valencia con l'Erasmus. All'inizio capivo pochissimo, ma essere costretto a parlare ogni giorno mi ha sbloccato.»\n\nB. Anna: «Io ho usato quasi solo applicazioni. Sono comode e gratuite, ma dopo un anno conoscevo tantissime parole e non riuscivo a sostenere una conversazione.»\n\nC. Luca: «Faccio uno scambio linguistico con una ragazza giapponese: un'ora parliamo italiano, un'ora giapponese. Non costa nulla e siamo diventati amici.»\n\nD. Teresa: «Ho preferito un corso tradizionale, con un'insegnante e una grammatica. Forse è un metodo antiquato, ma senza regole chiare io mi sento persa.»";

const IA_SCUOLA =
  "Intelligenza artificiale in classe: opportunità o minaccia?\n\nA. Paola Riva, insegnante di liceo: «Vietarla sarebbe inutile, oltre che ipocrita: i ragazzi la usano comunque a casa. Preferisco portarla in classe e mostrare quanti errori commette, così imparano a non fidarsi ciecamente.»\n\nB. Marco, 17 anni: «La uso per farmi rispiegare gli argomenti che non capisco, come farei con un compagno più bravo. Copiare un tema scritto da una macchina, invece, non avrebbe senso: all'esame sarei da solo.»\n\nC. Silvia Ferri, madre di due figli: «Mi preoccupa che i ragazzi smettano di fare fatica. Scrivere un testo difficile è faticoso, ma è proprio quella fatica che insegna a pensare.»\n\nD. Luigi Bassi, pedagogista: «Il dibattito è mal posto. Non si tratta di chiedersi se usarla, ma di ripensare le verifiche: se un compito può essere svolto interamente da una macchina, forse non misurava ciò che credevamo.»";

const infoTesto: Question[] = [
  ...quale(1, LAVORO, [
    ["Quale annuncio dice esplicitamente che non serve esperienza?", "D", "'Non è richiesta esperienza: la formazione la offriamo noi.'"],
    ["Quale annuncio offre anche un posto dove dormire?", "A", "'Offriamo vitto e alloggio' = makan dan tempat tinggal."],
    ["Quale lavoro si può svolgere senza uscire di casa?", "C", "'Si lavora interamente da casa' = sepenuhnya dari rumah."],
  ]),
  ...quale(2, LINGUE, [
    ["Chi ha imparato molto lessico ma non è riuscito a parlare?", "B", "Anna tahu banyak kata, tetapi 'non riuscivo a sostenere una conversazione'."],
    ["Chi ha bisogno di una struttura grammaticale per imparare?", "D", "Teresa: 'senza regole chiare io mi sento persa'."],
    ["Chi impara una lingua insegnando in cambio la propria?", "C", "Luca bertukar bahasa: satu jam bahasa Italia, satu jam bahasa Jepang. Giorgio (A) belajar karena tinggal di luar negeri."],
  ]),
  ...quale(3, IA_SCUOLA, [
    ["Chi pensa che la questione riguardi soprattutto il modo di valutare gli studenti?", "D", "'Non si tratta di chiedersi se usarla, ma di ripensare le verifiche' = memikirkan ulang cara menguji."],
    ["Chi teme che lo strumento tolga un esercizio utile allo sviluppo del pensiero?", "C", "Silvia: 'è proprio quella fatica che insegna a pensare'."],
    ["Chi usa l'IA in classe proprio per insegnare un atteggiamento critico verso di essa?", "A", "Paola menunjukkan kesalahan AI 'così imparano a non fidarsi ciecamente'. Marco (B) memakainya sendiri untuk memahami materi."],
  ]),
];

// ================= STRUTTURE: SCEGLIERE LA FORMA GIUSTA =================

const forme: Question[] = [
  // Dasar
  forma(1, "Se domani ___ bel tempo, andremo al mare.", ["farà", "facesse", "farebbe", "avrebbe fatto"], "Periodo ipotetico della realtà: se + indikatif (fa/farà), lalu futuro 'andremo'. 'Facesse' harus berpasangan dengan condizionale 'andremmo'."),
  forma(1, "Il nuovo ponte ___ dal sindaco la settimana scorsa.", ["è stato inaugurato", "ha inaugurato", "si è inaugurato", "stava inaugurando"], "Ada pelaku dengan 'da' (dal sindaco), jadi kalimatnya pasif: essere + participio. 'Si è inaugurato' tidak bisa diikuti 'dal sindaco'."),
  forma(1, "Credevo che Luca ___ in vacanza, invece era a casa.", ["fosse", "sia", "era", "sarà"], "Kata kerja utama di masa lampau (credevo) + kejadian bersamaan → congiuntivo imperfetto: fosse."),
  // Menengah
  forma(2, "Se fossi partito prima, non ___ il treno.", ["avrei perso", "perderei", "avessi perso", "perdevo"], "Periodo ipotetico tipe 3 (sudah tidak mungkin): se + congiuntivo trapassato (fossi partito), condizionale passato (avrei perso)."),
  formaGap(
    2,
    "Discorso diretto — Marta: «Domani porto io il dolce e stasera ti chiamo.»\nDiscorso indiretto — Ieri Marta mi ha detto che [0] [1] lei il dolce e che quella sera mi [2] chiamato.",
    [
      ["il giorno dopo", "il giorno prima", "domani dopo"],
      ["avrebbe portato", "porti", "portasse"],
      ["avrebbe", "avesse", "abbia"],
    ],
    "Kalimat tidak langsung setelah kata kerja lampau: 'domani' → 'il giorno dopo', 'stasera' → 'quella sera', presente untuk masa depan → condizionale passato (avrebbe portato, avrebbe chiamato).",
  ),
  forma(2, "Questo modulo ___ firmato entro venerdì, altrimenti la domanda non sarà accettata.", ["va", "ha", "sta", "era stato"], "'Andare' + participio = pasif bermakna keharusan: va firmato = harus ditandatangani."),
  // Mahir
  forma(3, "Se dieci anni fa non ___ quell'offerta di lavoro, oggi vivrei ancora a Napoli.", ["avessi accettato", "accettassi", "avrei accettato", "ho accettato"], "Periodo ipotetico campuran: syarat di masa lalu (dieci anni fa) → congiuntivo trapassato; akibat di masa kini (oggi) → condizionale presente 'vivrei'."),
  formaGap(
    3,
    "Pensavo che i miei genitori [0] già la notizia, ma quando sono arrivato ho capito che fino a quel momento nessuno gliel'[1] detta. Mia madre era delusa: avrebbe voluto che gliela [2] io per primo.",
    [
      ["avessero ricevuto", "abbiano ricevuto", "ricevono"],
      ["aveva", "ha", "abbia"],
      ["dessi", "dia", "darei"],
    ],
    "Pensavo che + kejadian sebelumnya → congiuntivo trapassato (avessero ricevuto). 'Ho capito che' diikuti indikatif; 'fino a quel momento' menuntut trapassato prossimo (aveva detta). 'Avrebbe voluto che' + congiuntivo imperfetto (dessi).",
  ),
  forma(3, "L'ingegnere ha spiegato che il ponte ___ entro la fine dell'anno successivo.", ["sarebbe stato completato", "è stato completato", "verrebbe completato", "fosse completato"], "Masa depan dilihat dari masa lampau = condizionale passato, di sini dalam bentuk pasif: sarebbe stato completato. Setelah 'spiegare che' tidak dipakai congiuntivo."),
];

// ================= STRUTTURE: COMPLETARE UN TESTO =================

const completare: Question[] = [
  // Dasar
  testoGap(
    1,
    "Il ristorante era molto elegante; [0], il servizio è stato lento e i piatti sono arrivati freddi. [1] abbiamo deciso di non tornarci più. Peccato, [2] la vista sul lago era splendida.",
    [
      ["tuttavia", "quindi", "infatti"],
      ["Per questo", "Invece", "Benché"],
      ["perché", "dunque", "pertanto"],
    ],
    "Elegan ↔ pelayanan buruk = pertentangan (tuttavia). Akibatnya tidak mau kembali (per questo). 'Peccato, perché…' memberi alasan mengapa sayang.",
  ),
  testoGap(
    1,
    "Ho cominciato a correre [0] il medico mi aveva consigliato di fare più movimento. [1] facevo fatica anche dopo dieci minuti, [2] adesso riesco a correre per un'ora.",
    [
      ["perché", "sebbene", "affinché"],
      ["All'inizio", "Alla fine", "Infine"],
      ["ma", "quindi", "cioè"],
    ],
    "Saran dokter adalah alasan (perché). 'All'inizio' (awalnya) berlawanan dengan 'adesso', dihubungkan dengan 'ma'.",
  ),
  testoGap(
    1,
    "[0] piova, la partita si giocherà comunque. Gli organizzatori, [1], consigliano di portare un impermeabile, [2] gli ombrelli non sono ammessi sugli spalti.",
    [
      ["Sebbene", "Anche se", "Siccome"],
      ["perciò", "eppure", "anzi"],
      ["dato che", "benché", "purché"],
    ],
    "'Sebbene' + congiuntivo (piova); 'anche se' memakai indikatif (piove). Karena tetap main walau hujan → perciò bawa jas hujan. 'Dato che' memberi alasan: payung dilarang.",
  ),
  // Menengah
  testoGap(
    2,
    "Il nuovo parcheggio sarà pronto solo a giugno. [0], si potrà parcheggiare gratuitamente nell'area della fiera. Il servizio navetta sarà garantito [1] ci siano almeno dieci passeggeri; [2] il numero fosse inferiore, si potrà usare l'autobus di linea con lo stesso biglietto.",
    [
      ["Nel frattempo", "Al contrario", "Per esempio"],
      ["a condizione che", "nonostante", "finché"],
      ["qualora", "siccome", "poiché"],
    ],
    "'Nel frattempo' = sementara itu (sampai Juni). 'A condizione che' + congiuntivo = dengan syarat. 'Qualora' + congiuntivo imperfetto = seandainya; 'siccome/poiché' memakai indikatif.",
  ),
  testoGap(
    2,
    "Molti pensano che lo sport faccia bene solo al corpo. [0], numerosi studi dimostrano che migliora anche la memoria e la concentrazione. [1] questo motivo alcune scuole hanno introdotto pause attive tra una lezione e l'altra, [2] gli studenti possano muoversi qualche minuto.",
    [
      ["In realtà", "Inoltre", "Quindi"],
      ["Per", "Da", "Con"],
      ["affinché", "sebbene", "dopo che"],
    ],
    "'In realtà' membantah anggapan umum. 'Per questo motivo' = karena alasan ini. 'Affinché' + congiuntivo (possano) menyatakan tujuan.",
  ),
  testoGap(
    2,
    "Era la prima volta che [0] in Italia e non immaginavo che la gente [1] così in fretta. Il primo giorno ho chiesto a un signore dove [2] la stazione: lui mi ha risposto gentilmente, ma non ho capito quasi niente.",
    [
      ["ero", "sia", "sarò"],
      ["parlasse", "parla", "parlerà"],
      ["fosse", "è stata", "sarà"],
    ],
    "'Era la prima volta che' + indikatif (ero). 'Non immaginavo che' (lampau) + congiuntivo imperfetto (parlasse). Pertanyaan tidak langsung di masa lampau: dove fosse.",
  ),
  // Mahir
  testoGap(
    3,
    "[0] il governo abbia promesso nuovi fondi, i sindaci restano scettici. [1], i finanziamenti annunciati l'anno scorso non sono ancora arrivati, [2] molti cantieri sono fermi. [3] le risorse non arrivassero entro l'estate, alcune scuole non potrebbero riaprire a settembre.",
    [
      ["Benché", "Poiché", "Dato che"],
      ["Del resto", "Eppure", "Al contrario"],
      ["sicché", "benché", "purché"],
      ["Se", "Siccome", "Mentre"],
    ],
    "'Benché' + congiuntivo (abbia promesso) untuk konsesi. 'Del resto' (lagi pula) mendukung sikap skeptis. 'Sicché' = sehingga. 'Se' + congiuntivo imperfetto, condizionale (potrebbero).",
  ),
  testoGap(
    3,
    "Il museo ha deciso di restare aperto anche la sera, [0] attirare un pubblico più giovane. [1] i primi risultati siano incoraggianti, il direttore invita alla prudenza: [2] l'aumento dei visitatori fosse dovuto soltanto alla novità, l'effetto potrebbe esaurirsi in pochi mesi. [3], la decisione definitiva sarà presa solo alla fine dell'anno.",
    [
      ["così da", "affinché", "in modo che"],
      ["Sebbene", "Poiché", "Siccome"],
      ["qualora", "perché", "finché"],
      ["Pertanto", "Tuttavia", "Anzi"],
    ],
    "'Così da' + infinito (affinché/in modo che perlu kata kerja terkonjugasi). 'Sebbene' + congiuntivo. 'Qualora' + congiuntivo imperfetto = seandainya. 'Pertanto' = karena itu.",
  ),
  testoGap(
    3,
    "Le nuove regole [0] approvate dal consiglio comunale solo dopo un lungo dibattito. L'opposizione, [1], ha dichiarato che [2] ricorso al tribunale amministrativo [3] le regole non fossero modificate.",
    [
      ["sono state", "hanno", "sono stato"],
      ["dal canto suo", "cioè", "ad esempio"],
      ["avrebbe fatto", "faccia", "avesse fatto"],
      ["qualora", "benché", "affinché"],
    ],
    "Pasif jamak feminin: sono state approvate. 'Dal canto suo' = di pihaknya. Masa depan dalam kalimat tidak langsung lampau: avrebbe fatto. 'Qualora' + congiuntivo = jika/seandainya.",
  ),
];

// ================= STRUTTURE: LESSICO =================

const lessico: Question[] = [
  // Dasar
  parola(1, "Dopo molte discussioni, abbiamo finalmente ___ una decisione.", ["preso", "fatto", "dato", "messo"], "Kolokasi tetap: prendere una decisione. 'Fare una decisione' adalah kesalahan umum."),
  parola(1, "Nella frase «Il volo delle 18 è stato annullato», «annullato» significa:", ["cancellato", "anticipato", "rinviato", "prenotato"], "Annullare = membatalkan. 'Rinviato' berarti ditunda, penerbangannya tetap ada."),
  parola(1, "Per partecipare al concorso bisogna ___ la domanda entro il 30 aprile.", ["presentare", "porre", "dare", "mettere"], "Presentare la domanda = mengajukan lamaran. 'Porre una domanda' berarti mengajukan pertanyaan."),
  // Menengah
  parola(2, "«Durante l'intervista il sindaco ha ribadito la sua posizione». «Ribadito» significa:", ["confermato con forza", "cambiato", "nascosto", "abbandonato"], "Ribadire = menegaskan kembali, mengulang dengan tegas."),
  parola(2, "Il governo ha ___ nuove misure per ridurre l'inquinamento.", ["varato", "vagato", "valicato", "variato"], "Varare misure/una legge = meluncurkan atau mengesahkan kebijakan. Opsi lain hanya mirip bunyinya (vagare = berkeliaran, valicare = melintasi)."),
  parola(2, "Qual è il contrario di «aumentare» nella frase «Quest'anno i prezzi sono aumentati»?", ["calare", "crescere", "salire", "lievitare"], "Calare = turun. Crescere, salire, dan lievitare semuanya bermakna naik."),
  // Mahir
  parola(3, "«Dopo due anni di trattative, l'accordo è finalmente andato in porto». Che cosa significa?", ["È stato concluso con successo.", "È stato spostato in un'altra città.", "È fallito definitivamente.", "È stato rimandato."], "Andare in porto = berhasil diselesaikan (secara harfiah 'masuk pelabuhan')."),
  parola(3, "Nonostante le critiche, il ministro non ha voluto fare marcia ___.", ["indietro", "avanti", "dietro", "sotto"], "Fare marcia indietro = mundur, menarik kembali keputusan."),
  parola(3, "«L'iniziativa ha riscosso un grande successo». Qui «riscosso» significa:", ["ottenuto", "pagato", "perso", "rifiutato"], "Riscuotere successo = meraih sukses. Arti lain 'riscuotere' adalah menagih atau menerima uang, bukan membayar."),
];

// ================= SCRITTA: TESTO ARGOMENTATIVO =================

const argomentativi: Question[] = [
  argomenta(
    1,
    "«Dopo il diploma, è meglio andare a vivere da soli o restare con i genitori?» Scrivi un testo argomentativo per il blog della tua scuola di lingua. (150–180 parole)",
    ["Membandingkan dua pilihan dengan argumen yang jelas untuk masing-masing.", "Pendapat pribadi dengan contoh dari pengalaman sendiri atau orang sekitar.", "Kalimat pengandaian di kesimpulan (se lo Stato aiutasse…, sarebbe…)."],
    "In Italia molti giovani restano a casa dei genitori fino a trent'anni, mentre in altri paesi europei si va a vivere da soli molto prima. Qual è la scelta migliore?\nRestare in famiglia ha sicuramente dei vantaggi. Prima di tutto si risparmiano molti soldi, perché gli affitti nelle grandi città sono altissimi. Inoltre si può studiare con tranquillità, senza preoccuparsi della spesa o delle bollette.\nD'altra parte, vivere da soli è un'esperienza fondamentale per diventare adulti. Chi abita lontano dai genitori impara a organizzare il proprio tempo, a gestire un budget e a risolvere i problemi senza chiedere aiuto. Molti miei amici che hanno diviso un appartamento con altri studenti dicono di essere diventati più responsabili e sicuri di sé.\nSecondo me, quindi, sarebbe meglio andare a vivere da soli appena possibile, anche in una stanza piccola. Se poi lo Stato aiutasse i giovani con affitti agevolati, questa scelta sarebbe più facile per tutti.",
  ),
  argomenta(
    1,
    "«Lo studio di due lingue straniere dovrebbe essere obbligatorio a scuola?» Esprimi la tua opinione in un testo argomentativo. (150–180 parole)",
    ["Minimal dua argumen yang dikembangkan (in primo luogo…, in secondo luogo…).", "Menanggapi pendapat yang berlawanan (c'è chi teme che… + congiuntivo).", "Kesimpulan yang menegaskan kembali tesis."],
    "Oggi in molte scuole si studia soltanto l'inglese. Alcuni pensano che sia sufficiente, altri vorrebbero rendere obbligatoria una seconda lingua straniera. Io sono d'accordo con questi ultimi, per diversi motivi.\nIn primo luogo, conoscere due lingue aumenta le possibilità di trovare lavoro. L'inglese ormai lo parlano quasi tutti, quindi chi sa anche il tedesco, lo spagnolo o il cinese ha un vantaggio reale sul mercato del lavoro.\nIn secondo luogo, imparare una lingua significa scoprire un'altra cultura. Studiando una seconda lingua, i ragazzi diventano più aperti e curiosi verso il mondo.\nNaturalmente c'è chi teme che gli studenti abbiano già troppe materie e troppi compiti. È una preoccupazione comprensibile, ma si potrebbero proporre lezioni più pratiche, basate sulla conversazione.\nIn conclusione, credo che una seconda lingua obbligatoria sia un investimento per il futuro. Se la scuola non la offrisse, solo le famiglie più ricche potrebbero pagare corsi privati, e questo non sarebbe giusto.",
  ),
  argomenta(
    2,
    "«Gli smartphone dovrebbero essere vietati nelle scuole?» Scrivi un articolo per il giornalino dell'università presentando gli argomenti a favore e contro e la tua posizione. (150–180 parole)",
    ["Menyajikan argumen pihak pro (chi è favorevole sostiene che…) dan kontra (chi è contrario ricorda che…) secara seimbang.", "Congiuntivo setelah verba pendapat (sostiene che distragga, ritengo che sia).", "Usulan konkret sebagai jalan tengah."],
    "Negli ultimi anni diversi paesi europei hanno vietato gli smartphone nelle scuole, e anche in Italia il dibattito è molto acceso. È davvero la soluzione giusta?\nChi è favorevole al divieto sostiene che il telefono distragga gli studenti e peggiori la concentrazione. Inoltre, durante l'intervallo molti ragazzi guardano lo schermo invece di parlare tra loro, e alcuni episodi di bullismo nascono proprio sui social.\nChi è contrario, invece, ricorda che lo smartphone può essere uno strumento didattico utile: permette di consultare dizionari, fare ricerche e lavorare in gruppo. Vietarlo del tutto significherebbe rinunciare a queste possibilità e non insegnare ai ragazzi a usarlo in modo responsabile.\nPersonalmente ritengo che un divieto totale sia eccessivo. Sarebbe più sensato che i telefoni restassero spenti durante le lezioni, salvo quando l'insegnante li richiede per un'attività precisa. In questo modo la scuola non ignorerebbe la tecnologia, ma insegnerebbe a gestirla, che è forse la competenza più importante di tutte.",
  ),
  argomenta(
    2,
    "«Abbassare l'età del voto a sedici anni: sì o no?» Scrivi un testo argomentativo per un forum di giovani europei. (150–180 parole)",
    ["Menyebut contoh nyata atau fakta untuk membuka topik.", "Menyanggah argumen lawan dengan alasan (questo argomento non è convincente perché…).", "Periodo ipotetico tipe 2 dalam usulan (se si abbassasse…, bisognerebbe…)."],
    "In Austria i ragazzi possono votare a sedici anni già dal 2007, e periodicamente anche in Italia qualcuno propone di abbassare l'età del voto. È una buona idea?\nSecondo i sostenitori, i giovani sono i più colpiti dalle decisioni politiche di oggi, dal clima alle pensioni, e quindi sarebbe giusto che potessero esprimersi. Inoltre, votare per la prima volta mentre si va ancora a scuola potrebbe creare un'abitudine alla partecipazione che dura tutta la vita.\nGli oppositori, al contrario, temono che a sedici anni manchi la maturità necessaria e che i ragazzi si lascino influenzare dai social o dai genitori.\nA mio parere, questo argomento non è convincente: anche molti adulti si informano poco e votano per abitudine. Piuttosto, se si abbassasse l'età del voto, bisognerebbe introdurre a scuola un'educazione civica seria, che insegni a leggere i programmi dei partiti e a riconoscere le notizie false. Solo così il voto ai sedicenni diventerebbe una vera occasione di crescita.",
  ),
  argomenta(
    3,
    "«Il cibo a chilometro zero è davvero la scelta più sostenibile?» Scrivi un testo argomentativo per una rivista di consumo responsabile. (150–180 parole)",
    ["Mengakui keuntungan sebelum memberi pandangan kritis (non c'è dubbio che… tuttavia…).", "Argumen didukung data atau contoh konkret.", "Kesimpulan bernuansa dengan penghubung tingkat lanjut (ne consegue che, purché)."],
    "Comprare prodotti a chilometro zero è diventato quasi un simbolo di consumo responsabile. Ma questa scelta è davvero sempre la più sostenibile?\nNon c'è dubbio che acquistare dai produttori locali presenti diversi vantaggi. Si sostengono le piccole aziende del territorio, si mangiano prodotti più freschi e si riduce il numero di intermediari, a beneficio sia del consumatore sia dell'agricoltore.\nTuttavia, l'idea che la vicinanza garantisca automaticamente un minore impatto ambientale è, almeno in parte, un luogo comune. Diversi studi dimostrano che il trasporto incide poco sulle emissioni di un alimento, mentre conta molto di più il modo in cui viene prodotto. Un pomodoro coltivato d'inverno in una serra riscaldata vicino a casa può inquinare più di uno coltivato all'aperto in Spagna e trasportato in camion.\nNe consegue che la vera chiave è la stagionalità, più ancora della provenienza. Il chilometro zero resta una scelta positiva, purché non diventi un'etichetta rassicurante che ci dispensa dal ragionare.",
  ),
  argomenta(
    3,
    "«Tutti i musei statali dovrebbero essere gratuiti?» Scrivi un testo argomentativo per il sito di un'associazione culturale. (150–180 parole)",
    ["Membandingkan dengan situasi di negara lain sebagai titik awal.", "Menimbang argumen budaya dan ekonomi (d'altra parte, c'è poi il problema di…).", "Usulan solusi tengah yang realistis dan beralasan."],
    "In molti paesi, a cominciare dal Regno Unito, i grandi musei pubblici sono gratuiti. In Italia, invece, l'ingresso è quasi sempre a pagamento, salvo alcune domeniche. Sarebbe giusto rendere gratuiti tutti i musei statali?\nA favore della gratuità c'è un argomento difficile da contestare: il patrimonio culturale appartiene a tutti, e il prezzo del biglietto è un ostacolo soprattutto per chi ha meno risorse. Un museo gratuito, inoltre, si può visitare più volte e senza fretta, magari per vedere una sola sala.\nD'altra parte, mantenere un museo costa moltissimo, e gli incassi contribuiscono alla tutela delle opere e agli stipendi del personale. Senza queste entrate, i musei dipenderebbero interamente da fondi pubblici spesso insufficienti. C'è poi il rischio del sovraffollamento, già evidente agli Uffizi o al Colosseo.\nPersonalmente preferirei una soluzione intermedia: ingresso gratuito per residenti e studenti e nei musei meno frequentati, biglietto pieno per i turisti nei siti più celebri.",
  ),
];

// ================= SCRITTA: LETTERA FORMALE =================

const lettere: Question[] = [
  lettera(
    1,
    "Vuoi iscriverti a un master in un'università italiana. Scrivi alla segreteria: presentati, chiedi in quale lingua sono le lezioni, quali documenti servono per l'iscrizione e se ci sono borse di studio. (120–150 parole)",
    ["Memperkenalkan diri secara singkat (nama, pendidikan).", "Tiga pertanyaan disusun rapi (in primo luogo, inoltre, infine).", "Pertanyaan tidak langsung yang sopan (vorrei sapere se…, Vi chiederei di indicarmi…)."],
    "Gentile Segreteria,\nmi chiamo Dimas Pratama e sono laureato in Economia all'Università Gadjah Mada, in Indonesia. Ho visto sul vostro sito il Master in Gestione del Turismo e vorrei ricevere alcune informazioni. Ho studiato italiano per due anni presso l'Istituto Italiano di Cultura di Giacarta.\nIn primo luogo, vorrei sapere se le lezioni si tengono interamente in italiano o se alcuni corsi sono in inglese. Inoltre, Vi chiederei di indicarmi quali documenti devo presentare per l'iscrizione e se è richiesta una certificazione di italiano di livello B2. Infine, mi piacerebbe sapere se l'università offre borse di studio o alloggi a prezzo ridotto per gli studenti stranieri.\nVi ringrazio anticipatamente per la cortese attenzione e resto in attesa di una Vostra risposta.\nDistinti saluti,\nDimas Pratama",
  ),
  lettera(
    1,
    "Hai letto che un'agenzia di viaggi di Firenze cerca uno stagista per l'estate. Scrivi una lettera di candidatura: presenta i tuoi studi ed esperienze, spiega perché sei interessato e indica la tua disponibilità. (120–150 parole)",
    ["Menyebut lowongan yang dimaksud dan dari mana mengetahuinya.", "Pendidikan, pengalaman, dan kemampuan bahasa yang relevan.", "Ketersediaan waktu dan permintaan wawancara (sarei lieta di poter sostenere un colloquio)."],
    "Spettabile Agenzia Viaggi Arno,\nho letto sul vostro sito che cercate uno stagista per i mesi estivi e desidero proporre la mia candidatura.\nSono una studentessa indonesiana di ventitré anni e frequento l'ultimo anno del corso di laurea in Turismo all'Università di Bali. Oltre all'indonesiano, parlo inglese fluentemente e ho un livello B2 di italiano. L'anno scorso ho lavorato per tre mesi alla reception di un hotel a Ubud, dove mi occupavo delle prenotazioni e dei rapporti con i clienti europei.\nVorrei fare questa esperienza da voi perché il vostro lavoro con i turisti asiatici corrisponde ai miei interessi professionali.\nSono disponibile da giugno a settembre e sarei lieta di sostenere un colloquio, anche online. Allego il mio curriculum.\nCordiali saluti,\nPutri Lestari",
  ),
  lettera(
    2,
    "Durante un volo da Giacarta a Roma la compagnia aerea ha perso la tua valigia, che ti è stata restituita solo dopo cinque giorni. Scrivi una lettera di reclamo: racconta che cosa è successo, quali disagi hai avuto e che cosa chiedi. (120–150 parole)",
    ["Fakta lengkap: tanggal, nomor penerbangan, nomor laporan.", "Kerugian dijelaskan konkret (spese, tempo perso).", "Tuntutan yang jelas dan sopan tetapi tegas (Vi chiedo pertanto di…)."],
    "Spettabile Servizio Clienti,\nLe scrivo per presentare un reclamo relativo al volo AZ 789 da Giacarta a Roma del 10 luglio.\nAll'arrivo a Fiumicino la mia valigia non era sul nastro. Ho subito compilato la denuncia di smarrimento, ma il bagaglio mi è stato consegnato solo cinque giorni dopo, nonostante mi fosse stato assicurato che sarebbe arrivato entro ventiquattro ore.\nIn quei giorni ho dovuto comprare vestiti, medicine e prodotti per l'igiene, per una spesa di circa duecento euro, di cui allego le ricevute. Inoltre, ho perso un'intera giornata di vacanza tra telefonate e visite all'aeroporto.\nVi chiedo pertanto il rimborso delle spese sostenute e un risarcimento per il disagio subito, come previsto dalle norme europee.\nIn attesa di un Vostro riscontro, porgo distinti saluti.\nAndi Setiawan",
  ),
  lettera(
    2,
    "Un quotidiano ha pubblicato un articolo intitolato «I giovani di oggi non hanno voglia di lavorare». Scrivi una lettera al direttore per esprimere il tuo disaccordo, con argomenti ed esempi. (120–150 parole)",
    ["Merujuk artikel dengan jelas (in merito all'articolo…).", "Ketidaksetujuan dengan argumen dan contoh, tanpa bahasa kasar.", "Penutup yang merangkum pendapat dan salam formal."],
    "Gentile Direttore,\nLe scrivo in merito all'articolo «I giovani di oggi non hanno voglia di lavorare», pubblicato sul Suo giornale lo scorso lunedì, perché non condivido affatto la tesi dell'autore.\nHo ventisei anni e conosco molti coetanei che lavorano e studiano contemporaneamente, spesso con contratti brevi e stipendi bassissimi. Non mi sembra che manchi loro la voglia di lavorare: semmai mancano condizioni dignitose. Quando un ragazzo rifiuta un tirocinio non pagato di dodici ore al giorno, non è pigro, ma consapevole dei propri diritti.\nCredo inoltre che generalizzare in questo modo sia ingiusto e rischi di alimentare un conflitto inutile tra generazioni.\nSarei davvero felice se in futuro il Suo giornale desse spazio anche alla voce dei giovani.\nCordiali saluti,\nRaka Pradana",
  ),
  lettera(
    3,
    "Frequenti una scuola di italiano e vorresti che si organizzasse un gruppo di conversazione con studenti italiani dell'università vicina. Scrivi al direttore della scuola per presentare la proposta, spiegarne i vantaggi e suggerire come organizzarla. (120–150 parole)",
    ["Usulan disampaikan jelas di awal (Le scrivo per proporLe…).", "Manfaat bagi kedua pihak dijelaskan dengan argumen.", "Saran praktis dengan condizionale dan congiuntivo (si potrebbe…, sarebbe utile che…)."],
    "Gentile Direttore,\nsono una studentessa del corso B2 e Le scrivo per proporLe un'iniziativa che, secondo me, sarebbe utile a molti iscritti.\nIn classe impariamo moltissimo, ma fuori dalla scuola abbiamo poche occasioni di parlare con italiani della nostra età. D'altra parte, so che molti studenti della vicina università desiderano esercitarsi con le lingue straniere. Si potrebbe quindi organizzare un gruppo di conversazione in cui, a turno, si parli in italiano e nelle nostre lingue.\nGli incontri potrebbero svolgersi una volta alla settimana, nel tardo pomeriggio, in una delle aule libere della scuola. Sarebbe utile che un insegnante proponesse ogni volta un tema e coordinasse la discussione.\nSarei felice di collaborare all'organizzazione. La ringrazio per l'attenzione e resto a disposizione per discuterne.\nCordiali saluti,\nAyu Wulandari",
  ),
  lettera(
    3,
    "Il Comune ha annunciato la chiusura della biblioteca del tuo quartiere per ridurre le spese. Scrivi al sindaco per esprimere la tua contrarietà, spiegare l'importanza della biblioteca e proporre soluzioni alternative. (120–150 parole)",
    ["Menyebut keputusan yang ditolak dan alasan menulis.", "Argumen tentang fungsi sosial perpustakaan, dengan contoh.", "Usulan alternatif yang realistis dengan condizionale (si potrebbero…, sarebbe possibile…)."],
    "Egregio Signor Sindaco,\nLe scrivo a nome di un gruppo di residenti del quartiere San Paolo, profondamente preoccupati per la decisione di chiudere la nostra biblioteca.\nComprendiamo la necessità di ridurre le spese, ma riteniamo che la biblioteca sia molto più di un deposito di libri. Ogni giorno vi studiano decine di ragazzi che a casa non hanno uno spazio tranquillo, mentre molti anziani la frequentano per leggere i giornali e incontrare altre persone. Chiuderla significherebbe privare il quartiere del suo unico luogo di aggregazione gratuito.\nCi permettiamo quindi di proporre alcune alternative: si potrebbe ridurre l'orario di apertura, coinvolgere volontari o cercare il sostegno di aziende locali.\nConfidando nella Sua sensibilità, Le porgiamo distinti saluti.\nIl Comitato di quartiere San Paolo",
  ),
];

// ================= ORALE: DIALOGO ARGOMENTATIVO =================

const dialoghiOrali: Question[] = [
  speak(
    DIALOGO,
    1,
    "Tu e un amico (l'esaminatore) avete tre giorni liberi. Lui vorrebbe andare al mare, tu preferiresti visitare una città d'arte. Difendi la tua proposta e cercate di trovare un accordo.",
    ["Mengajukan usul dengan alasan (Preferirei… perché…).", "Menanggapi argumen teman (Capisco, però…; Hai ragione, ma…).", "Mencapai kesepakatan (Allora facciamo così…)."],
    "Secondo me sarebbe meglio andare a Firenze. In tre giorni possiamo vedere gli Uffizi, il Duomo e magari fare una gita a Siena. … Capisco che tu abbia voglia di rilassarti, però al mare in agosto c'è troppa gente e fa un caldo terribile. … È vero, anche a Firenze fa caldo, ma i musei hanno l'aria condizionata! … Allora facciamo così: due giorni a Firenze e l'ultimo giorno andiamo al mare in Versilia, che è a un'ora di treno. Così siamo contenti tutti e due.",
  ),
  speak(
    DIALOGO,
    1,
    "Il tuo coinquilino (l'esaminatore) vorrebbe adottare un cane. Tu hai molti dubbi. Discutete i pro e i contro e decidete insieme.",
    ["Menyampaikan keraguan dengan sopan (Non so se sia una buona idea, perché…).", "Mengajukan pertanyaan praktis (Chi lo porterebbe fuori…?).", "Menerima sebagian argumen dan menetapkan syarat."],
    "Guarda, anch'io amo gli animali, ma non so se sia una buona idea. Il nostro appartamento è piccolo e non abbiamo il giardino. … Sì, lo so che c'è il parco qui vicino, ma chi lo porterebbe fuori la mattina presto? Io esco di casa alle sette. … E quando andiamo in vacanza? … D'accordo, se tu ti occupi delle passeggiate e dividiamo le spese del veterinario, possiamo provare. Ma prendiamo un cane adulto e tranquillo, magari da un canile.",
  ),
  speak(
    DIALOGO,
    2,
    "Nel tuo quartiere il Comune vuole trasformare un grande parcheggio in un giardino pubblico. Tu sei favorevole, il tuo vicino (l'esaminatore) è contrario. Discutete con argomenti.",
    ["Argumen dengan congiuntivo (Penso che sia…, Non credo che…).", "Menanggapi keberatan dengan contoh konkret.", "Mengusulkan kompromi (E se si facesse…?)."],
    "Secondo me è un'ottima idea. Nel quartiere non c'è nemmeno un'area verde e i bambini giocano sul marciapiede. … Capisco che lei sia preoccupato per i posti auto, ma non credo che il problema sia così grave. La fermata della metro è a cinque minuti e molti potrebbero lasciare la macchina a casa. … Inoltre, d'estate un giardino abbasserebbe la temperatura. … E se si facesse un parcheggio sotterraneo sotto il giardino? Così si conserverebbero i posti e avremmo anche il verde.",
  ),
  speak(
    DIALOGO,
    2,
    "Venezia fa pagare un biglietto d'ingresso ai turisti giornalieri in alcuni periodi. Il tuo amico (l'esaminatore) pensa che sia un'idea sbagliata, tu invece la trovi utile. Discutete.",
    ["Menjelaskan masalah overtourism dengan contoh.", "Menanggapi argumen lawan secara logis (Su questo hai ragione, però…).", "Menyimpulkan dengan pendapat yang bernuansa."],
    "Io invece credo che il biglietto abbia senso. In certi giorni a Venezia arrivano più turisti che abitanti, e la città rischia di diventare un parco divertimenti. … Su questo hai ragione, cinque euro non bastano a far cambiare idea a nessuno. Però almeno il Comune sa quante persone arrivano e può organizzare meglio i servizi. … No, non credo che sia un modo per escludere i poveri, perché chi dorme in città non paga. … Forse la soluzione migliore sarebbe un numero massimo di visitatori al giorno, più che un prezzo.",
  ),
  speak(
    DIALOGO,
    3,
    "Alcuni paesi hanno introdotto una tassa sulle bevande zuccherate per combattere l'obesità. L'esaminatore è favorevole, tu sei contrario. Sostieni la tua posizione e rispondi alle sue obiezioni.",
    ["Tesis yang jelas dan dua argumen yang dikembangkan.", "Menyanggah dengan konsesi (Ammesso che…, Anche se fosse vero che…).", "Periodo ipotetico dan struktur kompleks (se lo Stato investisse…, si otterrebbe…)."],
    "Non sono convinto che una tassa sia la soluzione. Prima di tutto colpisce soprattutto le famiglie con redditi bassi, che spendono una parte maggiore del loro budget per il cibo. … Ammesso che i consumi diminuiscano, le persone potrebbero semplicemente comprare altri prodotti dolci non tassati. … Sì, capisco che in alcuni paesi abbia funzionato, ma lì la tassa era accompagnata da campagne di informazione. Secondo me, se lo Stato investisse di più nell'educazione alimentare a scuola e nello sport, si otterrebbero risultati più duraturi senza penalizzare nessuno.",
  ),
  speak(
    DIALOGO,
    3,
    "L'esaminatore sostiene che tra pochi anni l'intelligenza artificiale renderà inutile il lavoro dei traduttori e lo studio delle lingue straniere. Tu non sei d'accordo. Discutete.",
    ["Menolak dengan sopan namun tegas (Capisco il Suo punto di vista, ma…).", "Membedakan konteks (teks teknis vs sastra, hukum, komunikasi manusia).", "Kesimpulan yang menunjukkan nilai belajar bahasa di luar fungsi praktis."],
    "Capisco il Suo punto di vista: i traduttori automatici sono migliorati moltissimo. Però non credo che possano sostituire del tutto le persone. Per un manuale tecnico forse sì, ma pensi a un romanzo, a una poesia o a un contratto: un errore di sfumatura può cambiare tutto. … È vero che molte agenzie usano già queste tecnologie, ma poi serve sempre qualcuno che controlli il testo. … E poi imparare una lingua non serve solo a tradurre. Significa capire un'altra cultura e creare un rapporto diretto con le persone. Nessuna macchina potrà farlo al posto nostro.",
  ),
];

// ================= ORALE: MONOLOGO SU UN TEMA O UN'IMMAGINE =================

const monologhi: Question[] = [
  speak(
    MONOLOGO,
    1,
    "Immagine: una piazza italiana in una sera d'estate. Ci sono persone sedute ai tavolini dei bar, bambini che giocano intorno a una fontana e alcuni anziani su una panchina. Descrivi l'immagine e parla dell'importanza delle piazze nella vita sociale, facendo un confronto con il tuo paese.",
    ["Deskripsi gambar yang teratur (in primo piano, sullo sfondo, a destra).", "Menafsirkan suasana dan fungsi sosial alun-alun.", "Perbandingan dengan negara sendiri (da noi invece…)."],
    "Nell'immagine si vede una piazza italiana in una sera d'estate. In primo piano ci sono alcuni tavolini di un bar, dove delle persone chiacchierano e bevono qualcosa. Al centro c'è una fontana e intorno dei bambini giocano a rincorrersi, mentre sulla destra alcuni anziani sono seduti su una panchina. L'atmosfera sembra rilassata. In Italia la piazza è il cuore della vita sociale, un luogo dove persone di tutte le età si incontrano. Da noi, in Indonesia, questo ruolo lo hanno spesso gli alun-alun o i mercati serali, anche se oggi molti giovani preferiscono i centri commerciali.",
  ),
  speak(
    MONOLOGO,
    1,
    "Parla del lavoro che ti piacerebbe fare in futuro: perché lo hai scelto, che cosa bisogna fare per arrivarci e quali difficoltà prevedi.",
    ["Alasan pilihan yang dikembangkan.", "Langkah-langkah yang diperlukan (bisogna…, dovrò…).", "Kesulitan yang diperkirakan dan cara mengatasinya."],
    "Mi piacerebbe diventare guida turistica per i visitatori italiani in Indonesia. L'ho scelto perché amo il mio paese e mi piace raccontare la sua storia e le sue tradizioni. Inoltre, studiando italiano, ho scoperto che molti italiani conoscono solo Bali, mentre l'Indonesia ha migliaia di isole da scoprire. Per arrivarci dovrò ottenere la licenza di guida e migliorare ancora il mio italiano, soprattutto il lessico dell'arte e della storia. La difficoltà principale sarà la concorrenza, perché ci sono già molte agenzie. Per questo vorrei specializzarmi in itinerari meno conosciuti, come Flores o Sulawesi.",
  ),
  speak(
    MONOLOGO,
    2,
    "Immagine: una famiglia è seduta a tavola per la cena, ma tutti, genitori e figli, guardano il proprio telefono e nessuno parla. Descrivi l'immagine, spiega che cosa rappresenta secondo te e discuti il rapporto tra tecnologia e vita familiare.",
    ["Deskripsi singkat lalu tafsiran (Secondo me l'immagine vuole mostrare…).", "Contoh dari pengalaman pribadi.", "Usulan atau pendapat penutup dengan congiuntivo (è importante che…)."],
    "L'immagine mostra una famiglia di quattro persone a cena. Sulla tavola ci sono i piatti pieni, ma nessuno mangia né parla: ognuno guarda il proprio telefono. Secondo me l'immagine vuole mostrare come la tecnologia, che dovrebbe avvicinarci a chi è lontano, rischi di allontanarci da chi ci sta vicino. Anche nella mia famiglia succedeva spesso, finché mia madre ha deciso che durante i pasti i telefoni restano in un cesto in cucina. All'inizio ci sembrava esagerato, ma adesso parliamo molto di più. Non penso che la tecnologia sia negativa in sé, però è importante che ogni famiglia stabilisca dei momenti senza schermi.",
  ),
  speak(
    MONOLOGO,
    2,
    "Il volontariato: perché sempre più persone dedicano il loro tempo libero agli altri? Quali vantaggi porta a chi lo fa e alla società? Racconta anche esperienze tue o di persone che conosci.",
    ["Alasan orang menjadi relawan (motivasi pribadi dan sosial).", "Manfaat bagi relawan dan masyarakat, dengan penghubung (da una parte, dall'altra, inoltre).", "Pengalaman konkret."],
    "Secondo me molte persone fanno volontariato perché sentono il bisogno di dare un senso al loro tempo libero. Da una parte aiutano chi è in difficoltà, dall'altra ricevono moltissimo in cambio: nuove amicizie, competenze, e la soddisfazione di essere utili. Per esempio, io ho fatto per due anni volontariato in un'associazione che insegna a leggere ai bambini di un quartiere povero di Giacarta. Ho imparato a essere paziente e a spiegare in modo semplice. Inoltre il volontariato è importante per la società, perché arriva dove lo Stato spesso non riesce ad arrivare. Tuttavia, non dovrebbe mai sostituire del tutto i servizi pubblici.",
  ),
  speak(
    MONOLOGO,
    3,
    "Immagine: due fotografie della stessa spiaggia. Nella prima la sabbia è coperta di bottiglie e sacchetti di plastica; nella seconda un gruppo di giovani volontari raccoglie i rifiuti. Confronta le due immagini e discuti il problema dell'inquinamento da plastica: di chi è la responsabilità e quali soluzioni sono possibili?",
    ["Perbandingan dua gambar (mentre nella prima…, nella seconda invece…).", "Analisis tanggung jawab (individu, industri, pemerintah).", "Solusi konkret dengan periodo ipotetico atau congiuntivo (bisognerebbe che…, se le aziende…)."],
    "Le due fotografie mostrano la stessa spiaggia in due momenti diversi. Mentre nella prima la sabbia è quasi invisibile sotto bottiglie e sacchetti, nella seconda un gruppo di ragazzi con guanti e sacchi sta pulendo la spiaggia. Le immagini rappresentano bene il problema, ma anche una possibile reazione. Purtroppo il mio paese è tra quelli che producono più rifiuti di plastica in mare. Secondo me la responsabilità è condivisa. I cittadini dovrebbero ridurre l'uso della plastica usa e getta, ma non basta: bisognerebbe che le aziende fossero obbligate a usare imballaggi riciclabili e che i governi investissero nella raccolta differenziata. Le iniziative dei volontari sono preziose, però, se non si interviene a monte, la spiaggia tornerà sporca dopo pochi giorni.",
  ),
  speak(
    MONOLOGO,
    3,
    "«La globalizzazione sta cancellando le tradizioni locali.» Sei d'accordo? Esprimi la tua opinione con argomenti ed esempi tratti dal tuo paese e dall'Italia.",
    ["Tesis yang jelas dengan nuansa (In parte sono d'accordo, ma…).", "Contoh dari dua negara.", "Struktur kompleks: congiuntivo, periodo ipotetico, penghubung tingkat lanjut (eppure, ciononostante, a patto che)."],
    "In parte sono d'accordo. È innegabile che in tutto il mondo si mangino gli stessi hamburger, si guardino le stesse serie e si ascolti la stessa musica. In Indonesia, per esempio, molti giovani conoscono meglio il pop coreano delle danze tradizionali della loro regione. Eppure credo che la globalizzazione non cancelli le tradizioni, ma le trasformi. Il batik, che sembrava passato di moda, oggi viene indossato dai giovani in versione moderna e venduto in tutto il mondo. Anche in Italia molte sagre di paese sono rinate proprio grazie ai turisti stranieri. Le tradizioni sopravvivono, a patto che le comunità le sentano ancora vive e non soltanto come un'attrazione per i visitatori.",
  ),
];

export const cilsB2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...interviste,
    ...notiziari,
    ...conferenze,
    ...articoli,
    ...riordinare,
    ...infoTesto,
    ...forme,
    ...completare,
    ...lessico,
    ...argomentativi,
    ...lettere,
    ...dialoghiOrali,
    ...monologhi,
  ],
  taskGroups: [
    { name: "Ascolto", tasks: [INTERVISTE, NOTIZIARI, CONFERENZE] },
    { name: "Comprensione della lettura", tasks: [ARTICOLI, RIORDINARE, INFO_TESTO] },
    { name: "Analisi delle strutture di comunicazione", tasks: [FORME, COMPLETARE, LESSICO] },
    { name: "Produzione scritta", tasks: [ARGOMENTATIVO, LETTERA] },
    { name: "Produzione orale", tasks: [DIALOGO, MONOLOGO] },
  ],
  taskAlias: {
    Ascolto: INTERVISTE,
    "Comprensione della lettura": ARTICOLI,
    Lettura: ARTICOLI,
    Strutture: FORME,
    "Periodo ipotetico": FORME,
    Congiuntivo: FORME,
    Connettivi: COMPLETARE,
    Lessico: LESSICO,
    // Soal tanpa task jatuh ke nama bagiannya.
    "Analisi delle strutture": FORME,
    "Produzione scritta: testo argomentativo": ARGOMENTATIVO,
    "Produzione scritta": ARGOMENTATIVO,
    "Produzione orale": MONOLOGO,
  },
};
