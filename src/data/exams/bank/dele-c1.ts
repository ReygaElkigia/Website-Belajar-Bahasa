import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal DELE C1: 9 soal per tarea objektif (3 per tahap), 6 soal per tarea
 * menulis, dan 6 soal per tarea lisan, bertahap dari Dasar ke Mahir (semuanya
 * tetap level C1). Semua soal ditulis tim Tutur meniru jenis tugas resmi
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

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Pilihan ganda dengan urutan opsi tetap (huruf teks, daftar fragmen). */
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
// Comprensión de lectura y uso de la lengua
// =====================================================================

// ---------- Tarea 1: teks informatif/normatif panjang, pilihan ganda ----------

const CERTAMEN =
  "BASES DEL III CERTAMEN DE MICRORRELATOS «PALABRAS EN EL ANDÉN»\n\n1. Participantes. Podrán participar todas las personas mayores de dieciséis años, con independencia de su nacionalidad o lugar de residencia, siempre que los textos estén escritos en español. Quedan excluidos los trabajadores de la empresa organizadora y sus familiares directos.\n2. Obras. Cada participante podrá presentar un máximo de dos microrrelatos, de tema libre, que no superen las cien palabras, título excluido. Las obras deberán ser inéditas y no haber sido premiadas en ningún otro certamen.\n3. Presentación. Los textos se enviarán a través del formulario de la página web entre el 1 de febrero y el 31 de marzo. No se admitirán obras enviadas por correo postal ni por correo electrónico.\n4. Premios. Se concederá un primer premio de 1.000 euros y dos accésits de 300 euros. Además, los veinte mejores microrrelatos se expondrán durante un año en los vagones del tren de cercanías. El jurado podrá declarar desierto cualquiera de los premios si considera que las obras no alcanzan la calidad suficiente.\n5. Derechos. Los autores conservarán la propiedad intelectual de sus textos, pero ceden a la organización el derecho a reproducirlos en la exposición y en una antología, sin percibir por ello remuneración adicional.\n6. Aceptación. La participación en el certamen implica la aceptación íntegra de estas bases.";

const LA_NAVE =
  "NORMAS DE USO DEL ESPACIO DE TRABAJO COMPARTIDO «LA NAVE»\n\nLa Nave es un espacio municipal destinado a personas emprendedoras, trabajadores autónomos y pequeñas asociaciones del municipio. Su uso se rige por las siguientes normas.\nAcceso. Para acceder será imprescindible estar empadronado en el municipio y haber firmado el documento de compromiso. El carné de usuario es personal e intransferible; su préstamo a terceros supondrá la retirada inmediata del mismo.\nReserva de puestos. Los puestos de trabajo se asignarán por orden de solicitud, por periodos renovables de tres meses. Quienes no utilicen su puesto durante más de diez días hábiles seguidos sin causa justificada perderán el derecho a renovarlo.\nSalas de reuniones. Las dos salas podrán reservarse con un máximo de una semana de antelación y por un tiempo no superior a dos horas diarias por usuario. Si una reserva no se cancela con al menos veinticuatro horas de antelación, el usuario no podrá volver a reservar sala durante el mes siguiente.\nConvivencia. Las llamadas telefónicas deberán realizarse en las cabinas habilitadas, y no en la zona de trabajo común. Se permite consumir bebidas en los puestos, pero las comidas se realizarán exclusivamente en la cocina.\nActividades. Los usuarios se comprometen a participar al menos en una de las actividades formativas trimestrales y a compartir su experiencia con el resto de la comunidad. La Nave podrá difundir, previo consentimiento, los proyectos que se desarrollen en ella.";

const SEGURO =
  "SEGURO DE ANULACIÓN DE VIAJE «VIAJA TRANQUILO». CONDICIONES GENERALES (EXTRACTO)\n\nArtículo 1. Objeto del seguro. La aseguradora reembolsará los gastos de anulación que el asegurado deba abonar al proveedor del viaje, siempre que la cancelación se produzca por alguna de las causas previstas en el artículo 2 y se comunique dentro de las setenta y dos horas siguientes a que se conozca dicha causa. Las comunicaciones fuera de plazo darán lugar a una reducción proporcional de la indemnización, salvo fuerza mayor debidamente acreditada.\nArtículo 2. Causas cubiertas. a) Enfermedad grave, accidente o fallecimiento del asegurado o de un familiar de primer grado. b) Despido laboral del asegurado, siempre que no se trate de un despido disciplinario ni de la finalización de un contrato temporal. c) Citación judicial recibida con posterioridad a la contratación del seguro. d) Daños graves en la vivienda habitual que hagan imprescindible la presencia del asegurado.\nArtículo 3. Exclusiones. Quedan excluidas las cancelaciones debidas a enfermedades preexistentes que hubieran requerido hospitalización en los treinta días anteriores a la contratación, así como las motivadas por el simple cambio de opinión del asegurado o por la falta de la documentación necesaria para viajar, como el pasaporte o el visado.\nArtículo 4. Límite. La indemnización no podrá superar en ningún caso el capital asegurado indicado en el certificado, con independencia del importe total del viaje.";

const lectura1: Question[] = [
  ...choose(L1, 1, { passage: CERTAMEN }, [
    ["Según las bases, ¿quién NO puede participar en el certamen?", ["Un familiar directo de un empleado de la empresa organizadora.", "Una persona de diecisiete años que vive en el extranjero.", "Un autor que escribe habitualmente en otra lengua."], "Pasal 1 mengecualikan pegawai penyelenggara «y sus familiares directos». Usia 17 tahun dan tinggal di luar negeri boleh; penulis berbahasa lain juga boleh asal teksnya berbahasa Spanyol."],
    ["En cuanto a las obras, las bases establecen que…", ["el título no cuenta para el límite de palabras.", "deben tratar sobre los viajes en tren.", "pueden haber recibido premios en otros concursos si son inéditas."], "«Que no superen las cien palabras, título excluido». Temanya bebas (tema libre), dan karya tidak boleh pernah menang di lomba lain."],
    ["¿Qué ocurrirá con los textos seleccionados?", ["Podrán publicarse en un libro sin que sus autores cobren más por ello.", "Pasarán a ser propiedad de la organización.", "Todos recibirán un premio en metálico."], "Pasal 5: penulis tetap memegang hak cipta, tetapi mengizinkan teksnya dimuat dalam antologi «sin percibir por ello remuneración adicional». Hadiah uang hanya untuk tiga karya."],
  ]),
  ...choose(L1, 2, { passage: LA_NAVE }, [
    ["¿Qué le ocurrirá a un usuario que preste su carné a un amigo?", ["Se le retirará el carné.", "Tendrá que pagar una multa.", "No podrá reservar sala durante un mes."], "«Su préstamo a terceros supondrá la retirada inmediata del mismo» — del mismo = kartu itu. Larangan memesan ruang sebulan adalah sanksi untuk pembatalan yang terlambat."],
    ["Según las normas, un usuario pierde el derecho a renovar su puesto si…", ["deja de acudir más de diez días hábiles seguidos sin justificarlo.", "no cancela una reserva de sala con veinticuatro horas de antelación.", "no participa en todas las actividades formativas."], "Hak perpanjangan hilang jika meja tidak dipakai lebih dari sepuluh hari kerja berturut-turut tanpa alasan. Kegiatan wajib hanya minimal satu per triwulan, bukan semuanya."],
    ["En La Nave está permitido…", ["tomar un café en el propio puesto de trabajo.", "almorzar en la zona de trabajo común si no se molesta a nadie.", "hablar por teléfono en el puesto si la llamada es breve."], "Minuman boleh di meja kerja; makanan hanya di dapur dan telepon hanya di bilik khusus, tanpa pengecualian."],
  ]),
  ...choose(L1, 3, { passage: SEGURO }, [
    ["Si el asegurado comunica la causa de la cancelación cinco días después de conocerla…", ["recibirá una indemnización menor, salvo que demuestre que no pudo avisar antes.", "perderá automáticamente cualquier derecho a indemnización.", "recibirá la indemnización completa si la causa está cubierta."], "Batasnya 72 jam; jika terlambat, ganti rugi dikurangi secara proporsional «salvo fuerza mayor debidamente acreditada». Hak tidak hilang seluruhnya."],
    ["¿Cuál de estas situaciones daría derecho a la indemnización?", ["Al asegurado lo despiden por el cierre de su empresa una semana antes del viaje.", "Al asegurado se le termina un contrato temporal y prefiere ahorrar el dinero del viaje.", "El asegurado no consigue a tiempo el visado para el país de destino."], "PHK karena perusahaan tutup bukan despido disciplinario, jadi ditanggung. Kontrak sementara yang berakhir dan visa yang tidak keluar justru dikecualikan."],
    ["Según el artículo 3, una enfermedad que el asegurado ya tenía antes de contratar el seguro…", ["solo queda excluida si exigió hospitalización en los treinta días previos a la contratación.", "nunca está cubierta por el seguro.", "está cubierta siempre que afecte al asegurado y no a un familiar."], "Pengecualian hanya untuk penyakit lama yang «hubieran requerido hospitalización en los treinta días anteriores». Pasal ini tidak membedakan tertanggung dan keluarganya."],
  ]),
];

// ---------- Tarea 2: teks dengan paragraf/fragmen yang dihilangkan ----------

const CIENCIA =
  "CIENTÍFICOS SIN BATA\n\nCada primavera, miles de voluntarios recorren parques, playas y caminos rurales con una libreta o una aplicación en el móvil para contar aves, mariposas o plantas invasoras. No son biólogos profesionales, sino maestros, jubilados, estudiantes o simples aficionados a la naturaleza. (1) ______\nLa idea no es nueva. Ya en el siglo XIX, los naturalistas se apoyaban en redes de corresponsales repartidos por todo el territorio que les enviaban por carta sus observaciones. (2) ______ Hoy basta con hacer una foto y subirla a una plataforma para que un especialista la valide en cuestión de horas.\nLos proyectos de ciencia ciudadana tienen, sin embargo, sus limitaciones. Los voluntarios tienden a observar en los lugares más accesibles y en los días de buen tiempo, lo que puede distorsionar los resultados. (3) ______ Aun así, la mayoría de los investigadores coincide en que los beneficios superan con creces los inconvenientes, entre otras cosas porque los participantes acaban convertidos en defensores de su entorno.";
const CIENCIA_FR = [
  "Por esa razón, la mayoría de los proyectos ha dejado de aceptar voluntarios sin formación universitaria.",
  "Sin su trabajo, muchos estudios sobre la biodiversidad serían sencillamente imposibles, porque ningún equipo de investigación podría cubrir un territorio tan amplio.",
  "Las aplicaciones móviles, en cambio, todavía no permiten identificar especies a partir de fotografías.",
  "Por eso, los científicos aplican métodos estadísticos que corrigen estos sesgos antes de publicar sus conclusiones.",
  "La diferencia es que entonces los datos tardaban meses en llegar y su fiabilidad era difícil de comprobar.",
];

const CALOR =
  "LO QUE LA ARQUITECTURA TRADICIONAL SABÍA DEL CALOR\n\nEn los pueblos del sur de la península, las casas encaladas, los muros gruesos y los patios interiores no eran una cuestión de estética. (1) ______ Durante siglos, sin electricidad ni aire acondicionado, los constructores fueron perfeccionando soluciones que hoy los arquitectos estudian con renovado interés.\nEl patio es quizá el ejemplo más elocuente. Por la noche, el aire fresco desciende y se acumula en él; durante el día, los toldos y las plantas lo protegen del sol, de modo que funciona como una reserva de frescor para las habitaciones que lo rodean. (2) ______\nSería ingenuo, no obstante, pensar que basta con copiar el pasado. Las viviendas actuales son más altas, se construyen con otros materiales y deben cumplir normas de eficiencia energética que antes no existían. (3) ______ Lo interesante no es reproducir el patio andaluz en un bloque de doce plantas, sino entender el principio que lo hacía funcionar.";
const CALOR_FR = [
  "Además, la mayor parte de la población vive hoy en ciudades densas, donde cada metro cuadrado tiene un precio elevado.",
  "Sin embargo, los muros gruesos dejaban pasar el calor con mucha más rapidez que los finos.",
  "Eran respuestas precisas a un clima en el que los veranos podían resultar insoportables.",
  "Por este motivo, los patios se cubrían por completo con cristal durante el verano.",
  "A ello contribuye el agua de fuentes y macetas, cuya evaporación refresca el ambiente unos grados más.",
];

const ANGLICISMOS =
  "¿INVASIÓN O MESTIZAJE? EL DEBATE SOBRE LOS ANGLICISMOS\n\nPocas cuestiones lingüísticas despiertan tantas pasiones como el uso de palabras inglesas en español. Para unos, expresiones como «hacer un brainstorming» o «recibir feedback» son síntomas de una colonización cultural que empobrece el idioma. (1) ______\nLos lingüistas suelen adoptar una posición más matizada. Recuerdan que el español se ha nutrido a lo largo de su historia de palabras procedentes del árabe, del francés o de las lenguas indígenas americanas, y que nadie siente hoy como extranjeras «almohada», «chaqueta» o «chocolate». (2) ______ Lo que distingue a un préstamo útil de uno superfluo no es su origen, sino si llena un vacío o simplemente desplaza a una palabra que ya cumplía su función.\nDesde esta perspectiva, el problema no estaría tanto en la lengua como en el uso que hacemos de ella. (3) ______ Quien dice «feedback» en una reunión rara vez lo hace porque desconozca «opinión» o «valoración»; lo hace, a menudo, porque el término inglés parece conferir un aire de modernidad y competencia profesional que la palabra española, por alguna razón, no transmite.";
const ANGLICISMOS_FR = [
  "Muchos anglicismos no responden a una necesidad comunicativa, sino a una cuestión de prestigio.",
  "Por eso, la mayoría de los lingüistas propone prohibir los anglicismos en los medios de comunicación.",
  "Para otros, en cambio, son la prueba de que la lengua está viva y se adapta a una realidad globalizada.",
  "De hecho, el árabe apenas dejó huella en el vocabulario español.",
  "Todas ellas fueron en su día préstamos, y es probable que más de un hablante de la época las mirara con recelo.",
  "En cambio, las palabras de origen francés nunca llegaron a integrarse del todo.",
];

const FRAG = (n: number) => `¿Qué fragmento va en el hueco (${n})? Hay fragmentos que no corresponden a ningún hueco.`;

const lectura2: Question[] = [
  pick(L2, 1, { passage: CIENCIA }, FRAG(1), CIENCIA_FR, 1, "Setelah menjelaskan siapa para relawan, fragmen ini menunjukkan pentingnya kerja mereka. Fragmen tentang menolak relawan tanpa gelar bertentangan dengan isi teks."),
  pick(L2, 1, { passage: CIENCIA }, FRAG(2), CIENCIA_FR, 4, "«Entonces» merujuk ke abad XIX (surat-menyurat), lalu dikontraskan dengan «Hoy basta con hacer una foto». Fragmen tentang aplikasi tidak punya pasangan kontras untuk «en cambio» dan tidak menyiapkan perbandingan «entonces… / Hoy…»."),
  pick(L2, 1, { passage: CIENCIA }, FRAG(3), CIENCIA_FR, 3, "«Estos sesgos» merujuk pada distorsi karena relawan hanya mengamati di tempat mudah dan saat cuaca baik; «Aun así» lalu menutup bagian keterbatasan."),
  pick(L2, 2, { passage: CALOR }, FRAG(1), CALOR_FR, 2, "Setelah «no eran una cuestión de estética», fragmen ini menjelaskan fungsi sebenarnya: jawaban atas iklim yang sangat panas."),
  pick(L2, 2, { passage: CALOR }, FRAG(2), CALOR_FR, 4, "«A ello» merujuk pada fungsi patio sebagai cadangan kesejukan; air yang menguap menambah efek itu. Patio yang ditutup kaca justru bertentangan dengan teks."),
  pick(L2, 2, { passage: CALOR }, FRAG(3), CALOR_FR, 0, "«Además» menambah alasan lain mengapa masa lalu tidak bisa disalin begitu saja (bangunan tinggi, material, norma, lalu kota padat). Fragmen tentang dinding tebal yang cepat panas salah secara isi."),
  pick(L2, 3, { passage: ANGLICISMOS }, FRAG(1), ANGLICISMOS_FR, 2, "«Para unos…» menuntut pasangan «Para otros, en cambio…» untuk melengkapi dua kubu perdebatan. Fragmen tentang gengsi baru cocok di hueco (3), sebagai penjelasan «el uso que hacemos de ella»."),
  pick(L2, 3, { passage: ANGLICISMOS }, FRAG(2), ANGLICISMOS_FR, 4, "«Todas ellas» merujuk ke almohada, chaqueta, chocolate: dulu juga kata pinjaman. Fragmen tentang bahasa Arab dan Prancis bertentangan dengan contoh dalam teks (almohada dari Arab, chaqueta dari Prancis)."),
  pick(L2, 3, { passage: ANGLICISMOS }, FRAG(3), ANGLICISMOS_FR, 0, "Fragmen ini menjelaskan «el uso que hacemos de ella»: anglisisme dipakai demi gengsi, lalu dicontohkan dengan «feedback». Usulan melarang anglisisme bertentangan dengan sikap ahli bahasa yang «más matizada»."),
];

// ---------- Tarea 3: teks panjang (artikel, esai, sastra), pilihan ganda ----------

const RELEER =
  "EL PLACER DE RELEER\n\nVivimos obsesionados con la novedad. Las listas de libros más vendidos se renuevan cada semana, las redes sociales nos recuerdan constantemente los títulos que «todo el mundo está leyendo» y muchos lectores llevan la cuenta de los libros que terminan al año como si se tratara de una competición. En este contexto, volver a un libro que ya conocemos puede parecer una pérdida de tiempo. ¿Para qué releer, si quedan tantas obras por descubrir?\nQuienes defienden la relectura responden que un libro nunca se lee dos veces de la misma manera, porque el lector ya no es el mismo. La novela que a los dieciocho años nos pareció una historia de aventuras puede revelarse, a los cuarenta, como una reflexión amarga sobre el paso del tiempo. No ha cambiado el texto, sino la experiencia que llevamos con nosotros al abrirlo.\nHay, además, un placer específico en conocer el final. Liberados de la intriga, prestamos atención a lo que en la primera lectura pasamos por alto: la construcción de una frase, una pista escondida en el primer capítulo, el modo en que un personaje secundario anticipa el desenlace. Algunos profesores de literatura sostienen incluso que solo en la segunda lectura se empieza a leer de verdad.\nNada de esto significa que haya que renunciar a lo nuevo. Se trata, más bien, de desconfiar de la prisa. Un lector que alterna novedades y relecturas no lee menos, sino de otra manera: menos pendiente de acumular títulos y más atento a lo que cada libro le hace pensar.";

const FOTOS =
  "FOTOGRAFIAR PARA OLVIDAR\n\nBasta con asistir a un concierto o visitar un museo para comprobarlo: buena parte del público contempla el espectáculo a través de la pantalla del móvil. Nunca habíamos hecho tantas fotografías y, sin embargo, cabe preguntarse si recordamos mejor lo que vivimos o si, por el contrario, hemos delegado la memoria en el dispositivo.\nAlgunos experimentos de psicología apuntan en la segunda dirección. En uno de ellos, se pidió a un grupo de visitantes de un museo que fotografiara determinadas obras y que se limitara a observar otras. Al día siguiente, los participantes recordaban peor los detalles de las obras fotografiadas. Los investigadores lo atribuyeron a una especie de descarga cognitiva: al saber que la imagen queda guardada, el cerebro se permite no retenerla. Curiosamente, cuando se les pedía que ampliaran con el zoom un detalle concreto, el efecto desaparecía en esa parte de la obra, como si el gesto de encuadrar obligara a mirar con atención.\nConviene, de todos modos, no extraer conclusiones apresuradas. Otros trabajos sugieren que las fotos, revisadas más tarde, funcionan como poderosos detonantes de recuerdos que de otro modo se habrían perdido. El problema no sería, por tanto, hacer fotografías, sino acumularlas sin volver nunca a ellas: miles de imágenes que nadie mira y que, en lugar de ayudar a recordar, sustituyen el acto de recordar.\nTal vez la cuestión de fondo sea otra. Fotografiarlo todo responde a menudo al deseo de demostrar que hemos estado allí, más que al de conservar lo vivido. Y una experiencia pensada para ser compartida corre el riesgo de vivirse a medias: atentos al encuadre, nos perdemos aquello que pretendíamos guardar.";

const REGRESO =
  "Cuando el autobús me dejó en la plaza, tardé unos segundos en reconocerla. No es que hubiera cambiado mucho —la fuente seguía en el centro, con su caño torcido, y el casino conservaba el mismo toldo verde, ahora descolorido—, sino que todo parecía haber encogido, como si alguien hubiera reconstruido el pueblo a escala para un museo. Durante treinta años lo había recordado inmenso: la cuesta de la iglesia era una montaña y la tienda de la señora Remedios, un almacén inagotable. Ahora la cuesta apenas me cortó la respiración y la tienda era una persiana bajada con un cartel de «Se vende» escrito a mano.\nHabía vuelto para firmar la venta de la casa de mis abuelos. Mi hermana llevaba meses insistiendo en que no tenía sentido conservarla, en que nadie iba a vivir allí y en que el tejado no aguantaría otro invierno. Tenía razón, desde luego; ella siempre tenía razón en las cosas prácticas. Yo había dicho que sí por teléfono con una facilidad que ahora me avergonzaba.\nEl notario no llegaba hasta las doce, así que entré en la casa con la llave que mi abuela escondía bajo una maceta y que, contra toda lógica, seguía allí. Olía a cerrado y a membrillo. En la cocina, sobre el aparador, encontré un calendario de 1994 abierto por el mes de octubre, el mes en que ella se fue a vivir con mi madre a la ciudad. Nadie lo había tocado. Me senté en la silla de enea donde ella pelaba las patatas y, sin pensarlo, empecé a calcular cuánto costaría arreglar el tejado.\nA las doce menos cinco sonó el móvil. Era mi hermana, para asegurarse de que todo iba bien. Le dije que el notario se retrasaba. No le dije que yo también.";

const lectura3: Question[] = [
  ...choose(L3, 1, { passage: RELEER }, [
    ["Según el autor, ¿por qué puede parecer inútil releer hoy en día?", ["Porque se valora sobre todo la cantidad de libros nuevos que se leen.", "Porque los libros actuales son peores que los antiguos.", "Porque las redes sociales desaconsejan la relectura."], "Daftar buku terlaris, media sosial, dan pembaca yang menghitung buku «como si se tratara de una competición»: yang dihargai adalah kebaruan dan jumlah."],
    ["Con el ejemplo de la novela leída a distintas edades, el autor quiere mostrar que…", ["el lector cambia, aunque el texto siga siendo el mismo.", "las novelas de aventuras envejecen mal.", "a los cuarenta años se comprende peor la literatura juvenil."], "«No ha cambiado el texto, sino la experiencia que llevamos con nosotros»: yang berubah adalah pembacanya."],
    ["¿Qué conclusión propone el autor?", ["Combinar novedades y relecturas, sin obsesionarse con la cantidad.", "Dejar de leer novedades durante un tiempo.", "Releer solo los libros que se estudiaron en el colegio."], "«Nada de esto significa que haya que renunciar a lo nuevo»; pembaca yang menyelang-nyeling tidak membaca lebih sedikit, hanya «menos pendiente de acumular títulos»."],
  ]),
  ...choose(L3, 2, { passage: FOTOS }, [
    ["En el experimento del museo, ¿qué ocurría cuando los participantes ampliaban un detalle con el zoom?", ["Su recuerdo de ese detalle no empeoraba.", "Olvidaban el resto de la obra con más rapidez.", "Recordaban mejor las obras que solo habían observado."], "«El efecto desaparecía en esa parte de la obra»: detail yang di-zoom tetap diingat. Teks tidak menyebut bagian lain jadi lebih cepat dilupakan."],
    ["Según el texto, las fotografías pueden ayudar a la memoria si…", ["se vuelven a mirar más tarde.", "se hacen muy pocas en cada visita.", "se comparten inmediatamente con otras personas."], "Foto yang «revisadas más tarde» memicu ingatan; masalahnya adalah menumpuk foto tanpa pernah melihatnya lagi. Jumlah foto per kunjungan tidak dibahas."],
    ["¿Qué idea plantea el autor en el último párrafo?", ["Que a veces fotografiamos más para demostrar que para recordar.", "Que compartir las fotos en redes mejora nuestra memoria.", "Que deberían prohibirse las fotos en los conciertos."], "Memotret semuanya sering lahir dari keinginan «demostrar que hemos estado allí, más que… conservar lo vivido». Penulis tidak mengusulkan larangan."],
  ]),
  ...choose(L3, 3, { passage: REGRESO }, [
    ["¿Por qué le cuesta al narrador reconocer la plaza?", ["Porque la recordaba más grande de lo que es.", "Porque han derribado la fuente y el casino.", "Porque nunca había estado en ella de niño."], "«No es que hubiera cambiado mucho… sino que todo parecía haber encogido». Air mancur dan kasino masih ada."],
    ["¿Qué actitud muestra el narrador hacia la venta de la casa?", ["Admite que es razonable, pero le avergüenza haber aceptado tan deprisa.", "Piensa que su hermana lo ha engañado.", "Está convencido de que es lo mejor y quiere terminar cuanto antes."], "«Tenía razón, desde luego», tetapi ia malu karena menyetujuinya «con una facilidad que ahora me avergonzaba». Ia bahkan mulai menghitung biaya memperbaiki atap."],
    ["¿Qué sugiere la última frase del texto?", ["Que el narrador duda si firmar la venta.", "Que el narrador va a llegar tarde a la notaría por el tráfico.", "Que el narrador ya ha decidido mudarse al pueblo."], "«No le dije que yo también [me retrasaba]»: ia sendiri menunda, karena ragu menjual rumah itu. Keputusan pindah tidak disebut, hanya keraguan."],
  ]),
];

// ---------- Tarea 4: beberapa teks pendek, teks mana yang menyatakan apa ----------

const PODCASTS =
  "PODCASTS PARA ESTE OTOÑO\n\nA. «Hilo de voz»\nCada episodio reconstruye la historia de una canción popular, desde su composición hasta las versiones más inesperadas. La presentadora, cantante de formación, interpreta fragmentos en directo, lo que convierte cada capítulo en un pequeño concierto. Ideal para escuchar sin prisa.\n\nB. «Pequeñas causas»\nDos periodistas investigan errores judiciales cometidos hace décadas y entrevistan a los implicados. El trabajo de documentación es impecable, aunque algunos episodios superan las dos horas y exigen paciencia por parte del oyente.\n\nC. «La sobremesa»\nTres amigos charlan cada semana sobre la actualidad con mucho humor y poca preparación. Tiene momentos brillantes, pero también bromas internas que solo entienden ellos. Mejor en pequeñas dosis.\n\nD. «Raíces»\nUn lingüista explica el origen de palabras cotidianas en episodios de apenas diez minutos. Pensado al principio para un público escolar, ha acabado conquistando a oyentes de todas las edades. Perfecto para el trayecto al trabajo.\n\nE. «Mapas del silencio»\nGrabaciones de paisajes sonoros —un bosque al amanecer, un mercado de pescado, una estación vacía— sin ningún comentario. Quien busque información saldrá decepcionado; quien busque calma encontrará aquí un refugio.\n\nF. «Cuentas claras»\nUna economista responde a las dudas que envían los oyentes sobre ahorro, alquileres o impuestos. Evita los tecnicismos y nunca recomienda productos concretos, algo de agradecer en un terreno donde abundan los intereses comerciales.";
const PODCASTS_OPTS = ["A. Hilo de voz", "B. Pequeñas causas", "C. La sobremesa", "D. Raíces", "E. Mapas del silencio", "F. Cuentas claras"];

const ERRORES =
  "EL ERROR QUE ME HIZO MEJOR PROFESIONAL\n\nA. LUCÍA, arquitecta\nEn mi primer proyecto diseñé una escuela preciosa sin hablar con los maestros. Al inaugurarla descubrimos que las aulas eran demasiado luminosas para proyectar nada. Desde entonces, antes de dibujar una línea, paso días escuchando a quienes van a usar el edificio.\n\nB. ÉRIC, cocinero\nAbrí mi restaurante convencido de que una carta larga atraería a más clientes. Lo único que conseguí fue desperdiciar comida y volver loco al equipo. Cerré a los dos años. En mi segundo local ofrezco seis platos, y funciona.\n\nC. MARINA, traductora\nDurante años acepté todos los encargos por miedo a quedarme sin trabajo, incluso los de temas que no dominaba. Una reclamación de un cliente, más que justificada, me obligó a especializarme. Hoy rechazo trabajos y, paradójicamente, gano más.\n\nD. ANDRÉS, profesor de secundaria\nMi error fue creer que un buen profesor es el que nunca duda. Ocultaba a mis alumnos que no sabía algo. El día que reconocí delante de la clase que desconocía una respuesta y la buscamos juntos, la relación con ellos cambió por completo.\n\nE. TERESA, enfermera\nPor querer ser rápida, una noche no comprobé dos veces la dosis de un medicamento. Por suerte, una compañera detectó el error a tiempo. Aquel susto me enseñó que la prisa es el peor enemigo de mi profesión.\n\nF. JULIO, periodista\nPubliqué una noticia basándome en una sola fuente, que resultó ser falsa. Tuve que rectificar públicamente y estuve a punto de perder el trabajo. Ahora no doy nada por cierto hasta haberlo contrastado con, al menos, dos personas independientes.";
const ERRORES_OPTS = ["A. Lucía", "B. Éric", "C. Marina", "D. Andrés", "E. Teresa", "F. Julio"];

