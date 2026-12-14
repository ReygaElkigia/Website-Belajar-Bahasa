import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal DELE B2: 9 soal per tarea objektif (3 per tahap), 6 soal per tarea
 * menulis, dan 6 soal per tarea lisan, bertahap dari Dasar ke Mahir (semuanya
 * tetap level B2). Semua soal ditulis tim Tutur meniru jenis tugas resmi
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

// =====================================================================
// Comprensión de lectura
// =====================================================================

// ---------- Tarea 1: teks panjang, pilihan ganda ----------

const REPARAR =
  "CAFÉS DE REPARACIÓN: ARREGLAR EN LUGAR DE TIRAR\n\nEl primer sábado de cada mes, el centro cívico del barrio de Delicias, en Zaragoza, se transforma en un taller improvisado. Sobre las mesas donde entre semana se juega al ajedrez aparecen tostadoras, lámparas, radios antiguas y bicicletas con la cadena rota. Es el «café de reparación», una iniciativa que nació en Ámsterdam en 2009 y que ya se ha extendido por cientos de ciudades de todo el mundo.\nLa idea es sencilla: los vecinos traen los objetos estropeados y un grupo de voluntarios —electricistas jubilados, estudiantes de ingeniería, costureras aficionadas— les ayuda a arreglarlos. No se trata, sin embargo, de un servicio gratuito de reparaciones, advierte Pilar Lanuza, una de las organizadoras: «Aquí nadie deja la plancha y vuelve a recogerla una hora después. El dueño se sienta al lado del voluntario y aprende con él. Queremos que la gente pierda el miedo a abrir los aparatos».\nSegún los datos de la asociación, se consigue reparar aproximadamente siete de cada diez objetos. Cuando no es posible, casi siempre se debe a que no se encuentran piezas de recambio o a que el fabricante ha diseñado el aparato de forma que no se pueda abrir sin romperlo. Precisamente contra esto lucha el movimiento por el «derecho a reparar», que pide leyes que obliguen a las empresas a vender piezas durante años y a publicar manuales de reparación.\nAunque el objetivo principal es reducir residuos, muchos participantes destacan otro beneficio. «Vine por una cafetera y me quedé por la gente», cuenta Andrés, de 71 años, que ahora colabora como voluntario cada mes. «Desde que me jubilé no había vuelto a sentirme útil».";

const AUDIOLIBROS =
  "¿ESCUCHAR UN LIBRO ES LEERLO?\n\nHace apenas diez años, los audiolibros eran un producto minoritario, asociado a las personas con problemas de visión o a los largos viajes en coche. Hoy, las plataformas de suscripción han multiplicado su catálogo y las ventas no dejan de crecer, sobre todo entre los menores de treinta y cinco años. Escuchamos novelas mientras cocinamos, corremos o vamos al trabajo en metro. La pregunta surge inevitablemente: ¿quien escucha un libro lo ha leído de verdad?\nPara muchos lectores tradicionales, la respuesta es un no rotundo. Argumentan que la lectura exige una atención que la escucha, casi siempre combinada con otra actividad, no permite. Sin embargo, las investigaciones no les dan del todo la razón. Varios estudios han comparado la comprensión de personas que leían un texto con la de otras que lo escuchaban y no han encontrado diferencias significativas, al menos en el caso de las narraciones. Las cosas cambian cuando se trata de textos complejos, como un ensayo filosófico o un manual técnico: en esos casos, poder volver atrás, subrayar y detenerse en una frase marca la diferencia.\nLa neurocientífica Marta Olmedo matiza que el problema no es el formato, sino las condiciones. «Si escucho un capítulo mientras respondo correos, comprenderé poco, igual que si leo con el móvil vibrando al lado. La atención dividida perjudica a ambos». A su juicio, el audiolibro tiene incluso una ventaja: la voz del narrador transmite la ironía o la emoción de un diálogo, lo que puede facilitar la comprensión a quien no tiene el hábito de leer.\nLas editoriales, por su parte, han descubierto un nuevo filón. Ya no se limitan a grabar libros existentes: algunas encargan obras escritas directamente para ser escuchadas, con más diálogos, capítulos más breves y efectos sonoros. Hay quien teme que esta tendencia acabe empobreciendo la literatura; otros recuerdan que, durante siglos, las historias se transmitieron de viva voz antes de ponerse por escrito.";

const ABURRIMIENTO =
  "EL ABURRIMIENTO, ESE GRAN DESCONOCIDO\n\nPocas sensaciones tienen peor fama que el aburrimiento. Lo asociamos a la pérdida de tiempo, a la falta de curiosidad e incluso a cierta pereza moral, y hemos construido toda una industria para evitarlo: basta con sacar el móvil para llenar cualquier espera, por breve que sea. Según un experimento de la Universidad de Virginia, muchas personas prefieren recibir una pequeña descarga eléctrica antes que pasar quince minutos a solas con sus pensamientos, sin nada que hacer.\nSin embargo, un número creciente de psicólogos sostiene que esta huida constante tiene un precio. El aburrimiento, explican, no es un estado vacío, sino una señal: nos avisa de que lo que estamos haciendo no nos satisface y nos empuja a buscar algo distinto. Cuando lo silenciamos de inmediato con estímulos rápidos, nos privamos de esa información. Además, varios experimentos sugieren que, tras una tarea monótona, las personas encuentran soluciones más originales a los problemas, como si la mente, liberada de exigencias externas, aprovechara para divagar y establecer conexiones inesperadas.\nConviene, no obstante, no idealizarlo. Los mismos investigadores distinguen entre el aburrimiento ocasional, que puede ser fértil, y el crónico, que se relaciona con la ansiedad, la depresión y las conductas de riesgo. No es lo mismo una tarde de domingo sin planes que meses de un trabajo que no ofrece ningún sentido. En el segundo caso, recomendar a alguien que «aprenda a aburrirse» sería tan poco útil como aconsejar paciencia a quien tiene hambre.\nQuizá la clave no esté en buscar el aburrimiento ni en huir de él, sino en tolerarlo durante unos minutos antes de reaccionar. Algunos colegios han empezado a introducir breves momentos sin actividad programada, y los padres que se atreven a responder «pues piensa algo» cuando sus hijos se quejan de que no tienen nada que hacer descubren que, pasados los primeros lamentos, los niños suelen inventar juegos que a ningún adulto se le habrían ocurrido.";

const lectura1: Question[] = [
  ...choose(L1, 1, { passage: REPARAR }, [
    ["Según Pilar Lanuza, ¿qué caracteriza a los cafés de reparación?", ["Los dueños participan en la reparación de sus objetos.", "Los voluntarios arreglan los objetos gratis mientras sus dueños hacen otras cosas.", "Solo se aceptan pequeños aparatos eléctricos."], "Pemilik barang duduk di samping relawan dan belajar bersamanya; «nadie deja la plancha y vuelve a recogerla». Sepeda juga diterima, jadi bukan hanya alat listrik."],
    ["Según el texto, cuando un objeto no se puede reparar, normalmente es porque…", ["faltan piezas o el aparato está hecho para no poder abrirse.", "los voluntarios no tienen suficiente experiencia.", "el objeto es demasiado antiguo."], "Penyebabnya suku cadang tidak tersedia atau alat dirancang agar tidak bisa dibuka tanpa rusak. Usia barang tidak disebut sebagai alasan."],
    ["¿Qué dice Andrés de su experiencia?", ["Que el café le ha devuelto la sensación de ser útil.", "Que consiguió arreglar su cafetera él solo.", "Que empezó a colaborar antes de jubilarse."], "«Desde que me jubilé no había vuelto a sentirme útil» — berkat kafe ini ia merasa berguna lagi. Ia datang membawa cafetera, tetapi tidak dikatakan ia memperbaikinya sendiri."],
  ]),
  ...choose(L1, 2, { passage: AUDIOLIBROS }, [
    ["Según los estudios citados en el texto…", ["con las narraciones, leer y escuchar dan resultados parecidos.", "los lectores tradicionales comprenden mejor cualquier texto.", "escuchar un ensayo es tan eficaz como leerlo."], "Tidak ada perbedaan berarti «al menos en el caso de las narraciones». Untuk teks rumit seperti esai, membaca justru lebih unggul."],
    ["Para Marta Olmedo…", ["lo que perjudica la comprensión es hacer varias cosas a la vez.", "el audiolibro es siempre preferible al libro en papel.", "los audiolibros solo son útiles para quien no tiene el hábito de leer."], "«La atención dividida perjudica a ambos»: masalahnya kondisi, bukan format. Ia hanya menyebut audiolibro bisa membantu yang jarang membaca, bukan hanya berguna bagi mereka."],
    ["¿Qué novedad han introducido algunas editoriales?", ["Encargar obras pensadas desde el principio para ser escuchadas.", "Volver a grabar los clásicos con efectos sonoros.", "Reducir el número de libros en papel."], "«Algunas encargan obras escritas directamente para ser escuchadas». Efek suara adalah ciri karya baru itu, bukan rekaman ulang karya klasik."],
  ]),
  ...choose(L1, 3, { passage: ABURRIMIENTO }, [
    ["¿Para qué menciona el autor el experimento de la Universidad de Virginia?", ["Para mostrar hasta qué punto nos cuesta estar sin estímulos.", "Para demostrar que el aburrimiento es peligroso para la salud.", "Para criticar el uso del móvil entre los jóvenes."], "Orang lebih memilih sengatan listrik kecil daripada lima belas menit tanpa kegiatan: contoh betapa sulitnya kita berdiam diri. Tidak ada klaim soal bahaya kesehatan atau anak muda."],
    ["Según los psicólogos citados, el aburrimiento…", ["nos indica que deberíamos cambiar de actividad.", "es un estado vacío que conviene evitar.", "solo resulta útil cuando la tarea es creativa."], "«No es un estado vacío, sino una señal… nos empuja a buscar algo distinto». Kreativitas justru muncul setelah tugas yang monoton."],
    ["¿Qué opina el autor del aburrimiento crónico?", ["Que no se resuelve simplemente aprendiendo a tolerarlo.", "Que es la causa principal de la ansiedad.", "Que aparece sobre todo los domingos por la tarde."], "Menyarankan «aprenda a aburrirse» pada kebosanan kronis sama tak bergunanya dengan menyuruh orang lapar bersabar. Teks hanya bilang «se relaciona con» kecemasan, bukan penyebab utamanya."],
  ]),
];

// ---------- Tarea 2: empat teks, teks mana yang menyatakan apa ----------

const ERASMUS =
  "UN AÑO DE ERASMUS\n\nA. IRENE (Varsovia)\nElegí Polonia porque era uno de los destinos más baratos y la beca no daba para mucho. Lo que no esperaba era un invierno tan duro: en enero llegamos a quince grados bajo cero. Las clases eran en inglés, así que de polaco solo aprendí a pedir un café y a dar las gracias. Aun así, volví con amigos de doce países distintos.\n\nB. TOMÁS (Lyon)\nMi francés era bastante básico cuando llegué y las primeras semanas no entendía casi nada en clase. Compartí piso con dos estudiantes franceses que tuvieron mucha paciencia conmigo; gracias a ellos, a los tres meses ya podía seguir las explicaciones. Lo peor fue el papeleo: tardé dos meses en conseguir la ayuda para el alquiler, y eso que entregué todos los documentos el primer día.\n\nC. LAIA (Bolonia)\nFui a Italia con la idea de estudiar mucho, pero reconozco que el primer semestre viajé más de lo que estudié. Suspendí dos asignaturas y tuve que repetir los exámenes en septiembre. Fue una lección: el segundo semestre me organicé mejor y lo aprobé todo. Me gustó tanto la universidad que ahora he vuelto para hacer un máster allí.\n\nD. BRUNO (Estocolmo)\nPara mí lo más difícil no fue el idioma ni los estudios, sino estar lejos de mi familia. Mi abuela se puso enferma en noviembre y no pude estar con ella. Hablábamos por videollamada cada noche y, por suerte, se recuperó. Repetiría la experiencia, pero quizá elegiría un destino desde el que pudiera volver a casa con más facilidad.";
const ERASMUS_OPTS = ["A. Irene", "B. Tomás", "C. Laia", "D. Bruno"];

const CUATRO_DIAS =
  "¿SEMANA LABORAL DE CUATRO DÍAS?\n\nA. NURIA VIDAL, directora de una empresa de software\nLo probamos durante seis meses, sin reducir los sueldos. Temía que bajara la productividad, pero ocurrió justo lo contrario: las reuniones se acortaron, la gente se concentraba más y las bajas por enfermedad disminuyeron. Eso sí, en nuestro sector es relativamente fácil; no sé si funcionaría igual en un hospital o en una tienda que abre todos los días.\n\nB. JORGE PRIETO, camarero\nTodo el mundo habla de trabajar cuatro días como si fuera el futuro, pero en la hostelería muchos seguimos haciendo jornadas de diez horas, seis días a la semana. Antes de soñar con el viernes libre, me conformaría con que se respetaran los horarios que firmamos en el contrato.\n\nC. ELENA MÁRQUEZ, economista\nLos resultados de los experimentos son prometedores, pero hay que leerlos con prudencia. Las empresas que se apuntan a estas pruebas suelen ser las que ya tenían una buena organización interna, de modo que es difícil saber si el éxito se debe a la medida o a la propia empresa. Haría falta un estudio con compañías elegidas al azar.\n\nD. ÁLEX SOTO, diseñador gráfico\nEn mi empresa implantaron la jornada de cuatro días el año pasado. Al principio me encantaba tener los viernes libres, pero ahora tengo que hacer en cuatro días lo que antes hacía en cinco y llego agotado al jueves. Preferiría trabajar cinco días con un horario más corto.";
const CUATRO_OPTS = ["A. Nuria Vidal", "B. Jorge Prieto", "C. Elena Márquez", "D. Álex Soto"];

const RESENAS =
  "NOVEDADES DEL MES\n\nA. «La casa de los relojes parados», de Inés Bermúdez\nBermúdez vuelve a la novela tras diez años de silencio con una historia familiar que transcurre en un solo día: el del entierro de la abuela. La estructura, que alterna las voces de cinco hermanos, resulta brillante en los primeros capítulos, aunque acaba por agotar al lector, que a mitad del libro ya no distingue con claridad quién habla. Aun así, el último capítulo justifica la lectura.\n\nB. «Sal», de Gonzalo Arteaga\nPrimer libro de un autor de veintitrés años, «Sal» reúne doce relatos ambientados en un pueblo pesquero que se está quedando vacío. Arteaga escribe con una sencillez engañosa —frases cortas, apenas adjetivos— y, sin embargo, cada cuento deja una inquietud que persiste días después. Cuesta creer que se trate de un debut.\n\nC. «El último invierno de Humboldt», de Clara Iturbe\nIturbe ha investigado durante años la vida del naturalista alemán y se nota: la novela está llena de datos precisos sobre botánica, cartografía y la sociedad berlinesa del siglo XIX. Precisamente ese es su punto débil. La documentación pesa tanto que los personajes apenas respiran, y el lector tiene a menudo la sensación de estar leyendo un manual de historia.\n\nD. «Instrucciones para perder un tren», de Rubén Casals\nCasals, conocido por sus columnas de humor en la prensa, firma una novela que hará reír a carcajadas a quien busque entretenimiento ligero. Quien espere algo más se sentirá decepcionado: los chistes se repiten y la trama, un viaje accidentado de Barcelona a Lisboa, es apenas una excusa para encadenar anécdotas. Ideal para la playa, poco más.";
