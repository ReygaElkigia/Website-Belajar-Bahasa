import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELE A1: 9 soal per tarea objektif (3 per tahap), 9 isian formulir,
 * 6 teks pendek, dan 6 soal per tarea lisan, bertahap dari Dasar ke Mahir
 * (semuanya tetap level A1). Bagian «Tambahan» di bawah menggenapkan setiap
 * tugas objektif (termasuk Gramática dan Léxico) menjadi minimal 15 soal. Semua soal ditulis tim Tutur meniru jenis tugas
 * resmi Instituto Cervantes, bukan salinan soal resmi.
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

/** Pilihan ganda dengan urutan opsi tetap (huruf anuncio, lantai, hari). */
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

// ---------- Tarea 1: correo o carta, pilihan ganda ----------

const MAIL_1 =
  "Hola, Carmen:\n¿Qué tal? Yo estoy muy bien en Valencia. Vivo en un piso pequeño cerca de la playa. Por las mañanas estudio español en una academia y por las tardes trabajo en una cafetería. Los domingos voy a la playa con mis compañeros de clase.\n¿Vienes a visitarme en julio?\nUn beso,\nDewi";

const MAIL_2 =
  "Asunto: El sábado\n\nHola, Javier:\nEl sábado es el cumpleaños de mi hermana Lucía y vamos a hacer una fiesta en mi casa. Empieza a las nueve de la noche. Mi madre va a preparar una paella y yo voy a comprar las bebidas. ¿Puedes traer tu guitarra? A Lucía le encanta la música.\nMi casa está en la calle Mayor, número 15, tercer piso. Si vienes en metro, la estación más cercana es Sol.\nHasta el sábado,\nPablo";

const MAIL_3 =
  "Asunto: Desde Sevilla\n\nQuerida Ana:\n¿Cómo estás? Yo estoy muy contenta en Sevilla. Ahora trabajo en la recepción de un hotel del centro. Empiezo a las siete de la mañana y termino a las tres, así que tengo las tardes libres. Los lunes y los miércoles por la tarde voy a clase de flamenco y los viernes ceno con mis compañeros del hotel.\nEl único problema es el calor: en agosto hace cuarenta grados y no puedo salir a la calle por la tarde.\nEn octubre tengo una semana de vacaciones. ¿Por qué no vienes? Mi piso es pequeño, pero tiene un sofá cama para ti.\nUn abrazo muy fuerte,\nMarta";

const lectura1: Question[] = [
  ...choose(L1, 1, { passage: MAIL_1 }, [
    ["¿Dónde vive Dewi?", ["En un piso cerca de la playa.", "En una casa grande en el centro.", "En una residencia de estudiantes."], "«Vivo en un piso pequeño cerca de la playa.» Rumah besar dan asrama tidak disebut."],
    ["¿Qué hace Dewi por las tardes?", ["Trabaja en una cafetería.", "Estudia español.", "Va a la playa."], "Sore hari (por las tardes) ia bekerja di kafe. Belajar bahasa Spanyol pagi hari, ke pantai hari Minggu."],
    ["¿Para qué escribe Dewi a Carmen?", ["Para invitarla a Valencia.", "Para visitarla en julio.", "Para buscarle trabajo."], "«¿Vienes a visitarme en julio?» berarti Dewi mengundang Carmen datang ke Valencia, bukan Dewi yang berkunjung."],
  ]),
  ...choose(L1, 2, { passage: MAIL_2 }, [
    ["¿Por qué hay una fiesta?", ["Es el cumpleaños de la hermana de Pablo.", "Es el cumpleaños de Pablo.", "Es el cumpleaños de la madre de Pablo."], "«Es el cumpleaños de mi hermana Lucía»: yang berulang tahun adik/kakak perempuan Pablo."],
    ["¿Qué tiene que llevar Javier?", ["Su guitarra.", "Las bebidas.", "Una paella."], "Pablo bertanya «¿Puedes traer tu guitarra?». Minuman dibeli Pablo, paella dimasak ibunya."],
    ["¿Dónde vive Pablo?", ["En la calle Mayor, número 15.", "En la calle Sol, número 15.", "En la calle Mayor, número 3."], "Alamatnya calle Mayor 15, lantai tiga (tercer piso). Sol adalah nama stasiun metro, 3 adalah lantainya."],
  ]),
  ...choose(L1, 3, { passage: MAIL_3 }, [
    ["¿Qué hace Marta los lunes por la tarde?", ["Va a clase de baile.", "Trabaja en la recepción del hotel.", "Cena con sus compañeros."], "Senin dan Rabu sore ia ikut kelas flamenco (tarian). Ia bekerja pagi sampai jam tiga; makan malam bersama rekan hari Jumat."],
    ["¿Qué no le gusta a Marta de Sevilla?", ["El calor del verano.", "Su horario de trabajo.", "Su piso pequeño."], "«El único problema es el calor». Pisonya memang kecil, tetapi ia tidak mengeluh (ada sofa bed untuk Ana)."],
    ["¿Qué propone Marta a Ana?", ["Pasar unos días en su casa en octubre.", "Ir juntas a clase de flamenco en agosto.", "Buscar juntas un piso más grande."], "Marta libur seminggu di bulan Oktober dan mengajak Ana datang serta menginap di sofa bed-nya."],
  ]),
];

// ---------- Tarea 2: mencocokkan anuncio dengan orang ----------

const ADS_1 =
  "A. Clases de inglés para niños. Lunes y miércoles, de 17:00 a 18:00.\nB. Se vende mesa de cocina con cuatro sillas. Muy barata, 50 €.\nC. Busco compañero de piso. Habitación grande con ventana. 300 € al mes.\nD. Restaurante La Plaza. Menú del día, 12 €. Abierto todos los días.\nE. Gimnasio Activo. Clases de yoga de 7:00 a 8:00 de la mañana. ¡Primer mes gratis!\nF. Se busca camarero para los fines de semana. Llamar a Pedro (612 345 678).";

const ADS_2 =
  "A. Academia Sol. Cursos de español para extranjeros. Grupos de mañana y de tarde. 150 € al mes.\nB. Intercambio de idiomas. Soy Marta, hablo español y quiero practicar japonés. Podemos quedar los jueves en una cafetería.\nC. Profesora particular de español. Clases individuales en tu casa, solo por la tarde. 20 € la hora.\nD. Biblioteca municipal. Puedes llevar libros y películas en español a casa. Gratis con el carné de la biblioteca.\nE. Curso de cocina española. Aprende a hacer paella y tortilla. Sábados por la mañana.\nF. Club de conversación en inglés. Todos los martes a las 19:00 en el centro cultural. Entrada libre.";

const ADS_3 =
  "A. Alquilo piso en el centro. Dos dormitorios, cocina y baño. Sin muebles. 700 € al mes. No se aceptan animales.\nB. Alquilo estudio a cinco minutos de la universidad. Con muebles e internet. 450 € al mes. Ideal para estudiantes.\nC. Habitación en piso compartido con dos chicas. Cerca del metro. 350 € al mes. Solo chicas.\nD. Casa con jardín a 20 km de la ciudad. Tres dormitorios. 900 € al mes. Se aceptan perros y gatos.\nE. Habitación en casa de una familia española. Desayuno y cena incluidos. 500 € al mes.\nF. Piso de un dormitorio en el centro. Con muebles. 600 € al mes. Se aceptan animales pequeños.";

const ADS_PROMPT = "¿Qué anuncio es adecuado para esta persona?";

const lectura2: Question[] = [
  pick(L2, 1, { passage: ADS_1 }, `Luis quiere hacer deporte antes de ir al trabajo. ${ADS_PROMPT}`, LETTERS, 4, "E: kelas yoga jam 7–8 pagi, cocok sebelum berangkat kerja. Iklan lain tidak berhubungan dengan olahraga."),
  pick(L2, 1, { passage: ADS_1 }, `Sofía necesita una habitación para vivir. ${ADS_PROMPT}`, LETTERS, 2, "C: dicari teman sewa flat, ada kamar besar 300 € per bulan."),
  pick(L2, 1, { passage: ADS_1 }, `Tomás estudia de lunes a viernes y quiere trabajar el sábado y el domingo. ${ADS_PROMPT}`, LETTERS, 5, "F: dicari pelayan untuk akhir pekan (fines de semana = Sabtu dan Minggu)."),
  pick(L2, 2, { passage: ADS_2 }, `Kenji es japonés. Quiere hablar español con una persona nativa y no quiere pagar. ${ADS_PROMPT}`, LETTERS, 1, "B: Marta penutur asli bahasa Spanyol yang ingin belajar bahasa Jepang, jadi bertukar bahasa gratis. D gratis tetapi bukan percakapan; F percakapan bahasa Inggris."),
  pick(L2, 2, { passage: ADS_2 }, `Aisha trabaja por las mañanas y quiere clases de español en grupo. ${ADS_PROMPT}`, LETTERS, 0, "A: ada kelompok sore (grupos de tarde). C juga sore, tetapi kelasnya individual, bukan kelompok."),
  pick(L2, 2, { passage: ADS_2 }, `Ben quiere ver películas españolas en casa, pero no tiene mucho dinero. ${ADS_PROMPT}`, LETTERS, 3, "D: perpustakaan meminjamkan film berbahasa Spanyol untuk dibawa pulang, gratis."),
  pick(L2, 3, { passage: ADS_3 }, `Carlos y su mujer tienen dos hijos y un perro grande. No les importa vivir fuera de la ciudad. ${ADS_PROMPT}`, LETTERS, 3, "D: rumah tiga kamar di luar kota dan boleh membawa anjing. A tidak menerima hewan; F hanya satu kamar dan hanya hewan kecil."),
  pick(L2, 3, { passage: ADS_3 }, `Yuki estudia español y quiere vivir con españoles para practicar. No sabe cocinar. ${ADS_PROMPT}`, LETTERS, 4, "E: tinggal bersama keluarga Spanyol (bisa berlatih bicara) dan sarapan serta makan malam sudah termasuk."),
  pick(L2, 3, { passage: ADS_3 }, `Mark es estudiante. Quiere vivir solo, cerca de la universidad, y no tiene muebles. ${ADS_PROMPT}`, LETTERS, 1, "B: studio dekat universitas, sudah berperabot (con muebles). A tanpa perabot; C berbagi flat dan hanya untuk perempuan."),
];

// ---------- Tarea 3: menu, direktori, dan program kegiatan ----------

const MENU =
  "CAFETERÍA EL SOL\nBebidas: café 1,20 € · zumo de naranja 2,50 € · agua 1 €\nBocadillos: jamón 3,50 € · queso 3 € · tortilla 4 €\nPostres: helado 2,80 € · fruta 2 €";

const PLANTAS =
  "CENTRO COMERCIAL LAS PALMERAS\nPlanta baja: supermercado, farmacia, información\nPrimera planta: ropa de mujer, ropa de hombre, zapatería\nSegunda planta: libros y música, juguetes, electrónica\nTercera planta: restaurantes, cine\nSótano: aparcamiento";