const TURISMO =
  "¿HAY QUE PONER LÍMITES AL TURISMO? SEIS VOCES\n\nA. Geógrafa urbana\nEl debate suele plantearse en términos de cantidad, pero el problema es la concentración. El mismo número de visitantes repartidos por toda la ciudad y a lo largo del año apenas se notaría. Antes que cerrar puertas, habría que diseñar itinerarios que desvíen los flujos de los cuatro o cinco puntos saturados.\n\nB. Presidente de una asociación hotelera\nSe culpa al turismo de males que tienen otras causas. Si los alquileres suben, no es solo por los pisos turísticos, sino por la falta de vivienda pública durante décadas. Limitar la llegada de visitantes sería castigar a un sector que da empleo a miles de familias.\n\nC. Vecina del casco antiguo\nYo no estoy en contra de los turistas; mis padres tuvieron una pensión toda la vida. Lo que ha cambiado es que el barrio ha dejado de ser un lugar para vivir. Ya no hay ferretería ni panadería, solo tiendas de recuerdos. Cuando se vaya la última familia, ¿qué vendrán a ver?\n\nD. Economista\nLas tasas turísticas son útiles siempre que lo recaudado revierta en los barrios afectados. Si se destinan a promocionar la ciudad en el extranjero, como ocurre a menudo, el remedio agrava la enfermedad.\n\nE. Responsable de un museo\nNosotros optamos por un sistema de reserva con hora. Al principio hubo quejas, pero hoy los visitantes disfrutan más y el personal trabaja mejor. Eso sí, no creo que lo que funciona en un museo pueda trasladarse sin más a una ciudad entera.\n\nF. Sociólogo\nHablamos de los turistas como si fueran otros, pero casi todos lo somos varias veces al año. Cualquier medida que se adopte será más fácil de aceptar si empezamos por reconocer esa contradicción.";
const TURISMO_OPTS = ["A. Geógrafa", "B. Hotelero", "C. Vecina", "D. Economista", "E. Museo", "F. Sociólogo"];

const WHICH = (s: string) => `¿Qué texto dice esto? «${s}»`;

const lectura4: Question[] = [
  pick(L4, 1, { passage: PODCASTS }, WHICH("Algunos de sus episodios son especialmente largos."), PODCASTS_OPTS, 1, "«Algunos episodios superan las dos horas y exigen paciencia». «Raíces» justru hanya sepuluh menit."),
  pick(L4, 1, { passage: PODCASTS }, WHICH("Al principio se dirigía a un público más joven."), PODCASTS_OPTS, 3, "«Pensado al principio para un público escolar» lalu disukai semua usia."),
  pick(L4, 1, { passage: PODCASTS }, WHICH("No incluye ninguna explicación hablada."), PODCASTS_OPTS, 4, "Hanya rekaman lanskap suara «sin ningún comentario». Podcast lain semuanya berisi obrolan atau penjelasan."),
  pick(L4, 2, { passage: ERRORES }, WHICH("Su error no llegó a tener consecuencias gracias a otra persona."), ERRORES_OPTS, 4, "Rekan Teresa «detectó el error a tiempo». Kesalahan Julio sempat dipublikasikan dan berakibat."),
  pick(L4, 2, { passage: ERRORES }, WHICH("Admitir lo que no sabía mejoró su relación con los demás."), ERRORES_OPTS, 3, "Andrés mengaku di depan kelas tidak tahu jawabannya, dan «la relación con ellos cambió por completo»."),
  pick(L4, 2, { passage: ERRORES }, WHICH("Tuvo que cerrar su negocio a causa de su error."), ERRORES_OPTS, 1, "Éric: «Cerré a los dos años». Marina tidak menutup usaha, ia justru menyaring pekerjaan."),
  pick(L4, 3, { passage: TURISMO }, WHICH("Advierte de que una medida puede producir el efecto contrario al deseado."), TURISMO_OPTS, 3, "Jika pajak turis dipakai untuk promosi, «el remedio agrava la enfermedad» — obatnya memperparah penyakit."),
  pick(L4, 3, { passage: TURISMO }, WHICH("Duda de que una solución que funciona a pequeña escala sirva para toda la ciudad."), TURISMO_OPTS, 4, "Pengelola museum: reservasi berjam berhasil di museum, tetapi ia ragu bisa diterapkan «sin más a una ciudad entera»."),
  pick(L4, 3, { passage: TURISMO }, WHICH("Considera que lo decisivo no es cuántos turistas llegan, sino cómo se reparten."), TURISMO_OPTS, 0, "Ahli geografi: «el problema es la concentración», bukan jumlah. Pengusaha hotel menyalahkan kebijakan perumahan, bukan sebaran turis."),
];

// ---------- Tarea 5: teks rumpang (tata bahasa dan kosakata dalam konteks) ----------

const GAP_ASK = "Elija la opción correcta para cada hueco.";

const lectura5: Question[] = [
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Querida Elena:\nTe escribo para contarte que por fin he encontrado un piso que [0] todo lo que buscaba: luminoso, tranquilo y cerca del trabajo. [1] el alquiler es algo más alto de lo que pensaba, creo que merece la pena. En cuanto [2] la mudanza, te invito a cenar para que lo [3].",
    gaps: [["reúne", "reúna", "reuniera", "reunirá"], ["Aunque", "Pese", "A pesar", "Por más"], ["termine", "termino", "terminaré", "terminaría"], ["veas", "ves", "verás", "vieras"]],
    explain: "Antecedennya sudah ditemukan (un piso concreto) → umumnya indicativo (reúne). «Pese» dan «A pesar» butuh «a que / de que», «Por más» butuh «que». En cuanto + masa depan → subjuntivo (termine). Para que + subjuntivo; induk kalimat presente → presente de subjuntivo (veas).",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Estimados usuarios:\nNos complace comunicarles que, a partir del próximo mes, la biblioteca ampliará su horario. [0] esta medida, las salas de estudio permanecerán abiertas hasta la medianoche. Les rogamos que [1] las normas de convivencia y que no [2] objetos personales en los puestos durante las pausas. Para cualquier consulta, pueden dirigirse [3] cualquiera de nuestros bibliotecarios.",
    gaps: [["Gracias a", "Debido a que", "A fin de", "En lugar de"], ["respeten", "respetan", "respetarán", "respetarían"], ["dejen", "dejan", "dejarán", "dejarían"], ["a", "en", "de", "sobre"]],
    explain: "Gracias a + frasa nomina (sebab positif); «debido a que» harus diikuti klausa. Rogar que (permintaan) + subjuntivo: respeten, dejen. Dirigirse a alguien = menghubungi seseorang.",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Mi abuelo, [0] trabajó como marinero durante cuarenta años, sigue levantándose al amanecer. Dice que lleva tanto tiempo [1] con el sol que ya no sabría dormir hasta tarde. Cuando le pregunto si echa de menos el mar, se queda callado un rato y luego me contesta que no hay día en que no [2] en él.",
    gaps: [["quien", "cuyo", "donde", "cual"], ["levantándose", "levantarse", "levantado", "a levantarse"], ["piense", "piensa", "pensará", "pensaba"]],
    explain: "Relatif penjelas untuk orang: quien (atau el cual, bukan «cual» saja); cuyo menyatakan kepemilikan. Llevar + waktu + gerundio (levantándose). «No hay día en que no…» menyangkal keberadaan antecedennya → subjuntivo (piense).",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "En marzo, la directora nos explicó que el proyecto [0] retrasarse unas semanas, porque el proveedor todavía no [1] los materiales. Nos pidió que no [2] nada a los clientes hasta que ella [3] con él. Al final, todo se resolvió a tiempo.",
    gaps: [["podía", "pueda", "podrá", "pudiera"], ["había enviado", "haya enviado", "enviará", "enviara"], ["dijéramos", "decimos", "diremos", "digamos"], ["hablara", "hablaba", "hablaría", "habla"]],
    explain: "Estilo indirecto lampau: «puede retrasarse» → podía; «no ha enviado» → no había enviado. «Podrá» tidak cocok karena peristiwanya sudah selesai («Al final, todo se resolvió»). Pidió que → imperfecto de subjuntivo (dijéramos), begitu pula hasta que dalam rujukan lampau (hablara).",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "El equipo [0] trabajar en el nuevo diseño hace apenas un mes y ya [1] presentado tres prototipos. [2], todavía no hemos decidido cuál fabricar, ya que todos tienen ventajas e inconvenientes. Lo más probable es que [3] eligiendo el más barato.",
    gaps: [["se puso a", "dejó de", "estuvo a punto de", "tenía que"], ["ha", "había", "haya", "hubo"], ["Sin embargo", "Por consiguiente", "Es decir", "Así pues"], ["acabemos", "acabamos", "acabaremos", "acabaríamos"]],
    explain: "Ponerse a + infinitivo = mulai melakukan. «Ya ha presentado» (periode yang masih berlangsung sampai sekarang). Sin embargo mengontraskan kemajuan dengan belum adanya keputusan. «Lo más probable es que» + subjuntivo, dan acabar + gerundio = akhirnya melakukan.",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Nuestra asociación busca un local que [0] al menos dos salas y cuyo alquiler no [1] los mil euros mensuales. Sabemos que no será fácil; [2], no pensamos renunciar a ninguno de estos requisitos. Quien [3] alguno disponible, puede escribirnos a la dirección de la asociación.",
    gaps: [["tenga", "tiene", "tendrá", "tuviera"], ["supere", "supera", "superará", "superara"], ["aun así", "por lo tanto", "es decir", "de ahí que"], ["conozca", "conoce", "conocerá", "conociera"]],
    explain: "Antecedennya belum diketahui ada atau tidak (un local que…) → subjuntivo: tenga, supere. Aun así = meskipun begitu; «de ahí que» menuntut subjuntivo dan bermakna akibat. Quien untuk orang yang belum tentu ada → umumnya subjuntivo (conozca).",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "El presente estudio tiene por objeto analizar la evolución del comercio de proximidad. [0] los datos disponibles, el número de establecimientos se ha mantenido estable, si bien su distribución ha variado notablemente. Cabe destacar, [1], que los barrios periféricos han perdido comercios en favor del centro, [2] los propietarios atribuyen a la competencia de las grandes superficies. [3] este fenómeno no se corrija, es previsible que la brecha entre barrios siga aumentando.",
    gaps: [["A tenor de", "En aras de", "A raíz de que", "So pena de"], ["en concreto", "no obstante", "en cambio", "por el contrario"], ["lo que", "el que", "la cual", "cuyo"], ["Mientras", "Siempre", "Puesto", "Tan pronto"]],
    explain: "A tenor de = menurut (data); en aras de = demi; so pena de = dengan ancaman. «En concreto» merinci perubahan sebaran yang baru disebut; tiga pilihan lain sama-sama penanda kontras, padahal tidak ada pertentangan. «Lo que» merujuk ke seluruh klausa sebelumnya. Mientras + subjuntivo = selama (syarat); «Siempre», «Puesto», «Tan pronto» masih butuh «que/como».",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Cuando le comunicaron que su solicitud [0] sido rechazada, el investigador exigió que le [1] por escrito los motivos. Alegó que, si alguien le [2] advertido de que faltaba un documento, lo [3] presentado sin problema dentro del plazo.",
    gaps: [["había", "hubiera", "habría", "haya"], ["explicaran", "explicaban", "explicarían", "expliquen"], ["hubiera", "habría", "había", "haya"], ["habría", "habrá", "había", "haya"]],
    explain: "Estilo indirecto lampau: «ha sido rechazada» → había sido. Exigir que (lampau) → imperfecto de subjuntivo. Syarat tak nyata di masa lalu: si + pluscuamperfecto de subjuntivo (hubiera advertido), akibatnya condicional compuesto (habría presentado). «Si + habría» tidak dipakai dalam norma baku.",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "Aunque los expertos [0] advirtiendo desde hacía años del deterioro del acuífero, las autoridades no [1] a tomar medidas hasta que la situación se volvió insostenible. Ahora, [2] un plan de choque, se pretende reducir el consumo en un treinta por ciento, objetivo que no pocos técnicos tachan de [3].",
    gaps: [["venían", "acababan", "dejaban", "solían"], ["llegaron", "quedaron", "echaron", "dieron"], ["mediante", "a costa de", "a cargo de", "a falta de"], ["inalcanzable", "imprescindible", "inaplazable", "incuestionable"]],
    explain: "Venir + gerundio = proses yang berlangsung terus sampai titik tertentu (soler harus + infinitivo). No llegar a + infinitivo = tidak sampai melakukan. Mediante = melalui; «a falta de» (karena tidak ada) bertentangan dengan rencana yang justru dibuat. «Tachar de» hampir selalu bernada negatif → inalcanzable; tiga pilihan lain bernada positif.",
  }),
];

// =====================================================================
// Comprensión auditiva y uso de la lengua
// =====================================================================

// ---------- Tarea 1: konferensi, melengkapi catatan ----------

const NOTA = (s: string) => `Complete la nota: «${s}»`;

const MERCADOS =
  "Buenas tardes. Hoy quiero hablarles de los mercados municipales, que durante décadas fueron el centro de la vida de los barrios. A mediados del siglo pasado, la mayoría de las familias hacía allí la compra diaria. Con la llegada de los supermercados, sin embargo, muchos mercados entraron en declive y algunos incluso llegaron a cerrar. En los últimos años asistimos a un fenómeno curioso. Algunos de estos mercados se han reinventado incorporando barras de degustación, en las que se puede comer lo que se compra en los puestos. Esta transformación ha atraído a un público joven y a numerosos turistas, pero también ha generado críticas. Muchos vecinos se quejan de que los puestos tradicionales, como las pescaderías o las carnicerías, están siendo sustituidos por negocios de comida para llevar, y de que los precios han subido. A mi juicio, el reto consiste en encontrar un equilibrio. Un mercado que solo sirve a los turistas deja de ser un mercado y se convierte en un escaparate. Por eso, algunos ayuntamientos han empezado a exigir que al menos la mitad de los puestos se dedique a la venta de productos frescos.";

const LUZ =
  "Cuando hablamos de contaminación pensamos en el aire o en el agua, pero rara vez en la luz. Y, sin embargo, el exceso de iluminación artificial durante la noche tiene consecuencias que apenas empezamos a comprender. La primera, la más evidente, es que ya no vemos las estrellas. Mucha gente que vive en ciudades no ha visto nunca la Vía Láctea a simple vista. Pero hay efectos menos visibles. Muchos insectos nocturnos se desorientan alrededor de las farolas y mueren agotados, lo cual repercute en las aves que se alimentan de ellos y en la polinización de algunas plantas. En el caso de los seres humanos, varios estudios relacionan la exposición a la luz durante la noche con alteraciones del sueño, aunque todavía se discute hasta qué punto. Lo interesante es que, a diferencia de otras formas de contaminación, esta tiene una solución relativamente sencilla y barata. No se trata de apagar las ciudades, sino de iluminar mejor. Basta con orientar las farolas hacia el suelo, utilizar luces de tonos cálidos y reducir la intensidad a partir de cierta hora. Algunos municipios que lo han hecho han conseguido, además, un ahorro considerable en la factura eléctrica.";

const ADULTOS =
  "Existe la creencia muy extendida de que, pasada cierta edad, es prácticamente imposible aprender bien una lengua extranjera. Conviene matizarla. Es cierto que los niños que crecen expuestos a una lengua suelen llegar a pronunciarla como nativos, algo que pocos adultos consiguen. Pero de ahí no se deduce que los adultos aprendan peor en todos los aspectos. De hecho, en las primeras etapas suelen avanzar más deprisa que los niños, sobre todo en gramática y vocabulario, porque pueden apoyarse en lo que ya saben, en su capacidad de análisis y en estrategias de estudio que un niño todavía no ha desarrollado. ¿Dónde está entonces la ventaja de los niños? Fundamentalmente, en la cantidad y la calidad de la exposición. Un niño pasa miles de horas inmerso en la lengua, sin miedo al ridículo y sin que nadie espere de él que hable correctamente desde el principio. El adulto, en cambio, estudia unas horas a la semana y teme equivocarse delante de los demás. Si queremos que los adultos aprendan mejor, por tanto, no hay que lamentarse por la edad, sino crear condiciones que se parezcan algo más a las de la infancia, es decir, más contacto real con la lengua y más tolerancia hacia el error.";

const auditiva1: Question[] = [
  ...choose(A1, 1, { audio: MERCADOS }, [
    [NOTA("Con la llegada de ______, muchos mercados entraron en declive."), ["los supermercados", "los turistas", "las barras de degustación", "los negocios de comida para llevar"], "«Con la llegada de los supermercados… muchos mercados entraron en declive». Turis dan bar justru datang belakangan bersama kebangkitan pasar."],
    [NOTA("Los vecinos lamentan la desaparición de ______."), ["los puestos tradicionales", "las barras de degustación", "los clientes jóvenes", "los precios altos"], "Warga mengeluh pescaderías dan carnicerías «están siendo sustituidos por negocios de comida para llevar»."],
    [NOTA("Algunos ayuntamientos exigen que la mitad de los puestos ______."), ["vendan productos frescos", "sirvan comida para llevar", "bajen sus precios", "atiendan en varios idiomas"], "«Que al menos la mitad de los puestos se dedique a la venta de productos frescos»."],
  ]),
  ...choose(A1, 2, { audio: LUZ }, [
    [NOTA("Muchos insectos nocturnos mueren ______ alrededor de las farolas."), ["agotados", "quemados", "devorados por las aves", "por el frío"], "Serangga kehilangan arah di sekitar lampu jalan «y mueren agotados». Burung disebut karena kehilangan makanan, bukan pemangsa di lampu."],
    [NOTA("La relación entre la luz nocturna y los trastornos del sueño ______."), ["todavía es objeto de debate", "está completamente demostrada", "solo afecta a los niños", "no se ha estudiado nunca"], "Beberapa studi mengaitkannya, «aunque todavía se discute hasta qué punto»."],
    [NOTA("Según la ponente, la solución consiste en ______."), ["iluminar de forma más eficiente", "apagar las ciudades por la noche", "usar luces de tonos fríos", "instalar más farolas"], "«No se trata de apagar las ciudades, sino de iluminar mejor»: lampu diarahkan ke bawah, warna hangat, intensitas dikurangi."],
  ]),
  ...choose(A1, 3, { audio: ADULTOS }, [
    [NOTA("En la pronunciación, los niños expuestos a una lengua ______."), ["suelen alcanzar un nivel nativo", "avanzan más despacio que los adultos", "dependen de estrategias de estudio", "cometen más errores que los adultos"], "Anak-anak «suelen llegar a pronunciarla como nativos, algo que pocos adultos consiguen»."],
    [NOTA("En las primeras etapas, los adultos progresan más rápido en ______."), ["gramática y vocabulario", "pronunciación", "comprensión oral", "todos los aspectos de la lengua"], "«Sobre todo en gramática y vocabulario». Pembicara justru menolak bahwa orang dewasa lebih buruk «en todos los aspectos», bukan bilang lebih baik di semua aspek."],
    [NOTA("La principal ventaja de los niños reside en ______."), ["la exposición a la lengua", "su capacidad de análisis", "la edad a la que empiezan", "su memoria"], "«Fundamentalmente, en la cantidad y la calidad de la exposición». Kemampuan analisis adalah keunggulan orang dewasa."],
  ]),
];

// ---------- Tarea 2: percakapan, dua soal per percakapan ----------

const ORATORIA =
  "Mujer: ¿Te has apuntado al curso de oratoria que organiza la empresa? Hombre: Me lo estoy pensando. Me vendría bien, porque cada vez que tengo que presentar algo delante del comité me quedo en blanco. Pero es los sábados por la mañana, y los sábados son sagrados para mí. Mujer: Ya, pero solo son cuatro sábados. Además, lo paga la empresa, y la última vez que lo ofrecieron no quedó ni una plaza. Hombre: Visto así... Lo malo es que el plazo de inscripción termina hoy, ¿no? Mujer: Mañana a las dos. Todavía estás a tiempo.";

const ESTACION =
  "Hombre: Oye, al final ¿quién va a recoger a tu madre a la estación? Mujer: Pensaba ir yo, pero me acaban de convocar a una reunión a las seis y no sé cuándo acabará. Hombre: Pues voy yo, no te preocupes. Mujer: ¿Seguro? ¿No tenías partido de pádel? Hombre: Lo puedo pasar al jueves, que mis compañeros también lo preferían.";

const REFORMA =
  "Mujer: Perdona que te moleste, ¿eres tú el del tercero? Hombre: Sí, dime. Si es por el ruido de la obra, lo siento muchísimo, de verdad. Mujer: No, no vengo a quejarme, al contrario. Quería saber quién os está haciendo la reforma, porque yo también tengo que cambiar la cocina y mi vecina me ha dicho que trabajan muy limpio. Hombre: Ah, pues son unos chicos de aquí del barrio. Lo único, que tienen la agenda bastante llena. A nosotros nos tuvieron dos meses esperando. Mujer: No me corre prisa, la verdad. Hombre: Entonces te paso su número. Eso sí, pídeles el presupuesto por escrito, que a nosotros al final nos lo subieron un poco.";

const CASERO =
  "Hombre: ¿Qué tal te fue con el casero? Mujer: Mejor de lo que esperaba. Le dije que, si nos subía el alquiler lo que pedía, nos íbamos, y al final hemos quedado en la mitad. Hombre: ¡Bien hecho! Mujer: Bueno, a cambio nos ha pedido que firmemos por tres años en vez de uno. Hombre: ¿Y eso te convence? Mujer: Para lo que hay en el mercado, sí. Aunque a mi pareja no le hace ninguna gracia atarse tanto tiempo.";

const INFORME =
  "Mujer: ¿Has leído ya el informe que mandó Raúl? Hombre: Por encima. Muy bonito, con muchos gráficos. Mujer: Ya. ¿Y no te ha llamado la atención nada? Hombre: Ahora que lo dices, las cifras de ventas del segundo trimestre no me cuadran con las que vimos en la reunión. Mujer: Exacto. Y no creo que sea mala fe, conociéndolo será un despiste, pero si eso llega así al consejo, nos va a salpicar a todos. Hombre: ¿Se lo dices tú o se lo digo yo? Mujer: Mejor tú, que a mí me tiene un poco atravesada desde lo del proyecto de Valencia. Hombre: Vale, pero con tacto, que tampoco quiero que parezca que voy a pillarlo.";

const LISBOA =
  "Hombre: Me han ofrecido la plaza en Lisboa. Mujer: ¡Enhorabuena! ¿Y por qué lo dices con esa cara? Hombre: Porque no sé si aceptarla. Profesionalmente sería un salto enorme, eso no lo discuto. Pero mi padre ya no está para muchos trotes y mi hermano vive en Canadá. Mujer: ¿Y no podrías negociar con ellos venir una semana al mes? Hombre: Ya lo he planteado, y no les ha parecido mal, pero no se comprometen a nada hasta que firme. Mujer: Pues yo, en tu lugar, no firmaría sin tenerlo por escrito.";

const auditiva2: Question[] = [
  ...choose(A2, 1, { audio: ORATORIA }, [
    ["¿Por qué duda el hombre en apuntarse al curso?", ["Porque se celebra en su tiempo libre.", "Porque tendría que pagarlo él.", "Porque ya ha hecho un curso parecido."], "Kursusnya hari Sabtu pagi, «y los sábados son sagrados para mí». Biayanya ditanggung perusahaan."],
    ["¿Qué le dice la mujer sobre la inscripción?", ["Que el plazo todavía no ha terminado.", "Que ya no quedan plazas.", "Que termina hoy a las dos."], "Pendaftaran ditutup «Mañana a las dos. Todavía estás a tiempo». Yang kehabisan tempat adalah kursus sebelumnya."],
  ]),
  ...choose(A2, 1, { audio: ESTACION }, [
    ["¿Qué va a hacer el hombre?", ["Cambiar el día del pádel para ir a la estación.", "Acompañar a la mujer a su reunión.", "Jugar al pádel y después ir a la estación."], "Ia akan menjemput ibu si wanita dan memindahkan padel ke hari Kamis («Lo puedo pasar al jueves»)."],
  ]),
  ...choose(A2, 2, { audio: REFORMA }, [
    ["¿Para qué habla la mujer con el hombre?", ["Para conseguir el contacto de quienes hacen la obra.", "Para quejarse del ruido de la obra.", "Para invitarle a ver su nueva cocina."], "«No vengo a quejarme, al contrario»: ia ingin tahu siapa tukangnya karena ia juga mau merenovasi dapur."],
    ["¿Qué le aconseja el hombre?", ["Que pida el presupuesto por escrito.", "Que busque otros albañiles con menos trabajo.", "Que empiece la obra cuanto antes."], "«Pídeles el presupuesto por escrito», karena harga untuknya sempat naik. Antrean panjang hanya informasi, bukan alasan mencari tukang lain."],
  ]),
  ...choose(A2, 2, { audio: CASERO }, [
    ["¿Qué han acordado la mujer y el casero?", ["Una subida menor a cambio de un contrato más largo.", "Mantener el alquiler con un contrato de un año.", "Que la mujer y su pareja dejen el piso."], "Kenaikan sewa hanya setengah dari permintaan, tetapi kontrak tiga tahun, bukan satu tahun."],
  ]),
  ...choose(A2, 3, { audio: INFORME }, [
    ["¿Qué piensa la mujer del error del informe?", ["Que probablemente se debe a un descuido.", "Que Raúl lo ha cometido a propósito.", "Que no tiene demasiada importancia."], "«No creo que sea mala fe… será un despiste» (futuro de probabilidad). Ia justru khawatir kesalahan itu akan merugikan semua orang."],
    ["¿Por qué prefiere la mujer que sea el hombre quien hable con Raúl?", ["Porque su propia relación con Raúl es tensa.", "Porque el hombre es el responsable del informe.", "Porque ella todavía no ha leído el informe."], "«A mí me tiene un poco atravesada» = Raúl tidak suka padanya sejak urusan proyek Valencia."],
  ]),
  ...choose(A2, 3, { audio: LISBOA }, [
    ["¿Qué le aconseja la mujer al hombre?", ["Que no acepte sin que figure por escrito lo que ha negociado.", "Que rechace la oferta para cuidar de su padre.", "Que acepte el puesto y lo negocie después."], "«Yo, en tu lugar, no firmaría sin tenerlo por escrito»: kesepakatan satu minggu sebulan di rumah harus tertulis dulu."],
  ]),
];

// ---------- Tarea 3: wawancara ----------

const LIBRERA =
  "Periodista: Nuestra invitada de hoy es Clara Fuentes, que hace tres años abrió una librería en un pueblo de apenas trescientos habitantes. Clara, mucha gente pensó que estaba loca, ¿no? Librera: Sí, y no les faltaba razón. Pero yo había trabajado quince años en una gran cadena de librerías en Madrid y estaba cansada de vender lo que mandaba el departamento comercial. Quería elegir yo los libros y conocer a mis lectores. Periodista: ¿Y cómo se mantiene una librería en un pueblo tan pequeño? Librera: Con imaginación. La venta en la tienda no daría para vivir, así que vendo también por internet y organizo encuentros con escritores los fines de semana. Mucha gente viene de la ciudad expresamente para eso y aprovecha para comer en el pueblo. Periodista: ¿Ha cambiado algo en el pueblo desde que abrió? Librera: Lo que más me emociona es lo de los niños. El pueblo no tiene biblioteca, y ahora vienen a hacer los deberes a la librería por las tardes. Algunos ya me piden novelas que yo no leí hasta los veinte años.";

const COCINERO =
  "Periodista: Hablamos con Ignacio Ferrer, cocinero y autor de un libro sobre el aprovechamiento de los alimentos. Ignacio, ¿cuánta comida se tira en un restaurante? Cocinero: Más de la que imaginamos, aunque es muy difícil dar una cifra, porque cada cocina es un mundo. Lo que sí le puedo decir es que, cuando empecé a pesar lo que tirábamos en mi propio restaurante, me llevé un buen susto. Periodista: ¿Y qué cambió a partir de ahí? Cocinero: Prácticamente todo. Reducimos la carta, empezamos a comprar a diario en lugar de una vez por semana y, sobre todo, cambiamos la mentalidad del equipo. Antes, la piel de las verduras o las espinas del pescado iban directamente a la basura. Ahora con ellas hacemos caldos y salsas. Periodista: ¿Y los clientes han notado algo? Cocinero: Al principio algunos se quejaron de que las raciones eran más pequeñas. Les explicamos que, si se quedaban con hambre, podían repetir sin coste. Casi nadie repite. Eso demuestra que antes servíamos más de lo necesario. Periodista: ¿Cree que debería haber leyes que obliguen a los restaurantes a reducir el desperdicio? Cocinero: Las leyes ayudan, pero no bastan. Si un cocinero no está convencido, encontrará la manera de cumplir sobre el papel sin cambiar nada en la cocina.";

const FILOSOFA =
  "Periodista: Nos acompaña la filósofa Elena Soler, que acaba de publicar un ensayo sobre lo que ella llama «la tiranía de la productividad». Elena, ¿qué quiere decir con esa expresión? Filósofa: Me refiero a la tendencia a medir cualquier actividad por su rendimiento. Ya no basta con trabajar de forma eficaz, también el ocio tiene que ser productivo. Leemos para mejorar profesionalmente, hacemos deporte para optimizar la salud e incluso descansamos para rendir más al día siguiente. Periodista: Pero eso no parece del todo negativo. Filósofa: No lo es, y no pretendo idealizar la pereza. El problema surge cuando esa lógica lo invade todo y empezamos a sentirnos culpables por hacer algo sin una finalidad. Pasear sin rumbo, conversar sin un objetivo, mirar por la ventana... Son actividades que no producen nada medible y que, sin embargo, han sido fundamentales para el pensamiento. Periodista: ¿Y qué propone? ¿Trabajar menos? Filósofa: Esa es una cuestión política que excede el alcance de mi libro. Lo que yo planteo es algo más modesto, recuperar espacios de nuestra vida que no estén sometidos a ninguna evaluación. No es que haya que dejar de ser eficientes, sino que no todo tiene por qué serlo.";

