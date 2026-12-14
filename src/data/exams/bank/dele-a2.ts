import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELE A2: 9 soal per tarea objektif (3 per tahap), 6 soal per tarea
 * menulis, dan 6 soal per tarea lisan, bertahap dari Dasar ke Mahir (semuanya
 * tetap level A2). Semua soal ditulis tim Tutur meniru jenis tugas resmi
 * Instituto Cervantes, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const L1 = "Lectura Tarea 1";
const L2 = "Lectura Tarea 2";
const L3 = "Lectura Tarea 3";
const L4 = "Lectura Tarea 4";
const A1 = "Auditiva Tarea 1";
const A2 = "Auditiva Tarea 2";
const A3 = "Auditiva Tarea 3";
const A4 = "Auditiva Tarea 4";
const A5 = "Auditiva Tarea 5";
const E1 = "Escritura Tarea 1";
const E2 = "Escritura Tarea 2";
const O1 = "Oral Tarea 1";
const O2 = "Oral Tarea 2";
const O3 = "Oral Tarea 3";
const O4 = "Oral Tarea 4";

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Pilihan ganda dengan urutan opsi tetap (huruf teks, daftar pernyataan). */
const pick = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], answer: number, explain: string): Question => ({
  type: "mc",
  task,
  level,
  ...ctx,
  prompt,
  options: [...options],
  answer,
  explain,
});

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// =====================================================================
// Comprensión de lectura
// =====================================================================

// ---------- Tarea 1: correo personal, pilihan ganda ----------

const MAIL_1 =
  "Hola, Lucía:\n¿Qué tal estás? Te escribo desde Málaga. Llegué aquí hace dos semanas para hacer un curso de español. Vivo con una familia muy simpática: Carmen, Antonio y sus dos hijos. La casa está un poco lejos de la escuela, por eso voy en autobús todos los días. Las clases son por la mañana y por la tarde visito la ciudad con mis compañeros. Ayer fuimos al museo Picasso y después comimos pescado en la playa. ¡Me encantó!\nEl próximo sábado voy a ir a Granada en tren. ¿Quieres venir conmigo?\nUn abrazo,\nAyu";

const MAIL_2 =
  "Asunto: ¡Nuevo trabajo!\n\nQuerido Marcos:\nPerdona por no escribirte antes, pero estas semanas han sido muy intensas. Como sabes, en enero dejé la tienda de mi tío y empecé a trabajar en una agencia de viajes. Al principio fue difícil porque no conocía a nadie y tenía que aprender muchas cosas nuevas. Ahora estoy muy contenta: mis compañeros son muy amables y el horario es mejor que antes, porque ya no trabajo los sábados. Lo malo es que la oficina está más lejos de mi casa y tengo que levantarme a las seis.\nEn mayo la agencia me va a enviar a Lisboa para conocer unos hoteles. ¿Tú no tienes un amigo allí? Si me das su teléfono, lo llamo.\nBesos,\nElena";

const MAIL_3 =
  "Asunto: Por fin en el piso nuevo\n\nHola, Raquel:\n¡Ya estamos en el piso nuevo! La mudanza fue un desastre: el camión llegó tres horas tarde, llovió toda la tarde y una caja con platos se cayó por la escalera. Pero ahora, después de una semana, todo está en su sitio y estamos muy contentos.\nEl piso es más pequeño que el anterior, pero tiene una terraza enorme y desde allí se ve el mar. Además, el barrio es más tranquilo y los niños pueden ir solos al colegio, que está a cinco minutos. Antes Jorge tenía que llevarlos en coche todos los días y siempre llegaba tarde al trabajo.\nLa única pena es que ahora estamos lejos de vosotros. Por eso queremos hacer una pequeña comida el día 20 para enseñaros la casa. Yo voy a cocinar, así que no traigáis nada, solo a vuestros hijos.\nUn beso muy fuerte,\nPilar";

const lectura1: Question[] = [
  ...choose(L1, 1, { passage: MAIL_1 }, [
    ["¿Por qué está Ayu en Málaga?", ["Para estudiar español.", "Para trabajar con una familia.", "Para visitar a unos amigos."], "«Llegué aquí… para hacer un curso de español.» Ia tinggal bersama keluarga, bukan bekerja untuk mereka."],
    ["¿Cómo va Ayu a la escuela?", ["En autobús.", "Andando.", "En tren."], "Rumahnya agak jauh, jadi ia naik bus setiap hari. Kereta (tren) untuk pergi ke Granada hari Sabtu."],
    ["¿Qué hizo Ayu ayer?", ["Visitó un museo y comió en la playa.", "Fue a Granada en tren.", "Comió en casa con la familia."], "«Ayer fuimos al museo Picasso y después comimos pescado en la playa.» Ke Granada baru rencana Sabtu depan (voy a ir)."],
  ]),
  ...choose(L1, 2, { passage: MAIL_2 }, [
    ["¿Dónde trabajaba Elena antes de enero?", ["En la tienda de su tío.", "En una agencia de viajes.", "En un hotel de Lisboa."], "«En enero dejé la tienda de mi tío»: sebelum Januari ia bekerja di toko pamannya; agen perjalanan adalah pekerjaan barunya."],
    ["¿Qué es mejor ahora en el trabajo de Elena?", ["Que no trabaja los sábados.", "Que la oficina está cerca de su casa.", "Que empieza a trabajar más tarde."], "Jam kerjanya lebih baik «porque ya no trabajo los sábados». Kantornya justru lebih jauh dan ia harus bangun jam enam."],
    ["¿Qué le pide Elena a Marcos?", ["El teléfono de un amigo.", "Que viaje con ella a Lisboa.", "Que le busque un hotel en Lisboa."], "«Si me das su teléfono, lo llamo»: Elena meminta nomor telepon teman Marcos di Lisboa."],
  ]),
  ...choose(L1, 3, { passage: MAIL_3 }, [
    ["¿Qué pasó el día de la mudanza?", ["Se cayó una caja con platos.", "El camión llegó muy temprano.", "Hizo muy buen tiempo."], "Truknya terlambat tiga jam (bukan terlalu pagi), hujan sepanjang sore, dan satu kardus piring jatuh di tangga."],
    ["¿Qué ventaja tiene el piso nuevo?", ["Los niños pueden ir al colegio sin sus padres.", "Es más grande que el anterior.", "Está más cerca del trabajo de Jorge."], "Sekolahnya lima menit dan anak-anak bisa berangkat sendiri (solos). Flatnya lebih kecil; jarak ke kantor Jorge tidak disebut."],
    ["¿Para qué escribe Pilar a Raquel?", ["Para invitarla a conocer la casa nueva.", "Para pedirle ayuda con la mudanza.", "Para pedirle que lleve comida."], "Pilar mengadakan acara makan tanggal 20 «para enseñaros la casa» dan meminta mereka tidak membawa apa-apa."],
  ]),
];

// ---------- Tarea 2: teks pendek (iklan, pengumuman, pesan) ----------