const RESENAS_OPTS = ["A. Bermúdez", "B. Arteaga", "C. Iturbe", "D. Casals"];

const WHICH = (s: string) => `¿Qué texto dice esto? «${s}»`;

const lectura2: Question[] = [
  pick(L2, 1, { passage: ERASMUS }, WHICH("Tuvo problemas con los trámites administrativos."), ERASMUS_OPTS, 1, "Tomás: «Lo peor fue el papeleo», bantuan sewa baru cair setelah dua bulan."),
  pick(L2, 1, { passage: ERASMUS }, WHICH("Ha regresado a estudiar en la ciudad de su intercambio."), ERASMUS_OPTS, 2, "Laia kembali ke universitas yang sama untuk mengambil máster."),
  pick(L2, 1, { passage: ERASMUS }, WHICH("Apenas aprendió la lengua del país."), ERASMUS_OPTS, 0, "Irene hanya bisa memesan kopi dan berterima kasih dalam bahasa Polandia karena kuliahnya berbahasa Inggris. Tomás justru akhirnya memahami bahasa Prancis."),
  pick(L2, 2, { passage: CUATRO_DIAS }, WHICH("Duda de que la medida pueda aplicarse en cualquier sector."), CUATRO_OPTS, 0, "Nuria: «no sé si funcionaría igual en un hospital o en una tienda». Jorge mengeluhkan sektornya, bukan meragukan penerapan kebijakan ini."),
  pick(L2, 2, { passage: CUATRO_DIAS }, WHICH("Considera que los datos disponibles todavía no son concluyentes."), CUATRO_OPTS, 2, "Elena: hasil uji coba harus dibaca dengan hati-hati karena sulit tahu apakah suksesnya berkat kebijakan atau perusahaannya."),
  pick(L2, 2, { passage: CUATRO_DIAS }, WHICH("Se queja de que no se cumplen las condiciones pactadas."), CUATRO_OPTS, 1, "Jorge hanya ingin «que se respetaran los horarios que firmamos en el contrato». Álex mengeluh soal beban kerja, bukan pelanggaran kontrak."),
  pick(L2, 3, { passage: RESENAS }, WHICH("La forma de narrar termina dificultando la lectura."), RESENAS_OPTS, 0, "Struktur lima suara bersaudara awalnya brilian, tetapi akhirnya pembaca tak bisa membedakan siapa yang berbicara."),
  pick(L2, 3, { passage: RESENAS }, WHICH("La obra tiene una calidad sorprendente para la poca experiencia de su autor."), RESENAS_OPTS, 1, "«Sal» adalah buku pertama penulis berusia 23 tahun, dan «cuesta creer que se trate de un debut»."),
  pick(L2, 3, { passage: RESENAS }, WHICH("El exceso de información perjudica a la ficción."), RESENAS_OPTS, 2, "Dokumentasi Iturbe begitu berat «que los personajes apenas respiran». Casals dikritik karena lelucon berulang, bukan informasi berlebih."),
];

// ---------- Tarea 3: teks dengan fragmen yang dihilangkan ----------

const FAROS =
  "FAROS CON NUEVA VIDA\n\nDurante siglos, los faros fueron imprescindibles para los marineros que navegaban cerca de la costa. Cada uno tenía un farero que vivía allí con su familia y se encargaba de que la luz no se apagara nunca. (1) ______. Hoy, gracias al GPS y a los sistemas automáticos, en muchas zonas de España ya no queda ningún farero en activo.\n¿Qué hacer entonces con estos edificios, muchos de ellos situados en lugares de una belleza extraordinaria? Algunas comunidades autónomas han decidido convertirlos en hoteles, restaurantes o centros culturales. (2) ______. Los críticos, en cambio, temen que acaben siendo alojamientos de lujo a los que solo podrán acceder unos pocos.\nPor ahora, la mayoría de los proyectos intenta encontrar un equilibrio. En el faro de Cabo Vilán, por ejemplo, se ha abierto un pequeño museo sobre la historia de los naufragios en la llamada Costa da Morte. (3) ______. Así, el faro sigue cumpliendo, de otra manera, su antigua función: servir de punto de encuentro entre la tierra y el mar.";
const FAROS_FR = [
  "Por eso, los marineros dejaron de utilizar el GPS.",
  "La entrada es gratuita y la luz sigue funcionando para guiar a los barcos.",
  "Era un trabajo solitario y duro, sobre todo en las noches de tormenta.",
  "Allí llegaron a vivir más de doscientos fareros con sus familias.",
  "Sus defensores sostienen que es la única manera de evitar que se deterioren.",
];

const ROPA =
  "LA ROPA DE SEGUNDA MANO SE PONE DE MODA\n\nHasta hace poco, comprar ropa usada era algo que muchos hacían casi a escondidas, por pura necesidad. (1) ______. Las aplicaciones de compraventa entre particulares acumulan millones de usuarios y en el centro de las grandes ciudades no paran de abrir tiendas «vintage».\nDetrás de este cambio hay razones económicas, pero no solo. La industria textil es una de las más contaminantes del planeta: fabricar unos vaqueros requiere miles de litros de agua, y buena parte de la ropa que compramos se usa apenas unas pocas veces antes de acabar en la basura. (2) ______. Muchos jóvenes, además, valoran poder llevar prendas únicas, que nadie más llevará en la oficina o en la fiesta.\nNo todo son ventajas, sin embargo. Algunas organizaciones benéficas, que tradicionalmente recibían ropa usada para venderla a bajo precio, se quejan de que ahora la gente prefiere venderla por internet. (3) ______. Por otra parte, hay quien advierte de que comprar mucha ropa de segunda mano, solo porque es barata, no resuelve el problema del consumo excesivo: simplemente lo traslada a otro mercado.";
const ROPA_FR = [
  "Como resultado, les llegan menos donaciones y de peor calidad.",
  "Aun así, la mayoría de los jóvenes sigue sin conocer estas aplicaciones.",
  "Hoy, en cambio, presumir de una chaqueta comprada por tres euros se ha convertido en motivo de orgullo.",
  "Por esta razón, las grandes marcas han dejado de fabricar vaqueros.",
  "Alargar la vida de una prenda es, por tanto, una forma sencilla de reducir ese impacto.",
];

const TRADUCTORES =
  "¿SOBREVIVIRÁN LOS TRADUCTORES?\n\nCada vez que aparece una nueva herramienta de traducción automática, alguien anuncia el fin de la profesión de traductor. (1) ______. Lo cierto es que, aunque los programas actuales producen textos sorprendentemente correctos, la demanda de traductores profesionales no ha desaparecido; lo que ha cambiado es el tipo de trabajo que se les encarga.\nUn número creciente de encargos consiste hoy en la llamada «posedición»: el traductor recibe un texto ya traducido por la máquina y debe revisarlo y corregirlo. Las agencias lo presentan como una forma de ahorrar tiempo y dinero. (2) ______. Muchos profesionales se quejan de que corregir un texto ajeno, plagado de errores sutiles, puede llevar casi tanto tiempo como traducirlo desde cero, mientras que las tarifas son bastante más bajas.\nHay, además, ámbitos en los que la intervención humana sigue siendo insustituible. Un contrato mal traducido puede acarrear pérdidas millonarias, y un prospecto médico con un error puede poner en peligro la salud de los pacientes. (3) ______. Por no hablar de la literatura, donde traducir un juego de palabras o el ritmo de un poema exige decisiones creativas que ningún algoritmo, por ahora, es capaz de tomar con criterio.";
const TRADUCTORES_FR = [
  "En estos casos, las empresas prefieren pagar más a cambio de la seguridad que ofrece un especialista.",
  "De hecho, los programas ya traducen la poesía mejor que las personas.",
  "Ya ocurrió con los primeros diccionarios electrónicos y volvió a ocurrir con los traductores de internet.",
  "Gracias a ello, los traductores trabajan hoy menos horas que nunca.",
  "Sin embargo, lo que para las agencias es un ahorro, para los traductores suele ser una pérdida.",
  "Por eso, las agencias han subido las tarifas de la posedición.",
];

const FRAG = (n: number) => `¿Qué fragmento va en el hueco (${n})?`;

const lectura3: Question[] = [
  pick(L3, 1, { passage: FAROS }, FRAG(1), FAROS_FR, 2, "Setelah menggambarkan tugas penjaga mercusuar, fragmen ini menambah detail pekerjaannya (sepi dan berat) sebelum «Hoy…» mengontraskannya dengan masa kini."),
  pick(L3, 1, { passage: FAROS }, FRAG(2), FAROS_FR, 4, "«Sus defensores» berpasangan dengan «Los críticos, en cambio» pada kalimat berikutnya."),
  pick(L3, 1, { passage: FAROS }, FRAG(3), FAROS_FR, 1, "Lampunya tetap memandu kapal, sehingga «así, el faro sigue cumpliendo… su antigua función». Fragmen tentang 200 penjaga tidak menyambung ke «Así, el faro sigue cumpliendo… su antigua función»; hanya fragmen ini yang menyebut lampunya masih memandu kapal."),
  pick(L3, 2, { passage: ROPA }, FRAG(1), ROPA_FR, 2, "«Hoy, en cambio» mengontraskan masa lalu (membeli diam-diam) dengan kebanggaan sekarang, lalu dilanjutkan bukti popularitasnya."),
  pick(L3, 2, { passage: ROPA }, FRAG(2), ROPA_FR, 4, "«Ese impacto» merujuk pada pencemaran industri tekstil yang baru dijelaskan. Merek besar tidak berhenti membuat jins."),
  pick(L3, 2, { passage: ROPA }, FRAG(3), ROPA_FR, 0, "«Les llegan menos donaciones» adalah akibat orang lebih memilih menjual pakaiannya daripada menyumbangkannya. «Les» merujuk ke organisasi amal."),
  pick(L3, 3, { passage: TRADUCTORES }, FRAG(1), TRADUCTORES_FR, 2, "Fragmen ini memberi contoh «ramalan» serupa di masa lalu, lalu «Lo cierto es que» membantahnya: permintaan penerjemah tidak hilang."),
  pick(L3, 3, { passage: TRADUCTORES }, FRAG(2), TRADUCTORES_FR, 4, "Fragmen ini mengontraskan penghematan bagi agensi dengan kerugian bagi penerjemah, yang dijelaskan pada kalimat berikutnya. Tarif justru lebih rendah, bukan naik."),
  pick(L3, 3, { passage: TRADUCTORES }, FRAG(3), TRADUCTORES_FR, 0, "«En estos casos» merujuk pada kontrak dan prospektus obat yang berisiko tinggi; karena itu perusahaan mau membayar spesialis. Puisi justru disebut belum bisa diterjemahkan mesin."),
];

// ---------- Tarea 4: tata bahasa dan kosakata dalam teks ----------

const GAP_ASK = "Elija la opción correcta para cada hueco.";

const lectura4: Question[] = [
  gap({
    task: L4, level: 1, prompt: GAP_ASK,
    text: "Estimada señora López:\nLe escribo para [0] información sobre el curso de fotografía. Me gustaría saber si es necesario que los alumnos [1] su propia cámara o si la escuela las presta. Le agradezco de antemano [2] atención.",
    gaps: [["pedirle", "pedirla", "pedirlo"], ["traigan", "traen", "traerán"], ["su", "sus", "tu"]],
    explain: "Pedir algo A alguien → objek tak langsung le (pedirle); «pedirla» adalah laísmo. «Es necesario que» + subjuntivo (traigan). Register usted → su atención.",
  }),
  gap({
    task: L4, level: 1, prompt: GAP_ASK,
    text: "No conozco a nadie que [0] tan bien como mi abuela. Aunque ya [1] ochenta años, todos los domingos prepara una paella para quince personas. Dice que el secreto está [2] usar un buen caldo.",
    gaps: [["cocine", "cocina", "cocinará"], ["tiene", "tuvo", "tuviera"], ["en", "de", "a"]],
    explain: "Antecedente yang tidak ada (nadie que) → subjuntivo. Aunque + fakta baru yang diinformasikan → biasanya indicativo (tiene); «tuviera» salah kala. Ungkapan tetap: el secreto está en.",
  }),
  gap({
    task: L4, level: 1, prompt: GAP_ASK,
    text: "Cuando [0] el informe, envíamelo, por favor, para que lo [1] revisar antes de la reunión. Si te surge algún problema, no dudes [2] llamarme.",
    gaps: [["termines", "terminas", "terminarás"], ["pueda", "puedo", "podré"], ["en", "de", "a"]],
    explain: "Cuando + masa depan → subjuntivo (termines). Para que selalu + subjuntivo (pueda). Verba dudar dalam arti «ragu melakukan» memakai preposisi en: no dudes en.",
  }),
  gap({
    task: L4, level: 2, prompt: GAP_ASK,
    text: "Ayer me llamó mi hermana. Me dijo que [0] a Madrid el mes que viene y me preguntó si [1] quedarse en mi casa unos días. Le contesté que sí, pero le pedí que me [2] la fecha exacta con tiempo.",
    gaps: [["vendría", "venga", "viniera"], ["podía", "pueda", "pudiera"], ["confirmara", "confirmaba", "confirmará"]],
    explain: "Estilo indirecto lampau: futuro «vendré» → condicional (vendría); «¿puedo…?» → si podía (indicativo). Pedir que dalam lampau → imperfecto de subjuntivo (confirmara).",
  }),
  gap({
    task: L4, level: 2, prompt: GAP_ASK,
    text: "Llevo tres años [0] en esta empresa y es la primera vez que pasa algo así: el director acaba [1] anunciar que los viernes trabajaremos desde casa. Al principio nadie se lo creía, pero luego todos nos pusimos [2] aplaudir.",
    gaps: [["trabajando", "trabajado", "trabajar"], ["de", "a", "por"], ["a", "de", "en"]],
    explain: "Perífrasis: llevar + gerundio (durasi), acabar de + infinitivo (baru saja), ponerse a + infinitivo (mulai tiba-tiba).",
  }),
  gap({
    task: L4, level: 2, prompt: GAP_ASK,
    text: "Si [0] más tiempo libre, me apuntaría a clases de baile. Mi amiga Carla insiste en que [1] con ella los jueves, pero, a menos que [2] mi horario de trabajo, no voy a poder.",
    gaps: [["tuviera", "tendría", "tenga"], ["vaya", "voy", "iría"], ["cambie", "cambia", "cambiará"]],
    explain: "Kondisi hipotetis: si + imperfecto de subjuntivo (tuviera) + condicional. Insistir en que (meminta) → subjuntivo. A menos que selalu + subjuntivo.",
  }),
  gap({
    task: L4, level: 3, prompt: GAP_ASK,
    text: "Si me [0] avisado antes, te habría ido a buscar al aeropuerto. De todos modos, aunque me lo [1] contado con tiempo, no sé si [2] llegado, porque esa mañana tenía una reunión importantísima.",
    gaps: [["hubieras", "habrías", "habías"], ["hubieras", "has", "habrás"], ["habría", "haya", "habré"]],
    explain: "Kondisi tak nyata di masa lalu: si + pluscuamperfecto de subjuntivo (hubieras avisado), bukan condicional. Aunque untuk hipotesis lampau → hubieras contado. Akibat hipotetis lampau → condicional compuesto (habría llegado).",
  }),
  gap({
    task: L4, level: 3, prompt: GAP_ASK,
    text: "Como no [0] la factura antes del viernes, nos cortarán la luz. Te lo digo en serio: por muy ocupado que [1], no puedes olvidarte otra vez. Por cierto, ¿no te [2] domiciliar los recibos?",
    gaps: [["pagues", "pagas", "pagarás"], ["estés", "estás", "estarás"], ["convendría", "convenga", "convino"]],
    explain: "Como + subjuntivo = syarat bernada ancaman (kalau tidak…). Por muy + adjektiva + que → subjuntivo. Condicional (convendría) untuk saran yang halus.",
  }),
  gap({
    task: L4, level: 3, prompt: GAP_ASK,
    text: "Hace años, el médico me recomendó que [0] menos sal y me advirtió de que, si no [1] mis hábitos, tendría problemas de tensión. Ojalá le [2] hecho caso entonces.",
    gaps: [["tomara", "tomaba", "tomaría"], ["cambiaba", "cambie", "cambiaría"], ["hubiera", "habría", "había"]],
    explain: "Recomendar que (lampau) → imperfecto de subjuntivo. Estilo indirecto dari «si no cambias…, tendrás» → si no cambiaba…, tendría (dalam kalimat syarat (si = «jika») tidak boleh condicional atau presente de subjuntivo; si yang berarti «apakah» boleh diikuti condicional). Ojalá + pluscuamperfecto de subjuntivo untuk penyesalan masa lalu.",
  }),
];