const auditiva3: Question[] = [
  ...choose(A3, 1, { audio: LIBRERA }, [
    ["¿Por qué dejó Clara su trabajo anterior?", ["Porque quería decidir ella qué libros vender.", "Porque la cadena cerró su tienda de Madrid.", "Porque siempre había querido vivir en un pueblo."], "Ia lelah menjual apa yang ditentukan bagian komersial: «Quería elegir yo los libros y conocer a mis lectores»."],
    ["¿Cómo consigue mantener la librería?", ["Combinando la tienda con otras actividades.", "Gracias a una ayuda del ayuntamiento.", "Vendiendo únicamente por internet."], "Penjualan di toko saja tidak cukup, jadi ia juga berjualan daring dan mengadakan pertemuan dengan penulis."],
    ["¿Qué es lo que más emociona a Clara?", ["Que los niños del pueblo acudan a la librería.", "Que vengan escritores famosos al pueblo.", "Que se haya abierto una biblioteca en el pueblo."], "Anak-anak mengerjakan PR di toko bukunya karena desa itu tidak punya perpustakaan."],
  ]),
  ...choose(A3, 2, { audio: COCINERO }, [
    ["¿Qué llevó a Ignacio a cambiar su forma de trabajar?", ["Comprobar cuánta comida tiraba su restaurante.", "Leer un libro sobre el desperdicio de alimentos.", "Las quejas de sus clientes."], "Saat mulai menimbang sisa makanan, «me llevé un buen susto». Keluhan pelanggan datang sesudah perubahan."],
    ["Según Ignacio, ¿qué demuestra que casi nadie repita?", ["Que antes las raciones eran excesivas.", "Que a los clientes no les gustan los nuevos platos.", "Que los clientes no saben que pueden repetir."], "«Eso demuestra que antes servíamos más de lo necesario». Pelanggan sudah diberi tahu bahwa mereka boleh menambah gratis."],
    ["¿Qué opina Ignacio de las leyes contra el desperdicio?", ["Que son útiles, pero insuficientes por sí solas.", "Que son innecesarias.", "Que deberían ser más duras con los restaurantes."], "«Las leyes ayudan, pero no bastan»: tanpa keyakinan koki, aturan hanya dipenuhi di atas kertas."],
  ]),
  ...choose(A3, 3, { audio: FILOSOFA }, [
    ["¿Qué entiende la filósofa por «tiranía de la productividad»?", ["La tendencia a exigir rendimiento incluso al tiempo libre.", "La obligación de trabajar más horas que antes.", "La falta de eficacia en el trabajo."], "Semua aktivitas diukur dari hasilnya; «también el ocio tiene que ser productivo»."],
    ["¿Qué actitud muestra la filósofa hacia la pereza?", ["No pretende presentarla como un ideal.", "La considera la base del pensamiento.", "Cree que es la solución al problema que describe."], "«No pretendo idealizar la pereza». Yang ia sebut penting bagi pemikiran adalah kegiatan tanpa tujuan, bukan kemalasan."],
    ["Cuando el periodista le pregunta si propone trabajar menos, la filósofa…", ["responde que esa cuestión no es objeto de su libro.", "afirma que es la única solución posible.", "sostiene que sería una medida contraproducente."], "«Esa es una cuestión política que excede el alcance de mi libro»; usulannya lebih sederhana: ruang hidup yang bebas dari penilaian."],
  ]),
];

// ---------- Tarea 4: potongan pendek, satu soal per potongan ----------

const auditiva4: Question[] = [
  ...choose(A4, 1, { audio: "Les informamos de que, debido a unas obras de mejora, la piscina cubierta permanecerá cerrada del uno al quince de julio. Durante ese periodo, los abonados podrán utilizar sin coste adicional las instalaciones del polideportivo norte, presentando su carné en la recepción." }, [
    ["¿Qué se comunica a los abonados?", ["Que pueden usar otras instalaciones sin pagar más.", "Que su abono se amplía quince días.", "Que la piscina cierra definitivamente."], "Selama kolam ditutup, pelanggan boleh memakai polideportivo norte «sin coste adicional». Penutupannya hanya sementara."],
  ]),
  ...choose(A4, 1, { audio: "Mujer: ¿Vienes a la exposición el sábado? Hombre: Me encantaría, pero ya sabes cómo se pone mi jefe con los informes de fin de mes. Si lo termino el viernes, cuenta conmigo." }, [
    ["¿Qué dice el hombre?", ["Que irá si termina antes un trabajo.", "Que no puede ir porque su jefe se lo prohíbe.", "Que irá seguro el sábado."], "«Si lo termino el viernes, cuenta conmigo»: kehadirannya bergantung pada selesainya laporan."],
  ]),
  ...choose(A4, 1, { audio: "Les habla el comandante. Debido a la niebla en el aeropuerto de destino, tenemos que esperar unos veinte minutos antes de iniciar el descenso. Les rogamos que permanezcan en sus asientos con el cinturón abrochado. Disculpen las molestias." }, [
    ["¿Qué ocurre?", ["El avión aterrizará con algo de retraso.", "El avión aterrizará en otro aeropuerto.", "Los pasajeros deben cambiar de asiento."], "Pesawat harus menunggu sekitar dua puluh menit sebelum turun karena kabut, jadi mendarat terlambat."],
  ]),
  ...choose(A4, 2, { audio: "Hombre: ¿Qué te pareció la propuesta del nuevo proveedor? Mujer: Hombre, barata es, eso no se lo quita nadie. Ahora, el último que contratamos por el precio nos dejó tirados en plena campaña de Navidad..." }, [
    ["¿Qué da a entender la mujer?", ["Que no se fía de un proveedor solo por ser barato.", "Que la propuesta le parece demasiado cara.", "Que deberían contratarlo antes de Navidad."], "Ia mengakui harganya murah, tetapi mengingatkan pemasok murah sebelumnya «nos dejó tirados» (menelantarkan mereka)."],
  ]),
  ...choose(A4, 2, { audio: "Llevo veinte años dando clase y nunca había visto algo así. Los alumnos ya no me preguntan qué tienen que estudiar, sino para qué sirve lo que estudian. Al principio me molestaba, lo reconozco. Hoy creo que es la mejor pregunta que me pueden hacer." }, [
    ["¿Cómo ha cambiado la actitud del profesor?", ["Ahora valora una pregunta que antes le molestaba.", "Ahora prefiere no responder a sus alumnos.", "Ahora exige a sus alumnos que estudien más."], "«Al principio me molestaba… Hoy creo que es la mejor pregunta»."],
  ]),
  ...choose(A4, 2, { audio: "Mujer: ¿Al final cogiste el piso de la calle Mayor? Hombre: Estuve a punto, pero cuando fui a verlo por la noche entendí por qué era tan barato. Tiene tres bares justo debajo." }, [
    ["¿Por qué no alquiló el hombre el piso?", ["Por el ruido de la zona.", "Porque era demasiado caro.", "Porque no pudo visitarlo por la noche."], "Malam hari ia sadar ada tiga bar tepat di bawahnya: bising. Flatnya justru murah."],
  ]),
  ...choose(A4, 3, { audio: "Hombre: ¿Has visto que Sonia ha presentado su dimisión? Mujer: Pues mira, no me pilla de nuevas. Llevaba meses diciendo que no se sentía valorada, y cuando dieron el puesto de coordinación a alguien de fuera, ya me imaginé que no tardaría en irse." }, [
    ["¿Qué quiere decir la mujer?", ["Que la noticia no le sorprende.", "Que no sabía que Sonia estaba descontenta.", "Que ella también piensa dimitir."], "«No me pilla de nuevas» = bukan kabar mengejutkan; ia sudah menduga Sonia akan keluar."],
  ]),
  ...choose(A4, 3, { audio: "Se ha dicho que este libro es una novela histórica, y no es del todo exacto. Es cierto que la acción transcurre en el siglo dieciséis, pero lo que de verdad le interesa a la autora no son los hechos, sino cómo los recordamos. Por eso, más que una novela histórica, yo diría que es una novela sobre la historia." }, [
    ["¿Qué opina el crítico del libro?", ["Que trata más de la memoria que de los hechos del pasado.", "Que contiene errores sobre el siglo dieciséis.", "Que no debería considerarse una novela."], "Yang menarik bagi pengarang «no son los hechos, sino cómo los recordamos». Ia tetap menyebutnya novel."],
  ]),
  ...choose(A4, 3, { audio: "Mujer: ¿Qué tal la reunión con el banco? Hombre: Bueno, digamos que no me han cerrado la puerta, pero tampoco me la han abierto de par en par. Me piden un aval y un plan de negocio más detallado antes de decidir nada." }, [
    ["¿Cuál ha sido el resultado de la reunión?", ["El banco todavía no ha tomado una decisión.", "El banco ha rechazado el préstamo.", "El banco ha concedido el préstamo con condiciones."], "Bank meminta jaminan dan rencana bisnis «antes de decidir nada»: belum ditolak, belum juga disetujui."],
  ]),
];

// ---------- Tarea 5: teks rumpang berdasarkan audio ----------

const OIR = "Escuche el fragmento y elija la opción correcta para cada hueco del resumen.";

const auditiva5: Question[] = [
  gap({
    task: A5, level: 1, prompt: OIR,
    audio: "La asociación Cuentos de Guardia celebra este mes su décimo aniversario. Sus voluntarios acuden cada tarde a la planta de pediatría del hospital provincial para leer cuentos a los niños ingresados. Empezaron siendo cuatro amigos y hoy son más de sesenta. Para participar no hace falta experiencia previa, pero sí completar un breve curso de formación, en el que se enseña, por ejemplo, a adaptar la lectura al estado de ánimo de cada niño. La asociación busca sobre todo voluntarios que puedan comprometerse al menos una tarde por semana durante un año.",
    text: "La asociación Cuentos de Guardia [0] diez años este mes. Sus voluntarios leen cuentos a los niños [1] en el hospital. Para colaborar no se exige experiencia, pero es necesario [2] un curso de formación. La asociación busca personas que [3] comprometerse durante un año.",
    gaps: [["cumple", "cumplía", "cumpla"], ["ingresados", "operados", "recuperados"], ["realizar", "impartir", "pagar"], ["puedan", "pueden", "podrán"]],
    explain: "Kejadian sekarang → presente indicativo (cumple). Anak-anak yang dirawat inap = ingresados. Relawan harus «completar un breve curso», bukan mengajarkannya. Antecedennya belum diketahui (personas que…) → subjuntivo (puedan).",
  }),
  gap({
    task: A5, level: 1, prompt: OIR,
    audio: "Y ahora, una recomendación para el fin de semana. El Jardín Botánico abre este sábado su nueva sala dedicada a las plantas carnívoras, con más de cien especies procedentes de cuatro continentes. La entrada a la sala está incluida en el billete general, aunque, para evitar aglomeraciones, es necesario reservar hora a través de la página web. Los domingos por la mañana habrá visitas guiadas para familias, en las que los niños podrán observar con lupa cómo atrapan estas plantas a los insectos. Eso sí, los organizadores piden que nadie toque las plantas, porque son extremadamente delicadas.",
    text: "La nueva sala del Jardín Botánico [0] más de cien especies de plantas carnívoras. Para visitarla no hay que pagar más, aunque sí es obligatorio [1] hora por internet. Los domingos se organizarán visitas para familias, y los organizadores ruegan que nadie [2] las plantas, [3] su fragilidad.",
    gaps: [["reúne", "reúna", "reuniría"], ["reservar", "cambiar", "anular"], ["toque", "toca", "tocará"], ["dada", "pese a", "a pesar de"]],
    explain: "Fakta → indicativo (reúne). Wajib memesan jam kunjungan lewat web. Rogar que + subjuntivo (toque). «Dada su fragilidad» = mengingat tanaman itu rapuh (sebab); «pese a» menyatakan pertentangan, tidak cocok.",
  }),
  gap({
    task: A5, level: 1, prompt: OIR,
    audio: "Este domingo se celebra en la plaza del Ayuntamiento el tradicional mercadillo solidario de invierno. Más de treinta asociaciones venderán artesanía, libros de segunda mano y dulces caseros, y todo lo recaudado se destinará al comedor social del barrio. Este año, como novedad, se podrá pagar con tarjeta en todos los puestos. Los organizadores recuerdan que siguen necesitando voluntarios para montar los puestos a primera hora, a partir de las siete de la mañana, y animan a quien tenga una hora libre a acercarse.",
    text: "En el mercadillo solidario participarán más de treinta asociaciones, y todo lo [0] se destinará al comedor social. Como novedad, este año se [1] pagar con tarjeta. Los organizadores todavía [2] voluntarios para montar los puestos y animan a acercarse a cualquiera que [3] una hora libre.",
    gaps: [["recaudado", "gastado", "prestado"], ["podrá", "pudo", "pueda"], ["necesitan", "ofrecen", "rechazan"], ["tenga", "tiene", "tendrá"]],
    explain: "Lo recaudado = uang yang terkumpul. Rencana masa depan → futuro (podrá). Panitia «siguen necesitando voluntarios». Cualquiera que + orang yang belum tentu ada → subjuntivo (tenga).",
  }),
  gap({
    task: A5, level: 2, prompt: OIR,
    audio: "El ayuntamiento ha aprobado una nueva ordenanza que regula las terrazas de bares y restaurantes. A partir de enero, las terrazas tendrán que dejar libre un paso de al menos dos metros en las aceras, para que puedan circular sin problemas las personas en silla de ruedas y los carritos de bebé. Además, en las zonas residenciales deberán recogerse a medianoche entre semana y a la una los fines de semana. Los hosteleros han criticado que no se les haya consultado antes de aprobar la norma, aunque reconocen que en algunas calles la situación se había vuelto insostenible. Los establecimientos que no cumplan podrán ser sancionados con la retirada temporal de la licencia.",
    text: "La nueva ordenanza obliga a las terrazas a dejar un paso libre [0] que puedan circular sillas de ruedas y carritos. En las zonas residenciales, las terrazas deberán recogerse a medianoche, [1] los fines de semana. Los hosteleros lamentan que el ayuntamiento no los [2] antes, si bien admiten que en algunas calles había problemas. Quien incumpla la norma podría [3] temporalmente su licencia.",
    gaps: [["para", "a fin", "por"], ["salvo", "incluso", "sobre todo"], ["haya consultado", "ha consultado", "consultará"], ["perder", "renovar", "ampliar"]],
    explain: "Para que + subjuntivo; «a fin» harus «a fin de que». Akhir pekan batasnya pukul satu, jadi «salvo los fines de semana». Lamentar que (perasaan) + subjuntivo (haya consultado). Sanksinya pencabutan izin sementara → perder.",
  }),
  gap({
    task: A5, level: 2, prompt: OIR,
    audio: "Cada vez más empresas permiten que sus empleados lleven a sus perros a la oficina. Quienes defienden esta práctica aseguran que reduce el estrés y mejora el ambiente de trabajo, además de evitar que los animales pasen solos todo el día. Sin embargo, no todo el mundo lo ve igual. Algunos trabajadores sufren alergias o, sencillamente, tienen miedo a los perros, y no siempre se atreven a decirlo. Por eso, los expertos en recursos humanos recomiendan que, antes de implantar la medida, se consulte a toda la plantilla y se establezcan normas claras, como reservar zonas libres de animales.",
    text: "Los partidarios de llevar perros a la oficina sostienen que esta práctica [0] el estrés. No obstante, hay empleados con alergias o con miedo a los perros que no siempre se [1] a manifestarlo. Por ello, los expertos aconsejan que se [2] a todos los trabajadores y que se [3] zonas sin animales.",
    gaps: [["disminuye", "aumenta", "provoca"], ["atreven", "niegan", "obligan"], ["consulte", "consulta", "consultará"], ["habiliten", "prohíban", "eliminen"]],
    explain: "«Reduce el estrés» = disminuye. Atreverse a = berani; tidak semua berani mengatakannya. Aconsejar que + subjuntivo (consulte). Zona tanpa hewan harus disediakan (habilitar), bukan dilarang atau dihapus.",
  }),
  gap({
    task: A5, level: 2, prompt: OIR,
    audio: "A partir del próximo lunes, la empresa aplicará la jornada intensiva de verano, que se mantendrá hasta el quince de septiembre. Durante este periodo, el horario será de ocho a tres, sin pausa para comer. La dirección ha recordado que los departamentos de atención al cliente deberán organizar turnos para cubrir las tardes, de modo que el servicio no se interrumpa. Quienes prefieran mantener el horario habitual podrán solicitarlo a su responsable, siempre que lo justifiquen por motivos de conciliación. Las solicitudes deberán presentarse antes del viernes.",
    text: "La jornada intensiva [0] hasta mediados de septiembre. Los departamentos de atención al cliente tendrán que organizar turnos para que el servicio no se [1]. Quien desee conservar su horario habitual podrá pedirlo, [2] alegue motivos de conciliación, y deberá hacerlo [3] viernes.",
    gaps: [["durará", "durara", "dure"], ["interrumpa", "interrumpe", "interrumpirá"], ["siempre que", "ya que", "puesto que"], ["antes del", "después del", "durante el"]],
    explain: "Fakta masa depan → futuro (durará). Para que + subjuntivo (interrumpa). Siempre que + subjuntivo = asalkan; «ya que» dan «puesto que» menyatakan sebab dan memakai indicativo. Permohonan harus masuk «antes del viernes».",
  }),
  gap({
    task: A5, level: 3, prompt: OIR,
    audio: "Durante las obras de rehabilitación de la iglesia de San Martín, los técnicos descubrieron bajo varias capas de cal un conjunto de pinturas murales que, según los primeros análisis, podrían datar del siglo trece. El hallazgo se produjo casi por casualidad, al retirar un fragmento de yeso que se había desprendido por la humedad. Los restauradores insisten en que es pronto para sacar conclusiones, ya que solo se ha descubierto una pequeña parte del conjunto. Lo que sí parece claro es que la humedad, que durante siglos ha dañado el edificio, ha contribuido paradójicamente a la conservación de los colores, al mantenerlos protegidos de la luz bajo la cal. La diócesis ha anunciado que las obras se detendrán hasta que un equipo especializado evalúe el estado de las pinturas.",
    text: "Las pinturas se descubrieron [0] al retirar un trozo de yeso desprendido. Los restauradores advierten de que todavía no [1] posible extraer conclusiones definitivas. Paradójicamente, la humedad ha favorecido [2] de los colores. Las obras quedarán interrumpidas hasta que un equipo especializado [3] las pinturas.",
    gaps: [["de forma fortuita", "tras años de búsqueda", "gracias a un estudio previo"], ["es", "sea", "fuera"], ["la conservación", "el deterioro", "la restauración"], ["evalúe", "evalúa", "evaluará"]],
    explain: "«Casi por casualidad» = de forma fortuita. Advertir de que + pernyataan fakta → indicativo (es). Kelembapan justru membantu pelestarian warna. Hasta que untuk masa depan → subjuntivo (evalúe).",
  }),
  gap({
    task: A5, level: 3, prompt: OIR,
    audio: "En el debate de esta mañana, la consejera de Educación ha defendido el nuevo calendario escolar, que adelanta el inicio de las clases una semana y reparte las vacaciones de forma más equilibrada a lo largo del curso. Según la consejera, los largos periodos sin clase perjudican sobre todo al alumnado con más dificultades, que tiende a olvidar parte de lo aprendido. La oposición, por su parte, ha reprochado al gobierno que no haya previsto cómo van a conciliar las familias, ya que los nuevos periodos de vacaciones no coinciden con los permisos laborales habituales. La consejera ha admitido que será necesario ofrecer actividades en los colegios durante esas semanas, aunque no ha concretado quién las financiará.",
    text: "La consejera argumenta que las vacaciones largas [0] especialmente a los alumnos con más dificultades. La oposición lamenta que el gobierno no [1] en la conciliación familiar. La consejera reconoce que habrá que organizar actividades en los colegios, si bien no ha precisado [2] correrá con los gastos. El nuevo calendario, [3], sigue generando dudas.",
    gaps: [["perjudican", "benefician", "afectan poco"], ["haya pensado", "ha pensado", "pensará"], ["quién", "cuyo", "cual"], ["por tanto", "en cambio", "es más"]],
    explain: "Libur panjang merugikan siswa yang kesulitan. Lamentar que (penilaian/perasaan) + subjuntivo (haya pensado). Pertanyaan tidak langsung tentang orang: quién (correr con los gastos = menanggung biaya). «Por tanto» menarik kesimpulan dari keraguan yang belum terjawab.",
  }),
  gap({
    task: A5, level: 3, prompt: OIR,
    audio: "La decisión del pleno municipal de cambiar el nombre de la calle del General Ortega ha reabierto un debate que parecía cerrado. La propuesta, presentada por una asociación de vecinos, plantea dedicar la calle a Amparo Ruiz, la maestra que fundó la primera escuela para adultos del barrio. Los partidarios del cambio alegan que el militar apenas tuvo relación con la ciudad, mientras que la maestra dedicó cuarenta años a la educación de los vecinos. Los detractores, en cambio, no cuestionan los méritos de la maestra, sino el coste que supondrá para comercios y residentes actualizar todos sus documentos. El alcalde ha propuesto un periodo de transición de dos años durante el cual ambos nombres figurarán en las placas.",
    text: "Los partidarios del cambio sostienen que el militar apenas [0] vínculos con la ciudad. Los detractores no ponen en duda los méritos de la maestra, [1] les preocupa el coste de actualizar los documentos. El alcalde propone que durante dos años ambos nombres [2] en las placas, [3] facilitar la transición.",
    gaps: [["tuvo", "tuviera", "tendría"], ["sino que", "pero que", "sino"], ["figuren", "figuran", "figurarán"], ["a fin de", "a pesar de", "en lugar de"]],
    explain: "Sostener que (menegaskan) → indicativo (tuvo). Setelah kalimat negatif, «sino que» dipakai sebelum kata kerja berkonjugasi; «sino» saja dipakai sebelum unsur tanpa kata kerja berkonjugasi (kata benda, adjektiva, infinitif, frasa preposisi). Proponer que + subjuntivo (figuren). A fin de = dengan tujuan.",
  }),
];

// =====================================================================
// Destrezas integradas: comprensión auditiva y expresión escrita
// =====================================================================

const SPELL = "Ejaan, aksen, dan tanda baca Spanyol (¿…?, ¡…!) benar.";

// ---------- Tarea 1: teks dari konferensi + data (220–250 kata) ----------

const report = (level: Lv, audio: string, table: string[][], prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: E1,
  level,
  audio,
  table,
  prompt: `${prompt} Escriba entre 220 y 250 palabras.`,
  minWords: 220,
  maxWords: 250,
  minutes: 50,
  checklist: [
    ...points,
    "Memakai informasi dari audio dan tabel dengan kata-kata sendiri (según el conferenciante…, los datos reflejan…), bukan menyalin.",
    "Register formal dan penghubung tingkat C1 (si bien, ahora bien, de ahí que, en definitiva).",
    `220–250 kata. ${SPELL}`,
  ],
  model,
});

