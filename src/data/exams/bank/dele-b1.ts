import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal DELE B1: 9 soal per tarea objektif (3 per tahap), 6 soal per tarea
 * menulis, dan 6 soal per tarea lisan, bertahap dari Dasar ke Mahir (semuanya
 * tetap level B1). Semua soal ditulis tim Tutur meniru jenis tugas resmi
 * Instituto Cervantes, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

const L1 = "Lectura Tarea 1";
const L2 = "Lectura Tarea 2";
const L3 = "Lectura Tarea 3";
const L4 = "Lectura Tarea 4";
const L5 = "Lectura Tarea 5";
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

/** Pilihan ganda dengan urutan opsi tetap (huruf teks, daftar fragmen atau pernyataan). */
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

// ---------- Tarea 1: mencocokkan orang dengan teks ----------

const LIBROS =
  "RECOMENDACIONES DE LA LIBRERÍA\n\nA. «El jardín de las mariposas». Novela romántica ambientada en un pueblo andaluz de los años cincuenta: la historia de amor entre una maestra y un médico. Ideal para leer en la playa.\nB. «Cocina sin prisas». Más de cien recetas fáciles que se preparan en menos de veinte minutos, con ingredientes que se encuentran en cualquier supermercado.\nC. «Misterio en el expreso». Una inspectora de policía tiene que descubrir quién ha robado un cuadro famoso. Una novela policíaca llena de sorpresas que no podrá dejar de leer hasta la última página.\nD. «Mi primer huerto». Guía práctica para cultivar verduras y hierbas aromáticas en el balcón o la terraza, aunque tenga muy poco espacio. Con ilustraciones.\nE. «La vuelta al mundo en bicicleta». El periodista Mateo Ruiz cuenta los dos años que pasó recorriendo cuarenta países en bicicleta. Con fotos y anécdotas.\nF. «Cuentos para dormir». Veinte cuentos cortos con dibujos de colores para leer con niños de tres a seis años antes de ir a la cama.";

const CASAS =
  "CASAS RURALES\n\nA. Casa Los Robles (Asturias). Casa de piedra para ocho personas, a diez minutos de la playa. Se admiten mascotas. Estancia mínima: tres noches.\nB. El Molino (Teruel). Antiguo molino junto al río, rodeado de montañas y de rutas de senderismo. No hay wifi ni televisión: aquí se viene a desconectar.\nC. Finca La Encina (Extremadura). Granja con animales: los niños pueden dar de comer a las gallinas y montar a caballo. Piscina en verano. No se admiten animales de compañía.\nD. Casa Azul (Cuenca). Apartamento para dos personas en el casco histórico. Restaurantes, tiendas y museos a dos pasos.\nE. Mas del Olivo (Tarragona). Todos los fines de semana, la dueña de la casa organiza cursos de cocina tradicional catalana. Desayuno con productos de la finca.\nF. Hostal La Sierra (Madrid). A una hora de Madrid en tren. Habitaciones dobles con baño. Cerrado de enero a marzo.";

const VOLUNTARIOS =
  "SE BUSCAN VOLUNTARIOS\n\nA. Banco de alimentos. Necesitamos personas para clasificar alimentos en nuestro almacén. Turnos de cuatro horas, de lunes a sábado. No se necesita experiencia.\nB. Asociación Leer Juntos. Buscamos personas que lean en voz alta a mayores que viven solos y ya no ven bien. Una tarde a la semana, en el domicilio de la persona.\nC. Refugio Patas. Paseo y cuidado de perros abandonados, solo los fines de semana. Imprescindible ser mayor de edad. Muchos de nuestros voluntarios acaban adoptando un perro.\nD. Programa Raíces. Clases de español para personas inmigrantes adultas recién llegadas. Se piden voluntarios con experiencia en la enseñanza y disponibilidad por las mañanas.\nE. Limpiemos el mar. Una vez al mes recogemos basura en playas y fondos marinos. Para participar en las inmersiones hace falta el título de buceo; para la limpieza de la playa, no.\nF. Club Deportivo Barrio Sur. Buscamos entrenadores voluntarios para equipos de fútbol infantil. Entrenamientos los martes y jueves por la tarde.";

const WHO_TEXT = "¿Qué texto es el más adecuado para esta persona?";

const lectura1: Question[] = [
  pick(L1, 1, { passage: LIBROS }, `A Rocío le encantan las historias de crímenes y busca un libro que la tenga intrigada hasta el final. ${WHO_TEXT}`, LETTERS, 2, "C: novela policíaca tentang pencurian lukisan, penuh kejutan sampai halaman terakhir."),
  pick(L1, 1, { passage: LIBROS }, `Javier trabaja hasta tarde y, cuando llega a casa, no tiene ganas de pasar mucho tiempo en la cocina. ${WHO_TEXT}`, LETTERS, 1, "B: resep yang siap dalam kurang dari dua puluh menit."),
  pick(L1, 1, { passage: LIBROS }, `Elena acaba de mudarse a un piso pequeño con balcón y quiere tener sus propios tomates. ${WHO_TEXT}`, LETTERS, 3, "D: panduan menanam sayuran di balkon walau ruangnya sempit."),
  pick(L1, 2, { passage: CASAS }, `Pablo y su mujer quieren pasar un fin de semana tranquilos, lejos del móvil y del ordenador, caminando por la naturaleza. ${WHO_TEXT}`, LETTERS, 1, "B: tanpa wifi dan televisi («aquí se viene a desconectar») serta banyak jalur senderismo."),
  pick(L1, 2, { passage: CASAS }, `Los Martín van a viajar una semana con sus tres hijos y su perro, y quieren estar cerca del mar. ${WHO_TEXT}`, LETTERS, 0, "A: untuk delapan orang, dekat pantai, dan boleh membawa hewan. C cocok untuk anak-anak, tetapi tidak menerima hewan peliharaan."),
  pick(L1, 2, { passage: CASAS }, `A Ana le interesa mucho la gastronomía y quiere aprender a preparar platos típicos durante su escapada. ${WHO_TEXT}`, LETTERS, 4, "E: setiap akhir pekan ada kursus masakan tradisional dengan pemilik rumah."),
  pick(L1, 3, { passage: VOLUNTARIOS }, `Lorena es profesora jubilada. Quiere seguir enseñando, pero solo a adultos, y tiene las mañanas libres. ${WHO_TEXT}`, LETTERS, 3, "D: mengajar bahasa Spanyol untuk imigran dewasa, perlu pengalaman mengajar dan waktu pagi. F untuk anak-anak dan sore hari."),
  pick(L1, 3, { passage: VOLUNTARIOS }, `Raúl trabaja de lunes a viernes. Le encantan los animales, pero en su edificio no se permiten mascotas. ${WHO_TEXT}`, LETTERS, 2, "C: merawat anjing hanya di akhir pekan; Raúl tidak perlu mengadopsi untuk ikut."),
  pick(L1, 3, { passage: VOLUNTARIOS }, `Iñaki nunca ha aprendido a bucear, pero le gustaría hacer algo por la naturaleza. Su trabajo solo le deja libre un día al mes. ${WHO_TEXT}`, LETTERS, 4, "E: kegiatan sebulan sekali; membersihkan pantai tidak memerlukan sertifikat selam."),
];

// ---------- Tarea 2: teks panjang, pilihan ganda ----------

const BIBLIOBUS =
  "UN AUTOBÚS LLENO DE LIBROS\n\nCada martes, a las nueve de la mañana, Marta Gil sube a un autobús muy especial. No lleva pasajeros, sino casi tres mil libros. Marta es bibliotecaria y conduce el bibliobús de la provincia de Soria, una de las zonas menos pobladas de España. En muchos de los pueblos que visita no hay biblioteca ni librería, y en algunos ni siquiera hay una tienda.\n«Al principio pensaba que solo vendrían personas mayores, pero me equivocaba», cuenta Marta. «Los niños son mis mejores clientes. Cuando oyen el claxon, salen corriendo de casa». Los vecinos pueden llevarse hasta cinco libros durante un mes y, si buscan un título que no está en el autobús, Marta lo trae en la siguiente visita.\nPara muchos habitantes, el bibliobús es mucho más que un servicio de préstamo. «Es el único momento del mes en que charlo con alguien de fuera del pueblo», explica Tomás, un agricultor de 78 años que lee sobre todo novelas del oeste. Marta, que nació en Barcelona, llegó a Soria hace seis años por amor y no piensa marcharse. «Antes trabajaba en una biblioteca enorme y nadie sabía mi nombre. Aquí me conoce todo el mundo».";

const TANDEM =
  "APRENDER IDIOMAS TOMANDO UN CAFÉ\n\nHace cinco años, Lucía Ferrer, una estudiante de Traducción de Valencia, colgó un cartel en la cafetería de su facultad: «Busco a alguien que quiera practicar español a cambio de enseñarme alemán». Al día siguiente había recibido once mensajes. Hoy su idea se ha convertido en una asociación con más de dos mil socios que organiza encuentros de intercambio en seis ciudades.\nEl funcionamiento es sencillo: dos personas con lenguas maternas distintas quedan una vez por semana y dedican media hora a cada idioma. «No se trata de clases», insiste Lucía. «Nadie corrige con un libro de gramática en la mano. Lo importante es que la gente pierda el miedo a hablar». Por eso los encuentros se celebran en bares, parques o museos, nunca en aulas.\nLos expertos coinciden en que este método es muy útil para ganar fluidez y conocer expresiones que no aparecen en los manuales, aunque advierten de que no sustituye a un curso cuando se empieza desde cero. «Si no tienes una base, la conversación no pasa de hablar del tiempo y de la comida», explica Álvaro Gómez, profesor de la Escuela Oficial de Idiomas.\nLa asociación es gratuita, pero pide a sus socios un compromiso: participar al menos durante tres meses. «Lo peor que puede pasar es que tu compañero se quede sin pareja a las dos semanas», dice Lucía. Su próximo objetivo es crear una aplicación para que los socios puedan encontrar compañero desde el móvil.";

const COMIDA =
  "LA SEGUNDA VIDA DE LA COMIDA\n\nCada español tira a la basura, de media, unos treinta kilos de comida al año. La mayor parte no se desperdicia en los restaurantes ni en los supermercados, como podría pensarse, sino en los hogares. Según un estudio reciente, los productos que más se tiran son la fruta, la verdura y el pan, y el motivo principal es que se compra más de lo que se consume.\nPara reducir estas cifras han surgido en los últimos años iniciativas muy diversas. Algunas aplicaciones permiten a panaderías y restaurantes vender a mitad de precio, al final del día, la comida que no han vendido. En varios barrios se han instalado «neveras solidarias», frigoríficos en la calle donde cualquiera puede dejar alimentos en buen estado y cualquiera puede llevárselos sin dar explicaciones.\nSin embargo, los especialistas insisten en que la solución empieza en casa. Recomiendan hacer una lista antes de ir a la compra, revisar la nevera con frecuencia y no confundir la fecha de caducidad con la de consumo preferente. «Un yogur que ha pasado su fecha de consumo preferente no es peligroso; simplemente puede haber perdido algo de sabor», aclara la nutricionista Elena Prieto. Otra recomendación es aprovechar las sobras: con el pan duro se pueden preparar torrijas o migas, dos platos tradicionales que nacieron, precisamente, de la necesidad de no tirar nada.";

const lectura2: Question[] = [
  ...choose(L2, 1, { passage: BIBLIOBUS }, [
    ["Según el texto, en algunos de los pueblos que visita Marta…", ["no hay ningún comercio.", "hay una biblioteca muy pequeña.", "solo viven personas mayores."], "«En algunos ni siquiera hay una tienda» = tidak ada toko sama sekali. Marta justru keliru mengira hanya lansia yang datang."],
    ["¿Qué ocurre si un vecino quiere un libro que no está en el autobús?", ["Marta se lo lleva en la siguiente visita.", "Tiene que pedirlo en una librería.", "Puede llevarse cinco libros más."], "«Si buscan un título que no está en el autobús, Marta lo trae en la siguiente visita.» Lima buku adalah batas pinjaman biasa."],
    ["¿Qué dice Marta de su trabajo actual en comparación con el anterior?", ["Tiene una relación más cercana con la gente.", "Es más cansado que el anterior.", "Le gustaría volver a Barcelona."], "Dulu di perpustakaan besar tak ada yang tahu namanya; «aquí me conoce todo el mundo». Ia juga «no piensa marcharse»."],
  ]),
  ...choose(L2, 2, { passage: TANDEM }, [
    ["¿Cómo empezó el proyecto de Lucía?", ["Con un anuncio en su facultad.", "Con una asociación de traductores.", "Con un curso de alemán en Valencia."], "Lucía memasang pengumuman (cartel) di kafetaria fakultasnya; asosiasi baru terbentuk kemudian."],
    ["Según Álvaro Gómez, el intercambio de idiomas…", ["no es suficiente para quien empieza desde cero.", "es más eficaz que cualquier curso.", "solo sirve para hablar de comida."], "Tanpa dasar, percakapan hanya berkisar soal cuaca dan makanan, jadi metode ini tidak menggantikan kursus bagi pemula. «El tiempo y la comida» hanya contoh, bukan kegunaannya."],
    ["¿Qué se pide a los socios de la asociación?", ["Participar durante un mínimo de tres meses.", "Pagar una cuota pequeña.", "Descargar una aplicación."], "Asosiasinya gratis, tetapi meminta komitmen «al menos durante tres meses». Aplikasi masih berupa rencana."],
  ]),
  ...choose(L2, 3, { passage: COMIDA }, [
    ["Según el texto, ¿dónde se tira más comida?", ["En las casas particulares.", "En los supermercados.", "En los restaurantes."], "«No se desperdicia en los restaurantes ni en los supermercados… sino en los hogares» (rumah tangga)."],
    ["¿Cómo funcionan las «neveras solidarias»?", ["Cualquier persona puede dejar o llevarse comida.", "Los restaurantes venden allí su comida más barata.", "Hay que explicar por qué se necesita la comida."], "Siapa pun boleh menaruh dan mengambil makanan «sin dar explicaciones». Jual setengah harga adalah fungsi aplikasi."],
    ["¿Qué dice Elena Prieto sobre un yogur con la fecha de consumo preferente pasada?", ["Que no es peligroso comerlo.", "Que hay que tirarlo el mismo día.", "Que tiene más sabor que antes."], "«No es peligroso; simplemente puede haber perdido algo de sabor»: rasanya justru bisa berkurang, bukan bertambah."],
  ]),
];

// ---------- Tarea 3: tiga teks, siapa yang mengatakan apa ----------

const TRABAJO =
  "MI PRIMER TRABAJO\n\nA. SERGIO\nMi primer trabajo fue en una heladería de la playa, cuando tenía dieciséis años. Trabajaba todos los días del verano, incluso los domingos, y terminaba muy tarde. Con el dinero que gané me compré mi primer ordenador. Lo mejor eran mis compañeros: todavía hoy seguimos siendo amigos.\n\nB. MARINA\nEmpecé a trabajar a los veintitrés años, después de terminar la carrera, en una empresa de publicidad. Me pagaban muy poco y mi jefe era muy exigente, pero aprendí muchísimo. Estuve allí tres años y luego monté mi propia agencia con dos compañeras.\n\nC. JULIÁN\nYo empecé a trabajar en el restaurante de mis padres cuando era niño. Al salir del colegio ayudaba a poner las mesas y a lavar los platos. No me pagaban, claro, pero los domingos me daban propina. Nunca pensé que acabaría siendo cocinero, pero aquí estoy.";
const TRAB_OPTS = ["A. Sergio", "B. Marina", "C. Julián"];

const EXTRANJERO =
  "VIVIR EN OTRO PAÍS\n\nA. KEIKO (Japón, vive en Sevilla)\nVine a Sevilla hace cuatro años para estudiar flamenco y me quedé. Lo que más me costó fue el horario: aquí se come a las tres y se cena a las diez. Ya me he acostumbrado, pero echo de menos la puntualidad de mi país. Cuando quedo con amigos españoles, siempre soy la primera en llegar.\n\nB. TOM (Inglaterra, vive en Madrid)\nMi empresa me trasladó aquí hace dos años. Al principio no hablaba nada de español y fue duro, porque en la oficina todos hablaban inglés y no tenía ocasión de practicar. Entonces me apunté a un equipo de baloncesto del barrio y eso lo cambió todo: ahora tengo amigos y hablo español todos los días.\n\nC. ANA (Argentina, vive en Barcelona)\nPensaba que, como hablo español, adaptarme sería fácil, pero no fue así. Muchas palabras que uso en Argentina aquí significan otra cosa, y al principio viví situaciones muy graciosas. Además, en Barcelona mucha gente habla catalán, así que estoy estudiando catalán por las tardes.";
const EXT_OPTS = ["A. Keiko", "B. Tom", "C. Ana"];

const MOVILES =
  "LOS ADOLESCENTES Y EL MÓVIL\n\nA. ROSA, madre de dos adolescentes\nEn casa tenemos una norma: nada de móviles durante las comidas ni después de las diez de la noche. Al principio mis hijos protestaban, pero ahora son ellos quienes la recuerdan cuando a mi marido se le olvida. Creo que el problema no es el móvil, sino que los padres no damos ejemplo.\n\nB. DIEGO, profesor de secundaria\nEn mi instituto se prohibieron los móviles hace dos años. Yo no estaba de acuerdo, porque pensaba que podíamos usarlos en clase para buscar información. Sin embargo, tengo que reconocer que ahora los chicos hablan más entre ellos en el recreo y hay menos conflictos.\n\nC. NEREA, 16 años\nLos adultos piensan que solo usamos el móvil para perder el tiempo, pero yo lo uso para estudiar, para hablar con mi abuela, que vive en otra ciudad, y para aprender cosas que no enseñan en el instituto. Eso sí, reconozco que a veces me cuesta dejarlo y me acuesto tarde.";
const MOV_OPTS = ["A. Rosa", "B. Diego", "C. Nerea"];

const lectura3: Question[] = [
  pick(L3, 1, { passage: TRABAJO }, "¿Quién trabajó por primera vez en un negocio familiar?", TRAB_OPTS, 2, "Julián membantu di restoran orang tuanya sejak kecil."),
  pick(L3, 1, { passage: TRABAJO }, "¿Quién conserva amistades de su primer trabajo?", TRAB_OPTS, 0, "Sergio: «todavía hoy seguimos siendo amigos»."),
  pick(L3, 1, { passage: TRABAJO }, "¿Quién creó su propia empresa?", TRAB_OPTS, 1, "Marina: «monté mi propia agencia con dos compañeras»."),
  pick(L3, 2, { passage: EXTRANJERO }, "¿Quién tuvo que acostumbrarse a comer más tarde?", EXT_OPTS, 0, "Keiko: yang paling sulit adalah jadwalnya, makan siang jam tiga dan makan malam jam sepuluh."),
  pick(L3, 2, { passage: EXTRANJERO }, "¿Quién empezó a hablar español gracias a una actividad deportiva?", EXT_OPTS, 1, "Tom bergabung dengan tim basket di lingkungannya «y eso lo cambió todo»."),
  pick(L3, 2, { passage: EXTRANJERO }, "¿Quién está aprendiendo otra lengua además del español?", EXT_OPTS, 2, "Ana belajar bahasa Katalan setiap sore."),
  pick(L3, 3, { passage: MOVILES }, "¿Quién ha cambiado de opinión sobre una medida?", MOV_OPTS, 1, "Diego dulu tidak setuju larangan ponsel, tetapi kini mengakui hasilnya baik («tengo que reconocer…»)."),
  pick(L3, 3, { passage: MOVILES }, "¿Quién admite que el móvil a veces le quita horas de sueño?", MOV_OPTS, 2, "Nerea: «me cuesta dejarlo y me acuesto tarde»."),
  pick(L3, 3, { passage: MOVILES }, "¿Quién piensa que los adultos tienen parte de la culpa del problema?", MOV_OPTS, 0, "Rosa: «el problema… es que los padres no damos ejemplo». Nerea mengkritik pandangan orang dewasa, bukan menyalahkan mereka."),
];