const PLANTA_OPTS = ["Planta baja", "Primera planta", "Segunda planta", "Tercera planta"];

const PROGRAMA =
  "CENTRO CULTURAL LA LUZ · Actividades de la semana\nLunes, 18:00. Taller de pintura para adultos (traer ropa vieja).\nMartes, 17:30. Cuentos para niños de 3 a 6 años.\nMiércoles, 19:00. Concierto de guitarra clásica (entrada 5 €).\nJueves, 18:30. Club de lectura. Este mes hablamos de una novela de Isabel Allende.\nViernes, 20:00. Cine en versión original con subtítulos en español.\nSábado, 11:00. Visita guiada por el casco antiguo (salida desde la puerta del centro).";
const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

const lectura3: Question[] = [
  ...choose(L3, 1, { passage: MENU }, [
    ["Usted quiere una bebida de fruta. ¿Qué pide?", ["Zumo de naranja.", "Café.", "Agua."], "Zumo de naranja (jus jeruk) satu-satunya minuman dari buah."],
    ["¿Cuánto cuesta el bocadillo de queso?", ["3 €", "3,50 €", "4 €"], "Queso 3 €. 3,50 € harga jamón, 4 € harga tortilla."],
    ["Usted no come carne. ¿Qué bocadillo no puede pedir?", ["El de jamón.", "El de queso.", "El de tortilla."], "Jamón adalah daging (ham). Keju dan tortilla (telur dan kentang) tidak mengandung daging."],
  ]),
  pick(L3, 2, { passage: PLANTAS }, "Usted quiere comprar unas botas. ¿A qué planta va?", PLANTA_OPTS, 1, "Botas (sepatu bot) dijual di zapatería, lantai satu (primera planta)."),
  pick(L3, 2, { passage: PLANTAS }, "Usted tiene dolor de cabeza y necesita pastillas. ¿A qué planta va?", PLANTA_OPTS, 0, "Obat dibeli di farmacia, di lantai dasar (planta baja)."),
  pick(L3, 2, { passage: PLANTAS }, "Usted quiere comprar un regalo para un niño de cinco años. ¿A qué planta va?", PLANTA_OPTS, 2, "Hadiah untuk anak kecil: juguetes (mainan) di lantai dua (segunda planta)."),
  pick(L3, 3, { passage: PROGRAMA }, "A Elena le gusta leer y hablar de libros con otras personas. ¿Qué día va al centro cultural?", DIAS, 3, "Kamis ada club de lectura: membaca dan membahas novel bersama."),
  pick(L3, 3, { passage: PROGRAMA }, "Raúl quiere conocer la parte vieja de la ciudad. ¿Qué día va al centro cultural?", DIAS, 5, "Casco antiguo = bagian kota tua. Tur berpemandu ada hari Sabtu."),
  pick(L3, 3, { passage: PROGRAMA }, "Lola busca una actividad para su hija de cuatro años. ¿Qué día va al centro cultural?", DIAS, 1, "Selasa ada dongeng untuk anak 3–6 tahun. Lokakarya lukis hari Senin hanya untuk orang dewasa."),
];

// ---------- Tarea 4: teks pendek dengan pertanyaan ----------

const JORGE =
  "Me llamo Jorge y tengo 34 años. Soy mexicano, pero vivo en Barcelona desde hace cinco años. Soy enfermero y trabajo en un hospital, normalmente por la noche. Estoy casado y tengo una hija de dos años. En mi tiempo libre me gusta cocinar platos de mi país y montar en bici por la montaña. Busco una persona para practicar inglés. Yo puedo enseñar español.";

const lectura4: Question[] = [
  ...choose(L4, 1, { passage: "PISCINA MUNICIPAL\nHorario de verano: de 10:00 a 20:00.\nLunes cerrado." }, [
    ["¿Cuándo no puede ir usted a la piscina?", ["El lunes.", "El sábado por la mañana.", "El domingo a las cinco."], "«Lunes cerrado»: kolam renang tutup hari Senin. Hari lain buka jam 10.00–20.00."],
  ]),
  ...choose(L4, 1, { passage: "Mamá, estoy en el autobús. Llego a casa a las ocho, pero no tengo llaves. ¡Besos! Clara" }, [
    ["¿Qué problema tiene Clara?", ["No tiene llaves.", "Pierde el autobús.", "Llega tarde a clase."], "«No tengo llaves»: Clara tidak membawa kunci. Ia sudah di dalam bus."],
  ]),
  ...choose(L4, 1, { passage: "MUSEO DE ARTE\nAdultos: 8 €\nNiños menores de 12 años: gratis" }, [
    ["Un niño de diez años, ¿cuánto paga?", ["Nada.", "8 €.", "4 €."], "Anak di bawah 12 tahun gratis, jadi anak 10 tahun tidak membayar."],
  ]),
  ...choose(L4, 2, { passage: JORGE }, [
    ["¿Dónde trabaja Jorge?", ["En un hospital.", "En un restaurante mexicano.", "En una escuela de idiomas."], "Jorge perawat (enfermero) dan bekerja di rumah sakit. Memasak hanyalah hobinya."],
    ["¿Cuándo trabaja normalmente?", ["Por la noche.", "Por la mañana.", "Los fines de semana."], "«Trabajo en un hospital, normalmente por la noche.»"],
    ["¿Qué busca Jorge?", ["Una persona para hacer un intercambio de idiomas.", "Un profesor de cocina mexicana.", "Un compañero para montar en bici."], "Ia mencari orang untuk berlatih bahasa Inggris dan ia mengajari bahasa Spanyol: pertukaran bahasa."],
  ]),
  ...choose(L4, 3, { passage: "Estimados clientes:\nHoy la tienda abre a las 12:00 porque estamos contando los productos. Disculpen las molestias.\nLa dirección" }, [
    ["¿Qué pasa hoy en la tienda?", ["Abre más tarde de lo normal.", "Está cerrada todo el día.", "Cierra a las doce."], "Hari ini toko baru buka jam 12.00, jadi lebih siang dari biasanya. Jam 12 adalah jam buka, bukan jam tutup."],
  ]),
  ...choose(L4, 3, { passage: "AVISO A LOS VECINOS\nEl martes, de 9:00 a 14:00, no hay agua en el edificio por obras. Por favor, guarden agua el lunes por la noche.\nLa administración" }, [
    ["¿Qué tienen que hacer los vecinos?", ["Guardar agua antes del martes.", "Salir del edificio el martes.", "Llamar a la administración el lunes."], "Penghuni diminta menyimpan air Senin malam karena Selasa air mati."],
  ]),
  ...choose(L4, 3, { passage: "BILLETE JOVEN\n50 % de descuento para menores de 26 años. Es necesario enseñar el documento de identidad en el tren." }, [
    ["Usted tiene 24 años y compra un billete joven. ¿Qué tiene que llevar en el tren?", ["Su pasaporte o carné de identidad.", "Su carné de estudiante.", "Una foto pequeña."], "Wajib menunjukkan dokumen identitas (paspor atau KTP). Kartu pelajar tidak disebut; diskon berdasarkan umur, bukan status pelajar."],
  ]),
];

// =====================================================================
// Comprensión auditiva
// =====================================================================

// ---------- Tarea 1: dialog pendek ----------