const escritura1: Question[] = [
  report(
    1,
    "Los huertos urbanos han dejado de ser una rareza. En muchas ciudades, solares abandonados se han transformado en pequeñas parcelas donde los vecinos cultivan tomates, lechugas o hierbas aromáticas. Sus beneficios van mucho más allá de la comida. En primer lugar, son espacios de encuentro entre generaciones. Es habitual ver a jubilados con experiencia en el campo enseñando a jóvenes que nunca habían plantado nada. En segundo lugar, mejoran el entorno, porque reducen el calor en verano y atraen a insectos polinizadores. Ahora bien, no todo son ventajas. Muchos huertos dependen de cesiones temporales de terreno y desaparecen cuando el propietario decide construir. Además, las listas de espera son largas y, en ocasiones, las parcelas acaban en manos de las mismas personas año tras año. Si queremos que los huertos urbanos sean algo más que una moda, los ayuntamientos tendrán que garantizar su continuidad y establecer criterios de acceso justos.",
    [["Programa de huertos municipales", "2019", "2024"], ["Participantes menores de 30 años", "40", "210"], ["Participantes de 30 a 64 años", "180", "350"], ["Participantes de 65 años o más", "260", "290"], ["Personas en lista de espera", "120", "640"]],
    "Escuche un fragmento de una conferencia sobre los huertos urbanos y observe la tabla, con datos del programa de huertos de su ciudad. Escriba un artículo para la revista municipal en el que: resuma las ventajas y los problemas que menciona el conferenciante; comente los datos más relevantes de la tabla; valore el futuro del programa; y proponga alguna medida.",
    ["Judul artikel dan pengantar yang menarik.", "Kelebihan dan masalah dari konferensi dirangkum, bukan disalin.", "Angka ditafsirkan (se ha multiplicado por cinco, ha pasado de… a…).", "Usulan dengan propondría que + imperfecto de subjuntivo."],
    "Huertos urbanos: de moda pasajera a necesidad\n\nHace apenas unos años, ver a alguien cultivando lechugas en pleno barrio resultaba casi exótico. Hoy, los huertos municipales de nuestra ciudad reúnen a más de ochocientas personas, y todo indica que el interés seguirá creciendo.\n\nComo explicaba recientemente un experto en una conferencia, sus ventajas no se limitan a la producción de alimentos. Los huertos favorecen el encuentro entre generaciones y mejoran el entorno, ya que reducen el calor y atraen a los insectos polinizadores. Los datos del programa municipal confirman la primera de estas ideas: el número de participantes menores de treinta años se ha multiplicado por más de cinco desde 2019, de modo que los jubilados, que antes eran mayoría, comparten ahora sus conocimientos con vecinos mucho más jóvenes.\n\nSin embargo, el éxito tiene un reverso preocupante. La lista de espera ha pasado de 120 a 640 personas, lo que significa que muchos vecinos interesados no consiguen una parcela. A ello se suma otro problema señalado por el conferenciante: buena parte de los terrenos se ceden de forma temporal y podrían desaparecer en cualquier momento.\n\nA mi juicio, el programa solo tendrá futuro si el ayuntamiento lo asume como un servicio público estable. Propondría, por un lado, que algunos solares municipales se destinaran a huertos de forma permanente y, por otro, que las parcelas se adjudicaran por sorteo cada dos años, para que nadie las ocupe indefinidamente.",
  ),
  report(
    1,
    "Cuando hablamos de desperdicio de alimentos solemos pensar en los supermercados o en los restaurantes, pero buena parte de la comida que se tira acaba en la basura de nuestras propias casas. ¿Por qué ocurre? Las causas son variadas. Compramos más de lo que necesitamos, a menudo atraídos por las ofertas, almacenamos mal los productos y, con frecuencia, confundimos la fecha de caducidad con la de consumo preferente. La primera indica hasta cuándo es seguro consumir un alimento. La segunda, solo hasta cuándo conserva todas sus cualidades, de modo que, superada esa fecha, el producto suele poder consumirse sin riesgo si se ha conservado bien. La buena noticia es que pequeños cambios de hábitos tienen un gran efecto. Planificar los menús de la semana, hacer la lista de la compra antes de salir de casa y aprovechar las sobras para otras recetas.",
    [["Alimento", "Hogares que reconocen tirarlo cada semana"], ["Fruta y verdura", "48 %"], ["Pan", "35 %"], ["Productos lácteos", "22 %"], ["Platos cocinados", "19 %"], ["Carne y pescado", "9 %"]],
    "Escuche un fragmento de una conferencia sobre el desperdicio de alimentos en los hogares y observe la tabla, con los resultados de una encuesta a 500 familias de su ciudad. Escriba un artículo para el boletín de una asociación de consumidores en el que: explique las causas del desperdicio que menciona la conferenciante; comente los datos de la encuesta; aclare la diferencia entre fecha de caducidad y fecha de consumo preferente; y dé consejos prácticos a los lectores.",
    ["Judul dan tujuan artikel jelas.", "Sebab pemborosan dari audio dihubungkan dengan data tabel.", "Perbedaan fecha de caducidad dan consumo preferente dijelaskan dengan benar.", "Saran praktis dengan imperativo atau conviene que + subjuntivo."],
    "Lo que tiramos sin darnos cuenta\n\nSolemos pensar que el desperdicio de alimentos es cosa de supermercados y restaurantes. Sin embargo, como recordaba una experta en una conferencia reciente, buena parte de la comida que se pierde sale de nuestras propias cocinas. Una encuesta realizada a quinientas familias de la ciudad lo confirma.\n\nCasi la mitad de los hogares reconoce tirar fruta y verdura cada semana, y más de un tercio hace lo mismo con el pan. No es casualidad: se trata de productos que se estropean rápido y que solemos comprar en exceso, atraídos por las ofertas. Llama la atención, en cambio, que solo el 9 % tire carne o pescado, quizá porque son alimentos caros y los cuidamos más.\n\nOtra causa frecuente es la confusión entre dos fechas. La de caducidad indica hasta cuándo es seguro consumir un alimento y conviene respetarla. La de consumo preferente, en cambio, solo señala hasta cuándo conserva todas sus cualidades; pasado ese día, el producto suele poder tomarse sin problemas si se ha guardado correctamente. Muchos yogures y galletas acaban en la basura por no conocer esta diferencia.\n\nLa buena noticia es que los cambios necesarios son sencillos. Planifique los menús de la semana y haga la lista antes de salir de casa. Guarde la fruta y la verdura en el lugar adecuado de la nevera y congele el pan que no vaya a consumir. Y, sobre todo, aproveche las sobras: unas verduras algo blandas pueden convertirse en una excelente crema.",
  ),
  report(
    2,
    "Tras varios años de experiencia con la enseñanza en línea, las universidades disponen ya de suficiente perspectiva para valorarla con serenidad. Los estudiantes aprecian, sobre todo, la flexibilidad. Poder ver una clase grabada a cualquier hora permite compaginar los estudios con un trabajo o con el cuidado de familiares. Sin embargo, esa misma flexibilidad tiene un coste. Muchos alumnos reconocen que les cuesta organizarse sin un horario fijo, y el profesorado observa que, en las asignaturas exclusivamente en línea, el abandono es mayor. A ello se suma algo más difícil de medir, la pérdida del contacto informal, de esas conversaciones en el pasillo o en la cafetería que a menudo resultan tan formativas como las propias clases. Por eso, la mayoría de los expertos no plantea elegir entre una modalidad y otra, sino combinarlas con inteligencia, reservando la presencialidad para aquello que realmente la necesita, como el debate, las prácticas y la tutoría.",
    [["Aspecto (valoración de 1 a 10)", "Clases presenciales", "Clases en línea"], ["Flexibilidad de horario", "4,1", "8,7"], ["Relación con los compañeros", "8,2", "3,9"], ["Comprensión de los contenidos", "7,4", "6,8"], ["Motivación para seguir el curso", "7,6", "5,2"]],
    "Escuche un fragmento de una conferencia sobre la enseñanza universitaria en línea y observe la tabla, con los resultados de una encuesta a los estudiantes de su universidad. Escriba un informe dirigido al vicerrectorado de estudiantes en el que: resuma las ideas principales de la conferencia; analice los datos de la encuesta relacionándolos con ellas; valore la situación actual; y haga propuestas concretas para el próximo curso.",
    ["Format laporan: judul, tujuan, analisis, kesimpulan dan usulan.", "Register impersonal (cabe señalar, se observa, resulta llamativo).", "Membandingkan dua kolom data dan mengaitkannya dengan isi konferensi.", "Usulan dengan se propone que / sería conveniente que + subjuntivo."],
    "Informe sobre la enseñanza en línea en nuestra universidad\n\nEl presente informe tiene por objeto valorar la experiencia de la enseñanza en línea a partir de una conferencia reciente sobre el tema y de la encuesta realizada a nuestros estudiantes.\n\nSegún el conferenciante, la principal ventaja de las clases en línea es la flexibilidad, que permite compaginar los estudios con el trabajo o con el cuidado de familiares. No obstante, advertía de dos riesgos: la dificultad de organizarse sin horario fijo, que se traduce en un mayor abandono, y la pérdida del contacto informal entre estudiantes.\n\nLos datos de la encuesta confirman ambas ideas. La flexibilidad de las clases en línea obtiene una valoración de 8,7, más del doble que la de las presenciales. En cambio, la relación con los compañeros cae de 8,2 a 3,9, y la motivación para seguir el curso desciende hasta el 5,2. Cabe señalar, por otra parte, que la comprensión de los contenidos apenas varía entre ambas modalidades, lo que indica que el problema no reside en la calidad de las explicaciones.\n\nEn consecuencia, consideramos que no se trata de elegir entre un modelo y otro, sino de combinarlos. Se propone, en concreto, que las clases teóricas se graben y estén disponibles en línea, mientras que los seminarios, las prácticas y las tutorías sigan siendo presenciales. Asimismo, sería conveniente que cada grupo contara con un tutor que hiciera un seguimiento quincenal de los alumnos con más riesgo de abandono.",
  ),
  report(
    2,
    "Se repite a menudo que los jóvenes son individualistas y que han perdido el interés por lo colectivo. Los datos de participación en asociaciones parecen desmentirlo, aunque con matices. Los jóvenes siguen comprometiéndose, pero lo hacen de otra manera. Prefieren colaborar en proyectos concretos y de duración limitada, como una campaña de recogida de alimentos o la limpieza de una playa, antes que asumir obligaciones permanentes en una organización. Las asociaciones tradicionales, acostumbradas a contar con voluntarios fijos durante años, no siempre saben adaptarse a este cambio. Hay, además, un obstáculo práctico que se menciona con frecuencia, la falta de tiempo. Muchos jóvenes estudian y trabajan a la vez, con horarios cambiantes, y les resulta imposible comprometerse cada semana a la misma hora. Las entidades que han sabido ofrecer formas de participación flexibles, incluso en línea, son precisamente las que han conseguido rejuvenecer su base de voluntarios.",
    [["¿Por qué no haces voluntariado? (respuesta múltiple)", "Porcentaje"], ["Falta de tiempo", "57 %"], ["No sé dónde informarme", "31 %"], ["Las organizaciones exigen demasiado compromiso", "26 %"], ["No me interesa", "14 %"], ["Otros motivos", "6 %"]],
    "Escuche un fragmento de una conferencia sobre los jóvenes y el voluntariado y observe la tabla, con los resultados de una encuesta a jóvenes de 18 a 29 años de su región. Escriba un artículo para un portal de información juvenil en el que: presente las ideas principales de la conferencia; relacione los datos de la encuesta con ellas; dé su opinión sobre el tópico de que los jóvenes son individualistas; y proponga medidas para las organizaciones.",
    ["Judul dan pembuka yang menyanggah atau mempertanyakan stereotip.", "Data ditafsirkan dan dikaitkan dengan audio (lo cual coincide con…).", "Pendapat dengan nuansa (no es que + subjuntivo, sino que…).", "Usulan konkret untuk organisasi."],
    "¿Jóvenes individualistas? Los datos dicen otra cosa\n\nPocas ideas se repiten tanto como la de que los jóvenes de hoy solo piensan en sí mismos. Sin embargo, tanto una conferencia reciente sobre voluntariado como una encuesta realizada en nuestra región invitan a matizar ese tópico.\n\nSegún la conferenciante, los jóvenes no han dejado de comprometerse, pero prefieren hacerlo en proyectos concretos y de duración limitada, en lugar de asumir obligaciones permanentes. El problema, a su juicio, es que muchas asociaciones tradicionales no se han adaptado a este cambio.\n\nLa encuesta apunta en la misma dirección. Solo el 14 % de los jóvenes que no hace voluntariado afirma que no le interesa. La razón principal, mencionada por más de la mitad, es la falta de tiempo, lo cual coincide con lo que señalaba la experta: muchos estudian y trabajan con horarios imprevisibles. Resulta igualmente revelador que casi un tercio no sepa dónde informarse y que uno de cada cuatro considere excesivo el compromiso que exigen las organizaciones.\n\nEn mi opinión, no es que los jóvenes sean individualistas, sino que las formas tradicionales de participación ya no encajan con su vida. Por eso, las organizaciones deberían dar el primer paso. Propondría, en primer lugar, que ofrecieran colaboraciones puntuales y tareas que puedan realizarse a distancia. En segundo lugar, sería conveniente que se dieran a conocer en los institutos y universidades, donde están precisamente los jóvenes que no saben a quién dirigirse. Quizá así descubriríamos que el interés nunca se perdió.",
  ),
  report(
    3,
    "Cada vez que un museo anuncia que su entrada será gratuita, se repite la misma discusión. Para unos, el acceso a la cultura es un derecho y debe estar libre de barreras económicas. Para otros, lo que no cuesta nada tiende a valorarse poco. Los estudios sobre este tema arrojan resultados menos contundentes de lo que ambos bandos desearían. Es cierto que la gratuidad suele aumentar el número de visitas, pero no siempre cambia el perfil de los visitantes. Con frecuencia, quienes aprovechan los días gratuitos son las mismas personas que ya acudían pagando, de modo que el museo pierde ingresos sin ganar nuevos públicos. Las experiencias más prometedoras combinan la gratuidad con una labor activa de mediación, como acuerdos con los colegios del barrio, visitas guiadas en otras lenguas o actividades para familias. En definitiva, el precio de la entrada es solo una de las barreras, y no necesariamente la más alta. Hay otras, más difíciles de ver, como la sensación de que el museo no es un lugar pensado para uno.",
    [["Museo de Bellas Artes (domingos)", "Antes (entrada de 8 €)", "Después (entrada gratuita)"], ["Visitantes por domingo (media)", "620", "1.480"], ["Visitantes que acuden por primera vez", "18 %", "21 %"], ["Residentes en barrios periféricos", "9 %", "11 %"], ["Menores de 25 años", "12 %", "24 %"]],
    "Escuche un fragmento de una conferencia sobre la gratuidad de los museos y observe la tabla, con datos del Museo de Bellas Artes de su ciudad antes y después de suprimir el precio de la entrada los domingos. Escriba un texto argumentativo para la sección de opinión de un periódico local en el que: exponga los argumentos a favor y en contra que menciona la conferenciante; interprete los datos de la tabla; tome una postura razonada; y proponga medidas complementarias.",
    ["Tesis jelas di awal dan kesimpulan yang konsisten.", "Argumen kedua kubu disajikan adil sebelum mengambil sikap.", "Tafsiran data yang kritis (aunque…, apenas…, lo que sugiere que…).", "Konsesif dan kondisional tingkat C1 (si bien, por mucho que + subjuntivo, de no ser así…)."],
    "Abrir las puertas no basta\n\nDesde que el Museo de Bellas Artes suprimió el precio de la entrada los domingos, el número de visitantes se ha más que duplicado. Un éxito, a primera vista. Sin embargo, los datos invitan a una lectura más prudente.\n\nComo explicaba una experta en una conferencia, el debate suele enfrentar a quienes consideran la cultura un derecho libre de barreras económicas y a quienes creen que lo gratuito se valora menos. Ambos bandos, según ella, simplifican la cuestión: la gratuidad atrae a más público, pero no necesariamente a un público distinto.\n\nNuestro museo parece confirmarlo. Si bien la media de visitantes ha pasado de 620 a 1.480 por domingo, la proporción de quienes acuden por primera vez apenas ha subido tres puntos, y los residentes en barrios periféricos siguen siendo una pequeña minoría. Lo más probable, por tanto, es que muchos nuevos visitantes sean antiguos usuarios que ahora vienen más a menudo. Solo la presencia de menores de veinticinco años se ha duplicado.\n\nA mi juicio, la gratuidad es una condición necesaria, pero no suficiente. Por mucho que se abran las puertas, quien siente que el museo no es para él no las cruzará. De ahí que considere imprescindible acompañar la medida de una labor de mediación: acuerdos con colegios y centros cívicos de la periferia, visitas en otras lenguas y actividades para familias. De no ser así, el museo habrá renunciado a sus ingresos para seguir hablando con los mismos de siempre.",
  ),
  report(
    3,
    "El ruido es probablemente la forma de contaminación que más toleramos, quizá porque no deja huellas visibles. Sin embargo, distintos organismos de salud han advertido de que la exposición prolongada a niveles elevados de ruido se asocia con trastornos del sueño, estrés e incluso problemas cardiovasculares. El tráfico rodado sigue siendo la principal fuente en la mayoría de las ciudades, pero las quejas vecinales dibujan un mapa más complejo, en el que pesan cada vez más el ocio nocturno, las obras y, en algunos barrios, los servicios de limpieza y recogida de basura de madrugada. Las soluciones técnicas existen. Asfaltos que absorben el sonido, límites de velocidad más bajos, pantallas acústicas. Pero ninguna será eficaz si no va acompañada de una planificación que tenga en cuenta los usos de cada zona. No tiene sentido autorizar una calle de bares bajo las ventanas de un barrio residencial y después tratar de resolver el conflicto a base de multas.",
    [["Quejas por ruido recibidas por el ayuntamiento", "2020", "2024"], ["Tráfico", "410", "380"], ["Ocio nocturno (bares, terrazas)", "290", "720"], ["Obras", "150", "260"], ["Limpieza y recogida de basura", "40", "130"], ["Total", "890", "1.490"]],
    "Escuche un fragmento de una conferencia sobre el ruido urbano y observe la tabla, con las quejas por ruido recibidas por el ayuntamiento de su ciudad. Como miembro de la asociación vecinal de su barrio, escriba un informe dirigido a la concejalía de Medio Ambiente en el que: resuma las ideas principales de la conferencia; analice la evolución de las quejas; valore sus posibles causas; y proponga medidas concretas, justificándolas.",
    ["Format laporan resmi dengan tujuan, analisis, dan usulan.", "Perubahan data dihitung dan dibandingkan (se ha multiplicado por…, ha descendido ligeramente).", "Sebab-akibat dengan penghubung formal (como consecuencia, dado que, de ahí que).", "Usulan dibenarkan dengan argumen dari konferensi."],
    "Informe sobre la evolución de las quejas por ruido (2020–2024)\n\nEste informe analiza el aumento de las quejas por ruido en la ciudad y propone medidas para reducirlo.\n\nComo señalaba el conferenciante, el ruido es una forma de contaminación que solemos tolerar, a pesar de que diversos organismos de salud lo asocian con trastornos del sueño y estrés. Subrayaba, además, que las soluciones técnicas solo funcionan si se acompañan de una planificación adecuada de los usos de cada zona.\n\nLos datos municipales reflejan un notable empeoramiento: las quejas han pasado de 890 a 1.490 en cuatro años. Cabe destacar que el tráfico, tradicionalmente la principal fuente de molestias, ha descendido ligeramente. El aumento se debe, sobre todo, al ocio nocturno, cuyas quejas han crecido cerca de un 150 % hasta convertirse en la primera causa. También resulta llamativo el incremento de las relacionadas con la limpieza y la recogida de basura, que se han multiplicado por más de tres.\n\nA nuestro juicio, estos datos confirman lo que apuntaba el conferenciante: el problema no es tanto técnico como de planificación. Se han autorizado terrazas en calles residenciales sin valorar su impacto, y los servicios municipales trabajan de madrugada en zonas muy pobladas.\n\nPor todo ello, proponemos que no se concedan nuevas licencias de terraza en calles residenciales sin un estudio acústico previo, que la recogida de basura en esas zonas se traslade a primera hora de la mañana y que se instalen medidores de ruido cuyos datos sean públicos.",
  ),
];

// ---------- Tarea 2: genre pilihan — artikel, surat, ulasan, laporan (150–180 kata) ----------

const genre = (level: Lv, prompt: string, points: string[], model: string, ctx: Ctx = {}): Question => ({
  type: "write",
  task: E2,
  level,
  ...ctx,
  prompt: `${prompt} Escriba entre 150 y 180 palabras.`,
  minWords: 150,
  maxWords: 180,
  minutes: 30,
  checklist: [...points, "Ciri genre terpenuhi (judul, salam pembuka/penutup, atau format sesuai jenis teks).", `150–180 kata. ${SPELL}`],
  model,
});

const escritura2: Question[] = [
  genre(
    1,
    "Reseña. El club de lectura de la biblioteca de su barrio publica en su web reseñas escritas por los socios. Escriba una reseña de un libro que le haya marcado en la que: presente brevemente la obra y a su autor; resuma el argumento sin desvelar el final; valore sus puntos fuertes y débiles; y diga a qué tipo de lector se lo recomendaría.",
    ["Judul ulasan dan identitas buku (judul, penulis).", "Ringkasan alur tanpa membocorkan akhir cerita.", "Penilaian seimbang (lo mejor…, si acaso le reprocharía…).", "Rekomendasi dengan se lo recomendaría a quien + subjuntivo."],
    "Un pueblo lleno de voces\n\n«Pedro Páramo», del mexicano Juan Rulfo, es una novela breve que se lee en una tarde y se recuerda durante años. La descubrí en mi segundo año de español y, desde entonces, la he releído tres veces.\n\nLa historia comienza cuando Juan Preciado, cumpliendo la promesa que le hizo a su madre antes de morir, viaja a Comala para buscar a su padre, un tal Pedro Páramo. Pero el pueblo que encuentra está vacío, o eso parece, porque poco a poco empiezan a hablarle voces que no sabe de dónde proceden.\n\nLo mejor del libro es su atmósfera: Rulfo consigue que el lector sienta el calor, el silencio y la inquietud de Comala con muy pocas palabras. Si acaso le reprocharía algo, sería que la estructura, hecha de fragmentos desordenados, puede desconcertar en las primeras páginas.\n\nSe la recomendaría a quien no tenga miedo de perderse un poco y disfrute reconstruyendo una historia pieza a pieza. Quien busque una trama lineal, en cambio, quizá debería esperar.",
  ),
  genre(
    1,
    "Carta formal. Un festival internacional de cine que se celebra en su ciudad busca voluntarios para atender a los invitados extranjeros. Escriba una carta a la organización en la que: se presente; explique por qué quiere colaborar; describa su experiencia y sus idiomas; y pregunte por las condiciones de la colaboración.",
    ["Salam pembuka dan penutup formal (Estimados señores / Atentamente).", "Alasan dan pengalaman yang relevan dengan tugas relawan.", "Pertanyaan sopan dengan condicional (me gustaría saber si…, ¿podrían indicarme…?).", "Register usted/ustedes konsisten."],
    "Estimados señores:\n\nMe dirijo a ustedes en respuesta al anuncio publicado en su página web, en el que solicitan voluntarios para atender a los invitados del festival.\n\nMe llamo Sari Wulandari, tengo veintiocho años y resido en esta ciudad desde hace dos años, donde trabajo como profesora de inglés. El cine ha sido siempre una de mis grandes aficiones y, desde que llegué, no me he perdido ninguna edición del festival. Por eso me haría especial ilusión participar en él desde dentro.\n\nAdemás del español, hablo inglés con fluidez e indonesio, mi lengua materna, y tengo nociones de francés. En mi país colaboré durante tres años con un festival de cortometrajes, donde me encargaba de recibir a los directores en el aeropuerto y acompañarlos durante su estancia.\n\nMe gustaría saber cuántas horas al día habría que dedicar y si los voluntarios reciben algún tipo de formación previa. También les agradecería que me indicaran si es posible elegir los días de colaboración.\n\nQuedo a la espera de sus noticias.\n\nAtentamente,\nSari Wulandari",
  ),
  genre(
    2,
    "Artículo de opinión. La revista de su universidad abre un debate sobre la siguiente cuestión: «¿Deberían prohibirse los móviles en las aulas universitarias?». Escriba un artículo de opinión en el que: plantee el problema; exponga argumentos a favor y en contra de la prohibición; dé su opinión razonada; y proponga una alternativa.",
    ["Judul dan pembuka yang memancing minat.", "Argumen kedua sisi dengan penghubung (por un lado, por otro; ahora bien).", "Pendapat bernuansa (no creo que + subjuntivo, lo que sí me parece…).", "Alternatif konkret di penutup."],
    "Prohibir no es educar\n\nMientras el profesor explica, decenas de pantallas brillan bajo las mesas. No es extraño, pues, que cada vez más voces pidan prohibir los móviles en clase.\n\nLos partidarios de la prohibición tienen argumentos de peso. El móvil fragmenta la atención y, según algunos estudios, distrae no solo a quien lo usa, sino también a quienes se sientan a su lado. Ahora bien, en la universidad estudian adultos, y el móvil es también una herramienta: sirve para consultar un término o acceder a los materiales del curso.\n\nNo creo que una prohibición general sea la solución. Tratar a los universitarios como niños difícilmente les enseñará a gestionar su atención, que es precisamente lo que necesitarán en su vida profesional. Lo que sí me parece razonable es que cada profesor pacte con su grupo unas normas claras al inicio del curso, con momentos de trabajo sin pantallas y otros en los que el móvil forme parte de la actividad. Al fin y al cabo, el objetivo no es eliminar la tecnología, sino aprender a convivir con ella.",
  ),
  genre(
    2,
    "Carta al director. Ha leído en el periódico local que el último cine del centro de su ciudad cerrará el próximo mes para convertirse en un supermercado. Escriba una carta al director del periódico en la que: exprese su reacción ante la noticia; explique qué significa ese cine para la ciudad; analice las posibles causas del cierre; y proponga alguna solución.",
    ["Merujuk berita yang dibaca di awal.", "Reaksi emosional dengan subjuntivo (me entristece que…, es una pena que…).", "Analisis sebab yang seimbang, tidak hanya menyalahkan.", "Usulan dengan sería deseable que + imperfecto de subjuntivo."],
    "Señor director:\n\nHe leído con tristeza la noticia de que el cine Coliseo cerrará sus puertas el mes que viene para convertirse en un supermercado. Me entristece que la última sala del centro desaparezca sin que nadie haya intentado evitarlo.\n\nPara muchos vecinos, el Coliseo es mucho más que un negocio. En él vimos nuestras primeras películas, celebramos cumpleaños y, en los últimos años, disfrutamos de ciclos de cine en versión original que no se proyectan en ninguna otra parte. Su cierre dejará el centro todavía más vacío por las tardes.\n\nSería injusto culpar solo a los propietarios. Las plataformas digitales han cambiado nuestros hábitos y, seamos sinceros, muchos de los que hoy lamentamos el cierre llevábamos meses sin comprar una entrada.\n\nAun así, creo que todavía hay margen. Sería deseable que el ayuntamiento estudiara la compra o el alquiler del edificio para gestionarlo como espacio cultural, en colaboración con asociaciones y centros educativos. Otras ciudades lo han hecho con éxito.\n\nAtentamente,\nRaka Pradana",
  ),
  genre(
    3,
    "Informe. Usted trabaja en una empresa en la que muchos empleados nuevos abandonan su puesto durante el primer año. El comité de dirección le ha pedido un breve informe en el que: describa la situación; analice sus posibles causas; proponga un programa de mentoría para los recién llegados; y explique qué beneficios espera de él.",
    ["Format laporan: judul, tujuan, uraian, usulan.", "Register impersonal dan nominalisasi (la incorporación, la puesta en marcha).", "Usulan terperinci dengan se propone que + subjuntivo.", "Manfaat yang diharapkan dengan futuro atau condicional, disertai kehati-hatian (cabe esperar que…)."],
    "Propuesta de programa de mentoría para nuevas incorporaciones\n\nObjetivo\nEl presente informe analiza el abandono de los empleados durante su primer año y propone una medida para reducirlo.\n\nSituación actual\nEn las entrevistas de salida, la mayoría de quienes se marchan antes de cumplir un año alude a la sensación de aislamiento y a la falta de orientación en las primeras semanas. Muchos afirman que no sabían a quién dirigirse para resolver dudas básicas.\n\nPropuesta\nSe propone que cada nueva incorporación cuente durante sus seis primeros meses con un mentor voluntario de otro departamento, con al menos tres años de antigüedad. Mentor y recién llegado se reunirían una hora cada quince días, en horario laboral. Asimismo, sería conveniente que los mentores recibieran una breve formación previa y que su dedicación se reconociera en la evaluación anual.\n\nBeneficios esperados\nCabe esperar que el programa facilite la integración de los nuevos empleados y reduzca el abandono temprano. Además, permitiría aprovechar la experiencia de la plantilla veterana y reforzaría la comunicación entre departamentos.",
  ),
  genre(
    3,
    "Carta de recomendación. Una antigua compañera de trabajo, con la que colaboró durante tres años, opta a una beca para cursar un máster en el extranjero y le ha pedido una carta de recomendación. Escriba la carta dirigida al comité de selección en la que: explique de qué conoce a la candidata; destaque sus cualidades profesionales y personales con ejemplos concretos; mencione algún aspecto que podría mejorar; y justifique su recomendación.",
    ["Format surat resmi dan register sangat formal (Por la presente…, Me complace…).", "Kualitas didukung contoh konkret, bukan sekadar daftar sifat.", "Kekurangan disebut dengan halus dan dibingkai positif.", "Kesimpulan tegas (no dudo en recomendarla…, sin reserva alguna)."],
    "Estimados miembros del comité de selección:\n\nPor la presente, me complace recomendar a Dña. Nadia Rahman para la beca de estudios de posgrado que convoca su fundación.\n\nTrabajé con la Sra. Rahman durante tres años en el departamento de comunicación de una organización no gubernamental, donde ambas coordinábamos campañas de sensibilización. Durante ese tiempo pude comprobar su extraordinaria capacidad de trabajo y su rigor. Recuerdo especialmente una campaña sobre el acceso al agua potable que ella diseñó prácticamente sola cuando el equipo se redujo a la mitad, y que acabó siendo una de las más difundidas de la organización.\n\nA estas cualidades se suma una notable habilidad para trabajar con personas de culturas muy distintas. Si tuviera que señalar algún aspecto mejorable, diría que a veces le cuesta delegar, aunque precisamente un máster como el que desea cursar le ayudaría a desarrollar esa faceta.\n\nPor todo lo expuesto, no dudo en recomendarla sin reserva alguna. Quedo a su disposición para cualquier aclaración.\n\nAtentamente,\nDra. Ayu Kartika",
  ),
];

// =====================================================================
// Destrezas integradas: comprensión de lectura y expresión oral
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

const PRES = { prepSeconds: 240, speakSeconds: 300 };
const CONV = { speakSeconds: 300 };
const NEG = { prepSeconds: 60, speakSeconds: 300 };

// ---------- Tarea 1: presentasi berdasarkan teks ----------

const PRES_ASK = "Lea el texto y prepare una presentación oral de 3 a 5 minutos: exponga el tema, resuma las ideas principales y las distintas posturas, y dé su opinión de forma argumentada. No lea el texto en voz alta; utilice sus propias palabras.";
const PRES_CHECK = [
  "Pengantar yang menyebut tema dan struktur presentasi (Voy a hablar de…, en primer lugar…, para terminar…).",
  "Ide dan posisi dalam teks dirangkum dengan kata-kata sendiri (parafrase), bukan dibaca ulang.",
  "Pendapat pribadi yang beralasan dan bernuansa (a mi modo de ver, si bien…, no es que + subjuntivo, sino que…).",
  "Penutup yang merangkum dan penghubung wacana C1 (en cuanto a, por otra parte, en definitiva).",
];

