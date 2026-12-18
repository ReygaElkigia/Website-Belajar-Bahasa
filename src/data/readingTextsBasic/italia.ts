/** Teks bacaan A1–B2 bahasa Italia, satu kalimat per baris. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
Ciao! Mi chiamo Budi.
Vengo dall'Indonesia.
Abito a Surabaya.
Sono insegnante.
Adesso studio l'italiano.
Piacere di conoscerla!`,
  lina: `
Oggi è il compleanno di Lina.
Ha sette anni.
Suo fratello maggiore ha dieci anni.
A casa ci sono otto amici.
Mangiano una grande torta.
Lina riceve tre regali.`,
  ani: `
Questa è la mia famiglia.
Mio padre è medico e mia madre è insegnante.
Ho un fratello maggiore e una sorella minore.
Mio fratello è alto, e mia sorella è ancora piccola.
Abbiamo un gatto.
Il nostro gatto si chiama Mochi.
Voglio molto bene alla mia famiglia.`,
  kafe: `
Buongiorno! Che cosa desidera?
Vorrei un caffellatte, per favore.
Caldo o freddo?
Freddo, per favore. Avete dei panini?
Sì, abbiamo panini al cioccolato e panini al formaggio.
Allora prendo un panino al formaggio.
Va bene. Attenda un momento, per favore.
Grazie!`,
  jalan: `
Scusi, dov'è la stazione?
La stazione? Vada sempre dritto fino al semaforo.
Poi giri a destra.
È lontana da qui?
No, sono circa dieci minuti a piedi.
La stazione è accanto a una grande banca.
Grazie mille!
Prego. Stia attento per strada!`,
  pasar: `
Ogni sabato mattina la signora Wati va al mercato.
Compra verdura, frutta e pesce.
Secondo lei, al mercato i pomodori sono più economici che al supermercato.
La signora Wati chiede sempre prima il prezzo.
Se il prezzo è troppo alto, contratta con gentilezza.
Il fruttivendolo è un suo vecchio amico, quindi spesso le regala una mela.
La signora Wati porta una borsa da casa perché non vuole usare i sacchetti di plastica.`,
  festival: `
Sinta, hai programmi per questo fine settimana?
Non ancora. Perché?
C'è un festival musicale a Firenze. Che ne dici di andarci insieme?
Sembra divertente! Ma i biglietti sono cari, vero?
Se li compriamo prima di venerdì, c'è uno sconto del trenta per cento.
Va bene. Prendiamo il treno o l'autobus?
Meglio il treno, perché è più veloce e non restiamo bloccati nel traffico.
D'accordo. Stasera prenoterò io l'alloggio.
Perfetto! Allora i biglietti li compro io.`,
  surat: `
Ciao Tika, come stai?
Sono già tre mesi che vivo a Firenze, e ho voglia di raccontarti un po' di cose.
All'inizio mi sentivo sola perché non avevo ancora amici.
Anche la lingua è più difficile di quanto pensassi.
Ma adesso faccio parte di un club di fotografia, e i membri sono molto simpatici.
Secondo me, il modo migliore per imparare una lingua è parlare con la gente del posto.
A volte mi manca ancora il cibo indonesiano, soprattutto la cucina di mia madre.
Se il mese prossimo hai tempo, vieni a trovarmi!
Ti porterò nei miei posti preferiti.
Un abbraccio forte, Maya.`,
  nenek: `
Quando ero piccola, il nostro villaggio non aveva ancora l'elettricità.
Ogni sera studiavamo alla luce di una lampada a petrolio.
Di solito andavo a scuola a piedi, e ci mettevo un'ora.
Non avevamo la televisione, quindi ascoltavamo spesso le storie del nonno.
Adesso è cambiato tutto.
I miei nipoti vanno a scuola in motorino e studiano con il computer portatile.
Oggi la vita è davvero più facile, ma le persone si riuniscono più raramente.
A volte mi mancano quelle serate tranquille.
Per questo, ogni domenica invito tutta la famiglia a mangiare insieme.`,
  medsos: `
Si dovrebbe vietare l'uso dei social ai ragazzi sotto i sedici anni?
Secondo me, sì. Molti dei miei studenti dormono poco perché stanno al telefono fino a tarda notte.
Capisco la sua preoccupazione, ma il divieto non è la soluzione.
Noi usiamo i social anche per studiare e per comunicare con gli amici.
E allora, che cosa proponi?
La scuola dovrebbe insegnare a usare i social in modo responsabile.
È una buona idea, purché anche i genitori controllino i figli.
Quindi siete d'accordo che l'educazione sia più importante del divieto?
Sì, anche se servono comunque regole chiare.`,
  iklim: `
Quest'estate è stata la più calda registrata a Firenze negli ultimi cinquant'anni.
Secondo gli esperti, una delle cause è la riduzione degli spazi verdi nel centro della città.
Il cemento e l'asfalto assorbono il calore durante il giorno e poi lo rilasciano di notte.
Di conseguenza, in centro la temperatura può essere di alcuni gradi più alta che in periferia.
Per affrontare il problema, il Comune prevede di piantare diecimila alberi in tre anni.
Inoltre, i tetti dei nuovi edifici dovranno obbligatoriamente essere ricoperti di piante o dipinti di bianco.
Una parte dei cittadini ha accolto con favore il progetto, ma c'è anche chi dubita della sua efficacia.
Un negoziante ha dichiarato che i nuovi alberi avrebbero impiegato anni a crescere.
I ricercatori concordano sul fatto che anche piccoli passi possono aiutare, se vengono compiuti con costanza.
Solo nei prossimi anni si vedrà se il progetto avrà funzionato o no.`,
  kerja: `
L'anno scorso un'azienda di software di Firenze ha sperimentato la settimana lavorativa di quattro giorni.
I dipendenti lavoravano otto ore al giorno dal lunedì al giovedì, senza riduzione dello stipendio.
Dopo sei mesi, i risultati hanno sorpreso molte persone.
La produttività non è diminuita, anzi è leggermente aumentata.
Anche il numero di dipendenti in malattia è sceso di quasi un quarto.
Ciononostante, non tutti i dipendenti si sono sentiti avvantaggiati.
Alcuni team dovevano svolgere lo stesso lavoro in meno tempo, per cui si sentivano più sotto pressione.
La direzione ha quindi deciso di lasciare a ogni team la libertà di organizzare i propri orari.
Ora altre aziende della città stanno valutando un sistema simile.
Tuttavia, gli esperti avvertono che questo sistema non è adatto a tutti i tipi di lavoro.`,
};

export default texts;
