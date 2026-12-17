import type { Exam } from "./types";
import { gap, mc } from "./build";
import { C_ORG, C_SCORE, C_SRC, cFormat } from "./torflcils";

/**
 * CILS QUATTRO-C2: info ujian dan lima bagian latihan (30 soal) mengikuti
 * subtes resmi. Bank soal ada di bank/cils-quattro-c2.ts. Semua bacaan,
 * rekaman, dan soal ditulis sendiri meniru jenis tugas resmi.
 */

export const cilsC2: Exam = {
  id: "cils-quattro-c2",
  lang: "italia",
  name: "CILS QUATTRO-C2",
  fullName: "Certificazione di Italiano come Lingua Straniera, livello QUATTRO-C2",
  org: C_ORG,
  level: "C2 (CEFR)",
  about:
    "Level tertinggi CILS: penguasaan bahasa Italia setara penutur asli berpendidikan. Cocok untuk penerjemah, pengajar bahasa Italia, peneliti, dan profesi yang menuntut kecermatan bahasa paling tinggi: memahami teks khusus dan sastra yang padat, menangkap ironi dan makna tersirat, serta menulis dan berbicara dengan register yang tepat di segala situasi.",
  format: cFormat(
    "Kuliah, wawancara, debat, dan siaran budaya yang padat",
    "Esai, teks khusus, teks sastra, dan perbandingan beberapa sumber",
    "Konstruksi sintaksis yang rumit, kosakata dan paronim, register dan gaya",
    "Teks argumentatif dan menulis ulang atau meringkas teks",
    "Presentasi tema dan diskusi argumentatif dengan penguji",
  ),
  scoring: C_SCORE,
  tips: [
    "Di level ini, pilihan kata yang tepat untuk register tertentu dinilai seketat tata bahasanya.",
    "Biasakan membaca teks yang penuh ironi dan kiasan budaya (Dante, Manzoni, sejarah Romawi). Banyak soal menguji makna tersirat, bukan isi harfiah.",
    "Saat meringkas atau menulis ulang, jangan menyalin kalimat sumber. Penguji menilai kemampuanmu merumuskan ulang dengan kata dan struktur sendiri.",
  ],
  official: { label: "cils.unistrasi.it", url: "https://cils.unistrasi.it" },
  sources: C_SRC,
  parts: [
    {
      id: "ascolto",
      section: "Ascolto",
      title: "Menyimak: wawancara dan kuliah",
      instructions: "Dengarkan rekaman, lalu pilih jawaban yang paling tepat. Perhatikan sikap pembicara, bukan hanya fakta yang disebut.",
      minutes: 20,
      questions: [
        mc({
          task: "Ascolto: intervista",
          audio:
            "Uomo: Lei studia da anni la pizzica e il tarantismo salentino. Oggi la pizzica riempie le piazze d'estate, con decine di migliaia di persone. Che cosa resta del rito originario? Donna: Resta la musica, in parte, ma il contesto è completamente cambiato. Il tarantismo era un fenomeno di cura: si credeva che il morso della taranta provocasse un malessere che solo la musica e la danza, per giorni, potevano guarire. A esserne colpite erano soprattutto donne di condizione umile, e diversi studiosi hanno letto quel rito come un modo socialmente accettato per esprimere un disagio che non aveva altre vie d'uscita. Uomo: E oggi? Donna: Oggi la pizzica è una festa, e anche una risorsa turistica. Non mi scandalizzo, come fanno alcuni colleghi. Le tradizioni sopravvivono trasformandosi, e se non si fossero trasformate sarebbero finite in un museo. Mi preoccupa semmai che si venda come «antico rito» uno spettacolo che con il rito ha in comune soltanto il ritmo.",
          prompt: "Che funzione aveva originariamente il tarantismo?",
          opts: ["Era considerato una forma di cura attraverso la musica e la danza.", "Era una festa per celebrare la fine del raccolto.", "Era uno spettacolo organizzato per i visitatori.", "Era una danza riservata agli uomini del villaggio."],
          explain: "Diyakini gigitan laba-laba (taranta) menimbulkan penyakit yang hanya sembuh lewat musik dan tarian berhari-hari. Jadi fungsinya penyembuhan, bukan pesta.",
        }),
        mc({
          task: "Ascolto: intervista",
          audio:
            "Donna: Il tarantismo era un fenomeno di cura. A esserne colpite erano soprattutto donne di condizione umile, e diversi studiosi hanno letto quel rito come un modo socialmente accettato per esprimere un disagio che non aveva altre vie d'uscita.",
          prompt: "Come hanno interpretato il rito diversi studiosi?",
          opts: ["Come un modo accettato dalla società per esprimere un disagio.", "Come una superstizione priva di qualsiasi significato.", "Come una cerimonia religiosa ufficiale della Chiesa.", "Come un'invenzione recente a scopo turistico."],
          explain: "Ritual itu dibaca sebagai cara 'socialmente accettato' bagi perempuan miskin untuk menyalurkan tekanan batin yang tidak punya jalan keluar lain.",
        }),
        mc({
          task: "Ascolto: intervista",
          audio:
            "Donna: Oggi la pizzica è una festa, e anche una risorsa turistica. Non mi scandalizzo, come fanno alcuni colleghi. Le tradizioni sopravvivono trasformandosi, e se non si fossero trasformate sarebbero finite in un museo. Mi preoccupa semmai che si venda come «antico rito» uno spettacolo che con il rito ha in comune soltanto il ritmo.",
          prompt: "Che cosa preoccupa la studiosa?",
          opts: ["Che si presenti come rito antico uno spettacolo che ne conserva solo il ritmo.", "Che la pizzica non attiri più il pubblico.", "Che le tradizioni si trasformino nel tempo.", "Che i turisti abbandonino il Salento."],
          explain: "Ia tidak keberatan tradisi berubah ('non mi scandalizzo'). Yang ia khawatirkan adalah pertunjukan modern dijual sebagai 'antico rito', padahal yang tersisa hanya iramanya.",
        }),
        mc({
          task: "Ascolto: lezione",
          audio:
            "Alla fine del Cinquecento, a Firenze, un gruppo di intellettuali, musicisti e nobili si riuniva nella casa del conte Giovanni de' Bardi. È la cosiddetta Camerata de' Bardi, e a lei si deve, almeno in parte, la nascita di un genere destinato a una fortuna straordinaria, il melodramma, quello che oggi chiamiamo opera. Il paradosso è che questi signori non volevano inventare nulla. Volevano, al contrario, far rivivere la tragedia greca, che immaginavano interamente cantata. Il loro bersaglio polemico era la polifonia del tempo, in cui più voci intrecciavano melodie diverse, con il risultato, a loro avviso, che le parole del testo diventavano incomprensibili. Proposero allora uno stile nuovo, il recitar cantando: una sola voce, sostenuta da un accompagnamento semplice, che seguisse il ritmo e l'intonazione naturale della parola. Avevano torto sulla tragedia greca, quasi certamente. Ma, come accade spesso nella storia della cultura, un errore di interpretazione del passato si rivelò straordinariamente fecondo per il futuro.",
          prompt: "Che cosa si proponeva la Camerata de' Bardi?",
          opts: ["far rivivere la tragedia greca, che si credeva interamente cantata", "inventare consapevolmente un genere del tutto nuovo", "difendere la polifonia dagli attacchi dei critici", "fondare il primo teatro pubblico di Firenze"],
          explain: "'Il paradosso è che questi signori non volevano inventare nulla': mereka ingin menghidupkan tragedi Yunani yang dibayangkan seluruhnya dinyanyikan.",
        }),
        mc({
          task: "Ascolto: lezione",
          audio:
            "Il loro bersaglio polemico era la polifonia del tempo, in cui più voci intrecciavano melodie diverse, con il risultato, a loro avviso, che le parole del testo diventavano incomprensibili.",
          prompt: "Che cosa rimproveravano alla polifonia del loro tempo?",
          opts: ["Rendeva le parole del testo difficili da capire.", "Era troppo semplice e monotona.", "Usava un numero troppo ridotto di voci.", "Non prevedeva alcun accompagnamento strumentale."],
          explain: "Karena banyak suara menjalin melodi berbeda, 'le parole del testo diventavano incomprensibili'. Itulah sasaran kritik mereka.",
        }),
        mc({
          task: "Ascolto: lezione",
          audio:
            "Proposero allora uno stile nuovo, il recitar cantando: una sola voce, sostenuta da un accompagnamento semplice, che seguisse il ritmo e l'intonazione naturale della parola.",
          prompt: "In che cosa consisteva il «recitar cantando»?",
          opts: ["una sola voce che segue il ritmo e l'intonazione della parola", "un coro che canta senza strumenti", "una recitazione del tutto priva di musica", "più voci che intrecciano melodie diverse"],
          explain: "Satu suara dengan iringan sederhana yang mengikuti ritme dan intonasi alami ucapan. Banyak suara yang berjalin justru ciri polifoni yang mereka tolak.",
        }),
        mc({
          task: "Ascolto: lezione",
          audio:
            "Avevano torto sulla tragedia greca, quasi certamente. Ma, come accade spesso nella storia della cultura, un errore di interpretazione del passato si rivelò straordinariamente fecondo per il futuro.",
          prompt: "Che cosa intende il docente con l'ultima osservazione?",
          opts: ["Un'interpretazione sbagliata del passato diede origine a qualcosa di nuovo e importante.", "La Camerata conosceva perfettamente la tragedia greca.", "Il melodramma ebbe un successo molto limitato.", "Gli errori storici andrebbero sempre corretti."],
          explain: "Mereka hampir pasti salah tentang tragedi Yunani, tetapi kesalahan itu 'si rivelò straordinariamente fecondo': lahirlah opera.",
        }),
      ],
    },
    {
      id: "lettura",
      section: "Comprensione della lettura",
      title: "Membaca: esai dan teks sastra",
      instructions: "Baca teks dengan cermat, lalu pilih jawaban yang paling tepat. Beberapa soal menanyakan maksud tersirat dan nada penulis.",
      minutes: 35,
      questions: [
        ...(
          [
            ["Che cosa indica il termine «antilingua»?", ["una lingua artificiosa che evita le parole concrete con perifrasi e astrazioni", "il gergo usato dai giovani sui social", "un dialetto in via di estinzione", "la lingua dei testi letterari d'avanguardia"], "Antilingua adalah bahasa yang dibuat-buat, penuh perifrasis dan abstraksi, seperti contoh brigadir yang mengubah 'cantina' menjadi 'locale dello scantinato'."],
            ["Che cos'è, secondo lo scrittore citato, il «terrore semantico»?", ["la paura di nominare le cose in modo diretto", "la paura di commettere errori di grammatica", "il timore di usare parole straniere", "la difficoltà di ricordare il significato delle parole"], "'La fuga davanti a ogni parola che abbia di per sé un significato concreto', seolah menyebut sesuatu secara langsung menandakan kurang berpendidikan atau kurang hati-hati."],
            ["In che senso l'antilingua ha «cambiato abiti»?", ["Accanto al burocratese è nato un linguaggio aziendale pieno di anglicismi.", "È scomparsa dai documenti ufficiali.", "Oggi si usa soltanto nei romanzi.", "Si è trasformata in una lingua più semplice."], "Di samping bahasa birokrasi lama kini tumbuh 'un aziendalese infarcito di anglicismi': karyawan tidak dipecat, tetapi organisasinya 'dioptimalkan'."],
            ["Qual è, per l'autore, la funzione comune alle due forme di antilingua?", ["allontanare il lettore dalle cose e dalle responsabilità", "rendere i testi più eleganti e raffinati", "favorire la comunicazione internazionale", "risparmiare tempo nella scrittura"], "Kalimat terakhir: 'Cambiano le parole, non la funzione: allontanare il lettore dalle cose e, con esse, dalle responsabilità.'"],
          ] as [string, string[], string][]
        ).map(([prompt, opts, explain]) =>
          mc({
            task: "Lettura: saggio",
            passage:
              "IL TERRORE SEMANTICO\nA metà degli anni Sessanta uno dei maggiori scrittori italiani del Novecento coniò un termine destinato a una fortuna duratura: «antilingua». Con esso indicava quella lingua artificiosa, gonfia di perifrasi e di astrazioni, con cui il brigadiere di un suo celebre esempio trasformava la semplice deposizione di un testimone, che era sceso in cantina ad accendere la stufa, in un verbale irriconoscibile, dove la cantina diventava un «locale dello scantinato» e la stufa «l'impianto termico». Lo scrittore vi vedeva il sintomo di un vero e proprio terrore semantico: la fuga davanti a ogni parola che abbia di per sé un significato concreto, come se nominare le cose direttamente fosse indizio di scarsa cultura o, peggio, di scarsa prudenza. Sessant'anni dopo, la diagnosi conserva una sorprendente attualità, benché l'antilingua abbia cambiato abiti. Accanto al burocratese tradizionale prospera oggi un aziendalese infarcito di anglicismi, in cui nessuno viene licenziato, ma l'organico viene «ottimizzato», e i problemi diventano «criticità» da «attenzionare». Cambiano le parole, non la funzione: allontanare il lettore dalle cose e, con esse, dalle responsabilità.",
            prompt,
            opts,
            explain,
          }),
        ),
        ...(
          [
            ["Quale paradosso del mestiere di correttore descrive il narratore?", ["Il buon lavoro passa inosservato, mentre gli errori si notano subito.", "Il correttore diventa più famoso degli autori.", "Il correttore lavora poco ma guadagna molto.", "Gli errori nei libri non interessano a nessuno."], "'Se lavorava bene, non se ne accorgeva nessuno; se sbagliava, se ne accorgevano tutti.' Itulah paradoks pekerjaannya."],
            ["Come si comportano i colleghi riguardo all'unico errore sfuggito a Bruni?", ["Glielo ricordano scherzosamente, con affetto.", "Lo hanno fatto licenziare per quell'errore.", "Non ne hanno mai fatto parola.", "Lo accusano pubblicamente di negligenza."], "Kesalahan 'Coniglio' itu 'gli rinfacciavano ancora, affettuosamente, a ogni cena di Natale': diungkit sebagai lelucon penuh sayang."],
            ["Perché Bruni non fa notare l'errore nella dedica?", ["Sceglie di non guastare il gesto affettuoso dei colleghi.", "Non si accorge dell'errore.", "Vuole vendicarsi dei colleghi.", "Pensa che la penna valga poco."], "Ia langsung melihat kesalahan itu ('lo notò subito'), tetapi tersenyum dan berterima kasih. Hadiah perpisahan lebih penting daripada ketepatan ejaan."],
            ["Che cosa suggerisce l'ultima frase del brano?", ["Per la prima volta Bruni antepone la gentilezza alla precisione professionale.", "Bruni ha perso la capacità di riconoscere gli errori.", "Bruni ha sempre lasciato gli errori nei libri.", "Bruni si pente di aver fatto il correttore."], "Itu 'il primo errore della sua vita che avesse deciso di lasciare dov'era': setelah 38 tahun memburu salah ketik, ia memilih kebaikan hati."],
          ] as [string, string[], string][]
        ).map(([prompt, opts, explain]) =>
          mc({
            task: "Lettura: testo letterario",
            passage:
              "Per trentotto anni il signor Bruni aveva corretto le bozze di una casa editrice milanese, e nessuno, in tutto quel tempo, aveva mai letto il suo nome. Era il destino del suo mestiere: se lavorava bene, non se ne accorgeva nessuno; se sbagliava, se ne accorgevano tutti. Aveva salvato centinaia di libri da refusi imbarazzanti, ma ricordava soprattutto l'unico che gli era sfuggito, un «Consiglio» rimasto senza la esse, che in un saggio di storia politica aveva trasformato il presidente del Consiglio in presidente del Coniglio, e che i colleghi gli rinfacciavano ancora, affettuosamente, a ogni cena di Natale. Il giorno della pensione gli regalarono una penna stilografica con una dedica incisa. Conteneva un errore. Bruni lo notò subito, sorrise, ringraziò e non disse nulla. Fu, mi confidò anni dopo, il primo errore della sua vita che avesse deciso di lasciare dov'era.",
            prompt,
            opts,
            explain,
          }),
        ),
      ],
    },
    {
      id: "strutture",
      section: "Analisi delle strutture di comunicazione",
      title: "Struktur, kosakata, dan register",
      instructions: "Pilih bentuk, kata, atau rumusan yang paling tepat. Di level C2, perhatikan juga register dan nuansa makna.",
      minutes: 20,
      questions: [
        mc({ task: "Strutture", prompt: "Sebbene ___ tutta la notte, la mattina dopo si presentò all'esame lucidissimo.", opts: ["avesse studiato", "aveva studiato", "abbia studiato", "studiò"], explain: "'Sebbene' menuntut congiuntivo. Belajar semalaman terjadi sebelum 'si presentò' (passato remoto), jadi congiuntivo trapassato: avesse studiato." }),
        mc({ task: "Strutture", prompt: "Nella stanza regnava un silenzio irreale, come se il tempo ___ improvvisamente.", opts: ["si fosse fermato", "si era fermato", "si sarebbe fermato", "si sia fermato"], explain: "'Come se' selalu diikuti congiuntivo imperfetto atau trapassato. Kalimat utama lampau dan peristiwanya terjadi sebelumnya, jadi 'si fosse fermato'." }),
        mc({ task: "Strutture", prompt: "___ arrivare da lontano, gli andai incontro.", opts: ["Vistolo", "Lo visto", "Avendolo vedendo", "Visto lo"], explain: "Participio assoluto dengan pronomina enklitik: pronomina menempel di belakang participio (vistolo = setelah melihatnya). 'Lo visto' dan 'visto lo' tidak gramatikal." }),
        gap({
          task: "Strutture",
          prompt: "Completi il testo con la forma corretta.",
          text: "Se [0] che saresti venuto, [1] una torta. Peccato che nessuno me l'[2] detto.",
          gaps: [
            ["avessi saputo", "sapessi", "avrei saputo"],
            ["avrei preparato", "avessi preparato", "ebbi preparato"],
            ["abbia", "ha", "avrebbe"],
          ],
          explain: "Pengandaian yang tidak terjadi di masa lalu: se + congiuntivo trapassato (avessi saputo) + condizionale passato (avrei preparato). 'Peccato che' menuntut congiuntivo: me l'abbia detto.",
        }),
        mc({ task: "Lessico", prompt: "Le sue argomentazioni erano così ___ che nessuno riuscì a confutarle.", opts: ["stringenti", "astringenti", "costringenti", "restringenti"], explain: "Argomentazioni stringenti = argumen yang ketat dan meyakinkan. 'Astringente' istilah obat atau kosmetik (mengencangkan); dua kata lain bukan kolokasi yang benar." }),
        mc({ task: "Lessico", prompt: "«Fare il bastian contrario» significa:", opts: ["contraddire sistematicamente gli altri", "difendere sempre i più deboli", "cambiare idea molto spesso", "lavorare senza mai fermarsi"], explain: "Bastian contrario = orang yang selalu membantah, apa pun pendapat orang lain." }),
        mc({ task: "Lessico", prompt: "Il relatore ha ___ la propria tesi con numerosi esempi tratti dalla storia.", opts: ["suffragato", "soffocato", "surrogato", "suffissato"], explain: "Suffragare = mendukung atau memperkuat (suffragare una tesi con prove). Kata lain mirip bunyinya: soffocare = mencekik, surrogare = menggantikan." }),
        mc({ task: "Lessico", prompt: "«Dormire sugli allori» significa:", opts: ["adagiarsi sui successi ottenuti senza più impegnarsi", "dormire all'aperto in campagna", "essere stanchi dopo una vittoria", "festeggiare a lungo un successo"], explain: "Daun salam (alloro) adalah lambang kemenangan. 'Tidur di atas daun salam' berarti berpuas diri dengan keberhasilan lama dan berhenti berusaha." }),
        mc({ task: "Registro", prompt: "Quale frase è adatta a un articolo scientifico?", opts: ["I dati raccolti sembrano indicare una correlazione, che andrà tuttavia verificata su un campione più ampio.", "I dati dicono chiaro e tondo che abbiamo ragione noi.", "Insomma, i numeri parlano da soli, no?", "Questi dati sono una vera bomba!"], explain: "Gaya ilmiah memakai kata yang hati-hati (sembrano indicare), istilah teknis (correlazione, campione), dan mengakui batas penelitian. Pilihan lain bergaya lisan." }),
        mc({ task: "Registro", prompt: "In una lettera si legge: «Codesta Amministrazione è pregata di voler provvedere». A quale amministrazione si riferisce «codesta»?", opts: ["a quella a cui la lettera è indirizzata", "a quella di chi scrive la lettera", "a un'amministrazione estranea a entrambi", "a un'amministrazione appena istituita"], explain: "'Codesto' menunjuk sesuatu yang dekat dengan lawan bicara. Kata ini hampir hilang dari bahasa umum, tetapi masih dipakai dalam surat birokrasi untuk instansi penerima." }),
        mc({ task: "Registro", prompt: "Quale riformulazione rende in registro neutro la frase colloquiale «Il progetto è andato a farsi benedire»?", opts: ["Il progetto è fallito.", "Il progetto è stato benedetto.", "Il progetto è stato presentato in chiesa.", "Il progetto è stato approvato con entusiasmo."], explain: "'Andare a farsi benedire' adalah ungkapan lisan untuk sesuatu yang gagal atau rusak. Padanan netralnya 'è fallito'. Dua pilihan memahami ungkapan itu secara harfiah." }),
      ],
    },
    {
      id: "scritta",
      section: "Produzione scritta",
      title: "Menulis: teks argumentatif dan menulis ulang",
      instructions: "Kerjakan kedua tugas dalam bahasa Italia. Perhatikan panjang teks, register, dan struktur argumen.",
      minutes: 105,
      questions: [
        {
          type: "write",
          task: "Produzione scritta: testo argomentativo",
          prompt: "«Il tempo libero è diventato un'altra forma di lavoro?» Scriva un testo argomentativo sul tema, considerando il ruolo dei social, degli hobby e della cosiddetta ottimizzazione di sé. (circa 300 parole)",
          minWords: 260,
          maxWords: 350,
          minutes: 60,
          checklist: [
            "Pengantar yang mempermasalahkan konsep 'tempo libero'.",
            "Contoh konkret (hobi yang dijadikan sumber uang, aplikasi pelacak, media sosial).",
            "Kontra-argumen yang ditanggapi dengan adil.",
            "Kesimpulan yang orisinal dengan struktur kompleks (congiuntivo, periodo ipotetico, penghubung tingkat lanjut).",
            "Panjang sekitar 300 kata (260–350).",
          ],
          model:
            "Un tempo il tempo libero si definiva per sottrazione: era ciò che restava dopo il lavoro, uno spazio in cui non si doveva rendere conto a nessuno. Oggi questa definizione sembra vacillare. Non che si lavori di più in senso stretto; piuttosto, la logica del lavoro, fatta di obiettivi, misurazioni e risultati, si è infiltrata anche nelle ore che dovrebbero esserne libere.\nGli esempi sono sotto gli occhi di tutti. La corsa del mattino diventa una prestazione da registrare su un'applicazione, con tanto di classifiche e traguardi settimanali. Un hobby come la cucina o la fotografia si trasforma presto in un profilo social da curare, e poi, magari, in una piccola fonte di reddito. Perfino il riposo viene ottimizzato: si misurano le ore di sonno, si pianificano le vacanze per «ricaricare le energie», come se lo scopo ultimo del tempo libero fosse tornare al lavoro più produttivi.\nSi potrebbe obiettare che nessuno è costretto a vivere così, e che molti traggono da queste pratiche una soddisfazione autentica. È vero: misurare i propri progressi può motivare, e trasformare una passione in un mestiere è, per alcuni, una conquista. Il problema non sta nelle singole scelte, ma nella pressione diffusa che le rende quasi obbligatorie, al punto che chi non fa nulla di misurabile rischia di sentirsi in colpa.\nCiò che si perde, in questo processo, è il valore dell'inutile: il piacere di fare qualcosa senza doverlo mostrare, migliorare o monetizzare. Eppure è proprio in quel tempo senza scopo che nascono spesso le idee più originali e i legami più sinceri.\nIn conclusione, ritengo che il tempo libero non sia diventato lavoro, ma rischi di diventarlo nella misura in cui accettiamo di giudicarlo con gli stessi criteri. Difenderlo significa, forse, concedersi di tanto in tanto il lusso di non concludere nulla.",
        },
        {
          type: "write",
          task: "Produzione scritta: riscrittura",
          passage:
            "Post pubblicato su un forum di viaggiatori: «Ieri al museo civico è stato un disastro! Metà delle sale chiuse senza avvisare, e sul sito c'era scritto che era tutto aperto. Abbiamo pagato il biglietto intero, mica pochi soldi, per vedere tre stanze in croce. E all'ingresso nessuno ci ha detto niente, anzi, la tipa alla cassa ci ha pure risposto male quando abbiamo chiesto un rimborso. Mai più!»",
          prompt: "Trasformi lo sfogo in una lettera formale di reclamo indirizzata alla direzione del museo. Mantenga tutte le informazioni, eliminando i tratti colloquiali ed emotivi, e formuli una richiesta precisa. (150–230 parole)",
          minWords: 150,
          maxWords: 230,
          minutes: 45,
          checklist: [
            "Semua fakta tetap ada: sala tertutup, informasi situs yang keliru, tiket penuh, tidak ada pemberitahuan, sikap kasir.",
            "Nada emosional diubah menjadi bahasa resmi (tre stanze in croce → un numero esiguo di sale; la tipa → l'addetta).",
            "Permintaan konkret (pengembalian sebagian, pembaruan situs) dan penutup formal.",
            "Panjang 150–230 kata.",
          ],
          model:
            "Spettabile Direzione del Museo Civico,\nmi permetto di scriverVi in merito alla visita che ho effettuato ieri presso il Vostro museo insieme ai miei familiari.\nAl nostro arrivo abbiamo constatato che circa metà delle sale espositive era chiusa al pubblico, nonostante il sito internet del museo indicasse la piena apertura di tutti gli spazi. Di tale limitazione non siamo stati informati né online né all'ingresso, e abbiamo quindi acquistato il biglietto a tariffa intera, a fronte di un percorso ridotto a un numero esiguo di sale.\nDesidero inoltre segnalare che, quando abbiamo chiesto chiarimenti sulla possibilità di un rimborso, l'addetta alla biglietteria ci ha risposto in modo poco cortese, senza fornirci alcuna indicazione.\nAlla luce di quanto esposto, Vi chiedo cortesemente di valutare il rimborso almeno parziale dei biglietti e di aggiornare con tempestività le informazioni pubblicate sul sito, in modo da evitare ad altri visitatori un disagio analogo. Allego copia dei biglietti acquistati.\nConfidando in un Vostro cortese riscontro, porgo distinti saluti.\nPaola Marchetti",
        },
      ],
    },
    {
      id: "orale",
      section: "Produzione orale",
      title: "Berbicara: presentasi dan diskusi",
      instructions: "Siapkan jawabanmu, lalu bicara dalam bahasa Italia. Rekam dirimu dan bandingkan dengan daftar periksa serta contoh jawaban.",
      minutes: 15,
      questions: [
        {
          type: "speak",
          task: "Produzione orale: esposizione",
          prompt: "Commenti l'affermazione: «Una lingua straniera non si impara: si abita». Che cosa significa, per Lei, «abitare» una lingua come l'italiano? Faccia riferimento alla Sua esperienza.",
          prepSeconds: 120,
          speakSeconds: 300,
          checklist: [
            "Menafsirkan metafora 'abitare' dengan jelas sebelum memberi pendapat.",
            "Contoh pengalaman belajar yang konkret (humor, emosi, bermimpi dalam bahasa Italia).",
            "Struktur kompleks dan kosakata abstrak yang bervariasi.",
            "Kesimpulan yang orisinal.",
          ],
          model:
            "La frase mi colpisce perché mette in discussione l'idea della lingua come materia scolastica, fatta di regole da memorizzare. Imparare una lingua, in questo senso, significa conoscerne la grammatica; abitarla significa sentirsi a casa anche nei suoi angoli meno visibili. … Per me il momento in cui ho cominciato ad abitare l'italiano non è stato quando ho superato un esame, ma quando ho riso per la prima volta a una battuta senza doverla tradurre mentalmente. Oppure quando, arrabbiata, mi sono accorta di imprecare in italiano. … Abitare una lingua significa anche accettarne i rumori di fondo: i modi di dire, le citazioni che tutti riconoscono, il tono con cui si dice «figurati» per essere gentili. Sono cose che nessun manuale spiega fino in fondo. … Naturalmente, come in ogni casa, ci sono stanze in cui entro ancora con timidezza, per esempio il linguaggio burocratico. Ma credo che nessuno, nemmeno un madrelingua, abiti tutte le stanze della propria lingua. … In conclusione, direi che si impara una lingua per comunicare, ma la si abita quando comincia a cambiare il modo in cui pensiamo e sentiamo.",
        },
        {
          type: "speak",
          task: "Produzione orale: discussione",
          prompt: "L'esaminatore sostiene che i grandi eventi internazionali, come le Olimpiadi o le esposizioni universali, lascino alle città più debiti che benefici. Lei ritiene che, se ben gestiti, possano essere un'occasione di sviluppo. Discutete.",
          prepSeconds: 120,
          speakSeconds: 300,
          checklist: [
            "Mengakui contoh kegagalan yang disebut penguji (stadion terbengkalai, utang).",
            "Syarat keberhasilan yang konkret (riuso, trasporti, trasparenza) dengan purché atau a patto che.",
            "Menanggapi keberatan secara langsung dan sopan.",
            "Posisi akhir yang jelas dan bernuansa.",
          ],
          model:
            "Non Le nascondo che gli esempi negativi sono numerosi: stadi costruiti per poche settimane e poi abbandonati, villaggi olimpici mai riutilizzati, bilanci chiusi con debiti che i cittadini hanno pagato per anni. Su questo ha perfettamente ragione. … Ma credo che il problema non sia l'evento in sé, bensì il modo in cui viene progettato. Ci sono città che hanno sfruttato un grande evento per realizzare opere di cui avevano bisogno comunque: una linea della metropolitana, la riqualificazione di un quartiere industriale abbandonato, nuovi parchi pubblici. … Lei dice che quei soldi si sarebbero potuti spendere direttamente per i servizi. In teoria sì, ma nella pratica un grande evento crea una scadenza e un consenso politico che spesso mancano. … Il punto, quindi, è stabilire alcune condizioni: usare il più possibile strutture già esistenti, prevedere fin dall'inizio il riuso di quelle nuove e rendere pubblici tutti i costi. … In conclusione, sarei favorevole a ospitare un grande evento, ma soltanto a patto che il progetto sia pensato per la città che resta, non per le due settimane in cui il mondo la guarda.",
        },
      ],
    },
  ],
};