// ---------- Tarea 4: teks dengan fragmen yang dihilangkan ----------

const CAMINO =
  "EL CAMINO DE SANTIAGO\n\nCada año, cientos de miles de personas recorren a pie el Camino de Santiago. (1) ______. Hoy, sin embargo, muchos peregrinos no lo hacen por motivos religiosos, sino para hacer deporte, conocer gente o pensar en su vida.\nEl camino más popular es el Camino Francés, que empieza en los Pirineos y tiene unos ochocientos kilómetros. (2) ______. Por eso, muchas personas hacen solo los últimos cien kilómetros, la distancia mínima para recibir la «Compostela», el documento que certifica que se ha completado el camino.\nDurante el recorrido, los peregrinos duermen en albergues, que suelen ser baratos y sencillos. (3) ______. Muchos peregrinos dicen que lo mejor de la experiencia son precisamente las personas que conocen por el camino.";
const CAMINO_FR = [
  "Sin embargo, es el camino menos conocido de todos.",
  "Allí es fácil compartir la cena y las historias con viajeros de todo el mundo.",
  "Para hacerlo completo, se necesitan entre cuatro y cinco semanas.",
  "Además, en verano la ciudad organiza muchos conciertos al aire libre.",
  "En la Edad Media era una de las rutas religiosas más importantes de Europa.",
];

const SIESTA =
  "EL REGRESO DE LA SIESTA\n\nDurante mucho tiempo, la siesta se consideró una costumbre de gente perezosa. (1) ______. Diversos estudios han demostrado que un descanso corto después de comer mejora la memoria, la concentración y el estado de ánimo.\nEso sí, los especialistas advierten de que no todas las siestas son iguales. (2) ______. Si dormimos más tiempo, entramos en una fase de sueño profundo y, al despertarnos, nos sentimos peor que antes: cansados y de mal humor.\nCuriosamente, aunque la palabra «siesta» es española y se conoce en todo el mundo, cada vez menos españoles la duermen. (3) ______. Mientras tanto, en países como Japón, algunas empresas han empezado a instalar salas de descanso para que sus empleados puedan dormir unos minutos después de comer.";
const SIESTA_FR = [
  "Por eso, los médicos recomiendan dormir al menos dos horas.",
  "Los largos horarios de trabajo y la distancia entre casa y la oficina lo hacen casi imposible.",
  "Hoy, en cambio, la ciencia la considera una costumbre saludable.",
  "La ideal dura entre veinte y treinta minutos.",
  "En España, además, el clima es muy caluroso en verano.",
];

const GRANEL =
  "UNA TIENDA SIN ENVASES\n\nCuando Irene Saiz abrió su tienda en el barrio de Gràcia, en Barcelona, muchos vecinos pensaron que no duraría ni seis meses. (1) ______. Los clientes traen de casa sus propios botes, bolsas de tela y botellas, y compran exactamente la cantidad que necesitan: cien gramos de arroz, medio litro de aceite o un puñado de almendras.\nLa idea se le ocurrió durante un viaje por Alemania, donde descubrió varias tiendas de este tipo. (2) ______. «Me di cuenta de que en una semana había tirado más plástico que comida», recuerda.\nCinco años después, el negocio va mejor de lo que esperaba y ya tiene dos empleados. (3) ______. Aun así, Irene reconoce que no todo ha sido fácil: los productos a granel son a veces más caros, y convencer a los clientes mayores de que traigan sus envases le costó bastante.";
const GRANEL_FR = [
  "Allí trabajó como camarera durante varios años.",
  "Al fin y al cabo, en su tienda no se vende nada envasado.",
  "Por este motivo, decidió cerrarla al año siguiente.",
  "Además, este año ha empezado a organizar talleres para enseñar a reducir residuos en casa.",
  "Al volver a casa, revisó su cubo de la basura.",
];

const FRAG = (n: number) => `¿Qué fragmento va en el hueco (${n})?`;

const lectura4: Question[] = [
  pick(L4, 1, { passage: CAMINO }, FRAG(1), CAMINO_FR, 4, "Kalimat berikutnya «Hoy, sin embargo, … no por motivos religiosos» membutuhkan kontras dengan masa lalu yang religius: Abad Pertengahan."),
  pick(L4, 1, { passage: CAMINO }, FRAG(2), CAMINO_FR, 2, "Rute 800 km butuh empat sampai lima minggu, «por eso» banyak orang hanya menempuh 100 km terakhir. «Menos conocido» bertentangan dengan «más popular»."),
  pick(L4, 1, { passage: CAMINO }, FRAG(3), CAMINO_FR, 1, "«Allí» merujuk ke albergues, dan berbagi makan malam menyiapkan kalimat tentang orang-orang yang ditemui di jalan."),
  pick(L4, 2, { passage: SIESTA }, FRAG(1), SIESTA_FR, 2, "«Hoy, en cambio» berlawanan dengan anggapan lama (gente perezosa), lalu dijelaskan oleh «diversos estudios»."),
  pick(L4, 2, { passage: SIESTA }, FRAG(2), SIESTA_FR, 3, "Durasi ideal 20–30 menit cocok dengan «si dormimos más tiempo… nos sentimos peor». Tidur dua jam justru bertentangan."),
  pick(L4, 2, { passage: SIESTA }, FRAG(3), SIESTA_FR, 1, "Fragmen ini menjelaskan mengapa makin sedikit orang Spanyol tidur siang. Cuaca panas tidak menjelaskan penurunan itu."),
  pick(L4, 3, { passage: GRANEL }, FRAG(1), GRANEL_FR, 1, "«Al fin y al cabo» menjelaskan keraguan tetangga: tokonya tidak menjual barang berkemasan, lalu dijelaskan cara kerjanya."),
  pick(L4, 3, { passage: GRANEL }, FRAG(2), GRANEL_FR, 4, "Setelah pulang ia memeriksa tempat sampahnya, lalu sadar «había tirado más plástico que comida». Ia ke Jerman hanya untuk perjalanan, bukan bekerja bertahun-tahun."),
  pick(L4, 3, { passage: GRANEL }, FRAG(3), GRANEL_FR, 3, "«Además» menambah kabar baik setelah «va mejor de lo que esperaba», lalu «Aun así» mengontraskannya dengan kesulitan. Toko ini tidak tutup."),
];

// ---------- Tarea 5: tata bahasa dan kosakata dalam teks ----------

const GAP_ASK = "Elija la opción correcta para cada hueco.";

const lectura5: Question[] = [
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Querida Paula:\nTe escribo desde Lima. [0] aquí desde hace un mes y estoy encantada. Ayer [1] a Miraflores con unos compañeros y probamos un ceviche [2] bueno.",
    gaps: [["Estoy", "Soy", "Hay"], ["fuimos", "íbamos", "vamos"], ["muy", "mucho", "muchos"]],
    explain: "Estar untuk lokasi (estoy aquí). «Ayer» + kejadian selesai → pretérito indefinido fuimos. Di depan adjektiva dipakai muy, bukan mucho.",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Cuando [0] niño, mi familia vivía en un pueblo de la costa. Todos los veranos mi abuelo me [1] a pescar. Un día [2] un pez enorme y desde entonces me encanta el mar.",
    gaps: [["era", "fui", "estaba"], ["llevaba", "llevó", "lleva"], ["pesqué", "pescaba", "he pescado"]],
    explain: "Deskripsi masa kecil dan kebiasaan (todos los veranos) → imperfecto: era, llevaba. «Un día» menandai satu kejadian → indefinido pesqué.",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Mi hermano y yo nos parecemos mucho, pero él es [0] alto que yo. Los dos trabajamos [1] un hospital: él es enfermero y yo, médica. [2] fines de semana jugamos juntos al tenis.",
    gaps: [["más", "tan", "muy"], ["en", "a", "por"], ["Los", "Las", "El"]],
    explain: "Perbandingan «más… que» (tan berpasangan dengan como). Tempat kerja: trabajar en. «Los fines de semana» = setiap akhir pekan (maskulin jamak).",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Hola, Marcos:\nMi madre quiere que [0] a cenar el sábado. Es posible que también [1] mi tía Rosa, que acaba de volver de México. Cuando [2] en el portal, llámame y bajo a abrirte.",
    gaps: [["vengas", "vienes", "vendrás"], ["venga", "viene", "vendrá"], ["estés", "estás", "estarás"]],
    explain: "Querer que dan es posible que → subjuntivo. Cuando + peristiwa yang akan datang → subjuntivo (cuando estés).",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Si yo fuera tú, [0] el tren en vez del avión. Es más cómodo y no hace falta que [1] dos horas antes a la estación. Eso sí, te recomiendo que [2] el billete con antelación.",
    gaps: [["tomaría", "tomaré", "tomo"], ["llegues", "llegas", "llegar"], ["compres", "compras", "comprarás"]],
    explain: "«Si yo fuera tú» memberi saran dengan condicional (tomaría). «No hace falta que» dan «te recomiendo que» → subjuntivo.",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Estimados vecinos:\nLes pedimos que no [0] las bicicletas en el portal. Es necesario que todos [1] las normas para que el edificio [2] limpio y ordenado.\nLa administración",
    gaps: [["dejen", "dejan", "dejarán"], ["respetemos", "respetamos", "respetaremos"], ["esté", "está", "estará"]],
    explain: "Pedir que, es necesario que, dan para que (tujuan) selalu diikuti subjuntivo.",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Cuando llegamos al cine, la película ya había [0], así que tuvimos que esperar a la siguiente sesión. Mi amiga me contó que el día anterior [1] intentado comprar las entradas por internet, pero que la página no [2].",
    gaps: [["empezado", "empezada", "empezando"], ["había", "habría", "haya"], ["funcionaba", "funcione", "funcionará"]],
    explain: "Pluscuamperfecto: había + participio tetap -ado (tidak berubah gender). Dalam estilo indirecto setelah «me contó que», kejadian sebelumnya → pluscuamperfecto (había intentado) dan imperfecto (no funcionaba).",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Esta es la escuela [0] estudié de niña. Aunque [1] muchos años desde entonces, todavía recuerdo a la profesora [2] nos enseñó a leer.",
    gaps: [["donde", "que", "cual"], ["han pasado", "pasarán", "pasaban"], ["que", "quien", "la que"]],
    explain: "Tempat → donde (atau en la que). Aunque + fakta nyata yang masih berlaku → indicativo pretérito perfecto (han pasado). Relatif restriktif untuk orang tanpa koma → que.",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Mi jefe me ha pedido que [0] el informe antes del viernes. Lo intentaré, pero [1] un poco más de tiempo, porque todavía no tengo todos los datos. Ojalá me los [2] pronto.",
    gaps: [["termine", "termino", "terminaré"], ["necesitaría", "necesitara", "necesite"], ["envíen", "envían", "enviarán"]],
    explain: "Pedir que → subjuntivo (termine). Condicional untuk menyatakan kebutuhan dengan halus (necesitaría). Ojalá + subjuntivo (envíen).",
  }),
];

// =====================================================================
// Comprensión auditiva
// =====================================================================

// ---------- Tarea 1: pesan pendek ----------

const auditiva1: Question[] = [
  ...choose(A1, 1, { audio: "Hola, Pedro, soy Lola. Te llamo porque esta tarde no puedo ir al gimnasio contigo. Tengo que quedarme en la oficina hasta tarde. ¿Te parece bien si vamos mañana a la misma hora? Llámame cuando puedas." }, [
    ["¿Qué propone Lola?", ["Ir al gimnasio al día siguiente.", "Quedar en la oficina.", "Ir al gimnasio por la mañana."], "«¿Te parece bien si vamos mañana a la misma hora?» = besok pada jam yang sama, bukan pagi hari."],
  ]),
  ...choose(A1, 1, { audio: "Buenos días, le llamamos de la tienda Electrohogar. Su lavadora ya está reparada. Puede pasar a recogerla de lunes a sábado, de diez de la mañana a ocho de la tarde. Si lo prefiere, se la llevamos a casa por quince euros." }, [
    ["¿Qué puede hacer el cliente si no quiere ir a la tienda?", ["Pagar para que le lleven la lavadora.", "Recogerla el domingo.", "Pedir una lavadora nueva."], "Mesin cuci bisa diantar ke rumah dengan biaya lima belas euro. Toko buka Senin–Sabtu, bukan Minggu."],
  ]),
  ...choose(A1, 1, { audio: "Hola, mamá. Ya he llegado al hotel. El viaje ha ido bien, aunque el avión ha salido con una hora de retraso. La habitación es pequeña pero muy bonita, y tiene vistas al mar. Mañana te llamo con más calma. Un beso." }, [
    ["¿Qué problema hubo en el viaje?", ["El avión salió tarde.", "La habitación no tenía vistas.", "Se perdió una maleta."], "Pesawat terlambat satu jam. Kamarnya justru menghadap laut."],
  ]),
  ...choose(A1, 2, { audio: "Hola, Sofía, soy Alberto, el profesor de tu hijo Daniel. Quería recordarte que mañana vamos de excursión al museo de ciencias. Los niños tienen que traer la comida y ropa cómoda, pero no hace falta que traigan dinero, porque la entrada la paga el colegio." }, [
    ["¿Qué no tienen que llevar los niños?", ["Dinero.", "Comida.", "Ropa cómoda."], "«No hace falta que traigan dinero» karena tiket dibayar sekolah."],
  ]),
  ...choose(A1, 2, { audio: "Buenas tardes, soy Carmen Ruiz, de la agencia Viajes Sol. Le llamo porque el hotel que reservó en Granada ha cancelado su reserva por unas obras. Le ofrecemos otro hotel en la misma zona y de la misma categoría, sin coste adicional. Necesitamos que nos confirme antes del jueves si le parece bien." }, [
    ["¿Qué tiene que hacer el cliente?", ["Decir antes del jueves si acepta el cambio.", "Pagar la diferencia de precio.", "Buscar él mismo otro hotel en Granada."], "Agen meminta konfirmasi sebelum Kamis. Hotel pengganti «sin coste adicional», jadi tidak ada selisih harga."],
  ]),
  ...choose(A1, 2, { audio: "Hola, Nuria. Oye, ya he visto el piso que me dijiste. Es muy luminoso y el precio está bien, pero es un quinto sin ascensor y, con la rodilla como la tengo, no me conviene nada. Seguiré buscando. Gracias de todas formas." }, [
    ["¿Por qué no le interesa el piso?", ["Porque no tiene ascensor.", "Porque es muy caro.", "Porque tiene poca luz."], "Lantai lima tanpa lift, sementara lututnya sakit. Harga dan cahaya justru dinilai baik."],
  ]),
  ...choose(A1, 3, { audio: "Le informamos de que, a partir del próximo lunes, la consulta de la doctora Morales pasa de la primera a la tercera planta. El horario no cambia. Los pacientes que ya tengan cita no tienen que hacer nada; el día anterior recibirán un mensaje en el móvil para recordársela." }, [
    ["¿Qué cambia a partir del lunes?", ["El lugar de la consulta.", "El horario de la doctora.", "La forma de pedir cita."], "Ruang praktik pindah dari lantai satu ke lantai tiga; «el horario no cambia»."],
  ]),
  ...choose(A1, 3, { audio: "Hola, Jaime, soy Teresa. Te llamaba por lo del regalo de Ana. Al final no le compramos el reloj, porque Luis dice que ya tiene uno. Habíamos pensado en un fin de semana en un balneario, pero es demasiado caro para cinco personas, así que le vamos a regalar unas clases de cerámica, que le encantan. Tocamos a veinte euros cada uno." }, [
    ["¿Qué le van a regalar a Ana?", ["Unas clases de cerámica.", "Un reloj.", "Un fin de semana en un balneario."], "Jam batal karena Ana sudah punya, balneario terlalu mahal; akhirnya kelas keramik."],
  ]),
  ...choose(A1, 3, { audio: "Hola, buenas. Llamo por el anuncio de la bicicleta. Me interesa mucho, pero quería saber si el precio es negociable, porque he visto que tiene un par de años. Si no le importa, preferiría verla el sábado por la mañana, porque entre semana trabajo hasta tarde. Mi número es el seis, cuatro, cinco, tres, dos, uno, ocho, ocho, cero." }, [
    ["¿Qué quiere saber la persona que llama?", ["Si puede pagar menos por la bicicleta.", "Cuántos años tiene la bicicleta.", "Si puede verla entre semana."], "«Si el precio es negociable» = apakah harganya bisa ditawar. Umur sepeda sudah ia ketahui; ia justru ingin melihatnya hari Sabtu."],
  ]),
];

// ---------- Tarea 2: monolog ----------

const NADAR =
  "Me llamo Paula y hace tres años decidí aprender a nadar. Tenía cuarenta y dos años y me daba mucha vergüenza, porque de niña nunca había ido a la piscina. En mi pueblo no había ninguna y mis padres trabajaban todo el día. Un día mi hija me regaló un curso para adultos en el polideportivo del barrio. El primer día estaba tan nerviosa que casi me vuelvo a casa. Pero el monitor era muy paciente y en el grupo había otras personas de mi edad con el mismo miedo. Al principio solo flotaba con una tabla, pero a los seis meses ya nadaba sin ayuda. Ahora voy a la piscina tres veces por semana, antes de ir a trabajar, y el verano pasado nadé por primera vez en el mar. Fue uno de los días más felices de mi vida.";

const PANADERO =
  "Me llamo Rafael. Durante quince años trabajé en un banco en Madrid. Ganaba bien, pero salía de casa a las siete de la mañana y volvía a las nueve de la noche, y casi no veía a mis hijos. Siempre me había gustado hacer pan. Los fines de semana lo hacía en casa y mis amigos me decían que estaba buenísimo. Hace cuatro años, cuando el banco cerró mi oficina, me ofrecieron un puesto en otra ciudad. Lo pensé mucho y al final decidí dejarlo y abrir una panadería en el pueblo de mis abuelos. Mi mujer al principio no estaba convencida, porque teníamos algunos ahorros, pero no muchos. El primer año fue muy duro. Me levantaba a las cuatro de la mañana y apenas ganábamos dinero. Hoy tenemos dos empleados y también vendemos pan a los restaurantes de la comarca. Trabajo tanto como antes, o incluso más, pero ahora como con mi familia todos los días.";