const oral1: Question[] = [
  speak(O1, 1, PRES_ASK, PRES_CHECK,
    "Voy a hablar de la transformación de las bibliotecas públicas, un tema que me interesa especialmente porque soy usuaria habitual de la biblioteca de mi barrio.\nEl texto explica que, en los últimos años, muchas bibliotecas han dejado de ser solo un lugar donde se prestan libros. Hoy organizan talleres de informática, prestan herramientas o instrumentos e incluso acogen clubes de videojuegos. Frente a este cambio hay dos posturas. Por un lado, quienes lo defienden creen que la biblioteca tiene que adaptarse a las necesidades del barrio, porque de lo contrario se quedará vacía. Por otro, los críticos temen que pierda su identidad y que el silencio para leer y estudiar se convierta en un lujo. El texto menciona también una postura intermedia: separar las zonas ruidosas de las silenciosas sin olvidar que la lectura sigue siendo el objetivo principal.\nEn mi opinión, esta última es la más sensata. No me parece mal que la biblioteca ofrezca nuevos servicios; al contrario, para muchas personas mayores o para familias con pocos recursos puede ser el único espacio público donde aprender o reunirse gratis. Ahora bien, entiendo perfectamente la preocupación de los críticos. Cuando yo preparaba mis exámenes, la biblioteca era el único lugar tranquilo que tenía.\nEn definitiva, creo que la biblioteca puede cambiar sin traicionarse a sí misma, siempre que los nuevos servicios sirvan para acercar a la gente a la lectura y no para sustituirla.",
    PRES, { passage: "LA BIBLIOTECA YA NO ES (SOLO) UN LUGAR DE LIBROS\nEn los últimos años, muchas bibliotecas públicas han ampliado sus funciones. Además de prestar libros, organizan talleres de informática para mayores, prestan herramientas o instrumentos musicales, ofrecen salas para que los vecinos se reúnan e incluso acogen clubes de videojuegos. Sus defensores sostienen que la biblioteca debe responder a las necesidades reales del barrio y que, si no se adapta, acabará vacía. Los críticos, en cambio, temen que, a fuerza de hacer de todo, la biblioteca pierda su identidad y se convierta en un centro cívico más, y que el silencio necesario para leer y estudiar acabe siendo un lujo. Algunos bibliotecarios proponen una solución intermedia: separar los espacios ruidosos de los silenciosos y no olvidar que el fomento de la lectura sigue siendo su razón de ser." }),
  speak(O1, 1, PRES_ASK, PRES_CHECK,
    "El texto que he leído plantea una pregunta que seguramente se hacen muchos estudiantes: ¿se puede aprender un idioma viendo series?\nEn primer lugar, el autor recoge la opinión de muchos estudiantes que aseguran que las series en versión original les han ayudado más que las clases. Gracias a ellas, se acostumbran a distintos acentos, aprenden expresiones coloquiales que no aparecen en los libros y, sobre todo, disfrutan aprendiendo. En segundo lugar, presenta los matices de los profesores. Según ellos, ver una serie es una actividad bastante pasiva y, sin una base gramatical, se corre el riesgo de entender solo por encima. También advierten de que los subtítulos en la lengua materna pueden convertirse en una muleta. Por último, el texto propone combinar las dos cosas y pasar poco a poco de los subtítulos en la propia lengua a los subtítulos en el idioma que se estudia.\nYo estoy totalmente de acuerdo con esta conclusión, porque es exactamente lo que me pasó a mí. Empecé a ver series en español cuando ya tenía un nivel intermedio, y al principio solo entendía la mitad. Cuando cambié los subtítulos en indonesio por subtítulos en español, me costó muchísimo durante unas semanas, pero mi comprensión mejoró de forma increíble. Eso sí, no creo que hubiera llegado a este nivel sin las clases, sobre todo en lo que se refiere a la gramática y a la escritura.\nEn resumen, las series son un complemento magnífico, pero difícilmente sustituyen al estudio.",
    PRES, { passage: "¿SE PUEDE APRENDER UN IDIOMA VIENDO SERIES?\nLas plataformas de televisión han puesto al alcance de cualquiera miles de series en versión original. Muchos estudiantes de idiomas aseguran que ver series con subtítulos les ha ayudado más que años de clases: se familiarizan con acentos distintos, aprenden expresiones coloquiales que no aparecen en los manuales y, sobre todo, se divierten. Los profesores, sin embargo, introducen algunos matices. Recuerdan que ver una serie es una actividad fundamentalmente pasiva y que, sin una base gramatical previa, el alumno corre el riesgo de entender solo de forma superficial. Además, advierten de que los subtítulos en la lengua materna pueden convertirse en una muleta que impide escuchar de verdad. La recomendación más extendida es combinar ambas cosas: usar las series como complemento de un estudio estructurado y pasar progresivamente de los subtítulos en la lengua propia a los subtítulos en el idioma que se aprende." }),
  speak(O1, 2, PRES_ASK, [...PRES_CHECK, "Kosakata pendidikan (motivación, recompensa, alumnado, aprendizaje)."],
    "Mi presentación trata de la gamificación, es decir, del uso de técnicas propias de los videojuegos en las aulas: puntos, insignias, clasificaciones o niveles.\nSegún el texto, sus partidarios destacan que aumenta la motivación y citan casos de alumnos antes desinteresados que ahora participan con entusiasmo. Sin embargo, algunos pedagogos advierten de que, mal aplicada, la gamificación puede ser contraproducente. Por una parte, si los alumnos solo estudian para conseguir puntos, la motivación desaparece en cuanto se acaba la recompensa. Por otra, las clasificaciones públicas pueden desanimar a quienes siempre quedan los últimos. El texto concluye que lo valioso no son los premios, sino algunos rasgos del juego que sí ayudan a aprender: retos de dificultad adecuada, la posibilidad de equivocarse sin consecuencias graves y la información inmediata sobre los resultados.\nA mi modo de ver, el texto acierta al distinguir entre la superficie y el fondo del juego. Cuando yo estaba en el instituto, un profesor de matemáticas organizó una liga con puntos semanales. Las dos primeras semanas todos estábamos entusiasmados, pero luego los mismos cuatro alumnos ocupaban siempre los primeros puestos y el resto dejamos de intentarlo. En cambio, recuerdo con mucho cariño otra asignatura en la que podíamos repetir los ejercicios tantas veces como quisiéramos hasta resolverlos. Eso sí que me motivaba.\nEn definitiva, no se trata de convertir la clase en un videojuego, sino de aprender de los videojuegos lo que hace que no queramos dejar de jugar.",
    PRES, { passage: "JUGAR PARA APRENDER: LA GAMIFICACIÓN EN LAS AULAS\nPuntos, insignias, clasificaciones, niveles que se desbloquean... Las técnicas propias de los videojuegos han llegado a las aulas con la promesa de aumentar la motivación del alumnado. Sus partidarios citan experiencias en las que estudiantes antes desinteresados participan con entusiasmo y mejoran sus resultados. Sin embargo, algunos pedagogos advierten de que la gamificación mal entendida puede tener el efecto contrario. Si los alumnos solo estudian para conseguir puntos, la motivación desaparece en cuanto desaparece la recompensa. Las clasificaciones públicas, además, pueden desanimar a quienes siempre quedan en los últimos puestos. Muchos expertos coinciden en que el valor de la gamificación no está en los premios, sino en ciertos elementos del juego que sí favorecen el aprendizaje: los retos con un nivel de dificultad adecuado, la posibilidad de equivocarse sin consecuencias graves y la información inmediata sobre lo que se ha hecho bien o mal." }),
  speak(O1, 2, PRES_ASK, [...PRES_CHECK, "Kosakata perkotaan (urbanismo, servicios, desplazamientos, revalorizar)."],
    "Voy a presentar un modelo urbano del que se habla mucho últimamente: la llamada ciudad de los quince minutos.\nLa idea consiste en que cualquier persona pueda llegar a pie o en bicicleta, en un cuarto de hora, a todo lo que necesita en su día a día: el trabajo, la escuela, el médico, las tiendas y los parques. Según el texto, el objetivo es usar menos el coche, recuperar la vida de barrio y respirar un aire más limpio. Sin embargo, el modelo también tiene detractores. Algunos creen que no es realista, porque el empleo suele concentrarse en ciertas zonas de la ciudad. Otros temen un efecto secundario: que los barrios mejor equipados se encarezcan y expulsen a los vecinos con menos recursos. Para los urbanistas, la clave está en llevar servicios a los barrios que carecen de ellos, no solo en mejorar los que ya los tienen.\nPersonalmente, el modelo me parece atractivo, pero comparto la preocupación por el precio de la vivienda. Si solo se aplica en el centro, se convertirá en un privilegio. En mi ciudad, en Indonesia, la situación es casi la contraria: los servicios están muy concentrados y mucha gente pasa dos o tres horas al día en atascos. Allí, una idea como esta supondría un cambio enorme en la calidad de vida.\nEn conclusión, creo que el modelo merece la pena, siempre que vaya acompañado de políticas de vivienda que eviten que los vecinos de siempre tengan que marcharse.",
    PRES, { passage: "LA CIUDAD DE LOS QUINCE MINUTOS\nEl concepto de «ciudad de los quince minutos» propone que cualquier habitante pueda acceder a pie o en bicicleta, en un cuarto de hora, a los servicios básicos: el trabajo, la escuela, el centro de salud, los comercios y las zonas verdes. La idea, que algunas ciudades europeas han incorporado a sus planes urbanísticos, busca reducir el uso del coche, recuperar la vida de barrio y mejorar la calidad del aire. Sus detractores la consideran poco realista en ciudades donde los empleos se concentran en determinadas zonas y temen que, al revalorizar los barrios mejor equipados, acabe expulsando a los vecinos con menos recursos. Para los urbanistas que la defienden, el reto consiste en llevar los servicios a los barrios que hoy carecen de ellos, y no solo en mejorar los que ya los tienen." }),
  speak(O1, 3, PRES_ASK, [...PRES_CHECK, "Membedakan fakta, klaim, dan opini (sostienen que, alegan que, cabe matizar que)."],
    "El texto aborda un tema que nos afecta a todos como consumidores: la llamada obsolescencia programada, es decir, la supuesta práctica de diseñar productos para que dejen de funcionar al cabo de cierto tiempo.\nEl autor presenta tres posturas. Las organizaciones de consumidores sostienen que se trata de una estrategia deliberada para vender más, con un enorme coste ambiental en residuos electrónicos. Los fabricantes, en cambio, niegan esa intención y alegan que los productos duran menos porque los consumidores exigen que sean más baratos, más ligeros y con más prestaciones. Por último, algunos expertos consideran que discutir sobre la intención, algo muy difícil de demostrar, nos distrae del verdadero problema: muchos aparatos son difíciles de reparar, faltan piezas de recambio y las actualizaciones dejan anticuados dispositivos que funcionan perfectamente. Por eso, el debate se está desplazando hacia el derecho a reparar.\nYo coincido plenamente con esta tercera postura. Me resulta difícil creer que exista una conspiración generalizada, pero tampoco me convence del todo la explicación de los fabricantes. Hace dos años se me rompió la batería del móvil y, como venía pegada, me salía casi más barato comprar uno nuevo que repararlo. Nadie había planeado que se estropeara, quizá, pero sí que no se pudiera arreglar.\nEn definitiva, más que buscar culpables, habría que exigir productos que se puedan abrir, reparar y actualizar. Solo así el consumidor podrá decidir realmente cuándo sustituir un aparato.",
    PRES, { passage: "¿FABRICADOS PARA ROMPERSE?\nLa expresión «obsolescencia programada» designa la práctica de diseñar productos para que dejen de funcionar o queden anticuados al cabo de un tiempo, obligando así al consumidor a sustituirlos. Para muchas organizaciones de consumidores, se trata de una estrategia deliberada de ciertas empresas para aumentar sus ventas, con un enorme coste ambiental en forma de residuos electrónicos. Los fabricantes, por su parte, niegan que exista tal intención y alegan que la menor durabilidad responde a la demanda de productos más baratos, ligeros y con prestaciones cada vez mayores. Algunos expertos sostienen que el debate sobre la intencionalidad, difícil de demostrar, desvía la atención del verdadero problema: aunque nadie lo haya planeado, muchos aparatos son difíciles de reparar, las piezas de recambio escasean y las actualizaciones de software dejan obsoletos dispositivos que funcionan perfectamente. De ahí que el debate se esté desplazando hacia el llamado «derecho a reparar»." }),
  speak(O1, 3, PRES_ASK, [...PRES_CHECK, "Menimbang dua hak yang bertentangan (por un lado…, por otro; la cuestión de fondo es…)."],
    "Voy a hablar del derecho al olvido, un tema que enfrenta dos valores importantes: la intimidad de las personas y la libertad de información.\nEl texto parte de una observación sencilla. Antes, una noticia sobre un error cometido en la juventud acababa olvidada en un archivo; hoy basta con escribir un nombre en un buscador para que vuelva a aparecer décadas después. El derecho al olvido permite pedir, en determinadas circunstancias, que los buscadores dejen de mostrar enlaces a informaciones inexactas, irrelevantes u obsoletas. Para sus defensores, es una garantía imprescindible, ya que nadie debería cargar toda la vida con un error del pasado. Para algunos periodistas e historiadores, por el contrario, supone un riesgo para la libertad de información, porque podría permitir que personas poderosas borraran episodios incómodos. El texto termina señalando la cuestión de fondo: quién decide qué información ha dejado de ser relevante, una tarea que a menudo recae en las propias empresas tecnológicas.\nA mi juicio, ese último punto es el más preocupante. No me parece mal que exista este derecho; de hecho, creo que es necesario para personas anónimas que cometieron un error menor. Lo que me inquieta es que sea una empresa privada, y no un juez o un organismo independiente, quien tome esas decisiones. Además, habría que distinguir claramente entre un ciudadano corriente y un cargo público, cuyas actuaciones deben poder consultarse siempre.\nEn definitiva, el derecho al olvido me parece legítimo, siempre que se aplique con criterios transparentes y con garantías.",
    PRES, { passage: "EL DERECHO AL OLVIDO EN LA ERA DIGITAL\nAntes, una noticia sobre un error cometido en la juventud acababa olvidada en la hemeroteca. Hoy, basta con escribir un nombre en un buscador para que reaparezca, años o décadas después. El llamado «derecho al olvido» permite a los ciudadanos solicitar, en determinadas circunstancias, que los buscadores dejen de mostrar enlaces a informaciones sobre ellos que resulten inexactas, irrelevantes u obsoletas. Para sus defensores, es una garantía imprescindible: nadie debería cargar de por vida con un error del pasado. Para algunos periodistas e historiadores, en cambio, supone un riesgo para la libertad de información y puede facilitar que personas con poder borren episodios incómodos de su biografía. La cuestión de fondo es quién decide qué información ha dejado de ser relevante y con qué criterios, una tarea que, en la práctica, recae a menudo en las propias empresas tecnológicas." }),
];

// ---------- Tarea 2: percakapan dengan penguji tentang tema ----------

const CONV_ASK = "Converse con el examinador durante 4–6 minutos sobre el tema. Responda a sus preguntas con ejemplos de su experiencia, matice sus opiniones y reaccione a las objeciones que le plantee.";
const CONV_CHECK = [
  "Menjawab setiap pertanyaan secara langsung lalu mengembangkannya dengan contoh.",
  "Pengalaman pribadi dengan berbagai pasado dan hipotesis (si hubiera…, habría…).",
  "Menanggapi keberatan penguji (Tiene razón en que…, aun así…; Yo no lo diría así…).",
  "Strategi percakapan alami (A ver, cómo te lo diría…, lo que quiero decir es que…).",
];
const topic = (tema: string, questions: string[]) => ({ passage: `TEMA\n${tema}\n\nPREGUNTAS DEL EXAMINADOR\n${questions.map((q) => `- ${q}`).join("\n")}` });

const oral2: Question[] = [
  speak(O2, 1, CONV_ASK, CONV_CHECK,
    "Pues, la verdad, voy a la biblioteca de mi barrio casi todas las semanas, aunque no siempre a por libros. Muchas veces voy a estudiar, porque en casa hay demasiadas distracciones, y otras para consultar revistas que no podría pagar.\nSi pudiera añadir un servicio, sería un intercambio de idiomas. Hay muchos extranjeros en el barrio que, como yo, necesitan practicar, y muchos españoles que quieren aprender inglés o francés. La biblioteca sería el lugar perfecto, porque es neutral y gratuito.\n¿Si los libros en papel van a desaparecer? Yo no lo creo. Se dijo lo mismo cuando aparecieron los libros electrónicos, y el papel sigue ahí. Es verdad que leo noticias en el móvil, pero las novelas las prefiero en papel. Me cuesta concentrarme en una pantalla durante horas, y además me gusta subrayar y escribir en los márgenes.\nAhora bien, si usted me pregunta por los diccionarios o las enciclopedias, ahí sí le doy la razón. Hace años que nadie las consulta en papel, y tiene sentido.",
    CONV, topic("Las bibliotecas públicas y la lectura.", ["¿Qué uso hace usted de las bibliotecas?", "Si pudiera añadir un servicio a la biblioteca de su barrio, ¿cuál sería?", "¿Cree que los libros en papel acabarán desapareciendo?"])),
  speak(O2, 1, CONV_ASK, CONV_CHECK,
    "Fuera de clase, lo que más me ha ayudado ha sido la música. Empecé escuchando canciones de pop latino y buscando las letras en internet, y así aprendí un montón de expresiones. Luego vinieron las series y, desde hace un año, hago un intercambio con una chica de Valencia por videollamada.\nA un estudiante de español le recomendaría una serie con mucho diálogo cotidiano, por ejemplo una comedia ambientada en una comunidad de vecinos. Las series policiacas están bien, pero tienen mucho vocabulario técnico y la gente habla muy deprisa.\nEn cuanto a si se puede aprender un idioma solo, creo que depende de lo que entendamos por aprender. Para entender y comunicarse, sí, sobre todo si uno es constante y tiene contacto con hablantes nativos. Pero para escribir con corrección o preparar un examen como este, alguien tiene que corregirte. Yo, por ejemplo, estuve años diciendo «me recuerdo de» hasta que una profesora me lo corrigió. Si hubiera estudiado solo, probablemente seguiría diciéndolo.",
    CONV, topic("Aprender idiomas fuera del aula.", ["¿Cómo ha aprendido usted español fuera de clase?", "¿Qué serie o película recomendaría a un estudiante de español y por qué?", "¿Es posible aprender bien un idioma de forma autodidacta?"])),
  speak(O2, 2, CONV_ASK, [...CONV_CHECK, "Membedakan motivasi internal dan eksternal dengan contoh."],
    "Sí, recuerdo muy bien un proyecto que hicimos en el instituto. Teníamos que crear un periódico del colegio en grupos, y cada grupo se encargaba de una sección. Nunca había trabajado tanto ni me había divertido tanto, y creo que fue porque sentíamos que el trabajo era nuestro y que lo iba a leer gente de verdad.\n¿Los premios? Funcionan a corto plazo, de eso no hay duda. Pero creo que pueden ser peligrosos si se convierten en el único motivo. Lo he visto con mi sobrino: en su colegio les dan pegatinas por cada libro que leen, y él escoge siempre los más cortos para tener más pegatinas. O sea, lee más, pero no lee mejor.\nEn cuanto a los videojuegos, no estoy en contra de que se usen en clase, siempre que sea con un objetivo claro. Hay juegos de estrategia o de simulación que enseñan historia o economía mejor que un libro. Usted me dirá que los niños ya pasan demasiadas horas delante de una pantalla, y tiene razón. Por eso, yo los limitaría a actividades concretas, y no como sustituto de la clase.",
    CONV, topic("La motivación en el aprendizaje.", ["¿Recuerda alguna actividad escolar que le motivara especialmente?", "¿Cree que los premios y las recompensas ayudan a aprender?", "¿Qué papel deberían tener los videojuegos en la educación?"])),
  speak(O2, 2, CONV_ASK, [...CONV_CHECK, "Membandingkan kota sendiri dengan model yang dibahas."],
    "Ahora mismo vivo en un barrio bastante bien equipado. Tengo el supermercado, la farmacia y el centro de salud a menos de diez minutos andando. Lo que me queda lejos es la universidad, a unos cuarenta minutos en metro, y el parque grande, que está al otro lado de la ciudad.\n¿Si me gustaría vivir en una ciudad así? Sin duda. Desde que vivo aquí casi no uso el transporte, camino mucho más y conozco a los comerciantes del barrio, algo que en mi ciudad natal era impensable. Eso sí, me preocupa lo que dice usted del precio. Si todo el mundo quiere vivir en esos barrios, los alquileres se dispararán.\nEn Indonesia la situación es muy diferente. En ciudades como Yakarta, muchos trabajadores viven en las afueras porque el centro es carísimo, y pasan horas en el tráfico cada día. Se ha invertido en transporte público, pero creo que todavía queda mucho por hacer para que los barrios periféricos tengan servicios propios. Si los tuvieran, mucha gente no necesitaría desplazarse tanto.",
    CONV, topic("La vida en la ciudad y los desplazamientos.", ["¿Cuánto tarda usted en llegar a los servicios que utiliza a diario?", "¿Le gustaría vivir en una ciudad de los quince minutos? ¿Qué inconvenientes vería?", "¿Cómo es la situación en las ciudades de su país?"])),
  speak(O2, 3, CONV_ASK, [...CONV_CHECK, "Menimbang tanggung jawab berbagai pihak tanpa menyederhanakan."],
    "Sí, me pasó con una impresora. Dejó de funcionar a los dos años y, cuando la llevé a arreglar, me dijeron que la pieza costaba casi lo mismo que una impresora nueva. Al final la tiré, y me quedé con muy mala sensación.\nIntento reparar siempre que puedo, aunque reconozco que no siempre es fácil. Con la ropa o los zapatos lo hago sin pensarlo, porque hay sastres y zapateros en mi barrio. Con los aparatos electrónicos es otra historia, porque cada vez hay menos talleres.\n¿Quién es responsable? A ver, yo diría que todos, pero no en la misma medida. Los fabricantes tienen la mayor responsabilidad, porque son quienes diseñan los productos. Los gobiernos deberían obligarles a garantizar piezas de recambio durante años. Y los consumidores, bueno, también tenemos nuestra parte: si siempre queremos el último modelo, aunque el anterior funcione, estamos alimentando el problema. Usted dirá que el consumidor no tiene información suficiente, y es cierto. Por eso creo que sería muy útil una etiqueta que indicara, en el momento de la compra, lo fácil o difícil que es reparar cada producto.",
    CONV, topic("Consumo, reparación y residuos.", ["¿Ha tenido algún aparato que se estropeara antes de lo esperado?", "¿Suele reparar sus cosas o prefiere sustituirlas?", "¿A quién corresponde la mayor responsabilidad: a las empresas, a los gobiernos o a los consumidores?"])),
  speak(O2, 3, CONV_ASK, [...CONV_CHECK, "Saran dengan subjuntivo (le aconsejaría que…, es fundamental que…)."],
    "Hasta hace poco no me preocupaba demasiado, pero un día busqué mi nombre en internet y apareció una foto de una fiesta de hace diez años que yo ni recordaba. No era nada grave, pero me hizo pensar en lo poco que controlamos nuestra propia imagen.\nEntre la intimidad y la información, no creo que una deba primar siempre sobre la otra. Depende de quién sea la persona y de qué tipo de información se trate. Si hablamos de un político que cometió una irregularidad en su cargo, el interés público pesa más. Si hablamos de alguien anónimo que tuvo un problema con la justicia a los veinte años y ya cumplió su pena, me parece justo que pueda pasar página.\nA un adolescente le aconsejaría que, antes de publicar algo, se preguntara si le importaría que lo viera su futuro jefe o su abuela. Y, sobre todo, que no publique nada en caliente, cuando está enfadado o triste. Es verdad, como dice usted, que los jóvenes no suelen escuchar estos consejos. Por eso creo que sería más eficaz que lo trabajaran en el colegio con casos reales.",
    CONV, topic("La privacidad en internet.", ["¿Le preocupa la información que hay sobre usted en internet?", "¿Qué debería prevalecer: el derecho a la intimidad o el derecho a la información?", "¿Qué consejos daría a un adolescente sobre lo que publica en las redes?"])),
];

// ---------- Tarea 3: negosiasi dan mengambil keputusan ----------

const NEG_ASK = "Lea la situación y las opciones. Elija la que le parezca más adecuada y explique por qué descarta las demás. El examinador defenderá otra opción: negocie con él hasta llegar a un acuerdo.";
const NEG_CHECK = [
  "Memilih satu opsi dengan alasan jelas dan menolak opsi lain beserta alasannya.",
  "Membandingkan opsi (resulta más… que…, tanto… como…, en cambio).",
  "Menanggapi keberatan dan bernegosiasi (Entiendo su punto de vista, pero…; ¿Y si…?; Estaría dispuesto a… siempre que + subjuntivo).",
  "Mencapai kesepakatan dan merangkumnya di akhir (Entonces, quedamos en que…).",
];
const options = (situation: string, list: string[]) => ({ passage: `SITUACIÓN\n${situation}\n\nOPCIONES\n${list.join("\n")}` });

const oral3: Question[] = [
  speak(O3, 1, NEG_ASK, NEG_CHECK,
    "Yo elegiría el álbum con fotos y mensajes de todos los compañeros. Conozco a Manuel desde hace ocho años y sé que es una persona muy sentimental. Un objeto así lo guardará toda la vida, mientras que una cena se olvida enseguida.\nEl viaje al balneario está bien, pero no sabemos si a él le gustan ese tipo de sitios, y además se lleva casi todo el presupuesto. La bicicleta eléctrica me parece demasiado personal; ¿y si ya tiene una o no le apetece montar en bici?\nUsted prefiere la cena de despedida, ¿verdad? Entiendo su punto de vista. Es una ocasión para estar todos juntos y despedirnos de él como se merece. Pero fíjese, la cena no es incompatible con el álbum. El álbum apenas cuesta dinero, solo tiempo para reunir las fotos y los mensajes. ¿Y si hacemos las dos cosas? Organizamos la cena con parte del presupuesto y, a los postres, le entregamos el álbum. Sería un momento muy emotivo.\nSi le parece bien, yo me encargo de recoger los mensajes y usted de reservar el restaurante. Entonces quedamos en que hacemos la cena y le damos el álbum allí mismo.",
    NEG, options("Manuel, un compañero de su departamento, se jubila el mes que viene después de treinta años en la empresa. Los compañeros han reunido 400 euros para despedirlo y usted y el examinador deben decidir qué hacer.", ["A. Un fin de semana en un balneario para él y su pareja (unos 380 €).", "B. Un álbum con fotografías y mensajes de todos los compañeros.", "C. Una bicicleta eléctrica, aunque habría que pedir más dinero a los compañeros.", "D. Una cena de despedida en un restaurante con todo el departamento."])),
  speak(O3, 1, NEG_ASK, NEG_CHECK,
    "Para mí, la mejor opción es la fiesta en la academia con comida de los países de los alumnos. Somos de nacionalidades muy distintas y sería una forma estupenda de conocernos mejor. Además, es la opción más barata y la que permite participar a todo el mundo, incluso a quienes tienen poco dinero.\nLa excursión al pueblo es interesante, pero dura todo el día, y muchos compañeros trabajan los sábados. El karaoke puede ser divertido, aunque sé que algunos alumnos son muy tímidos y lo pasarían mal. Y la exposición con cena me parece cara para un estudiante.\nUsted defiende la excursión porque permite practicar español fuera del aula, y en eso tiene toda la razón. Lo que me preocupa es que vaya poca gente. ¿Qué le parece si hacemos la excursión otro día, de forma voluntaria, y dejamos la fiesta como actividad oficial de fin de curso? Así nadie se queda fuera.\nY, si quiere, en la fiesta cada uno podría explicar en español cómo se prepara su plato. De este modo también practicaríamos el idioma.\nEntonces, ¿estamos de acuerdo? Fiesta para todos y excursión opcional.",
    NEG, options("La academia de español en la que estudian quiere organizar una actividad de fin de curso para los alumnos de todos los niveles, de muchas nacionalidades distintas. Usted y el examinador forman parte de la comisión que debe elegirla.", ["A. Una excursión de un día a un pueblo cercano, con visita guiada.", "B. Una fiesta en la academia en la que cada alumno traiga un plato típico de su país.", "C. Un concurso de karaoke con canciones en español.", "D. La visita a una exposición seguida de una cena en un restaurante (unos 35 € por persona)."])),
  speak(O3, 2, NEG_ASK, [...NEG_CHECK, "Menilai bahasa slogan (tono, juego de palabras, público destinatario)."],
    "De los cuatro eslóganes, yo me quedaría con «Compra lo justo, disfruta lo bueno». Me parece el más adecuado para un público joven porque es positivo y no culpabiliza a nadie. Hay un juego de palabras con «lo justo», que significa a la vez «la cantidad necesaria» y «lo que es justo», y eso lo hace fácil de recordar.\n«Lo que tiras también lo pagas» es claro, pero apela solo al dinero, y no creo que sea lo que más motive a los jóvenes. «Cada día, en tu basura, una comida entera» me resulta demasiado negativo; los mensajes que hacen sentir culpable a la gente suelen provocar rechazo.\nUsted prefiere «Tu nevera tiene memoria: ¿y tú?», porque es original y despierta la curiosidad. Estoy de acuerdo en que es el más creativo, pero temo que no se entienda a la primera. En un cartel en la calle tenemos dos o tres segundos para captar la atención.\nPropongo una solución intermedia: usamos «Compra lo justo, disfruta lo bueno» como eslogan principal del cartel, y su frase en las redes sociales, donde hay más espacio para explicarla. ¿Le parece bien? Pues quedamos así.",
    NEG, options("El ayuntamiento prepara una campaña contra el desperdicio de alimentos dirigida a jóvenes de 18 a 30 años y debe elegir el eslogan para los carteles. Usted y el examinador forman parte del jurado.", ["A. «Lo que tiras también lo pagas.»", "B. «Tu nevera tiene memoria: ¿y tú?»", "C. «Compra lo justo, disfruta lo bueno.»", "D. «Cada día, en tu basura, una comida entera.»"])),
  speak(O3, 2, NEG_ASK, [...NEG_CHECK, "Argumen berdasarkan jumlah penerima manfaat dan keberlanjutan."],
    "Yo destinaría el dinero a las placas solares. Sé que no es la opción más llamativa, pero es la única que genera un beneficio a largo plazo. Si el centro ahorra en la factura de la luz cada año, ese dinero podrá invertirse después en actividades. Es pan para hoy y también para mañana.\nRenovar el sonido y la iluminación del salón de actos estaría bien, aunque solo beneficia a quienes organizan espectáculos. La sala de estudio abierta las veinticuatro horas me genera dudas, porque exigiría personal de seguridad por la noche y eso supone un gasto que el presupuesto no cubre.\nUsted defiende los talleres para mayores, y reconozco que es la opción con un impacto social más directo. Muchas personas mayores del barrio viven solas, y los talleres les darían un motivo para salir de casa. Lo que me preocupa es que, pasado un año, el dinero se haya acabado y los talleres desaparezcan.\nPodríamos llegar a un acuerdo: invertimos la mayor parte en las placas y, con el resto, financiamos los talleres durante seis meses. Cuando empecemos a ahorrar en la luz, ese dinero servirá para mantenerlos. ¿Está de acuerdo? Perfecto.",
    NEG, options("El centro cultural de su barrio ha recibido una subvención de 20.000 euros. Usted y el examinador, como miembros del consejo de usuarios, deben decidir en qué invertirla.", ["A. Renovar el equipo de sonido e iluminación del salón de actos (18.000 €).", "B. Crear una sala de estudio abierta las 24 horas (20.000 € el primer año).", "C. Un programa de talleres gratuitos para mayores durante un año (20.000 €).", "D. Instalar placas solares para reducir la factura eléctrica (14.000 €)."])),
  speak(O3, 3, NEG_ASK, [...NEG_CHECK, "Menimbang kriteria yang saling bertentangan (mérito, necesidad, viabilidad) secara halus."],
    "Es una decisión difícil, porque los cuatro perfiles tienen méritos. Aun así, yo me inclinaría por la candidata B, la que tiene experiencia en una ONG y propone un proyecto en una zona rural. La beca está destinada a la investigación social, y ella es la única que conoce de primera mano la realidad que quiere estudiar. Su expediente es más modesto, pero no creo que las notas sean el mejor indicador de lo que alguien puede aportar sobre el terreno.\nEl candidato A tiene un expediente brillante, pero nunca ha salido del aula. Y en el caso de D, me parece más justo que la beca vaya a alguien que todavía no ha recibido ninguna ayuda.\nUsted defiende a la candidata C, y entiendo perfectamente por qué. Que sea la primera de su familia en ir a la universidad dice mucho de su esfuerzo, y una beca así podría cambiarle la vida. Lo que me frena es que su proyecto todavía está poco definido, y el comité tiene que justificar que el dinero se invierta en una investigación viable.\n¿Qué le parece esta propuesta? Damos la beca a B, pero proponemos que C reciba una ayuda para preparar mejor su proyecto y se presente el año que viene con más posibilidades. Si el reglamento lo permite, creo que sería la solución más justa para ambas.",
    NEG, options("Una fundación concede una única beca de un año para un proyecto de investigación social. Usted y el examinador forman parte del comité y deben elegir entre cuatro finalistas.", ["A. Expediente académico excelente; sin experiencia práctica; proyecto sobre el uso de las redes sociales en la universidad.", "B. Expediente medio; cinco años de experiencia en una ONG; proyecto sobre el acceso a la sanidad en zonas rurales.", "C. Primera persona de su familia en ir a la universidad; buen expediente; proyecto ambicioso pero todavía poco definido.", "D. Varias publicaciones científicas; recibió otra beca el año pasado; proyecto sólido sobre vivienda juvenil."])),
  speak(O3, 3, NEG_ASK, [...NEG_CHECK, "Mengusulkan uji coba atau kompromi bertahap dengan syarat (a condición de que, siempre y cuando + subjuntivo)."],
    "Antes de elegir, creo que conviene preguntarse por qué la gente está agotada. Si el problema es el exceso de trabajo, la única solución real es la B, contratar a dos personas más. Por eso es mi opción preferida, aunque sea la más cara. Las demás medidas alivian los síntomas, pero no atacan la causa.\nProhibir los correos fuera del horario me parece positivo, pero insuficiente. Si hay demasiado trabajo, la gente simplemente trabajará más rápido y con más estrés durante la jornada. El apoyo psicológico es necesario, desde luego, pero no puede ser la respuesta de una empresa a un problema que ella misma ha creado.\nUsted propone la semana de cuatro días, y reconozco que tiene argumentos. Hay empresas que la han probado con buenos resultados. Ahora bien, si ya estamos desbordados en cinco días, no veo cómo vamos a hacer el mismo trabajo en cuatro sin contratar a nadie.\nLe propongo lo siguiente. Contratamos primero a una persona, no a dos, para reducir el coste, y aplicamos ya la desconexión fuera del horario, que no cuesta nada. Dentro de seis meses evaluamos la situación y, siempre y cuando la carga de trabajo se haya normalizado, probamos la semana de cuatro días. ¿Le parece un buen punto de partida? Estupendo, entonces lo presentamos así a la dirección.",
    NEG, options("En su empresa, una encuesta interna revela que la mayoría de los empleados se siente agotada por la carga de trabajo. Usted y el examinador, como representantes de la plantilla, deben proponer a la dirección una única medida prioritaria.", ["A. Prohibir el envío de correos y mensajes de trabajo fuera del horario laboral.", "B. Contratar a dos personas más para el departamento con más carga.", "C. Probar durante seis meses una semana laboral de cuatro días sin reducción de sueldo.", "D. Ofrecer un servicio gratuito de apoyo psicológico a todos los empleados."])),
];

// =====================================================================
// Tambahan bank soal: agar setiap tarea objektif punya minimal 15 soal (5 per tahap)
// =====================================================================

// ---------- Lectura Tarea 1 (tambahan) ----------

