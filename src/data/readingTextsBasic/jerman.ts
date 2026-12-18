/** Teks bacaan A1–B2 bahasa Jerman, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
Hallo! Ich heiße Budi.
Ich komme aus Indonesien.
Ich wohne in Surabaya.
Ich bin Lehrer.
Jetzt lerne ich Deutsch.
Freut mich, Sie kennenzulernen!`,
  lina: `
Heute hat Lina Geburtstag.
Sie ist sieben Jahre alt.
Ihr großer Bruder ist zehn Jahre alt.
Acht Freunde sind bei ihr zu Hause.
Sie essen einen großen Kuchen.
Lina bekommt drei Geschenke.`,
  ani: `
Das ist meine Familie.
Mein Vater ist Arzt, und meine Mutter ist Lehrerin.
Ich habe einen älteren Bruder und eine jüngere Schwester.
Mein Bruder ist groß, und meine Schwester ist noch klein.
Wir haben eine Katze.
Unsere Katze heißt Mochi.
Ich habe meine Familie lieb.`,
  kafe: `
Guten Tag! Was darf es sein?
Ich hätte gern einen Milchkaffee, bitte.
Heiß oder kalt?
Kalt, bitte. Haben Sie auch Brötchen?
Ja, wir haben Schokobrötchen und Käsebrötchen.
Dann nehme ich ein Käsebrötchen.
Gern. Einen Moment, bitte.
Danke schön!`,
  jalan: `
Entschuldigung, wo ist denn der Bahnhof?
Zum Bahnhof? Gehen Sie einfach geradeaus bis zur Ampel.
Dann biegen Sie rechts ab.
Ist es weit von hier?
Nein, ungefähr zehn Minuten zu Fuß.
Der Bahnhof ist neben einer großen Bank.
Vielen Dank!
Bitte schön. Kommen Sie gut an!`,
  pasar: `
Jeden Samstagmorgen geht Frau Wati auf den Markt.
Sie kauft Gemüse, Obst und Fisch.
Sie findet, dass Tomaten auf dem Markt billiger sind als im Supermarkt.
Frau Wati fragt immer zuerst nach dem Preis.
Wenn der Preis zu hoch ist, handelt sie ihn höflich herunter.
Der Obsthändler ist ein alter Freund von ihr, deshalb bekommt sie oft einen Apfel geschenkt.
Frau Wati bringt ihre eigene Tasche mit, weil sie keine Plastiktüten benutzen will.`,
  festival: `
Sinta, hast du dieses Wochenende schon etwas vor?
Noch nicht. Warum?
In München gibt es ein Musikfestival. Wie wäre es, wenn wir zusammen hingehen?
Klingt toll! Aber die Tickets sind teuer, oder?
Wenn wir sie vor Freitag kaufen, bekommen wir dreißig Prozent Rabatt.
Okay. Fahren wir mit dem Zug oder mit dem Bus?
Lieber mit dem Zug, weil er schneller ist und nicht im Stau steht.
Einverstanden. Ich werde heute Abend eine Unterkunft buchen.
Super! Dann kaufe ich die Tickets.`,
  surat: `
Hallo Tika, wie geht es dir?
Ich wohne jetzt schon seit drei Monaten in München und möchte dir davon erzählen.
Am Anfang war ich einsam, weil ich noch keine Freunde hatte.
Die Sprache war auch schwieriger, als ich gedacht hatte.
Aber inzwischen bin ich in einen Fotoclub eingetreten, und die Mitglieder sind total nett.
Meiner Meinung nach lernt man eine Sprache am besten, wenn man mit Leuten von hier spricht.
Manchmal vermisse ich noch das indonesische Essen, vor allem das Essen meiner Mutter.
Wenn du nächsten Monat Zeit hast, komm mich doch besuchen!
Ich werde dir meine Lieblingsorte zeigen.
Liebe Grüße, deine Maya.`,
  nenek: `
Als ich klein war, hatte unser Dorf noch keinen Strom.
Jeden Abend haben wir beim Licht einer Öllampe gelernt.
Ich bin damals jeden Tag eine Stunde zu Fuß zur Schule gegangen.
Wir hatten keinen Fernseher, deshalb haben wir oft den Geschichten meines Großvaters zugehört.
Heute hat sich alles verändert.
Meine Enkelkinder fahren mit dem Motorrad zur Schule und lernen am Laptop.
Das Leben ist heute zwar einfacher, aber die Menschen kommen seltener zusammen.
Manchmal vermisse ich diese ruhigen Abende.
Deshalb lade ich jeden Sonntag die ganze Familie zum gemeinsamen Essen ein.`,
  medsos: `
Sollte Jugendlichen unter sechzehn Jahren die Nutzung sozialer Medien verboten werden?
Meiner Meinung nach ja. Viele meiner Schüler schlafen zu wenig, weil sie bis spät in die Nacht am Handy sind.
Ich verstehe Ihre Sorge, aber ein Verbot ist nicht die Lösung.
Wir nutzen soziale Medien auch zum Lernen und um mit Freunden in Kontakt zu bleiben.
Und was schlägst du vor?
Die Schulen sollten beibringen, wie man soziale Medien verantwortungsvoll nutzt.
Das ist eine gute Idee, vorausgesetzt, die Eltern passen auch mit auf.
Sind sich also beide Seiten einig, dass Bildung wichtiger ist als ein Verbot?
Ja, wobei klare Regeln trotzdem nötig sind.`,
  iklim: `
In München wurde in diesem Jahr der heißeste Sommer seit fünfzig Jahren gemessen.
Experten zufolge ist eine der Ursachen der Rückgang von Grünflächen in der Innenstadt.
Beton und Asphalt speichern tagsüber Wärme und geben sie nachts wieder ab.
Dadurch kann die Temperatur in der Innenstadt um mehrere Grad höher sein als am Stadtrand.
Um das Problem zu bekämpfen, plant die Stadt, innerhalb von drei Jahren zehntausend Bäume zu pflanzen.
Außerdem müssen die Dächer neuer Gebäude künftig mit Pflanzen bedeckt oder weiß gestrichen werden.
Einige Bewohner begrüßen den Plan, andere bezweifeln jedoch, dass er etwas bringt.
Ein Ladenbesitzer sagte, es dauere Jahre, bis neue Bäume groß genug seien.
Forscher sind sich einig, dass auch kleine Schritte helfen können, wenn sie konsequent umgesetzt werden.
Ob der Plan Erfolg hat, wird sich erst in den nächsten Jahren zeigen.`,
  kerja: `
Letztes Jahr testete ein Softwareunternehmen in München die Vier-Tage-Woche.
Die Beschäftigten arbeiteten von Montag bis Donnerstag acht Stunden am Tag, ohne Gehaltskürzung.
Nach sechs Monaten überraschten die Ergebnisse viele.
Die Produktivität sank nicht, sondern stieg sogar leicht an.
Auch die Zahl der Beschäftigten, die sich krankmeldeten, ging um fast ein Viertel zurück.
Dennoch hatten nicht alle Beschäftigten das Gefühl, davon zu profitieren.
Einige Teams mussten dieselbe Arbeit in kürzerer Zeit erledigen, sodass sie sich stärker unter Druck fühlten.
Die Geschäftsführung beschloss daraufhin, dass jedes Team seinen Zeitplan selbst festlegen darf.
Inzwischen erwägen auch andere Firmen in der Stadt ein ähnliches Modell.
Experten warnen jedoch, dass sich dieses Modell nicht für jede Art von Arbeit eignet.`,
};

export default texts;