const SIN_MOVIL =
  "El año pasado hice un experimento. Pasé un mes entero sin móvil. Todo empezó porque me di cuenta de que lo miraba más de cien veces al día, incluso cuando estaba con mis amigos. Mi hermano me dijo que no aguantaría ni una semana, y eso me animó todavía más. Los primeros días fueron horribles. Me sentía perdida, no sabía llegar a los sitios sin el mapa del teléfono y tuve que comprarme un despertador, porque nunca había tenido uno. Lo más difícil, sin embargo, no fue eso, sino quedar con la gente. Mis amigos se olvidaban de que no podían escribirme y organizaban planes sin mí. Pero a partir de la segunda semana empecé a notar cambios. Dormía mejor, leí tres novelas y llamaba a mi abuela desde el teléfono fijo todos los domingos. Cuando terminó el mes volví a usar el móvil, claro, pero ahora por la noche lo dejo en el salón y he borrado casi todas las redes sociales.";

const auditiva2: Question[] = [
  ...choose(A2, 1, { audio: NADAR }, [
    ["¿Por qué Paula no aprendió a nadar de niña?", ["Porque en su pueblo no había piscina.", "Porque le daba miedo el agua.", "Porque sus padres no la dejaban."], "«En mi pueblo no había ninguna» (piscina) dan orang tuanya bekerja seharian. Rasa takut disebut saat ia sudah dewasa."],
    ["¿Quién le regaló el curso de natación?", ["Su hija.", "El monitor.", "Sus padres."], "«Un día mi hija me regaló un curso para adultos»."],
    ["¿Qué hizo Paula el verano pasado?", ["Nadó en el mar por primera vez.", "Empezó un curso para adultos.", "Empezó a trabajar en una piscina."], "«El verano pasado nadé por primera vez en el mar». Kursus dimulai tiga tahun lalu."],
  ]),
  ...choose(A2, 2, { audio: PANADERO }, [
    ["¿Qué era lo peor de su trabajo en el banco?", ["Que pasaba poco tiempo con su familia.", "Que ganaba poco dinero.", "Que tenía que viajar mucho."], "Gajinya bagus, tetapi ia pergi jam tujuh dan pulang jam sembilan, «casi no veía a mis hijos»."],
    ["¿Qué pasó hace cuatro años?", ["El banco le ofreció trabajo en otra ciudad.", "Su mujer abrió una panadería.", "Empezó a hacer pan los fines de semana."], "Saat kantornya ditutup, bank menawarinya posisi di kota lain. Membuat roti di akhir pekan sudah ia lakukan sejak lama."],
    ["¿Cómo es ahora la vida de Rafael?", ["Trabaja mucho, pero come con su familia cada día.", "Trabaja menos horas que en el banco.", "Solo vende pan en su pueblo."], "«Trabajo tanto como antes, o incluso más, pero ahora como con mi familia todos los días.» Ia juga menjual ke restoran di sekitarnya."],
  ]),
  ...choose(A2, 3, { audio: SIN_MOVIL }, [
    ["¿Por qué decidió hacer el experimento?", ["Porque usaba demasiado el móvil.", "Porque su hermano se lo pidió.", "Porque se le había roto el teléfono."], "Ia melihat ponselnya lebih dari seratus kali sehari. Saudara laki-lakinya hanya bertaruh ia tak akan bertahan, bukan memintanya."],
    ["Según ella, ¿qué fue lo más difícil?", ["Quedar con sus amigos.", "Despertarse por la mañana.", "Orientarse por la ciudad."], "«Lo más difícil… no fue eso, sino quedar con la gente.» Peta dan jam weker hanya kesulitan awal."],
    ["¿Qué hace ahora de manera diferente?", ["Por la noche no tiene el móvil en el dormitorio.", "Lee una novela cada semana.", "Ya no usa el móvil."], "Sekarang malam hari ponselnya ditaruh di ruang tamu (salón). Ia tetap memakai ponsel; tiga novel dibaca selama sebulan eksperimen."],
  ]),
];

// ---------- Tarea 3: berita radio ----------

const auditiva3: Question[] = [
  ...choose(A3, 1, { audio: "El Ayuntamiento de Valencia ha anunciado que, a partir del próximo mes, los autobuses urbanos serán gratuitos para los menores de dieciocho años. Para viajar gratis, los jóvenes solo tendrán que presentar una tarjeta que se puede pedir por internet." }, [
    ["¿Qué necesitan los jóvenes para viajar gratis?", ["Una tarjeta que se solicita por internet.", "Tener más de dieciocho años.", "Comprar un abono mensual."], "Cukup menunjukkan kartu yang dipesan lewat internet. Gratis untuk yang di BAWAH delapan belas tahun."],
  ]),
  ...choose(A3, 1, { audio: "Mañana empieza en Sevilla la Feria del Libro, que este año celebra su edición número cincuenta. Hasta el domingo, más de ochenta escritores firmarán sus libros por las mañanas en la plaza Nueva, y por las tardes habrá actividades para niños." }, [
    ["¿Qué se puede hacer por las tardes en la feria?", ["Participar en actividades infantiles.", "Conseguir la firma de un escritor.", "Asistir a conciertos."], "Penandatanganan buku pagi hari; sore hari ada kegiatan anak."],
  ]),
  ...choose(A3, 1, { audio: "Buenas noticias para los amantes de la naturaleza. Después de diez años cerrado por obras, el jardín botánico de la ciudad volverá a abrir sus puertas este sábado. La entrada será gratuita durante el primer mes." }, [
    ["¿Qué pasará el sábado?", ["Volverá a abrir el jardín botánico.", "Empezarán unas obras en el jardín.", "El jardín empezará a cobrar entrada."], "Kebun raya dibuka kembali setelah sepuluh tahun direnovasi, gratis selama bulan pertama."],
  ]),
  ...choose(A3, 2, { audio: "Tráfico prevé más de cinco millones de desplazamientos por carretera durante el puente de diciembre. Recomienda a los conductores salir el jueves por la mañana o el viernes por la tarde, y evitar el miércoles a partir de las tres, cuando se esperan los mayores atascos." }, [
    ["¿Cuándo se espera más tráfico?", ["El miércoles por la tarde.", "El jueves por la mañana.", "El viernes por la tarde."], "Macet terparah diperkirakan Rabu mulai jam tiga sore. Kamis pagi dan Jumat sore justru disarankan."],
  ]),
  ...choose(A3, 2, { audio: "Un estudio de una universidad andaluza indica que los estudiantes de secundaria que duermen menos de siete horas sacan peores notas en matemáticas, pero no en el resto de asignaturas. Los investigadores proponen que los institutos empiecen las clases una hora más tarde." }, [
    ["¿Qué proponen los investigadores?", ["Retrasar el comienzo de las clases.", "Hacer más exámenes de matemáticas.", "Reducir el número de asignaturas."], "Mereka mengusulkan sekolah dimulai satu jam lebih siang (más tarde)."],
  ]),
  ...choose(A3, 2, { audio: "Los sindicatos han convocado huelga en el sector ferroviario para el lunes y el martes de la próxima semana. Circularán solo la mitad de los trenes de cercanías y el setenta por ciento de los de larga distancia. Los viajeros que lo deseen podrán cambiar su billete sin coste." }, [
    ["¿Qué pueden hacer los viajeros afectados?", ["Cambiar el billete gratis.", "Viajar gratis en cercanías.", "Recuperar el doble del precio."], "«Podrán cambiar su billete sin coste» = menukar tiket tanpa biaya."],
  ]),
  ...choose(A3, 3, { audio: "El pequeño pueblo de Santa Clara de la Sierra ha recibido este año más turistas que nunca. Sin embargo, sus vecinos no están del todo contentos. Se quejan de que muchas casas del centro se han convertido en apartamentos turísticos y de que los jóvenes ya no pueden pagar un alquiler en el pueblo. El alcalde ha prometido limitar las nuevas licencias." }, [
    ["¿De qué se quejan los vecinos?", ["De que es difícil encontrar una vivienda asequible.", "De que vienen pocos turistas.", "De que el alcalde quiere construir apartamentos."], "Rumah di pusat desa jadi apartemen turis dan anak muda tak sanggup menyewa. Wali kota justru berjanji membatasi izin baru."],
  ]),
  ...choose(A3, 3, { audio: "Un grupo de excursionistas ha descubierto por casualidad unas pinturas en una cueva de Cantabria. Se habían refugiado allí durante una fuerte tormenta. Según los investigadores del Museo Arqueológico, que ya las están estudiando, podrían tener más de veinte mil años. Por ahora, la cueva no se abrirá al público." }, [
    ["¿Por qué estaban los excursionistas en la cueva?", ["Para protegerse del mal tiempo.", "Porque estaban estudiando las pinturas.", "Porque la cueva estaba abierta al público."], "«Se habían refugiado allí durante una fuerte tormenta» = berlindung dari badai. Yang meneliti adalah para peneliti museum."],
  ]),
  ...choose(A3, 3, { audio: "Según una encuesta reciente, los españoles leen más que hace diez años, aunque dedican menos tiempo a cada libro. El sesenta y cinco por ciento lee al menos un libro cada tres meses, pero la mitad reconoce que lo hace sobre todo en vacaciones. Los libros electrónicos, en cambio, no han crecido tanto como se esperaba." }, [
    ["Según la encuesta, ¿qué pasa con los libros electrónicos?", ["Han tenido menos éxito del previsto.", "Son los más vendidos.", "Se leen sobre todo en vacaciones."], "«No han crecido tanto como se esperaba» = kurang sukses dari perkiraan. Yang dibaca saat liburan adalah buku secara umum."],
  ]),
];

// ---------- Tarea 4: mencocokkan orang dengan pernyataan ----------

const BARRIO = ["Echa de menos el lugar donde vivía antes.", "Le gusta el ambiente que hay en la calle.", "Se queja del ruido por la noche.", "Conoce a todos sus vecinos.", "Va a mudarse pronto.", "Tarda mucho en llegar al trabajo."];
const COMPRAS = ["Tuvo un problema con algo que compró por internet.", "Prefiere que le lleven la compra a casa.", "Ahorra dinero comprando cosas de segunda mano.", "Solo compra por internet en casos concretos.", "Ha dejado de comprar ropa nueva.", "Trabaja en una tienda online."];
const TELETRABAJO = ["Al principio le costó organizarse.", "Echa de menos a sus compañeros.", "Se ha mudado gracias al teletrabajo.", "Su empresa no le permite teletrabajar.", "Trabaja más horas que antes.", "Le parece ideal combinar casa y oficina."];
const STMT = (name: string) => `Escuche a ${name}. ¿Qué enunciado corresponde a lo que dice?`;

const auditiva4: Question[] = [
  pick(A4, 1, { audio: "Vivo en un barrio del centro y me encanta. Siempre hay gente en las terrazas, niños jugando en la plaza y un mercadillo los domingos. Aquí nunca me aburro." }, STMT("Marta"), BARRIO, 1, "Marta menyukai suasana ramai di jalan: teras, anak-anak bermain, pasar Minggu."),
  pick(A4, 1, { audio: "Mi barrio es tranquilo y bonito. El problema es que está muy lejos de todo. Cada mañana paso hora y media en el autobús para ir a la oficina, y otra hora y media para volver." }, STMT("Andrés"), BARRIO, 5, "Andrés butuh satu setengah jam naik bus ke kantor."),
  pick(A4, 1, { audio: "Hace un año me vine a vivir a la ciudad. Aquí tengo más trabajo y más cosas que hacer, pero a veces me acuerdo de mi pueblo, de los paseos por el campo y de mi casa con jardín." }, STMT("Lucía"), BARRIO, 0, "Lucía merindukan desanya (me acuerdo de mi pueblo). Ia tidak berencana pindah lagi."),
  pick(A4, 2, { audio: "Antes compraba todo en grandes almacenes, pero desde hace un par de años busco muebles, libros y electrodomésticos en aplicaciones donde la gente vende lo que ya no usa. Me he amueblado el piso entero por menos de quinientos euros." }, STMT("Gonzalo"), COMPRAS, 2, "Gonzalo membeli barang bekas dan menghemat banyak: seluruh flat kurang dari 500 euro."),
  pick(A4, 2, { audio: "El mes pasado pedí unas zapatillas por internet. Cuando llegaron, eran de otro color y de una talla menos. He escrito a la tienda tres veces y todavía no me han devuelto el dinero." }, STMT("Inés"), COMPRAS, 0, "Inés bermasalah dengan sepatu yang dipesan online dan uangnya belum dikembalikan."),
  pick(A4, 2, { audio: "Yo por internet solo compro cuando no encuentro algo en mi ciudad, por ejemplo, piezas para mi moto antigua. Para todo lo demás, prefiero ver las cosas y tocarlas antes de pagar." }, STMT("Ramón"), COMPRAS, 3, "Ramón belanja online hanya untuk barang yang tak ada di kotanya; selebihnya ia ingin melihat langsung."),
  pick(A4, 3, { audio: "Cuando empecé a trabajar desde casa, me pareció un sueño. Pero a los pocos meses me di cuenta de que nunca desconectaba. Contestaba correos a las diez de la noche y también los fines de semana. Ahora hago más horas que cuando iba a la oficina." }, STMT("Beatriz"), TELETRABAJO, 4, "Beatriz: «Ahora hago más horas que cuando iba a la oficina». Awalnya justru terasa seperti mimpi, bukan sulit."),
  pick(A4, 3, { audio: "Desde que puedo teletrabajar, dejé mi piso de Madrid y me fui a vivir a un pueblo de la sierra, donde el alquiler cuesta la mitad. Ahora solo voy a la oficina una vez al mes." }, STMT("Hugo"), TELETRABAJO, 2, "Hugo pindah ke desa di pegunungan berkat kerja jarak jauh."),
  pick(A4, 3, { audio: "Yo trabajo dos días en casa y tres en la oficina, y creo que es lo mejor. En casa me concentro más para escribir informes, y en la oficina tomo café con mis compañeros y las reuniones son más fáciles." }, STMT("Clara"), TELETRABAJO, 5, "Clara menganggap kombinasi rumah dan kantor paling baik. Ia tetap bertemu rekan kerja, jadi tidak merindukan mereka."),
];

// ---------- Tarea 5: percakapan, siapa yang mengatakan apa ----------

const FIESTA =
  "Hombre: Hola, Laura. ¿Ya has pensado qué hacemos para el cumpleaños de Elena? Mujer: Sí, Carlos. Había pensado en una cena sorpresa en mi casa, el viernes. Hombre: ¿En tu casa? ¿No es un poco pequeña? Somos casi quince. Mujer: Tienes razón. ¿Y si la hacemos en el jardín de tus padres? Hombre: Buena idea. Se lo pregunto esta noche. Yo me encargo de la música. Mujer: Perfecto. Y yo hago una tarta de chocolate, que es su favorita. Hombre: Genial. Pero hay que tener cuidado, que Elena no se entere de nada. Mujer: Tranquilo, no le diré nada.";
const FIESTA_OPTS = ["A. Laura", "B. Carlos", "C. Ninguno de los dos"];

const PISO =
  "Mujer: Sergio, ¿qué tal el piso que viste ayer? Hombre: Pues me gustó bastante, Pilar. Es grande, tiene dos baños y está al lado del metro. Mujer: ¿Y el precio? Hombre: Un poco más caro de lo que pensaba, pero el dueño me dijo que quizá lo bajaría si firmaba un contrato de dos años. Mujer: Yo que tú no firmaría por tanto tiempo. ¿Y si te cambian de trabajo? Hombre: Ya, también lo he pensado. Mujer: Cuando alquilé el mío, negocié con el dueño y me lo dejó cincuenta euros más barato. Pídele que te deje verlo otra vez, con más calma. Hombre: Sí, lo llamo mañana. Oye, ¿me acompañarías? Mujer: Claro, el sábado estoy libre.";
const PISO_OPTS = ["A. Pilar", "B. Sergio", "C. Ninguno de los dos"];

const JORNADA =
  "Hombre: Raquel, ¿te has enterado? Dicen que en verano vamos a tener jornada intensiva, de ocho a tres. Mujer: Sí, Javier, me lo contó ayer la jefa. A mí me viene fenomenal, porque así puedo recoger a los niños del campamento. Hombre: Pues a mí no me convence. Si entramos a las ocho, tendré que salir de casa a las siete, y no soy nada madrugador. Mujer: Ya, pero tendrás toda la tarde libre. Hombre: Eso sí. Además, la jefa dijo que quien quiera podrá seguir con el horario normal, ¿no? Mujer: No, eso no lo dijo. Dijo que lo estudiaría para los que viven lejos. Hombre: Entonces se lo preguntaré yo mismo. Por cierto, ¿tú ya has pedido las vacaciones? Mujer: Todavía no. Estoy esperando a que mi marido sepa las suyas.";
const JORNADA_OPTS = ["A. Raquel", "B. Javier", "C. Ninguno de los dos"];

const WHO_SAYS = (s: string) => `¿Quién dice o hace esto? «${s}»`;

const auditiva5: Question[] = [
  pick(A5, 1, { audio: FIESTA }, WHO_SAYS("Se va a encargar de la música."), FIESTA_OPTS, 1, "Carlos: «Yo me encargo de la música»."),
  pick(A5, 1, { audio: FIESTA }, WHO_SAYS("Propone celebrar la fiesta en su casa."), FIESTA_OPTS, 0, "Laura awalnya mengusulkan makan malam kejutan «en mi casa»."),
  pick(A5, 1, { audio: FIESTA }, WHO_SAYS("Va a comprar el regalo de Elena."), FIESTA_OPTS, 2, "Tidak ada yang membicarakan hadiah: Carlos mengurus musik, Laura membuat kue."),
  pick(A5, 2, { audio: PISO }, WHO_SAYS("Ya ha firmado un contrato de dos años."), PISO_OPTS, 2, "Sergio belum menandatangani apa pun; kontrak dua tahun hanya syarat agar harga turun."),
  pick(A5, 2, { audio: PISO }, WHO_SAYS("Consiguió pagar menos por su alquiler."), PISO_OPTS, 0, "Pilar menawar dan pemiliknya menurunkan sewa lima puluh euro."),
  pick(A5, 2, { audio: PISO }, WHO_SAYS("Va a ponerse en contacto con el propietario."), PISO_OPTS, 1, "Sergio: «Sí, lo llamo mañana» (menelepon pemilik flat)."),
  pick(A5, 3, { audio: JORNADA }, WHO_SAYS("Cree que cada empleado podrá elegir su horario."), JORNADA_OPTS, 1, "Javier mengira bos berkata siapa pun boleh tetap memakai jadwal biasa; Raquel membantahnya."),
  pick(A5, 3, { audio: JORNADA }, WHO_SAYS("Ya ha pedido las vacaciones."), JORNADA_OPTS, 2, "Raquel belum (todavía no), dan Javier tidak mengatakan sudah; ia hanya bertanya."),
  pick(A5, 3, { audio: JORNADA }, WHO_SAYS("El nuevo horario le ayudará a cuidar de sus hijos."), JORNADA_OPTS, 0, "Raquel bisa menjemput anak-anak dari perkemahan berkat jornada intensiva."),
];