const lectura2: Question[] = [
  ...choose(L2, 1, { passage: "FARMACIA SAN JUAN\nEste mes abrimos de lunes a viernes, de 9:00 a 14:00 y de 17:00 a 20:30. Sábados, solo por la mañana." }, [
    ["¿Cuándo está cerrada la farmacia?", ["El sábado por la tarde.", "El lunes por la mañana.", "El viernes por la tarde."], "Hari Sabtu hanya buka pagi (solo por la mañana), jadi Sabtu sore tutup. Senin–Jumat buka pagi dan sore."],
  ]),
  ...choose(L2, 1, { passage: "Pablo:\nHe ido al supermercado. Vuelvo en media hora. Si llama tu madre, dile que la llamo esta noche.\nAna" }, [
    ["¿Qué tiene que hacer Pablo si llama su madre?", ["Decirle que Ana la va a llamar por la noche.", "Ir al supermercado.", "Llamar a Ana al móvil."], "«Dile que la llamo esta noche»: Pablo cukup menyampaikan bahwa Ana akan menelepon malam ini."],
  ]),
  ...choose(L2, 1, { passage: "GIMNASIO OLÍMPICO\nOferta de verano: si te apuntas en junio, no pagas la matrícula. Clases de natación incluidas en el precio." }, [
    ["¿Qué ventaja hay si una persona se apunta en junio?", ["No paga la matrícula.", "Recibe ropa de deporte gratis.", "Puede ir al gimnasio toda la noche."], "Mendaftar di bulan Juni berarti tidak membayar biaya pendaftaran (matrícula)."],
  ]),
  ...choose(L2, 2, { passage: "AVISO A LOS VECINOS\nEl martes 12, de 10:00 a 13:00, no habrá agua en el edificio por obras. Les recomendamos guardar agua el día anterior. Disculpen las molestias.\nLa administración" }, [
    ["¿Qué recomienda la administración?", ["Guardar agua el lunes.", "Salir del edificio el martes.", "Hacer obras en casa."], "Air mati Selasa tanggal 12; «el día anterior» = sehari sebelumnya, yaitu Senin."],
  ]),
  ...choose(L2, 2, { passage: "Se busca persona para cuidar a dos niños (6 y 9 años) de lunes a jueves, de 16:00 a 19:00. Hay que recogerlos en el colegio y ayudarlos con los deberes. Imprescindible tener experiencia. Tel. 655 102 340" }, [
    ["¿Qué tiene que hacer la persona?", ["Ayudar a los niños con las tareas del colegio.", "Preparar la cena para los niños.", "Trabajar también los fines de semana."], "Tugasnya menjemput anak di sekolah dan membantu PR (deberes). Kerjanya Senin–Kamis saja; memasak tidak disebut."],
  ]),
  ...choose(L2, 2, { passage: "Hola, Sergio:\nAl final no puedo ir contigo al concierto del viernes porque tengo que viajar a Bilbao por trabajo. ¿Por qué no se lo dices a Luis? Le encanta ese grupo y la entrada ya está pagada.\nMarta" }, [
    ["¿Qué propone Marta?", ["Que Sergio vaya al concierto con Luis.", "Que Sergio viaje con ella a Bilbao.", "Que Sergio le devuelva el dinero de la entrada."], "«¿Por qué no se lo dices a Luis?»: Marta mengusulkan tiketnya dipakai Luis. Tiket sudah dibayar dan Marta tidak minta uang kembali."],
  ]),
  ...choose(L2, 3, { passage: "MUSEO DE ARTE MODERNO\nEntrada general: 8 €. Estudiantes y mayores de 65 años: 4 €.\nLos domingos por la tarde la entrada es gratuita para todos, excepto para la exposición temporal de fotografía (3 €)." }, [
    ["Un estudiante quiere ver la exposición de fotografía un domingo por la tarde. ¿Cuánto paga?", ["3 €", "4 €", "Nada."], "Minggu sore masuk gratis untuk semua, KECUALI pameran foto sementara yang tetap 3 €."],
  ]),
  ...choose(L2, 3, { passage: "BIBLIOTECA CENTRAL\nDesde el 1 de septiembre, para llevarse libros a casa es necesario tener el nuevo carné de la biblioteca. El carné antiguo sirve hasta el 31 de diciembre, pero solo para usar los ordenadores. El nuevo carné es gratuito y se pide en la recepción con una foto." }, [
    ["En octubre, una persona solo tiene el carné antiguo. ¿Qué puede hacer?", ["Usar los ordenadores, pero no llevarse libros.", "Llevarse libros hasta diciembre.", "Comprar el nuevo carné en la recepción."], "Kartu lama berlaku sampai 31 Desember hanya untuk komputer. Meminjam buku perlu kartu baru, yang gratis (tidak dibeli)."],
  ]),
  ...choose(L2, 3, { passage: "Cambio clases de guitarra por clases de inglés. Soy profesor de música y el mes que viene me voy a vivir a Londres, así que necesito mejorar mi inglés rápidamente. Prefiero quedar por las tardes, porque por las mañanas trabajo en un colegio. Llamad a Juan al 634 228 190." }, [
    ["¿Por qué quiere aprender inglés Juan?", ["Porque va a vivir en otro país.", "Porque quiere trabajar en un colegio.", "Porque quiere ser profesor de inglés."], "Bulan depan ia pindah ke London. Ia sudah bekerja di sekolah sebagai guru musik."],
  ]),
];

// ---------- Tarea 3: tiga teks A/B/C, mencocokkan pernyataan ----------

const RESTAURANTES =
  "A. RESTAURANTE EL PUERTO\nPescado y marisco fresco junto al mar. Terraza con vistas. Abierto de martes a domingo. Precio medio: 30 €.\n\nB. BAR LA ESQUINA\nTapas y bocadillos a buen precio. Partidos de fútbol en pantalla grande. Abierto todos los días hasta la una de la madrugada.\n\nC. LA HUERTA\nComida vegetariana con productos de nuestro huerto. Menú del día: 12 €. Zona de juegos para niños. Cerrado los lunes.";
const REST_OPTS = ["A. El Puerto", "B. La Esquina", "C. La Huerta"];

const VACACIONES =
  "A. NURIA\nEl verano pasado fui a Asturias con mis padres. Alquilamos una casa en un pueblo pequeño. Llovió casi todos los días, pero no me importó: comimos muy bien y caminamos mucho por la montaña.\n\nB. ÓSCAR\nEn agosto viajé solo a Italia. Visité Roma y Florencia en diez días. Fui en tren de una ciudad a otra y dormí en albergues. Lo mejor fue conocer a gente de muchos países.\n\nC. TERESA\nEstas vacaciones me quedé en mi ciudad porque tenía que estudiar para un examen. Por las mañanas estudiaba en la biblioteca y por las tardes iba a la piscina con mis amigas.";
const VAC_OPTS = ["A. Nuria", "B. Óscar", "C. Teresa"];

const CURSOS =
  "A. CURSO DE FOTOGRAFÍA\nPara principiantes. Ocho sesiones los sábados por la mañana. Es necesario traer cámara propia; no sirve el móvil. Al final del curso hacemos una exposición abierta al público con las mejores fotos.\n\nB. TALLER DE COCINA INTERNACIONAL\nCada semana, un país diferente. Martes y jueves, de 19:00 a 21:00. Todos los ingredientes están incluidos en el precio. Después de cocinar, cenamos juntos lo que hemos preparado.\n\nC. CURSO DE INFORMÁTICA PARA MAYORES\nAprende a usar el correo electrónico, a hacer videollamadas y a comprar por internet. Grupos pequeños de seis personas. Prestamos ordenadores a quien no tiene.";
const CURSO_OPTS = ["A. Fotografía", "B. Cocina", "C. Informática"];

const MATCH = "¿A qué texto corresponde esta frase?";

const lectura3: Question[] = [
  pick(L3, 1, { passage: RESTAURANTES }, `${MATCH} «En este lugar se puede ver el fútbol.»`, REST_OPTS, 1, "B: «Partidos de fútbol en pantalla grande»."),
  pick(L3, 1, { passage: RESTAURANTES }, `${MATCH} «Es una buena opción para una familia con niños pequeños.»`, REST_OPTS, 2, "C: ada area bermain anak (zona de juegos para niños)."),
  pick(L3, 1, { passage: RESTAURANTES }, `${MATCH} «Aquí se puede comer cerca del mar.»`, REST_OPTS, 0, "A: «junto al mar» dan teras dengan pemandangan."),
  pick(L3, 2, { passage: VACACIONES }, `${MATCH} «No salió de su ciudad en vacaciones.»`, VAC_OPTS, 2, "Teresa: «me quedé en mi ciudad» karena harus belajar untuk ujian."),
  pick(L3, 2, { passage: VACACIONES }, `${MATCH} «Conoció a personas de otros países.»`, VAC_OPTS, 1, "Óscar: «Lo mejor fue conocer a gente de muchos países»."),
  pick(L3, 2, { passage: VACACIONES }, `${MATCH} «No tuvo buen tiempo durante el viaje.»`, VAC_OPTS, 0, "Nuria: «Llovió casi todos los días». Teresa tidak bepergian."),
  pick(L3, 3, { passage: CURSOS }, `${MATCH} «Otras personas pueden ver el trabajo de los alumnos.»`, CURSO_OPTS, 0, "A: di akhir kursus ada pameran foto terbuka untuk umum (abierta al público)."),
  pick(L3, 3, { passage: CURSOS }, `${MATCH} «Los participantes comen juntos al final de cada clase.»`, CURSO_OPTS, 1, "B: «Después de cocinar, cenamos juntos lo que hemos preparado»."),
  pick(L3, 3, { passage: CURSOS }, `${MATCH} «Es útil para hablar con los nietos que viven lejos.»`, CURSO_OPTS, 2, "C: kursus untuk lansia (mayores) yang mengajarkan videollamadas, berguna untuk bicara dengan cucu yang jauh."),
];

// ---------- Tarea 4: mencocokkan orang dengan iklan ----------

const EMPLEOS =
  "A. Se busca dependiente/a para tienda de ropa. Horario de mañana. Imprescindible hablar inglés.\nB. Restaurante italiano necesita cocinero con experiencia. Trabajo de noche y fines de semana.\nC. Se buscan monitores para campamento de verano con niños de 8 a 12 años. Julio y agosto, en la montaña.\nD. Academia busca profesor de matemáticas para clases por la tarde. Dos horas al día.\nE. Empresa de mensajería necesita repartidores con carné de conducir y coche propio.\nF. Hotel de playa busca recepcionista que hable alemán. Contrato de seis meses.";

const EXCURSIONES =
  "A. Excursión de un día a Toledo en autobús. Salida a las 8:00, vuelta a las 20:00. Comida incluida. 45 €.\nB. Fin de semana en la playa de Cádiz. Dos noches en hotel con desayuno. Viaje en tren. 180 €.\nC. Ruta en bicicleta por el río. Tres horas por la mañana. Bicicleta y casco incluidos. Para todas las edades. 15 €.\nD. Visita nocturna al casco antiguo de Madrid con guía. Historias y leyendas de la ciudad. 12 €.\nE. Curso de surf de cinco días en Cantabria. Alojamiento en albergue. Solo mayores de 16 años. 250 €.\nF. Visita a una bodega de La Rioja con cata de vinos. Salida en autobús desde Logroño. No se admiten menores de 18 años. 30 €.";

const MUSICA =
  "A. Clases particulares de piano en su casa. Profesora con veinte años de experiencia. Solo de lunes a viernes.\nB. Escuela de música Allegro. Clases de guitarra y piano en grupo, también los sábados. Le prestamos el instrumento durante el primer mes.\nC. El coro municipal busca nuevas voces. No es necesario saber leer música. Ensayos los miércoles por la noche. Gratuito.\nD. Tienda de instrumentos de segunda mano. Compramos y vendemos guitarras, pianos y violines en buen estado.\nE. Concierto de piano en el Auditorio. Sábado 15, a las 20:00. Entradas desde 10 €.\nF. Grupo de rock busca guitarrista. Tocamos los viernes en bares de la ciudad. Imprescindible tener guitarra eléctrica propia.";