const auditiva1: Question[] = [
  ...choose(A1, 1, { audio: "Hombre: Hola, ¿qué quieres tomar? Mujer: Un té con limón, por favor. Hombre: ¿Y para comer? Mujer: Nada, gracias." }, [
    ["¿Qué toma la mujer?", ["Un té con limón.", "Un café con leche.", "Un zumo de limón."], "Ia memesan «un té con limón» dan tidak makan apa-apa."],
  ]),
  ...choose(A1, 1, { audio: "Mujer: ¿Dónde están mis gafas? Hombre: Están en la mesa de la cocina, al lado del teléfono. Mujer: ¡Ah, sí! Gracias." }, [
    ["¿Dónde están las gafas?", ["En la cocina.", "En el dormitorio.", "En el baño."], "Kacamata ada di meja dapur (la mesa de la cocina), di sebelah telepon."],
  ]),
  ...choose(A1, 1, { audio: "Hombre: ¿Cuántos años tiene tu hermano? Mujer: Tiene doce años. Y mi hermana tiene ocho." }, [
    ["¿Cuántos años tiene el hermano?", ["12", "8", "2"], "Doce = 12. Delapan tahun (ocho) adalah umur adik perempuannya."],
  ]),
  ...choose(A1, 2, { audio: "Mujer: Perdone, ¿hay un banco por aquí? Hombre: Sí, siga todo recto y tome la segunda calle a la derecha. El banco está enfrente de una farmacia. Mujer: Muchas gracias." }, [
    ["¿Dónde está el banco?", ["Enfrente de una farmacia.", "Al lado de una farmacia.", "En la primera calle a la derecha."], "Enfrente de = di seberang. Jalannya yang kedua (segunda), bukan pertama."],
  ]),
  ...choose(A1, 2, { audio: "Hombre: ¿Qué vas a hacer este fin de semana? Mujer: El sábado voy a limpiar la casa y el domingo voy al campo con mis padres. Hombre: ¡Qué bien!" }, [
    ["¿Qué va a hacer la mujer el domingo?", ["Ir al campo con sus padres.", "Limpiar la casa.", "Ir al cine con amigos."], "Bersih-bersih rumah hari Sabtu; hari Minggu ia pergi ke pedesaan (campo) dengan orang tuanya."],
  ]),
  ...choose(A1, 2, { audio: "Mujer: Buenos días. Quiero un kilo de tomates y medio kilo de naranjas. Hombre: Muy bien. ¿Algo más? Mujer: No, nada más. ¿Cuánto es? Hombre: Son tres euros con cincuenta." }, [
    ["¿Cuánto paga la mujer?", ["3,50 €", "3,15 €", "13,50 €"], "«Tres euros con cincuenta» = 3,50 €. Cincuenta = 50, bukan quince (15)."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: ¿Vamos mañana al cine? Mujer: Mañana no puedo, tengo clase de inglés. ¿El jueves? Hombre: El jueves trabajo hasta tarde. ¿Y el viernes? Mujer: Perfecto, el viernes a las ocho." }, [
    ["¿Qué día van al cine?", ["El viernes.", "Mañana.", "El jueves."], "Besok si wanita ada kelas, Kamis si pria kerja sampai malam; mereka sepakat hari Jumat jam delapan."],
  ]),
  ...choose(A1, 3, { audio: "Mujer: ¿Te gusta tu nuevo piso? Hombre: Sí, mucho. Es pequeño, pero tiene mucha luz y está cerca de mi trabajo. Lo malo es que no tiene ascensor y vivo en un quinto. Mujer: Bueno, así haces deporte." }, [
    ["¿Qué problema tiene el piso?", ["No tiene ascensor.", "Está lejos del trabajo.", "Es muy oscuro."], "«Lo malo es que no tiene ascensor»: tidak ada lift padahal ia di lantai lima. Pisonya terang dan dekat kantor."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: Buenas tardes. Quería una camiseta azul de la talla M. Mujer: Lo siento, en azul solo tenemos la talla L. En la talla M la tenemos en blanco y en negro. Hombre: Pues la negra, por favor." }, [
    ["¿Qué camiseta compra el hombre?", ["Una negra de la talla M.", "Una azul de la talla L.", "Una blanca de la talla M."], "Biru ukuran M tidak ada, jadi ia memilih yang hitam (la negra) ukuran M."],
  ]),
];

// ---------- Tarea 2: pengumuman ----------

const VUELO =
  "Señores pasajeros, el vuelo con destino a Lima tiene un retraso de una hora. La nueva hora de salida es a las diecisiete treinta. El embarque es por la puerta B doce. Gracias.";

const MUSEO =
  "Bienvenidos al Museo de la Ciudad. Les informamos de que hoy la sala tres está cerrada. La visita guiada en español empieza a las doce en la entrada principal, y la visita en inglés, a la una. Recuerden que no está permitido hacer fotos con flash. La cafetería está en la segunda planta y cierra a las cinco.";

const auditiva2: Question[] = [
  ...choose(A2, 1, { audio: "Señores clientes, hoy tenemos una oferta especial. Dos kilos de naranjas por solo dos euros. Les esperamos en la sección de fruta." }, [
    ["¿Qué cuesta dos euros?", ["Dos kilos de naranjas.", "Un kilo de naranjas.", "Dos kilos de manzanas."], "Promonya dua kilo jeruk (naranjas) seharga dua euro."],
  ]),
  ...choose(A2, 1, { audio: "El tren con destino a Barcelona sale a las once y cuarto por la vía tres." }, [
    ["¿A qué hora sale el tren?", ["11:15", "11:45", "3:15"], "Once y cuarto = 11.15. Tres adalah nomor jalur (vía), bukan jamnya."],
  ]),
  ...choose(A2, 1, { audio: "Atención, por favor. Hoy la biblioteca cierra a las seis de la tarde. Mañana abre a las nueve." }, [
    ["¿A qué hora cierra hoy la biblioteca?", ["A las seis.", "A las nueve.", "A las siete."], "Hari ini tutup jam enam sore; jam sembilan adalah jam buka besok."],
  ]),
  ...choose(A2, 2, { audio: VUELO }, [
    ["¿Por qué puerta embarcan los pasajeros?", ["B12", "B2", "D12"], "«Puerta B doce» = B12."],
    ["¿A qué hora sale ahora el vuelo?", ["A las 17:30.", "A las 16:30.", "A las 7:30."], "Jam keberangkatan baru (nueva hora) 17.30 karena terlambat satu jam."],
  ]),
  ...choose(A2, 2, { audio: "Y ahora, el tiempo para mañana. En el norte va a llover todo el día y va a hacer frío. En el centro, nubes por la mañana y sol por la tarde. En el sur, mucho calor, con temperaturas de hasta treinta y ocho grados." }, [
    ["¿Qué tiempo va a hacer en el centro?", ["Nubes por la mañana y sol por la tarde.", "Lluvia y frío todo el día.", "Mucho calor todo el día."], "Wilayah tengah: berawan pagi, cerah sore. Hujan di utara, panas di selatan."],
  ]),
  ...choose(A2, 3, { audio: MUSEO }, [
    ["¿Dónde empieza la visita guiada en español?", ["En la entrada principal.", "En la sala tres.", "En la cafetería."], "Tur berbahasa Spanyol mulai jam dua belas di pintu masuk utama. Ruang tiga hari ini tutup."],
    ["¿Qué no se puede hacer en el museo?", ["Hacer fotos con flash.", "Visitar la segunda planta.", "Hacer la visita en inglés."], "«No está permitido hacer fotos con flash.» Tur berbahasa Inggris ada jam satu."],
  ]),
  ...choose(A2, 3, { audio: "Gimnasio Forma informa. Desde el próximo lunes, las clases de natación de la tarde cambian de horario. Las clases de los martes y los jueves empiezan a las siete, no a las seis. Las clases de los sábados no cambian. Para más información, pregunten en recepción." }, [
    ["¿Qué cambia en el gimnasio?", ["La hora de las clases de natación de los martes y jueves.", "El día de las clases de natación del sábado.", "El precio de las clases de natación."], "Kelas Selasa dan Kamis pindah dari jam enam ke jam tujuh. Kelas Sabtu tidak berubah; harga tidak disebut."],
  ]),
];

// ---------- Tarea 3: mencocokkan orang dengan informasi ----------

const FOTO =
  "Mujer: Mira, esta es una foto de mi familia. Hombre: ¿Quién es el chico del perro? Mujer: Es mi hermano Daniel. Le encantan los animales. Hombre: ¿Y la chica del libro? Mujer: Es mi prima Elena. Lee mucho. Hombre: ¿Y el señor de la guitarra? Mujer: Es mi abuelo Tomás. Toca muy bien.";
const FOTO_OPTS = ["Un perro.", "Un libro.", "Una guitarra.", "Una bicicleta.", "Una cámara."];

const SEMANA =
  "Hombre: Laura, ¿qué haces esta semana? Mujer: Pues el lunes tengo clase de alemán, el martes voy al dentista y el miércoles ceno con mi amiga Ana. Hombre: ¿Y el jueves? Mujer: El jueves voy al gimnasio, como siempre. Y el viernes voy a casa de mis padres.";
const SEMANA_OPTS = ["Tiene clase de alemán.", "Va al dentista.", "Cena con una amiga.", "Va al gimnasio.", "Visita a sus padres.", "Va al cine."];

const FIESTA =
  "Mujer: Bueno, para la fiesta del sábado, ¿quién trae qué? Hombre: Yo llevo las bebidas. Mujer: Vale. Carmen dice que hace una tarta. Hombre: ¿Y Luis? ¿Trae la música? Mujer: No, Luis no tiene altavoz. La música la trae Pilar. Luis trae el pan y el queso. Hombre: ¿Y tú? Mujer: Yo compro los platos y los vasos.";
const FIESTA_OPTS = ["Las bebidas.", "Una tarta.", "La música.", "El pan y el queso.", "Los platos y los vasos.", "Las flores."];

const auditiva3: Question[] = [
  pick(A3, 1, { audio: FOTO }, "¿Qué tiene Daniel en la foto?", FOTO_OPTS, 0, "«El chico del perro… es mi hermano Daniel.»"),
  pick(A3, 1, { audio: FOTO }, "¿Qué tiene Elena en la foto?", FOTO_OPTS, 1, "«La chica del libro… es mi prima Elena.»"),
  pick(A3, 1, { audio: FOTO }, "¿Qué tiene Tomás en la foto?", FOTO_OPTS, 2, "Kakeknya, Tomás, adalah pria yang membawa gitar."),
  pick(A3, 2, { audio: SEMANA }, "¿Qué hace Laura el martes?", SEMANA_OPTS, 1, "«El martes voy al dentista.»"),
  pick(A3, 2, { audio: SEMANA }, "¿Qué hace Laura el miércoles?", SEMANA_OPTS, 2, "Rabu ia makan malam dengan temannya, Ana."),
  pick(A3, 2, { audio: SEMANA }, "¿Qué hace Laura el viernes?", SEMANA_OPTS, 4, "«El viernes voy a casa de mis padres» = mengunjungi orang tuanya."),
  pick(A3, 3, { audio: FIESTA }, "¿Qué lleva Carmen a la fiesta?", FIESTA_OPTS, 1, "«Carmen dice que hace una tarta.»"),
  pick(A3, 3, { audio: FIESTA }, "¿Qué lleva Luis a la fiesta?", FIESTA_OPTS, 3, "Luis tidak membawa musik karena tidak punya pengeras suara; ia membawa roti dan keju."),
  pick(A3, 3, { audio: FIESTA }, "¿Qué lleva Pilar a la fiesta?", FIESTA_OPTS, 2, "«La música la trae Pilar»: Pilar menggantikan Luis membawa musik."),
];

// ---------- Tarea 4: pesan suara ----------

const GRANADA =
  "Hola, Ricardo, soy Elena. Te llamo por el viaje a Granada. Hay un cambio. No salimos el viernes por la tarde. Salimos el sábado a las ocho de la mañana, porque mi hermano trabaja el viernes. Vamos en el coche de mi hermano, así que no necesitamos comprar billetes de tren. El hotel ya está reservado. Ah, y lleva una chaqueta, porque por la noche hace frío en la montaña. Llámame esta noche, por favor. ¡Hasta luego!";

const auditiva4: Question[] = [
  ...choose(A4, 1, { audio: "Hola, Marta, soy Pedro. Estoy en la puerta del cine. ¿Dónde estás? La película empieza a las siete. Llámame, por favor." }, [
    ["¿Dónde está Pedro?", ["En la puerta del cine.", "En su casa.", "En la parada del autobús."], "«Estoy en la puerta del cine.»"],
  ]),
  ...choose(A4, 1, { audio: "Buenos días, le llamo de la clínica dental. Su cita es el jueves a las diez de la mañana. Gracias." }, [
    ["¿Cuándo es la cita?", ["El jueves por la mañana.", "El martes a las diez.", "El jueves por la tarde."], "Janjinya hari Kamis jam sepuluh pagi (de la mañana)."],
  ]),
  ...choose(A4, 1, { audio: "Hola, hijo, soy mamá. Hoy llego tarde a casa. Hay comida en la nevera. Un beso." }, [
    ["¿Qué dice la madre?", ["Hay comida en la nevera.", "No hay comida en casa.", "Llega pronto a casa."], "Ibu pulang terlambat (tarde) dan ada makanan di kulkas (nevera)."],
  ]),
  ...choose(A4, 2, { audio: "Hola, Sergio. Soy Raquel, tu compañera de clase. Mañana no puedo ir a la universidad porque estoy enferma. ¿Puedes darme después los apuntes de la clase de historia? Muchas gracias." }, [
    ["¿Qué necesita Raquel?", ["Los apuntes de historia.", "Un libro de historia.", "Ir al médico con Sergio."], "Raquel sakit dan meminta catatan (apuntes) kelas sejarah."],
  ]),
  ...choose(A4, 2, { audio: "Buenas tardes, soy Antonio, de la tienda de muebles. Su sofá ya está aquí. Podemos llevarlo a su casa el sábado por la mañana. Por favor, llame al seis cinco cero, dos tres cuatro, uno ocho nueve para confirmar." }, [
    ["¿Qué tiene que hacer la persona?", ["Llamar a la tienda para confirmar.", "Ir a la tienda el sábado.", "Comprar un sofá nuevo."], "Toko akan mengantar sofa hari Sabtu; pelanggan diminta menelepon untuk konfirmasi."],
  ]),
  ...choose(A4, 2, { audio: "Hola, Isabel, soy Mónica. Oye, el restaurante del viernes está cerrado. ¿Por qué no vamos a la pizzería de la plaza? Es más barata. Te espero allí a las nueve. Hasta luego." }, [
    ["¿Adónde van a ir el viernes?", ["A una pizzería.", "Al restaurante de siempre.", "A casa de Mónica."], "Restorannya tutup, jadi Mónica mengusulkan pizzeria di alun-alun."],
  ]),
  ...choose(A4, 3, { audio: GRANADA }, [
    ["¿Cuándo salen para Granada?", ["El sábado por la mañana.", "El viernes por la tarde.", "El sábado por la noche."], "Rencana berubah: bukan Jumat sore, tetapi Sabtu jam delapan pagi."],
    ["¿Cómo van a viajar?", ["En coche.", "En tren.", "En autobús."], "Mereka naik mobil kakak Elena, jadi tidak perlu tiket kereta."],
    ["¿Qué tiene que llevar Ricardo?", ["Una chaqueta.", "Los billetes de tren.", "La reserva del hotel."], "«Lleva una chaqueta» karena malam hari dingin. Hotel sudah dipesan."],
  ]),
];

// =====================================================================
// Expresión e interacción escritas
// =====================================================================

// ---------- Tarea 1: mengisi formulir ----------

type Fill = [display: string, answer: string, accept: string[] | undefined, explain: string];

const form = (level: Lv, passage: string, items: Fill[]): Question[] =>
  items.map(([display, answer, accept, explain]): Question => ({
    type: "type",
    task: E1,
    level,
    passage,
    prompt: "Complete el formulario con la información del texto.",
    display,
    answer,
    ...(accept ? { accept } : {}),
    explain,
  }));

const PUTRI = "Usted es Putri Lestari. Es indonesia, de Yogyakarta. Tiene 22 años y es estudiante. Quiere hacer un curso de español.";
const BUDI =
  "Usted se llama Budi Santoso. Nació en Surabaya el 14 de marzo de 1998. Ahora vive en Madrid, en la calle Alcalá, número 25. Es ingeniero y trabaja en una empresa de coches. Su número de móvil es el 655 123 987.";
const SARI =
  "Usted se llama Sari Wijaya y es profesora de inglés en Bali. Quiere hacer un curso de español de dos semanas en Salamanca, en agosto. Habla indonesio, inglés y un poco de japonés. Le gusta mucho la cocina y quiere vivir con una familia española.";

const escritura1: Question[] = [
  ...form(1, PUTRI, [
    ["Nombre: ___", "Putri", undefined, "Nombre = nama depan. Lestari adalah apellido (nama keluarga)."],
    ["Apellido: ___", "Lestari", undefined, "Apellido = nama keluarga/belakang."],
    ["Nacionalidad: ___", "indonesia", undefined, "Kewarganegaraan untuk perempuan: indonesia (laki-laki: indonesio). Dalam formulir ditulis huruf kecil."],
  ]),
  ...form(2, BUDI, [
    ["Lugar de nacimiento: ___", "Surabaya", ["Surabaya, Indonesia", "en Surabaya"], "Lugar de nacimiento = tempat lahir, bukan kota tempat tinggal sekarang (Madrid)."],
    ["Fecha de nacimiento (día/mes/año): ___", "14/03/1998", ["14/3/1998", "14-03-1998", "14-3-1998", "14.03.1998", "14.3.1998", "14/03/98", "14/3/98", "14 de marzo de 1998"], "Format Spanyol: hari/bulan/tahun. Marzo = bulan 3."],
    ["Profesión: ___", "ingeniero", ["es ingeniero", "un ingeniero"], "Profesión = pekerjaan. Empresa de coches adalah tempat kerjanya."],
  ]),
  ...form(3, SARI, [
    ["Otros idiomas (además del indonesio): ___", "inglés y japonés", ["inglés, japonés", "inglés japonés", "japonés y inglés", "japonés e inglés", "japonés, inglés", "inglés y un poco de japonés", "inglés, un poco de japonés"], "Selain bahasa Indonesia, Sari berbicara bahasa Inggris dan sedikit bahasa Jepang. Sebelum kata berawalan i- dipakai e: «japonés e inglés»."],
    ["Alojamiento (residencia / familia / hotel): ___", "familia", ["con una familia", "en familia", "una familia", "con familia", "familia española", "con una familia española", "en una familia", "en una familia española"], "«Quiere vivir con una familia española» → pilih familia."],
    ["Duración del curso: ___", "dos semanas", ["2 semanas"], "Kursusnya dua minggu. Agosto adalah bulannya, bukan durasinya."],
  ]),
];

// ---------- Tarea 2: teks pendek 20–30 kata ----------

const text = (level: Lv, prompt: string, points: string[], model: string, passage?: string): Question => ({
  type: "write",
  task: E2,
  level,
  prompt: `${prompt} Escriba entre 20 y 30 palabras.`,
  ...(passage ? { passage } : {}),
  minWords: 20,
  maxWords: 30,
  minutes: 15,
  checklist: [...points, "Salam pembuka dan penutup sesuai jenis teks.", "Kalimat sederhana dalam presente yang benar; 20–30 kata."],
  model,
});

const escritura2: Question[] = [
  text(
    1,
    "Usted no cena en casa esta noche. Escriba una nota a su compañero de piso: dónde está, a qué hora vuelve y pídale que compre pan.",
    ["Menyebut di mana Anda berada (Estoy en…).", "Jam pulang (Vuelvo a las…).", "Permintaan sopan membeli roti (¿Puedes…, por favor?)."],
    "Hola, Juan:\nEsta noche no ceno en casa. Estoy en casa de mi amiga Lola. Vuelvo a las once. ¿Puedes comprar pan, por favor? Gracias.\nRina",
  ),
  text(
    1,
    "Escriba un correo a un amigo español y preséntele a su familia: cuántas personas son, cómo se llaman y qué hacen.",
    ["Jumlah anggota keluarga (somos cuatro).", "Nama tiap orang (se llama…).", "Pekerjaan atau kegiatan (es médico, es estudiante)."],
    "Hola, Pablo:\nEn mi familia somos cuatro. Mi padre se llama Agus y es médico. Mi madre, Wati, es profesora. Mi hermano Dimas tiene diez años.\nUn abrazo,\nSinta",
  ),
  text(
    2,
    "Mañana no puede ir a clase. Escriba un mensaje a un compañero: explique por qué y pregúntele por los deberes.",
    ["Memberi tahu tidak bisa masuk (no puedo ir a clase).", "Alasan dengan porque.", "Pertanyaan tentang PR (¿Cuáles son los deberes…?)."],
    "Hola, Marcos:\nMañana no puedo ir a clase porque tengo cita con el médico. ¿Cuáles son los deberes para el lunes? ¿Me escribes, por favor? Gracias.\nAyu",
  ),
  text(
    2,
    "Usted busca un intercambio de idiomas. Escriba un anuncio para la escuela: quién es, qué idiomas habla, qué idioma quiere practicar y cuándo puede quedar.",
    ["Memperkenalkan diri (Me llamo…, soy…).", "Bahasa yang dikuasai dan yang ingin dilatih.", "Hari/jam bisa bertemu (Puedo quedar los…)."],
    "Me llamo Dian y soy indonesia. Hablo indonesio e inglés. Quiero practicar español con una persona nativa. Puedo quedar los martes y jueves por la tarde. Escríbeme, por favor.",
  ),
  text(
    3,
    "Usted está de viaje en Barcelona. Escriba una postal a un amigo: con quién está, qué tiempo hace, qué hace normalmente y cuándo vuelve.",
    ["Menjawab keempat poin dengan ringkas tanpa melewati 30 kata.", "Cuaca dengan hace (hace sol, hace calor).", "Kegiatan dengan penanda waktu (por la mañana, por la tarde)."],
    "Querido Andi:\nEstoy en Barcelona con mi hermana. Hace sol y calor. Por la mañana visitamos museos y por la tarde vamos a la playa. Vuelvo el domingo.\nBesos,\nNia",
  ),
  text(
    3,
    "Lea el correo de su amiga Lucía y contéstele. Responda a todas sus preguntas.",
    ["Menjawab ketiga pertanyaan: rumahnya seperti apa, dekat kantor atau tidak, ada apa di lingkungannya.", "Kata sifat sesuai gender (casa pequeña, bonita).", "Hay untuk menyebut tempat (hay un parque)."],
    "Hola, Lucía:\nMi nueva casa es pequeña, pero bonita y tiene mucha luz. Está cerca de mi trabajo. En mi barrio hay un parque y un supermercado.\nUn beso,\nFajar",
    "Hola:\n¿Qué tal tu nueva casa? ¿Cómo es? ¿Está cerca de tu trabajo? ¿Qué hay en tu barrio? ¡Escríbeme pronto!\nLucía",
  ),
];

// =====================================================================
// Expresión e interacción orales
// =====================================================================

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string, timing: { prepSeconds?: number; speakSeconds: number }, audio?: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  ...(audio ? { audio } : {}),
  ...timing,
  checklist,
  model,
});

