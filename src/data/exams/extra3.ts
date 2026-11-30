import type { PracticePart, Question } from "./types";
import { gap, mc } from "./build";

/** Latihan tambahan Goethe-Zertifikat dan DELF/DALF agar minimal 15 soal. */

const rf = (q: { task: string; audio?: string; passage?: string; prompt: string; ok: boolean }): Question => ({
  type: "mc",
  task: q.task,
  audio: q.audio,
  passage: q.passage,
  prompt: q.prompt,
  options: ["Richtig", "Falsch"],
  answer: q.ok ? 0 : 1,
});
const vf = (q: { task: string; audio?: string; passage?: string; prompt: string; ok: boolean }): Question => ({
  type: "mc",
  task: q.task,
  audio: q.audio,
  passage: q.passage,
  prompt: q.prompt,
  options: ["Vrai", "Faux"],
  answer: q.ok ? 0 : 1,
});

export const EXTRA_3: Record<string, PracticePart[]> = {
  /* ---------------------------------------------------------------- Goethe */
  "goethe-a1": [
    {
      id: "noch",
      section: "Hören · Lesen · Schreiben",
      title: "Latihan tambahan",
      instructions: "Dengarkan atau baca, lalu jawab.",
      minutes: 8,
      questions: [
        mc({ task: "Hören Teil 1", audio: "Entschuldigung, wie viel kostet der Kaffee? Zwei Euro fünfzig.", prompt: "Wie viel kostet der Kaffee?", opts: ["2,50 €", "2,15 €", "5,20 €"] }),
        rf({ task: "Hören Teil 2", audio: "Liebe Kunden, unser Supermarkt schließt heute schon um achtzehn Uhr.", prompt: "Der Supermarkt ist heute bis 20 Uhr geöffnet.", ok: false }),
        mc({ task: "Hören Teil 3", audio: "Hallo Tom, hier ist Lisa. Ich komme morgen nicht zum Sport. Ich bin krank. Tschüss!", prompt: "Warum kommt Lisa nicht?", opts: ["Sie ist krank.", "Sie hat keine Zeit.", "Sie arbeitet."] }),
        rf({ task: "Lesen Teil 1", passage: "Hallo Anna, ich bin jetzt in Berlin. Das Wetter ist schön, aber kalt. Morgen besuche ich das Museum. Viele Grüße, Paul", prompt: "Paul ist in Berlin.", ok: true }),
        mc({ task: "Lesen Teil 2", passage: "A) Zimmer frei, 300 €, Zentrum\nB) Zimmer frei, 500 €, mit Garten\nC) Wohnung, 900 €, drei Zimmer", prompt: "Sie suchen ein billiges Zimmer im Zentrum. Welche Anzeige passt?", opts: ["A", "B", "C"] }),
        rf({ task: "Lesen Teil 3", passage: "Praxis Dr. Klein – Montag bis Freitag 8–12 Uhr. Mittwochnachmittag geschlossen.", prompt: "Am Mittwochnachmittag ist die Praxis geschlossen.", ok: true }),
        {
          type: "type",
          task: "Schreiben Teil 1: Formular",
          passage: "Herr Ahmed kommt aus Ägypten und wohnt in Köln, Ringstraße 5. Er ist 34 Jahre alt.",
          prompt: "Isi formulir untuk Herrn Ahmed.",
          display: "Wohnort: ___",
          answer: "Köln",
        },
      ],
    },
  ],
  "goethe-a2": [
    {
      id: "noch",
      section: "Lesen · Hören",
      title: "Latihan tambahan",
      instructions: "Baca atau dengarkan, lalu jawab.",
      minutes: 5,
      questions: [
        mc({ task: "Lesen Teil 4", passage: "Lukas sucht einen Sprachkurs am Wochenende, weil er unter der Woche arbeitet.\nA) Englisch Mo–Fr 18 Uhr\nB) Spanisch Sa 10 Uhr\nC) Französisch Mi 9 Uhr", prompt: "Welcher Kurs passt zu Lukas?", opts: ["B", "A", "C"] }),
        rf({ task: "Hören Teil 1", audio: "Hier noch eine Verkehrsmeldung: Auf der A3 gibt es nach einem Unfall zehn Kilometer Stau.", prompt: "Auf der A3 gibt es einen Stau.", ok: true }),
        mc({ task: "Grammatik", prompt: "Ich habe keine Zeit, ___ ich muss arbeiten.", opts: ["denn", "weil", "dass", "ob"], explain: "denn + posisi kata kerja biasa." }),
      ],
    },
  ],
  "goethe-b1": [
    {
      id: "noch",
      section: "Lesen · Grammatik",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 4,
      questions: [
        gap({
          task: "Lesen Teil 3: Lückentext",
          prompt: "Pilih kata yang tepat.",
          text: "Ich freue mich [0] das Wochenende, [1] wir fahren an die Ostsee.",
          gaps: [
            ["auf", "über", "für", "an"],
            ["denn", "weil", "obwohl", "dass"],
          ],
        }),
        mc({ task: "Grammatik", prompt: "Wenn ich mehr Geld ___, würde ich reisen.", opts: ["hätte", "habe", "hatte", "haben"] }),
      ],
    },
  ],
  "goethe-b2": [
    {
      id: "noch",
      section: "Lesen · Hören",
      title: "Latihan tambahan",
      instructions: "Kerjakan tugas berikut.",
      minutes: 8,
      questions: [
        mc({
          task: "Lesen Teil 5: Regeln",
          passage: "Bibliotheksordnung §4: Ausgeliehene Medien können zweimal online verlängert werden, sofern keine Vormerkung vorliegt. Bei Überschreitung der Leihfrist werden Gebühren erhoben.",
          prompt: "Wann kann man ein Buch nicht verlängern?",
          opts: ["Wenn jemand es vorgemerkt hat.", "Wenn man es online verlängert.", "Wenn man Gebühren bezahlt.", "Wenn die Bibliothek geschlossen ist."],
        }),
        mc({ task: "Grammatik", prompt: "Das Projekt, ___ wir seit Monaten arbeiten, ist fast fertig.", opts: ["an dem", "das", "dem", "woran das"] }),
        mc({ task: "Wortschatz", prompt: "Er hat die Prüfung leider nicht ___.", opts: ["bestanden", "gestanden", "verstanden", "entstanden"] }),
        mc({
          task: "Hören Teil 4: Vortrag",
          audio: "Viele Menschen glauben, Multitasking mache sie effizienter. Studien zeigen jedoch, dass das Gehirn zwischen Aufgaben hin- und herspringt und dabei Zeit und Konzentration verliert.",
          prompt: "Was zeigen die Studien?",
          opts: ["Multitasking kostet Zeit und Konzentration.", "Multitasking macht effizienter.", "Das Gehirn kann zwei Dinge gleichzeitig.", "Pausen sind unnötig."],
        }),
      ],
    },
  ],
  "goethe-c1": [
    {
      id: "noch",
      section: "Lesen · Hören · Wortschatz",
      title: "Latihan tambahan",
      instructions: "Kerjakan tugas berikut.",
      minutes: 10,
      questions: [
        mc({ task: "Wortschatz", prompt: "Die Firma musste aufgrund finanzieller Engpässe Insolvenz ___.", opts: ["anmelden", "anbieten", "anlegen", "anstellen"] }),
        mc({ task: "Wortschatz", prompt: "Die neuen Regeln treten am 1. Januar in ___.", opts: ["Kraft", "Macht", "Stärke", "Gewalt"] }),
        mc({ task: "Grammatik", prompt: "___ der hohen Kosten wurde das Vorhaben fortgesetzt.", opts: ["Trotz", "Wegen", "Statt", "Dank"] }),
        mc({
          task: "Lesen Teil 2",
          passage: "Der Begriff »Nachhaltigkeit« stammt ursprünglich aus der Forstwirtschaft des 18. Jahrhunderts: Man solle nicht mehr Holz schlagen, als nachwachsen kann. Heute wird er so inflationär gebraucht, dass er Gefahr läuft, bedeutungslos zu werden.",
          prompt: "Welche Gefahr sieht der Autor?",
          opts: ["Der Begriff wird zu oft und unpräzise benutzt.", "Es gibt zu wenig Wald.", "Der Begriff ist zu neu.", "Niemand kennt den Ursprung."],
        }),
        mc({
          task: "Hören Teil 2",
          audio: "Moderator: Lohnt sich ein Studium noch? Expertin: Finanziell meist schon, aber der Abstand zu einer guten Berufsausbildung ist kleiner geworden. Entscheidend ist, ob das Fach zu den eigenen Stärken passt.",
          prompt: "Was ist laut Expertin entscheidend?",
          opts: ["Ob das Fach zu den eigenen Stärken passt.", "Das spätere Gehalt.", "Die Dauer des Studiums.", "Der Ruf der Universität."],
        }),
        {
          type: "speak",
          task: "Sprechen Teil 1: Präsentation",
          prompt: "Halten Sie einen kurzen Vortrag zum Thema »Sollten Städte den Autoverkehr in der Innenstadt verbieten?« mit Einleitung, Argumenten, Beispielen und Fazit.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: ["Struktur jelas.", "Argumen dan contoh.", "Fazit.", "Kosakata C1 (zudem, infolgedessen)."],
        },
      ],
    },
  ],
  "goethe-c2": [
    {
      id: "noch",
      section: "Lesen · Wortschatz · Sprechen",
      title: "Latihan tambahan",
      instructions: "Kerjakan tugas berikut.",
      minutes: 12,
      questions: [
        mc({ task: "Redewendung", prompt: "Er nimmt kein Blatt vor den ___.", opts: ["Mund", "Kopf", "Augen", "Tisch"], explain: "kein Blatt vor den Mund nehmen = berbicara terus terang." }),
        mc({ task: "Redewendung", prompt: "Das ist nicht mein ___. (= itu bukan urusan saya)", opts: ["Bier", "Brot", "Wein", "Wasser"], explain: "Das ist nicht mein Bier = itu bukan urusan saya." }),
        mc({ task: "Stil", prompt: "Welches Verb ist am präzisesten? Die Kommission ___ den Antrag ab.", opts: ["lehnte", "machte", "tat", "stellte"] }),
        mc({ task: "Wortschatz", prompt: "Seine Argumentation ist in sich ___: Sie enthält keine Widersprüche.", opts: ["schlüssig", "schlüpfrig", "schlicht", "schläfrig"] }),
        mc({
          task: "Lesen: Textverständnis",
          passage: "Dass Erinnerung kein Archiv, sondern eine fortwährende Rekonstruktion ist, gehört inzwischen zum Allgemeingut der Psychologie. Unbehaglich wird diese Einsicht erst, wenn man sie auf das eigene Gedächtnis anwendet.",
          prompt: "Was meint der Autor mit »unbehaglich«?",
          opts: ["Die Einsicht verunsichert, wenn sie einen selbst betrifft.", "Psychologen lehnen die Theorie ab.", "Archive sind unzuverlässig.", "Erinnerungen sind immer falsch."],
        }),
        mc({ task: "Grammatik", prompt: "___ er auch argumentieren mag, überzeugen wird er niemanden.", opts: ["Wie geschickt", "So geschickt wie", "Obwohl geschickt", "Geschickt dass"] }),
        {
          type: "speak",
          task: "Sprechen: Diskussion",
          prompt: "Diskutieren Sie: »Sollte Kunst politisch sein?« Vertreten Sie eine differenzierte Position mit Beispielen.",
          prepSeconds: 60,
          speakSeconds: 240,
          checklist: ["Posisi bernuansa.", "Contoh konkret.", "Menanggapi argumen lawan.", "Register tinggi."],
        },
      ],
    },
  ],

  /* ---------------------------------------------------------------- DELF/DALF */
  "delf-a1": [
    {
      id: "plus",
      section: "Compréhension · Production",
      title: "Latihan tambahan",
      instructions: "Dengarkan atau baca, lalu jawab.",
      minutes: 10,
      questions: [
        mc({ task: "Compréhension de l'oral", audio: "Bonjour, je voudrais un croissant et un café, s'il vous plaît. Ça fait trois euros.", prompt: "Combien ça coûte ?", opts: ["3 €", "13 €", "30 €"] }),
        mc({ task: "Compréhension de l'oral", audio: "Le train pour Paris part de la voie deux à dix heures quinze.", prompt: "Le train part à quelle heure ?", opts: ["10 h 15", "2 h 10", "10 h 50"] }),
        vf({ task: "Compréhension de l'oral", audio: "Salut Marie, c'est Léa. On se retrouve au cinéma à vingt heures. À ce soir !", prompt: "Léa et Marie vont au restaurant.", ok: false }),
        mc({ task: "Compréhension des écrits", passage: "Boulangerie Martin\nOuvert du mardi au dimanche, 7 h – 19 h\nFermé le lundi", prompt: "Quel jour la boulangerie est fermée ?", opts: ["Le lundi", "Le dimanche", "Le mardi"] }),
        vf({ task: "Compréhension des écrits", passage: "Chère Sophie, je suis à Nice avec ma famille. Il fait beau. Nous allons à la plage tous les jours. Bisous, Julie", prompt: "Julie est en vacances avec sa famille.", ok: true }),
        mc({ task: "Grammaire", prompt: "Je ___ étudiante.", opts: ["suis", "ai", "es", "est"] }),
        mc({ task: "Grammaire", prompt: "Elle ___ deux frères.", opts: ["a", "est", "as", "ont"] }),
        mc({ task: "Vocabulaire", prompt: "« Le matin, je bois un ___. »", opts: ["café", "pain", "fromage", "lit"] }),
        {
          type: "type",
          task: "Production écrite: formulaire",
          passage: "Vous vous appelez Rina Putri. Vous êtes indonésienne et vous habitez à Bandung.",
          prompt: "Remplissez le formulaire.",
          display: "Nationalité : ___",
          answer: "indonésienne",
          accept: ["indonésien", "Indonésienne"],
        },
        {
          type: "speak",
          task: "Production orale: entretien dirigé",
          prompt: "Présentez-vous : nom, âge, nationalité, profession, loisirs.",
          prepSeconds: 30,
          speakSeconds: 60,
          checklist: ["Je m'appelle…", "J'ai … ans.", "Je suis indonésien(ne).", "J'aime…"],
        },
      ],
    },
  ],
  "delf-a2": [
    {
      id: "plus2",
      section: "Compréhension",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 5,
      questions: [
        mc({ task: "Compréhension de l'oral", audio: "Attention, le vol AF 342 pour Rome est retardé d'une heure. Embarquement porte douze.", prompt: "Quelle est la porte d'embarquement ?", opts: ["12", "342", "2", "1"] }),
        mc({ task: "Compréhension des écrits", passage: "Cours de yoga gratuit dans le parc, chaque samedi à 9 h. Apportez votre tapis !", prompt: "Qu'est-ce qu'il faut apporter ?", opts: ["un tapis", "de l'argent", "un ticket", "un ballon"] }),
        mc({ task: "Grammaire", prompt: "Demain, nous ___ au musée.", opts: ["irons", "allons allé", "sommes allés", "allions"] }),
        mc({ task: "Vocabulaire", prompt: "Pour payer, j'utilise ma ___ bancaire.", opts: ["carte", "lettre", "table", "clé"] }),
      ],
    },
  ],
  "delf-b1": [
    {
      id: "plus2",
      section: "Compréhension · Grammaire",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 5,
      questions: [
        mc({ task: "Compréhension des écrits", passage: "Le covoiturage permet de partager les frais de transport et de réduire la pollution, mais il demande de l'organisation et de la ponctualité.", prompt: "Quel inconvénient du covoiturage est mentionné ?", opts: ["Il faut être organisé et ponctuel.", "Il coûte cher.", "Il pollue beaucoup.", "Il est interdit."] }),
        mc({ task: "Grammaire", prompt: "C'est la ville ___ je suis né.", opts: ["où", "que", "qui", "dont"] }),
        mc({ task: "Grammaire", prompt: "Je pense qu'il ___ raison.", opts: ["a", "ait", "aura eu", "avoir"], explain: "Penser que (afirmatif) + indicatif." }),
        mc({ task: "Connecteurs", prompt: "Il pleuvait ; ___, le match a eu lieu.", opts: ["pourtant", "donc", "parce que", "car"] }),
      ],
    },
  ],
  "delf-b2": [
    {
      id: "plus2",
      section: "Compréhension · Langue",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang tepat.",
      minutes: 8,
      questions: [
        mc({
          task: "Compréhension de l'oral",
          audio: "Chroniqueur : On accuse souvent les jeunes de ne plus lire. Pourtant, les ventes de mangas et de romans pour jeunes adultes explosent. Ce qui change, ce n'est pas le goût de lire, mais les genres préférés.",
          prompt: "Selon le chroniqueur, qu'est-ce qui a changé ?",
          opts: ["les genres préférés", "le goût de lire", "le prix des livres", "le nombre de librairies"],
        }),
        mc({ task: "Lexique", prompt: "Le gouvernement a pris des mesures pour ___ le chômage.", opts: ["réduire", "produire", "conduire", "séduire"] }),
        mc({ task: "Grammaire", prompt: "Quoiqu'il ___ beaucoup d'efforts, il n'a pas obtenu le poste.", opts: ["ait fait", "a fait", "avait fait", "fera"] }),
        mc({ task: "Connecteurs", prompt: "Le projet est ambitieux ; ___, il manque de financement.", opts: ["en revanche", "ainsi", "de même", "c'est pourquoi"] }),
        vf({
          task: "Compréhension des écrits",
          passage: "Selon une étude récente, les salariés en télétravail déclarent mieux concilier vie privée et vie professionnelle, mais se sentent plus isolés.",
          prompt: "Selon l'étude, les télétravailleurs se sentent moins isolés.",
          ok: false,
        }),
        {
          type: "speak",
          task: "Production orale: débat",
          prompt: "Document : « Faut-il interdire les téléphones portables à l'école ? » Présentez votre opinion et défendez-la.",
          prepSeconds: 120,
          speakSeconds: 240,
          checklist: ["Problématique.", "Argumen dan contoh.", "Menanggapi bantahan.", "Kesimpulan."],
        },
      ],
    },
  ],
  "dalf-c1": [
    {
      id: "plus2",
      section: "Compréhension · Langue",
      title: "Latihan tambahan",
      instructions: "Kerjakan tugas berikut.",
      minutes: 12,
      questions: [
        mc({ task: "Lexique", prompt: "Cette décision a ___ une vive polémique.", opts: ["suscité", "résolu", "évité", "dissipé"] }),
        mc({ task: "Lexique", prompt: "Il faut ___ les avantages et les inconvénients avant de trancher.", opts: ["peser", "porter", "poser", "passer"] }),
        mc({ task: "Grammaire", prompt: "___ soient les difficultés, nous continuerons.", opts: ["Quelles que", "Quelques", "Quel que", "Quoique"] }),
        mc({ task: "Connecteurs", prompt: "Le texte est bref ; il n'en est pas ___ dense.", opts: ["moins", "plus", "autant", "tant"], explain: "n'en … pas moins = meskipun begitu tetap (pendek, tetapi tetap padat)." }),
        mc({
          task: "Compréhension des écrits",
          passage: "L'économie de l'attention repose sur un paradoxe : plus l'information est abondante, plus l'attention devient rare, et donc précieuse. Les plateformes rivalisent alors moins par la qualité de leurs contenus que par leur capacité à capter notre temps.",
          prompt: "Quel est le paradoxe décrit ?",
          opts: ["L'abondance d'information rend l'attention plus rare.", "Les contenus de qualité sont gratuits.", "L'attention ne vaut rien.", "Les plateformes manquent d'information."],
        }),
        mc({
          task: "Compréhension de l'oral",
          audio: "Conférencière : La ville du quart d'heure n'est pas une utopie. Il s'agit de rapprocher services, commerces et emplois des habitants, afin de réduire les déplacements contraints.",
          prompt: "Quel est l'objectif de la « ville du quart d'heure » ?",
          opts: ["Réduire les déplacements contraints", "Construire plus de routes", "Supprimer les commerces", "Augmenter les loyers"],
        }),
        mc({ task: "Registre", prompt: "Quelle formulation convient à une synthèse ?", opts: ["Les deux documents s'accordent sur…", "Moi, je pense que…", "C'est trop nul que…", "Franchement…"] }),
        {
          type: "write",
          task: "Production écrite: essai (version courte)",
          prompt: "« Le progrès technique rend-il le travail plus humain ? » Rédigez un essai argumenté d'environ 200 mots.",
          minWords: 180,
          maxWords: 240,
          minutes: 35,
          checklist: ["Pengantar dengan problématique.", "Rencana dua bagian.", "Contoh.", "Kesimpulan."],
        },
      ],
    },
  ],
  "dalf-c2": [
    {
      id: "plus2",
      section: "Compréhension · Langue · Production",
      title: "Latihan tambahan",
      instructions: "Kerjakan tugas berikut.",
      minutes: 20,
      questions: [
        mc({ task: "Lexique", prompt: "Son discours, empreint de ___, a ému l'assemblée.", opts: ["gravité", "légèreté", "désinvolture", "frivolité"] }),
        mc({ task: "Lexique", prompt: "« Chercher midi à quatorze heures » signifie :", opts: ["compliquer inutilement les choses", "arriver en retard", "travailler tard", "chercher un emploi"] }),
        mc({ task: "Lexique", prompt: "« Avoir du pain sur la planche » signifie :", opts: ["avoir beaucoup de travail", "être boulanger", "avoir faim", "être riche"] }),
        mc({ task: "Grammaire", prompt: "Pour peu qu'on lui ___ le temps, il réussira.", opts: ["laisse", "laissera", "laissait", "laisser"], explain: "Pour peu que + subjonctif." }),
        mc({ task: "Grammaire", prompt: "N'eût été son courage, il ___ abandonné.", opts: ["aurait", "avait", "a", "aura"], explain: "Bentuk sastra: n'eût été = s'il n'y avait pas eu." }),
        mc({
          task: "Compréhension",
          passage: "La nostalgie n'est pas le regret d'un passé réel, mais celui d'un passé recomposé, épuré de ses aspérités. C'est pourquoi elle renseigne moins sur ce qui fut que sur ce qui nous manque aujourd'hui.",
          prompt: "Selon l'auteur, que révèle la nostalgie ?",
          opts: ["ce qui nous manque aujourd'hui", "la vérité historique", "nos souvenirs exacts", "l'avenir"],
        }),
        mc({ task: "Registre", prompt: "Quel connecteur appartient au registre soutenu ?", opts: ["nonobstant", "en fait", "du coup", "genre"] }),
        mc({ task: "Lexique", prompt: "« Être aux abois » signifie :", opts: ["être dans une situation désespérée", "être très en colère", "aboyer comme un chien", "être en vacances"] }),
        mc({
          task: "Compréhension de l'oral",
          audio: "Philosophe : On croit souvent que la liberté consiste à faire ce que l'on veut. Mais choisir, c'est aussi renoncer ; une liberté sans renoncement n'est qu'une indécision prolongée.",
          prompt: "Selon le philosophe, qu'implique la liberté ?",
          opts: ["accepter de renoncer", "faire tout ce que l'on veut", "ne jamais choisir", "éviter les responsabilités"],
        }),
        {
          type: "write",
          task: "Rédaction: tribune",
          prompt: "Rédigez une tribune (environ 250 mots) pour un quotidien : « Faut-il limiter le tourisme dans les centres historiques ? »",
          minWords: 230,
          maxWords: 320,
          minutes: 40,
          checklist: ["Judul tajam.", "Tesis jelas.", "Argumen bernuansa dan contoh.", "Gaya retoris (questions rhétoriques, anaphore).", "Penutup kuat."],
        },
      ],
    },
  ],
};