const ADS_PROMPT = "¿Qué anuncio es el más adecuado para esta persona?";

const lectura4: Question[] = [
  pick(L4, 1, { passage: EMPLEOS }, `A Laura le encantan los niños y quiere trabajar en verano fuera de la ciudad. ${ADS_PROMPT}`, LETTERS, 2, "C: perkemahan musim panas dengan anak-anak, di pegunungan (di luar kota)."),
  pick(L4, 1, { passage: EMPLEOS }, `Peter es alemán y quiere trabajar cerca del mar. ${ADS_PROMPT}`, LETTERS, 5, "F: hotel di pantai mencari resepsionis yang bisa bahasa Jerman."),
  pick(L4, 1, { passage: EMPLEOS }, `David tiene clases en la universidad por las mañanas y es muy bueno con los números. ${ADS_PROMPT}`, LETTERS, 3, "D: guru matematika untuk kelas sore, cocok karena pagi David kuliah."),
  pick(L4, 2, { passage: EXCURSIONES }, `Marisa vive en Madrid. Trabaja todo el día, pero tiene libres las noches y quiere conocer mejor su ciudad. ${ADS_PROMPT}`, LETTERS, 3, "D: tur malam (nocturna) di kota tua Madrid."),
  pick(L4, 2, { passage: EXCURSIONES }, `La familia Gómez quiere hacer deporte una mañana con sus hijos de 7 y 10 años. ${ADS_PROMPT}`, LETTERS, 2, "C: bersepeda tiga jam di pagi hari, untuk segala usia. Surf (E) hanya untuk usia di atas 16 tahun."),
  pick(L4, 2, { passage: EXCURSIONES }, `Iván quiere pasar dos noches junto al mar, pero no le gusta conducir. ${ADS_PROMPT}`, LETTERS, 1, "B: dua malam di pantai Cádiz dan perjalanan naik kereta. Surf (E) lima hari."),
  pick(L4, 3, { passage: MUSICA }, `Alberto quiere aprender a tocar un instrumento con otras personas. Solo tiene tiempo los fines de semana y todavía no sabe si comprarse uno. ${ADS_PROMPT}`, LETTERS, 1, "B: kelas berkelompok, ada hari Sabtu, dan alat musik dipinjamkan bulan pertama. A hanya hari kerja dan privat."),
  pick(L4, 3, { passage: MUSICA }, `A Rosa le gusta mucho cantar, pero nunca estudió música y ahora no puede gastar dinero. ${ADS_PROMPT}`, LETTERS, 2, "C: paduan suara gratis dan tidak perlu bisa membaca not."),
  pick(L4, 3, { passage: MUSICA }, `Los hijos de Carmen ya no tocan el piano y ella quiere ganar algo de dinero con él. ${ADS_PROMPT}`, LETTERS, 3, "D: toko barang bekas yang membeli piano (compramos). Carmen bisa menjual pianonya."),
];

// =====================================================================
// Comprensión auditiva
// =====================================================================

// ---------- Tarea 1: dialog pendek ----------