// =====================================================================
// Expresión e interacción escritas
// =====================================================================

const SPELL = "Ejaan, aksen, dan tanda baca Spanyol (¿…?, ¡…!) benar.";

// ---------- Tarea 1: surat atau email balasan (100–120 kata) ----------

const mail = (level: Lv, passage: string, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: E1,
  level,
  passage,
  prompt: `${prompt} Escriba entre 100 y 120 palabras.`,
  minWords: 100,
  maxWords: 120,
  minutes: 25,
  checklist: [...points, "Salam pembuka dan penutup sesuai register (formal: Estimados señores / Atentamente; informal: Hola / Un abrazo).", `100–120 kata. ${SPELL}`],
  model,
});

const escritura1: Question[] = [
  mail(
    1,
    "Hola:\n¡Me ha dicho Marta que has cambiado de trabajo! ¿Es verdad? Cuéntame: ¿qué haces ahora? ¿Te gusta más que el anterior? ¿Qué tal tus compañeros? A ver si nos vemos pronto y me lo cuentas todo tomando algo.\nUn abrazo,\nCarolina",
    "Responda al correo de Carolina: explique en qué consiste su nuevo trabajo, compárelo con el anterior, hable de sus compañeros y proponga un día para verse.",
    ["Menjelaskan pekerjaan baru (me encargo de…, desde hace…).", "Perbandingan dengan pekerjaan lama (más… que, antes… ahora).", "Menggambarkan rekan kerja.", "Usul bertemu (¿Por qué no quedamos…?)."],
    "Hola, Carolina:\n¡Qué alegría recibir tu correo! Sí, es verdad: desde hace dos meses trabajo en una editorial. Me encargo de revisar traducciones de libros infantiles, algo que siempre había querido hacer. Me gusta mucho más que mi trabajo anterior en el banco, porque es más creativo y no tengo que pasar el día entre números. Además, el horario es más flexible y los viernes trabajo desde casa. Mis compañeros son muy simpáticos; casi todos son jóvenes y a menudo comemos juntos. ¿Por qué no quedamos el sábado por la tarde en la cafetería de siempre? Así te lo cuento todo con calma.\nUn abrazo,\nLaras",
  ),
  mail(
    1,
    "¡Hola!\nHe decidido que este año voy a hacer deporte de verdad, pero no sé qué elegir. Tú haces yoga desde hace tiempo, ¿verdad? ¿Dónde lo haces? ¿Fue difícil al principio? ¿Crees que me gustaría? Dame algún consejo, por favor.\nBesos,\nIrene",
    "Responda a Irene: cuéntele dónde y desde cuándo hace yoga, cómo fueron sus comienzos, qué le aporta y dele algún consejo.",
    ["Tempat dan durasi (desde hace…).", "Masa awal dengan pasado (al principio me costó…).", "Manfaat sekarang dalam presente.", "Saran dengan te recomiendo que / mi consejo es que + subjuntivo."],
    "Hola, Irene:\n¡Qué buena idea! Hago yoga desde hace tres años en un centro que está cerca de mi casa. Voy dos veces por semana, los lunes y los jueves por la tarde. Al principio me costó bastante, porque no era nada flexible y me dolía todo el cuerpo. Sin embargo, al cabo de un mes empecé a notar la diferencia: ahora duermo mejor, estoy más tranquila y ya no me duele la espalda. Creo que te gustaría mucho, porque tú también pasas muchas horas sentada. Mi consejo es que pruebes primero una clase gratuita y que no te compares con los demás. Si quieres, el jueves vienes conmigo.\nBesos,\nWulan",
  ),
  mail(
    2,
    "HOTEL MIRADOR DEL SUR\nEstimado cliente:\nGracias por alojarse en nuestro hotel. Nos gustaría conocer su opinión sobre su estancia para seguir mejorando. Puede responder a este correo con sus comentarios.\nAtentamente,\nDepartamento de Atención al Cliente",
    "Responda al hotel: diga cuándo se alojó, qué le gustó, explique los problemas que tuvo y diga qué espera que haga el hotel.",
    ["Register formal dengan usted/ustedes secara konsisten.", "Tanggal menginap dan hal positif.", "Masalah dengan pasado (no funcionaba, estuvo cerrada) dan penghubung (además, a pesar de que).", "Harapan dengan espero que + subjuntivo."],
    "Estimados señores:\nMe alojé en su hotel del 3 al 7 de agosto con mi familia y me gustaría comentarles algunos aspectos de nuestra estancia. Por una parte, el personal de recepción fue muy amable y el desayuno era excelente. Por otra parte, tuvimos varios problemas. El aire acondicionado de la habitación no funcionaba bien y, aunque lo comunicamos dos veces, nadie vino a repararlo. Además, la piscina estuvo cerrada tres días sin ningún aviso, a pesar de que en su página web aparecía como abierta. Por todo ello, espero que me devuelvan una parte del precio o que me ofrezcan un descuento para mi próxima visita.\nAtentamente,\nAhmad Fauzi",
  ),
  mail(
    2,
    "Hola:\nEl sábado 14 me cambio de piso y necesito ayuda para llevar las cajas. Sé que es mucho pedir, pero ¿podrías venir por la mañana? Después os invito a comer a todos.\nUn beso,\nMiguel",
    "Responda a Miguel: explique por qué no puede ayudarle ese día, ofrezca otra forma de ayudar y hágale algunas preguntas sobre el piso nuevo.",
    ["Menolak dengan sopan dan alasan (me encantaría, pero…).", "Menawarkan bantuan lain (¿Qué te parece si…?).", "Dua atau tiga pertanyaan tentang flat baru.", "Harapan penutup dengan espero que + subjuntivo."],
    "Hola, Miguel:\n¡Enhorabuena por el piso nuevo! Me encantaría ayudarte, pero ese sábado no puedo, porque mi hermana se casa en Bandung y viajo el viernes por la noche. Lo siento muchísimo. ¿Qué te parece si voy el jueves por la tarde y te ayudo a hacer las cajas? Tengo coche, así que también puedo llevar algunas cosas pequeñas el viernes antes de irme. Y cuando vuelva, te ayudo a colgar cuadros o a montar muebles, si quieres. Por cierto, ¿cómo es el piso? ¿Está cerca del centro? ¿Tiene terraza? Espero que la mudanza vaya muy bien y que no llueva ese día.\nUn beso,\nRizky",
  ),
  mail(
    3,
    "AYUNTAMIENTO DE SAN ROQUE\nBuzón ciudadano\nEstamos preparando el presupuesto del próximo año. Escríbanos y cuéntenos qué problemas tiene su barrio y qué mejoras propone. Las mejores propuestas se presentarán en el pleno municipal.",
    "Escriba un correo al Ayuntamiento: preséntese, explique un problema de su barrio, cuente cómo les afecta a usted y a sus vecinos, y proponga una o dos soluciones.",
    ["Perkenalan singkat dan tujuan menulis (Les escribo para…).", "Deskripsi masalah dan akibatnya (por eso, por lo tanto).", "Usulan dengan les propongo que / sería conveniente que + subjuntivo.", "Register formal yang konsisten."],
    "Estimados señores:\nMe llamo Siti Rahma y vivo desde hace cinco años en el barrio de La Estación. Les escribo para informarles de un problema que nos preocupa mucho a los vecinos: el parque de la calle Olivo está en muy mal estado. Los columpios están rotos, casi no hay luz por la noche y las papeleras siempre están llenas. Por eso, muchas familias han dejado de ir y los niños tienen que jugar en la calle. Les propongo que arreglen los columpios y que instalen más farolas. Además, sería necesario limpiar el parque al menos dos veces por semana. Espero que tengan en cuenta nuestra propuesta.\nAtentamente,\nSiti Rahma",
  ),
  mail(
    3,
    "¡Hola!\nTengo que contarte algo: estoy pensando en dejar mi trabajo y pasar un año viajando por América Latina. Tengo algunos ahorros, pero mis padres dicen que es una locura y que después no encontraré trabajo. Tú también viviste fuera, ¿no? ¿Qué harías tú en mi lugar?\nUn abrazo,\nÓscar",
    "Responda a Óscar: cuéntele su propia experiencia, dígale qué haría usted en su lugar y dele dos o tres consejos.",
    ["Pengalaman sendiri dengan indefinido dan pluscuamperfecto (nunca había vivido solo).", "Pendapat dengan yo en tu lugar + condicional.", "Saran dengan te aconsejo que / es importante que + subjuntivo.", "Menanggapi kekhawatiran orang tuanya."],
    "Hola, Óscar:\n¡Qué noticia! Entiendo a tus padres, pero yo creo que no es ninguna locura. Cuando terminé la carrera, pasé un año en México dando clases de inglés y fue la mejor decisión de mi vida. Antes de ir nunca había vivido solo, y allí aprendí a resolver problemas y a hablar español de verdad. Yo en tu lugar lo haría, pero con un plan. Te aconsejo que no dejes el trabajo sin hablar antes con tu jefe; a lo mejor puedes pedir una excedencia. También es importante que calcules bien cuánto dinero necesitas cada mes. Y, sobre todo, escribe un blog: puede ayudarte a encontrar trabajo después.\nUn abrazo,\nBima",
  ),
];

// ---------- Tarea 2: teks pilihan (130–150 kata) ----------

const text2 = (level: Lv, prompt: string, points: string[], model: string, passage?: string): Question => ({
  type: "write",
  task: E2,
  level,
  ...(passage ? { passage } : {}),
  prompt: `${prompt} Escriba entre 130 y 150 palabras.`,
  minWords: 130,
  maxWords: 150,
  minutes: 35,
  checklist: [...points, "Paragraf jelas dengan penghubung (además, sin embargo, por eso, al final).", `130–150 kata. ${SPELL}`],
  model,
});