const PRESENT = { prepSeconds: 60, speakSeconds: 90 };
const TEMA = { prepSeconds: 60, speakSeconds: 150 };
const CONV = { speakSeconds: 45 };
const ROL = { prepSeconds: 20, speakSeconds: 45 };

// ---------- Tarea 1: presentación personal ----------

const oral1: Question[] = [
  speak(O1, 1, "Preséntese: diga su nombre, su edad, su nacionalidad y dónde vive.", ["Me llamo…", "Tengo … años.", "Soy indonesio/indonesia.", "Vivo en…"], "Hola, me llamo Rizky. Tengo veinticinco años. Soy indonesio, de Medan, pero ahora vivo en Yakarta.", PRESENT),
  speak(O1, 1, "Hable de las lenguas que habla y diga por qué estudia español.", ["Hablo indonesio, inglés…", "Bahasa yang sedang dipelajari (Estudio español).", "Alasan dengan porque."], "Hablo indonesio y javanés, y también hablo un poco de inglés. Estudio español porque quiero viajar a España y me gusta mucho la música latina.", PRESENT),
  speak(O1, 2, "Hable de su trabajo o de sus estudios: qué hace, dónde y cuál es su horario.", ["Soy… / Estudio…", "Tempat (Trabajo en…, Estudio en la universidad de…).", "Jam kerja/kuliah (Empiezo a las…, termino a las…)."], "Soy estudiante de Economía en la Universidad de Bandung. Tengo clase de lunes a viernes. Empiezo a las ocho de la mañana y termino a las dos. Por la tarde estudio en la biblioteca.", PRESENT),
  speak(O1, 2, "Describa cómo es usted: su aspecto físico y su carácter.", ["Fisik dengan ser/tener/llevar (Soy alto, tengo el pelo negro, llevo gafas).", "Sifat dengan soy + kata sifat (simpático, tranquilo).", "Kata sifat sesuai gender."], "Soy bastante alta y delgada. Tengo el pelo largo y negro y los ojos marrones. Llevo gafas. Soy una persona alegre y simpática, pero un poco tímida.", PRESENT),
  speak(O1, 3, "Haga una presentación personal completa (1–2 minutos): nombre, edad, nacionalidad, residencia, lenguas, profesión o estudios y carácter.", ["Mencakup ketujuh poin secara berurutan.", "Memakai penghubung (y, pero, también, además).", "Berbicara 1–2 menit tanpa jeda panjang.", "Pelafalan jelas, terutama r, rr, dan j."], "Buenos días. Me llamo Sinta Dewi y tengo treinta años. Soy indonesia, de Surabaya, pero vivo en Bali desde hace tres años. Hablo indonesio, inglés y ahora estudio español. Soy recepcionista en un hotel y trabajo con muchos turistas. Por eso necesito hablar idiomas. Soy una persona abierta y trabajadora, pero también un poco nerviosa.", PRESENT),
  speak(O1, 3, "Preséntese y hable también de su familia y de sus aficiones. Explique por qué le gustan esas aficiones.", ["Data diri singkat.", "Keluarga (Tengo dos hermanos…).", "Hobi dengan me gusta / me encanta + infinitif.", "Alasan dengan porque."], "Me llamo Andi, tengo veintiocho años y soy de Makassar. Estoy casado y tengo un hijo pequeño. Tengo dos hermanas mayores. En mi tiempo libre me encanta nadar y cocinar. Me gusta nadar porque es relajante, y me gusta cocinar porque mi familia come conmigo los domingos.", PRESENT),
];