const auditiva1: Question[] = [
  ...choose(A1, 1, { audio: "Mujer: ¿Qué te pasa? Tienes mala cara. Hombre: Ayer comí demasiado en la fiesta y hoy me duele el estómago. Mujer: Pues hoy, solo sopa y agua." }, [
    ["¿Qué le pasa al hombre?", ["Le duele el estómago.", "Le duele la cabeza.", "Tiene fiebre."], "«Hoy me duele el estómago» karena kemarin makan terlalu banyak."],
  ]),
  ...choose(A1, 1, { audio: "Hombre: ¿Cómo fuiste ayer a la playa? ¿En coche? Mujer: No, mi coche está en el taller. Fuimos en autobús, pero tardamos casi dos horas." }, [
    ["¿Cómo fue la mujer a la playa?", ["En autobús.", "En coche.", "En tren."], "Mobilnya di bengkel (taller), jadi mereka naik bus."],
  ]),
  ...choose(A1, 1, { audio: "Mujer: ¿Qué le compramos a papá para su cumpleaños? Hombre: ¿Una corbata? Mujer: No, ya tiene muchas. Mejor un libro de cocina, ahora le encanta cocinar. Hombre: Vale, buena idea." }, [
    ["¿Qué van a regalar a su padre?", ["Un libro de cocina.", "Una corbata.", "Una cena en un restaurante."], "Dasi ditolak karena ayah sudah punya banyak; mereka sepakat membeli buku masak."],
  ]),
  ...choose(A1, 2, { audio: "Hombre: Buenos días, quería reservar una mesa para el sábado. Mujer: ¿Para cuántas personas? Hombre: Para seis. Bueno, no, perdone, mi hermano no puede venir. Para cinco. Mujer: Muy bien. ¿A qué hora? Hombre: A las nueve y media." }, [
    ["¿Para cuántas personas es la reserva?", ["Cinco.", "Seis.", "Nueve."], "Awalnya enam, lalu dikoreksi menjadi lima karena saudaranya tidak bisa datang. Sembilan adalah jamnya."],
  ]),
  ...choose(A1, 2, { audio: "Mujer: ¿Sabes dónde están las llaves del coche? No las encuentro. Hombre: ¿No las dejaste en el bolso? Mujer: No, ya he mirado. Hombre: Ah, espera, las tengo yo en el bolsillo de la chaqueta. Lo siento." }, [
    ["¿Dónde estaban las llaves?", ["En la chaqueta del hombre.", "En el bolso de la mujer.", "En el coche."], "Kunci ada di saku jaket si pria (las tengo yo). Di tas sudah dicek dan tidak ada."],
  ]),
  ...choose(A1, 2, { audio: "Hombre: ¿Qué tal el examen de conducir? Mujer: Pues el examen teórico, muy bien, pero el práctico lo tengo que repetir. Me puse nerviosa y no vi una señal. Hombre: Bueno, la próxima vez seguro que apruebas." }, [
    ["¿Qué tiene que hacer la mujer?", ["Repetir el examen práctico.", "Repetir el examen teórico.", "Comprar un coche nuevo."], "Ujian teori lulus; «el práctico lo tengo que repetir»."],
  ]),
  ...choose(A1, 3, { audio: "Mujer: ¿Vamos a ver la exposición mañana por la mañana? Hombre: Por la mañana tengo que llevar a mi madre al médico. ¿Y por la tarde? Mujer: Por la tarde está cerrada. ¿Te va bien el jueves? Hombre: El jueves trabajo, pero el viernes estoy libre todo el día. Mujer: De acuerdo, entonces el viernes." }, [
    ["¿Cuándo van a ir a la exposición?", ["El viernes.", "Mañana por la tarde.", "El jueves."], "Besok pagi si pria sibuk, sore pamerannya tutup, Kamis ia bekerja; akhirnya hari Jumat."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: ¿Al final compraste el sofá azul? Mujer: No. Era más bonito que el gris, pero también mucho más caro, y el marrón era demasiado grande para el salón. Así que me llevé el gris. Hombre: Bueno, el gris combina con todo." }, [
    ["¿Qué sofá compró la mujer?", ["El gris.", "El azul.", "El marrón."], "Biru terlalu mahal, cokelat terlalu besar; «me llevé el gris»."],
  ]),
  ...choose(A1, 3, { audio: "Mujer: Llevas mucho tiempo sin venir a clase de baile. Hombre: Sí, es que me cambiaron el horario en el trabajo y ahora salgo a las ocho. Antes salía a las seis. Mujer: ¡Qué pena! ¿Y no puedes venir los sábados? Hombre: Los sábados cuido a mis sobrinos." }, [
    ["¿Por qué no va el hombre a clase de baile?", ["Porque ahora termina de trabajar más tarde.", "Porque los sábados trabaja.", "Porque ya no le gusta bailar."], "Dulu pulang jam enam, sekarang jam delapan. Hari Sabtu ia menjaga keponakan, bukan bekerja."],
  ]),
];

// ---------- Tarea 2: pengumuman dan pesan ----------

const auditiva2: Question[] = [
  ...choose(A2, 1, { audio: "Atención, por favor. El supermercado cierra en quince minutos. Por favor, vayan pasando por las cajas. Muchas gracias." }, [
    ["¿Qué tienen que hacer los clientes?", ["Ir a pagar.", "Salir por la puerta principal.", "Volver mañana."], "«Vayan pasando por las cajas» = silakan menuju kasir untuk membayar."],
  ]),
  ...choose(A2, 1, { audio: "Hola, soy Luisa, de la academia de idiomas. Le llamo porque mañana no hay clase de inglés. La profesora está enferma. La clase es el lunes a la misma hora." }, [
    ["¿Por qué llaman de la academia?", ["Para decir que mañana no hay clase.", "Para presentar a una nueva profesora.", "Para hablar de un examen."], "Kelas besok batal karena gurunya sakit dan dipindah ke hari Senin."],
  ]),
  ...choose(A2, 1, { audio: "Señores pasajeros, el vuelo con destino a Bogotá sale por la puerta veinticuatro. El embarque empieza en diez minutos." }, [
    ["¿Por qué puerta sale el vuelo?", ["24", "14", "10"], "Veinticuatro = 24. Sepuluh (diez) adalah menit sebelum boarding."],
  ]),
  ...choose(A2, 2, { audio: "¿Quieres aprender a cocinar? En la escuela Buen Sabor tenemos cursos de cocina española para principiantes. Las clases son los martes y los jueves por la tarde. Y este mes, si vienes con un amigo, tu amigo paga la mitad." }, [
    ["¿Qué oferta hay este mes?", ["El amigo que viene contigo paga la mitad.", "Las clases son gratis para principiantes.", "Hay clases también los sábados."], "«Tu amigo paga la mitad» = temanmu cukup membayar setengah harga."],
  ]),
  ...choose(A2, 2, { audio: "Estimados viajeros, por obras en la estación de Atocha, desde el lunes los trenes a Toledo salen de la estación de Chamartín. Los autobuses de la línea veintisiete les llevan gratis de una estación a otra." }, [
    ["¿Qué cambia desde el lunes?", ["La estación de salida de los trenes a Toledo.", "El precio de los billetes a Toledo.", "El horario de los autobuses."], "Kereta ke Toledo berangkat dari Chamartín, bukan Atocha. Bus 27 hanya penghubung gratis."],
  ]),
  ...choose(A2, 2, { audio: "Hola, Ramón, soy Cristina, de la inmobiliaria. Le llamo por el piso de la calle Goya. El dueño acepta su oferta, pero quiere el primer mes de alquiler por adelantado. ¿Puede pasar mañana por la oficina para firmar el contrato?" }, [
    ["¿Qué tiene que hacer Ramón mañana?", ["Ir a la oficina a firmar.", "Visitar el piso de la calle Goya.", "Hablar por teléfono con el dueño."], "Cristina meminta Ramón datang ke kantor besok untuk menandatangani kontrak."],
  ]),
  ...choose(A2, 3, { audio: "Buenas tardes. El Ayuntamiento recuerda que este domingo se celebra la carrera popular. Entre las ocho y las doce de la mañana, las calles del centro van a estar cerradas al tráfico. Los autobuses de las líneas uno y cuatro van a cambiar su recorrido. El metro funciona con normalidad y es gratis para los corredores." }, [
    ["¿Qué pasa el domingo por la mañana?", ["No se puede ir en coche por el centro.", "El metro no funciona.", "Todos los autobuses son gratis."], "Jalan-jalan pusat kota ditutup untuk kendaraan. Metro tetap jalan dan gratis hanya untuk pelari."],
  ]),
  ...choose(A2, 3, { audio: "Hola, buenos días. Ha llamado a la clínica dental Sonrisa. Nuestro horario es de lunes a viernes, de nueve a dos y de cuatro a ocho. Si quiere pedir una cita, pulse uno. Si necesita cambiar o cancelar una cita, pulse dos. Para urgencias fuera de nuestro horario, llame al número de nuestra página web." }, [
    ["Una persona quiere cambiar la hora de su cita. ¿Qué tiene que hacer?", ["Pulsar el dos.", "Pulsar el uno.", "Llamar a otro número."], "Mengubah atau membatalkan janji: tekan dua. Tekan satu untuk membuat janji baru."],
  ]),
  ...choose(A2, 3, { audio: "Y ahora, el tiempo para el fin de semana. El sábado por la mañana todavía va a llover en el norte, pero por la tarde va a salir el sol en casi todo el país. El domingo las temperaturas van a subir mucho, sobre todo en el sur, donde vamos a tener más de treinta grados. Así que, si piensan ir a la playa, el mejor día es el domingo." }, [
    ["Según la radio, ¿cómo va a ser el domingo?", ["Más caluroso que el sábado.", "Lluvioso por la mañana en el norte.", "Más frío en el sur."], "Hari Minggu suhu naik banyak, apalagi di selatan (lebih dari 30 derajat). Hujan di utara terjadi Sabtu pagi."],
  ]),
];

// ---------- Tarea 3: percakapan panjang ----------

const FINDE =
  "Hombre: Hola, Sara. ¿Qué tal el fin de semana? Mujer: Muy bien. El sábado fui con mi hermana a un mercado de segunda mano. Hombre: ¿Compraste algo? Mujer: Sí, una lámpara muy bonita por solo diez euros. Y mi hermana se compró un vestido. Hombre: ¿Y el domingo? Mujer: El domingo me quedé en casa porque llovió todo el día. Vi dos películas. ¿Y tú? Hombre: Yo trabajé el sábado, y el domingo jugué al tenis con mi primo.";

const GALICIA =
  "Mujer: Oye, Andrés, ¿ya sabes adónde vas a ir en Semana Santa? Hombre: Quería ir a Marruecos, pero los billetes de avión son carísimos. Creo que voy a ir a Galicia en coche con mi novia. Mujer: ¡Qué bien! Yo estuve allí el año pasado. Tienes que probar el pulpo. Hombre: ¿Y dónde dormiste? Mujer: En un hotel pequeño en Santiago, muy barato y muy limpio. Si quieres, te doy el teléfono. Hombre: Sí, por favor. ¿Y qué tiempo hizo? Mujer: Pues llovió bastante, así que lleva paraguas.";

const DESPEDIDA =
  "Hombre: Patricia, ¿es verdad que te vas de la empresa? Mujer: Sí, el mes que viene empiezo en una empresa de Valencia. Hombre: ¿Y eso? Aquí estabas bien, ¿no? Mujer: Sí, el trabajo me gustaba y vosotros sois geniales. El sueldo es casi igual, pero allí voy a trabajar desde casa tres días a la semana. Y mis padres viven en Valencia y ya son mayores. Hombre: Entiendo. ¿Ya tienes piso? Mujer: Todavía no. Al principio voy a vivir con mis padres, y después ya buscaré algo. Hombre: Pues te vamos a echar de menos. Tenemos que hacer una cena de despedida. Mujer: ¡Claro! El viernes veintiocho, si os parece bien.";

const auditiva3: Question[] = [
  ...choose(A3, 1, { audio: FINDE }, [
    ["¿Adónde fue Sara el sábado?", ["A un mercado.", "Al cine.", "A casa de su hermana."], "«El sábado fui con mi hermana a un mercado de segunda mano.»"],
    ["¿Qué compró Sara?", ["Una lámpara.", "Un vestido.", "Dos películas."], "Sara membeli lampu seharga sepuluh euro; gaun dibeli adiknya."],
    ["¿Qué hizo el chico el domingo?", ["Jugó al tenis.", "Trabajó.", "Vio películas."], "Ia bekerja hari Sabtu; Minggu bermain tenis dengan sepupunya. Yang menonton film adalah Sara."],
  ]),
  ...choose(A3, 2, { audio: GALICIA }, [
    ["¿Por qué no va Andrés a Marruecos?", ["Porque el viaje en avión es muy caro.", "Porque su novia no quiere.", "Porque no tiene coche."], "«Los billetes de avión son carísimos.» Ia justru akan ke Galicia naik mobil."],
    ["¿Qué le recomienda la mujer?", ["Probar el pulpo.", "Ir en avión.", "Dormir en un hotel grande."], "«Tienes que probar el pulpo.» Hotel yang ia sebut kecil, bukan besar."],
    ["¿Qué le va a dar la mujer a Andrés?", ["El teléfono de un hotel.", "Un paraguas.", "Un mapa de Galicia."], "«Si quieres, te doy el teléfono» (nomor hotel di Santiago). Payung hanya saran untuk dibawa."],
  ]),
  ...choose(A3, 3, { audio: DESPEDIDA }, [
    ["¿Por qué cambia de trabajo Patricia?", ["Para estar cerca de su familia.", "Porque va a ganar mucho más.", "Porque no le gustaban sus compañeros."], "Orang tuanya tinggal di Valencia dan sudah tua. Gajinya hampir sama, dan ia menyukai rekan-rekannya."],
    ["¿Dónde va a vivir Patricia al principio?", ["En casa de sus padres.", "En un piso nuevo.", "En casa de un compañero."], "Ia belum punya flat: «Al principio voy a vivir con mis padres»."],
    ["¿Qué van a hacer el viernes veintiocho?", ["Una cena para despedir a Patricia.", "Una reunión de trabajo.", "Un viaje a Valencia."], "Mereka sepakat mengadakan makan malam perpisahan (cena de despedida) hari Jumat tanggal 28."],
  ]),
];

// ---------- Tarea 4: pesan pendek, mencocokkan dengan pernyataan ----------

const MSG_1 = ["Avisa de que llega tarde.", "Invita a una fiesta.", "Da las gracias por un regalo.", "Cambia la hora de una cita.", "Pregunta por un objeto perdido.", "Pide ayuda con una mudanza."];
const MSG_2 = ["Quiere devolver un producto.", "Se queja de un ruido.", "Ofrece un trabajo.", "Recomienda un lugar.", "Cancela una reserva.", "Pide información sobre un curso."];
const MSG_3 = ["Pide perdón.", "Acepta una propuesta.", "Explica un cambio de planes.", "Rechaza una invitación.", "Da una buena noticia.", "Pide un favor."];
const MSG = "Escuche el mensaje. ¿Qué hace la persona que habla?";

const auditiva4: Question[] = [
  pick(A4, 1, { audio: "Hola, María, soy Begoña. Estoy en un atasco terrible. Llego a la reunión unos veinte minutos tarde. Empezad sin mí, por favor." }, MSG, MSG_1, 0, "Begoña terjebak macet dan memberi tahu ia terlambat dua puluh menit."),
  pick(A4, 1, { audio: "Hola, Tomás. Muchas gracias por el libro que me mandaste por mi cumpleaños. Ya lo empecé a leer y me gusta mucho. Un abrazo." }, MSG, MSG_1, 2, "Ia berterima kasih atas buku hadiah ulang tahun."),
  pick(A4, 1, { audio: "Buenos días. Ayer me dejé un paraguas negro en su restaurante, en la mesa de la ventana. ¿Lo han encontrado? Mi número es el seis uno dos, cuatro cinco cero, siete siete ocho." }, MSG, MSG_1, 4, "Ia menanyakan payung yang tertinggal di restoran (benda hilang)."),
  pick(A4, 2, { audio: "Buenas tardes. Llamo por el curso de fotografía de su página web. Quería saber cuántas horas tiene y si hay clases por la mañana. Gracias." }, MSG, MSG_2, 5, "Ia bertanya jumlah jam dan jadwal kursus fotografi."),
  pick(A4, 2, { audio: "Hola, soy el vecino del segundo. Perdone, pero anoche su perro estuvo ladrando hasta las tres de la mañana y no pude dormir. ¿Podemos hablar?" }, MSG, MSG_2, 1, "Ia mengeluh karena anjing tetangga menggonggong sampai jam tiga pagi."),
  pick(A4, 2, { audio: "Hola, Luis. Ayer cené en un restaurante peruano nuevo en la calle del Pez. ¡Buenísimo y nada caro! Tienes que ir con Clara, os va a encantar." }, MSG, MSG_2, 3, "«Tienes que ir»: ia merekomendasikan restoran Peru yang baru."),
  pick(A4, 3, { audio: "Hola, Irene, soy Javi. Oye, siento mucho lo de ayer. No tenía que hablarte así delante de todos. Estaba muy cansado, pero eso no es excusa. ¿Me llamas cuando puedas?" }, MSG, MSG_3, 0, "«Siento mucho lo de ayer»: Javi meminta maaf atas sikapnya kemarin."),
  pick(A4, 3, { audio: "Hola, Nacho. Al final la excursión no es el sábado, porque va a llover. Vamos el domingo, pero en vez de salir a las ocho, salimos a las nueve. El lugar de encuentro es el mismo." }, MSG, MSG_3, 2, "Hari dan jam berangkat berubah karena hujan: ia menjelaskan perubahan rencana."),
  pick(A4, 3, { audio: "Mamá, soy Lucía. ¿Te acuerdas de la entrevista de trabajo del martes? Pues me acaban de llamar. ¡Me han dado el puesto! Empiezo el lunes. Esta noche te lo cuento todo." }, MSG, MSG_3, 4, "Lucía diterima kerja (me han dado el puesto): kabar baik."),
];

// ---------- Tarea 5: percakapan, mencocokkan orang/waktu dengan informasi ----------

const COMPANEROS =
  "Mujer: ¿Te acuerdas de nuestros compañeros del instituto? Ayer vi a varios en una boda. Hombre: ¡Ah, sí! ¿Qué hacen ahora? Mujer: Pues Rubén es médico y trabaja en un hospital de Sevilla. Hombre: ¿Y Silvia? Mujer: Silvia estudió Periodismo, pero ahora tiene una panadería con su marido. Hombre: ¡Qué curioso! ¿Y Jaime? Mujer: Jaime es profesor de música en un colegio. Y sigue tocando el piano muy bien.";
const COMP_OPTS = ["Escribe en un periódico.", "Enseña en un colegio.", "Trabaja en un hospital.", "Trabaja en un banco.", "Tiene una panadería."];

const BARCELONA =
  "Hombre: Bueno, ¿organizamos el viaje a Barcelona? Llegamos el jueves por la noche. Mujer: Vale. El viernes por la mañana podemos ver la Sagrada Familia. Ya compré las entradas. Hombre: Perfecto. ¿Y el sábado? Mujer: El sábado, playa por la mañana y por la tarde el museo Picasso. Hombre: Uf, el sábado el museo está lleno de gente. Mejor vamos el domingo por la tarde, que es gratis. Mujer: De acuerdo. Entonces el sábado por la tarde vamos de compras. Hombre: Muy bien. Y el domingo por la noche cenamos con mi prima antes de volver.";
const BCN_OPTS = ["Ir de compras.", "Visitar el museo Picasso.", "Ver la Sagrada Familia.", "Ir a la playa.", "Cenar con una prima.", "Hacer una excursión en barco."];

const NAVIDAD =
  "Mujer: Javier, para la cena de Navidad de la oficina, ¿quién se encarga de qué? Hombre: Pues Marta iba a reservar el restaurante, pero está de vacaciones, así que lo hago yo. Mujer: Vale. ¿Y el regalo para el jefe? Hombre: Eso lo iba a comprar yo, pero no tengo tiempo. ¿Puede hacerlo Alberto? Mujer: Alberto no, que siempre se le olvida todo. Mejor lo compra Lola. Hombre: De acuerdo. Y Alberto puede enviar un correo a todos con la hora y el lugar. Mujer: Perfecto. Y yo preparo la música para después de la cena.";
const NAV_OPTS = ["Enviar un correo.", "Decorar la oficina.", "Comprar el regalo.", "Preparar la música.", "Reservar el restaurante.", "Hacer una tarta."];

const auditiva5: Question[] = [
  pick(A5, 1, { audio: COMPANEROS }, "¿Qué hace Rubén ahora?", COMP_OPTS, 2, "Rubén adalah dokter di rumah sakit di Sevilla."),
  pick(A5, 1, { audio: COMPANEROS }, "¿Qué hace Silvia ahora?", COMP_OPTS, 4, "Silvia kuliah jurnalistik, tetapi sekarang punya toko roti (panadería). Jangan terkecoh kata Periodismo."),
  pick(A5, 1, { audio: COMPANEROS }, "¿Qué hace Jaime ahora?", COMP_OPTS, 1, "Jaime guru musik di sekolah (enseña en un colegio)."),
  pick(A5, 2, { audio: BARCELONA }, "¿Qué van a hacer el viernes por la mañana?", BCN_OPTS, 2, "Jumat pagi ke Sagrada Familia; tiketnya sudah dibeli."),
  pick(A5, 2, { audio: BARCELONA }, "¿Qué van a hacer el sábado por la tarde?", BCN_OPTS, 0, "Museum dipindah ke Minggu, jadi Sabtu sore mereka berbelanja (ir de compras)."),
  pick(A5, 2, { audio: BARCELONA }, "¿Qué van a hacer el domingo por la tarde?", BCN_OPTS, 1, "Museum Picasso hari Minggu sore karena gratis. Makan malam dengan sepupu baru Minggu malam."),
  pick(A5, 3, { audio: NAVIDAD }, "¿Qué va a hacer Javier?", NAV_OPTS, 4, "Marta sedang cuti, jadi Javier yang memesan restoran (lo hago yo). Hadiah batal ia beli karena tidak sempat."),
  pick(A5, 3, { audio: NAVIDAD }, "¿Qué va a hacer Lola?", NAV_OPTS, 2, "«Mejor lo compra Lola»: Lola membeli hadiah untuk bos."),
  pick(A5, 3, { audio: NAVIDAD }, "¿Qué va a hacer Alberto?", NAV_OPTS, 0, "Alberto tidak dipercaya membeli hadiah; ia mengirim email berisi jam dan tempat."),
];

// =====================================================================
// Expresión e interacción escritas
// =====================================================================

const WRITE_RULE = "60–70 kata; ejaan dan tanda baca Spanyol (¿…?, ¡…!) benar.";

// ---------- Tarea 1: membalas pesan ----------

const reply = (level: Lv, passage: string, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: E1,
  level,
  passage,
  prompt: `${prompt} Escriba entre 60 y 70 palabras.`,
  minWords: 60,
  maxWords: 70,
  minutes: 20,
  checklist: [...points, "Salam pembuka dan penutup yang sesuai untuk pesan pribadi.", WRITE_RULE],
  model,
});