const escritura2: Question[] = [
  text2(
    1,
    "Opción 1. Una revista para estudiantes de español organiza un concurso con el tema «La persona más importante de mi vida». Escriba un texto en el que cuente quién es esa persona, de qué la conoce, cómo es y por qué es tan importante para usted.",
    ["Memperkenalkan orangnya dan hubungannya dengan Anda.", "Kenangan dengan imperfecto (pasaba las tardes, me enseñaba).", "Sifat dan satu kisah singkat dengan indefinido.", "Alasan pentingnya (Para mí es tan importante porque…)."],
    "La persona más importante de mi vida es mi abuela Sumarni. Tiene ochenta y dos años y vive en un pueblo cerca de Solo, en la isla de Java. Cuando yo era pequeña, mis padres trabajaban todo el día, así que pasaba las tardes en su casa. Ella me enseñaba a cocinar, me contaba historias de su juventud y me ayudaba con los deberes, aunque solo había estudiado hasta los doce años.\nMi abuela es una mujer trabajadora, alegre y muy valiente. Se quedó viuda muy joven y sacó adelante sola a cinco hijos con una pequeña tienda de telas.\nPara mí es tan importante porque me enseñó que con esfuerzo se puede conseguir casi todo. Ahora vivo en Yakarta y no la veo tanto como me gustaría, pero la llamo cada domingo y siempre me da los mejores consejos.",
  ),
  text2(
    1,
    "Opción 1. Escriba un texto para la revista de su escuela de idiomas sobre su afición favorita: cuándo y cómo empezó, por qué le gusta, qué le ha aportado y qué recomendaría a quien quiera empezar.",
    ["Awal hobi dengan indefinido dan imperfecto.", "Kebiasaan sekarang dan alasan menyukainya.", "Manfaat dengan pretérito perfecto (me ha ayudado a…).", "Saran dengan le recomiendo que + subjuntivo."],
    "Desde hace cinco años mi gran afición es la fotografía. Todo empezó cuando mi tío me regaló su vieja cámara por mi cumpleaños. Al principio hacía fotos de todo: de mi gato, de las flores del jardín, de mis amigos… Casi todas salían borrosas, pero me divertía muchísimo.\nHoy salgo a hacer fotos casi todos los fines de semana. Lo que más me gusta es fotografiar a la gente en los mercados, porque cada cara cuenta una historia. Además, la fotografía me ha ayudado a fijarme en detalles que antes no veía y a ser más paciente.\nSi alguien quiere empezar, le recomiendo que no se compre una cámara cara, porque el móvil es suficiente para aprender. Lo importante es practicar mucho, mirar el trabajo de otros fotógrafos y no tener miedo a equivocarse. ¡A veces las mejores fotos son las que no esperamos!",
  ),
  text2(
    2,
    "Opción 1. Ha leído esta noticia en un foro de internet. Escriba un comentario en el que dé su opinión sobre el tema, explique cómo es la situación en su país y cuente su experiencia o la de alguien que conoce.",
    ["Pendapat jelas di awal dan akhir (Creo que…, En mi opinión…).", "Perbandingan dengan negara sendiri.", "Pengalaman pribadi dengan imperfecto dan indefinido.", "Kesimpulan dengan lo importante es que + subjuntivo."],
    "Me ha sorprendido mucho esta noticia, aunque entiendo bien la situación. Creo que es muy difícil independizarse cuando los sueldos son bajos y los alquileres no paran de subir.\nEn mi país, Indonesia, también es normal vivir con los padres hasta casarse, pero los motivos no son solo económicos. Para muchas familias es una cuestión cultural: los hijos se quedan en casa y, más tarde, cuidan de sus padres cuando son mayores.\nEn mi caso, me fui de casa a los diecinueve años para estudiar en otra ciudad. Al principio compartía piso con tres compañeros y apenas tenía dinero, pero aprendí a organizarme, a cocinar y a tomar decisiones solo. Mi hermano, en cambio, sigue viviendo con mis padres y está muy contento.\nEn mi opinión, lo importante no es la edad, sino que cada persona pueda elegir libremente.",
    "Según un estudio reciente, los jóvenes españoles se van de casa de sus padres, de media, a los treinta años, una de las edades más altas de Europa. Los principales motivos son los sueldos bajos y el alto precio de la vivienda.",
  ),
  text2(
    2,
    "Opción 2. Escriba un relato que empiece con esta frase: «Cuando abrí la puerta, no podía creer lo que estaba viendo». Cuente dónde estaba, qué había pasado antes, cómo se sintió y cómo terminó la historia.",
    ["Kalimat pembuka dipakai persis.", "Latar dengan imperfecto, kejadian dengan indefinido.", "Kejadian sebelumnya dengan pluscuamperfecto (nadie se había acordado).", "Perasaan dan akhir cerita."],
    "Cuando abrí la puerta, no podía creer lo que estaba viendo. Mi salón estaba lleno de globos de colores y allí estaban todos mis amigos gritando: «¡Sorpresa!».\nAquel día cumplía treinta años y, sinceramente, pensaba que nadie se había acordado. Por la mañana nadie me había llamado y en el trabajo todo había sido normal. Por la tarde, incluso, mi mejor amiga me había dicho que estaba enferma y que no podía cenar conmigo. Por eso volví a casa bastante triste.\nMás tarde supe que lo habían preparado todo durante semanas. Mi hermana les había dado las llaves de mi piso y mi vecina los había ayudado a entrar sin hacer ruido.\nMe emocioné tanto que empecé a llorar delante de todos. Fue una noche inolvidable: cenamos, bailamos hasta las tres y, al final, cada uno me dijo unas palabras muy bonitas.",
  ),
  text2(
    3,
    "Opción 1. Ha leído esta noticia en un periódico digital. Escriba un texto para el foro del periódico en el que dé su opinión sobre la medida, explique sus ventajas e inconvenientes y proponga alguna idea para que funcione.",
    ["Pendapat jelas dan seimbang (aunque entiendo…).", "Kelebihan dan kekurangan dengan por un lado / por otro lado dan futuro (habrá, serán).", "Usulan dengan propongo que + subjuntivo atau sería buena idea + infinitif.", "Contoh atau pengalaman pendukung."],
    "En mi opinión, cerrar el centro histórico al tráfico es una medida positiva, aunque entiendo la preocupación de los comerciantes.\nPor un lado, tiene muchas ventajas. Habrá menos contaminación y menos ruido, y las calles serán más seguras para los niños y las personas mayores. Además, pasear por el centro será mucho más agradable, lo que puede atraer a más visitantes.\nPor otro lado, es verdad que algunas personas tendrán más dificultades para llegar, sobre todo quienes viven en las afueras o tienen problemas para caminar.\nPara que la medida funcione, propongo que el Ayuntamiento mejore el transporte público y construya aparcamientos a la entrada del centro. También sería buena idea crear un servicio de reparto a domicilio para los clientes de las tiendas.\nHace dos años visité una ciudad que había hecho lo mismo. Al principio hubo críticas, pero hoy nadie quiere volver atrás.",
    "El Ayuntamiento ha aprobado cerrar el centro histórico al tráfico a partir de enero. Solo podrán entrar los vecinos, los taxis, los autobuses y, por las mañanas, los vehículos de reparto. Los comerciantes temen perder clientes.",
  ),
  text2(
    3,
    "Opción 2. Una página web sobre personajes históricos busca textos de sus lectores. Escriba la biografía de una persona de su país a la que usted admira: quién fue, cómo fue su vida, qué hizo y por qué la admira.",
    ["Data pokok: kapan dan di mana lahir, latar keluarga.", "Urutan hidup dengan indefinido, kebiasaan dengan imperfecto.", "Pencapaian dan warisannya.", "Alasan mengagumi (La admiro porque…)."],
    "Raden Ajeng Kartini nació en 1879 en Jepara, en la isla de Java, en una familia noble. Su padre le permitió estudiar en una escuela holandesa, algo muy poco común para una niña de su época. Sin embargo, cuando cumplió doce años tuvo que dejar los estudios y quedarse en casa hasta casarse, como era costumbre.\nDurante esos años, Kartini leía todos los libros que encontraba y escribía cartas a amigas holandesas. En ellas hablaba de la situación de las mujeres javanesas y defendía su derecho a estudiar. En 1903 se casó y, con el apoyo de su marido, abrió una escuela para niñas. Murió al año siguiente, con solo veinticinco años.\nDespués de su muerte, sus cartas se publicaron en un libro. La admiro porque luchó por sus ideas en una época muy difícil. Hoy, cada 21 de abril, celebramos su día en Indonesia.",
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

const PRES = { prepSeconds: 60, speakSeconds: 150 };
const CONV = { speakSeconds: 90 };
const FOTO = { prepSeconds: 30, speakSeconds: 150 };
const ROL = { prepSeconds: 30, speakSeconds: 150 };

// ---------- Tarea 1: presentación de un tema ----------

const oral1: Question[] = [
  speak(O1, 1, "Presente el tema «Mi lugar favorito de la ciudad donde vivo» (2–3 minutos): qué lugar es y cómo es, desde cuándo lo conoce, qué hace allí y por qué lo recomendaría.", ["Deskripsi tempat (está en…, tiene…, hay…).", "Sejak kapan (lo conozco desde hace…).", "Kegiatan dengan presente dan kata frekuensi.", "Rekomendasi dengan alasan; ada pembuka dan penutup."], "Voy a hablar de mi lugar favorito de Bandung: un parque pequeño que está cerca de mi casa. No es muy famoso, pero tiene árboles enormes, un lago con patos y muchos bancos a la sombra. Lo conozco desde hace casi diez años, porque mis padres me llevaban allí los domingos cuando era niño. Ahora voy dos o tres veces por semana. Por las mañanas salgo a correr y los fines de semana leo un libro o quedo con mis amigos para tomar un café en el quiosco. Lo recomendaría a cualquier persona que visite la ciudad, porque es tranquilo, gratuito y muy bonito, sobre todo al atardecer. Para mí es el mejor sitio para descansar del ruido de la ciudad.", PRES),
  speak(O1, 1, "Presente el tema «Mis vacaciones ideales» (2–3 minutos): adónde le gustaría ir, con quién, qué haría allí y cómo son normalmente sus vacaciones.", ["Keinginan dengan condicional (me gustaría, iría, haría).", "Membedakan ideal (condicional) dan kenyataan (presente).", "Alasan memilih tempat.", "Penutup yang merangkum."], "Mis vacaciones ideales serían en Japón, en primavera, cuando florecen los cerezos. Me gustaría ir con mi mejor amiga, porque las dos somos aficionadas a la cultura japonesa. Primero pasaríamos unos días en Tokio para visitar museos y probar la comida de la calle. Después iríamos en tren a Kioto, donde dormiríamos en una casa tradicional y visitaríamos los templos. También me encantaría subir al monte Fuji, aunque no sé si estaría en forma. En realidad, mis vacaciones normalmente son muy diferentes: voy al pueblo de mis abuelos o paso unos días en la playa con mi familia, porque viajar tan lejos es muy caro. Pero estoy ahorrando y espero hacer este viaje dentro de un par de años.", PRES),
  speak(O1, 2, "Presente el tema «Un cambio importante en mi vida» (2–3 minutos): qué cambió y cuándo, cómo era su vida antes, cómo se sintió y cómo es su vida ahora.", ["Kapan dan apa yang berubah (indefinido).", "Kehidupan sebelumnya dengan imperfecto.", "Perasaan (me sentía…, al principio me costó…).", "Perbandingan dengan sekarang (presente / pretérito perfecto)."], "El cambio más importante de mi vida fue cuando me fui a vivir a otra ciudad para estudiar en la universidad. Tenía dieciocho años y nunca había vivido fuera de casa. Antes mi madre me lo hacía todo: cocinaba, lavaba la ropa y me despertaba por las mañanas. En la residencia, de repente, tuve que organizarme solo. Al principio me sentía muy solo y echaba mucho de menos a mi familia; llamaba a mi madre todos los días. Pero poco a poco conocí a gente nueva, aprendí a cocinar algunos platos y empecé a disfrutar de mi libertad. Ahora creo que ese cambio me ha hecho más responsable y más independiente. Todavía echo de menos la comida de mi madre, eso sí.", PRES),
  speak(O1, 2, "Presente el tema «La comida de mi país» (2–3 minutos): platos típicos, costumbres a la hora de comer, diferencias con España y un plato que recomendaría a un extranjero.", ["Deskripsi umum dengan se impersonal (se come, se usa).", "Perbandingan dengan Spanyol (en cambio, mientras que).", "Rekomendasi dengan te recomiendo que + subjuntivo.", "Struktur jelas: pembuka, isi, penutup."], "En Indonesia la comida es muy variada, porque cada isla tiene sus propios platos. Lo más importante es el arroz: se come en el desayuno, en la comida y en la cena. Normalmente se acompaña de verduras, pollo, pescado o tempe, que es un alimento hecho con soja. Mucha gente come con la mano derecha, sobre todo en casa. Una gran diferencia con España es el horario: nosotros comemos a mediodía y cenamos hacia las siete, mientras que en España se cena mucho más tarde. Además, nuestra comida es mucho más picante. A un extranjero le recomendaría que probara el rendang, un plato de carne con leche de coco y especias que se cocina durante horas. Es delicioso, aunque hay que tener cuidado con el picante.", PRES),
  speak(O1, 3, "Presente el tema «El deporte en mi vida» (2–3 minutos): qué deporte practica o practicaba, qué ventajas tiene, qué dificultades ha tenido y qué consejos daría a alguien que quiere empezar.", ["Pengalaman dengan pretérito perfecto dan indefinido.", "Kelebihan dengan penghubung (además, por un lado…).", "Kesulitan dan cara mengatasinya.", "Saran dengan es importante que / te aconsejo que + subjuntivo."], "El deporte siempre ha sido importante en mi vida. De pequeño jugaba al fútbol, pero hace cuatro años empecé a correr y desde entonces no he parado. Corro tres veces por semana y el año pasado terminé mi primera media maratón. Para mí correr tiene muchas ventajas: me ayuda a estar en forma, a dormir mejor y, sobre todo, a olvidarme del estrés del trabajo. Además, es barato, porque solo necesitas unas buenas zapatillas. Sin embargo, también he tenido dificultades. Hace dos años me lesioné la rodilla por correr demasiado y tuve que parar tres meses. A alguien que quiera empezar le aconsejo que vaya poco a poco, que no se compare con los demás y que descanse lo suficiente. Lo importante es que lo disfrute.", PRES),
  speak(O1, 3, "Presente el tema «Vivir solo o compartir piso» (2–3 minutos): su experiencia, ventajas e inconvenientes de cada opción, qué prefiere usted y por qué.", ["Pengalaman pribadi dengan berbagai pasado.", "Kelebihan dan kekurangan dua pilihan secara seimbang.", "Preferensi dengan alasan (prefiero… porque…).", "Kesimpulan atau saran (depende de…, lo ideal sería…)."], "Yo he probado las dos opciones. Durante la universidad compartí piso con tres compañeros y desde hace dos años vivo solo. Compartir piso tiene muchas ventajas: es mucho más barato, nunca te sientes solo y aprendes a convivir con personas diferentes. Pero también tiene inconvenientes. En mi caso, uno de mis compañeros nunca limpiaba la cocina y a veces había discusiones por el ruido. Vivir solo, en cambio, te da mucha libertad: puedes organizar la casa como quieres y nadie te molesta. El problema es el precio del alquiler y que, a veces, me siento un poco aislado. Ahora mismo prefiero vivir solo, porque trabajo muchas horas y necesito tranquilidad. Pero creo que para un estudiante lo ideal sería compartir piso, al menos al principio.", PRES),
];

// ---------- Tarea 2: conversación sobre el tema ----------

const ASK = (topic: string) => `Conversación sobre el tema «${topic}». Escuche las preguntas del examinador y responda con detalle.`;

const oral2: Question[] = [
  speak(O2, 1, ASK("Mi lugar favorito"), ["Menjawab kedua pertanyaan.", "Pengalaman dengan pretérito perfecto (he estado, nunca he ido).", "Satu alasan atau contoh."], "Sí, me gustan mucho los parques, pero prefiero la playa, porque me relaja el sonido del mar. Hay un sitio que todavía no conozco y me gustaría visitar: el lago Toba, en Sumatra. Mis padres estuvieron allí hace años y siempre dicen que es precioso.", CONV, { audio: "¿Le gustan más los lugares tranquilos o los lugares con mucha gente? ¿Hay algún lugar de su país que no conozca y que le gustaría visitar?" }),
  speak(O2, 1, ASK("Mis vacaciones ideales"), ["Preferensi dengan alasan.", "Pengalaman liburan terakhir dengan indefinido.", "Satu detail menarik."], "Prefiero viajar con amigos, porque es más divertido y podemos compartir los gastos. Mis últimas vacaciones fueron en julio. Fui a Lombok con tres compañeros de trabajo, alquilamos motos y recorrimos toda la isla. Lo mejor fue un día que subimos a una cascada escondida.", CONV, { audio: "¿Prefiere viajar solo, con su familia o con amigos? ¿Por qué? ¿Cómo fueron sus últimas vacaciones?" }),
  speak(O2, 2, ASK("Un cambio importante en mi vida"), ["Menanggapi pertanyaan hipotetis dengan condicional.", "Memberi saran dengan subjuntivo.", "Menghubungkan dengan pengalaman sendiri."], "Si pudiera volver atrás, creo que lo haría igual, aunque intentaría conocer a más gente desde el principio. A alguien que va a vivir solo por primera vez le diría que aprenda a cocinar algunos platos antes de irse y que no tenga miedo de pedir ayuda. Los primeros meses son los más difíciles.", CONV, { audio: "Si pudiera volver atrás, ¿haría algo de manera diferente? ¿Qué consejo le daría a alguien que va a vivir solo por primera vez?" }),
  speak(O2, 2, ASK("La comida de mi país"), ["Menjawab dengan pengalaman nyata (he probado…).", "Pendapat dengan alasan.", "Perbandingan sederhana."], "Sí, he probado varios platos españoles en un restaurante de Yakarta. La tortilla de patatas me encantó, pero el jamón me pareció demasiado salado. Creo que la comida española es menos picante que la nuestra, pero usa mucho aceite de oliva, y eso me gusta.", CONV, { audio: "¿Ha probado alguna vez la comida española? ¿Qué le pareció? ¿Qué diferencias principales ve con la comida de su país?" }),
  speak(O2, 3, ASK("El deporte en mi vida"), ["Pendapat tentang topik umum (Creo que… / No creo que + subjuntivo).", "Argumen dan contoh.", "Usulan konkret."], "No creo que los jóvenes hagan menos deporte que antes, pero sí que lo hacen de otra manera: van al gimnasio o siguen vídeos en internet en vez de jugar en la calle. Para que hagan más ejercicio, sería importante que los colegios ofrecieran más horas de educación física y que hubiera instalaciones gratuitas en los barrios.", CONV, { audio: "¿Cree que hoy en día los jóvenes hacen menos deporte que antes? ¿Qué se podría hacer para que la gente hiciera más ejercicio?" }),
  speak(O2, 3, ASK("Vivir solo o compartir piso"), ["Menjelaskan situasi di negara sendiri.", "Membandingkan dengan Spanyol.", "Pendapat pribadi dengan alasan."], "En mi país es bastante raro que los jóvenes vivan solos. Normalmente se quedan con sus padres hasta casarse, sobre todo las chicas. En las grandes ciudades está cambiando un poco, porque mucha gente se muda para trabajar. Yo creo que vivir solo unos años es una experiencia muy buena para madurar.", CONV, { audio: "En su país, ¿es normal que los jóvenes vivan solos o con amigos? ¿Está cambiando la situación? ¿Qué opina usted?" }),
];

// ---------- Tarea 3: descripción de una fotografía ----------

const PHOTO_ASK = "Describa la fotografía (2–3 minutos): quiénes son las personas y qué relación cree que tienen, dónde están, qué están haciendo, qué cree que ha pasado antes y qué va a pasar después.";
const PHOTO_CHECK = ["Lokasi dan orang (En la foto se ve…, al fondo hay…).", "Kegiatan dengan estar + gerundio.", "Dugaan dengan creo que / parece que / seguramente / puede que + subjuntivo.", "Sebelum (pretérito perfecto/indefinido) dan sesudah (ir a / futuro)."];

const oral3: Question[] = [
  speak(O3, 1, PHOTO_ASK, PHOTO_CHECK, "En la foto se ve una pareja joven en un piso casi vacío. Hay muchas cajas de cartón en el suelo, así que creo que acaban de mudarse. El chico está subido a una escalera y está colgando una lámpara, y la chica está abriendo una caja con libros. Parecen cansados, pero contentos. Seguramente han pasado todo el día subiendo cajas. Al fondo hay una ventana grande y se ve que está atardeciendo. Creo que es su primer piso juntos. Después, seguramente van a pedir una pizza, porque la cocina todavía no está preparada, y mañana van a seguir colocando las cosas.", FOTO, { passage: "Fotografía: un salón casi vacío con muchas cajas de cartón. Un chico joven, subido a una escalera, cuelga una lámpara; una chica abre una caja llena de libros. Por la ventana se ve el atardecer." }),
  speak(O3, 1, PHOTO_ASK, PHOTO_CHECK, "La foto es en una biblioteca. Hay cuatro estudiantes alrededor de una mesa llena de libros, cuadernos y un ordenador portátil. Creo que son compañeros de la universidad y que están preparando un trabajo o un examen. Una chica está explicando algo y señalando la pantalla, y los otros la están escuchando con atención. Un chico está tomando notas. Parece que llevan muchas horas allí, porque hay varias botellas de agua y una bolsa de galletas. Seguramente tienen un examen pronto. Después de estudiar, puede que vayan a tomar algo juntos para descansar.", FOTO, { passage: "Fotografía: una biblioteca universitaria. Cuatro jóvenes alrededor de una mesa con libros, cuadernos, un portátil, botellas de agua y una bolsa de galletas. Una chica señala la pantalla; un chico toma notas." }),
  speak(O3, 2, PHOTO_ASK, [...PHOTO_CHECK, "Kosakata tema lingkungan (basura, reciclar, voluntarios)."], "En esta foto se ve una playa por la mañana. Hay un grupo de personas de diferentes edades con guantes y bolsas de basura. Llevan camisetas del mismo color, así que creo que son voluntarios de una asociación. Están recogiendo plásticos, latas y botellas de la arena. En primer plano, un niño le está enseñando una botella a una mujer mayor, quizás su abuela. Parece que hay mucha basura, seguramente porque el día anterior hubo una fiesta o una tormenta. Creo que, cuando terminen, van a separar la basura para reciclarla y luego se van a hacer una foto todos juntos.", FOTO, { passage: "Fotografía: una playa por la mañana. Un grupo de personas de distintas edades, con guantes y camisetas verdes iguales, recoge plásticos y latas en bolsas grandes. En primer plano, un niño enseña una botella a una señora mayor." }),
  speak(O3, 2, PHOTO_ASK, [...PHOTO_CHECK, "Menebak perasaan orang (parece nerviosa porque…)."], "La foto es en una oficina moderna. Hay una mujer joven, muy bien vestida, sentada delante de dos personas mayores, un hombre y una mujer, que tienen unos papeles en la mano. Creo que es una entrevista de trabajo. La chica está hablando y sonriendo, pero parece un poco nerviosa, porque tiene las manos juntas sobre la mesa. El hombre está leyendo su currículum. Seguramente ella ha preparado la entrevista durante días. Creo que al final le van a preguntar cuándo puede empezar y que dentro de unos días la van a llamar para darle una respuesta.", FOTO, { passage: "Fotografía: una oficina moderna. Una mujer joven con traje, sentada al otro lado de una mesa frente a un hombre y una mujer mayores que leen unos papeles. Ella sonríe y tiene las manos juntas sobre la mesa." }),
  speak(O3, 3, PHOTO_ASK, [...PHOTO_CHECK, "Dugaan tentang hubungan antartokoh dan cerita di baliknya."], "En la foto se ve una cocina familiar. Hay tres generaciones: una abuela, su hija y una niña de unos ocho años. Están preparando algo juntas, creo que empanadillas o algún tipo de pasta, porque hay harina por toda la mesa. La abuela le está enseñando a la niña cómo cerrar la masa, y la niña la está mirando muy concentrada. La madre se está riendo, quizás porque la niña tiene harina en la cara. Parece que es un día de fiesta, porque al fondo se ve una mesa preparada con muchos platos. Seguramente después va a llegar el resto de la familia y van a comer todos juntos.", FOTO, { passage: "Fotografía: una cocina. Una abuela, una mujer de unos cuarenta años y una niña preparan empanadillas en una mesa llena de harina. La niña tiene harina en la cara; la madre se ríe. Al fondo, en el comedor, una mesa grande preparada para muchas personas." }),
  speak(O3, 3, PHOTO_ASK, [...PHOTO_CHECK, "Menebak apa yang terjadi sebelumnya (puede que haya perdido…, se le ha estropeado…)."], "La foto es en una parada de autobús, un día de lluvia. Hay varias personas esperando bajo la marquesina: un señor con traje que está mirando el reloj, una chica con auriculares y una madre con un carrito de bebé. Fuera de la marquesina, un chico sin paraguas está completamente mojado y parece enfadado. Creo que se le ha olvidado el paraguas en casa o que no esperaba que lloviera. Todos parecen impacientes, así que seguramente el autobús lleva retraso. Quizás el señor va a llegar tarde a una reunión. Creo que dentro de poco va a llegar el autobús lleno de gente y no van a poder subir todos.", FOTO, { passage: "Fotografía: una parada de autobús bajo una lluvia fuerte. Bajo la marquesina, un señor con traje mira el reloj, una chica escucha música con auriculares y una madre empuja un carrito. Fuera, un chico sin paraguas, empapado, con cara de enfado." }),
];

// ---------- Tarea 4: situación simulada ----------

const oral4: Question[] = [
  speak(O4, 1, "Imagine que quiere alquilar un piso y va a una agencia inmobiliaria. Hable con el empleado (el examinador): explique qué tipo de piso busca, en qué zona y cuánto puede pagar, y pregunte por las condiciones del alquiler.", ["Menjelaskan kebutuhan (Busco un piso que tenga… + subjuntivo).", "Zona dan anggaran (puedo pagar como máximo…).", "Pertanyaan tentang syarat sewa (fianza, contrato, gastos).", "Bahasa sopan dengan usted."], "Buenos días. Estoy buscando un piso de alquiler para mí y mi pareja. Necesitamos un piso de dos dormitorios que tenga ascensor y, si es posible, terraza. Preferimos una zona tranquila, pero que esté bien comunicada con el centro, porque los dos trabajamos allí. Podemos pagar como máximo novecientos euros al mes. ¿Qué tienen disponible? ¿Los gastos de comunidad están incluidos? ¿Cuántos meses de fianza hay que pagar? ¿Y para cuánto tiempo es el contrato? Me gustaría ver algún piso esta semana, si es posible.", ROL, { audio: "Buenos días, siéntese, por favor. ¿En qué puedo ayudarle?" }),
  speak(O4, 1, "Imagine que está en la biblioteca de su barrio y quiere hacerse socio. Hable con el bibliotecario (el examinador): pida información sobre el carné, los préstamos y los servicios que ofrece la biblioteca.", ["Meminta informasi (Quería información sobre…, ¿Qué necesito para…?).", "Pertanyaan tentang jumlah dan lama pinjaman.", "Bertanya layanan lain (wifi, kursus, ruang belajar).", "Menutup percakapan dengan sopan."], "Buenas tardes. Quería hacerme socio de la biblioteca. ¿Qué tengo que hacer? ¿Necesito algún documento? Tengo aquí mi pasaporte y el certificado de empadronamiento. ¿Cuántos libros puedo llevarme a la vez y durante cuánto tiempo? ¿Y se pueden renovar por internet? También me gustaría saber si tienen libros en inglés y si organizan algún club de lectura o actividades para practicar español. Muchas gracias por la información.", ROL, { audio: "Hola, buenas tardes. ¿Qué deseaba?" }),
  speak(O4, 2, "Imagine que está en una entrevista de trabajo para trabajar como recepcionista en un hotel. Responda a las preguntas del entrevistador (el examinador): hable de su experiencia, sus estudios, los idiomas que habla y su disponibilidad.", ["Pengalaman dengan pretérito perfecto dan indefinido (he trabajado, trabajé dos años en…).", "Kualitas pribadi dengan contoh.", "Ketersediaan waktu dan pertanyaan balik tentang pekerjaan.", "Register formal."], "Buenos días. Encantada de conocerle. Estudié Turismo en la Universidad de Udayana, en Bali, y después trabajé dos años en la recepción de un hotel de cuatro estrellas. Allí aprendí a atender a clientes de muchos países y a resolver problemas con rapidez. Hablo indonesio, inglés y español, y ahora estoy estudiando un poco de francés. Me considero una persona responsable, organizada y muy paciente. Tengo disponibilidad total, también para trabajar de noche y los fines de semana. ¿Podría decirme cuál sería el horario y cuándo empezaría el contrato?", ROL, { audio: "Buenos días. Siéntese, por favor. Cuénteme un poco sobre usted y sobre su experiencia." }),
  speak(O4, 2, "Imagine que una asociación de su ciudad organiza una limpieza de la playa el próximo domingo. Usted llama por teléfono para participar. Hable con la persona responsable (el examinador): pregunte la hora y el lugar de encuentro, qué hay que llevar y si puede ir con sus hijos.", ["Menyapa dan menjelaskan tujuan telepon.", "Pertanyaan tentang jam, tempat, dan perlengkapan.", "Bertanya dengan sopan (¿Sería posible…?, ¿Podría…?).", "Konfirmasi informasi di akhir."], "Hola, buenos días. Llamo por la limpieza de la playa del domingo. He visto el cartel en el centro cultural y me gustaría participar. ¿A qué hora empieza y dónde quedamos exactamente? ¿Tenemos que llevar guantes y bolsas, o los dais vosotros? Otra cosa: tengo dos hijos de diez y doce años, ¿sería posible que vinieran conmigo? Les encanta el mar. Entonces, a las nueve en la entrada principal de la playa, ¿verdad? Perfecto, muchas gracias. Allí nos vemos.", ROL, { audio: "Asociación Mar Limpio, ¿dígame?" }),
  speak(O4, 3, "Imagine que compró una cafetera hace tres semanas y ya no funciona. Vuelve a la tienda. Hable con el dependiente (el examinador): explique qué pasó, muestre el tique y pida una solución. El dependiente no acepta su primera propuesta.", ["Menjelaskan masalah dengan pasado (la compré…, dejó de funcionar…).", "Meminta solusi (Quiero que me devuelvan… + subjuntivo).", "Bernegosiasi saat usulan ditolak (Entonces, ¿podrían…?).", "Tetap sopan tetapi tegas."], "Buenas tardes. Hace tres semanas compré esta cafetera aquí, tengo el tique. La usé normalmente, pero ayer dejó de funcionar: se enciende la luz, pero no sale el café. Me gustaría que me devolvieran el dinero, por favor. ¿Cómo dice? ¿Que no hacen devoluciones después de quince días? Bueno, pero la cafetera tiene dos años de garantía, ¿no? Entonces quiero que me la cambien por una nueva ahora mismo. No quiero esperar un mes a que la reparen, porque la uso todos los días. Si no es posible, me gustaría hablar con el encargado.", ROL, { audio: "Buenas tardes. ¿En qué puedo ayudarle?" }),
  speak(O4, 3, "Imagine que su vecino de arriba hace mucho ruido por las noches desde hace semanas. Usted llama a su puerta para hablar con él (el examinador): explique el problema, escuche su versión y lleguen a un acuerdo.", ["Membuka percakapan dengan ramah.", "Menjelaskan masalah dan akibatnya (desde hace…, no puedo dormir).", "Usulan dengan ¿Le importaría…? / Le agradecería que….", "Mencapai kesepakatan dan menutup dengan baik."], "Buenas noches, perdone que le moleste. Soy su vecina del tercero. Quería comentarle una cosa: desde hace unas semanas se oye mucho ruido en su piso por las noches, música y pasos hasta la una o las dos de la mañana. Yo me levanto a las seis para trabajar y no consigo dormir bien. Ah, ¿que acaba de tener un bebé y por eso camina tanto de noche? Lo entiendo perfectamente, enhorabuena. Pero ¿le importaría bajar un poco la música después de las once? Y quizás podría poner una alfombra en el pasillo. Muchas gracias, seguro que nos entendemos.", ROL, { audio: "¿Sí? Buenas noches. ¿Qué desea?" }),
];

// =====================================================================
// Tambahan: agar setiap tarea objektif punya minimal 15 soal (5 per tahap)
// =====================================================================

const GR = "Gramática";
const CO = "Conectores";

// ---------- Lectura Tarea 1 ----------

const CENTRO =
  "ACTIVIDADES DEL CENTRO CULTURAL\n\nA. Taller de guitarra. Para principiantes, no hace falta saber música. Los sábados por la mañana. Cada alumno debe traer su propio instrumento.\nB. Club de lectura en inglés. Una vez al mes se comenta una novela en inglés. Se necesita un nivel intermedio.\nC. Gimnasia suave para mayores de sesenta años. Ejercicios sencillos para mantenerse en forma sin hacerse daño. Martes y jueves por la mañana.\nD. Fotografía con el móvil. Aprenda a hacer mejores fotos con su teléfono, sin necesidad de cámara. Miércoles por la tarde.\nE. Salsa en pareja. Viernes por la noche. Las inscripciones se hacen por parejas.\nF. Teatro para niños de ocho a doce años. Sábados por la tarde. Al final del curso, los alumnos representan una obra para las familias.";

const RESTAURANTES =
  "RESTAURANTES DE LA ZONA\n\nA. La Huerta. Cocina vegetariana con verduras de su propio huerto. Menú del día a doce euros, solo a mediodía.\nB. Asador Don Pepe. Carnes a la brasa. Dispone de un salón privado para grupos de hasta cuarenta personas. Imprescindible reservar.\nC. Sushi Kaze. Comida japonesa para llevar o a domicilio. No tiene mesas.\nD. Mar y Tierra. Pescado fresco y una gran terraza frente al puerto. Abierto todos los días hasta medianoche.\nE. Pizzería Nonna. Zona de juegos y menú especial para niños. Cerrado los lunes.\nF. Café Lento. Desayunos y meriendas en un ambiente tranquilo. Wifi gratis y enchufes en todas las mesas para trabajar con el portátil.";

const EMPLEOS =
  "OFERTAS DE EMPLEO\n\nA. Hotel Las Dunas busca recepcionista para la temporada de verano, de junio a septiembre. Imprescindible hablar inglés y alemán. Alojamiento incluido.\nB. Librería Pérgola necesita dependiente a media jornada, de lunes a viernes por la tarde. Se valorará la experiencia en el sector.\nC. Empresa de mensajería busca repartidores con carné de conducir y vehículo propio. Horario de mañana. Contrato indefinido.\nD. Academia Babel busca profesor nativo de francés para dar clases a adultos los sábados.\nE. Residencia de mayores necesita auxiliar para el turno de noche. Se requiere titulación en cuidados.\nF. Agencia de traducción busca traductor de inglés para trabajar desde casa durante todo el año. Horario flexible.";

const lectura1b: Question[] = [
  pick(L1, 1, { passage: CENTRO }, `Carmen tiene sesenta y siete años. El médico le ha recomendado moverse más, pero sin hacer ejercicios demasiado intensos. ${WHO_TEXT}`, LETTERS, 2, "C: gimnastik ringan khusus untuk usia di atas enam puluh tahun. E juga gerak badan, tetapi bukan latihan ringan dan pendaftarannya harus berpasangan."),
  pick(L1, 1, { passage: CENTRO }, `Daniel tiene una guitarra en casa desde hace años, pero nunca ha estudiado música. Entre semana trabaja todo el día. ${WHO_TEXT}`, LETTERS, 0, "A: kelas gitar untuk pemula tanpa dasar musik, hari Sabtu pagi, dan peserta membawa alat musik sendiri."),
  pick(L1, 2, { passage: RESTAURANTES }, `Marisa organiza la cena de jubilación de un compañero. Serán unas treinta personas y quieren un espacio solo para ellos. ${WHO_TEXT}`, LETTERS, 1, "B: punya ruang privat untuk rombongan sampai empat puluh orang. D buka sampai tengah malam, tetapi tidak menyebut ruang khusus rombongan."),
  pick(L1, 2, { passage: RESTAURANTES }, `Héctor es traductor autónomo y no le gusta trabajar en casa. Busca un lugar tranquilo donde pasar la mañana con su ordenador. ${WHO_TEXT}`, LETTERS, 5, "F: suasana tenang, wifi gratis, dan colokan listrik di setiap meja untuk bekerja dengan laptop."),
  pick(L1, 3, { passage: EMPLEOS }, `Nuria estudia en la universidad por las mañanas y busca un trabajo para las tardes, de lunes a viernes, porque los fines de semana va a ver a su familia. ${WHO_TEXT}`, LETTERS, 1, "B: paruh waktu, Senin sampai Jumat sore. D hanya hari Sabtu dan E giliran malam, jadi tidak cocok."),
  pick(L1, 3, { passage: EMPLEOS }, `Bruno habla inglés y alemán perfectamente. Cuida de su madre, que está enferma, así que necesita un trabajo para todo el año que pueda hacer sin salir de casa. ${WHO_TEXT}`, LETTERS, 5, "F: menerjemahkan dari rumah sepanjang tahun. A memang meminta bahasa Inggris dan Jerman, tetapi hanya untuk musim panas dan harus bekerja di hotel."),
];

// ---------- Lectura Tarea 2 ----------

const CORO =
  "EL CORO DE LOS QUE NO SABEN CANTAR\n\nTodos los jueves por la tarde, en el salón de actos de un colegio de Zaragoza, se reúnen unas cuarenta personas para cantar. Tienen entre veinte y ochenta años y casi ninguna ha estudiado música. Algunas, incluso, llegaron convencidas de que cantaban fatal. «Esa es precisamente la idea», explica Teresa Lozano, la directora del coro. «Aquí no hacemos pruebas de voz. Puede entrar cualquiera».\nTeresa es profesora de música y creó el coro hace ocho años, después de oír a muchos adultos contar que, de niños, no los habían dejado cantar en el coro del colegio porque desafinaban. «Me parecía muy triste. Cantar es como caminar: todo el mundo puede aprender».\nEl coro canta canciones populares de distintos países y actúa dos veces al año, en Navidad y en las fiestas del barrio. Para Joaquín, un conductor de autobús jubilado, el jueves es el mejor día de la semana. «Mi mujer dice que en casa canto todavía peor que antes, pero ahora lo hago sin vergüenza», cuenta entre risas.";

const AULAS =
  "VOLVER A CLASE A LOS SETENTA\n\nCuando Amparo Sanz se jubiló, después de cuarenta años trabajando en una fábrica de zapatos de Elche, sus hijos le regalaron un viaje y una tableta. Ella, sin embargo, tenía otros planes: matricularse en la universidad. Hoy, con setenta y un años, cursa el tercer año del programa para mayores de su universidad, donde estudia Historia del Arte, Literatura y hasta un poco de Psicología.\nEstos programas, que ofrecen muchas universidades españolas, no exigen ningún título previo ni tienen exámenes obligatorios. Al terminar, los alumnos reciben un diploma propio de la universidad, que no equivale a un grado oficial. «Nadie viene aquí a buscar trabajo», resume el coordinador del programa, Ignacio Ferrándiz. «Vienen por curiosidad y, muchas veces, para cumplir un sueño que tuvieron que aplazar».\nEs el caso de Amparo, que dejó el colegio a los catorce años porque en su casa hacía falta otro sueldo. «Mi padre decía que estudiar era cosa de ricos», recuerda. Lo que más valora, además de las clases, es la relación con los estudiantes jóvenes: algunas asignaturas se comparten con alumnos del grado ordinario, y este curso ha formado un grupo de trabajo con tres chicas de veinte años. «Al principio me trataban como a una abuela; ahora me llaman para pedirme los apuntes».";

const lectura2b: Question[] = [
  ...choose(L2, 1, { passage: CORO }, [
    ["¿Qué hace falta para entrar en el coro?", ["Nada especial, porque no hay pruebas de voz.", "Haber estudiado música.", "Tener entre veinte y ochenta años."], "«Aquí no hacemos pruebas de voz. Puede entrar cualquiera». Usia dua puluh sampai delapan puluh hanya menggambarkan anggota yang ada, bukan syarat."],
    ["¿Por qué creó Teresa el coro?", ["Porque a muchos adultos no los habían dejado cantar de niños.", "Porque el colegio necesitaba un coro.", "Porque quería formar a cantantes profesionales."], "Banyak orang dewasa bercerita bahwa waktu kecil mereka dilarang ikut paduan suara sekolah karena sumbang. Paduan suara ini hanya berlatih di aula sekolah, bukan dibuat untuk sekolah itu."],
    ["¿Qué cuenta Joaquín?", ["Que ahora canta sin vergüenza.", "Que ahora canta mucho mejor que antes.", "Que su mujer también canta en el coro."], "«Ahora lo hago sin vergüenza». Menurut istrinya ia justru bernyanyi «todavía peor que antes»."],
  ]),
  ...choose(L2, 3, { passage: AULAS }, [
    ["Según el texto, el diploma que reciben los alumnos del programa…", ["no tiene el mismo valor que un grado oficial.", "les ayuda a encontrar trabajo.", "solo se consigue después de aprobar varios exámenes."], "Diplomanya «no equivale a un grado oficial». Tidak ada ujian wajib, dan «nadie viene aquí a buscar trabajo»."],
    ["¿Por qué dejó Amparo el colegio a los catorce años?", ["Porque su familia necesitaba que ganara dinero.", "Porque su padre era rico y no lo veía necesario.", "Porque no le gustaba estudiar."], "«En su casa hacía falta otro sueldo». Ayahnya bilang sekolah itu urusan orang kaya, artinya keluarganya justru tidak kaya."],
    ["¿Cómo ha cambiado la relación de Amparo con sus compañeras jóvenes?", ["Ahora la ven como una compañera de estudios más.", "Ahora es ella quien les pide los apuntes.", "Ahora la tratan como a una abuela."], "Dulu ia diperlakukan seperti nenek; sekarang merekalah yang menelepon untuk meminjam catatannya, tanda ia dianggap rekan belajar."],
  ]),
];

// ---------- Lectura Tarea 3 ----------

const MASCOTAS =
  "MI MASCOTA\n\nA. IRENE\nTengo un gato que se llama Bigotes. Lo encontré en la calle hace cinco años, cuando era muy pequeño, y me lo llevé a casa. Es muy independiente: duerme casi todo el día y solo viene a buscarme cuando tiene hambre. Aun así, no podría vivir sin él.\n\nB. TOÑO\nMi perra, Luna, tiene diez años y vive conmigo desde que era un cachorro. Todos los días salimos a correr juntos por el parque antes de ir a trabajar. Gracias a ella hago más deporte que nunca y he conocido a muchos vecinos que también tienen perro.\n\nC. LUCAS\nSoy alérgico a los gatos y a los perros, así que tengo dos tortugas. Mi madre dice que son aburridas, pero a mí me encanta mirarlas. Lo malo es que en vacaciones no sé con quién dejarlas, porque a mis amigos no les gustan nada.";
const MASC_OPTS = ["A. Irene", "B. Toño", "C. Lucas"];

const COCINAR =
  "CÓMO APRENDÍ A COCINAR\n\nA. MERCEDES\nEn mi casa cocinaba siempre mi madre y nunca me dejaba entrar en la cocina. Cuando me fui a estudiar a Salamanca, pasé un año entero comiendo bocadillos y pizzas congeladas. Al final, mi compañera de piso se cansó y me enseñó a hacer cuatro platos básicos. Todavía hoy son los que mejor me salen.\n\nB. ALFONSO\nAprendí con vídeos de internet. Al principio copiaba las recetas al pie de la letra, pero ahora improviso con lo que tengo en la nevera. Mi especialidad es el arroz, aunque mis hijos dicen que siempre le pongo demasiada sal.\n\nC. PILAR\nMi abuelo había sido cocinero en un barco y, cuando se jubiló, venía a casa todos los domingos a preparar la comida. Yo tenía ocho o nueve años y me encantaba ayudarle. Él nunca usaba recetas escritas: decía que la cocina se aprende con la nariz. Hace dos años hice un curso profesional y ahora tengo un pequeño restaurante.";
const COC_OPTS = ["A. Mercedes", "B. Alfonso", "C. Pilar"];

const CRIAR =
  "¿DÓNDE CRIAR A LOS HIJOS?\n\nA. CARLOTA, maestra en un pueblo de Huesca\nMuchos piensan que en un pueblo los niños tienen menos oportunidades, y en parte es verdad: para ir a clases de música o de natación hay que coger el coche. Pero aquí juegan en la calle sin peligro y aprenden a valerse por sí mismos muy pronto. Mis alumnos de siete años van solos al colegio, algo impensable en una ciudad.\n\nB. MARIO, padre de tres hijos en Madrid\nNosotros vivimos en el centro y no lo cambiaría por nada. Mis hijos tienen el colegio, el polideportivo y la biblioteca a cinco minutos andando. Reconozco que el piso es pequeño y que el aire no es el más limpio, pero aquí tienen amigos de muchos países y eso les abre la mente.\n\nC. SUSANA, psicóloga infantil\nNo creo que el lugar sea lo más importante. He visto niños muy felices en grandes ciudades y niños muy solos en pueblos preciosos. Lo que de verdad influye es el tiempo que los padres pasan con ellos. Eso sí, me preocupa que tantos niños de ciudad no hayan visto nunca una gallina de verdad.";
const CRIAR_OPTS = ["A. Carlota", "B. Mario", "C. Susana"];

const lectura3b: Question[] = [
  pick(L3, 1, { passage: MASCOTAS }, "¿Quién recogió a un animal que no tenía casa?", MASC_OPTS, 0, "Irene menemukan kucingnya di jalan lalu membawanya pulang. Anjing Toño tinggal bersamanya sejak kecil, tetapi tidak disebut ditemukan di jalan."),
  pick(L3, 1, { passage: MASCOTAS }, "¿Quién tiene un problema cuando se va de viaje?", MASC_OPTS, 2, "Lucas: «en vacaciones no sé con quién dejarlas»."),
  pick(L3, 1, { passage: MASCOTAS }, "¿Quién ha hecho nuevas amistades gracias a su mascota?", MASC_OPTS, 1, "Toño: «he conocido a muchos vecinos que también tienen perro»."),
  pick(L3, 2, { passage: COCINAR }, "¿Quién aprendió a cocinar gracias a una persona con la que vivía?", COC_OPTS, 0, "Mercedes diajari teman satu flatnya (compañera de piso). Kakek Pilar hanya datang setiap hari Minggu, tidak tinggal serumah."),
  pick(L3, 2, { passage: COCINAR }, "¿Quién ha convertido la cocina en su profesión?", COC_OPTS, 2, "Pilar mengikuti kursus profesional dan kini punya restoran kecil. Kakeknya yang dulu juru masak di kapal."),
  pick(L3, 2, { passage: COCINAR }, "¿Quién recibe críticas de su familia por uno de sus platos?", COC_OPTS, 1, "Anak-anak Alfonso bilang nasinya selalu terlalu asin."),
  pick(L3, 3, { passage: CRIAR }, "¿Quién piensa que el lugar no es lo que más influye en la felicidad de los niños?", CRIAR_OPTS, 2, "Susana: «No creo que el lugar sea lo más importante»; yang menentukan adalah waktu bersama orang tua. Carlota dan Mario sama-sama membela tempat tinggal mereka."),
  pick(L3, 3, { passage: CRIAR }, "¿Quién destaca que los niños aprenden pronto a ser independientes?", CRIAR_OPTS, 0, "Carlota: anak-anak di desa «aprenden a valerse por sí mismos muy pronto» dan berangkat sekolah sendiri."),
  pick(L3, 3, { passage: CRIAR }, "¿Quién valora que sus hijos se relacionen con personas de otras culturas?", CRIAR_OPTS, 1, "Mario: anak-anaknya punya teman dari banyak negara «y eso les abre la mente»."),
];

// ---------- Lectura Tarea 4 ----------

const TAPAS =
  "IR DE TAPAS\n\nIr de tapas es una de las costumbres más populares de España. (1) ______. Normalmente, el grupo va de un bar a otro y en cada uno toma una bebida y una pequeña ración de comida.\nNadie sabe con seguridad de dónde viene la palabra «tapa». (2) ______. Según la explicación más conocida, en el pasado los camareros ponían un trozo de pan o de jamón encima del vaso para que no entraran moscas.\nHoy en día, cada ciudad tiene sus propias costumbres. (3) ______. En otras, en cambio, hay que pagarla aparte.";
const TAPAS_FR = [
  "Allí también se pueden comprar recetas tradicionales.",
  "Existen varias teorías, pero ninguna se ha podido demostrar.",
  "Más que una forma de comer, es una manera de pasar el tiempo con los amigos.",
  "Por eso, la tapa más famosa es la tortilla de patatas.",
  "En algunas, como Granada, la tapa es gratis al pedir una bebida.",
];

const JUEGOS =
  "EL REGRESO DE LOS JUEGOS DE MESA\n\nParecía que los videojuegos iban a acabar con ellos, pero los juegos de mesa viven un momento excelente. (1) ______. En muchas ciudades han abierto cafeterías donde, por un pequeño precio, los clientes pueden elegir entre cientos de juegos y pasar la tarde con sus amigos.\nLos expertos creen que una de las razones de este éxito es precisamente el cansancio de las pantallas. (2) ______. Además, los juegos modernos son muy diferentes de los clásicos: hay juegos cooperativos, en los que todos los jugadores ganan o pierden juntos, y juegos que cuentan una historia.\nTambién los colegios se han dado cuenta de sus ventajas. (3) ______. Algunos profesores, por ejemplo, usan juegos de cartas para enseñar matemáticas o historia.";
const JUEGOS_FR = [
  "Sin embargo, la mayoría de estos juegos solo se pueden jugar por internet.",
  "Jugar ayuda a los niños a respetar los turnos, a aceptar las derrotas y a resolver problemas en grupo.",
  "Ya no se juega solo en casa, en familia, como antes.",
  "Por eso, han prohibido a los alumnos llevar juegos al colegio.",
  "Después de tantas horas frente a ellas, mucha gente prefiere sentarse alrededor de una mesa y mirarse a la cara.",
];

const TRENES =
  "LA VUELTA DE LOS TRENES NOCTURNOS\n\nDurante años, los trenes nocturnos parecían condenados a desaparecer. Los vuelos baratos eran más rápidos y, en muchos casos, también más económicos. (1) ______. Sin embargo, en los últimos tiempos varias compañías europeas han recuperado algunas de estas líneas, y no por nostalgia.\nPor un lado, cada vez más viajeros se preocupan por el impacto ambiental de sus desplazamientos. (2) ______. Por otro, el tren nocturno ofrece una ventaja que el avión no puede igualar: el viajero se acuesta en una ciudad y se despierta en el centro de otra, sin colas ni controles de seguridad.\nNo todo son buenas noticias, eso sí. (3) ______. Por eso, algunos expertos piden que los gobiernos ayuden a estas líneas, del mismo modo que ayudan a otros medios de transporte.";
const TRENES_FR = [
  "Además, los aeropuertos suelen estar en el centro de las ciudades.",
  "Como consecuencia, muchas líneas se cerraron por falta de pasajeros.",
  "Por esta razón, hoy son más baratos que cualquier vuelo.",
  "Los billetes siguen siendo caros, porque mantener estos trenes cuesta mucho dinero.",
  "Y en un mismo trayecto, el tren contamina bastante menos que el avión.",
];

const lectura4b: Question[] = [
  pick(L4, 1, { passage: TAPAS }, FRAG(1), TAPAS_FR, 2, "Setelah memperkenalkan kebiasaan ir de tapas, kalimat ini menjelaskan maknanya (bersantai bersama teman), lalu dilanjutkan dengan cara orang berpindah dari bar ke bar."),
  pick(L4, 1, { passage: TAPAS }, FRAG(2), TAPAS_FR, 1, "«Nadie sabe con seguridad» cocok dengan «varias teorías… ninguna se ha podido demostrar», lalu «la explicación más conocida» menyebut salah satu teori itu."),
  pick(L4, 1, { passage: TAPAS }, FRAG(3), TAPAS_FR, 4, "«En algunas (ciudades)… gratis» berpasangan dengan «En otras, en cambio, hay que pagarla aparte». Kalimat tentang tortilla diawali «Por eso» tanpa sebab yang jelas."),
  pick(L4, 2, { passage: JUEGOS }, FRAG(1), JUEGOS_FR, 2, "Permainan tidak lagi dimainkan hanya di rumah, dan buktinya kalimat berikut: kini ada kafe khusus permainan di banyak kota."),
  pick(L4, 2, { passage: JUEGOS }, FRAG(2), JUEGOS_FR, 4, "«Ellas» merujuk ke «las pantallas» di kalimat sebelumnya. Kalimat tentang permainan internet bertentangan dengan isi teks."),
  pick(L4, 2, { passage: JUEGOS }, FRAG(3), JUEGOS_FR, 1, "«Sus ventajas» dijelaskan dengan manfaat bagi anak-anak, lalu contoh guru memakai kartu. Larangan membawa permainan bertentangan dengan contoh itu."),
  pick(L4, 3, { passage: TRENES }, FRAG(1), TRENES_FR, 1, "Karena pesawat murah lebih cepat dan hemat, «como consecuencia» banyak jalur ditutup; lalu «Sin embargo» memperkenalkan kebangkitannya. Kalimat «más baratos que cualquier vuelo» bertentangan dengan teks."),
  pick(L4, 3, { passage: TRENES }, FRAG(2), TRENES_FR, 4, "Melanjutkan «Por un lado… impacto ambiental»: kereta lebih sedikit mencemari dibanding pesawat. Bandara di pusat kota bertentangan dengan keunggulan kereta yang tiba «en el centro»."),
  pick(L4, 3, { passage: TRENES }, FRAG(3), TRENES_FR, 3, "«No todo son buenas noticias» butuh masalah: tiket mahal karena biaya tinggi, «por eso» para ahli meminta bantuan pemerintah."),
];

// ---------- Lectura Tarea 5 ----------

const lectura5b: Question[] = [
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Hola, Andrés:\nEste verano [0] trabajando en un campamento para niños en los Pirineos. Cada mañana nos levantamos [1] las siete y salimos de excursión. Es cansado, pero [2] encanta la montaña.\nUn abrazo,\nSara",
    gaps: [["estoy", "soy", "hay"], ["a", "en", "de"], ["me", "yo", "mi"]],
    explain: "Estar + gerundio untuk kegiatan yang sedang berlangsung (estoy trabajando). Jam memakai «a las siete». Encantar memakai pronombre objek tak langsung: me encanta, bukan «yo encanta».",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "El sábado pasado [0] a mis tíos, que viven en el campo. Comimos en el jardín [1] hacía muy buen tiempo. Por la tarde, mi primo y yo fuimos en bicicleta [2] el río.",
    gaps: [["visité", "visito", "visitaré"], ["porque", "pero", "aunque"], ["hasta", "de", "con"]],
    explain: "«El sábado pasado» → pretérito indefinido (visité). Cuaca bagus adalah alasan makan di taman → porque; «aunque» tidak logis. Tujuan perjalanan → hasta el río.",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Querida Inés:\n¡Por fin he encontrado trabajo! Empiezo el lunes en una agencia de viajes. Espero que el horario no [0] demasiado duro. Mi jefa me ha dicho que el primer mes [1] que aprender a usar un programa nuevo. Cuando [2] mi primer sueldo, te invito a cenar.",
    gaps: [["sea", "es", "será"], ["tendré", "tenga", "tuviera"], ["cobre", "cobro", "cobraré"]],
    explain: "Esperar que + subjuntivo (sea). Laporan informasi tentang masa depan memakai indikatif (me ha dicho que tendré); subjuntivo dipakai bila itu perintah. Cuando + peristiwa yang belum terjadi → subjuntivo (cobre).",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Si [0] sabido que el museo cerraba a las seis, habríamos salido antes de casa. Cuando llegamos, el guardia nos dijo que [1] al día siguiente, porque ya no dejaban entrar a nadie. Fue una pena, ya que mi hermana [2] muchas ganas de ver la exposición.",
    gaps: [["hubiéramos", "habríamos", "habíamos"], ["volviéramos", "volvemos", "volveremos"], ["tenía", "tenga", "tendrá"]],
    explain: "Syarat yang tidak terjadi di masa lalu: si + pluscuamperfecto de subjuntivo (hubiéramos), bukan condicional setelah si. Perintah yang dilaporkan di masa lampau → imperfecto de subjuntivo (volviéramos). Keadaan di masa lalu → imperfecto (tenía).",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Ese verano nos quedamos en casa de Lola, una amiga [0] padres tienen una casa en la costa. Nos la dejaron [1] una semana, con la condición de que [2] las plantas todos los días.",
    gaps: [["cuyos", "que sus", "de quien"], ["durante", "desde", "mientras"], ["regáramos", "regamos", "regaremos"]],
    explain: "Cuyo menyatakan kepemilikan dan menyesuaikan diri dengan benda yang dimiliki (cuyos padres); «que sus» tidak baku. Lama waktu → durante. Con la condición de que + subjuntivo; dalam narasi lampau → imperfecto de subjuntivo (regáramos).",
  }),
];