// =====================================================================
// Comprensión auditiva
// =====================================================================

// ---------- Tarea 1: percakapan pendek ----------

const auditiva1: Question[] = [
  ...choose(A1, 1, { audio: "Hombre: ¿Al final te vas a apuntar al curso de italiano? Mujer: Quería, pero las clases son los martes y los jueves por la tarde, y justo esos días tengo que recoger a mi sobrino. Hombre: ¿Y no hay grupo por la mañana? Mujer: Sí, pero ya está completo. Me apuntaré el próximo trimestre." }, [
    ["¿Por qué no se apunta la mujer al curso ahora?", ["Porque los horarios disponibles no le vienen bien.", "Porque el curso es demasiado caro.", "Porque prefiere estudiar otro idioma."], "Kelas sore bentrok dengan menjemput keponakan, dan kelas pagi sudah penuh."],
  ]),
  ...choose(A1, 1, { audio: "Mujer: ¡Qué bien te queda esa chaqueta! ¿Es nueva? Hombre: Qué va, es de mi hermano. Me la prestó para la boda de mi prima y se me olvidó devolvérsela. Mujer: Pues yo que tú se la pediría para siempre, te sienta de maravilla." }, [
    ["¿De quién es la chaqueta?", ["Del hermano del hombre.", "Del propio hombre.", "De la prima del hombre."], "«Es de mi hermano. Me la prestó…» — jaket itu dipinjam dan belum dikembalikan."],
  ]),
  ...choose(A1, 1, { audio: "Hombre: Perdone, ¿el tren de las seis para Valencia sale de este andén? Mujer: Normalmente sí, pero hoy, por obras, todos los trenes de largo recorrido salen del andén cuatro. Y dese prisa, que el suyo ya está anunciado. Hombre: Muchas gracias." }, [
    ["¿Qué le dice la mujer al hombre?", ["Que hoy su tren sale de otro andén.", "Que su tren ha sido cancelado por obras.", "Que su tren saldrá con retraso."], "Karena ada perbaikan, kereta jarak jauh berangkat dari peron empat. Tidak ada pembatalan atau keterlambatan."],
  ]),
  ...choose(A1, 2, { audio: "Mujer: Oye, ¿qué tal la entrevista de ayer? Hombre: Pues no sé qué pensar. Me hicieron muchas preguntas técnicas y creo que las respondí bien, pero cuando hablamos del sueldo noté que no les gustó la cifra que pedí. Mujer: Bueno, si de verdad te quieren, ya negociarán. Hombre: Eso espero. Me dijeron que me llamarían antes del lunes." }, [
    ["¿Qué le preocupa al hombre?", ["Haber pedido un sueldo demasiado alto.", "No haber respondido bien a las preguntas técnicas.", "Tener que esperar hasta el lunes para empezar."], "Pertanyaan teknis ia rasa terjawab baik; yang mengganjal adalah reaksi mereka terhadap gaji yang ia minta."],
  ]),
  ...choose(A1, 2, { audio: "Hombre: ¿Has visto que van a cerrar la biblioteca de la plaza? Mujer: No la cierran, la trasladan al antiguo mercado. Lo leí en la web del ayuntamiento. Será más grande y tendrá una sala de estudio abierta hasta medianoche. Hombre: Ah, pues entonces es una buena noticia." }, [
    ["¿Qué va a pasar con la biblioteca?", ["Se va a trasladar a otro edificio.", "Va a cerrar definitivamente.", "Solo va a abrir por la noche."], "«No la cierran, la trasladan al antiguo mercado». Yang buka sampai tengah malam hanya ruang belajarnya."],
  ]),
  ...choose(A1, 2, { audio: "Mujer: Doctor, ¿entonces tengo que dejar de correr? Hombre: No hace falta que lo deje del todo, pero durante un mes debería sustituirlo por la natación o la bicicleta, que no castigan tanto la rodilla. Mujer: ¿Y después? Hombre: Después vuelva a correr poco a poco, y siempre con un buen calzado." }, [
    ["¿Qué le recomienda el médico a la mujer?", ["Practicar otro deporte durante un tiempo.", "No hacer ningún deporte durante un mes.", "Dejar de correr para siempre."], "Selama sebulan lari diganti renang atau bersepeda, lalu kembali berlari perlahan. «No hace falta que lo deje del todo»."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: Me han dicho que al final no te mudas a Bilbao. Mujer: Bueno, no es que no me mude, es que lo he retrasado. La empresa me ha dejado empezar en septiembre en lugar de en junio, y así mi hija puede terminar el curso aquí. Hombre: Ah, tiene sentido. Mujer: Sí, aunque me habría gustado ir antes para buscar piso con calma." }, [
    ["¿Qué ha decidido la mujer?", ["Aplazar su traslado unos meses.", "Rechazar el trabajo en Bilbao.", "Mudarse en junio para buscar piso."], "«No es que no me mude, es que lo he retrasado»: pindah September, bukan Juni. «Me habría gustado ir antes» hanya keinginan yang tidak terwujud."],
  ]),
  ...choose(A1, 3, { audio: "Mujer: ¿Te has enterado de lo de Marcos? Dicen que lo han ascendido. Hombre: Eso se rumorea, pero ayer hablé con él y me dijo que todavía no hay nada decidido. Lo que sí es seguro es que su jefa se jubila en marzo. Mujer: Pues ojalá le den el puesto a él, se lo merece." }, [
    ["Según el hombre, ¿qué se sabe con seguridad?", ["Que la jefa de Marcos se va a jubilar.", "Que Marcos ha sido ascendido.", "Que Marcos va a dejar la empresa."], "Kenaikan jabatan Marcos baru rumor; «lo que sí es seguro» adalah atasannya pensiun bulan Maret."],
  ]),
  ...choose(A1, 3, { audio: "Hombre: ¿Qué te pareció la obra de teatro? Mujer: Los actores estaban estupendos, eso hay que reconocerlo. Pero el texto, no sé. Si hubieran quitado media hora, la obra habría salido ganando. Hombre: Pues a mí la segunda parte me pareció lo mejor. Mujer: Será que yo ya estaba cansada." }, [
    ["¿Qué opina la mujer de la obra?", ["Que era demasiado larga.", "Que los actores no estuvieron a la altura.", "Que la segunda parte fue lo mejor."], "Kalau dipangkas setengah jam, pertunjukannya akan lebih baik: menurutnya terlalu panjang. Para aktor justru ia puji; bagian kedua adalah pendapat si pria."],
  ]),
];

// ---------- Tarea 2: percakapan, siapa yang mengatakan apa ----------

const WHO_OPTS = ["A. La mujer", "B. El hombre", "C. Ninguno de los dos"];
const WHO_SAYS = (s: string) => `¿Quién dice o hace esto? «${s}»`;

const PUENTE =
  "Hombre: Lucía, ¿al final reservaste la casa rural para el puente? Mujer: Todavía no. La que nos gustó ya estaba ocupada, así que estoy mirando otras. Hombre: Si quieres, me encargo yo. Un compañero de trabajo conoce una en la sierra de Gredos que está muy bien de precio. Mujer: Genial. Eso sí, que admitan perros, porque no tengo con quién dejar a Toby. Hombre: Se lo pregunto mañana. Por cierto, ¿vamos en tu coche o en el mío? Mujer: En el tuyo, que es más grande. Yo pago la gasolina. Hombre: Trato hecho. Y yo llevo la comida del primer día.";

const PLACAS =
  "Mujer: Andrés, ¿vas a ir a la reunión de vecinos del jueves? Hombre: No me queda más remedio. Van a votar lo de poner placas solares en el tejado y quiero saber cuánto nos va a costar a cada uno. Mujer: Yo estoy a favor. En mi antiguo edificio las pusieron y la factura de la luz bajó casi a la mitad. Hombre: Ya, pero yo vivo solo y gasto muy poco. No sé si me compensa pagar mil euros de entrada. Mujer: Pregunta si se puede pagar a plazos. Además, creo que el ayuntamiento da ayudas. Hombre: ¿Ayudas? Eso no lo sabía. Pues lo preguntaré en la reunión.";

const CONGRESO =
  "Hombre: Inés, ¿qué te dijo la directora sobre la presentación del congreso? Mujer: Que le había gustado el contenido, pero que convendría recortarla. Tenemos veinte minutos y ahora dura casi treinta. Hombre: Ya me lo temía. Yo quitaría la parte de la historia de la empresa, nadie la va a echar de menos. Mujer: No sé, a mí me parece que da contexto. Preferiría reducir los gráficos, que son muy repetitivos. Hombre: Bueno, si te parece, mañana lo hablamos con calma y ensayamos con el reloj delante. Mujer: Vale, pero que no sea antes de las diez, que tengo médico a primera hora. Hombre: Sin problema. Por cierto, la directora no dijo nada de mi diapositiva final, ¿verdad? Mujer: Ni una palabra.";

const auditiva2: Question[] = [
  pick(A2, 1, { audio: PUENTE }, WHO_SAYS("Se ofrece a encargarse de buscar alojamiento."), WHO_OPTS, 1, "Pria itu: «Si quieres, me encargo yo» — ia akan mencari rumah lewat rekan kerjanya."),
  pick(A2, 1, { audio: PUENTE }, WHO_SAYS("Va a pagar el combustible del viaje."), WHO_OPTS, 0, "Lucía: «Yo pago la gasolina». Si pria membawa makanan hari pertama."),
  pick(A2, 1, { audio: PUENTE }, WHO_SAYS("Ya ha pagado la reserva de la casa."), WHO_OPTS, 2, "Belum ada yang memesan: rumah pilihan pertama sudah terisi dan yang di Gredos baru akan ditanyakan."),
  pick(A2, 2, { audio: PLACAS }, WHO_SAYS("Ha vivido en un edificio con placas solares."), WHO_OPTS, 0, "Si wanita: «En mi antiguo edificio las pusieron» dan tagihan listriknya turun hampir setengah."),
  pick(A2, 2, { audio: PLACAS }, WHO_SAYS("Duda de que la inversión le salga rentable."), WHO_OPTS, 1, "Andrés tinggal sendiri dan hemat listrik: «No sé si me compensa pagar mil euros»."),
  pick(A2, 2, { audio: PLACAS }, WHO_SAYS("Ya ha solicitado una ayuda municipal."), WHO_OPTS, 2, "Si wanita hanya «cree» ada bantuan, dan Andrés bahkan baru tahu. Belum ada yang mengajukan."),
  pick(A2, 3, { audio: CONGRESO }, WHO_SAYS("Propone eliminar la parte sobre el pasado de la empresa."), WHO_OPTS, 1, "Si pria: «Yo quitaría la parte de la historia de la empresa». Inés lebih memilih mengurangi grafik."),
  pick(A2, 3, { audio: CONGRESO }, WHO_SAYS("Tiene una cita médica a primera hora del día siguiente."), WHO_OPTS, 0, "Inés: «que no sea antes de las diez, que tengo médico a primera hora»."),
  pick(A2, 3, { audio: CONGRESO }, WHO_SAYS("Ha recibido críticas por la diapositiva final."), WHO_OPTS, 2, "Direktur tidak berkomentar apa pun soal slide terakhir («Ni una palabra»), jadi tidak ada kritik."),
];

// ---------- Tarea 3: wawancara ----------

const APICULTORA =
  "Periodista: Hoy nos acompaña Carmen Salas, que dejó su trabajo de contable para dedicarse a la apicultura. Carmen, ¿cómo empezó todo? Apicultora: Pues por casualidad. Mi tío tenía unas colmenas en el pueblo y, cuando se jubiló, nadie de la familia quería quedárselas. Yo no sabía nada de abejas, pero me daba pena que se perdieran. Periodista: ¿Y fue difícil aprender? Apicultora: Muchísimo. El primer año perdí casi la mitad de las colmenas por una plaga. Estuve a punto de abandonar, pero un apicultor de la zona me enseñó a tratarlas y al año siguiente todo fue mucho mejor. Periodista: ¿Se puede vivir de la miel? Apicultora: Solo de la miel, difícilmente. Por eso también organizo visitas para colegios y talleres para hacer velas de cera. Esa parte, la de enseñar, es la que más me gusta.";

const GUIA =
  "Periodista: Este verano los equipos de rescate en montaña han batido récords de intervenciones. Hablamos con Jon Etxeberria, guía de montaña en el Pirineo. Jon, ¿qué está pasando? Guía: Pues que cada vez sube más gente a la montaña, lo cual en sí es una buena noticia. El problema es que muchos llegan sin la preparación necesaria. Ven una foto espectacular en las redes y quieren hacer la misma ruta, aunque nunca hayan caminado más de dos horas seguidas. Periodista: ¿Cuál es el error más frecuente? Guía: No consultar la previsión del tiempo. En verano, en el Pirineo las tormentas aparecen por la tarde casi a diario. Si empiezas una ruta larga a las doce del mediodía, te va a pillar seguro. Periodista: ¿Habría que cobrar los rescates, como se hace en otros países? Guía: Es un debate complicado. No estoy en contra de que se cobre cuando hay una imprudencia evidente, pero me preocupa que alguien que se ha torcido un tobillo tarde en pedir ayuda por miedo a la factura.";

const NOMADAS =
  "Periodista: Las Canarias se han convertido en uno de los destinos favoritos de los llamados nómadas digitales. Hablamos con la socióloga Raquel Medina, que lleva dos años estudiando el fenómeno. Raquel, ¿quiénes son estos nómadas? Socióloga: Hay una imagen muy extendida, la del joven que trabaja con el portátil desde la playa, que no se corresponde del todo con la realidad. La mayoría tiene entre treinta y cuarenta y cinco años, trabaja para empresas extranjeras y pasa en las islas varios meses, no unas semanas. Periodista: ¿Qué impacto tienen en la economía local? Socióloga: Ahí está la paradoja. Gastan en comercios y restaurantes durante todo el año, no solo en temporada alta, lo cual es positivo. Pero, al alquilar pisos durante meses, compiten directamente con los residentes, y en algunos barrios los alquileres han subido de forma notable. Periodista: ¿Y qué propondría usted? Socióloga: No se trata de cerrar la puerta a nadie. Sería más útil que los ayuntamientos supieran cuántas viviendas se destinan a este tipo de alquiler y que, si hiciera falta, lo limitaran en las zonas más tensionadas. Si se hubiera hecho hace cinco años, quizá hoy no estaríamos hablando de este problema.";

const auditiva3: Question[] = [
  ...choose(A3, 1, { audio: APICULTORA }, [
    ["¿Por qué empezó Carmen a cuidar abejas?", ["Para que no se perdieran las colmenas de su tío.", "Porque había estudiado apicultura.", "Porque estaba cansada de su trabajo de contable."], "Pamannya pensiun dan tak ada keluarga yang mau mengurus sarang lebah; «me daba pena que se perdieran». Ia justru tidak tahu apa-apa soal lebah."],
    ["¿Qué ocurrió el primer año?", ["Una plaga acabó con muchas de sus colmenas.", "Un apicultor le compró la mitad de las colmenas.", "Decidió abandonar la apicultura."], "Ia kehilangan hampir setengah sarang karena wabah. Ia hampir menyerah (estuvo a punto de), tetapi tidak jadi."],
    ["¿Qué dice Carmen sobre sus ingresos?", ["Que necesita otras actividades además de la miel.", "Que gana más que como contable.", "Que los talleres no le dan dinero."], "«Solo de la miel, difícilmente», maka ia juga mengadakan kunjungan sekolah dan lokakarya lilin."],
  ]),
  ...choose(A3, 2, { audio: GUIA }, [
    ["Según Jon, ¿por qué hay más rescates?", ["Porque mucha gente sube sin estar preparada.", "Porque hay menos guías profesionales.", "Porque las rutas son más peligrosas que antes."], "Makin banyak orang naik gunung tanpa persiapan, sering hanya karena melihat foto di media sosial."],
    ["¿Qué error cometen muchos excursionistas?", ["No tener en cuenta la previsión meteorológica.", "Salir demasiado temprano.", "Caminar más de dos horas seguidas."], "Kesalahan paling sering: «No consultar la previsión del tiempo». Berangkat tengah hari justru disebut berbahaya, bukan terlalu pagi."],
    ["¿Qué opina Jon sobre cobrar los rescates?", ["Lo aceptaría en algunos casos, aunque ve riesgos.", "Está totalmente en contra.", "Cree que deberían cobrarse siempre."], "Ia tidak menentang jika ada kecerobohan nyata, tetapi khawatir orang yang cedera menunda minta tolong karena takut tagihan."],
  ]),
  ...choose(A3, 3, { audio: NOMADAS }, [
    ["Según Raquel Medina, la imagen habitual de los nómadas digitales…", ["no refleja bien quiénes son en realidad.", "corresponde a la mayoría de los casos.", "se refiere a turistas que pasan pocas semanas."], "Citra pemuda dengan laptop di pantai «no se corresponde del todo con la realidad»: kebanyakan berusia 30–45 dan tinggal berbulan-bulan."],
    ["¿Qué paradoja señala la socióloga?", ["Su gasto beneficia a la economía, pero encarece la vivienda.", "Trabajan para empresas extranjeras, pero pagan impuestos en España.", "Vienen en temporada baja, cuando los comercios están cerrados."], "Belanja mereka sepanjang tahun positif, tetapi menyewa flat berbulan-bulan membuat sewa naik. Pajak tidak dibahas."],
    ["¿Qué piensa la socióloga sobre las medidas necesarias?", ["Que habría sido mejor actuar hace años.", "Que hay que impedir la llegada de nómadas.", "Que los ayuntamientos ya controlan bien la situación."], "«Si se hubiera hecho hace cinco años, quizá hoy no estaríamos hablando de este problema». Ia menolak «cerrar la puerta a nadie» dan justru ingin pemda lebih tahu datanya."],
  ]),
];

// ---------- Tarea 4: monolog pendek dicocokkan dengan pernyataan ----------

const VIAJES = ["Se quedó sin su documentación.", "Se equivocó de destino.", "Recibió ayuda de un desconocido.", "Tuvo que pasar la noche en un aeropuerto.", "Conoció a su pareja durante el viaje.", "Se quedó sin dinero."];
const PROFESION = ["Su familia no apoyó su decisión al principio.", "Ahora gana menos dinero que antes.", "Volvió a estudiar en la universidad.", "Convirtió su afición en su profesión.", "Se arrepiente de haber cambiado.", "Cambió de trabajo por motivos de salud."];
const PANTALLAS = ["Reconoce que daba mal ejemplo a sus hijos.", "Trabaja diseñando aplicaciones para móviles.", "Cree que las prohibiciones dan peor resultado que los acuerdos.", "Usa la tecnología para estar cerca de familiares lejanos.", "Ha vuelto a usar un teléfono sin internet.", "Considera que la escuela debería encargarse del problema."];
const STMT = (name: string) => `Escuche a ${name}. ¿Qué enunciado corresponde a lo que cuenta?`;

const auditiva4: Question[] = [
  pick(A4, 1, { audio: "En mi primer viaje a Italia me robaron el pasaporte en el metro de Roma. Estaba desesperada, porque volvía a España dos días después. Tuve que ir al consulado, hacer mil fotocopias y esperar horas, pero al final me dieron un documento provisional justo a tiempo." }, STMT("Rosa"), VIAJES, 0, "Paspor Rosa dicuri, jadi ia kehilangan dokumennya dan harus mengurus dokumen sementara."),
  pick(A4, 1, { audio: "Volvía de Londres cuando cancelaron todos los vuelos por la niebla. La compañía no nos ofreció hotel porque, según ellos, la culpa era del tiempo. Así que pasé la noche en un banco de la terminal, con la mochila como almohada. Al día siguiente me dolía todo el cuerpo." }, STMT("Óscar"), VIAJES, 3, "Óscar tidur di bangku terminal karena penerbangan dibatalkan dan maskapai tidak memberi hotel."),
  pick(A4, 1, { audio: "Iba por una carretera de Marruecos cuando se me averió el coche de alquiler. No hablo árabe y el móvil no tenía cobertura. Al cabo de media hora paró un señor con una furgoneta, me llevó a su casa, su mujer me dio de comer y su hijo me arregló el coche. Nunca lo olvidaré." }, STMT("Marta"), VIAJES, 2, "Seorang pria yang tidak ia kenal menolongnya, bahkan keluarganya memberi makan dan memperbaiki mobil."),
  pick(A4, 2, { audio: "Fui abogada durante quince años. Ganaba muy bien, pero el estrés me provocó problemas de corazón y el médico fue muy claro. O cambiaba de vida o lo pagaría caro. Hoy doy clases de yoga en un pueblo de Asturias y, curiosamente, mis ingresos son prácticamente los mismos." }, STMT("Gloria"), PROFESION, 5, "Gloria berganti profesi karena masalah jantung akibat stres. Penghasilannya hampir sama, jadi bukan «gana menos»."),
  pick(A4, 2, { audio: "Siempre me había gustado la carpintería. Los fines de semana hacía muebles para mi casa y para mis amigos. Cuando cerró la empresa de informática en la que trabajaba, pensé que era el momento. Monté un taller y hoy vivo de lo que antes era solo un pasatiempo." }, STMT("Iván"), PROFESION, 3, "Pertukangan kayu yang dulu hobi kini menjadi mata pencahariannya."),
  pick(A4, 2, { audio: "A los cuarenta años dejé mi puesto en un banco para trabajar en una organización de ayuda humanitaria. Mis padres pensaban que me había vuelto loca y mi marido tampoco lo veía nada claro. Tardaron meses en aceptarlo. Ahora, en cambio, son los primeros que presumen de mí delante de todo el mundo." }, STMT("Begoña"), PROFESION, 0, "Orang tua dan suaminya awalnya tidak mendukung, baru menerima setelah berbulan-bulan."),
  pick(A4, 3, { audio: "Durante años les pedí a mis hijos que dejaran el móvil durante la cena, hasta que una noche mi hija me preguntó por qué yo contestaba correos del trabajo mientras comíamos. No supe qué decirle. Tenía toda la razón, les exigía algo que yo mismo no era capaz de cumplir." }, STMT("Ramón"), PANTALLAS, 0, "Ramón sadar ia sendiri melanggar aturan yang ia tuntut dari anak-anaknya."),
  pick(A4, 3, { audio: "En casa probamos a prohibir las consolas entre semana y fue un desastre. Los niños jugaban a escondidas en casa de sus amigos y, cuando por fin podían jugar, no había quien los despegara de la pantalla. Ahora pactamos con ellos un horario y lo cumplen mucho mejor." }, STMT("Silvia"), PANTALLAS, 2, "Larangan gagal, sedangkan jadwal yang disepakati bersama berhasil: larangan lebih buruk daripada kesepakatan."),
  pick(A4, 3, { audio: "Hace seis meses cambié mi smartphone por un móvil de los de antes, de esos que solo sirven para llamar y mandar mensajes. Mis amigos se rieron de mí, y es verdad que a veces echo de menos el mapa cuando voy a un sitio nuevo. Pero leo mucho más y duermo mejor." }, STMT("Fernando"), PANTALLAS, 4, "Fernando kembali memakai ponsel jadul yang hanya untuk menelepon dan SMS."),
];

// ---------- Tarea 5: program radio ----------

const REFUGIOS =
  "Bienvenidos a «Ciudad Abierta». Hoy hablamos de los refugios climáticos, una idea que han puesto en marcha varias ciudades españolas para hacer frente a las olas de calor. Se trata de espacios públicos, como bibliotecas, museos o centros cívicos, que durante el verano se acondicionan para que cualquier persona pueda entrar a refrescarse sin tener que consumir nada ni dar explicaciones. Están pensados sobre todo para las personas mayores, las familias con niños pequeños y quienes viven en pisos mal aislados, donde por la noche la temperatura puede superar los treinta grados. Este verano, el ayuntamiento ha ampliado el horario de muchos de estos espacios hasta las diez de la noche y ha añadido varios parques con fuentes y zonas de sombra. Si quieren saber cuál es el refugio más cercano a su casa, pueden consultar el mapa de la web municipal o llamar al teléfono de atención ciudadana. Y un consejo de los médicos. No esperen a sentirse mal para buscar un lugar fresco.";

const JUEGOS =
  "En el programa de hoy hablamos de un fenómeno que pocos habrían imaginado hace veinte años, el éxito de los juegos de mesa. En plena era digital, las ventas no paran de crecer y en muchas ciudades han abierto cafeterías donde, por un par de euros, se puede pasar la tarde jugando con amigos. ¿Por qué? Los expertos señalan varias razones. La primera es la necesidad de desconectar de las pantallas. Después de pasar ocho horas delante del ordenador, mucha gente busca actividades que se hagan cara a cara. La segunda tiene que ver con la propia industria, que ha cambiado por completo. Ya no hablamos solo del parchís o del ajedrez, sino de miles de juegos nuevos cada año, algunos muy sofisticados, diseñados por autores que firman sus obras como si fueran novelistas. Y hay una tercera razón, quizá la menos conocida. Los juegos se utilizan cada vez más en contextos educativos y terapéuticos, por ejemplo, para trabajar la memoria con personas mayores o la gestión de las emociones con niños. Eso sí, los fabricantes reconocen un problema. Los juegos más complejos tienen unas instrucciones tan largas que muchos compradores los abandonan antes de la primera partida.";

const NOCEBO =
  "Y en nuestra sección de ciencia hablamos hoy del efecto nocebo, el hermano menos conocido del placebo. Todos hemos oído que una pastilla de azúcar puede aliviar un dolor si el paciente cree que se trata de un medicamento. Pues bien, el mecanismo funciona también en sentido contrario. Cuando esperamos que algo nos haga daño, a menudo acabamos sintiendo esos efectos negativos, aunque no exista ninguna causa física. En varios ensayos clínicos, una parte considerable de los pacientes que recibían una sustancia sin ningún principio activo abandonó el tratamiento por los efectos secundarios, los mismos, curiosamente, que figuraban en el prospecto del medicamento real. Esto plantea un dilema a los médicos. Por un lado, están obligados a informar de todos los riesgos. Por otro, saben que la manera de comunicarlos puede influir en lo que siente el paciente. No es lo mismo decir que el treinta por ciento de las personas sufre dolor de cabeza que explicar que el setenta por ciento lo tolera sin problemas. Los investigadores no proponen ocultar información, sino formar a los profesionales para que la transmitan sin provocar una alarma innecesaria. Si se hubiera prestado más atención a este fenómeno hace décadas, probablemente se habrían evitado muchos abandonos de tratamientos eficaces.";

const auditiva5: Question[] = [
  ...choose(A5, 1, { audio: REFUGIOS }, [
    ["¿Qué son los refugios climáticos?", ["Espacios públicos donde cualquiera puede protegerse del calor.", "Pisos con aire acondicionado para personas mayores.", "Cafeterías que ofrecen bebidas gratis en verano."], "Perpustakaan, museum, atau pusat warga yang bisa dimasuki siapa saja «sin tener que consumir nada»."],
    ["¿Qué novedad hay este verano?", ["Muchos refugios cierran más tarde.", "Los refugios abren también en invierno.", "Hay que pedir cita para entrar."], "Jam buka diperpanjang sampai pukul sepuluh malam dan ditambah beberapa taman."],
    ["¿Qué recomiendan los médicos?", ["Buscar un sitio fresco antes de encontrarse mal.", "Llamar al teléfono municipal en caso de urgencia.", "Evitar los parques durante el día."], "«No esperen a sentirse mal para buscar un lugar fresco». Telepon layanan warga hanya untuk mencari lokasi refugio."],
  ]),
  ...choose(A5, 2, { audio: JUEGOS }, [
    ["Según el programa, una de las razones del éxito de los juegos de mesa es…", ["el deseo de relacionarse sin pantallas.", "que son más baratos que los videojuegos.", "que ya no se venden juegos tradicionales."], "Setelah delapan jam di depan komputer, orang mencari kegiatan tatap muka. Harga tidak dibandingkan dengan video game."],
    ["¿Qué ha cambiado en la industria?", ["Cada año aparecen muchos juegos nuevos de autor.", "Los juegos se venden sobre todo por internet.", "Los novelistas han empezado a diseñar juegos."], "Ribuan permainan baru tiap tahun, dirancang oleh pembuat yang mencantumkan namanya «como si fueran novelistas» — perbandingan, bukan novelis sungguhan."],
    ["¿Qué problema reconocen los fabricantes?", ["Algunas reglas son tan largas que desaniman a los compradores.", "Las cafeterías de juegos son demasiado caras.", "Los juegos educativos no se venden bien."], "Instruksi permainan rumit begitu panjang sehingga banyak pembeli menyerah sebelum bermain pertama kali."],
  ]),
  ...choose(A5, 3, { audio: NOCEBO }, [
    ["¿En qué consiste el efecto nocebo, según el programa?", ["En sentir efectos negativos porque se esperan.", "En curarse gracias a una pastilla de azúcar.", "En sufrir los efectos secundarios de un medicamento real."], "Nocebo adalah kebalikan plasebo: kita merasakan efek buruk karena mengharapkannya, tanpa sebab fisik. Pil gula yang menyembuhkan adalah plasebo."],
    ["¿Qué ocurrió en algunos ensayos clínicos?", ["Pacientes que no tomaban ningún fármaco real dejaron el tratamiento.", "Los médicos ocultaron los efectos secundarios.", "El medicamento real no produjo efectos secundarios."], "Pasien yang menerima zat tanpa bahan aktif berhenti karena «efek samping» yang sama dengan di prospektus obat asli."],
    ["¿Qué proponen los investigadores?", ["Formar a los médicos para comunicar los riesgos de otra manera.", "No informar a los pacientes de los efectos menos frecuentes.", "Eliminar los prospectos de los medicamentos."], "«No proponen ocultar información, sino formar a los profesionales» agar menyampaikannya tanpa menimbulkan kecemasan."],
  ]),
];

// =====================================================================
// Expresión e interacción escritas
// =====================================================================

const SPELL = "Ejaan, aksen, dan tanda baca Spanyol (¿…?, ¡…!) benar.";

// ---------- Tarea 1: surat atau email menanggapi teks/audio (150–180 kata) ----------

const mail = (level: Lv, ctx: Ctx, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: E1,
  level,
  ...ctx,
  prompt: `${prompt} Escriba entre 150 y 180 palabras.`,
  minWords: 150,
  maxWords: 180,
  minutes: 40,
  checklist: [...points, "Salam pembuka dan penutup sesuai register (formal: Estimados señores / Atentamente; informal: Hola / Un abrazo).", `150–180 kata. ${SPELL}`],
  model,
});