const HUERTO =
  "NORMAS DEL HUERTO URBANO COMUNITARIO «EL ALMENDRO»\n\n1. Adjudicación. Las parcelas se adjudicarán por sorteo entre los vecinos del distrito que lo soliciten. Cada hogar podrá optar a una sola parcela, que se cederá por un periodo de dos años no prorrogable. Una vez finalizado ese periodo, el adjudicatario podrá volver a presentarse al sorteo.\n2. Cultivos. Solo se permite el cultivo de hortalizas, hierbas aromáticas y flores. Queda prohibido plantar árboles, así como utilizar pesticidas o abonos químicos de cualquier tipo.\n3. Riego. El agua es un bien compartido. El riego se realizará únicamente a primera hora de la mañana o al atardecer, y siempre mediante el sistema de goteo instalado en cada parcela.\n4. Mantenimiento. Además de cuidar su parcela, cada usuario deberá dedicar dos horas al mes al mantenimiento de las zonas comunes. Quien acumule tres faltas sin justificar perderá la parcela.\n5. Cosecha. Los productos obtenidos serán para consumo propio o para donarlos al banco de alimentos del barrio. No está permitida su venta.";

const BICIS =
  "CONDICIONES DE USO DEL SERVICIO PÚBLICO DE BICICLETAS «RUEDA»\n\nAlta en el servicio. Podrán darse de alta las personas mayores de dieciséis años; los menores de edad necesitarán, además, la autorización firmada de su padre, madre o tutor legal. La tarifa anual incluye los primeros treinta minutos de cada trayecto; a partir de ese momento, se cobrará una cantidad por cada fracción adicional de quince minutos.\nUso. Las bicicletas podrán devolverse en cualquier estación que tenga anclajes libres. Si la estación de destino está completa, el usuario podrá solicitar desde la aplicación diez minutos adicionales sin coste para dirigirse a la estación más próxima. Ningún trayecto podrá superar las dos horas; superado ese límite, se aplicará una penalización y, en caso de reincidencia, la suspensión temporal del abono.\nIncidencias. Cualquier avería que se detecte deberá comunicarse a través de la aplicación antes de retirar la bicicleta. Los daños no comunicados se atribuirán al último usuario que la haya utilizado.\nResponsabilidad. El usuario es responsable de la bicicleta desde que la retira hasta que la ancla correctamente. En caso de robo, deberá presentar la denuncia ante la policía en un plazo de veinticuatro horas; de lo contrario, se le cobrará el valor íntegro de la bicicleta.";

const RESIDENCIA =
  "CONVOCATORIA DE RESIDENCIAS ARTÍSTICAS «CASA DEL MOLINO» (EXTRACTO)\n\nPrimera. Objeto. La Fundación convoca cuatro residencias de tres meses destinadas a creadores que desarrollen un proyecto en el ámbito de las artes visuales, la escritura o la música. La residencia incluye alojamiento, un espacio de trabajo y una dotación económica de 1.500 euros mensuales.\nSegunda. Requisitos. Podrán concurrir las personas mayores de edad que no hayan disfrutado de esta misma residencia en las tres convocatorias anteriores. Los proyectos colectivos se admitirán siempre que el número de integrantes no exceda de dos, en cuyo caso la dotación se repartirá entre ambos.\nTercera. Obligaciones. Los residentes se comprometen a residir en la Casa durante al menos el ochenta por ciento del periodo concedido. Las ausencias que superen ese margen deberán ser autorizadas previamente por la dirección y conllevarán la reducción proporcional de la dotación. Al término de la estancia, cada residente presentará una memoria de actividades y realizará una actividad abierta al público, cuyo formato podrá acordar libremente con la Fundación.\nCuarta. Resultados. La propiedad intelectual de las obras resultantes corresponderá íntegramente a sus autores. No obstante, estos se comprometen a hacer constar el apoyo de la Fundación en cualquier difusión posterior de la obra.\nQuinta. Incompatibilidades. La residencia es incompatible con cualquier otra ayuda destinada al mismo proyecto, salvo que se trate de premios concedidos con anterioridad a la presente convocatoria.";

const lectura1b: Question[] = [
  ...choose(L1, 1, { passage: HUERTO }, [
    ["Cuando termina el periodo de dos años, el usuario…", ["puede volver a participar en el sorteo.", "renueva la parcela de forma automática.", "puede ceder la parcela a otro vecino."], "Masa pakai dua tahun «no prorrogable» (tidak bisa diperpanjang), tetapi «podrá volver a presentarse al sorteo». Perpanjangan otomatis justru dilarang."],
    ["Según las normas, ¿qué se puede hacer con lo que se cosecha?", ["Donarlo al banco de alimentos del barrio.", "Venderlo a otros usuarios del huerto a bajo precio.", "Usarlo solo en las comidas comunitarias del huerto."], "Hasil panen untuk dikonsumsi sendiri atau disumbangkan ke banco de alimentos; «No está permitida su venta», walau murah sekalipun."],
  ]),
  ...choose(L1, 2, { passage: BICIS }, [
    ["Un usuario llega a su estación de destino y no hay ningún anclaje libre. ¿Qué puede hacer?", ["Pedir en la aplicación unos minutos gratuitos para ir a otra estación.", "Dejar la bicicleta junto a la estación y avisar por la aplicación.", "Quedarse la bicicleta hasta el día siguiente sin penalización."], "Jika stasiun penuh, pengguna boleh meminta «diez minutos adicionales sin coste» untuk ke stasiun terdekat. Sepeda harus dikembalikan ke anclaje; meninggalkannya di samping stasiun bukan pilihan yang disebut aturan."],
    ["Si a un usuario le roban la bicicleta y no lo denuncia en veinticuatro horas…", ["tendrá que pagar el valor completo de la bicicleta.", "se le suspenderá el abono temporalmente.", "perderá el abono de forma definitiva."], "«De lo contrario, se le cobrará el valor íntegro de la bicicleta». Penangguhan abono adalah sanksi untuk pelanggaran batas dua jam yang berulang."],
  ]),
  ...choose(L1, 3, { passage: RESIDENCIA }, [
    ["Dos ilustradoras quieren presentar un proyecto conjunto. Según las bases…", ["pueden hacerlo, pero recibirán entre las dos una sola dotación.", "deben presentar cada una una solicitud independiente.", "cada una recibirá 1.500 euros mensuales."], "Proyek kolektif boleh asal anggotanya tidak lebih dari dua, «en cuyo caso la dotación se repartirá entre ambos»: satu dana dibagi berdua, bukan masing-masing 1.500 euro."],
    ["¿Qué ocurre si un residente se ausenta de la Casa más tiempo del permitido?", ["Necesita un permiso previo de la dirección y cobrará menos.", "Pierde automáticamente la residencia.", "Debe devolver toda la dotación recibida."], "Ketidakhadiran di atas batas harus «autorizadas previamente» dan berakibat «reducción proporcional de la dotación». Residensi tidak otomatis hilang dan dana tidak dikembalikan seluruhnya."],
    ["Una escritora obtuvo un premio por su proyecto antes de que se publicara esta convocatoria. Según las bases…", ["puede compatibilizar ese premio con la residencia.", "debe renunciar al premio para optar a la residencia.", "solo puede optar si el premio es inferior a la dotación."], "Residensi tidak boleh digabung dengan bantuan lain untuk proyek yang sama, «salvo que se trate de premios concedidos con anterioridad». Besarnya hadiah tidak menjadi syarat."],
  ]),
];

// ---------- Lectura Tarea 2 (tambahan) ----------

const COSAS =
  "BIBLIOTECAS DE COSAS\n\nMuchos de los objetos que compramos pasan la mayor parte de su vida guardados. Un taladro, una escalera o una máquina de hacer helados se usan apenas unas horas al año y, sin embargo, cada hogar tiene el suyo en algún armario. (1) ______\nEl funcionamiento es parecido al de una biblioteca tradicional. Los socios pagan una cuota modesta y pueden llevarse prestados durante unos días taladros, tiendas de campaña, máquinas de coser o incluso instrumentos musicales. (2) ______ Algunas, además, organizan talleres en los que los voluntarios enseñan a reparar los objetos que se estropean.\nNo todo son ventajas. Los objetos se desgastan con el uso intensivo y no siempre se devuelven en buen estado. (3) ______ Con todo, quienes participan en estas iniciativas aseguran que lo más valioso no es el ahorro, sino la sensación de formar parte de una comunidad.";
const COSAS_FR = [
  "A diferencia de las bibliotecas tradicionales, no exigen a los usuarios que se hagan socios.",
  "De esa paradoja nacieron las llamadas bibliotecas de cosas, que prestan objetos en lugar de libros.",
  "Por eso, muchas bibliotecas de este tipo piden una pequeña fianza, que se devuelve cuando el objeto regresa en buen estado.",
  "Por esa razón, los socios no tienen que pagar nada por el servicio.",
  "El catálogo puede consultarse por internet, y cada objeto se reserva con antelación, igual que un libro.",
];

const ABURRIRSE =
  "EL DERECHO A ABURRIRSE\n\nMuchos padres viven el aburrimiento de sus hijos como un pequeño fracaso. Llenan sus tardes de actividades extraescolares y, cuando por fin queda un rato libre, ofrecen una pantalla a la primera queja. (1) ______\nSin embargo, cada vez más psicólogos y educadores defienden que el aburrimiento cumple una función valiosa. Es precisamente en esos momentos vacíos cuando un niño se ve obligado a inventar un juego, a observar lo que le rodea o a seguir el hilo de sus propios pensamientos. (2) ______\nEsto no significa que haya que dejar a los niños abandonados a su suerte ni renunciar a las actividades organizadas, que tienen un valor indudable. (3) ______ Al fin y al cabo, aprender a estar con uno mismo sin estímulos externos es una habilidad que también necesitarán de adultos.";
const ABURRIRSE_FR = [
  "Dicho de otro modo, el aburrimiento sería el terreno en el que germinan la imaginación y la autonomía.",
  "Estas actividades, por tanto, deberían suprimirse por completo del horario infantil.",
  "Se trata, más bien, de reservar espacios sin planificar y de tolerar las primeras quejas sin correr a remediarlas.",
  "Detrás de esta actitud suele estar la idea de que un niño que no hace nada está perdiendo el tiempo.",
  "A esa edad, en cambio, los niños todavía no son capaces de inventar sus propios juegos.",
];

const INEDITOS =
  "EL RESULTADO QUE NADIE QUIERE PUBLICAR\n\nImaginemos a un equipo que dedica dos años a comprobar si un fármaco mejora la memoria y concluye que no tiene ningún efecto. Desde el punto de vista del conocimiento, el hallazgo es valioso, pues evita que otros investigadores pierdan tiempo y dinero en la misma vía. (1) ______\nEste fenómeno, conocido como sesgo de publicación, tiene consecuencias que van más allá de la frustración de los autores. Si solo salen a la luz los estudios que encuentran algún efecto, la imagen que la comunidad científica se forma de un tratamiento puede resultar mucho más optimista de lo que justifican los datos. (2) ______\nEn los últimos años han surgido diversas iniciativas para corregir esta distorsión. Algunas revistas aceptan ahora los artículos antes de conocer sus resultados, basándose únicamente en la calidad del diseño experimental. (3) ______ Queda por ver si estas medidas lograrán cambiar una cultura académica en la que publicar, y publicar resultados llamativos, sigue siendo la principal vía para progresar en la carrera.";
const INEDITOS_FR = [
  "Por eso, la mayoría de los científicos considera que los resultados negativos carecen de interés.",
  "De este modo, desaparece el incentivo para presentar únicamente los hallazgos más sorprendentes.",
  "Además, los fármacos destinados a mejorar la memoria suelen provocar efectos secundarios graves.",
  "Y, sin embargo, lo más probable es que ese estudio acabe olvidado en un cajón, porque las revistas suelen preferir los resultados positivos.",
  "Así, los estudios con resultados negativos se publican hoy con más facilidad que los positivos.",
  "Es lo que ocurre cuando diez ensayos fallidos permanecen inéditos y el único que obtuvo un resultado favorable, quizá por azar, se cita una y otra vez.",
];

const lectura2b: Question[] = [
  pick(L2, 1, { passage: COSAS }, FRAG(1), COSAS_FR, 1, "«Esa paradoja» merujuk pada barang yang dimiliki semua rumah tetapi jarang dipakai; dari situ lahir konsep perpustakaan barang. Fragmen bahwa anggota tidak membayar apa pun bertentangan dengan «Los socios pagan una cuota modesta»."),
  pick(L2, 1, { passage: COSAS }, FRAG(2), COSAS_FR, 4, "Paragraf ini menjelaskan cara kerja yang mirip perpustakaan biasa: katalog daring dan pemesanan «igual que un libro». Fragmen «no exigen… que se hagan socios» bertentangan dengan kalimat «Los socios pagan una cuota»."),
  pick(L2, 1, { passage: COSAS }, FRAG(3), COSAS_FR, 2, "Setelah masalah barang yang kembali dalam keadaan rusak, «Por eso» memperkenalkan solusinya: uang jaminan (fianza). «Con todo» lalu menutup bagian kekurangan."),
  pick(L2, 2, { passage: ABURRIRSE }, FRAG(1), ABURRIRSE_FR, 3, "«Esta actitud» merujuk pada orang tua yang mengisi semua waktu anak; fragmen ini menjelaskan alasannya, lalu «Sin embargo» memperkenalkan pandangan sebaliknya. Fragmen «Estas actividades… deberían suprimirse» tidak dikontraskan dengan benar oleh «Sin embargo» dan bertentangan dengan paragraf terakhir."),
  pick(L2, 2, { passage: ABURRIRSE }, FRAG(2), ABURRIRSE_FR, 0, "«Dicho de otro modo» merangkum kalimat sebelumnya: dari kebosanan lahir imajinasi dan kemandirian. Fragmen «los niños todavía no son capaces de inventar sus propios juegos» bertentangan dengan teks."),
  pick(L2, 2, { passage: ABURRIRSE }, FRAG(3), ABURRIRSE_FR, 2, "Pola «Esto no significa que… Se trata, más bien, de…» menjelaskan apa yang sebenarnya diusulkan. Usul menghapus semua kegiatan bertentangan dengan «tienen un valor indudable»."),
  pick(L2, 3, { passage: INEDITOS }, FRAG(1), INEDITOS_FR, 3, "«Y, sin embargo» mengontraskan nilai temuan negatif dengan nasibnya yang tak terbit; «Este fenómeno» di paragraf berikutnya merujuk ke kecenderungan jurnal itu. Fragmen bahwa ilmuwan menganggap hasil negatif tidak menarik bertentangan dengan «el hallazgo es valioso»."),
  pick(L2, 3, { passage: INEDITOS }, FRAG(2), INEDITOS_FR, 5, "Fragmen ini memberi contoh konkret gambaran yang «más optimista de lo que justifican los datos»: sepuluh uji gagal tak terbit, satu yang berhasil terus dikutip. Fragmen bahwa hasil negatif kini lebih mudah terbit bertentangan dengan seluruh teks."),
  pick(L2, 3, { passage: INEDITOS }, FRAG(3), INEDITOS_FR, 1, "«De este modo» menjelaskan akibat menerima artikel sebelum hasilnya diketahui: tidak ada lagi dorongan untuk hanya mengirim temuan mengejutkan. Klaim bahwa hasil negatif kini lebih mudah terbit daripada yang positif berlebihan dan bertentangan dengan «Queda por ver»."),
];

// ---------- Lectura Tarea 3 (tambahan) ----------

const BANCO_TIEMPO =
  "BANCOS DE TIEMPO: UNA HORA VALE UNA HORA\n\nCarmen, jubilada, enseña a coser a un estudiante de diseño. A cambio, no recibe dinero, sino una hora en su cuenta del banco de tiempo del barrio, que más adelante podrá emplear en que alguien le arregle el ordenador o la acompañe al médico. El principio es sencillo: todos los servicios valen lo mismo, ya se trate de una clase de idiomas o de una tarde cuidando plantas.\nPrecisamente esa igualdad es lo que más sorprende a quienes se acercan por primera vez. En el mercado, la hora de un abogado vale mucho más que la de un jardinero; en el banco de tiempo, no. Sus defensores sostienen que así se reconocen habilidades que la economía convencional infravalora, y que muchas personas descubren que tienen algo que ofrecer aunque no tengan un título.\nLa iniciativa tiene, no obstante, sus dificultades. Los coordinadores reconocen que a muchos socios les cuesta más pedir que ofrecer: acumulan horas que nunca gastan porque les da apuro solicitar ayuda. Por eso, algunos bancos organizan encuentros periódicos para que los socios se conozcan y pierdan la vergüenza. Al fin y al cabo, el intercambio solo funciona si las horas circulan.";

const CARPETA =
  "Mi padre nunca dijo que estuviera orgulloso de mí. No era hombre de declaraciones; prefería los hechos, y los hechos, en su caso, solían adoptar la forma de reparaciones. Cuando aprobé la oposición, me cambió las pastillas de freno del coche. Cuando nació mi hija, apareció un domingo con una cuna que había lijado y barnizado él mismo durante semanas, sin que nadie se lo hubiera pedido. Mi madre, que traducía todos sus silencios, me explicaba después lo que había querido decir.\nTras su muerte, al vaciar el taller, encontré en un cajón una carpeta con recortes de periódico. Eran las reseñas de mis libros, todas, incluso las de aquella primera novela que no leyó nadie y que yo mismo prefería olvidar. Algunas tenían frases subrayadas a lápiz; casi siempre, los elogios. En una, la única dura de verdad, había escrito al margen, con su letra de carpintero, una sola palabra: «envidia».\nMe senté en su taburete, entre el olor a serrín y a cola, y estuve mucho rato con la carpeta sobre las rodillas. Pensé en todas las veces que le había reprochado, en voz alta o para mis adentros, que no se interesara por lo que yo escribía. Pensé también que yo, que me gano la vida con las palabras, tampoco había encontrado nunca las adecuadas para decirle nada importante. Al final guardé la carpeta en mi bolsa y, antes de irme, cambié la bombilla fundida de la lámpara del banco de trabajo, aunque ya nadie iba a encenderla.";

const lectura3b: Question[] = [
  ...choose(L3, 1, { passage: BANCO_TIEMPO }, [
    ["¿Qué es lo que más sorprende a quienes conocen por primera vez un banco de tiempo?", ["Que todos los servicios tengan el mismo valor.", "Que para participar no se necesite ningún título.", "Que los socios cobren por las horas que trabajan."], "«Precisamente esa igualdad es lo que más sorprende»: satu jam bernilai sama apa pun jasanya. Soal tanpa ijazah disebut sebagai manfaat menurut pendukungnya, bukan hal yang paling mengejutkan."],
    ["Según los coordinadores, ¿cuál es una de las dificultades de estos bancos?", ["Muchos socios no se atreven a pedir servicios.", "Hay más socios que piden que socios que ofrecen.", "Faltan profesionales con título entre los socios."], "«A muchos socios les cuesta más pedir que ofrecer… les da apuro solicitar ayuda» (malu meminta). Jadi yang terjadi justru kebalikan dari «más socios que piden»."],
    ["¿Para qué organizan algunos bancos encuentros periódicos?", ["Para que los socios ganen confianza y se animen a pedir ayuda.", "Para fijar el precio de cada servicio.", "Para atraer a profesionales mejor cualificados."], "Pertemuan diadakan «para que los socios se conozcan y pierdan la vergüenza», agar jam-jam itu beredar. Harga tidak perlu ditetapkan karena semua jasa bernilai sama."],
  ]),
  ...choose(L3, 3, { passage: CARPETA }, [
    ["Según el narrador, ¿cómo expresaba su padre el afecto?", ["Mediante tareas prácticas y objetos hechos con sus manos.", "Mediante largas conversaciones con su madre.", "Con regalos caros en las fechas señaladas."], "Ayahnya «prefería los hechos» berupa perbaikan: kampas rem, buaian buatan sendiri. Sang ibu hanya «traducía todos sus silencios», bukan berarti ayahnya banyak bicara dengannya."],
    ["¿Qué revela la palabra que el padre escribió al margen de la reseña negativa?", ["Que atribuía la crítica a los celos del crítico.", "Que compartía la opinión del crítico.", "Que él mismo envidiaba el éxito de su hijo."], "Sang ayah menggarisbawahi pujian dan menulis «envidia» di samping satu-satunya ulasan keras: menurutnya kritikus itu iri. Membaca kata itu sebagai pengakuan iri sang ayah bertentangan dengan kebiasaannya mengoleksi semua ulasan anaknya."],
    ["¿Qué sugiere el gesto final del narrador?", ["Que, al cambiar la bombilla, se expresa a la manera de su padre.", "Que piensa volver a trabajar en el taller.", "Que quiere dejar el taller en buen estado para venderlo."], "Ia baru sadar dirinya pun tak pernah menemukan kata yang tepat; maka ia «berbicara» lewat perbaikan, seperti ayahnya, «aunque ya nadie iba a encenderla». Tidak ada petunjuk soal menjual atau kembali bekerja di bengkel."],
  ]),
];

// ---------- Lectura Tarea 4 (tambahan) ----------

const SENDAS =
  "RUTAS DE SENDERISMO PARA ESTE FIN DE SEMANA\n\nA. Ruta de los Molinos\nRecorrido circular de ocho kilómetros junto al río, sin apenas desnivel. Al final del camino, un antiguo molino restaurado alberga un pequeño museo que abre solo los sábados. Apta para familias con niños.\n\nB. Subida al Pico Mirón\nLa más exigente de la selección: casi mil metros de desnivel y un último tramo con pasos de roca en los que hay que ayudarse de las manos. Solo para senderistas experimentados y con buen calzado. Las vistas desde la cumbre compensan el esfuerzo.\n\nC. Senda de los Castaños\nEste paseo por un bosque de castaños centenarios es especialmente recomendable en otoño. El camino está bien señalizado, pero el aparcamiento de inicio es muy pequeño, así que conviene llegar temprano o tomar el autobús que sale de la plaza del pueblo.\n\nD. Camino de la Costa\nUn sendero que bordea los acantilados a lo largo de doce kilómetros. No tiene dificultad técnica, pero los días de viento fuerte el ayuntamiento cierra algunos tramos por seguridad. Consulte su estado antes de salir.\n\nE. Ruta de las Ermitas\nUne cinco pequeñas ermitas de origen medieval. Una asociación local organiza visitas guiadas gratuitas el primer domingo de cada mes, en las que se explica la historia de cada edificio. Es imprescindible inscribirse por teléfono.\n\nF. Vía Verde del Carbón\nAntigua línea de ferrocarril convertida en camino para peatones y ciclistas. Su pendiente suave y su firme asfaltado la hacen accesible para personas con movilidad reducida. Atraviesa varios túneles, por lo que se recomienda llevar linterna.";
const SENDAS_OPTS = ["A. Los Molinos", "B. Pico Mirón", "C. Los Castaños", "D. Camino de la Costa", "E. Las Ermitas", "F. Vía Verde"];

const AULAS =
  "VOLVER A LAS AULAS DESPUÉS DE LOS CUARENTA\n\nA. MERCEDES, 52 años, Historia del Arte\nLo hice por puro placer. Durante treinta años trabajé en un banco y siempre me quedó la espina de no haber estudiado lo que me gustaba. No pienso dedicarme a ello profesionalmente; me basta con entender por fin lo que veo cuando entro en un museo.\n\nB. JAVIER, 45 años, Enfermería\nMe quedé en paro cuando cerró la fábrica y necesitaba una profesión con salidas. Lo más duro no fueron los exámenes, sino compaginar las prácticas en el hospital con el cuidado de mis dos hijos.\n\nC. ROSA, 48 años, Derecho\nMis compañeros podrían ser mis hijos, y al principio me sentía fuera de lugar. Con el tiempo, sin embargo, se convirtieron en mi mejor apoyo: ellos me enseñaron a manejar la plataforma digital de la universidad y yo les ayudaba a organizarse antes de los exámenes.\n\nD. TOMÁS, 41 años, Magisterio\nEmpecé la carrera a distancia porque vivía en un pueblo sin universidad. Echo de menos el contacto con otros estudiantes, pero sin esa modalidad nunca habría podido estudiar.\n\nE. PILAR, 57 años, Filología\nDejé la carrera a los veinte años para ponerme a trabajar y, más de tres décadas después, la retomé donde la había dejado. Me convalidaron las asignaturas que ya tenía aprobadas, así que terminé en dos cursos.\n\nF. ANDRÉS, 44 años, Ingeniería Informática\nMi empresa me pagó la matrícula a cambio de que me quedara con ellos al menos cinco años más. Me pareció un trato justo, aunque hubo semanas en las que dormía cinco horas.";
const AULAS_OPTS = ["A. Mercedes", "B. Javier", "C. Rosa", "D. Tomás", "E. Pilar", "F. Andrés"];

const DEBERES =
  "¿DEBEN DESAPARECER LOS DEBERES? SEIS VOCES\n\nA. Maestra de primaria\nEl problema no son los deberes, sino que sean los mismos para todos. A un alumno que ya domina la división no le aporta nada hacer veinte más, y al que no la entiende solo le sirve para confirmar que no sabe. Prefiero pocas tareas, distintas según el niño.\n\nB. Padre de tres hijos\nEn casa los deberes se han convertido en una fuente de conflictos. Llego a las siete, cansado, y la última hora antes de cenar la pasamos discutiendo. Lo paradójico es que muchas veces yo tampoco sé resolver los ejercicios.\n\nC. Pedagogo\nVarios estudios sugieren que el efecto de los deberes en primaria es pequeño, mientras que en secundaria resulta algo mayor. Afirmar sin más que sirven o que no sirven es, por tanto, simplificar.\n\nD. Alumna de bachillerato\nA mí los deberes me ayudan a darme cuenta de lo que no he entendido en clase. Lo que no soporto es que nos los manden el viernes para el lunes, como si el fin de semana no existiera.\n\nE. Inspector educativo\nLos deberes amplían las desigualdades. El alumno cuyos padres pueden ayudarle o pagarle clases particulares llega al día siguiente con la tarea perfecta; el que vuelve a una casa vacía, no. Al final, se evalúa a la familia más que al alumno.\n\nF. Directora de un instituto\nEn nuestro centro los suprimimos hace tres cursos y los sustituimos por un rato diario de lectura libre. No tengo datos que demuestren que los resultados hayan mejorado, pero sí sé que el ambiente ha cambiado y que las familias están más tranquilas.";
const DEBERES_OPTS = ["A. Maestra", "B. Padre", "C. Pedagogo", "D. Alumna", "E. Inspector", "F. Directora"];

const lectura4b: Question[] = [
  pick(L4, 1, { passage: SENDAS }, WHICH("Algunos tramos pueden cerrarse cuando hace mal tiempo."), SENDAS_OPTS, 3, "Camino de la Costa: «los días de viento fuerte el ayuntamiento cierra algunos tramos». Rute lain tidak menyebut penutupan karena cuaca."),
  pick(L4, 1, { passage: SENDAS }, WHICH("Llegar en coche al punto de partida puede ser complicado."), SENDAS_OPTS, 2, "Senda de los Castaños: «el aparcamiento de inicio es muy pequeño», jadi disarankan datang pagi atau naik bus."),
  pick(L4, 1, { passage: SENDAS }, WHICH("Para una de sus actividades hay que apuntarse antes."), SENDAS_OPTS, 4, "Ruta de las Ermitas: tur berpemandu gratis, tetapi «Es imprescindible inscribirse por teléfono». Museum di Los Molinos hanya punya jadwal buka, tanpa pendaftaran."),
  pick(L4, 2, { passage: AULAS }, WHICH("Pudo aprovechar parte de unos estudios que había empezado de joven."), AULAS_OPTS, 4, "Pilar melanjutkan kuliah yang ia tinggalkan pada usia dua puluh, dan «Me convalidaron las asignaturas que ya tenía aprobadas»."),
  pick(L4, 2, { passage: AULAS }, WHICH("Acabó estableciendo con sus compañeros una relación de ayuda mutua."), AULAS_OPTS, 2, "Rosa: teman-teman mengajarinya platform digital, dan ia membantu mereka mengatur belajar. Tomás justru merindukan kontak dengan mahasiswa lain."),
  pick(L4, 2, { passage: AULAS }, WHICH("No estudia con la intención de trabajar en ese campo."), AULAS_OPTS, 0, "Mercedes: «No pienso dedicarme a ello profesionalmente». Javier justru mencari profesi «con salidas»."),
  pick(L4, 3, { passage: DEBERES }, WHICH("Admite que no puede demostrar que su decisión haya mejorado el rendimiento."), DEBERES_OPTS, 5, "Direktur: «No tengo datos que demuestren que los resultados hayan mejorado», walau suasana membaik. Pedagog mengutip studi, tetapi tidak membahas keputusannya sendiri."),
  pick(L4, 3, { passage: DEBERES }, WHICH("Cree que los deberes acaban midiendo lo que la familia puede ofrecer."), DEBERES_OPTS, 4, "Inspektur: anak yang dibantu orang tua atau les privat datang dengan tugas sempurna, sehingga «se evalúa a la familia más que al alumno». Sang ayah mengeluhkan konflik, bukan ketimpangan."),
  pick(L4, 3, { passage: DEBERES }, WHICH("No rechaza los deberes en sí, sino el momento en que se ponen."), DEBERES_OPTS, 3, "Siswi itu merasa PR membantunya, tetapi tidak tahan jika diberikan «el viernes para el lunes». Guru SD juga tidak menolak PR, tetapi yang ia kritik adalah PR yang sama untuk semua anak, bukan waktunya."),
  pick(L4, 3, { passage: DEBERES }, WHICH("Señala que la utilidad de los deberes varía según la etapa educativa."), DEBERES_OPTS, 2, "Pedagog: efeknya kecil di primaria dan «algo mayor» di secundaria. Guru SD membedakan antaranak, bukan antarjenjang."),
];

// ---------- Lectura Tarea 5 (tambahan) ----------