// ---------- Auditiva Tarea 1 ----------

const auditiva1b: Question[] = [
  ...choose(A1, 1, { audio: "Hola, Marcos, soy Elena. Te dejo este mensaje porque mañana no voy a poder llevarte al aeropuerto. Tengo el coche en el taller. Pero no te preocupes, mi hermano Diego puede llevarte. Pasará a buscarte a las seis y media, en la puerta de tu casa. ¡Buen viaje!" }, [
    ["¿Quién va a llevar a Marcos al aeropuerto?", ["El hermano de Elena.", "Elena, con el coche de su hermano.", "Un taxi."], "Mobil Elena di bengkel, jadi Diego, saudara laki-lakinya, yang menjemput Marcos. Elena sendiri tidak ikut mengantar."],
  ]),
  ...choose(A1, 1, { audio: "Atención, por favor. Informamos a nuestros clientes de que el supermercado cerrará dentro de quince minutos. Les rogamos que se dirijan a las cajas. Les recordamos que mañana, domingo, abrimos de diez de la mañana a dos de la tarde." }, [
    ["¿Qué tienen que hacer los clientes ahora?", ["Ir a pagar.", "Volver mañana a las diez.", "Salir por otra puerta."], "«Les rogamos que se dirijan a las cajas» = menuju kasir untuk membayar. Jam sepuluh adalah jam buka besok, bukan instruksi sekarang."],
  ]),
  ...choose(A1, 3, { audio: "Hola, Begoña, soy Fernando, de recursos humanos. Te llamo por tu solicitud de vacaciones. La primera quincena de agosto no puede ser, porque ya la tienen tus dos compañeros de departamento. Lo que sí puedo darte es la segunda quincena de julio o la segunda de agosto. Dime cuál prefieres antes del viernes, que tengo que cerrar el calendario." }, [
    ["¿Qué le pide Fernando a Begoña?", ["Que elija entre dos fechas.", "Que cambie las vacaciones con sus compañeros.", "Que tome la primera quincena de agosto."], "Fernando menawarkan paruh kedua Juli atau paruh kedua Agustus dan meminta Begoña memilih sebelum Jumat. Paruh pertama Agustus sudah diambil rekan-rekannya."],
  ]),
  ...choose(A1, 3, { audio: "Buenas tardes, le llamamos de la clínica dental Sonrisa para confirmar su cita del jueves a las cinco. Si va a necesitar factura a nombre de una empresa, traiga los datos de la empresa, porque después no se puede modificar. Si no puede venir, avísenos con veinticuatro horas de antelación. De lo contrario, tendremos que cobrarle la consulta." }, [
    ["¿Qué pasará si el paciente no avisa a tiempo de que no va a ir?", ["Tendrá que pagar la consulta.", "Perderá su próxima cita.", "No podrá pedir factura."], "«De lo contrario, tendremos que cobrarle la consulta». Soal faktur hanya pengingat membawa data perusahaan."],
  ]),
];