const escritura1: Question[] = [
  reply(
    1,
    "Hola:\n¿Qué tal? El sábado voy a hacer una comida en mi casa con unos amigos. ¿Quieres venir? Empezamos a las dos. ¿Hay algo que no comas? Y otra cosa: ¿puedes traer algo de beber?\nUn beso,\nNatalia",
    "Responda al mensaje de Natalia: acepte la invitación, diga qué no come y qué va a llevar.",
    ["Menerima undangan dengan ramah (Claro que voy a ir…).", "Menyebut makanan yang tidak dimakan (No como…).", "Rencana dengan ir a + infinitif (Voy a llevar…)."],
    "Hola, Natalia:\n¡Muchas gracias por la invitación! Claro que voy a ir a tu comida el sábado. Me encanta conocer a gente nueva. Como casi de todo, pero no como carne de cerdo, así que prefiero pollo o pescado. Voy a llevar dos botellas de zumo y agua con gas. ¿Necesitas algo más? Puedo llegar un poco antes y ayudarte en la cocina.\nUn beso,\nRina",
  ),
  reply(
    1,
    "Hola:\nEn agosto voy a ir de vacaciones a tu país y quiero pasar tres días en tu ciudad. ¿Qué tiempo hace en agosto? ¿Qué puedo visitar? ¿Me recomiendas algún plato típico?\nUn abrazo,\nDiego",
    "Responda al mensaje de Diego: hable del tiempo en agosto, recomiéndele lugares para visitar y un plato típico.",
    ["Cuaca dengan hace / llueve (hace calor, no llueve).", "Rekomendasi tempat dengan tienes que + infinitif.", "Satu hidangan khas beserta deskripsi singkat."],
    "Hola, Diego:\n¡Qué bien que vienes a Yogyakarta! En agosto hace calor, unos treinta grados, pero normalmente no llueve. Tienes que visitar el templo de Borobudur; es mejor ir muy temprano para ver el amanecer. También te recomiendo pasear por la calle Malioboro. Y tienes que probar el gudeg, un plato típico de aquí, un poco dulce. Si quieres, te acompaño.\nUn abrazo,\nBayu",
  ),
  reply(
    2,
    "Hola, vecino:\nLa semana que viene me voy de viaje y necesito a alguien para regar mis plantas y recoger el correo. ¿Puedes ayudarme? Te dejo las llaves el domingo. Si no puedes, no pasa nada.\nGracias,\nAurora",
    "Responda a su vecina: diga que puede ayudarla, explique que un día no va a estar en casa y proponga una solución, y hágale una pregunta sobre las plantas.",
    ["Menyatakan bersedia membantu.", "Menjelaskan satu hari tidak di rumah dengan tener que + infinitif.", "Memberi solusi untuk hari itu.", "Satu pertanyaan tentang tanaman (¿Cuántas veces…?), boleh dengan pronombre (regarlas)."],
    "Hola, Aurora:\nClaro que puedo ayudarte, no te preocupes. El único problema es que el miércoles tengo que ir a Valencia por trabajo y vuelvo el jueves por la noche. Ese día puede regar las plantas mi hermano, que vive conmigo. ¿Cuántas veces a la semana tengo que regarlas? Y el correo, ¿te lo dejo en la mesa de la cocina?\n¡Buen viaje!\nAdi",
  ),
  reply(
    2,
    "¡Hola!\nMe han dicho que te cambiaste de casa el mes pasado. ¿Cómo es tu nuevo piso? ¿Es mejor que el anterior? ¿Y qué tal el barrio? Cuéntamelo todo.\nBesos,\nClara",
    "Responda a Clara: describa su nuevo piso, compárelo con el anterior y hable del barrio.",
    ["Deskripsi flat dengan ser / tener / hay.", "Perbandingan dengan más… que, menos… que, tan… como.", "Satu hal positif dan satu hal negatif tentang lingkungan."],
    "¡Hola, Clara!\nSí, me cambié de casa el mes pasado y estoy muy contento. Mi nuevo piso es más pequeño que el anterior, pero es más moderno y tiene mucha más luz. Además, tiene una terraza donde desayuno los domingos. El barrio es más tranquilo y hay un parque muy bonito al lado. Lo malo es que está más lejos del centro.\nBesos,\nDimas",
  ),
  reply(
    3,
    "Hola:\nPerdona por no ir a tu fiesta de cumpleaños el sábado. Mi hijo estuvo enfermo y no pude salir de casa. ¿Qué tal fue? ¿Quién fue? ¿Qué hicisteis? Me gustaría verte pronto para darte tu regalo.\nUn abrazo,\nGonzalo",
    "Responda a Gonzalo: pregúntele por su hijo, cuéntele cómo fue la fiesta (quién fue y qué hicieron) y proponga un día y un lugar para verse.",
    ["Menanyakan kabar anaknya.", "Menceritakan pesta dengan pretérito indefinido (vinieron, cenamos, bailamos).", "Usul hari dan tempat bertemu (¿Por qué no…?, ¿Qué tal si…?).", "Tidak melewati 70 kata walau ada empat poin."],
    "Hola, Gonzalo:\n¡No pasa nada! ¿Qué tal está tu hijo? ¿Ya está mejor? La fiesta fue muy divertida. Vinieron mis compañeros de trabajo y mis primos. Cenamos en mi casa, bailamos mucho y al final cantamos karaoke hasta las dos. Te echamos de menos. ¿Por qué no tomamos un café el jueves por la tarde en la cafetería de la plaza?\nUn abrazo,\nSari",
  ),
  reply(
    3,
    "Querido alumno:\n¿Cómo estás? Hace un año que terminaste el curso de verano en nuestra escuela de Salamanca. ¿Sigues estudiando español? ¿Qué has hecho este año? ¿Piensas volver a España? Me encantaría saber de ti.\nUn saludo,\nInés",
    "Responda a su antigua profesora: cuéntele qué hizo este año, cómo practica español ahora y cuáles son sus planes.",
    ["Kejadian tahun ini dengan pretérito indefinido (empecé, hice).", "Kebiasaan sekarang dengan presente dan kata frekuensi.", "Rencana dengan ir a + infinitif.", "Nada ramah tetapi sopan kepada mantan guru."],
    "Querida Inés:\n¡Qué alegría recibir tu correo! Sí, sigo estudiando español. Este año empecé un curso en un centro cultural de Yakarta y en mayo hice el examen DELE A1. Ahora practico con una aplicación y todos los viernes hablo por videollamada con una chica de Madrid. El próximo verano voy a volver a Salamanca para hacer otro curso. ¡Espero verte allí!\nUn saludo,\nNadia",
  ),
];