const lectura5b: Question[] = [
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Estimado señor García:\nLe escribo en nombre de la comunidad de vecinos para informarle de que la próxima junta [0] el jueves a las siete de la tarde. Es importante que [1] usted, ya que se votará la reparación del ascensor. Si no [2] asistir, puede delegar su voto en otro vecino. [3] de antemano su colaboración, reciba un cordial saludo.",
    gaps: [["se celebrará", "se celebre", "se celebrara", "se celebraría"], ["asista", "asiste", "asistirá", "asistiera"], ["puede", "pueda", "podrá", "podría"], ["Agradeciéndole", "Agradecerle", "Agradecido", "Agradece"]],
    explain: "Informar de que + fakta → indicativo (se celebrará). Es importante que + subjuntivo presente (asista). Kalimat syarat nyata: si + presente de indicativo (puede); «si + podrá» tidak dipakai. Gerundio «Agradeciéndole… su colaboración» adalah formula penutup surat; «Agradecido» butuh «por».",
  }),
  gap({
    task: L5, level: 1, prompt: GAP_ASK,
    text: "Cuando [0] pequeña, mi familia pasaba los veranos en casa de mis tíos, en la costa. Recuerdo que mi prima y yo [1] a la playa cada mañana, antes de que [2] el calor. Hace poco volví al pueblo y me sorprendió que todo [3] tan cambiado.",
    gaps: [["era", "fui", "sea", "fuera"], ["bajábamos", "bajamos", "bajaremos", "bajáramos"], ["apretara", "apretaba", "apretó", "aprieta"], ["estuviera", "estaba", "estaría", "estará"]],
    explain: "Keadaan di masa kecil → imperfecto (era), bukan pretérito «fui». Kebiasaan masa lalu («cada mañana») → imperfecto (bajábamos). Antes de que selalu + subjuntivo; konteks lampau → imperfecto de subjuntivo (apretara). Me sorprendió que + imperfecto de subjuntivo (estuviera).",
  }),
  gap({
    task: L5, level: 2, prompt: GAP_ASK,
    text: "Desde que la empresa [0] el teletrabajo dos días por semana, la oficina ha cambiado por completo. Ya no hay puestos fijos y cada mañana nos sentamos [1] haya sitio. Al principio hubo quejas; [2], ahora casi nadie quiere volver al sistema anterior. Lo único que echamos de menos es [3] los compañeros junto a la máquina de café.",
    gaps: [["implantó", "implante", "implantara", "implantaría"], ["donde", "cuando", "como", "adonde"], ["sin embargo", "por lo tanto", "es decir", "de ahí que"], ["coincidir con", "coincidir a", "coincidiendo con", "coincidido con"]],
    explain: "Desde que + peristiwa lampau yang nyata → indicativo (implantó). Tempat → «donde haya sitio»; «adonde» dipakai dengan kata kerja gerak. Sin embargo mengontraskan keluhan awal dengan penerimaan sekarang; «de ahí que» menyatakan akibat dan menuntut subjuntivo. Echar de menos + infinitivo; coincidir con alguien = bertemu kebetulan.",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "La reforma del reglamento universitario ha suscitado no pocas críticas entre el profesorado. [0] la intención declarada de la medida sea agilizar los trámites, numerosos docentes consideran que, lejos de simplificarlos, los complica. [1] señalan los firmantes de un manifiesto, el nuevo procedimiento exige que cada solicitud [2] por tres órganos distintos, con lo [3] los plazos se alargarían considerablemente.",
    gaps: [["Aunque", "Si bien", "Por más", "A pesar"], ["Tal y como", "Tal", "Así", "Según que"], ["sea examinada", "es examinada", "será examinada", "fue examinada"], ["cual", "cuyo", "quien", "cuanto"]],
    explain: "Aunque + subjuntivo untuk konsesi yang diakui; «si bien» selalu diikuti indicativo («si bien es»), jadi tidak cocok dengan «sea»; «Por más» butuh «que», «A pesar» butuh «de que». «Tal y como señalan» = sebagaimana dinyatakan; «Tal» atau «Así» saja tidak bisa berdiri sebagai penghubung di sini. Exigir que + subjuntivo (sea examinada). «Con lo cual» = sehingga, merujuk ke seluruh klausa sebelumnya.",
  }),
  gap({
    task: L5, level: 3, prompt: GAP_ASK,
    text: "No es que el autor [0] el valor de la tradición; lo que le reprocha es que se la invoque para frenar cualquier cambio. A su juicio, una tradición que no admite revisión [1] de ser un legado vivo para convertirse en una pieza de museo. [2] su tono a veces polémico, el ensayo está bien documentado y, se [3] o no sus tesis, obliga a replantearse ideas que dábamos por sentadas.",
    gaps: [["niegue", "niega", "negará", "negaba"], ["deja", "acaba", "termina", "sale"], ["Pese a", "Debido a", "Gracias a", "En vista de"], ["compartan", "comparten", "compartirán", "compartieran"]],
    explain: "No es que + subjuntivo (niegue). Dejar de + infinitivo = berhenti menjadi; «acaba de ser» berarti «baru saja». «Pese a» menyatakan pertentangan antara nada polemis dan dokumentasi yang baik; «Debido a» dan «Gracias a» menyatakan sebab. Struktur ulang «se compartan o no» (setuju atau tidak) memakai subjuntivo; dalam konteks kini → presente (compartan).",
  }),
];

// ---------- Auditiva Tarea 1 (tambahan) ----------

const HUERTOS_ESC =
  "Buenos días. Hoy voy a hablarles de los huertos escolares, una iniciativa que se ha extendido en muchos colegios. La idea es sencilla. Los alumnos cultivan verduras en un pequeño terreno del centro y se encargan de todo el proceso, desde la siembra hasta la recogida. Al principio, muchos profesores lo veían como una actividad para las horas libres. Hoy, sin embargo, el huerto se utiliza en asignaturas muy distintas. En matemáticas, por ejemplo, los niños miden el crecimiento de las plantas y elaboran gráficos, y en lengua escriben un diario del huerto. Pero el efecto que más destacan los maestros es otro. Muchos niños que en casa rechazaban las verduras empiezan a probarlas cuando las han cultivado ellos mismos. El principal problema es el verano. Justo cuando hay más cosecha, el colegio está cerrado. Por eso, algunos centros han llegado a un acuerdo con las familias, que se turnan para regar y recoger durante las vacaciones.";

const FABRICAS =
  "Les voy a hablar de un fenómeno que ha transformado muchas ciudades europeas, la reutilización de antiguas fábricas. Durante buena parte del siglo veinte, estas naves se levantaron en las afueras, pero el crecimiento urbano las fue rodeando hasta dejarlas dentro de barrios residenciales. Cuando la industria se trasladó o desapareció, quedaron vacías. La primera reacción fue derribarlas para construir viviendas. Con el tiempo, sin embargo, se empezó a valorar su arquitectura, con grandes ventanales y estructuras de hierro que hoy resultaría muy caro reproducir. Así, muchas se han convertido en centros culturales, bibliotecas o espacios para empresas emergentes. Ahora bien, rehabilitar no es barato. Adaptar estos edificios a las normas actuales, sobre todo en materia de aislamiento y accesibilidad, puede costar más que construir uno nuevo. Por eso, el factor decisivo no suele ser económico, sino la voluntad de conservar la memoria obrera del barrio. De hecho, los proyectos que mejor funcionan son aquellos en los que se ha consultado desde el principio a los antiguos trabajadores y a los vecinos.";

const TESTIGOS =
  "En los tribunales, pocas pruebas resultan tan persuasivas como el testimonio de alguien que afirma haberlo visto todo. Y, sin embargo, la psicología lleva décadas advirtiendo de que la memoria no funciona como una cámara de vídeo. Cada vez que evocamos un recuerdo, lo reconstruimos, y en esa reconstrucción pueden colarse elementos que no estaban en el original. Lo más inquietante es que el testigo no miente, está convencido de lo que dice. Diversos experimentos han mostrado que basta con formular una pregunta de determinada manera para alterar lo que se recuerda. Si se pregunta a qué velocidad iban los coches cuando se estrellaron, en lugar de cuando chocaron, las estimaciones tienden a ser más altas. Otro factor que suele subestimarse es la seguridad del testigo. Los jurados confían más en quien declara sin titubeos, pero la seguridad con que se expresa un recuerdo y su exactitud no siempre van de la mano, sobre todo cuando el testigo ha repetido su versión muchas veces. De ahí que muchos especialistas recomienden registrar la primera declaración, antes de que intervengan otras influencias, y formular preguntas abiertas que no sugieran la respuesta.";

const auditiva1b: Question[] = [
  ...choose(A1, 1, { audio: HUERTOS_ESC }, [
    [NOTA("Al principio, muchos profesores consideraban el huerto una actividad para ______."), ["las horas libres", "la clase de ciencias", "los alumnos mayores", "los fines de semana"], "«Al principio, muchos profesores lo veían como una actividad para las horas libres». Sekarang kebun dipakai di banyak pelajaran, bukan hanya sains."],
    [NOTA("Según los maestros, muchos niños empiezan a ______."), ["probar las verduras", "escribir un diario en casa", "ayudar a cocinar", "interesarse por las matemáticas"], "Efek yang paling ditonjolkan guru: anak yang menolak sayur «empiezan a probarlas» setelah menanamnya sendiri. Buku harian kebun ditulis di pelajaran bahasa, bukan di rumah."],
    [NOTA("Durante las vacaciones de verano, ______ se encargan del huerto en algunos centros."), ["las familias", "los profesores", "los vecinos del barrio", "los alumnos mayores"], "Beberapa sekolah sepakat dengan keluarga murid, «que se turnan para regar y recoger durante las vacaciones»."],
  ]),
  ...choose(A1, 2, { audio: FABRICAS }, [
    [NOTA("Cuando las fábricas quedaron vacías, la primera reacción fue ______."), ["derribarlas para construir viviendas", "convertirlas en centros culturales", "venderlas a empresas emergentes", "trasladarlas a las afueras"], "«La primera reacción fue derribarlas para construir viviendas». Pusat budaya baru muncul kemudian, «con el tiempo»."],
    [NOTA("Adaptar estas naves a las normas actuales puede costar más que ______."), ["construir un edificio nuevo", "mantenerlas vacías", "reproducir sus estructuras de hierro", "derribarlas"], "«Puede costar más que construir uno nuevo». Struktur besi disebut mahal untuk dibuat ulang, tetapi tidak dibandingkan dengan biaya renovasi."],
    [NOTA("Los proyectos con más éxito cuentan desde el inicio con la participación de ______."), ["antiguos trabajadores y vecinos", "arquitectos especializados", "empresas tecnológicas", "las autoridades europeas"], "«Se ha consultado desde el principio a los antiguos trabajadores y a los vecinos»."],
  ]),
  ...choose(A1, 3, { audio: TESTIGOS }, [
    [NOTA("Cada vez que evocamos un recuerdo, en realidad lo ______."), ["reconstruimos", "grabamos tal como fue", "inventamos por completo", "olvidamos en parte"], "«Cada vez que evocamos un recuerdo, lo reconstruimos». Unsur baru bisa menyusup, tetapi ingatan tidak dikarang seluruhnya."],
    [NOTA("La seguridad con la que declara un testigo ______ que su recuerdo sea exacto."), ["no garantiza", "demuestra", "impide", "exige"], "Keyakinan dan ketepatan «no siempre van de la mano», terutama bila versinya sudah diulang-ulang. Juri memang lebih percaya, tetapi pembicara menyatakan itu tidak menjamin ketepatan."],
    [NOTA("Los especialistas recomiendan registrar ______ del testigo."), ["la primera declaración", "todas las versiones", "las reacciones", "la declaración final"], "«Registrar la primera declaración, antes de que intervengan otras influencias»."],
  ]),
];

// ---------- Auditiva Tarea 2 (tambahan) ----------

const GIMNASIO =
  "Mujer: ¿Al final te has apuntado al gimnasio nuevo? Hombre: Fui a verlo ayer. Las instalaciones están muy bien, pero la cuota es casi el doble que la del mío. Mujer: Ya, pero el tuyo te pilla lejísimos. Hombre: Eso sí. Y este tiene piscina, que es lo que me recomendó el médico por lo de la espalda. Mujer: Pues entonces no lo pienses más. Hombre: Lo malo es que exigen un año de permanencia. Voy a preguntar si me dejan pagar mes a mes sin compromiso, aunque me salga algo más caro.";

const CENA_EMPRESA =
  "Hombre: ¿Te has enterado de que la cena de empresa este año es un viernes? Mujer: Sí, y no me hace ninguna gracia. Los viernes me voy al pueblo a ver a mi madre. Hombre: Pues yo lo prefiero, la verdad. Al día siguiente no hay que madrugar. Mujer: Visto así... Lo que no entiendo es por qué no lo han consultado con nadie. El año pasado hicieron una encuesta. Hombre: Dicen que era la única fecha en que el restaurante tenía sitio para todos. Mujer: Ya, ya. En fin, iré un rato y me marcharé después del postre, que el último autobús sale a las once.";

const DIRECTOR =
  "Mujer: ¿Qué tal la presentación del nuevo director? Hombre: Pues mira, mucho hablar de transparencia y de escuchar a los equipos, pero cuando Marta le preguntó por los recortes, se fue por las ramas. Mujer: Típico. ¿Y el resto qué tal lo vio? Hombre: Hay división de opiniones. Los de ventas salieron encantados, claro, como a ellos les van a subir el presupuesto... Mujer: Bueno, démosle un margen. Tampoco es justo juzgarlo por una sola reunión. Hombre: Si yo no digo que no. Pero gato escaldado del agua fría huye, y con el anterior ya nos la dieron con queso.";

const auditiva2b: Question[] = [
  ...choose(A2, 1, { audio: GIMNASIO }, [
    ["¿Qué le atrae al hombre del gimnasio nuevo?", ["Que tiene piscina.", "Que es más barato que el suyo.", "Que no exige permanencia."], "Gym baru punya kolam renang, yang dianjurkan dokter untuk punggungnya. Iurannya justru hampir dua kali lipat, dan gym itu menuntut kontrak satu tahun."],
    ["¿Qué va a hacer el hombre?", ["Preguntar si puede pagar por meses sin compromiso.", "Apuntarse con un año de permanencia.", "Seguir en su gimnasio de siempre."], "«Voy a preguntar si me dejan pagar mes a mes sin compromiso», meskipun lebih mahal. Ia belum memutuskan untuk menerima kontrak setahun."],
  ]),
  ...choose(A2, 2, { audio: CENA_EMPRESA }, [
    ["Además de la fecha, ¿qué le molesta a la mujer?", ["Que no se haya consultado a los empleados.", "Que el restaurante sea demasiado caro.", "Que el hombre no quiera ir a la cena."], "«Lo que no entiendo es por qué no lo han consultado con nadie»; tahun lalu masih ada survei. Harga restoran tidak dibicarakan."],
    ["¿Qué decide hacer la mujer?", ["Ir a la cena, pero marcharse pronto.", "No ir a la cena para visitar a su madre.", "Quedarse hasta el final y volver al día siguiente."], "«Iré un rato y me marcharé después del postre», karena bus terakhir berangkat pukul sebelas."],
  ]),
  ...choose(A2, 3, { audio: DIRECTOR }, [
    ["¿Qué critica el hombre del nuevo director?", ["Que eludió responder a una pregunta concreta.", "Que no habló de transparencia.", "Que quiere aumentar el presupuesto de ventas."], "Ditanya soal pemotongan anggaran, direktur itu «se fue por las ramas» (berbelit, menghindar). Soal transparansi justru banyak ia bicarakan; anggaran bagian penjualan hanya disebut, bukan dikritik."],
    ["¿Qué actitud muestra el hombre al final de la conversación?", ["Desconfía por lo que ocurrió con el director anterior.", "Cree que es injusto criticar al director tan pronto.", "Está convencido de que el director les mentirá."], "«Gato escaldado del agua fría huye» = orang yang pernah tertipu jadi waspada; direktur sebelumnya «nos la dieron con queso» (menipu mereka). Ia waspada, tetapi tidak memastikan akan dibohongi lagi («Si yo no digo que no»)."],
  ]),
];

// ---------- Auditiva Tarea 3 (tambahan) ----------

const TALLER_BICIS =
  "Periodista: Hoy hablamos con Marta Ibáñez, que dirige un taller de reparación de bicicletas en el que trabajan jóvenes que han dejado los estudios. Marta, ¿cómo surgió la idea? Mecánica: Yo daba clases de mecánica en un instituto y veía que muchos chicos que se aburrían en el aula se transformaban en cuanto tenían una herramienta en la mano. Pensé que había que aprovechar eso. Periodista: ¿Y qué aprenden exactamente? Mecánica: El oficio, por supuesto, pero también cosas que no se ven, como llegar puntual o tratar con un cliente enfadado. Eso es lo que más les cuesta al principio. Periodista: ¿De dónde salen las bicicletas? Mecánica: Casi todas son donaciones de vecinos. Las arreglamos, las vendemos a precios bajos y con lo que sacamos pagamos el alquiler del local.";

const TRADUCTOR =
  "Periodista: Nos acompaña Daniel Ortega, traductor especializado en videojuegos. Daniel, ¿en qué se diferencia traducir un videojuego de traducir una novela? Traductor: En muchas cosas, pero la principal es que a menudo traducimos a ciegas. Nos llegan miles de frases sueltas en una hoja de cálculo, sin imágenes y sin saber quién las dice ni en qué momento. Una palabra como fuego puede ser una orden, un hechizo o el nombre de un objeto. Periodista: ¿Y cómo resuelven esas dudas? Traductor: Preguntando todo lo que se puede. Pero los plazos son muy ajustados, porque el juego suele salir a la venta en todo el mundo el mismo día, así que muchas veces hay que decidir sin respuesta. Periodista: Se dice a menudo que la traducción automática acabará con su profesión. Traductor: Para los textos repetitivos ya se usa, y no me parece mal. Lo que una máquina no sabe hacer bien es adaptar un chiste o un juego de palabras, y en un videojuego hay muchísimos. Ahí es donde nosotros aportamos valor.";

const NOSTALGIA =
  "Periodista: Recibimos hoy a la historiadora Inés Valdés, autora de un ensayo sobre la nostalgia. Inés, ¿por qué cree que estamos tan obsesionados con el pasado? Historiadora: No estoy segura de que lo estemos más que en otras épocas. Cada generación ha idealizado un tiempo anterior; lo que ha cambiado es la escala. Hoy la nostalgia se fabrica y se vende, en forma de series, de música o de productos que imitan los de hace décadas. Periodista: ¿Y eso es negativo? Historiadora: No necesariamente. La nostalgia puede ser un refugio legítimo en momentos de incertidumbre. El problema aparece cuando se convierte en programa político, cuando se promete volver a un pasado que, en realidad, nunca existió tal como se recuerda. Periodista: ¿Qué papel tienen ustedes, los historiadores, en todo esto? Historiadora: Uno incómodo, la verdad. Nos toca recordar que aquellos años felices lo fueron para unos y no para otros. Y eso, comprenderá, no nos hace muy populares en las cenas familiares.";

const auditiva3b: Question[] = [
  ...choose(A3, 1, { audio: TALLER_BICIS }, [
    ["¿Qué le dio a Marta la idea del taller?", ["Ver cómo cambiaban algunos alumnos al trabajar con herramientas.", "La falta de talleres de bicicletas en el barrio.", "Una propuesta del instituto en el que daba clase."], "Murid yang bosan di kelas «se transformaban en cuanto tenían una herramienta en la mano». Tidak disebut kurangnya bengkel atau usulan sekolah."],
    ["Según Marta, ¿qué es lo que más les cuesta a los jóvenes al principio?", ["Adquirir hábitos como la puntualidad.", "Aprender a reparar las bicicletas.", "Conseguir bicicletas para arreglar."], "Yang paling sulit adalah hal yang «no se ven», seperti datang tepat waktu dan menghadapi pelanggan marah, bukan keterampilan mekaniknya."],
    ["¿En qué se emplea el dinero de las ventas?", ["En pagar el alquiler del local.", "En comprar bicicletas nuevas.", "En pagar un sueldo a los jóvenes."], "«Con lo que sacamos pagamos el alquiler del local». Sepedanya hampir semua sumbangan warga, jadi tidak dibeli."],
  ]),
  ...choose(A3, 2, { audio: TRADUCTOR }, [
    ["¿Cuál es la principal dificultad de su trabajo, según Daniel?", ["Que a menudo traduce frases sin contexto.", "Que los textos de los videojuegos son muy largos.", "Que los clientes nunca responden a sus preguntas."], "«Traducimos a ciegas»: ribuan kalimat lepas tanpa gambar dan tanpa tahu siapa yang mengucapkannya. Ia memang bertanya, hanya saja tenggatnya sering tidak sempat menunggu jawaban."],
    ["¿Por qué tiene que decidir muchas veces sin respuesta?", ["Porque el lanzamiento simultáneo impone plazos muy ajustados.", "Porque los creadores del juego no hablan español.", "Porque prefiere no molestar a los desarrolladores."], "Game biasanya dirilis serentak di seluruh dunia pada hari yang sama, sehingga tenggatnya sangat ketat."],
    ["¿Qué opina Daniel de la traducción automática?", ["Que es útil para algunos textos, pero no para la adaptación creativa.", "Que acabará pronto con su profesión.", "Que no debería utilizarse en los videojuegos."], "Untuk teks berulang «no me parece mal», tetapi mesin belum bisa mengadaptasi lelucon dan permainan kata, dan di situlah nilai penerjemah."],
  ]),
  ...choose(A3, 3, { audio: NOSTALGIA }, [
    ["Ante la primera pregunta del periodista, la historiadora…", ["matiza la idea de que hoy seamos más nostálgicos que antes.", "confirma que nuestra época es la más nostálgica de la historia.", "afirma que la nostalgia es un fenómeno reciente."], "«No estoy segura de que lo estemos más que en otras épocas»: setiap generasi mengidealkan masa lalu, yang berubah hanya skalanya."],
    ["¿Cuándo resulta problemática la nostalgia, según la historiadora?", ["Cuando se usa para prometer la vuelta a un pasado idealizado.", "Cuando sirve de refugio en momentos de incertidumbre.", "Cuando se comercializa en forma de series y productos."], "Masalah muncul «cuando se convierte en programa político» yang menjanjikan masa lalu yang tak pernah ada. Komersialisasi hanya disebut sebagai perubahan skala, «No necesariamente» negatif."],
    ["¿Qué da a entender la historiadora con su último comentario?", ["Que recordar el lado menos amable del pasado puede resultar incómodo socialmente.", "Que evita hablar de historia con su familia.", "Que los historiadores tienen fama de poco sociables."], "Sejarawan harus mengingatkan bahwa masa bahagia itu tidak bahagia bagi semua orang; dengan humor ia bilang itu membuat mereka tidak disukai di makan malam keluarga. Ia tidak mengatakan menghindari topik itu."],
  ]),
];

// ---------- Auditiva Tarea 4 (tambahan) ----------

const auditiva4b: Question[] = [
  ...choose(A4, 1, { audio: "Atención, por favor. Informamos a nuestros clientes de que hoy, con motivo del inventario anual, la tienda cerrará a las seis de la tarde, dos horas antes de lo habitual. Mañana el horario será el de siempre. Gracias por su comprensión." }, [
    ["¿Qué se anuncia?", ["Que hoy la tienda cierra antes de lo habitual.", "Que mañana la tienda permanecerá cerrada.", "Que la tienda cambia su horario de forma definitiva."], "Hari ini toko tutup pukul enam, «dos horas antes de lo habitual»; besok jam bukanya kembali seperti biasa."],
  ]),
  ...choose(A4, 1, { audio: "Mujer: ¿Me acompañas mañana a ver pisos? Hombre: Por la mañana me es imposible, tengo médico. Pero si es después de comer, voy contigo encantado." }, [
    ["¿Qué responde el hombre?", ["Que puede acompañarla por la tarde.", "Que no puede ir en todo el día.", "Que prefiere ir por la mañana."], "Pagi hari ia ke dokter, tetapi «si es después de comer, voy contigo encantado»."],
  ]),
  ...choose(A4, 3, { audio: "Hombre: ¿Qué te ha parecido el nuevo jefe de departamento? Mujer: Educado es, eso no se lo discuto. Pero escuchar, lo que se dice escuchar, escucha poco. Todavía no ha dejado terminar una frase a nadie en las reuniones." }, [
    ["¿Qué piensa la mujer del nuevo jefe?", ["Que es correcto en el trato, pero no atiende a lo que dicen los demás.", "Que es maleducado con todo el mundo.", "Que apenas habla en las reuniones."], "«Educado es, eso no se lo discuto», tetapi ia tidak pernah membiarkan orang menyelesaikan kalimat. Jadi ia sopan, hanya tidak mau mendengar; justru ia banyak bicara."],
  ]),
  ...choose(A4, 3, { audio: "Hace años que se anuncia el fin del libro en papel y, sin embargo, ahí sigue. Lo que sí ha cambiado es su función. Para muchos lectores ya no es el soporte por defecto, sino una elección deliberada, casi un objeto que se regala o se colecciona. Quizá por eso las editoriales cuidan hoy las ediciones como antes no lo hacían." }, [
    ["¿Qué sostiene el hablante sobre el libro en papel?", ["Que ha pasado de ser lo habitual a ser una opción buscada.", "Que está a punto de desaparecer.", "Que las editoriales lo descuidan cada vez más."], "Buku kertas «ya no es el soporte por defecto, sino una elección deliberada». Ramalan kepunahannya justru dibantah («ahí sigue»), dan penerbit kini lebih memperhatikan edisinya."],
  ]),
];

// ---------- Auditiva Tarea 5 (tambahan) ----------

const auditiva5b: Question[] = [
  gap({
    task: A5, level: 1, prompt: OIR,
    audio: "La biblioteca municipal pone en marcha este verano un club de lectura para adolescentes de entre doce y dieciséis años. Las reuniones serán los martes por la tarde en la sala infantil, y en cada sesión se comentará un libro elegido por los propios participantes. La inscripción es gratuita, pero las plazas son limitadas, así que se recomienda apuntarse cuanto antes en el mostrador de préstamo. Al final del verano, los participantes podrán conocer a uno de los autores leídos en un encuentro abierto al público.",
    text: "El club de lectura está dirigido a [0] de entre doce y dieciséis años. En cada sesión se [1] un libro elegido por los participantes. La inscripción es [2], aunque se recomienda apuntarse cuanto antes porque las plazas son [3].",
    gaps: [["adolescentes", "niños pequeños", "adultos"], ["comentará", "venderá", "escribirá"], ["gratuita", "costosa", "anual"], ["limitadas", "ilimitadas", "opcionales"]],
    explain: "Klub ini untuk remaja usia 12–16 tahun. Di setiap sesi buku yang dipilih peserta «se comentará» (dibahas). Pendaftaran gratis, tetapi tempatnya terbatas (limitadas), maka dianjurkan segera mendaftar.",
  }),
  gap({
    task: A5, level: 1, prompt: OIR,
    audio: "Esta semana, la unidad móvil de donación de sangre estará instalada frente al ayuntamiento de lunes a viernes, por la mañana de diez a dos y por la tarde de cinco a nueve. Pueden donar las personas sanas de entre dieciocho y sesenta y cinco años que pesen más de cincuenta kilos. No es necesario estar en ayunas; al contrario, se recomienda haber comido algo ligero. Los organizadores recuerdan que en verano las reservas suelen bajar, y animan especialmente a quienes nunca hayan donado a dar el paso.",
    text: "La unidad móvil estará frente al ayuntamiento [0] cinco días. Para donar es necesario pesar [1] cincuenta kilos. Se aconseja [2] algo ligero antes de donar. Los organizadores recuerdan que en verano las reservas de sangre suelen [3].",
    gaps: [["durante", "desde hace", "dentro de"], ["más de", "menos de", "exactamente"], ["tomar", "evitar", "rechazar"], ["disminuir", "aumentar", "duplicarse"]],
    explain: "Unit keliling ada dari Senin sampai Jumat → durante cinco días. Syaratnya berat badan «más de cincuenta kilos». Tidak perlu puasa, malah dianjurkan makan sesuatu yang ringan (tomar). Di musim panas stok darah «suelen bajar» = disminuir.",
  }),
  gap({
    task: A5, level: 2, prompt: OIR,
    audio: "El ayuntamiento de Valdecierzo, un pequeño pueblo de montaña, ha lanzado una campaña para atraer a nuevos vecinos. El objetivo es evitar el cierre de la escuela, que necesita al menos seis alumnos para seguir abierta y que este curso solo tiene cuatro. El ayuntamiento ofrece a las familias con hijos en edad escolar el alquiler de una vivienda municipal por un precio simbólico durante los tres primeros años. A cambio, las familias deben empadronarse en el pueblo y comprometerse a residir en él de forma permanente. El alcalde reconoce que el mayor obstáculo no es la vivienda, sino el empleo, y por eso la campaña se dirige especialmente a personas que puedan teletrabajar.",
    text: "El ayuntamiento quiere evitar que la escuela [0], ya que no alcanza el mínimo de alumnos exigido. Ofrece a las familias con hijos una vivienda a un precio [1], siempre que se [2] en el pueblo. Según el alcalde, la principal dificultad para atraer vecinos es [3].",
    gaps: [["cierre", "cierra", "cerrará"], ["simbólico", "de mercado", "elevado"], ["empadronen", "empadronan", "empadronarán"], ["encontrar trabajo", "conseguir vivienda", "llegar al pueblo"]],
    explain: "Evitar que + subjuntivo (cierre). Sewa rumahnya «por un precio simbólico». Siempre que bermakna syarat (asalkan) → subjuntivo (empadronen). Menurut wali kota, hambatan terbesar «no es la vivienda, sino el empleo».",
  }),
  gap({
    task: A5, level: 2, prompt: OIR,
    audio: "A partir del mes que viene, los usuarios de patinetes eléctricos de la ciudad deberán cumplir nuevas obligaciones. La más importante es que será obligatorio llevar casco, algo que hasta ahora solo se exigía a los menores. Además, los patinetes no podrán circular por las aceras ni por las calles peatonales, y tendrán que utilizar el carril bici siempre que exista. El ayuntamiento ha anunciado que durante el primer mes los agentes se limitarán a informar a los usuarios, y que las multas empezarán a aplicarse después. Las asociaciones de usuarios están de acuerdo con el casco, pero se quejan de que en muchos barrios no hay carril bici, lo que les obliga a circular entre los coches.",
    text: "Con la nueva norma, el casco será obligatorio para todos, y no solo para los [0]. Los patinetes deberán circular por el carril bici [1] lo haya. Durante el primer mes, en lugar de multar, los agentes [2] a los usuarios. Las asociaciones apoyan el casco, pero se quejan de la [3] de carriles bici en muchos barrios.",
    gaps: [["menores", "mayores", "ciclistas"], ["siempre que", "aunque", "para que"], ["informarán", "sancionarán", "detendrán"], ["falta", "abundancia", "calidad"]],
    explain: "Helm sebelumnya hanya wajib bagi anak di bawah umur (menores). «Siempre que lo haya» = setiap kali ada jalur sepeda; «aunque» dan «para que» tidak masuk akal di sini. Bulan pertama petugas hanya memberi informasi. Asosiasi mengeluhkan tidak adanya (falta) jalur sepeda, bukan kualitasnya.",
  }),
  gap({
    task: A5, level: 3, prompt: OIR,
    audio: "El proyecto para devolver al río Arbedo su cauce original, presentado esta semana, ha recibido valoraciones dispares. Durante el siglo pasado, el río fue canalizado entre muros de hormigón para ganar terreno agrícola y proteger los cultivos de las crecidas. Paradójicamente, los técnicos sostienen ahora que esa misma canalización agrava las inundaciones aguas abajo, porque el agua circula más deprisa y sin zonas donde desbordarse de forma controlada. El plan prevé derribar parte de los muros y recuperar antiguas llanuras de inundación. Los agricultores afectados no se oponen frontalmente, pero exigen ser indemnizados por las tierras que dejarán de cultivar, y temen que las compensaciones lleguen tarde, como, según denuncian, ocurrió en proyectos anteriores. La confederación hidrográfica asegura que las indemnizaciones se abonarán antes del inicio de las obras.",
    text: "El río fue canalizado con el fin de [0] tierras de cultivo. Según los técnicos, la canalización, [1] de proteger, agrava las crecidas aguas abajo. Los agricultores no se oponen frontalmente al plan; [2], reclaman una compensación y temen que el pago llegue con [3]. La confederación asegura que pagará antes de que [4] las obras.",
    gaps: [["ganar", "perder", "vender"], ["lejos", "cerca", "a punto"], ["ahora bien", "por tanto", "es decir"], ["retraso", "antelación", "intereses"], ["comiencen", "comienzan", "comenzarán"]],
    explain: "Sungai dikanalisasi «para ganar terreno agrícola». «Lejos de + infinitivo» = alih-alih/bukannya (hasilnya berlawanan). «Ahora bien» = namun, membatasi pernyataan bahwa petani tidak menentang; «por tanto» dan «es decir» tidak cocok secara logika. Petani khawatir ganti rugi «lleguen tarde» = con retraso. Antes de que selalu + subjuntivo (comiencen).",
  }),
  gap({
    task: A5, level: 3, prompt: OIR,
    audio: "La venta de entradas para la gira de reencuentro del grupo Los Tejados ha desatado una oleada de críticas. La plataforma de venta aplicó el llamado precio dinámico, un sistema por el que el importe de las entradas varía en función de la demanda en cada momento. Así, muchos seguidores que llevaban horas en la cola virtual se encontraron con que las localidades costaban el triple de lo anunciado. La empresa defiende que el sistema no es ilegal y que, de no aplicarlo, la diferencia acabaría en manos de los revendedores. Las asociaciones de consumidores replican que la legalidad no es la cuestión, sino la falta de información, ya que en ningún momento se advirtió a los compradores de que el precio podía cambiar mientras esperaban. El grupo, por su parte, se ha limitado a pedir disculpas a sus seguidores, sin aclarar si conocía de antemano el sistema.",
    text: "Con el precio dinámico, el importe de las entradas varía [0] la demanda. La empresa alega que, si no lo [1], los beneficios irían a parar a los revendedores. Para los consumidores, lo grave no es la legalidad del sistema, [2] la falta de transparencia. El grupo ha pedido perdón, aunque no ha aclarado [3] estaba al tanto del sistema.",
    gaps: [["en función de", "a pesar de", "en lugar de"], ["aplicara", "aplica", "aplicará"], ["sino", "sino que", "pero"], ["si", "cuál", "qué"]],
    explain: "Harga berubah «en función de la demanda» (bergantung pada permintaan). Kalimat syarat hipotetis dengan «irían» → si + imperfecto de subjuntivo (aplicara). Setelah negasi, koreksi berupa frasa nomina memakai «sino»; «sino que» dipakai sebelum kata kerja berkonjugasi. Pertanyaan tidak langsung ya/tidak → si (apakah).",
  }),
];