// ---------- Auditiva Tarea 2 ----------

const GUIA =
  "Me llamo Andrés y trabajo como guía turístico en Toledo desde hace diez años. Estudié Historia, pero al terminar la carrera no encontraba trabajo de profesor. Un verano, un amigo me pidió que le ayudara con un grupo de turistas franceses y me encantó la experiencia. Ahora hago visitas en español, en inglés y en francés. Lo que más me gusta es conocer a gente de todo el mundo. Lo que menos, el calor del verano, porque hay días en que camino más de quince kilómetros por las calles de la ciudad. Mi momento favorito es la noche, cuando hago una ruta de leyendas y la ciudad está casi vacía.";

const ISLA =
  "Me llamo Carmen y soy maestra. Hace tres años me ofrecieron una plaza en la escuela de una isla pequeña a la que solo se llega en barco. Al principio dudé, porque mi novio trabajaba en Sevilla y no quería separarme de él. Al final él consiguió un trabajo a distancia y nos fuimos los dos. En mi clase hay solo nueve alumnos, de entre seis y doce años, así que tengo que preparar actividades diferentes para cada edad al mismo tiempo. Es agotador, pero los niños se ayudan mucho entre ellos y los mayores enseñan a los pequeños. Lo más difícil es cuando hay tormenta y el barco no sale, porque entonces no llegan ni el médico ni el correo. Aun así, no me imagino volviendo a la ciudad.";

const SIGNOS =
  "Me llamo Óscar y soy intérprete de lengua de signos. Mis padres son sordos, así que aprendí a signar antes que a hablar. De pequeño, sin embargo, no quería que nadie me viera usarla en la calle, porque me daba vergüenza ser diferente. Todo cambió en el instituto, cuando una profesora me pidió que ayudara a un compañero sordo que acababa de llegar. Entonces entendí que lo que yo sabía hacer era muy valioso. Estudié Interpretación y hoy trabajo en hospitales, en juzgados y, de vez en cuando, en la televisión. Mucha gente cree que la lengua de signos es universal, pero no es así. Cada país tiene la suya, e incluso en España hay dos lenguas de signos reconocidas. Lo más duro de mi trabajo es interpretar malas noticias en un hospital, porque tengo que mantener la calma aunque por dentro esté triste.";

const auditiva2b: Question[] = [
  ...choose(A2, 1, { audio: GUIA }, [
    ["¿Cómo empezó Andrés a trabajar de guía?", ["Ayudando a un amigo con un grupo de turistas.", "Dando clases de Historia.", "Viajando por Francia."], "Seorang teman memintanya membantu rombongan turis Prancis. Ia memang kuliah Sejarah, tetapi tidak mendapat pekerjaan sebagai guru."],
    ["¿Qué es lo que menos le gusta de su trabajo?", ["Caminar tanto cuando hace calor.", "Hablar en francés.", "Trabajar por la noche."], "«Lo que menos, el calor del verano», saat ia berjalan lebih dari lima belas kilometer. Tur malam justru momen favoritnya."],
  ]),
  ...choose(A2, 2, { audio: ISLA }, [
    ["¿Por qué dudó Carmen al principio?", ["Porque no quería vivir lejos de su pareja.", "Porque le daba miedo viajar en barco.", "Porque no le gustaba enseñar a niños pequeños."], "Pacarnya bekerja di Sevilla dan ia tidak mau berpisah. Kapal disebut sebagai satu-satunya akses, bukan sesuatu yang ia takuti."],
    ["¿Qué dice Carmen sobre sus alumnos?", ["Los mayores ayudan a los pequeños.", "Todos tienen la misma edad.", "No pueden ir a clase cuando hay tormenta."], "«Los mayores enseñan a los pequeños». Usia mereka enam sampai dua belas tahun; saat badai yang tidak datang adalah dokter dan surat."],
  ]),
  ...choose(A2, 3, { audio: SIGNOS }, [
    ["¿Cómo se sentía Óscar de niño cuando usaba la lengua de signos en la calle?", ["Le daba vergüenza.", "Se sentía orgulloso.", "Le costaba mucho signar."], "«Me daba vergüenza ser diferente». Ia justru belajar bahasa isyarat sebelum berbicara, jadi tidak sulit baginya."],
    ["¿Qué le hizo cambiar de actitud?", ["Ayudar a un compañero sordo en el instituto.", "Ver a un intérprete en la televisión.", "Empezar a trabajar en un hospital."], "Gurunya memintanya membantu teman tuli yang baru datang, dan ia sadar kemampuannya berharga. Televisi dan rumah sakit adalah tempat kerjanya sekarang."],
    ["¿Qué explica Óscar sobre la lengua de signos?", ["Que no es igual en todos los países.", "Que es la misma en todo el mundo.", "Que en España solo existe una."], "«Cada país tiene la suya», dan di Spanyol pun ada dua bahasa isyarat yang diakui."],
  ]),
];

// ---------- Auditiva Tarea 3 ----------