// ---------- Tarea 2: teks tentang pengalaman lampau ----------

const story = (level: Lv, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: E2,
  level,
  prompt: `${prompt} Escriba entre 60 y 70 palabras.`,
  minWords: 60,
  maxWords: 70,
  minutes: 25,
  checklist: [...points, "Pretérito indefinido untuk kejadian yang selesai, imperfecto untuk deskripsi dan kebiasaan.", "Penanda waktu dan penghubung (primero, después, al final, porque, pero).", WRITE_RULE],
  model,
});

const escritura2: Question[] = [
  story(
    1,
    "Escriba sobre su último fin de semana: adónde fue, con quién y qué hizo.",
    ["Menyebut tempat dan teman pergi.", "Minimal tiga kegiatan dalam pretérito indefinido (fui, visitamos, comimos)."],
    "El sábado pasado fui a Bandung con dos amigos de la universidad. Salimos de Yakarta muy temprano en tren. Por la mañana visitamos un volcán y por la tarde tomamos té en una plantación. Hacía fresco y el paisaje era precioso. El domingo fuimos de compras y comimos en un restaurante típico. Volvimos por la noche, muy cansados pero muy contentos.",
  ),
  story(
    1,
    "Escriba sobre su primer día en un trabajo o en una escuela nueva: cuándo fue, cómo se sintió y qué pasó.",
    ["Tanggal atau waktu (el 3 de marzo, el año pasado).", "Perasaan dengan estaba + kata sifat (nervioso, tranquilo).", "Urutan kejadian hari itu."],
    "Mi primer día de trabajo fue el 3 de marzo del año pasado. Llegué a la oficina muy temprano porque estaba muy nervioso. Mi jefa me presentó a mis compañeros y me enseñó mi mesa. Por la mañana leí muchos documentos y no entendí casi nada. A mediodía comí con dos compañeros muy simpáticos. Al final del día ya estaba más tranquilo.",
  ),
  story(
    2,
    "Escriba sobre un viaje que recuerda especialmente: adónde fue, cómo era el lugar, qué hizo y por qué lo recuerda.",
    ["Deskripsi tempat dengan imperfecto (era, había).", "Kegiatan dengan indefinido atau imperfecto kebiasaan (nadábamos).", "Alasan mengingat perjalanan itu (Lo recuerdo porque…)."],
    "Hace tres años fui a Lombok con mi familia. Nos alojamos en un hotel pequeño delante de una playa preciosa. El agua era muy clara y había peces de muchos colores. Todos los días nadábamos por la mañana y por la tarde paseábamos por el pueblo. Un día subimos a una montaña para ver el amanecer. Lo recuerdo porque fue mi último viaje con mi abuelo.",
  ),
  story(
    2,
    "Escriba sobre cómo era su vida cuando era niño o niña: dónde vivía, cómo era su casa y qué hacía en su tiempo libre.",
    ["Imperfecto secara konsisten (vivía, era, jugábamos).", "Deskripsi rumah dengan tenía / había.", "Kebiasaan dengan kata frekuensi (por las tardes, los domingos)."],
    "Cuando era niña, vivía con mis padres y mis dos hermanos en un pueblo cerca de Solo. Nuestra casa era pequeña, pero tenía un jardín grande con árboles de mango. Iba al colegio andando con mis vecinos. Por las tardes jugábamos al fútbol en la calle o nadábamos en el río. Los domingos visitábamos a mis abuelos. Era una vida muy tranquila y feliz.",
  ),
  story(
    3,
    "Escriba sobre una celebración importante para usted (una boda, un cumpleaños, una fiesta tradicional): qué se celebró, quién estuvo, qué pasó y cómo se sintió.",
    ["Menyebut acara dan siapa yang hadir.", "Membedakan latar (imperfecto: llevábamos, estaba) dan kejadian (indefinido: vinieron, lloraron).", "Perasaan dan alasannya (me sentí… porque…)."],
    "El año pasado se casó mi hermana mayor. La boda fue en un jardín y vinieron más de doscientas personas. Por la mañana hubo una ceremonia tradicional y todos llevábamos ropa típica. Después comimos platos deliciosos y escuchamos música. Mi hermana estaba guapísima y mis padres lloraron de emoción. Yo me sentí muy feliz, pero también un poco triste, porque ella se fue a vivir lejos.",
  ),
  story(
    3,
    "Escriba sobre un problema que tuvo en un viaje (perdió algo, llegó tarde, se puso enfermo…): qué pasó, cómo lo solucionó y qué aprendió.",
    ["Kronologi masalah dengan indefinido (perdí, fui, llamé).", "Situasi latar dengan imperfecto (tenía, estaba).", "Pelajaran yang didapat (Aprendí a… / Ahora siempre…)."],
    "El verano pasado viajé a Madrid y, el segundo día, perdí la cartera en el metro. Dentro tenía el dinero, las tarjetas y el pasaporte. Primero fui a la policía y expliqué el problema. Después llamé al banco para cancelar las tarjetas. Al día siguiente, un señor llevó la cartera a la oficina del metro. Aprendí a no llevar todo el dinero en el mismo sitio.",
  ),
];