// =====================================================================
// Gramática y léxico (latihan dasar) — tambahan
// =====================================================================

const GR = "Gramática";
const LX = "Léxico";
const CN = "Conectores";
const EX = "Expresiones";
const NO = "Nominalización";
const RG = "Registro";
const MEANS = (s: string) => `«${s}» significa:`;
const NOMI = (a: string, b: string) => `«${a}» → «${b}»`;

const gramatica: Question[] = [
  ...choose(GR, 1, {}, [
    ["Es probable que mañana ___ a llover.", ["vuelva", "vuelve", "volverá", "volvía"], "«Es probable que» menyatakan kemungkinan → subjuntivo (vuelva). Indicativo seperti «volverá» tidak dipakai setelah ungkapan ini."],
    ["Cuando ___ a Madrid, llámame.", ["llegues", "llegas", "llegarás", "llegaste"], "Cuando yang merujuk ke masa depan → subjuntivo presente (llegues). «Cuando llegarás» tidak gramatikal dalam bahasa Spanyol."],
    ["Busco un piso que ___ terraza, pero no encuentro ninguno.", ["tenga", "tiene", "tendrá", "tuvo"], "Antecedennya belum diketahui ada («no encuentro ninguno») → subjuntivo (tenga). «Tiene» hanya untuk flat tertentu yang sudah diketahui."],
    ["Si ___ más tiempo libre, aprendería a tocar el piano.", ["tuviera", "tengo", "tendría", "tenga"], "Syarat hipotetis masa kini: si + imperfecto de subjuntivo (tuviera) + condicional (aprendería). «Si + tendría» tidak baku."],
    ["Me alegro de que ___ conseguido el trabajo.", ["hayas", "has", "habrás", "habías"], "Alegrarse de que (perasaan) + subjuntivo; peristiwa yang baru selesai → pretérito perfecto de subjuntivo (hayas conseguido)."],
  ]),
  ...choose(GR, 3, {}, [
    ["Por muy cansado que ___, nunca dejaba de leer antes de dormir.", ["estuviera", "estaba", "estaría", "esté"], "Por muy + adjektiva + que menyatakan konsesi → subjuntivo; konteks lampau («dejaba») → imperfecto de subjuntivo (estuviera), bukan «esté»."],
    ["Quienquiera que ___ aquel mensaje sabía perfectamente lo que hacía.", ["escribiera", "escribirá", "escribía", "escriba"], "«Quienquiera que» (siapa pun yang) untuk orang yang tidak diketahui → subjuntivo; konteks lampau («sabía») → imperfecto de subjuntivo (escribiera). «Escriba» tidak cocok dengan «sabía»."],
    ["___ más lo pienso, menos me convence la propuesta.", ["Cuanto", "Tanto", "Cuando", "Como"], "Struktur perbandingan sejajar: «cuanto más…, menos…» (semakin…, semakin kurang…). «Tanto más» tidak membuka struktur ini."],
    ["De no ___ intervenido los bomberos, el incendio se habría extendido a todo el edificio.", ["haber", "haberse", "ser", "haya"], "De + infinitivo compuesto (de no haber intervenido) = si no hubieran intervenido, untuk syarat tak nyata di masa lalu. «Intervenir» di sini tidak refleksif, jadi «haberse» salah."],
    ["Con tanto ruido, no hay quien ___ en este piso.", ["viva", "vive", "vivirá", "viviera"], "«No hay quien» menyangkal keberadaan antecedennya → subjuntivo; konteks sekarang → presente (viva), bukan «viviera»."],
  ]),
];

const lexico: Question[] = [
  ...choose(LX, 1, {}, [
    ["Tenemos que ___ una decisión antes del viernes.", ["tomar", "hacer", "dar", "poner"], "Kolokasi baku: «tomar una decisión». «Hacer una decisión» adalah kalke dari bahasa Inggris."],
    ["El médico me ha ___ unas pastillas para el dolor.", ["recetado", "escrito", "ordenado", "curado"], "«Recetar» = meresepkan obat. «Curar» berarti menyembuhkan, bukan memberi resep."],
    ["Después de tantos años, por fin ha ___ su sueño de abrir una librería.", ["cumplido", "llenado", "sacado", "puesto"], "Kolokasi: «cumplir un sueño» = mewujudkan mimpi. «Llenar» dipakai untuk wadah, bukan mimpi."],
    ["Hay que ___ en cuenta que el plazo termina mañana.", ["tener", "llevar", "dar", "hacer"], "Ungkapan tetap: «tener en cuenta» = memperhitungkan. «Llevar en cuenta» tidak dipakai."],
    ["Por la crisis, la empresa ha ___ a cincuenta trabajadores.", ["despedido", "dimitido", "renunciado", "abandonado"], "«Despedir a alguien» = memecat. «Dimitir» dan «renunciar» dilakukan oleh pekerja itu sendiri, bukan oleh perusahaan."],
  ]),
  ...choose(LX, 2, {}, [
    ["El nuevo director pretende ___ cambios profundos en la organización.", ["llevar a cabo", "echar en falta", "dar a luz", "poner de manifiesto"], "«Llevar a cabo» = melaksanakan. «Poner de manifiesto» berarti memperlihatkan sesuatu yang sudah ada, bukan melakukan perubahan."],
    ["Las negociaciones se han ___ después de tres semanas sin acuerdo.", ["estancado", "embalsado", "encharcado", "enlatado"], "«Estancarse» secara kiasan = macet, tidak maju. «Embalsar» dan «encharcar» hanya dipakai secara harfiah untuk air yang tertampung atau menggenang."],
  ]),
  ...choose(LX, 3, {}, [
    ["Tras la polémica, el ministro tuvo que ___ sus palabras.", ["matizar", "mitigar", "mermar", "malograr"], "«Matizar sus palabras» = memperhalus atau memperjelas ucapan. «Mitigar» dipakai untuk rasa sakit atau dampak, bukan untuk ucapan."],
    ["La crisis ha ___ los ahorros de muchas familias.", ["mermado", "marchitado", "desteñido", "agrietado"], "«Mermar» = mengurangi (jumlah, tabungan). «Marchitar» untuk bunga yang layu, «desteñir» untuk warna yang luntur."],
    ["Sus argumentos, aunque brillantes, no lograron ___ las dudas del tribunal.", ["disipar", "disparar", "dispensar", "disponer"], "Kolokasi: «disipar las dudas» = menghapus keraguan. «Disparar» berarti menembak atau melonjak, kata yang mirip bunyinya tetapi lain artinya."],
    ["El informe ___ graves deficiencias en la gestión del hospital.", ["pone de manifiesto", "pone en marcha", "da por sentado", "echa en cara"], "«Poner de manifiesto» = mengungkap, memperlihatkan. «Dar por sentado» berarti menganggap sudah pasti tanpa membuktikan."],
    ["Es una profesional muy ___: nunca deja un trabajo a medias.", ["concienzuda", "consentida", "consecuente", "conciliadora"], "«Concienzudo» = teliti dan tekun. «Consecuente» berarti konsisten dengan prinsipnya, bukan tuntas dalam bekerja."],
  ]),
];

const conectores: Question[] = [
  ...choose(CN, 1, {}, [
    ["Estaba muy cansado; ___, decidió quedarse en casa.", ["por eso", "sin embargo", "en cambio", "aun así"], "Lelah → memutuskan tinggal di rumah: hubungan akibat (por eso). «Aun así» berarti «meskipun begitu», berlawanan dengan logikanya."],
    ["No fue a la fiesta ___ estaba enfermo.", ["porque", "aunque", "para que", "sin que"], "Sakit adalah sebab tidak datang → porque. «Para que» menyatakan tujuan dan menuntut subjuntivo."],
    ["___ hace buen tiempo, comeremos en el jardín.", ["Si", "Aunque", "A no ser que", "Sin que"], "Syarat nyata: si + presente indicativo. «A no ser que» dan «sin que» menuntut subjuntivo, dan «aunque» tidak logis."],
    ["El restaurante es caro; ___, la comida es excelente.", ["sin embargo", "por lo tanto", "así que", "es decir"], "Mahal versus makanannya sangat enak: pertentangan → sin embargo. «Por lo tanto» dan «así que» menyatakan akibat."],
    ["Primero leímos el texto y, ___, comentamos las ideas principales.", ["a continuación", "en cambio", "sin embargo", "de lo contrario"], "Urutan kegiatan → «a continuación» (sesudah itu). Tidak ada pertentangan, jadi «en cambio» dan «sin embargo» salah."],
  ]),
  ...choose(CN, 2, {}, [
    ["Ha estudiado muchísimo; ___, no ha aprobado.", ["aun así", "por consiguiente", "de modo que", "así pues"], "Hasil berlawanan dengan yang diharapkan → «aun así» (meskipun begitu). Tiga pilihan lain menyatakan akibat."],
    ["Llévate el paraguas; ___, te mojarás.", ["de lo contrario", "en cambio", "por cierto", "en efecto"], "«De lo contrario» = kalau tidak. «Por cierto» dipakai untuk beralih ke topik lain."],
    ["Los resultados no fueron buenos; ___, fueron los peores de la década.", ["es más", "no obstante", "en cambio", "sin embargo"], "«Es más» menambahkan informasi yang lebih kuat (bahkan). Tidak ada pertentangan, jadi «no obstante» salah."],
    ["Se lo explicaré despacio ___ lo entienda bien.", ["para que", "porque", "ya que", "así que"], "Tujuan → «para que» + subjuntivo (entienda). «Porque» dan «ya que» menyatakan sebab dan memakai indicativo."],
  ]),
  ...choose(CN, 3, {}, [
    ["Los costes se dispararon, ___ el proyecto se cancelara.", ["de ahí que", "por lo tanto", "así pues", "por ende"], "Keempatnya menyatakan akibat, tetapi hanya «de ahí que» yang diikuti subjuntivo (se cancelara). «Por lo tanto», «así pues», «por ende» menuntut indicativo."],
    ["No lo hizo por interés; ___, renunció a cualquier compensación.", ["antes bien", "de lo contrario", "con todo", "en cambio"], "«Antes bien» setelah kalimat negatif memperkenalkan kenyataan yang berlawanan dan lebih kuat (malah). «Con todo» berarti «meskipun begitu», padahal tidak ada konsesi."],
    ["Aceptaré el puesto ___ me permitan trabajar desde casa dos días por semana.", ["siempre y cuando", "puesto que", "ya que", "dado que"], "Syarat → «siempre y cuando» + subjuntivo (permitan). Tiga pilihan lain menyatakan sebab yang sudah pasti dan memakai indicativo."],
    ["Las pruebas no eran concluyentes; ___, el juez decidió archivar el caso.", ["por ende", "no obstante", "aun así", "con todo"], "Bukti tidak meyakinkan → kasus ditutup: akibat → «por ende» (oleh karena itu, register formal). Tiga pilihan lain menyatakan pertentangan."],
    ["___ hubiera llegado a tiempo, tampoco le habrían dejado entrar.", ["Aun cuando", "Siempre que", "Ya que", "Puesto que"], "«Aun cuando» = bahkan seandainya (konsesi hipotetis) + subjuntivo; cocok dengan «tampoco». «Ya que» dan «puesto que» menyatakan sebab dengan indicativo."],
  ]),
];

const expresiones: Question[] = [
  ...choose(EX, 1, {}, [
    [MEANS("Estar en las nubes"), ["estar distraído", "estar muy contento", "viajar en avión", "tener mucho éxito"], "«Estar en las nubes» = melamun, tidak memperhatikan sekitar. Maknanya bukan «sangat senang» dan tidak ada hubungannya dengan pesawat."],
    [MEANS("Costar un ojo de la cara"), ["ser muy caro", "ser muy doloroso", "ser difícil de ver", "ser muy barato"], "«Costar un ojo de la cara» = sangat mahal. Ungkapan ini tidak ada hubungannya dengan rasa sakit atau penglihatan."],
    [MEANS("Ponerse las pilas"), ["empezar a esforzarse más", "cambiar de opinión", "ponerse nervioso", "comprar aparatos eléctricos"], "«Ponerse las pilas» = mulai bersemangat dan berusaha lebih keras (seperti memasang baterai baru)."],
    [MEANS("No tener pelos en la lengua"), ["decir lo que se piensa con franqueza", "hablar muy poco", "hablar varias lenguas", "mentir con facilidad"], "«No tener pelos en la lengua» = blak-blakan. Orang seperti ini justru berterus terang, bukan pendiam."],
    [MEANS("Tomar el pelo a alguien"), ["burlarse de alguien", "cortarle el pelo a alguien", "pedirle dinero prestado", "enfadarse con alguien"], "«Tomar el pelo» = mempermainkan atau mengolok-olok seseorang, bukan memotong rambutnya."],
  ]),
  ...choose(EX, 2, {}, [
    [MEANS("Meter la pata"), ["equivocarse de forma inoportuna", "caminar con torpeza", "ayudar sin que nadie lo pida", "huir de un problema"], "«Meter la pata» = melakukan atau mengatakan kesalahan yang memalukan. Meski menyebut «pata» (kaki), maknanya bukan berjalan canggung."],
    [MEANS("Ser pan comido"), ["ser muy fácil", "ser muy barato", "estar muy rico", "ser muy aburrido"], "«Ser pan comido» = sangat mudah. Tidak ada hubungannya dengan harga atau rasa makanan."],
    [MEANS("Dar en el clavo"), ["acertar", "hacer daño a alguien", "trabajar sin descanso", "llegar tarde"], "«Dar en el clavo» = tepat sasaran, menebak dengan benar."],
    [MEANS("Estar hasta las narices"), ["estar harto", "estar resfriado", "estar muy ocupado", "estar muy contento"], "«Estar hasta las narices» = sudah muak. Walau menyebut hidung, maknanya bukan pilek."],
  ]),
  ...choose(EX, 3, {}, [
    [MEANS("Nadar y guardar la ropa"), ["intentar sacar provecho sin arriesgar nada", "hacer deporte con prudencia", "ahorrar para el futuro", "ocultar las propias intenciones"], "«Nadar y guardar la ropa» = ingin untung tanpa mau menanggung risiko sedikit pun."],
    [MEANS("Hacer de tripas corazón"), ["sacar fuerzas para afrontar algo desagradable", "comer aunque no se tenga hambre", "enamorarse con facilidad", "mostrar abiertamente los sentimientos"], "«Hacer de tripas corazón» = memaksakan diri dan mengumpulkan keberanian untuk menghadapi hal yang tidak menyenangkan. Meski menyebut «tripas» (perut), maknanya bukan soal makan."],
    [MEANS("Irse por los cerros de Úbeda"), ["desviarse del tema", "hacer un viaje muy largo", "perderse en el campo", "huir de la justicia"], "«Irse por los cerros de Úbeda» = melantur, keluar dari pokok pembicaraan."],
    [MEANS("A buenas horas, mangas verdes"), ["se dice de lo que llega demasiado tarde para ser útil", "se dice de lo que llega en el momento oportuno", "se dice de quien se viste de forma llamativa", "se dice de quien madruga mucho"], "Ungkapan ini dipakai untuk bantuan atau tindakan yang datang terlambat sehingga tak berguna lagi, kebalikan dari «tepat waktu»."],
    [MEANS("Ver los toros desde la barrera"), ["observar algo sin implicarse ni correr riesgos", "asistir a un espectáculo sin pagar", "tener miedo de los animales", "criticar a quien toma decisiones difíciles"], "«Ver los toros desde la barrera» = menonton dari tempat aman tanpa ikut terlibat atau menanggung risiko."],
  ]),
];

const nominalizacion: Question[] = [
  ...choose(NO, 1, {}, [
    [NOMI("Han cerrado la fábrica", "El ___ de la fábrica"), ["cierre", "cerramiento", "cerrado", "cerradura"], "Nomina dari «cerrar» untuk penutupan usaha adalah «el cierre». «Cerradura» = kunci pintu, «cerramiento» = pagar atau penyekat."],
    [NOMI("Han subido los impuestos", "La ___ de los impuestos"), ["subida", "subimiento", "subidura", "subición"], "«Subir» → «la subida». Bentuk lain tidak ada dalam bahasa Spanyol."],
    [NOMI("Se ha reducido el paro", "La ___ del paro"), ["reducción", "reducimiento", "reduciencia", "reducida"], "«Reducir» → «la reducción». Kata kerja berakhiran -ducir umumnya membentuk nomina -ducción."],
    [NOMI("Los vecinos participaron mucho", "La amplia ___ de los vecinos"), ["participación", "participancia", "participamiento", "partición"], "«Participar» → «la participación». «Partición» berarti pembagian, bukan keikutsertaan."],
    [NOMI("Han elegido al nuevo alcalde", "La ___ del nuevo alcalde"), ["elección", "elegimiento", "elegida", "electividad"], "«Elegir» → «la elección»."],
  ]),
  ...choose(NO, 2, {}, [
    [NOMI("Se han suprimido varias líneas de autobús", "La ___ de varias líneas de autobús"), ["supresión", "suprimición", "suprimimiento", "supresa"], "«Suprimir» → «la supresión» (penghapusan), mirip «imprimir → impresión»."],
    [NOMI("Han ampliado el plazo", "La ___ del plazo"), ["ampliación", "ampliamiento", "amplitud", "ampliadura"], "«Ampliar» → «la ampliación» (perpanjangan). «Amplitud» berarti keluasan, sifat, bukan tindakan memperpanjang."],
    [NOMI("Han renovado el contrato", "La ___ del contrato"), ["renovación", "renovamiento", "renovanza", "renovadura"], "«Renovar» → «la renovación»."],
    [NOMI("Los alumnos se adaptaron rápidamente", "La rápida ___ de los alumnos"), ["adaptación", "adaptamiento", "adaptabilidad", "adaptadura"], "«Adaptarse» → «la adaptación» (proses menyesuaikan diri). «Adaptabilidad» = kemampuan beradaptasi, sifat, bukan peristiwa."],
  ]),
  ...choose(NO, 3, {}, [
    [NOMI("La policía ha detenido a los sospechosos", "La ___ de los sospechosos"), ["detención", "detenimiento", "detenida", "detentación"], "«Detener» (menangkap) → «la detención». «Detenimiento» memang ada, tetapi artinya ketelitian (con detenimiento = dengan cermat)."],
    [NOMI("Se ha agravado la crisis", "El ___ de la crisis"), ["agravamiento", "agravio", "agravante", "agravación"], "Artikel «El» menuntut nomina maskulin: «el agravamiento» (memburuknya). «Agravio» = penghinaan, «agravante» = keadaan yang memberatkan; «agravación» feminin sehingga tidak cocok dengan «El»."],
    [NOMI("El acusado fue absuelto", "La ___ del acusado"), ["absolución", "absolvimiento", "absuelta", "absolvencia"], "«Absolver» (membebaskan dari dakwaan) → «la absolución»."],
    [NOMI("Han demolido el viejo puente", "El ___ del viejo puente"), ["derribo", "derrumbe", "demolimiento", "demolido"], "Artikel «El» menuntut nomina maskulin: «el derribo» (pembongkaran yang disengaja). «Derrumbe» biasanya berarti runtuh (ambruk), bukan pembongkaran yang disengaja."],
    [NOMI("Han abolido la pena de muerte", "La ___ de la pena de muerte"), ["abolición", "abolimiento", "abolida", "abolencia"], "«Abolir» → «la abolición» (penghapusan hukum atau lembaga)."],
  ]),
];

const registro: Question[] = [
  ...choose(RG, 1, {}, [
    ["¿Qué saludo es adecuado para una carta formal dirigida a una empresa?", ["Estimados señores:", "¡Hola, chicos!", "¿Qué tal, gente?", "Buenas, ¿qué hay?"], "«Estimados señores:» adalah salam pembuka surat resmi (diikuti titik dua). Tiga lainnya sapaan akrab."],
    ["¿Qué despedida es adecuada para un correo formal?", ["Atentamente,", "Un besazo,", "Chao,", "Nos vemos,"], "«Atentamente» adalah penutup resmi yang netral. «Un besazo» dan «Chao» hanya untuk teman dekat."],
    ["¿Qué frase es adecuada para pedir algo en un correo formal?", ["Le agradecería que me enviara la factura.", "Mándame la factura ya.", "Pásame la factura, porfa.", "A ver si me mandas la factura."], "Permintaan sopan memakai «usted» dan condicional: «Le agradecería que me enviara…». Imperatif dengan «tú» dan «porfa» informal."],
    ["¿Qué expresión es propia de un registro coloquial?", ["Estoy hecho polvo.", "Me encuentro muy cansado.", "Siento una notable fatiga.", "Padezco un gran cansancio."], "«Estar hecho polvo» = capek sekali, ungkapan sehari-hari. Tiga lainnya netral atau formal."],
    ["En un informe, ¿qué expresión sustituye mejor a «un montón de»?", ["un gran número de", "la tira de", "un porrón de", "mogollón de"], "«Un gran número de» cocok untuk teks formal. «La tira de», «un porrón de», «mogollón de» sama kolokialnya dengan «un montón de»."],
  ]),
  ...choose(RG, 2, {}, [
    ["¿Qué frase es adecuada para disculparse en un correo profesional?", ["Le rogamos que disculpe el retraso en nuestra respuesta.", "Perdona el lío, tío.", "Uy, qué fallo, lo siento.", "Vaya tela con el retraso, perdón."], "«Le rogamos que disculpe…» sopan dan formal. «Tío», «vaya tela», «uy» adalah bahasa lisan akrab."],
    ["¿Qué verbo es más adecuado en un texto formal? «La nueva planta ___ cien empleos.»", ["generará", "sacará", "montará", "pillará"], "«Generar empleo» adalah kolokasi formal yang baku. «Pillar» sangat kolokial dan «sacar» atau «montar» tidak lazim untuk lapangan kerja dalam teks formal."],
    ["En una reclamación formal, ¿qué frase es adecuada?", ["Por todo lo expuesto, solicito la devolución del importe abonado.", "Así que quiero mi dinero ya.", "Total, que me devuelvan la pasta.", "O me pagáis, o me quejo."], "«Por todo lo expuesto, solicito…» adalah formula penutup surat pengaduan resmi. «La pasta» (uang) dan «total, que» kolokial."],
  ]),
  ...choose(RG, 3, {}, [
    ["¿Qué conector es propio de un registro formal escrito?", ["asimismo", "encima", "total, que", "pues nada"], "«Asimismo» (demikian pula) khas teks formal. «Encima» dengan makna «lagi pula» bernada lisan, sedangkan «total, que» dan «pues nada» adalah penanda wacana lisan."],
    ["Elija la versión formal de «Lo de la reunión, ya lo hablamos otro día».", ["En cuanto a la reunión, abordaremos el asunto en otra ocasión.", "Lo de la reunión, ya si eso otro día.", "La reunión, pues ya veremos.", "De la reunión, luego hablamos y tal."], "«En cuanto a…» dan «abordar el asunto en otra ocasión» bernada formal. «Lo de», «ya si eso», «y tal» adalah ciri bahasa lisan santai."],
    ["En un artículo académico, ¿qué forma expresa una opinión con la cautela adecuada?", ["Cabría pensar que los datos apuntan a un cambio de tendencia.", "Está clarísimo que los datos apuntan a un cambio de tendencia.", "Fijo que los datos apuntan a un cambio de tendencia.", "Vamos, que los datos apuntan a un cambio de tendencia."], "«Cabría pensar que…» (condicional) melunakkan klaim, sesuai gaya akademik. «Está clarísimo» terlalu mutlak; «fijo que» dan «vamos, que» kolokial."],
    ["Reformule en registro formal: «Han echado al director por liarla con las cuentas».", ["El director ha sido cesado por irregularidades en la gestión contable.", "Al director lo han largado por la movida de las cuentas.", "El director se ha ido a la calle por meter la pata con las cuentas.", "Han despedido al director porque la ha pifiado con las cuentas."], "Hanya «El director ha sido cesado…» yang memakai kosakata formal (ser cesado, irregularidades, gestión contable). «Largar», «movida», «meter la pata», «pifiarla» semuanya kolokial."],
    ["En el acta de una reunión, ¿qué frase es adecuada?", ["Se acuerda posponer la votación hasta la próxima sesión.", "Al final dejamos lo de votar para otro día.", "Lo de votar, ya si eso la próxima vez.", "Pasamos de votar hoy."], "Notulen resmi memakai bentuk impersonal dan kosakata formal: «Se acuerda posponer…». «Pasar de» (tidak peduli) dan «ya si eso» kolokial."],
  ]),
];

export const deleC1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectura1, ...lectura2, ...lectura3, ...lectura4, ...lectura5,
    ...auditiva1, ...auditiva2, ...auditiva3, ...auditiva4, ...auditiva5,
    ...escritura1, ...escritura2,
    ...oral1, ...oral2, ...oral3,
    ...lectura1b, ...lectura2b, ...lectura3b, ...lectura4b, ...lectura5b,
    ...auditiva1b, ...auditiva2b, ...auditiva3b, ...auditiva4b, ...auditiva5b,
    ...gramatica, ...lexico, ...conectores, ...expresiones, ...nominalizacion, ...registro,
  ],
  taskGroups: [
    { name: "Comprensión de lectura y uso de la lengua", tasks: [L1, L2, L3, L4, L5] },
    { name: "Comprensión auditiva y uso de la lengua", tasks: [A1, A2, A3, A4, A5] },
    { name: "Destrezas integradas: comprensión auditiva y expresión escrita", tasks: [E1, E2] },
    { name: "Destrezas integradas: comprensión de lectura y expresión oral", tasks: [O1, O2, O3] },
    // Bukan prueba resmi DELE C1, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Gramática y léxico (latihan dasar)", tasks: ["Gramática", "Léxico", "Conectores", "Expresiones", "Nominalización", "Registro"] },
  ],
  taskAlias: {
    "Comprensión de lectura": L3,
    "Comprensión auditiva": A4,
    "Uso de la lengua": "Gramática",
    "Uso de la lengua: texto": L5,
    "Tarea 2: texto argumentativo": E2,
    "Prueba 4: exposición": O1,
  },
};