const escritura1: Question[] = [
  mail(
    1,
    { audio: "Y terminamos con una noticia para los estudiantes de español. La Escuela Tormes, de Salamanca, abre la inscripción para sus cursos intensivos de verano. Los cursos duran entre dos y ocho semanas, con cuatro horas de clase al día, y se completan con actividades culturales por las tardes. Los alumnos pueden alojarse en una residencia o con una familia de la ciudad. Las plazas son limitadas, así que la escuela recomienda inscribirse antes del treinta de abril." },
    "Ha escuchado este anuncio en la radio. Escriba un correo a la escuela en el que: se presente y explique por qué quiere hacer el curso; indique su nivel y qué aspectos quiere mejorar; pregunte por el alojamiento con familias y por los precios; y pida información sobre las actividades culturales.",
    ["Perkenalan dan alasan dengan jelas (Me pongo en contacto con ustedes para…).", "Level dan kebutuhan (me falta práctica oral, necesito…).", "Pertanyaan sopan dengan condicional (¿Podrían decirme…?, me interesaría…).", "Penutup formal dengan Les agradecería que + imperfecto de subjuntivo."],
    "Estimados señores:\nMe llamo Dewi Lestari, tengo veintiséis años y trabajo como guía turística en Yogyakarta, Indonesia. Acabo de escuchar en la radio el anuncio de sus cursos intensivos de verano y me gustaría recibir más información.\nEstudio español desde hace tres años y creo que tengo un nivel B2, aunque me falta práctica oral. Cada vez recibo más turistas de España y de América Latina, así que necesito hablar con más fluidez y entender mejor los distintos acentos.\nMe interesaría un curso de cuatro semanas en julio. Preferiría alojarme con una familia, porque creo que es la mejor manera de practicar el idioma a diario. ¿Podrían decirme cuánto cuesta el curso con alojamiento y si las comidas están incluidas? También me gustaría saber qué actividades culturales organizan por las tardes y si tienen un coste adicional.\nLes agradecería que me respondieran lo antes posible, ya que las plazas son limitadas.\nAtentamente,\nDewi Lestari",
  ),
  mail(
    1,
    { passage: "¡Hola!\n¡Por fin me han aprobado las vacaciones! En agosto voy a pasar tres semanas en tu país y me encantaría verte. Todavía no tengo nada organizado: no sé qué lugares visitar, si es mejor moverse en tren o en avión, ni qué tiempo hará. ¿Me echas una mano? Y, si tienes unos días libres, ¿te vendrías conmigo a alguna parte?\nUn abrazo enorme,\nLorena" },
    "Responda al correo de Lorena: muestre su alegría por la visita, recomiéndele dos o tres lugares y explique por qué, aconséjele sobre el transporte y el tiempo, y dígale si podrá acompañarla.",
    ["Menunjukkan kegembiraan dengan register informal.", "Rekomendasi dengan te recomiendo que + subjuntivo dan yo que tú / yo iría…", "Saran transportasi dan cuaca dengan futuro (hará calor, lloverá).", "Menjawab ajakan dengan jelas."],
    "¡Hola, Lorena!\n¡Qué noticia tan buena! Tengo muchísimas ganas de verte y de enseñarte mi país.\nComo tienes tres semanas, te recomiendo que empieces por Yogyakarta. Allí podrás visitar los templos de Borobudur y Prambanan, que son impresionantes, sobre todo al amanecer. Después yo iría a Bali, pero no a las playas más turísticas del sur, sino a Ubud, que está rodeado de arrozales y tiene un ambiente muy tranquilo. Si te queda tiempo, no te pierdas la isla de Flores, desde donde podrás ir a ver los dragones de Komodo.\nPara las distancias largas es mejor el avión, porque los vuelos internos son baratos y las islas están lejos unas de otras. En Java, en cambio, el tren es cómodo y bastante puntual. En agosto es temporada seca, así que hará calor, pero apenas lloverá.\n¡Y claro que me apunto! Pediré unos días libres para acompañarte a Yogyakarta, que es mi ciudad natal.\nUn abrazo muy fuerte,\nRizky",
  ),
  mail(
    2,
    { audio: "El Ayuntamiento ha presentado esta mañana su proyecto para el solar de la antigua estación de autobuses. Donde hoy hay un pequeño parque con árboles y una zona de juegos infantiles, se construirá un aparcamiento de cuatrocientas plazas. Según el concejal de Movilidad, el aparcamiento solucionará la falta de plazas en el centro y atraerá clientes a los comercios. Las obras empezarán en otoño. Las asociaciones vecinales ya han pedido una reunión urgente con el alcalde." },
    "Ha escuchado esta noticia en la radio local. Escriba una carta al alcalde en la que: se presente como vecino del barrio; explique qué significa el parque para los vecinos; exprese su desacuerdo con el proyecto y argumente su postura; y proponga una alternativa.",
    ["Register formal yang konsisten (usted, Estimado señor alcalde).", "Argumen dengan contoh dan hipotesis (si desapareciera, tendrían que…).", "Mengakui argumen lawan lalu membantah (Entiendo que…, pero no creo que + subjuntivo).", "Usulan alternatif dengan le propongo que + subjuntivo."],
    "Estimado señor alcalde:\nMe dirijo a usted como vecino del barrio de la Estación, donde vivo desde hace ocho años. Ayer escuché en la radio que el Ayuntamiento piensa construir un aparcamiento en el solar de la antigua estación de autobuses, y quisiera expresarle mi total desacuerdo.\nEse pequeño parque es el único espacio verde del barrio. Cada tarde lo utilizan decenas de niños, y muchas personas mayores se sientan a la sombra de sus árboles, sobre todo en verano. Si desapareciera, tendrían que caminar más de veinte minutos para encontrar otro lugar parecido.\nEntiendo que en el centro faltan plazas de aparcamiento, pero no creo que la solución sea atraer más coches. Otras ciudades han demostrado que los comercios se benefician más de calles agradables para pasear que de grandes aparcamientos.\nPor eso, le propongo que se mejore el transporte público o que se construya un aparcamiento subterráneo que permita conservar el parque.\nLe agradecería que tuviera en cuenta la opinión de los vecinos.\nAtentamente,\nHendra Wijaya",
  ),
  mail(
    2,
    { passage: "LOS JÓVENES YA NO ESCRIBEN A MANO\nUn estudio realizado en varios institutos revela que los alumnos de secundaria escriben a mano menos de una hora a la semana fuera del aula. Muchos profesores se quejan de que la letra de sus estudiantes es cada vez más difícil de leer y de que cometen más faltas de ortografía. Algunos expertos proponen recuperar los ejercicios de caligrafía; otros consideran que es una batalla perdida y que lo importante es aprender a escribir bien con el teclado." },
    "Ha leído este artículo en una revista. Escriba una carta al director en la que: exprese su opinión sobre el tema; cuente su propia experiencia con la escritura a mano; valore las dos posturas de los expertos; y haga alguna propuesta.",
    ["Merujuk artikel di awal (He leído con interés el artículo…).", "Pengalaman pribadi dengan pretérito perfecto dan imperfecto.", "Menilai dua pendapat ahli secara seimbang (Entiendo a quienes…; sin embargo, no estoy de acuerdo con que + subjuntivo).", "Usulan dengan propondría que + imperfecto de subjuntivo."],
    "Señor director:\nHe leído con interés el artículo «Los jóvenes ya no escriben a mano» y me gustaría dar mi opinión, ya que soy profesora de primaria desde hace diez años.\nEn mi experiencia, el problema es real. Cada curso noto que a mis alumnos les cuesta más escribir con buena letra y que se cansan enseguida cuando tienen que copiar un texto largo. Yo misma, que antes escribía un diario cada noche, ahora apenas tomo notas a mano.\nEntiendo a quienes consideran que es una batalla perdida, porque en el trabajo casi todo se hace con el ordenador. Sin embargo, no estoy de acuerdo con que se abandone la escritura manual. Varios estudios indican que tomar apuntes a mano ayuda a recordar mejor. Por otro lado, tampoco creo que la solución sea volver a los aburridos cuadernos de caligrafía.\nPropondría, más bien, que los colegios combinaran ambas formas: a mano para pensar y organizar ideas, y con teclado para presentar los trabajos finales.\nAtentamente,\nLaras Pratiwi",
  ),
  mail(
    3,
    { audio: "La Asociación de Consumidores ha recibido en el último mes más de trescientas reclamaciones contra la academia online Lingua Rápida. Los afectados denuncian que la empresa prometía clases en directo con profesores nativos y un certificado oficial al terminar el curso. Sin embargo, según cuentan, las clases eran grabaciones antiguas y el certificado no tiene ninguna validez. La asociación recomienda a los afectados que reclamen por escrito a la empresa antes de acudir a los tribunales." },
    "Usted se matriculó en uno de los cursos de esta academia y ha escuchado la noticia en la radio. Escriba una carta de reclamación a la empresa en la que: explique cuándo y por qué se matriculó; describa lo que recibió en realidad; explique cómo le ha perjudicado; y exija una solución concreta.",
    ["Kronologi dengan indefinido dan imperfecto (me matriculé…, prometían…).", "Kontras janji dan kenyataan (sin embargo, en realidad).", "Akibat dengan kalimat kondisional lampau (si hubiera sabido…, me habría…).", "Tuntutan tegas dan formal (les exijo que + subjuntivo, en caso contrario…)."],
    "Estimados señores:\nMe dirijo a ustedes para presentar una reclamación formal. El pasado mes de marzo me matriculé en su curso intensivo de inglés avanzado, por el que pagué 450 euros. Lo elegí porque en su página web prometían clases en directo con profesores nativos y un certificado oficial.\nSin embargo, lo que recibí fue muy distinto. Las supuestas clases en directo eran grabaciones antiguas y nunca pude hacerle una pregunta a ningún profesor. Además, acabo de saber por la radio que el certificado no tiene ninguna validez oficial.\nEste engaño me ha perjudicado seriamente. Necesitaba el certificado para optar a un puesto en mi empresa y, si hubiera sabido la verdad, me habría matriculado a tiempo en otra academia. Ahora he perdido esa oportunidad.\nPor todo ello, les exijo que me devuelvan el importe íntegro del curso en un plazo de quince días. En caso contrario, acudiré a la Asociación de Consumidores y emprenderé las acciones legales oportunas.\nAtentamente,\nBayu Santoso",
  ),
  mail(
    3,
    { audio: "Periodista: Elvira, usted tiene ochenta y cuatro años y desde hace dos comparte su piso con una estudiante universitaria. ¿Cómo surgió la idea? Mujer: Cuando murió mi marido, la casa se me caía encima. Mi hija me habló de un programa de la universidad que busca alojamiento para estudiantes en casas de personas mayores. Ellos no pagan alquiler, solo una parte de los gastos, y a cambio me hacen compañía. Periodista: ¿Y qué tal la experiencia? Mujer: Al principio tenía mis dudas, no le voy a engañar. Pero Marta es como una nieta. Cenamos juntas, me ha enseñado a hacer videollamadas y yo le he enseñado a hacer croquetas. Lo único que pediría es que el programa diera más información a las familias, porque al principio la mía desconfiaba." },
    "Ha escuchado esta entrevista en un programa de radio que invita a los oyentes a escribir. Escriba un correo al programa en el que: diga qué le ha parecido la iniciativa; cuente alguna experiencia propia o cercana de convivencia entre generaciones; señale posibles ventajas y riesgos; y proponga cómo mejorar el programa.",
    ["Reaksi terhadap wawancara dengan merujuk isinya.", "Pengalaman pribadi atau budaya sendiri dengan berbagai pasado.", "Kelebihan dan risiko dengan penghubung (evidentemente, por eso, además).", "Usulan dengan propondría que / sería conveniente que + imperfecto de subjuntivo."],
    "Estimados amigos del programa:\nAcabo de escuchar la entrevista con Elvira y me ha emocionado muchísimo. Me parece una iniciativa estupenda, porque resuelve dos problemas a la vez: la soledad de muchas personas mayores y el alto precio del alquiler para los estudiantes.\nEn mi país, Indonesia, es muy común que varias generaciones vivan bajo el mismo techo. Yo crecí con mi abuela en casa y aprendí de ella a cocinar, a tener paciencia y a escuchar. Por eso, cuando vine a estudiar a España, me sorprendió ver a tantos ancianos viviendo solos.\nEvidentemente, la convivencia no siempre es fácil. Puede haber diferencias de horarios o de costumbres, y existe el riesgo de que el estudiante acabe haciendo de cuidador sin estar preparado.\nPor eso, propondría que la universidad organizara una entrevista previa con ambas partes y que se firmara un acuerdo con unas normas básicas. Además, coincido con Elvira en que sería conveniente informar bien a las familias desde el principio.\nUn saludo cordial,\nPutri Anggraini",
  ),
];