// =====================================================================
// Expresión e interacción orales
// =====================================================================

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string, timing: { prepSeconds?: number; speakSeconds: number }, extra: Ctx = {}): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  ...extra,
  ...timing,
  checklist,
  model,
});

const MONO = { prepSeconds: 60, speakSeconds: 150 };
const FOTO = { prepSeconds: 60, speakSeconds: 120 };
const CONV = { speakSeconds: 60 };
const ROL = { prepSeconds: 30, speakSeconds: 90 };

// ---------- Tarea 1: monólogo ----------

const oral1: Question[] = [
  speak(O1, 1, "Hable de su mejor amigo o amiga (2–3 minutos): cómo se llama, cómo es, cuándo y dónde lo/la conoció y qué hacen juntos.", ["Deskripsi fisik dan sifat (es alto, es muy divertida).", "Kapan dan di mana bertemu dengan indefinido (La conocí en…).", "Kegiatan bersama dalam presente dan kata frekuensi."], "Mi mejor amiga se llama Tari. Es alta, tiene el pelo corto y siempre lleva ropa de colores. Es muy divertida y generosa. La conocí hace diez años en el colegio, porque nos sentamos juntas el primer día. Ahora vive en otra ciudad, pero hablamos por teléfono casi todos los días. Cuando nos vemos, normalmente vamos al cine o tomamos un café y hablamos durante horas.", MONO),
  speak(O1, 1, "Hable de sus últimas vacaciones (2–3 minutos): adónde fue, con quién, dónde se alojó y qué hizo.", ["Pretérito indefinido untuk kegiatan (fui, visité, comimos).", "Tempat menginap (Me alojé en…, Dormimos en…).", "Pendapat akhir (Me gustó mucho porque…)."], "Mis últimas vacaciones fueron en diciembre. Fui a Bali con mi familia. Nos alojamos en un hotel pequeño cerca de la playa de Sanur. Por las mañanas nadábamos en el mar y por las tardes visitábamos templos y mercados. Un día hicimos una excursión a los campos de arroz de Ubud. Comimos muy bien y descansamos mucho. Me gustaron mucho porque estuvimos todos juntos.", MONO),
  speak(O1, 2, "Hable de sus compras (2–3 minutos): dónde compra normalmente (tiendas, mercados, internet), qué compra y qué fue lo último que compró.", ["Kebiasaan dalam presente (normalmente compro…).", "Perbandingan tempat belanja (Es más barato que…).", "Pembelian terakhir dengan indefinido (La semana pasada compré…)."], "Normalmente compro la comida en el mercado de mi barrio, porque es más barato que el supermercado y la fruta está más fresca. La ropa y los libros los compro por internet, porque es más cómodo y no tengo mucho tiempo. Lo último que compré fue un regalo para mi madre: un bolso de piel. Lo pedí por internet el lunes y llegó el miércoles. A mi madre le encantó.", MONO),
  speak(O1, 2, "Hable de cómo era su vida de niño o niña (2–3 minutos): dónde vivía, cómo era su colegio, a qué jugaba y qué le gustaba hacer.", ["Imperfecto secara konsisten (vivía, era, jugaba).", "Deskripsi sekolah dan teman.", "Membandingkan dulu dan sekarang (Antes…, ahora…)."], "Cuando era pequeño vivía en un pueblo cerca de Malang. Mi colegio estaba al lado de mi casa y era muy pequeño: solo había seis clases. Después del colegio jugaba al fútbol con mis amigos o volaba cometas en el campo. Me gustaba mucho ayudar a mi abuelo en su huerto. Antes tenía mucho tiempo libre; ahora trabajo todo el día y casi no juego al fútbol.", MONO),
  speak(O1, 3, "Hable de su trabajo o sus estudios (2–3 minutos): qué hace, qué es lo que más le gusta, qué hacía antes y qué planes tiene para el futuro.", ["Presente untuk pekerjaan sekarang.", "Imperfecto/indefinido untuk masa lalu (antes trabajaba…, empecé…).", "Rencana dengan ir a / querer + infinitif.", "Struktur jelas dengan penghubung (además, por eso, sin embargo)."], "Soy enfermera y trabajo en un hospital de Surabaya desde hace cuatro años. Lo que más me gusta es ayudar a las personas, aunque a veces el trabajo es muy duro. Antes trabajaba en una clínica pequeña, pero el sueldo era más bajo y no aprendía mucho. Por eso empecé a buscar otro trabajo. En el futuro quiero trabajar en otro país, y por eso estoy aprendiendo español. El año que viene voy a hacer el examen DELE.", MONO),
  speak(O1, 3, "Hable de una fiesta o celebración de su país (2–3 minutos): cuál es la más importante, qué se hace, cómo la celebró el año pasado y qué va a hacer este año.", ["Deskripsi umum dengan se + verba (se come, se visita).", "Pengalaman tahun lalu dengan indefinido.", "Rencana tahun ini dengan ir a + infinitif.", "Berbicara 2–3 menit secara teratur."], "En Indonesia la fiesta más importante para muchas familias es el Lebaran, al final del Ramadán. Se visita a la familia, se pide perdón y se come mucho: ketupat, opor de pollo y muchos dulces. El año pasado viajé a casa de mis abuelos en Yogyakarta. El viaje en coche duró doce horas por el tráfico, pero fue muy bonito estar con todos. Este año mis abuelos van a venir a nuestra casa.", MONO),
];

// ---------- Tarea 2: descripción de una situación (foto) ----------

const PHOTO_ASK = "Describa la situación de la fotografía (1–2 minutos): dónde están, quiénes son, cómo son, qué están haciendo y qué cree que va a pasar después.";
const PHOTO_CHECK = ["Lokasi dan orang (En la foto hay…, están en…).", "Kegiatan dengan estar + gerundio (está comiendo).", "Dugaan dengan creo que / parece que / seguramente.", "Apa yang akan terjadi dengan ir a + infinitif."];

const oral2: Question[] = [
  speak(O2, 1, PHOTO_ASK, PHOTO_CHECK, "En la foto hay una familia en un parque. Son cuatro personas: los padres y dos niños pequeños. Están sentados en una manta, debajo de un árbol. La madre está sacando bocadillos de una cesta y el padre está sirviendo agua. Los niños están jugando con un perro. Hace sol y parece que están muy contentos. Creo que después van a comer y luego los niños van a jugar al fútbol con su padre.", FOTO, { passage: "Fotografía: un parque en un día de sol. Un padre, una madre y dos niños pequeños sentados en una manta debajo de un árbol. Hay una cesta con comida y un perro." }),
  speak(O2, 1, PHOTO_ASK, PHOTO_CHECK, "En la foto hay un mercado al aire libre. Una mujer mayor está comprando fruta. Lleva una bolsa grande y gafas. Un hombre joven, el vendedor, le está dando unas naranjas. Detrás hay mucha gente y muchos puestos de verduras. Creo que es sábado por la mañana, porque hay mucha gente. Seguramente la mujer va a pagar y después va a comprar pescado o pan.", FOTO, { passage: "Fotografía: un mercado al aire libre por la mañana. Una señora mayor con una bolsa grande delante de un puesto de fruta; un vendedor joven le da unas naranjas. Mucha gente al fondo." }),
  speak(O2, 2, PHOTO_ASK, PHOTO_CHECK, "Esta foto es en un aeropuerto. Hay una pareja joven con dos maletas grandes. Están mirando la pantalla de salidas y parecen preocupados, porque su vuelo tiene retraso. El chico está mirando el reloj y la chica está hablando por teléfono. Creo que van de vacaciones a la playa, porque llevan sombreros. Seguramente van a tomar un café mientras esperan, y quizás van a llegar tarde al hotel.", FOTO, { passage: "Fotografía: la sala de un aeropuerto. Una pareja joven con dos maletas grandes y sombreros de verano mira la pantalla de salidas, donde se lee «RETRASADO». Él mira el reloj; ella habla por teléfono." }),
  speak(O2, 2, PHOTO_ASK, PHOTO_CHECK, "En la foto se ve un restaurante por la noche. Hay un grupo de seis amigos alrededor de una mesa. En el centro hay una tarta con velas, así que creo que es el cumpleaños de una chica que está sonriendo. Los demás están cantando y aplaudiendo. Un camarero está trayendo una botella. Parece que lo están pasando muy bien. Después la chica va a soplar las velas y va a abrir los regalos.", FOTO, { passage: "Fotografía: un restaurante por la noche. Seis amigos alrededor de una mesa; en el centro, una tarta con velas delante de una chica que sonríe. Los demás aplauden. Un camarero llega con una botella. Hay regalos en la mesa." }),
  speak(O2, 3, PHOTO_ASK, [...PHOTO_CHECK, "Menebak apa yang terjadi sebelumnya (Creo que se ha levantado tarde…)."], "La foto es en el andén de una estación de tren. Un chico joven está corriendo con una maleta, pero el tren ya está saliendo. Parece muy nervioso. Creo que se levantó tarde o que había mucho tráfico. Al lado hay una señora que lo está mirando con cara de sorpresa. Seguramente va a perder el tren. Entonces va a tener que comprar otro billete y esperar el próximo tren.", FOTO, { passage: "Fotografía: el andén de una estación. Un chico joven corre con una maleta y una mochila; el tren ya empieza a salir. Una señora con un periódico lo mira sorprendida. El reloj de la estación marca las 9:05." }),
  speak(O2, 3, PHOTO_ASK, [...PHOTO_CHECK, "Menebak perasaan dan alasannya (parece cansada porque…)."], "En la foto se ve una oficina por la noche, porque el reloj de la pared marca las ocho. Una mujer está sentada delante del ordenador, rodeada de papeles. Parece muy cansada y un poco preocupada; seguramente tiene que terminar un informe importante. Un compañero le está trayendo un café y le está sonriendo. Creo que él la va a ayudar y que van a terminar pronto. Después, seguramente, van a ir a cenar.", FOTO, { passage: "Fotografía: una oficina; el reloj de la pared marca las 20:00. Una mujer delante del ordenador, con muchos papeles en la mesa y cara de cansancio. Un compañero se acerca con dos cafés y sonríe. Las demás mesas están vacías." }),
];