// ---------- Tarea 2: exposición de un tema ----------

const oral2: Question[] = [
  speak(O2, 1, "Hable de su casa: dónde está, cómo es y qué habitaciones tiene.", ["Lokasi (Mi casa está en…).", "Hay + jumlah ruangan (Hay tres dormitorios).", "Kata sifat (grande, pequeña, bonita)."], "Mi casa está en un barrio tranquilo de Yogyakarta. Es una casa pequeña, pero muy bonita. Tiene dos dormitorios, un salón, una cocina y un baño. También hay un jardín con flores. Mi habitación favorita es el salón porque es muy grande.", TEMA),
  speak(O2, 1, "Hable de su familia: quiénes son, cómo se llaman, cuántos años tienen y cómo son.", ["Anggota keluarga dan nama.", "Umur (tiene … años).", "Sifat atau fisik tiap orang."], "En mi familia somos cinco. Mi padre se llama Hadi y tiene cincuenta y cinco años. Es muy trabajador. Mi madre se llama Ani y es muy simpática. Tengo dos hermanos pequeños, Dodi y Lina. Son muy divertidos.", TEMA),
  speak(O2, 2, "Hable de un día normal en su vida: a qué hora se levanta, qué hace por la mañana, por la tarde y por la noche.", ["Verba refleksif (me levanto, me ducho, me acuesto).", "Jam (a las siete, a las ocho y media).", "Urutan waktu (primero, después, luego, por la noche)."], "Normalmente me levanto a las seis. Primero me ducho y desayuno arroz y té. A las siete y media voy al trabajo en moto. Trabajo hasta las cuatro. Después voy al gimnasio o al mercado. Por la noche ceno con mi familia, veo la televisión y me acuesto a las once.", TEMA),
  speak(O2, 2, "Hable de su tiempo libre: qué hace los fines de semana, con quién y qué le gusta hacer.", ["Kegiatan akhir pekan (Los sábados…).", "Dengan siapa (con mis amigos, con mi familia).", "Me gusta / no me gusta + infinitif.", "Kata frekuensi (siempre, a veces, nunca)."], "Los fines de semana no trabajo, así que tengo mucho tiempo libre. Los sábados por la mañana juego al fútbol con mis amigos. Por la tarde a veces voy al cine. Los domingos como en casa de mis abuelos. Me gusta mucho leer, pero no me gusta ver la televisión.", TEMA),
  speak(O2, 3, "Hable de su ciudad o su barrio: qué hay, qué se puede hacer, qué le gusta y qué no le gusta.", ["Hay / está untuk tempat.", "Se puede + infinitif (se puede pasear…).", "Me gusta… pero no me gusta… dengan alasan.", "Berbicara 2–3 menit secara teratur."], "Vivo en Bandung, una ciudad grande en las montañas de Java. En mi barrio hay muchas tiendas, dos mercados y un parque muy bonito. En la ciudad se puede comer muy bien y se puede visitar el volcán. Me gusta mucho Bandung porque no hace mucho calor y la gente es amable. Lo que no me gusta es el tráfico, porque hay muchos coches los fines de semana.", TEMA),
  speak(O2, 3, "Hable de la comida: qué come normalmente, a qué hora, cuál es su plato favorito y qué comida típica hay en su país.", ["Waktu makan (desayuno, como, ceno a las…).", "Hidangan favorit dan alasannya.", "Makanan khas negara (En Indonesia comemos…).", "Kosakata makanan yang tepat (arroz, pollo, verduras, picante)."], "Desayuno a las seis y media, normalmente arroz con huevo. Como a la una con mis compañeros de trabajo y ceno en casa a las siete. Mi plato favorito es el rendang. Es carne con muchas especias y es un poco picante. En Indonesia comemos mucho arroz, pollo y verduras, y nos gusta la comida picante.", TEMA),
];

// ---------- Tarea 3: conversación con el entrevistador ----------