const auditiva3b: Question[] = [
  ...choose(A3, 1, { audio: "La biblioteca municipal amplía su horario durante la época de exámenes. Desde el lunes y hasta finales de junio, abrirá todos los días, también los domingos, de ocho de la mañana a doce de la noche." }, [
    ["¿Qué cambia en la biblioteca?", ["Abre más horas.", "Cierra los domingos.", "Abre solo por la mañana."], "«Amplía su horario»: buka setiap hari, termasuk Minggu, dari jam delapan pagi sampai tengah malam."],
  ]),
  ...choose(A3, 1, { audio: "Este fin de semana se celebra en el puerto la Fiesta del Pescado. Los visitantes podrán probar gratis distintos platos preparados por cocineros de la ciudad. Además, el domingo por la mañana habrá una carrera popular de cinco kilómetros." }, [
    ["¿Qué habrá el domingo por la mañana?", ["Una carrera.", "Un concurso de cocina.", "Un concierto en el puerto."], "«El domingo por la mañana habrá una carrera popular». Para juru masak hanya menyiapkan hidangan gratis, bukan lomba."],
  ]),
  ...choose(A3, 2, { audio: "La compañía aérea Vuelasur ha anunciado que, a partir de enero, sus pasajeros tendrán que pagar por subir al avión una maleta de mano grande. Solo seguirá siendo gratis un bolso pequeño que quepa debajo del asiento." }, [
    ["¿Qué podrán seguir llevando gratis los pasajeros?", ["Un bolso pequeño.", "Una maleta de mano grande.", "Dos maletas de mano."], "Hanya tas kecil yang muat di bawah kursi yang tetap gratis; koper kabin besar harus dibayar."],
  ]),
  ...choose(A3, 2, { audio: "El Museo de Bellas Artes ha recuperado un cuadro que fue robado hace treinta años. La policía lo encontró en una casa particular de París, colgado en el salón. Según el museo, la obra está en buen estado y se podrá ver a partir de la próxima semana." }, [
    ["¿Dónde estaba el cuadro?", ["En una vivienda privada.", "En un museo de París.", "En una comisaría."], "«Una casa particular» = rumah pribadi. Museumnya yang menerima kembali lukisan itu, bukan tempat lukisan ditemukan."],
  ]),
  ...choose(A3, 3, { audio: "Investigadores de una universidad gallega han comprobado que los alumnos que van andando o en bicicleta al colegio se concentran mejor durante la primera hora de clase que los que van en coche. Sin embargo, la diferencia desaparece a partir del mediodía. Los autores recomiendan a los ayuntamientos crear caminos escolares seguros." }, [
    ["¿Qué han descubierto los investigadores?", ["Que ir andando al colegio ayuda a concentrarse a primera hora.", "Que los alumnos que van en coche se concentran mejor por la tarde.", "Que ir en bicicleta mejora la concentración todo el día."], "Efeknya terlihat pada jam pelajaran pertama dan «desaparece a partir del mediodía», jadi tidak sepanjang hari."],
  ]),
  ...choose(A3, 3, { audio: "El Ayuntamiento ha decidido retrasar la apertura de la nueva piscina cubierta, prevista para septiembre. En las últimas pruebas se detectaron fallos en el sistema que calienta el agua. Mientras se reparan, las personas que ya habían pagado el abono anual podrán usar gratis las instalaciones del polideportivo municipal." }, [
    ["¿Qué podrán hacer quienes ya compraron el abono?", ["Usar otras instalaciones sin pagar.", "Recuperar el dinero del abono.", "Bañarse en la piscina nueva en septiembre."], "Mereka boleh memakai fasilitas gedung olahraga kota secara gratis. Pembukaan kolam baru justru ditunda dari September."],
  ]),
];

// ---------- Auditiva Tarea 4 ----------

const VIAJES = ["Prefiere quedarse en casa en vacaciones.", "Siempre viaja con su familia.", "Tuvo un problema con el alojamiento.", "Le gusta conocer un lugar nuevo cada año.", "Viaja a menudo por trabajo.", "Está ahorrando para un viaje largo."];
const ESTUDIOS = ["Estudia y trabaja al mismo tiempo.", "Cambió de carrera.", "Estudia a distancia.", "Quiere estudiar en el extranjero.", "Ha dejado los estudios.", "Prepara los exámenes con compañeros."];
const LEER = ["Lee más ahora que cuando era joven.", "Solo lee libros en formato digital.", "Deja los libros que no le gustan.", "Lee sobre todo por su trabajo.", "Prefiere escuchar audiolibros.", "Forma parte de un club de lectura."];

const auditiva4b: Question[] = [
  pick(A4, 1, { audio: "Yo nunca repito destino. Cada verano elijo un país diferente. El año pasado estuve en Marruecos y para el próximo verano ya estoy mirando vuelos a Vietnam." }, STMT("Sonia"), VIAJES, 3, "Sonia setiap musim panas memilih negara yang berbeda («nunca repito destino»)."),
  pick(A4, 1, { audio: "En vacaciones no me muevo de mi ciudad. Duermo hasta tarde, leo y quedo con los amigos que no veo durante el año. Viajar en agosto me parece agotador, porque todo está lleno y es carísimo." }, STMT("Felipe"), VIAJES, 0, "Felipe tetap di kotanya saat liburan karena bepergian di bulan Agustus melelahkan dan mahal."),
  pick(A4, 2, { audio: "Empecé Derecho porque mis padres son abogados, pero en segundo me di cuenta de que no era lo mío. Lo dejé y me matriculé en Enfermería. Ahora estoy en tercero y estoy encantada." }, STMT("Rebeca"), ESTUDIOS, 1, "Rebeca pindah dari Hukum ke Keperawatan. Ia meninggalkan Hukum, tetapi tetap kuliah, jadi bukan «ha dejado los estudios»."),
  pick(A4, 2, { audio: "Estudio Ingeniería en una universidad a distancia, porque vivo en un pueblo y la facultad más cercana está a doscientos kilómetros. Solo tengo que viajar a la capital para hacer los exámenes." }, STMT("Tomás"), ESTUDIOS, 2, "Tomás kuliah jarak jauh; ia hanya ke ibu kota untuk ujian. Ia tidak menyebut belajar bersama teman."),
  pick(A4, 3, { audio: "Antes me obligaba a terminar todos los libros, aunque me aburrieran. Ahora, si a las cincuenta páginas una novela no me ha enganchado, la dejo y empiezo otra. Hay demasiados libros buenos para perder el tiempo con uno que no me gusta." }, STMT("Natalia"), LEER, 2, "Natalia kini berhenti membaca novel yang tidak menarik setelah lima puluh halaman. Ia tidak bilang membaca lebih banyak daripada dulu."),
  pick(A4, 3, { audio: "De joven apenas leía, solo los libros que me mandaban en el instituto. Cuando nacieron mis hijos, empecé a leerles cuentos por las noches y, poco a poco, me fui enganchando yo también. Ahora leo casi una novela a la semana, y siempre en papel, que es como más disfruto." }, STMT("Víctor"), LEER, 0, "Waktu muda Víctor hampir tidak membaca; sekarang hampir satu novel per minggu. Ia membaca di kertas, jadi bukan «solo en formato digital»."),
];

// ---------- Auditiva Tarea 5 ----------

const EXCURSION =
  "Mujer: Adrián, ¿te vienes el domingo de excursión a la sierra? Hombre: Me encantaría, Silvia, pero no tengo botas de montaña. Mujer: No pasa nada. Mi hermano tiene unas que te pueden servir. ¿Qué número usas? Hombre: El cuarenta y tres. Mujer: Perfecto, el mismo que él. Yo preparo bocadillos para todos. Hombre: Pues yo llevo la fruta y el agua. ¿A qué hora salimos? Mujer: A las ocho, en el autobús que sale de la estación.";
const EXC_OPTS = ["A. Silvia", "B. Adrián", "C. Ninguno de los dos"];

const BAILE =
  "Hombre: Paloma, ¿al final te has apuntado a las clases de baile? Mujer: Sí, Ernesto, empiezo el martes. Son de salsa, dos días por semana. Hombre: ¡Qué bien! Yo lo intenté el año pasado, pero lo dejé al mes. No tengo nada de ritmo. Mujer: Seguro que no era para tanto. ¿Por qué no vienes conmigo? Faltan chicos, porque hay muchas más chicas que chicos. Hombre: No sé… ¿Cuánto cuesta? Mujer: Treinta euros al mes, pero la primera clase es gratis. Hombre: Bueno, vale, iré a la de prueba, pero no te prometo nada.";
const BAILE_OPTS = ["A. Paloma", "B. Ernesto", "C. Ninguno de los dos"];

const ASCENSOR =
  "Mujer: Gerardo, ¿has visto el correo de la comunidad? Quieren poner un ascensor en el edificio. Hombre: Sí, Amalia, lo he leído esta mañana. A mí me parece bien, pero cada vecino tendría que pagar casi cuatro mil euros. Mujer: Ya. Para mí sería un alivio, con la cadera como la tengo. Pero entiendo que para los del primero no tiene mucho sentido. Hombre: Bueno, los del primero dicen que votarán en contra, pero yo no lo tengo tan claro. A lo mejor, si se puede pagar a plazos, cambian de opinión. Mujer: Eso habría que preguntarlo en la reunión del jueves. ¿Vas a ir? Hombre: No puedo, tengo turno de noche. ¿Votarías tú por mí? Mujer: Claro, si me firmas una autorización.";
const ASC_OPTS = ["A. Amalia", "B. Gerardo", "C. Ninguno de los dos"];

const auditiva5b: Question[] = [
  pick(A5, 1, { audio: EXCURSION }, WHO_SAYS("Necesita que le presten algo."), EXC_OPTS, 1, "Adrián tidak punya sepatu gunung, jadi akan memakai milik saudara Silvia."),
  pick(A5, 1, { audio: EXCURSION }, WHO_SAYS("Va a preparar los bocadillos."), EXC_OPTS, 0, "Silvia: «Yo preparo bocadillos para todos». Adrián membawa buah dan air."),
  pick(A5, 1, { audio: EXCURSION }, WHO_SAYS("Va a ir a la sierra en su coche."), EXC_OPTS, 2, "Tidak ada yang membawa mobil; mereka berangkat naik bus dari stasiun."),
  pick(A5, 2, { audio: BAILE }, WHO_SAYS("Dejó unas clases de baile poco después de empezar."), BAILE_OPTS, 1, "Ernesto: «lo dejé al mes»."),
  pick(A5, 2, { audio: BAILE }, WHO_SAYS("Le propone al otro ir juntos a clase."), BAILE_OPTS, 0, "Paloma: «¿Por qué no vienes conmigo?». Ernesto hanya setuju mencoba kelas gratis."),
  pick(A5, 2, { audio: BAILE }, WHO_SAYS("Dice que baila muy bien."), BAILE_OPTS, 2, "Ernesto justru bilang «no tengo nada de ritmo», dan Paloma tidak menilai tariannya sendiri."),
  pick(A5, 3, { audio: ASCENSOR }, WHO_SAYS("Tiene un problema físico que le hace difícil subir escaleras."), ASC_OPTS, 0, "Amalia: lift akan sangat membantu «con la cadera como la tengo» (pinggulnya bermasalah)."),
  pick(A5, 3, { audio: ASCENSOR }, WHO_SAYS("No está seguro de que algunos vecinos vayan a votar en contra."), ASC_OPTS, 1, "Gerardo: penghuni lantai satu bilang akan menolak, «pero yo no lo tengo tan claro». Amalia hanya memahami alasan mereka."),
  pick(A5, 3, { audio: ASCENSOR }, WHO_SAYS("Ya ha pedido presupuesto a una empresa de ascensores."), ASC_OPTS, 2, "Tidak ada yang menghubungi perusahaan lift; mereka baru membaca surel dari pengurus gedung."),
];

// ---------- Gramática dan Conectores (latihan dasar) ----------

const gramatica: Question[] = [
  ...choose(GR, 1, {}, [
    ["Mi hermana ___ médica en un hospital de Valencia.", ["es", "está", "hay", "tiene"], "Profesi dinyatakan dengan ser (es médica). Estar dipakai untuk keadaan atau lokasi, bukan pekerjaan."],
    ["Todavía no he ___ la última película de ese director.", ["visto", "veído", "vido", "ver"], "Participio ver tidak beraturan: visto. «Veído» dan «vido» tidak ada dalam bahasa baku."],
    ["—¿Has comprado el pan? —Sí, ___ he comprado esta mañana.", ["lo", "la", "le", "los"], "Pan maskulin tunggal dan objek langsung → lo. «Le» adalah objek tak langsung; untuk benda tidak dipakai sebagai objek langsung."],
    ["Ayer ___ a las siete y fui a correr.", ["me levanté", "me levantaba", "me levanto", "levanté"], "«Ayer» + kejadian tunggal yang selesai → indefinido. Levantarse refleksif, jadi tanpa «me» salah; imperfecto untuk kebiasaan."],
    ["Hoy hace ___ calor; vamos a la playa.", ["mucho", "muy", "muchos", "tan"], "Calor adalah nomina maskulin tunggal → mucho calor. Muy hanya di depan adjektiva/adverbia; «tan» di depan nomina menjadi «tanto»."],
  ]),
  ...choose(GR, 3, {}, [
    ["Busco un piso que ___ terraza y que esté cerca del metro.", ["tenga", "tiene", "tendrá", "tuviera"], "Anteseden yang belum diketahui ada atau tidak (un piso yang dicari) → subjuntivo presente. «Tuviera» untuk konteks lampau."],
    ["Si ___ más dinero, me compraría una casa en la playa.", ["tuviera", "tengo", "tendría", "tenga"], "Syarat hipotetis masa kini: si + imperfecto de subjuntivo, lalu condicional (compraría). Setelah si tidak dipakai condicional atau presente de subjuntivo."],
    ["Cuando era adolescente, mis padres no me dejaban que ___ solo por la noche.", ["saliera", "salga", "salía", "saldría"], "Dejar que + subjuntivo; kata kerja utama lampau (dejaban) → imperfecto de subjuntivo (saliera)."],
    ["Dudo que mi jefe me ___ las vacaciones en agosto.", ["dé", "da", "dará", "daba"], "Dudar que menyatakan keraguan → subjuntivo (dé, dengan aksen untuk membedakannya dari preposisi de)."],
    ["Aunque ___ mañana, iremos a la excursión.", ["llueva", "llovía", "llovería", "lloviera"], "Aunque untuk kemungkinan di masa depan yang belum pasti → subjuntivo presente (llueva). «Lloviera» berpasangan dengan condicional (iríamos), bukan futuro."],
  ]),
];

const conectores: Question[] = [
  ...choose(CO, 1, {}, [
    ["Me gusta mucho el café, ___ no me gusta nada el té.", ["pero", "porque", "entonces", "cuando"], "Dua hal yang berlawanan → pero. «Porque» menyatakan sebab, padahal suka kopi bukan alasan tidak suka teh."],
    ["Estaba muy cansado, ___ me acosté pronto.", ["así que", "aunque", "pero", "sin embargo"], "Capek adalah sebab, tidur lebih awal akibatnya → así que. Aunque dan sin embargo menyatakan pertentangan."],
    ["Primero desayuno, ___ me ducho y, por último, salgo de casa.", ["luego", "antes", "por eso", "al final"], "Urutan kegiatan: primero… luego… por último. «Al final» berarti sama dengan «por último», jadi tidak cocok di tengah urutan."],
    ["Voy a llevar el paraguas ___ va a llover.", ["porque", "aunque", "pero", "para"], "Hujan adalah alasan membawa payung → porque. «Para» harus diikuti infinitif atau que + subjuntivo."],
    ["Quiero aprender alemán ___ trabajar en Berlín.", ["para", "porque", "aunque", "pero"], "Tujuan + infinitif → para. «Porque» harus diikuti verba terkonjugasi (porque quiero trabajar)."],
  ]),
  ...choose(CO, 2, {}, [
    ["No me gusta el fútbol; ___, voy al estadio con mi padre porque a él le hace ilusión.", ["sin embargo", "por eso", "además", "es decir"], "Tidak suka sepak bola tetapi tetap pergi ke stadion → pertentangan, sin embargo. «Por eso» akan berarti ia pergi karena tidak suka."],
    ["___ llegues a casa, llámame.", ["En cuanto", "Aunque", "Mientras que", "Porque"], "En cuanto = begitu (segera setelah), diikuti subjuntivo untuk masa depan. «Mientras que» menyatakan kontras."],
    ["Te dejo el coche ___ me lo devuelvas antes del domingo.", ["siempre que", "aunque", "porque", "ya que"], "Siempre que + subjuntivo = asalkan (syarat). «Ya que» dan «porque» menyatakan sebab dan diikuti indikatif."],
    ["Este hotel es muy cómodo; ___, está muy cerca de la playa.", ["además", "sin embargo", "en cambio", "aun así"], "Menambahkan kelebihan lain → además. Sin embargo, en cambio, dan aun así menyatakan pertentangan."],
  ]),
  ...choose(CO, 3, {}, [
    ["___ no tenía experiencia, la contrataron por su entusiasmo.", ["A pesar de que", "Como", "Ya que", "Para que"], "Kurang pengalaman tetapi tetap diterima → konsesi, a pesar de que. «Como» dan «ya que» menjadikannya alasan diterima, tidak logis."],
    ["La reunión se canceló ___ la ausencia del director.", ["debido a", "a pesar de", "para", "aunque"], "Ketidakhadiran direktur adalah penyebab → debido a + nomina. «Aunque» harus diikuti klausa, bukan nomina."],
    ["Mi hermano estudia Medicina; mi hermana, ___, prefiere las letras.", ["en cambio", "por lo tanto", "así que", "además"], "Membandingkan dua orang yang berbeda → en cambio. «Por lo tanto» dan «así que» menyatakan akibat."],
    ["Le hablé despacio ___ me entendiera bien.", ["para que", "porque", "así que", "aunque"], "Tujuan dengan subjek berbeda → para que + subjuntivo (entendiera). «Porque» diikuti indikatif."],
    ["Ha llovido toda la semana; ___, el partido se jugará el sábado.", ["aun así", "por eso", "es decir", "ya que"], "Hujan seminggu tetapi pertandingan tetap dimainkan → aun así (meskipun begitu). «Por eso» menjadikan hujan sebagai alasan pertandingan dimainkan."],
  ]),
];

export const deleB1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectura1, ...lectura2, ...lectura3, ...lectura4, ...lectura5,
    ...auditiva1, ...auditiva2, ...auditiva3, ...auditiva4, ...auditiva5,
    ...escritura1, ...escritura2,
    ...oral1, ...oral2, ...oral3, ...oral4,
    ...lectura1b, ...lectura2b, ...lectura3b, ...lectura4b, ...lectura5b,
    ...auditiva1b, ...auditiva2b, ...auditiva3b, ...auditiva4b, ...auditiva5b,
    ...gramatica, ...conectores,
  ],
  taskGroups: [
    { name: "Comprensión de lectura", tasks: [L1, L2, L3, L4, L5] },
    { name: "Comprensión auditiva", tasks: [A1, A2, A3, A4, A5] },
    { name: "Expresión e interacción escritas", tasks: [E1, E2] },
    { name: "Expresión e interacción orales", tasks: [O1, O2, O3, O4] },
    // Bukan prueba resmi DELE B1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Gramática y léxico (latihan dasar)", tasks: [GR, CO] },
  ],
  taskAlias: {
    "Comprensión de lectura": L2,
    "Comprensión auditiva": A1,
    "Texto con huecos": L5,
    "Gramática en contexto": "Gramática",
    "Tarea 1: monólogo": O1,
    "Tarea 2: texto": E2,
  },
};