// ---------- Tarea 3: conversación con el examinador ----------

const ASK = "Escuche la pregunta del examinador y responda con tres o cuatro frases.";

const oral3: Question[] = [
  speak(O3, 1, ASK, ["Menjawab dengan pretérito indefinido.", "Menyebut minimal dua kegiatan dan dengan siapa."], "El sábado pasado limpié la casa por la mañana y por la tarde fui al cine con mi hermano. Vimos una película de acción muy divertida. El domingo comí con mis padres y descansé.", CONV, { audio: "¿Qué hizo usted el fin de semana pasado?" }),
  speak(O3, 1, ASK, ["Menjawab ya/tidak dengan alasan.", "Menyebut barang yang biasa dibeli dalam presente."], "Sí, me gusta mucho ir al mercado, porque todo es más fresco y más barato. Normalmente compro fruta, verduras y pescado. Voy los domingos por la mañana con mi madre.", CONV, { audio: "¿Le gusta ir al mercado? ¿Qué compra normalmente?" }),
  speak(O3, 2, ASK, ["Waktu dengan hace + periode (hace dos meses).", "Pretérito indefinido yang benar (fui, viajé, estuve).", "Satu detail tambahan (dengan siapa, untuk apa)."], "La última vez que viajé en avión fue hace dos meses. Fui a Singapur por trabajo y estuve allí tres días. El vuelo fue corto, solo dos horas, pero salió con retraso.", CONV, { audio: "¿Cuándo fue la última vez que viajó en avión? ¿Adónde fue?" }),
  speak(O3, 2, ASK, ["Imperfecto untuk kebiasaan masa kecil (iba, jugaba).", "Kata frekuensi (siempre, todos los días, a veces)."], "Cuando era pequeña, en vacaciones siempre iba al pueblo de mis abuelos. Allí jugaba con mis primos todo el día y a veces íbamos al río. Por la noche mi abuela nos contaba historias.", CONV, { audio: "¿Qué hacía usted en las vacaciones cuando era pequeño o pequeña?" }),
  speak(O3, 3, ASK, ["Menjawab ketiga bagian pertanyaan.", "Preferensi dan alasan (Prefiero… porque…).", "Pengalaman tahun lalu dengan indefinido; pronombre OD (lo celebré)."], "Prefiero celebrarlo en casa, porque es más tranquilo y más barato que un restaurante. El año pasado lo celebré con mi familia y unos amigos. Mi madre preparó mi comida favorita y mis amigos me regalaron una guitarra.", CONV, { audio: "¿Prefiere celebrar su cumpleaños en casa o en un restaurante? ¿Por qué? ¿Cómo lo celebró el año pasado?" }),
  speak(O3, 3, ASK, ["Perbandingan dengan más/menos… que, tan… como.", "Minimal dua alasan.", "Kesimpulan pribadi (Por eso prefiero…)."], "Para mí es mejor vivir en una ciudad grande, porque hay más trabajo y más cosas para hacer. Pero un pueblo es más tranquilo y la vida es menos cara. Ahora vivo en Yakarta y me gusta, aunque el tráfico es horrible. Por eso, en el futuro quiero vivir en un pueblo.", CONV, { audio: "¿Qué es mejor para usted, vivir en una ciudad grande o en un pueblo? ¿Por qué?" }),
];

// ---------- Tarea 4: diálogo en una situación simulada ----------

const oral4: Question[] = [
  speak(O4, 1, "Usted llega a un hotel. Tiene una reserva. Hable con el recepcionista (el examinador): diga su nombre, cuántas noches se queda y pregunte a qué hora es el desayuno.", ["Salam dan nama (Tengo una reserva a nombre de…).", "Jumlah malam (Me quedo tres noches).", "Bertanya jam sarapan dengan sopan."], "Buenas tardes. Tengo una reserva a nombre de Budi Santoso. Es una habitación individual para tres noches. ¿A qué hora es el desayuno, por favor? ¿Y dónde está el comedor?", ROL, { audio: "Buenas tardes, bienvenido al hotel Miramar. ¿En qué puedo ayudarle?" }),
  speak(O4, 1, "Usted llama por teléfono a un amigo (el examinador) para ir juntos al cine este fin de semana. Proponga una película, un día y una hora, y decidan dónde quedar.", ["Menyapa di telepon (¡Hola! Soy…).", "Mengajak dengan ¿Quieres…? / ¿Te apetece…?", "Usul hari, jam, dan tempat bertemu (¿Quedamos en…?)."], "¡Hola, Carlos! Soy Rina. Oye, ¿quieres ir al cine este fin de semana? Hay una película española nueva muy buena. ¿Te va bien el sábado a las siete? Podemos quedar en la puerta del cine a las seis y media.", ROL, { audio: "¿Sí? ¡Hola! ¿Qué tal?" }),
  speak(O4, 2, "Usted está en un restaurante. El camarero le trae un plato que usted no pidió y además la sopa está fría. Explique el problema al camarero (el examinador) y pida una solución.", ["Menjelaskan masalah dengan sopan (Perdone, pero…).", "Membedakan pesanan: pedí… / me ha traído…", "Meminta solusi (¿Me puede cambiar…?, ¿Me la puede calentar?)."], "Perdone, pero hay un problema. Yo pedí pollo con verduras y me ha traído pescado. Además, la sopa está fría. ¿Me puede traer el pollo, por favor? Y la sopa, ¿me la puede calentar? Gracias.", ROL, { audio: "¿Qué tal? ¿Todo bien por aquí?" }),
  speak(O4, 2, "Usted está en una oficina de turismo. Pida información al empleado (el examinador) sobre excursiones para mañana: adónde, a qué hora salen y cuánto cuestan. Elija una.", ["Meminta informasi (Quería información sobre…).", "Pertanyaan jam dan harga (¿A qué hora sale…? ¿Cuánto cuesta…?).", "Memilih dan memberi alasan singkat."], "Buenos días. Quería información sobre las excursiones de mañana. ¿Qué excursiones hay? ¿A qué hora sale el autobús y cuánto cuesta? Pues prefiero la excursión a la montaña, porque me gusta caminar. ¿Dónde compro la entrada?", ROL, { audio: "Buenos días, oficina de turismo. ¿Qué desea?" }),
  speak(O4, 3, "Usted acaba de llegar al aeropuerto y su maleta no ha llegado. Hable con el empleado (el examinador): explique qué pasó, describa la maleta y su contenido, y dé la dirección de su hotel.", ["Menjelaskan kejadian (Mi maleta no ha llegado / no salió).", "Deskripsi koper: warna, ukuran, bahan (es grande, azul, de plástico).", "Isi koper dan alamat hotel.", "Menanyakan kapan koper akan diantar (¿Cuándo me la van a llevar?)."], "Buenas tardes. Acabo de llegar en el vuelo de Yakarta y mi maleta no ha salido. Es una maleta grande, azul oscuro, con ruedas y una cinta roja. Dentro hay ropa, unos zapatos y regalos para mis amigos. Me alojo en el hotel Sol, en la calle Princesa, número diez. ¿Cuándo me la van a llevar?", ROL, { audio: "Buenas tardes. ¿Qué le ha pasado?" }),
  speak(O4, 3, "Usted llama a una clínica para cambiar su cita con el médico porque tiene que viajar. Explique el problema al recepcionista (el examinador), proponga otros días y confirme la nueva cita.", ["Identitas dan janji lama (Tengo cita el martes a las…).", "Alasan dengan tener que + infinitif.", "Mengusulkan alternatif dan menerima/menolak usulan.", "Mengulang janji baru untuk konfirmasi."], "Buenos días. Me llamo Dewi Lestari y tengo cita con el doctor Ruiz el martes a las diez. Tengo que cambiarla porque el martes tengo que viajar por trabajo. ¿Es posible el jueves o el viernes por la mañana? El viernes a las once me va muy bien. Entonces, el viernes a las once. Muchas gracias.", ROL, { audio: "Clínica San Rafael, buenos días. Dígame." }),
];

export const deleA2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectura1, ...lectura2, ...lectura3, ...lectura4,
    ...auditiva1, ...auditiva2, ...auditiva3, ...auditiva4, ...auditiva5,
    ...escritura1, ...escritura2,
    ...oral1, ...oral2, ...oral3, ...oral4,
  ],
  taskGroups: [
    { name: "Comprensión de lectura", tasks: [L1, L2, L3, L4] },
    { name: "Comprensión auditiva", tasks: [A1, A2, A3, A4, A5] },
    { name: "Expresión e interacción escritas", tasks: [E1, E2] },
    { name: "Expresión e interacción orales", tasks: [O1, O2, O3, O4] },
    // Bukan prueba resmi DELE A2, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Gramática y léxico (latihan dasar)", tasks: ["Gramática"] },
  ],
  taskAlias: {
    "Comprensión de lectura": L2,
    "Comprensión auditiva": A1,
    "Tarea 1": E1,
    "Tarea 1: monólogo": O1,
    "Tarea 4: conversación": O4,
  },
};