const oral3: Question[] = [
  speak(O3, 1, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Menjawab pertanyaan secara langsung.", "Menambah satu detail (nama atau umur)."], "En mi familia somos cuatro personas: mis padres, mi hermana y yo. Mi hermana tiene quince años.", CONV, "¿Cuántas personas hay en su familia?"),
  speak(O3, 1, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Menjawab dengan es + kata sifat.", "Menyebut satu ruangan dengan tiene/hay."], "Mi casa es grande y tiene un jardín. Tiene tres dormitorios y una cocina muy bonita.", CONV, "¿Cómo es su casa?"),
  speak(O3, 2, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Kegiatan akhir pekan dalam presente.", "Kata frekuensi (normalmente, a veces).", "Konjugasi verba benar."], "Normalmente los sábados limpio la casa y voy al mercado. Los domingos a veces voy a la playa con mis amigos.", CONV, "¿Qué hace normalmente los fines de semana?"),
  speak(O3, 2, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Me levanto a las…", "Desayuno… (makanan dan minuman).", "Menjawab kedua bagian pertanyaan."], "Me levanto a las seis y cuarto. Desayuno pan con mantequilla y un café con leche.", CONV, "¿A qué hora se levanta y qué desayuna?"),
  speak(O3, 3, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Menjawab apa yang disukai dan tidak disukai.", "Alasan dengan porque.", "Memakai pero untuk kontras."], "Lo que más me gusta de mi ciudad es la comida, porque hay muchos restaurantes baratos. Pero no me gusta el tráfico, porque siempre llego tarde al trabajo.", CONV, "¿Qué le gusta más de su ciudad y qué no le gusta? ¿Por qué?"),
  speak(O3, 3, "Escuche la pregunta del entrevistador y responda con dos o tres frases.", ["Menyebut satu makanan khas.", "Menjelaskan bahan dan rasanya (es dulce, es picante, lleva…).", "Memberi saran sederhana (Tiene que probar…)."], "Un turista tiene que probar el nasi goreng. Es arroz frito con huevo, pollo y verduras. Es un poco picante, pero muy rico y barato.", CONV, "¿Qué comida típica de su país recomienda a un turista español? ¿Cómo es?"),
];

// ---------- Tarea 4: diálogos breves ----------

const oral4: Question[] = [
  speak(O4, 1, "Usted está en una cafetería. Escuche al camarero y pida una bebida y algo de comer.", ["Salam (Buenos días).", "Quiero… / Para mí…, por favor.", "Minuman dan makanan."], "Buenos días. Para mí, un café con leche y un bocadillo de queso, por favor.", ROL, "Hola, buenos días. ¿Qué va a tomar?"),
  speak(O4, 1, "Usted no conoce la ciudad. Una persona quiere ayudarle. Pregunte dónde está la estación de tren y dé las gracias.", ["Perdone, ¿dónde está…?", "¿Está lejos / cerca?", "Muchas gracias."], "Sí, gracias. Perdone, ¿dónde está la estación de tren? ¿Está lejos de aquí? Muchas gracias.", ROL, "Hola, ¿le puedo ayudar?"),
  speak(O4, 2, "Usted está en una tienda de ropa. Quiere unos pantalones. Diga la talla y el color que quiere y pregunte el precio.", ["Quería / Quiero unos pantalones.", "Talla dan warna (la talla 40, negros).", "¿Cuánto cuestan?"], "Buenas tardes. Quiero unos pantalones negros de la talla cuarenta. ¿Cuánto cuestan?", ROL, "Buenas tardes, ¿qué desea?"),
  speak(O4, 2, "Usted está en la estación de autobuses. Compre un billete de ida y vuelta a Toledo para mañana y pregunte a qué hora sale el autobús.", ["Un billete de ida y vuelta a…", "Waktu (para mañana).", "¿A qué hora sale…?"], "Hola. Quiero un billete de ida y vuelta a Toledo para mañana, por favor. ¿A qué hora sale el autobús?", ROL, "Hola, buenos días. Dígame."),
  speak(O4, 3, "Un compañero le invita al cine, pero usted no puede ese día. Dé las gracias, explique por qué no puede y proponga otro día.", ["Berterima kasih atas undangan.", "Menolak dengan sopan dan alasan (Lo siento, no puedo porque…).", "Mengusulkan hari lain (¿Qué tal el domingo?)."], "¡Muchas gracias! Lo siento, pero el sábado no puedo porque voy a casa de mis padres. ¿Qué tal el domingo por la tarde?", ROL, "Oye, ¿quieres venir al cine conmigo el sábado por la tarde?"),
  speak(O4, 3, "Usted está en una farmacia. Explique qué le pasa (dolor de cabeza y fiebre) y pregunte cuántas veces al día tiene que tomar las pastillas.", ["Me duele la cabeza / tengo dolor de cabeza.", "Tengo fiebre.", "¿Cuántas veces al día tengo que tomar…?"], "Buenas tardes. Me duele mucho la cabeza y tengo fiebre. ¿Tiene algo para eso? ¿Cuántas veces al día tengo que tomar las pastillas?", ROL, "Buenas tardes, ¿qué le pasa?"),
];

// =====================================================================
// Tambahan: agar setiap tugas objektif punya minimal 15 soal (5 per tahap)
// =====================================================================

const GR = "Gramática";
const LX = "Léxico";

// ---------- Lectura Tarea 1 ----------

const MAIL_4 =
  "Hola, Sofía:\nMe llamo Ayu y soy tu nueva compañera de clase. Soy de Indonesia y tengo diecinueve años. Ahora vivo en Madrid con una familia española, en la calle Goya. Mañana por la tarde no tenemos clase. ¿Quieres ir conmigo al museo del Prado?\nUn saludo,\nAyu";

const MAIL_5 =
  "Asunto: Mi nuevo trabajo\n\nHola, Tomás:\n¡Por fin tengo trabajo! Desde el lunes soy profesor de inglés en un colegio de Málaga. Trabajo de lunes a jueves, de nueve a dos. Los viernes no tengo clases, pero voy al colegio por la mañana para preparar las clases de la semana siguiente con los otros profesores.\nMis alumnos tienen entre diez y doce años. Son muy simpáticos, pero hablan mucho en clase.\nTodavía no tengo piso. Ahora vivo en un hotel pequeño cerca del colegio. Es cómodo, pero un poco caro. Este fin de semana voy a ver dos pisos en el centro.\n¿Y tú? ¿Qué tal en Londres? Escríbeme pronto.\nUn abrazo,\nRafael";

const lectura1b: Question[] = [
  ...choose(L1, 1, { passage: MAIL_4 }, [
    ["¿Con quién vive Ayu en Madrid?", ["Con una familia española.", "Con sus padres.", "Con Sofía."], "«Vivo en Madrid con una familia española». Orang tuanya tidak disebut, dan Sofía adalah teman sekelas barunya, bukan teman serumah."],
    ["¿Qué quiere hacer Ayu mañana por la tarde?", ["Ir al museo con Sofía.", "Ir a clase con Sofía.", "Visitar a su familia en Indonesia."], "Besok sore tidak ada kelas (no tenemos clase), jadi Ayu mengajak Sofía ke Museo del Prado. Indonesia hanya negara asal Ayu."],
  ]),
  ...choose(L1, 3, { passage: MAIL_5 }, [
    ["¿Qué hace Rafael los viernes por la mañana?", ["Prepara las clases con otros profesores.", "Da clase de inglés de nueve a dos.", "Va a ver pisos en el centro."], "Hari Jumat ia tidak mengajar, tetapi datang pagi untuk menyiapkan pelajaran bersama guru lain. Mengajar jam sembilan sampai dua itu Senin–Kamis; melihat flat dilakukan akhir pekan ini."],
    ["¿Qué dice Rafael del hotel?", ["Que es cómodo, pero un poco caro.", "Que está lejos del colegio.", "Que es incómodo, pero barato."], "«Es cómodo, pero un poco caro.» Hotelnya justru dekat sekolah (cerca del colegio), dan nyaman, bukan tidak nyaman serta tidak murah."],
  ]),
];

// ---------- Lectura Tarea 2 ----------

const ADS_4 =
  "A. Panadería Rosa. Pan y pasteles. Abierta todos los días desde las 7:00.\nB. Se vende bicicleta de niño. Color rojo. 40 €.\nC. Clases de piano para adultos. Martes y jueves por la tarde.\nD. Veterinario Dr. Gómez. Perros y gatos. De lunes a viernes.\nE. Se alquila garaje en la calle Luna. 60 € al mes.\nF. Busco persona para cuidar a un niño de tres años por las tardes.";

const ADS_5 =
  "A. Club de tenis. Clases para niños de 6 a 12 años. Sábados por la mañana.\nB. Piscina Azul. Abierta todos los días de 8:00 a 22:00. Clases de natación para adultos.\nC. Excursiones a pie por la montaña. Todos los domingos. Salida a las 8:00 desde la plaza Mayor.\nD. Se vende raqueta de tenis, casi nueva. 30 €.\nE. Escuela de baile. Salsa y tango. Viernes por la noche.\nF. Grupo de ciclistas. Paseos en bici por la ciudad los sábados por la tarde. Gratis.";

const ADS_6 =
  "A. Curso de fotografía online. Diez clases de una hora, los lunes a las 19:00. Necesitas una cámara.\nB. Curso de fotografía en el parque del Retiro. Sábados por la mañana. Puedes hacer las fotos con tu móvil.\nC. Curso de cocina italiana en nuestra escuela. Martes de 18:00 a 20:00. Grupos pequeños.\nD. Curso de cocina vegetariana online. Las clases están grabadas y puedes verlas cuando quieras.\nE. Curso intensivo de alemán. De lunes a viernes, de 9:00 a 13:00. Nivel principiante.\nF. Alemán para viajar. Jueves por la noche. Solo diez alumnos por clase.";

const lectura2b: Question[] = [
  pick(L2, 1, { passage: ADS_4 }, `Ana tiene un gato. El gato está enfermo. ${ADS_PROMPT}`, LETTERS, 3, "D: dokter hewan (veterinario) untuk anjing dan kucing. Iklan lain tidak berhubungan dengan hewan."),
  pick(L2, 1, { passage: ADS_4 }, `Miguel tiene un coche nuevo, pero no tiene dónde aparcar. ${ADS_PROMPT}`, LETTERS, 4, "E: garasi (garaje) disewakan 60 € per bulan, tempat memarkir (aparcar) mobil. B menjual sepeda, bukan tempat parkir."),
  pick(L2, 2, { passage: ADS_5 }, `Irene tiene cuarenta años y no sabe nadar. Quiere aprender. ${ADS_PROMPT}`, LETTERS, 1, "B: kolam renang dengan kelas renang untuk orang dewasa. A juga kelas olahraga, tetapi tenis dan hanya untuk anak 6–12 tahun."),
  pick(L2, 2, { passage: ADS_5 }, `Pablo trabaja de lunes a sábado. El domingo quiere salir de la ciudad y caminar. ${ADS_PROMPT}`, LETTERS, 2, "C: jalan kaki di gunung setiap hari Minggu. F bersepeda di dalam kota pada hari Sabtu, saat Pablo bekerja."),
  pick(L2, 3, { passage: ADS_6 }, `Lucía es enfermera y su horario de trabajo cambia cada semana. Quiere aprender a cocinar en casa. ${ADS_PROMPT}`, LETTERS, 3, "D: kelas memasak daring yang direkam, bisa ditonton kapan saja, cocok untuk jadwal yang berubah-ubah. C juga kelas memasak, tetapi jadwalnya tetap (Selasa 18.00–20.00) dan di sekolah."),
  pick(L2, 3, { passage: ADS_6 }, `Óscar no tiene cámara, pero quiere aprender a hacer fotos. Le gusta estar al aire libre. ${ADS_PROMPT}`, LETTERS, 1, "B: kursus foto di taman (di luar ruangan) dan boleh memakai ponsel. A juga kursus foto, tetapi daring dan wajib punya kamera."),
];

// ---------- Lectura Tarea 3 ----------

const PANADERIA =
  "PANADERÍA LA ESPIGA\nPan: barra 1 € · pan integral 1,50 €\nDulces: croissant 1,20 € · magdalena 0,80 € · tarta de chocolate 3 € (un trozo)\nBebidas: café 1,30 € · leche con cacao 1,60 €";

const EDIFICIO =
  "EDIFICIO SOL · Directorio\nPlanta baja: recepción, oficina de correos\nPrimera planta: academia de idiomas Hablamos\nSegunda planta: dentista Dra. Ruiz, peluquería Corte y Color\nTercera planta: agencia de viajes Mundo, gimnasio Fuerte";

const POLI =
  "POLIDEPORTIVO MUNICIPAL · Actividades de la semana\nLunes, 19:00. Baloncesto para adultos.\nMartes, 10:00. Gimnasia para mayores de 65 años.\nMiércoles, 18:00. Natación para niños de 6 a 10 años (traer gorro).\nJueves, 20:00. Yoga para principiantes.\nViernes, 17:00. Fútbol para chicos y chicas de 12 a 16 años.\nSábado, 9:00. Carrera popular por el parque (inscripción gratis).";

const lectura3b: Question[] = [
  ...choose(L3, 1, { passage: PANADERIA }, [
    ["¿Cuánto cuesta un croissant?", ["1,20 €", "1,30 €", "0,80 €"], "Croissant 1,20 €. 1,30 € adalah harga kopi, 0,80 € harga magdalena."],
    ["Usted quiere comer algo dulce de chocolate. ¿Qué pide?", ["Un trozo de tarta de chocolate.", "Una magdalena.", "Una barra de pan."], "Satu-satunya kue cokelat adalah tarta de chocolate. Magdalena memang manis, tetapi tidak disebut cokelat; barra adalah roti biasa."],
  ]),
  pick(L3, 2, { passage: EDIFICIO }, "Usted quiere cortarse el pelo. ¿A qué planta va?", PLANTA_OPTS, 2, "Memotong rambut di peluquería (salon rambut), di lantai dua (segunda planta), satu lantai dengan dokter gigi."),
  pick(L3, 2, { passage: EDIFICIO }, "Usted quiere comprar un billete de avión para sus vacaciones. ¿A qué planta va?", PLANTA_OPTS, 3, "Tiket pesawat dibeli di agencia de viajes (agen perjalanan), di lantai tiga (tercera planta)."),
  pick(L3, 3, { passage: POLI }, "Paco tiene catorce años y le encanta jugar en equipo con sus amigos. ¿Qué día va al polideportivo?", DIAS, 4, "Jumat ada sepak bola (permainan tim) untuk usia 12–16 tahun. Bola basket hari Senin juga permainan tim, tetapi hanya untuk orang dewasa."),
  pick(L3, 3, { passage: POLI }, "La abuela de Marta tiene setenta años. Quiere hacer ejercicio por la mañana con personas de su edad. ¿Qué día va al polideportivo?", DIAS, 1, "Selasa jam 10.00 ada senam untuk usia di atas 65 tahun. Lomba lari hari Sabtu juga pagi, tetapi bukan khusus untuk lansia."),
];

// ---------- Lectura Tarea 4 ----------

const VALERIA =
  "Me llamo Valeria y soy de Colombia. Tengo veintiocho años y vivo en Sevilla con mi novio, que es español. Soy cocinera en un restaurante del centro. Trabajo de martes a sábado, por la tarde y por la noche. Los domingos y los lunes descanso. Me gusta mucho ir al cine y pasear por el río. Busco a alguien para jugar al tenis los lunes por la mañana.";

const ALBA =
  "ESCUELA DE IDIOMAS ALBA\nEl curso de verano empieza el 1 de julio. Para hacer la matrícula, los alumnos nuevos tienen que venir a la secretaría con una foto y el pasaporte antes del 20 de junio.\nLas clases son de lunes a jueves. Los viernes hay excursiones, pero no son obligatorias.";

const lectura4b: Question[] = [
  ...choose(L4, 1, { passage: "PARQUE INFANTIL\nPara niños de 0 a 10 años.\nNo se permiten perros." }, [
    ["¿Qué no está permitido en el parque?", ["Entrar con perros.", "Jugar con niños de ocho años.", "Entrar con un bebé."], "«No se permiten perros»: anjing tidak boleh masuk. Taman ini untuk anak 0–10 tahun, jadi anak delapan tahun dan bayi boleh."],
  ]),
  ...choose(L4, 1, { passage: "Papá, estoy en casa de Lucía. Hacemos los deberes juntas. Vuelvo a las siete para cenar. Inés" }, [
    ["¿Dónde está Inés ahora?", ["En casa de Lucía.", "En el colegio.", "En casa con su padre."], "«Estoy en casa de Lucía»: ia mengerjakan PR di rumah Lucía. Sekolah tidak disebut, dan ia baru pulang ke rumah ayahnya jam tujuh."],
  ]),
  ...choose(L4, 2, { passage: VALERIA }, [
    ["¿Cuándo trabaja Valeria?", ["De martes a sábado.", "De lunes a viernes.", "Los domingos y los lunes."], "«Trabajo de martes a sábado». Senin–Jumat tidak sesuai, dan Minggu serta Senin justru hari liburnya (descanso)."],
    ["¿Qué busca Valeria?", ["Una persona para jugar al tenis.", "Un trabajo en un restaurante.", "Un amigo para ir al cine."], "Ia mencari teman main tenis Senin pagi. Ia sudah bekerja di restoran, dan ke bioskop hanya hobinya."],
  ]),
  ...choose(L4, 3, { passage: ALBA }, [
    ["¿Qué tiene que hacer un alumno nuevo antes del 20 de junio?", ["Ir a la secretaría con una foto y el pasaporte.", "Empezar las clases de verano.", "Hacer una excursión con la escuela."], "Pendaftaran (matrícula) dilakukan di sekretariat dengan foto dan paspor sebelum 20 Juni. Kelas baru mulai 1 Juli, dan tamasya ada pada hari Jumat selama kursus."],
    ["Según el texto, los viernes…", ["los alumnos pueden ir de excursión si quieren.", "todos los alumnos tienen que ir de excursión.", "hay clase como los otros días."], "Tamasyanya «no son obligatorias»: boleh ikut, boleh tidak, jadi tidak semua wajib ikut. Kelas hanya Senin sampai Kamis, jadi Jumat tidak ada kelas."],
  ]),
];

// ---------- Auditiva Tarea 1 ----------

const auditiva1b: Question[] = [
  ...choose(A1, 1, { audio: "Mujer: ¿Tienes hermanos? Hombre: Sí, tengo una hermana. Se llama Julia y es médica. Trabaja en un hospital." }, [
    ["¿Cuál es la profesión de Julia?", ["Médica.", "Profesora.", "Enfermera."], "«Es médica» = ia dokter. Ia memang bekerja di rumah sakit, tetapi sebagai dokter, bukan perawat (enfermera); guru (profesora) tidak disebut."],
  ]),
  ...choose(A1, 1, { audio: "Hombre: ¿A qué hora empieza la clase de español? Mujer: A las nueve. Hombre: ¿Y termina a las once? Mujer: No, termina a las doce." }, [
    ["¿A qué hora termina la clase?", ["A las doce.", "A las once.", "A las nueve."], "Kelas selesai jam dua belas (doce). Jam sebelas hanya tebakan si pria yang dibantah, dan jam sembilan adalah jam mulai."],
  ]),
  ...choose(A1, 3, { audio: "Mujer: ¿Qué vas a pedir? Hombre: Quiero pescado, pero hoy no hay. Mujer: ¿Por qué no pides pollo? Hombre: No, no me gusta mucho el pollo. Voy a pedir una ensalada y una tortilla." }, [
    ["¿Qué pide el hombre?", ["Una ensalada y una tortilla.", "Pescado.", "Pollo con ensalada."], "Ia ingin ikan, tetapi hari ini tidak ada. Ia juga menolak ayam karena kurang suka, jadi ia memesan salad dan tortilla."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: ¿Cómo vas al trabajo? Mujer: Normalmente voy en bici, porque es rápido y barato. Hombre: ¿Y cuando llueve? Mujer: Cuando llueve voy en metro. El autobús tarda mucho." }, [
    ["¿Cómo va la mujer al trabajo cuando llueve?", ["En metro.", "En bici.", "En autobús."], "Biasanya ia naik sepeda, tetapi saat hujan naik metro. Bus tidak ia pakai karena lama (tarda mucho)."],
  ]),
];

// ---------- Auditiva Tarea 2 ----------

const TREN =
  "Bienvenidos al tren con destino a Málaga. Próxima parada, Córdoba. La cafetería está en el coche número cuatro y abre hasta las ocho de la tarde. Les recordamos que no está permitido fumar en el tren.";

const EXCURSION =
  "Información para los alumnos del curso de español. Mañana, miércoles, no hay clase por la mañana, porque los profesores tienen una reunión. Las clases de la tarde son normales, a las cuatro. El jueves vamos de excursión a Segovia. El autobús sale a las ocho y media de la puerta de la escuela. Hay que llevar comida y agua. La entrada al museo está incluida.";

const auditiva2b: Question[] = [
  ...choose(A2, 1, { audio: "Atención, por favor. El supermercado cierra en quince minutos. Muchas gracias." }, [
    ["¿Cuándo cierra el supermercado?", ["En quince minutos.", "En cinco minutos.", "En cincuenta minutos."], "Quince = 15. Cinco = 5 dan cincuenta = 50, bunyinya mirip tetapi angkanya lain."],
  ]),
  ...choose(A2, 1, { audio: "Señores pasajeros, el autobús con destino a Toledo sale por la puerta número siete. Gracias." }, [
    ["¿Por qué puerta sale el autobús a Toledo?", ["Por la puerta 7.", "Por la puerta 6.", "Por la puerta 17."], "Siete = 7. Seis = 6, dan diecisiete = 17."],
  ]),
  ...choose(A2, 2, { audio: TREN }, [
    ["¿Dónde está la cafetería?", ["En el coche cuatro.", "En el coche ocho.", "En la estación de Córdoba."], "Kafetaria ada di gerbong (coche) nomor empat. Delapan adalah jam tutupnya, dan Córdoba adalah perhentian berikutnya."],
    ["¿Cuál es la próxima parada?", ["Córdoba.", "Málaga.", "Sevilla."], "«Próxima parada, Córdoba.» Málaga adalah tujuan akhir kereta, dan Sevilla tidak disebut."],
  ]),
  ...choose(A2, 3, { audio: EXCURSION }, [
    ["¿Qué pasa mañana por la mañana?", ["No hay clase.", "Hay clase a las cuatro.", "Los alumnos van de excursión."], "Besok pagi tidak ada kelas karena para guru rapat. Kelas jam empat adalah kelas sore, dan tamasya ke Segovia hari Kamis."],
    ["¿Qué tienen que llevar los alumnos a la excursión?", ["Comida y agua.", "Dinero para entrar al museo.", "Su libro de español."], "«Hay que llevar comida y agua.» Tiket museum sudah termasuk (incluida), jadi tidak perlu uang; buku tidak disebut."],
  ]),
];

// ---------- Auditiva Tarea 3 ----------

const ANIMALES =
  "Hombre: ¿Tus amigos tienen animales? Mujer: Sí. Carlos tiene un gato blanco. Rosa tiene dos peces. Hombre: ¿Y Mario? Mujer: Mario tiene un perro muy grande.";
const ANIMALES_OPTS = ["Un gato.", "Dos peces.", "Un perro.", "Un pájaro.", "Un caballo."];

const TRABAJOS =
  "Mujer: ¿Dónde trabajan tus hermanos? Hombre: Mi hermano Jaime trabaja en un banco y mi hermana Nuria es profesora en un colegio. Mujer: ¿Y el pequeño, Raúl? Hombre: Raúl estudia Medicina en la universidad. Pero los sábados trabaja en un supermercado.";
const TRABAJOS_OPTS = ["En un banco.", "En un colegio.", "En la universidad.", "En un supermercado.", "En un hospital.", "En una tienda de ropa."];

const REGALOS =
  "Hombre: ¿Qué regalamos a tu familia en Navidad? Mujer: A mi padre le encanta leer. ¿Un libro? Hombre: Ya tiene muchos. Mejor una corbata. Mujer: Vale. Mi madre siempre tiene frío. ¿Una bufanda? Hombre: Perfecto. ¿Y tu abuela? Mujer: A ella le gustan mucho las plantas, pero ya tiene muchas en casa. Le compramos unas flores.";
const REGALOS_OPTS = ["Un libro.", "Una corbata.", "Una bufanda.", "Unas flores.", "Un perfume.", "Una planta."];

const auditiva3b: Question[] = [
  pick(A3, 1, { audio: ANIMALES }, "¿Qué tiene Rosa?", ANIMALES_OPTS, 1, "«Rosa tiene dos peces» = dua ekor ikan. Kucing putih milik Carlos."),
  pick(A3, 1, { audio: ANIMALES }, "¿Qué tiene Mario?", ANIMALES_OPTS, 2, "«Mario tiene un perro muy grande» = anjing yang sangat besar."),
  pick(A3, 2, { audio: TRABAJOS }, "¿Dónde trabaja Nuria?", TRABAJOS_OPTS, 1, "Nuria guru (profesora) di sekolah (colegio). Bank adalah tempat kerja Jaime."),
  pick(A3, 2, { audio: TRABAJOS }, "¿Dónde trabaja Raúl los sábados?", TRABAJOS_OPTS, 3, "Raúl kuliah kedokteran di universitas, tetapi setiap Sabtu bekerja di supermarket. Universitas tempat ia belajar, bukan bekerja; rumah sakit tidak disebut."),
  pick(A3, 3, { audio: REGALOS }, "¿Qué regalan al padre?", REGALOS_OPTS, 1, "Ayahnya suka membaca, tetapi bukunya sudah banyak; maka mereka memilih dasi (corbata)."),
  pick(A3, 3, { audio: REGALOS }, "¿Qué regalan a la abuela?", REGALOS_OPTS, 3, "Nenek suka tanaman, tetapi sudah punya banyak di rumah; jadi mereka membelikan bunga (unas flores), bukan tanaman."),
];

// ---------- Auditiva Tarea 4 ----------

const REUNION =
  "Hola, Ana, soy Andrés, del trabajo. Mañana la reunión no es a las diez. Es a las once y media, en la sala dos. Ah, y trae tu ordenador, por favor. Gracias.";

const TIA_ROSA =
  "Hola, Beatriz, soy tu tía Rosa. Te llamo por la comida del domingo. Al final no comemos en mi casa, porque estamos pintando la cocina. Vamos a un restaurante cerca de la playa, el Mirador. La mesa es para las dos. Tu tío no puede ir a buscarte en coche, así que tienes que coger el autobús número doce. Si hay algún problema, llama a mi móvil. Un beso.";

const auditiva4b: Question[] = [
  ...choose(A4, 1, { audio: "Hola, Luis, soy Carmen. Estoy en el supermercado. ¿Quieres leche o zumo? Llámame, por favor." }, [
    ["¿Qué quiere saber Carmen?", ["Si Luis quiere leche o zumo.", "Dónde está Luis.", "A qué hora llega Luis."], "Carmen ada di supermarket dan bertanya Luis mau susu atau jus. Ia tidak menanyakan di mana Luis, juga tidak menanyakan jam."],
  ]),
  ...choose(A4, 1, { audio: "Buenos días, le llamamos de la biblioteca. Su libro ya está aquí. Puede venir de lunes a viernes, de nueve a dos. Gracias." }, [
    ["¿Qué días puede ir a la biblioteca?", ["De lunes a viernes.", "Solo los sábados.", "Todos los días."], "«Puede venir de lunes a viernes» = Senin sampai Jumat. Sabtu tidak disebut, jadi bukan setiap hari."],
  ]),
  ...choose(A4, 2, { audio: REUNION }, [
    ["¿A qué hora es la reunión?", ["A las once y media.", "A las diez.", "A las dos."], "Rapat pindah dari jam sepuluh ke jam setengah dua belas (once y media). Dos adalah nomor ruangan (sala dos)."],
    ["¿Qué tiene que llevar Ana?", ["Su ordenador.", "Unos documentos.", "Un café."], "«Trae tu ordenador» = bawa komputermu. Dokumen dan kopi tidak disebut."],
  ]),
  ...choose(A4, 3, { audio: TIA_ROSA }, [
    ["¿Dónde es la comida del domingo?", ["En un restaurante cerca de la playa.", "En casa de la tía Rosa.", "En casa de Beatriz."], "Mereka tidak makan di rumah Rosa karena dapurnya sedang dicat; mereka ke restoran El Mirador dekat pantai. Rumah Beatriz tidak disebut."],
    ["¿Cómo va a ir Beatriz?", ["En autobús.", "En el coche de su tío.", "A pie."], "Pamannya tidak bisa menjemput dengan mobil, jadi Beatriz harus naik bus nomor dua belas. Jalan kaki tidak disebut."],
  ]),
];

// ---------- Escritura Tarea 1 ----------

const AGUS = "Usted es Agus Pratama. Es indonesio, de Medan. Tiene 30 años y es cocinero. Vive en Málaga.";
const MAYA = "Usted se llama Maya Kusuma. Es de Bandung, pero ahora vive en Barcelona, en la calle Aragón. Es enfermera y por las tardes estudia español.";
const RUDI =
  "Usted se llama Rudi Hartono y trabaja por las mañanas en una tienda de móviles en Valencia. Quiere hacer un curso de español, pero solo puede ir a clase después del trabajo. No le gusta llevar dinero en efectivo y siempre paga con tarjeta.";

const escritura1b: Question[] = [
  ...form(1, AGUS, [
    ["Edad: ___", "30", ["30 años", "treinta", "treinta años", "tengo 30 años"], "Edad = umur. Agus berumur 30 tahun; cukup tulis angkanya."],
    ["Profesión: ___", "cocinero", ["es cocinero", "un cocinero", "soy cocinero"], "Profesión = pekerjaan. Cocinero = juru masak; Málaga adalah kota tempat tinggalnya, bukan pekerjaan."],
  ]),
  ...form(2, MAYA, [
    ["Ciudad de residencia: ___", "Barcelona", ["en Barcelona", "Barcelona, España", "Barcelona España", "vivo en Barcelona"], "Ciudad de residencia = kota tempat tinggal sekarang, yaitu Barcelona. Bandung adalah kota asalnya."],
  ]),
  ...form(3, RUDI, [
    ["Horario del curso (mañana / tarde): ___", "tarde", ["por la tarde", "de tarde", "la tarde", "tardes", "por las tardes", "de tardes", "las tardes", "en la tarde", "a la tarde"], "Rudi bekerja pagi hari dan hanya bisa ikut kelas setelah bekerja, jadi pilih tarde (sore), bukan mañana."],
    ["Forma de pago (efectivo / tarjeta): ___", "tarjeta", ["con tarjeta", "la tarjeta", "tarjeta de crédito", "tarjeta de débito", "con tarjeta de crédito", "con tarjeta de débito", "pago con tarjeta"], "Rudi tidak suka membawa uang tunai (efectivo) dan selalu membayar dengan kartu, jadi pilih tarjeta."],
  ]),
];

// ---------- Gramática dan Léxico (latihan dasar) ----------

const gramatica: Question[] = [
  ...choose(GR, 1, {}, [
    ["Nosotros ___ en un piso pequeño.", ["vivimos", "vivís", "viven", "vivo"], "Subjek nosotros (kami) memakai akhiran -imos: vivimos. Vivís untuk vosotros, viven untuk ellos, vivo untuk yo."],
    ["Ella ___ café todas las mañanas.", ["toma", "tomo", "tomas", "tomamos"], "Subjek ella (dia perempuan) memakai bentuk orang ketiga: toma. Tomo untuk yo, tomas untuk tú, tomamos untuk nosotros."],
    ["Me ___ el chocolate.", ["gusta", "gustan", "gusto", "gustas"], "Yang disukai, el chocolate, tunggal, jadi gusta. Gustan untuk benda jamak; me gusto berarti «aku suka diriku» dan me gustas «aku suka kamu», keduanya tidak cocok dengan el chocolate."],
    ["___ casa de Pedro es muy grande.", ["La", "El", "Los", "Un"], "Casa adalah kata benda feminin tunggal, jadi artikelnya la. El dan un untuk maskulin tunggal, los untuk maskulin jamak."],
    ["¿___ años tienes?", ["Cuántos", "Cuántas", "Qué", "Cómo"], "Menanyakan jumlah memakai cuánto; años maskulin jamak, jadi cuántos, bukan cuántas (feminin). Qué dan cómo tidak dipakai di depan años untuk menanyakan umur."],
  ]),
  ...choose(GR, 3, {}, [
    ["Por las mañanas, mi hermano y yo ___ a las siete.", ["nos levantamos", "se levantan", "me levanto", "levantamos"], "«Mi hermano y yo» = nosotros, dan bangun tidur memakai verba refleksif levantarse: nos levantamos. Se levantan untuk ellos, me levanto untuk yo; levantamos tanpa nos berarti «kami mengangkat (sesuatu)»."],
    ["¿A qué hora ___ la película?", ["empieza", "empeza", "empiezan", "empezamos"], "Dalam presente, empezar berubah e → ie pada bentuk yo, tú, él/ella, dan ellos (bukan nosotros/vosotros), jadi la película empieza. Empeza bukan bentuk yang benar; empiezan jamak, padahal la película tunggal; empezamos untuk nosotros."],
    ["Mañana mis amigos y yo ___ a visitar el museo.", ["vamos", "van", "voy", "vais"], "«Mis amigos y yo» = nosotros, jadi ir a + infinitif menjadi vamos a visitar. Van untuk ellos, voy untuk yo, vais untuk vosotros."],
    ["A mi madre ___ gustan las flores.", ["le", "les", "me", "la"], "«A mi madre» adalah satu orang (dia), jadi pronomnya le. Les untuk mereka, me untuk saya, dan la tidak dipakai dengan gustar."],
    ["En verano ___ mucho calor en Sevilla.", ["hace", "es", "está", "son"], "Cuaca dinyatakan dengan hacer: hace calor, hace frío. Es dan está tidak dipakai dengan calor; son (ser jamak) tidak dipakai untuk cuaca."],
  ]),
];

const lexico: Question[] = [
  ...choose(LX, 1, {}, [
    ["El padre de mi padre es mi ___.", ["abuelo", "tío", "hermano", "primo"], "Ayah dari ayah = kakek (abuelo). Tío = paman, hermano = saudara laki-laki, primo = sepupu laki-laki."],
    ["Tengo sed. Quiero un vaso de ___.", ["agua", "pan", "queso", "arroz"], "Tengo sed = saya haus, jadi minum air (agua). Pan (roti), queso (keju), dan arroz (nasi) adalah makanan, bukan minuman."],
    ["Después del lunes viene el ___.", ["martes", "miércoles", "domingo", "jueves"], "Urutan hari: lunes (Senin), martes (Selasa), miércoles (Rabu), jueves (Kamis). Miércoles dan jueves datang lebih belakang, dan domingo (Minggu) datang sebelum lunes."],
    ["Escribo una carta con un ___.", ["bolígrafo", "plato", "vaso", "zapato"], "Bolígrafo = pulpen, alat untuk menulis. Plato = piring, vaso = gelas, zapato = sepatu."],
    ["Doce más tres son ___.", ["quince", "trece", "cinco", "dieciséis"], "12 + 3 = 15 = quince. Trece = 13, cinco = 5, dieciséis = 16."],
  ]),
  ...choose(LX, 2, {}, [
    ["Llevo un abrigo porque hace ___.", ["frío", "calor", "playa", "verano"], "Mantel (abrigo) dipakai saat dingin: hace frío. Hace calor justru panas; «hace playa» dan «hace verano» bukan ungkapan cuaca."],
    ["El hijo de mi hermano es mi ___.", ["sobrino", "nieto", "primo", "tío"], "Anak laki-laki saudara kandung = keponakan (sobrino). Nieto = cucu, primo = sepupu, tío = paman."],
    ["Para comprar medicinas voy a la ___.", ["farmacia", "panadería", "biblioteca", "peluquería"], "Obat dibeli di apotek (farmacia). Panadería = toko roti, biblioteca = perpustakaan, peluquería = salon rambut."],
  ]),
  ...choose(LX, 3, {}, [
    ["Lo contrario de «abrir» es ___.", ["cerrar", "salir", "empezar", "entrar"], "Abrir = membuka, lawannya cerrar = menutup. Salir (keluar) adalah lawan dari entrar (masuk), dan empezar berarti mulai."],
    ["Necesito un ___ de tren para ir a Valencia.", ["billete", "sello", "sobre", "pasaporte"], "Billete de tren = tiket kereta. Sello = perangko, sobre = amplop, pasaporte = paspor; ketiganya tidak dipakai dengan «de tren»."],
    ["Me duele mucho un diente. Tengo que ir al ___.", ["dentista", "veterinario", "peluquero", "camarero"], "Sakit gigi → dokter gigi (dentista). Veterinario = dokter hewan, peluquero = penata rambut, camarero = pelayan restoran."],
    ["¿Qué palabra no es ropa?", ["cuchara", "camisa", "falda", "chaqueta"], "Cuchara = sendok, alat makan. Camisa = kemeja, falda = rok, chaqueta = jaket; ketiganya pakaian."],
    ["En el restaurante, después de comer, pido la ___ para pagar.", ["cuenta", "carta", "mesa", "sopa"], "La cuenta = tagihan, diminta untuk membayar. La carta = daftar menu, diminta sebelum memesan; mesa = meja, sopa = sup."],
  ]),
];

export const deleA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectura1, ...lectura2, ...lectura3, ...lectura4, ...auditiva1, ...auditiva2, ...auditiva3, ...auditiva4, ...escritura1, ...escritura2, ...oral1, ...oral2, ...oral3, ...oral4,
    ...lectura1b, ...lectura2b, ...lectura3b, ...lectura4b, ...auditiva1b, ...auditiva2b, ...auditiva3b, ...auditiva4b, ...escritura1b, ...gramatica, ...lexico,
  ],
  taskGroups: [
    { name: "Comprensión de lectura", tasks: [L1, L2, L3, L4] },
    { name: "Comprensión auditiva", tasks: [A1, A2, A3, A4] },
    { name: "Expresión e interacción escritas", tasks: [E1, E2] },
    { name: "Expresión e interacción orales", tasks: [O1, O2, O3, O4] },
    // Bukan prueba resmi DELE A1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Gramática y léxico (latihan dasar)", tasks: ["Gramática", "Léxico"] },
  ],
  taskAlias: {
    "Comprensión de lectura": L1,
    "Comprensión auditiva": A1,
    "Expresión e interacción escritas": E2,
    "Expresión escrita: formulario": E1,
    "Expresión oral: presentación": O1,
  },
};