// ---------- Tarea 2: artikel opini atau laporan berdasarkan data (150–180 kata) ----------

const text2 = (level: Lv, prompt: string, table: string[][], points: string[], model: string): Question => ({
  type: "write",
  task: E2,
  level,
  table,
  prompt: `${prompt} Escriba entre 150 y 180 palabras.`,
  minWords: 150,
  maxWords: 180,
  minutes: 40,
  checklist: [...points, "Data dari tabel dikutip dengan tepat (la mitad, casi un tercio, se ha triplicado) dan ditafsirkan, bukan sekadar disalin.", "Paragraf jelas dengan penghubung (en primer lugar, sin embargo, por todo ello).", `150–180 kata. ${SPELL}`],
  model,
});

const escritura2: Question[] = [
  text2(
    1,
    "Usted escribe en el blog de su ciudad. En la tabla aparece cómo se desplazaban los habitantes al trabajo o al centro de estudios en 2015 y en 2024. Escriba un artículo en el que: presente los datos más importantes; explique las posibles causas de los cambios; compare la situación con la de su ciudad; y dé su opinión sobre el futuro.",
    [["Medio de transporte", "2015", "2024"], ["Coche particular", "52 %", "41 %"], ["Transporte público", "28 %", "31 %"], ["Bicicleta o patinete", "4 %", "12 %"], ["A pie", "16 %", "16 %"]],
    ["Judul artikel.", "Perubahan data dengan pretérito perfecto (ha bajado, se ha triplicado).", "Penyebab dengan se debe a / por eso.", "Perbandingan dengan kota sendiri dan prediksi dengan siempre que + subjuntivo."],
    "¿Estamos dejando el coche en casa?\nLos datos del último estudio sobre movilidad muestran un cambio importante en nuestra ciudad. En 2015, más de la mitad de los habitantes iba al trabajo o a clase en coche; hoy esa cifra ha bajado al 41 %. Al mismo tiempo, el uso de la bicicleta y del patinete se ha triplicado y el transporte público ha crecido ligeramente. Curiosamente, el porcentaje de personas que van a pie no ha cambiado.\nEn mi opinión, estos cambios se deben sobre todo a los nuevos carriles bici y al precio de la gasolina, que no ha dejado de subir. Además, muchos jóvenes ya no consideran el coche una necesidad.\nEn Bandung, mi ciudad natal, la situación es muy distinta: casi todo el mundo se mueve en moto y apenas hay carriles bici, por lo que los atascos son diarios.\nCreo que la tendencia continuará en los próximos años, siempre que el ayuntamiento siga invirtiendo en transporte público y en espacios seguros para los ciclistas.",
  ),
  text2(
    1,
    "La revista de su escuela de idiomas prepara un número sobre el ocio. En la tabla aparecen los resultados de una encuesta sobre el tiempo libre de los jóvenes españoles de 15 a 24 años. Escriba un artículo en el que: comente los datos más llamativos; compárelos con sus propios hábitos o con los de los jóvenes de su país; y dé su opinión con alguna recomendación.",
    [["Actividad", "Horas a la semana"], ["Redes sociales", "14"], ["Videojuegos", "7"], ["Quedar con amigos", "6"], ["Deporte", "4"], ["Lectura (no obligatoria)", "2"]],
    ["Judul artikel.", "Perbandingan data (con diferencia, por delante de, respectivamente).", "Kebiasaan sendiri atau negara sendiri.", "Rekomendasi dengan sería una buena idea que + imperfecto de subjuntivo."],
    "¿En qué gastan su tiempo libre los jóvenes?\nSegún una encuesta reciente, los jóvenes españoles de entre 15 y 24 años dedican catorce horas a la semana a las redes sociales, es decir, dos horas al día. Es, con diferencia, su actividad de ocio favorita, por delante de los videojuegos y de quedar con amigos. En cambio, el deporte y la lectura ocupan muy poco tiempo: cuatro y dos horas semanales, respectivamente.\nEstos datos no me sorprenden demasiado. En Indonesia la situación es muy parecida, e incluso diría que pasamos más tiempo con el móvil. Yo misma reconozco que, antes de dormir, puedo pasarme una hora viendo vídeos sin darme cuenta.\nLo que sí me preocupa es la poca importancia del deporte. A esa edad es fundamental moverse, no solo por la salud física, sino también por la mental.\nCreo que sería una buena idea que los institutos ofrecieran actividades deportivas gratuitas por las tardes y que los padres dieran ejemplo dejando el móvil a un lado de vez en cuando.",
  ),
  text2(
    2,
    "Como miembro de la asociación de usuarios de la biblioteca municipal, el ayuntamiento le ha pedido un informe sobre la evolución de sus servicios. Escriba un informe en el que: presente los datos de la tabla; explique las posibles causas de los cambios; valore la situación actual; y haga propuestas para el futuro.",
    [["Servicio", "2019", "2024"], ["Préstamo de libros en papel", "48.000", "36.000"], ["Préstamo de libros electrónicos", "2.000", "11.000"], ["Visitas a la sala de estudio", "20.000", "31.000"], ["Participantes en talleres y clubes de lectura", "1.500", "4.200"]],
    ["Format laporan: judul, tujuan, analisis, kesimpulan.", "Register impersonal dan objektif (se ha registrado, cabe destacar).", "Penafsiran data (no ha perdido usuarios, sino que…).", "Usulan dengan proponemos que + subjuntivo."],
    "Informe sobre el uso de la Biblioteca Municipal (2019–2024)\nEl objetivo de este informe es analizar cómo ha cambiado el uso de la biblioteca en los últimos cinco años.\nEn primer lugar, el préstamo de libros en papel ha bajado de 48.000 a 36.000, es decir, un 25 %. Sin embargo, el préstamo de libros electrónicos se ha multiplicado por más de cinco, y tanto la sala de estudio como los talleres han registrado un aumento notable; estos últimos casi han triplicado su número de participantes.\nEstos datos indican que la biblioteca no ha perdido usuarios, sino que estos la utilizan de otra manera. Muchos prefieren leer en el móvil o en la tableta, mientras que la biblioteca se ha convertido en un lugar de encuentro y de estudio.\nPor todo ello, consideramos que la situación es positiva, aunque plantea nuevas necesidades. Proponemos, en concreto, que se amplíe el horario de la sala de estudio en época de exámenes, que se aumente el catálogo digital y que se organicen más talleres para adultos.\nAsociación de Usuarios de la Biblioteca",
  ),
  text2(
    2,
    "Una escuela de idiomas ha encargado una encuesta a 1.000 adultos sobre por qué aprenden una lengua extranjera. Usted colabora en el blog de la escuela. Escriba un artículo de opinión en el que: presente los resultados; diga cuál de los motivos le parece más importante y por qué; explique sus propias razones para aprender español; y anime a los lectores con algún consejo.",
    [["Motivo principal", "Porcentaje"], ["Mejorar las oportunidades laborales", "41 %"], ["Viajar", "27 %"], ["Cultura y ocio (cine, música, libros)", "18 %"], ["Estudios", "9 %"], ["Razones familiares o de pareja", "5 %"]],
    ["Judul artikel.", "Menyajikan urutan data (le siguen, apenas alcanzan).", "Pendapat beralasan (me parece que…, en mi opinión…).", "Saran kepada pembaca dengan mi consejo es que + subjuntivo."],
    "¿Para qué aprendemos idiomas?\nSegún una encuesta realizada a mil adultos, el principal motivo para aprender una lengua extranjera es el trabajo: el 41 % lo hace para mejorar sus oportunidades laborales. Le siguen los viajes, con un 27 %, y la cultura y el ocio, con un 18 %. Los estudios y las razones familiares apenas alcanzan, entre los dos, el 14 %.\nNo me extraña que el trabajo ocupe el primer lugar, porque hoy en día muchas empresas exigen idiomas. Sin embargo, me parece que quien estudia solo por obligación suele abandonar pronto. En mi opinión, la motivación más duradera es la cultural: cuando una lengua te permite disfrutar de una canción o de una película, aprender deja de ser un esfuerzo.\nEn mi caso, empecé a estudiar español porque me enamoré de las novelas de García Márquez y quería leerlas en versión original.\nMi consejo es que busquéis algo que os apasione en ese idioma, ya sea una serie, un deporte o un cantante. Así nunca os faltarán ganas de seguir.",
  ),
  text2(
    3,
    "Un periódico digital invita a sus lectores a escribir sobre la pregunta «¿Estamos peor informados que antes?». En la tabla aparece cómo se informan los españoles según su edad (respuesta múltiple). Escriba un artículo de opinión en el que: analice los datos más significativos; exponga las ventajas y los riesgos de cada forma de informarse; dé su opinión razonada; y proponga alguna medida.",
    [["Fuente principal de noticias", "18–34 años", "35–54 años", "55 años o más"], ["Redes sociales", "62 %", "38 %", "15 %"], ["Prensa digital", "41 %", "47 %", "30 %"], ["Televisión", "21 %", "45 %", "68 %"], ["Radio", "9 %", "22 %", "35 %"], ["Prensa en papel", "4 %", "10 %", "27 %"]],
    ["Judul yang menarik dan menjawab pertanyaan.", "Membandingkan kelompok usia (mientras que, en cambio, por su parte).", "Kelebihan dan risiko yang seimbang.", "Pendapat dan usulan dengan propondría que + imperfecto de subjuntivo."],
    "¿Peor informados o informados de otra manera?\nLos datos de la encuesta muestran una clara brecha generacional. Mientras que el 62 % de los jóvenes de entre 18 y 34 años se informa a través de las redes sociales, solo el 15 % de los mayores de 55 lo hace. Entre los mayores, en cambio, domina la televisión (68 %). Curiosamente, la prensa digital es la única fuente que mantiene cifras parecidas en todas las edades.\nLas redes tienen la ventaja de la inmediatez, pero también un riesgo evidente: los algoritmos nos muestran lo que confirma nuestras ideas, y los bulos circulan tan rápido como las noticias verdaderas. La televisión y la prensa ofrecen más garantías, aunque no siempre son imparciales.\nEn mi opinión, no estamos peor informados, sino más expuestos al ruido. Quien sabe contrastar fuentes tiene hoy más información que nunca; quien no sabe hacerlo, está más indefenso que antes.\nPor eso, propondría que la educación mediática fuera obligatoria en los institutos. Distinguir una noticia de un bulo debería ser tan básico como saber leer.",
  ),
  text2(
    3,
    "La diputación provincial prepara un plan contra la despoblación y ha pedido a los vecinos de Villaseca, un pueblo del interior, que analicen su situación. Escriba un informe en el que: describa la evolución de la población según los datos de la tabla; explique las posibles causas y consecuencias; valore la situación actual; y proponga medidas concretas.",
    [["Año", "Habitantes", "Menores de 18 años", "Mayores de 65 años"], ["1980", "3.200", "900", "450"], ["2000", "2.100", "420", "600"], ["2024", "1.350", "150", "610"]],
    ["Format laporan dengan tujuan di awal.", "Menghitung dan menafsirkan perubahan (casi el 60 %, casi la mitad).", "Sebab-akibat (como consecuencia, de modo que, si no hay…, se cierra…).", "Usulan konkret dan kalimat kondisional lampau (si se hubieran aplicado…, sería…)."],
    "Informe sobre la evolución demográfica de Villaseca\nEste informe analiza la evolución de la población de Villaseca entre 1980 y 2024 para proponer medidas contra la despoblación.\nLos datos son preocupantes. En poco más de cuarenta años, el pueblo ha perdido casi el 60 % de sus habitantes. El descenso ha sido especialmente grave entre los menores de 18 años, que han pasado de 900 a solo 150. Por el contrario, el número de mayores de 65 ha aumentado, de modo que hoy casi la mitad de los vecinos está jubilada.\nLas causas principales son la falta de empleo, que obligó a los jóvenes a marcharse, y el cierre de servicios básicos. Como consecuencia, el pueblo ha entrado en un círculo vicioso: si no hay niños, se cierra la escuela, y si no hay escuela, ninguna familia joven se instala.\nPor todo ello, proponemos mejorar la conexión a internet para atraer a teletrabajadores, ofrecer viviendas municipales con alquileres reducidos y mantener abierta la escuela. Si estas medidas se hubieran aplicado hace veinte años, hoy la situación sería muy diferente.",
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

const VAL = { prepSeconds: 120, speakSeconds: 210 };
const FOTO = { prepSeconds: 60, speakSeconds: 150 };
const ENC = { prepSeconds: 30, speakSeconds: 150 };

// ---------- Tarea 1: valorar propuestas ----------

const VAL_ASK = (situation: string) =>
  `${situation} Lea las propuestas y hable sobre ellas durante 3–4 minutos: diga cuáles le parecen mejores y peores, por qué, qué inconvenientes tienen y si añadiría alguna. Después, converse con el examinador.`;
const VAL_CHECK = [
  "Membahas minimal empat usulan dengan kata-kata sendiri, tidak sekadar membaca ulang.",
  "Ungkapan penilaian (me parece acertado que / no estoy de acuerdo con que + subjuntivo).",
  "Syarat dan hipotesis (siempre que + subjuntivo; si se hiciera…, sería…).",
  "Usulan sendiri di akhir (yo añadiría…, propondría que…).",
];

const oral1: Question[] = [
  speak(O1, 1, VAL_ASK("En un edificio de vecinos hay problemas de convivencia: ruidos, basura en las zonas comunes y poca comunicación. En una reunión se han hecho estas propuestas."), VAL_CHECK,
    "De todas las propuestas, la que me parece más acertada es la de organizar una fiesta de vecinos. Creo que muchos problemas de convivencia surgen porque no nos conocemos: si sabes quién vive en el piso de arriba, es más fácil pedirle con amabilidad que baje la música. El grupo de mensajería también me parece útil, siempre que se use solo para asuntos del edificio, porque si no, acabaría lleno de mensajes innecesarios.\nEn cambio, no estoy de acuerdo con que se multe a los vecinos. Me parece una medida demasiado dura y podría crear todavía más tensión. Tampoco creo que los carteles sirvan de mucho: la gente ya conoce las normas, otra cosa es que las cumpla.\nLo del conserje estaría bien, pero es caro, y no sé si todos estarían dispuestos a pagarlo. Yo añadiría otra propuesta: nombrar a un responsable por planta que hable con los demás cuando haya un problema, antes de que la situación empeore.",
    VAL, { passage: "PROPUESTAS\n1. Crear un grupo de mensajería con todos los vecinos para comunicar los problemas.\n2. Prohibir hacer ruido a partir de las diez de la noche y multar a quien no cumpla.\n3. Contratar a un conserje que vigile las zonas comunes.\n4. Organizar una fiesta de vecinos dos veces al año para que la gente se conozca.\n5. Colocar carteles con las normas de la comunidad en el portal y en el ascensor." }),
  speak(O1, 1, VAL_ASK("El ayuntamiento quiere que más personas usen la bicicleta para moverse por la ciudad y ha recogido estas propuestas."), VAL_CHECK,
    "Para mí, la propuesta más importante es la primera: construir carriles bici separados del tráfico. Mucha gente no usa la bicicleta porque le da miedo circular entre coches y autobuses, y con razón. Si los carriles fueran seguros, estoy seguro de que se animarían muchas más personas.\nTambién me parece muy acertada la idea de los aparcamientos vigilados en las estaciones. Así se podría combinar la bici con el tren sin miedo a que te la robaran.\nEl alquiler a un euro al día está bien, aunque solo funcionaría si hubiera suficientes bicicletas por toda la ciudad. La ayuda de 200 euros, en cambio, no me convence tanto: es dinero público y quizá la aprovecharían personas que ya pensaban comprarse una.\nCon la que no estoy de acuerdo es con obligar a llevar seguro. Entiendo que se busca la seguridad, pero mucha gente dejaría la bici en casa. Yo añadiría cursos gratuitos para quienes no saben circular por la ciudad.",
    VAL, { passage: "PROPUESTAS\n1. Construir más carriles bici separados del tráfico.\n2. Ofrecer un servicio público de alquiler de bicicletas a un euro al día.\n3. Obligar a todos los ciclistas a llevar casco y un seguro.\n4. Instalar aparcamientos vigilados para bicicletas en las estaciones de tren y de metro.\n5. Dar una ayuda de 200 euros a quien compre una bicicleta para ir al trabajo." }),
  speak(O1, 2, VAL_ASK("Una cadena de supermercados quiere reducir el plástico que se utiliza en sus tiendas y ha pedido opinión a sus clientes sobre estas propuestas."), [...VAL_CHECK, "Kosakata lingkungan (envases, reciclar, a granel, recipientes)."],
    "La propuesta que me parece más eficaz es la del descuento para quienes traigan sus propios recipientes. Premiar a los clientes funciona mejor que castigarlos y, además, educa sin que nadie se sienta obligado. En la misma línea, las máquinas que devuelven dinero por las botellas me parecen una idea excelente; en algunos países europeos llevan años funcionando y el reciclaje es altísimo.\nVender la fruta a granel también estaría bien, siempre que el supermercado ofreciera bolsas de papel o de tela. En cambio, cobrar cincuenta céntimos por bolsa me parece excesivo. Entiendo el objetivo, pero perjudicaría sobre todo a quien compra de forma improvisada, al salir del trabajo.\nLa que menos me convence es la de cambiar todos los envases por papel o vidrio. Por un lado, encarecería los productos; por otro, el vidrio pesa más y su transporte también contamina. Yo propondría, más bien, que se eliminaran los envases innecesarios, como las bandejas de fruta ya pelada.",
    VAL, { passage: "PROPUESTAS\n1. Cobrar 50 céntimos por cada bolsa de plástico.\n2. Vender la fruta y la verdura solo a granel, sin envases.\n3. Hacer un descuento del 5 % a los clientes que traigan sus propios recipientes.\n4. Sustituir todos los envases de plástico por envases de papel o de vidrio, aunque los productos sean más caros.\n5. Instalar máquinas que devuelvan dinero por cada botella de plástico que se recicle." }),
  speak(O1, 2, VAL_ASK("Un instituto quiere que sus alumnos adolescentes lean más y ha recibido estas propuestas de profesores y familias."), [...VAL_CHECK, "Contoh dari pengalaman sendiri (Cuando yo estaba en el instituto…)."],
    "Creo que la mejor propuesta es la segunda: dejar que los alumnos elijan los libros. Yo odiaba leer en el instituto porque nos obligaban a leer clásicos que no entendíamos, y no descubrí el placer de la lectura hasta que empecé a escoger mis propios libros. Si los chicos pueden elegir algo que les interese, es mucho más probable que lo terminen.\nLa media hora de lectura libre también me parece muy positiva, siempre que sea de verdad libre y no se convierta en otra tarea con examen. Invitar a creadores de contenido es una idea original; puede que algunos profesores desconfíen, pero esos jóvenes hablan el mismo idioma que los alumnos.\nEn cambio, no me gusta nada lo de dar puntos extra. Si se lee para subir nota, la lectura se convierte en una obligación más, y además algunos harían trampa. Abrir la biblioteca por la tarde está bien, aunque dudo que muchos adolescentes fueran un sábado. Yo añadiría un club de lectura en el que los propios alumnos propusieran los libros.",
    VAL, { passage: "PROPUESTAS\n1. Dedicar cada día la primera media hora de clase a la lectura libre.\n2. Dejar que los alumnos elijan los libros obligatorios de una lista amplia.\n3. Invitar a escritores jóvenes y a creadores de contenido que hablan de libros en las redes sociales.\n4. Dar puntos extra en la nota final a quien lea más libros.\n5. Abrir la biblioteca del instituto también por las tardes y los fines de semana." }),
  speak(O1, 3, VAL_ASK("La soledad no deseada afecta cada vez a más personas mayores. Su ayuntamiento ha recibido estas propuestas para combatirla."), [...VAL_CHECK, "Nuansa penilaian (no basta con…, por muy… que + subjuntivo, no combate X, sino Y)."],
    "La soledad de las personas mayores es un problema complejo, así que ninguna propuesta lo resolvería por sí sola. Aun así, la que me parece más interesante es la de implicar a farmacéuticos, carteros y tenderos. Son quienes ven a los mayores casi a diario y, si alguien deja de bajar a comprar el pan, serían los primeros en notarlo. Eso sí, habría que formarlos para que supieran actuar sin invadir la intimidad de nadie.\nLas actividades con los colegios también me parecen muy valiosas, porque benefician a ambas partes: los niños aprenden de los mayores y estos se sienten útiles.\nLa teleasistencia es necesaria, pero no combate la soledad, sino el riesgo de que ocurra algo grave. Las llamadas de voluntarios están bien, aunque, por muy amables que sean, cinco minutos al día no compensan la falta de compañía real.\nLas viviendas compartidas serían ideales, pero son caras y tardarían años en construirse. Si tuviera que elegir, empezaría por las medidas más baratas y rápidas.",
    VAL, { passage: "PROPUESTAS\n1. Crear una red de voluntarios que llamen cada día por teléfono a las personas mayores que viven solas.\n2. Construir viviendas compartidas para mayores, con zonas comunes y actividades.\n3. Instalar en las casas un dispositivo de teleasistencia con botón de emergencia.\n4. Organizar actividades conjuntas entre los centros de mayores y los colegios del barrio.\n5. Pedir a farmacéuticos, carteros y tenderos que avisen a los servicios sociales si notan algo extraño." }),
  speak(O1, 3, VAL_ASK("Su ciudad recibe cada año a muchas familias inmigrantes y quiere mejorar su integración. Estas son las propuestas que se han presentado."), [...VAL_CHECK, "Menolak usulan dengan sopan tetapi tegas, lalu memberi alternatif (Sería más justo que…)."],
    "Para mí, la base de cualquier integración es el idioma, así que la primera propuesta me parece imprescindible. Además, es muy acertado que haya clases por la mañana y por la tarde, porque muchas personas trabajan con horarios complicados.\nLa idea de los vecinos mentores me encanta. Cuando llegué a España, una vecina me explicó cómo funcionaba el centro de salud y cómo empadronarme, y eso me ahorró semanas de angustia. Ningún folleto puede sustituir ese contacto humano.\nLa oficina con traductores es útil al principio, aunque habría que evitar que se convierta en una excusa para no aprender el idioma. La feria cultural da visibilidad a las comunidades, pero, si se queda en un evento al año, no cambia la vida cotidiana de nadie.\nCon la que estoy totalmente en desacuerdo es con exigir un B1 para recibir ayudas. Precisamente quienes más las necesitan son quienes menos tiempo tienen para estudiar. Sería más justo que se pidiera asistir a clase, no aprobar un examen.",
    VAL, { passage: "PROPUESTAS\n1. Ofrecer clases de español gratuitas en horario de mañana y de tarde.\n2. Crear un programa de «vecinos mentores» que acompañen a las familias recién llegadas durante sus primeros meses.\n3. Exigir un nivel B1 de español para poder acceder a las ayudas sociales.\n4. Organizar cada año una feria gastronómica y cultural con las comunidades de la ciudad.\n5. Abrir una oficina con traductores para ayudar con los trámites administrativos." }),
];

// ---------- Tarea 2: describir y comentar una situación (fotografía) ----------

const FOTO_ASK = "Imagine la situación que muestra la fotografía y hable de ella durante 2–3 minutos: quiénes son las personas, dónde están, qué relación tienen, qué ha pasado antes, qué piensan o sienten y cómo cree que terminará la situación. Después, responda a las preguntas del examinador.";
const FOTO_CHECK = [
  "Deskripsi orang, tempat, dan suasana (en primer plano, al fondo, parece que…).",
  "Dugaan dengan futuro/condicional de probabilidad (estarán esperando, habrá pasado algo) dan puede que + subjuntivo.",
  "Apa yang terjadi sebelumnya dan bagaimana situasi akan berakhir.",
  "Menjawab pertanyaan lanjutan dengan pengalaman sendiri.",
];
const scene = (photo: string, questions: string[]) => ({ passage: `FOTOGRAFÍA\n${photo}\n\nPREGUNTAS DEL EXAMINADOR\n${questions.map((q) => `- ${q}`).join("\n")}` });

const oral2: Question[] = [
  speak(O2, 1, FOTO_ASK, FOTO_CHECK,
    "En la foto se ve la sala de llegadas de un aeropuerto. En primer plano, una mujer de unos sesenta años abraza muy fuerte a un chico joven con una mochila enorme. Me imagino que es su madre y que el chico vuelve a casa después de pasar mucho tiempo fuera, quizá un año de estudios en el extranjero. Detrás hay un hombre, seguramente el padre, con un cartel hecho a mano y un ramo de flores. Puede que el cartel diga algo como «Bienvenido a casa».\nLa madre parece emocionadísima; estará llorando de alegría. El chico, en cambio, parece un poco avergonzado, porque hay mucha gente mirando. Me imagino que los padres habrán llegado al aeropuerto mucho antes de la hora, con nervios.\nCreo que ahora irán todos a casa, donde les esperará una comida especial con los platos favoritos del chico, y él les contará sus aventuras durante horas.",
    FOTO, scene("En la sala de llegadas de un aeropuerto, una mujer de unos sesenta años abraza con fuerza a un joven que lleva una mochila grande. Detrás, un hombre sostiene un cartel escrito a mano y un ramo de flores.", ["¿Ha vivido alguna vez un reencuentro así?", "¿Prefiere que lo vayan a buscar al aeropuerto o volver solo a casa?", "¿Cree que, con las videollamadas, hoy se echa menos de menos a la familia?"])),
  speak(O2, 1, FOTO_ASK, FOTO_CHECK,
    "La foto está hecha en una feria de empleo, en un pabellón enorme lleno de puestos de empresas. En primer plano hay una chica joven, de unos veintidós años, que lleva una carpeta en la mano. Seguramente acaba de terminar la carrera y está buscando su primer trabajo. Está hablando con un hombre trajeado que estará trabajando en recursos humanos.\nLa chica sonríe, pero creo que está nerviosa, porque aprieta la carpeta con fuerza. Puede que lleve toda la mañana repartiendo currículos y que este sea el puesto que más le interesa. Al fondo hay muchos jóvenes haciendo cola, así que la competencia debe de ser grande.\nMe imagino que el hombre le pedirá su currículo y le dirá que la llamarán. Ojalá la llamen de verdad y la inviten a una entrevista la semana que viene.",
    FOTO, scene("En un gran pabellón con muchos puestos, una chica joven con una carpeta en la mano habla con un hombre trajeado que está detrás de un mostrador con el logotipo de una empresa. Alrededor, muchos jóvenes hacen cola.", ["¿Ha estado alguna vez en una feria de empleo o en una entrevista de trabajo?", "¿Qué es lo más difícil de buscar el primer empleo?", "¿Qué consejos le daría a alguien antes de su primera entrevista?"])),
  speak(O2, 2, FOTO_ASK, [...FOTO_CHECK, "Menebak dialog atau pikiran tokoh dengan estilo indirecto (le estará diciendo que…)."],
    "En la imagen se ve un coche parado en el arcén de una carretera de montaña. Dentro hay una familia: un hombre al volante, una mujer a su lado y dos niños en el asiento de atrás. Parece que se han perdido. El hombre mira el móvil con cara de preocupación; seguramente el GPS habrá dejado de funcionar porque no hay cobertura. La mujer, en cambio, ha desplegado un mapa de papel y le estará diciendo que ella ya le había advertido de que no se fiara tanto del móvil.\nLos niños parecen aburridísimos. Probablemente llevan horas en el coche y no paran de preguntar cuándo van a llegar.\nCreo que al final le harán caso al mapa, o pararán en el primer pueblo para preguntar a alguien. Y, aunque ahora estén un poco enfadados, dentro de unos años esta será una de las anécdotas que más les hará reír.",
    FOTO, scene("Dentro de un coche parado en el arcén de una carretera de montaña, un hombre mira el móvil con cara de preocupación mientras la mujer que está a su lado señala un mapa de papel desplegado. En el asiento de atrás, dos niños parecen aburridos.", ["¿Se ha perdido alguna vez durante un viaje? ¿Qué pasó?", "¿Confía siempre en el GPS?", "¿Prefiere organizar sus viajes con todo planificado o improvisar?"])),
  speak(O2, 2, FOTO_ASK, [...FOTO_CHECK, "Kosakata sekolah dan alam (huerto, plantar, al aire libre)."],
    "La foto muestra el patio de un colegio donde un grupo de niños de unos diez años está trabajando en un huerto. Llevan guantes y botas de goma, así que la actividad estaría preparada desde hace días. Están plantando lechugas y una maestra les explica algo señalando una planta; quizá les está enseñando cómo hay que regarla o cuánto tarda en crecer.\nLos niños parecen muy concentrados, aunque al fondo hay uno que está completamente manchado de barro y se ríe a carcajadas. Me imagino que se habrá caído o que habrá estado jugando con la tierra en lugar de plantar.\nCreo que es una clase de ciencias al aire libre. Dentro de unas semanas, cuando las lechugas hayan crecido, los niños las recogerán y puede que incluso preparen una ensalada en el comedor del colegio.",
    FOTO, scene("En el patio de un colegio, un grupo de niños de unos diez años, con guantes y botas, planta lechugas en un pequeño huerto. Una maestra les explica algo junto a una planta y, al fondo, un niño completamente manchado de barro se ríe.", ["¿Qué recuerda de las actividades al aire libre en su colegio?", "¿Cree que los niños de ciudad tienen poco contacto con la naturaleza?", "¿Qué asignatura o actividad añadiría a la escuela actual?"])),
  speak(O2, 3, FOTO_ASK, [...FOTO_CHECK, "Menafsirkan bahasa tubuh dan ketegangan (parece molesto, como si…, se nota que…)."],
    "La escena tiene lugar en una sala de reuniones de una empresa. Una mujer de pie señala un gráfico en una pantalla en el que una línea baja claramente, así que debe de estar presentando unos resultados malos, quizá las ventas del último trimestre. Sentados a la mesa hay cinco compañeros. Uno se tapa la cara con las manos, como si no pudiera creer lo que ve; puede que su departamento sea el responsable. Una compañera toma notas, muy profesional, y un hombre mayor, que seguramente es el director, tiene los brazos cruzados y un gesto muy serio.\nMe imagino que la mujer habrá preparado la presentación durante días y que sabe que la reunión será tensa. Aun así, parece tranquila.\nCreo que, después de explicar los datos, propondrá un plan para mejorar la situación. Si el director lo aprueba, la reunión terminará mejor de lo que empezó; si no, habrá cambios importantes en el equipo.",
    FOTO, scene("En una sala de reuniones, una mujer de pie señala en una pantalla un gráfico en el que una línea baja claramente. Sentados a la mesa, cinco compañeros la escuchan: uno se tapa la cara con las manos, otra toma notas y un hombre mayor tiene los brazos cruzados con gesto serio.", ["¿Cómo se deberían comunicar las malas noticias en el trabajo?", "¿Ha tenido que dar o recibir alguna mala noticia en el trabajo o en los estudios?", "¿Qué cualidades necesita un buen jefe en los momentos de crisis?"])),
  speak(O2, 3, FOTO_ASK, [...FOTO_CHECK, "Mengungkapkan sikap dan menimbang dua sisi (por un lado…, por otro…)."],
    "En la fotografía se ve una plaza donde se han reunido decenas de vecinos de todas las edades. Sostienen pancartas delante de un edificio antiguo cubierto de andamios. Me imagino que protestan porque quieren derribar el edificio, quizá un antiguo mercado o un teatro muy querido en el barrio, para construir viviendas de lujo o un hotel.\nUna mujer de mediana edad habla por un megáfono; debe de ser la presidenta de la asociación de vecinos. Algunos transeúntes se paran a mirar con curiosidad y un policía observa desde una esquina, pero el ambiente parece pacífico.\nSupongo que los vecinos llevarán meses intentando hablar con el ayuntamiento sin éxito, y por eso han decidido salir a la calle. Creo que la protesta terminará con la lectura de un manifiesto y una recogida de firmas. No sé si conseguirán salvar el edificio, pero al menos habrán logrado que los medios hablen del tema.",
    FOTO, scene("En una plaza, decenas de vecinos de todas las edades sostienen pancartas delante de un edificio antiguo cubierto de andamios. Una mujer habla por un megáfono, algunos transeúntes se detienen a mirar y un policía observa desde una esquina.", ["¿Ha participado alguna vez en una protesta o en una asociación de vecinos?", "¿Cree que este tipo de acciones sirven para cambiar las cosas?", "¿Qué problema de su barrio o de su ciudad le gustaría solucionar?"])),
];

// ---------- Tarea 3: conversar sobre los datos de una encuesta ----------

const ENC_ASK = "Comente los resultados de esta encuesta con el examinador durante 2–3 minutos: ¿coinciden con lo que usted respondería? ¿Qué datos le llaman más la atención y por qué? ¿Cree que en su país los resultados serían parecidos?";
const ENC_CHECK = [
  "Membandingkan data dengan jawaban sendiri (coincido con…, a diferencia de la mayoría…).",
  "Menyebut angka dengan tepat (la mitad, casi un tercio, solo el 8 %).",
  "Reaksi + subjuntivo (me sorprende que…, es lógico que…, no me extraña que…).",
  "Perbandingan dengan negara sendiri disertai alasan.",
];

const oral3: Question[] = [
  speak(O3, 1, ENC_ASK, ENC_CHECK,
    "Yo habría elegido el buen ambiente con los compañeros, así que coincido con una cuarta parte de los encuestados. Pasamos muchas horas en el trabajo y, si el ambiente es malo, da igual cuánto ganes. Aun así, entiendo que el sueldo esté en primer lugar, porque con lo caro que está todo, es lógico que la gente piense primero en el dinero.\nLo que más me sorprende es que solo el 8 % valore las posibilidades de ascenso. Quizá la gente ya no espera hacer carrera en una sola empresa, como hacían nuestros padres.\nEn Indonesia creo que la estabilidad tendría un porcentaje mucho más alto. Para muchas familias, tener un puesto fijo, sobre todo de funcionario, sigue siendo el sueño, aunque el sueldo no sea muy alto.",
    ENC, { passage: "ENCUESTA: ¿Qué es lo que más valora en un trabajo?\n- Un buen sueldo: 34 %\n- El buen ambiente con los compañeros: 25 %\n- Un horario flexible: 18 %\n- La estabilidad: 15 %\n- Las posibilidades de ascenso: 8 %" }),
  speak(O3, 1, ENC_ASK, ENC_CHECK,
    "No me sorprende que la playa sea la opción favorita; en España hay costas preciosas y el verano es muy caluroso. Yo, sin embargo, estaría en el grupo del turismo cultural. Cuando viajo, me gusta visitar museos, pasear por los cascos antiguos y probar la comida local. Tumbarme en la playa todo el día me aburre un poco.\nMe llama la atención que el 12 % prefiera quedarse en casa o ir a su pueblo. Supongo que es por motivos económicos, aunque también puede ser por la familia: muchos españoles tienen una casa en el pueblo de sus abuelos.\nEn mi país creo que los resultados serían diferentes. Mucha gente aprovecha las vacaciones, sobre todo después del Ramadán, para volver a su pueblo y visitar a la familia, así que esa opción tendría un porcentaje mucho más alto.",
    ENC, { passage: "ENCUESTA: ¿Cómo prefiere pasar sus vacaciones?\n- En la playa: 38 %\n- Haciendo turismo cultural en ciudades: 24 %\n- En la naturaleza o en la montaña: 19 %\n- En casa o en su pueblo: 12 %\n- Haciendo viajes de aventura: 7 %" }),
  speak(O3, 2, ENC_ASK, [...ENC_CHECK, "Menarik kesimpulan dari dua tabel sekaligus."],
    "Yo estaría en el grupo mayoritario: compro por internet una o dos veces al mes, sobre todo libros y cosas para el móvil. La ropa, en cambio, prefiero comprarla en tienda, porque nunca sé qué talla me va a quedar bien. Por eso me sorprende un poco que sea lo que más se compra en línea; supongo que, como las devoluciones suelen ser gratis, a la gente no le importa probar.\nTambién me llama la atención que el 18 % compre varias veces por semana. Me parece muchísimo, y me pregunto si de verdad necesitan todo lo que compran o si es más bien un hábito.\nEn Indonesia, las compras por internet han crecido muchísimo en los últimos años, sobre todo a través de aplicaciones. Creo que allí la comida estaría mucho más arriba, porque pedir comida a domicilio es baratísimo y muy habitual.",
    ENC, { passage: "ENCUESTA: Las compras por internet\n¿Con qué frecuencia compra por internet?\n- Varias veces por semana: 18 %\n- Una vez por semana: 27 %\n- Una o dos veces al mes: 33 %\n- Casi nunca: 15 %\n- Nunca: 7 %\n¿Qué es lo que más compra?\n- Ropa y calzado: 46 %\n- Electrónica: 31 %\n- Comida: 12 %\n- Otros: 11 %" }),
  speak(O3, 2, ENC_ASK, [...ENC_CHECK, "Mengakui kebiasaan sendiri dengan jujur (reconozco que…, debería… pero…)."],
    "Coincido con la mayoría en lo de separar la basura: en mi casa lo hacemos desde hace años y ya es una costumbre. También intento usar menos plástico, aunque reconozco que no siempre lo consigo.\nLo que me parece interesante es la diferencia entre los gestos fáciles y los difíciles. Casi el 80 % recicla, pero solo el 8 % evita viajar en avión. Es lógico: reciclar no cuesta nada, mientras que renunciar a un viaje supone un sacrificio. Yo tampoco lo hago, la verdad; vivo lejos de mi familia y, si no tomara el avión, no podría verla.\nEn mi país creo que el porcentaje de reciclaje sería más bajo, porque en muchas ciudades todavía no hay contenedores separados. En cambio, mucha gente come poca carne por costumbre o por precio, no por motivos ecológicos.",
    ENC, { passage: "ENCUESTA: ¿Qué hace usted para cuidar el medio ambiente? (respuesta múltiple)\n- Separo la basura para reciclar: 78 %\n- Intento reducir el consumo de plástico: 54 %\n- Uso el transporte público o la bicicleta: 41 %\n- Como menos carne: 19 %\n- Evito viajar en avión: 8 %" }),
  speak(O3, 3, ENC_ASK, [...ENC_CHECK, "Menimbang pendapat dengan nuansa (no es que + subjuntivo, sino que…; depende de…)."],
    "Yo estaría entre quienes las usan de vez en cuando, por ejemplo, para traducir un correo o para que me explique algo de gramática. Lo que me parece más significativo es que más de la mitad de los encuestados las use, pero que la mayoría confíe poco o nada en ellas. Parece una contradicción, aunque no lo es tanto: no es que la gente no se fíe, sino que sabe que pueden equivocarse y revisa lo que le dicen.\nMe preocupa un poco ese 9 % que confía totalmente. Si alguien toma decisiones de salud o de dinero basándose solo en lo que le dice una máquina, puede tener problemas.\nEn Indonesia supongo que los resultados serían parecidos entre los jóvenes de las ciudades, pero en las zonas rurales el porcentaje de personas que nunca las han usado sería mucho más alto.",
    ENC, { passage: "ENCUESTA: La inteligencia artificial en la vida diaria\n¿Usa herramientas de inteligencia artificial?\n- A diario: 22 %\n- De vez en cuando: 35 %\n- Las he probado, pero no las uso: 21 %\n- Nunca las he usado: 22 %\n¿Confía en la información que le ofrecen?\n- Totalmente: 9 %\n- Bastante: 38 %\n- Poco: 39 %\n- Nada: 14 %" }),
  speak(O3, 3, ENC_ASK, [...ENC_CHECK, "Hipotesis masa depan dengan condicional (si pudiera elegir, viviría…)."],
    "Si pudiera elegir, dentro de diez años viviría en una ciudad mediana, así que coincido con el grupo más numeroso. Me parece la opción más equilibrada: tienes servicios, cultura y trabajo, pero sin el estrés ni los precios de una gran ciudad.\nMe sorprende que más de una cuarta parte quiera vivir en un pueblo, porque al mismo tiempo los pueblos se están quedando vacíos. Quizá mucha gente lo desea, pero no se atreve a dar el paso por miedo a no encontrar trabajo.\nEl dato del precio no me extraña nada: con lo que han subido los alquileres, es lógico que sea lo primero que se mira. Lo triste es que solo el 12 % piense en las zonas verdes.\nEn mi país pasaría algo parecido con el precio, pero creo que muy poca gente querría irse a un pueblo, porque las oportunidades se concentran en las grandes ciudades.",
    ENC, { passage: "ENCUESTA: La vivienda del futuro\n¿Dónde le gustaría vivir dentro de diez años?\n- En una ciudad mediana: 31 %\n- En una gran ciudad: 28 %\n- En un pueblo: 26 %\n- En otro país: 15 %\n¿Qué es lo más importante al elegir una vivienda?\n- El precio: 61 %\n- La cercanía al trabajo: 17 %\n- Las zonas verdes cercanas: 12 %\n- El tamaño: 10 %" }),
];

export const deleB2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectura1, ...lectura2, ...lectura3, ...lectura4,
    ...auditiva1, ...auditiva2, ...auditiva3, ...auditiva4, ...auditiva5,
    ...escritura1, ...escritura2,
    ...oral1, ...oral2, ...oral3,
  ],
  taskGroups: [
    { name: "Comprensión de lectura", tasks: [L1, L2, L3, L4] },
    { name: "Comprensión auditiva", tasks: [A1, A2, A3, A4, A5] },
    { name: "Expresión e interacción escritas", tasks: [E1, E2] },
    { name: "Expresión e interacción orales", tasks: [O1, O2, O3] },
    // Bukan prueba resmi DELE B2, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Gramática y léxico (latihan dasar)", tasks: ["Gramática", "Léxico", "Conectores"] },
  ],
  taskAlias: {
    "Comprensión de lectura": L1,
    "Comprensión de lectura: huecos": L4,
    "Texto con huecos": L4,
    "Comprensión auditiva": A1,
    "Tarea 1: carta": E1,
    "Tarea 2: artículo de opinión": E2,
    "Tarea 1: valorar propuestas": O1,
  },
};
