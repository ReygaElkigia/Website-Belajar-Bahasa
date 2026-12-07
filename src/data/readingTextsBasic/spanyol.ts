/** Teks bacaan A1–B2 bahasa Spanyol, satu kalimat per baris. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
¡Hola! Me llamo Budi.
Soy de Indonesia.
Vivo en Surabaya.
Soy profesor.
Ahora estudio español.
¡Encantado de conocerle!`,
  lina: `
Hoy es el cumpleaños de Lina.
Tiene siete años.
Su hermano mayor tiene diez años.
En casa hay ocho amigos.
Comen un pastel grande.
Lina recibe tres regalos.`,
  ani: `
Esta es mi familia.
Mi padre es médico y mi madre es profesora.
Tengo un hermano mayor y una hermana menor.
Mi hermano es alto y mi hermana todavía es pequeña.
Tenemos un gato.
Nuestro gato se llama Mochi.
Quiero mucho a mi familia.`,
  kafe: `
¡Buenas tardes! ¿Qué va a tomar?
Quisiera un café con leche, por favor.
¿Caliente o frío?
Frío, por favor. ¿Hay pan?
Sí, hay pan de chocolate y pan de queso.
Entonces, para mí el pan de queso, por favor.
Muy bien. Espere un momento, por favor.
¡Gracias!`,
  jalan: `
Perdone, ¿dónde está la estación?
¿La estación? Siga todo recto hasta el semáforo.
Luego gire a la derecha.
¿Está lejos de aquí?
No, está a unos diez minutos a pie.
La estación está al lado de un banco grande.
¡Muchas gracias!
De nada. ¡Que le vaya bien!`,
  pasar: `
Todos los sábados por la mañana, la señora Wati va al mercado.
Compra verdura, fruta y pescado.
Según ella, los tomates del mercado son más baratos que los del supermercado.
La señora Wati siempre pregunta el precio primero.
Si el precio es demasiado alto, regatea con educación.
El vendedor de fruta es un viejo amigo suyo, así que a menudo ella recibe una manzana gratis.
La señora Wati lleva su propia bolsa porque no quiere usar bolsas de plástico.`,
  festival: `
Sinta, ¿tienes planes para este fin de semana?
Todavía no. ¿Por qué?
Hay un festival de música en Sevilla. ¿Qué tal si vamos juntos?
¡Suena genial! Pero las entradas son caras, ¿no?
Si las compramos antes del viernes, tienen un descuento del treinta por ciento.
Vale. ¿Vamos en tren o en autobús?
Mejor en tren, porque es más rápido y no hay atascos.
De acuerdo. Esta noche reservaré el alojamiento.
¡Perfecto! Entonces yo compro las entradas.`,
  surat: `
Hola, Tika, ¿qué tal estás?
Ya llevo tres meses viviendo en Sevilla y quiero contarte cómo me va.
Al principio me sentía sola porque todavía no tenía amigos.
Además, el idioma era más difícil de lo que pensaba.
Pero ahora estoy en un club de fotografía y los miembros son muy simpáticos.
Para mí, la mejor manera de aprender un idioma es hablar con la gente del lugar.
A veces todavía echo de menos la comida indonesia, sobre todo la de mi madre.
Si tienes tiempo el mes que viene, ¡ven a verme!
Te llevaré a mis sitios favoritos.
Un abrazo muy fuerte, Maya.`,
  nenek: `
Cuando yo era pequeña, nuestro pueblo todavía no tenía electricidad.
Todas las noches estudiábamos con una lámpara de aceite.
Solía caminar una hora para ir a la escuela.
No teníamos televisión, así que a menudo escuchábamos las historias del abuelo.
Ahora todo ha cambiado.
Mis nietos van a la escuela en moto y estudian con portátiles.
Es verdad que ahora la vida es más fácil, pero la gente se reúne con menos frecuencia.
A veces echo de menos aquellas noches tranquilas.
Por eso, todos los domingos invito a toda la familia a comer juntos.`,
  medsos: `
¿Debería prohibirse el uso de las redes sociales a los menores de dieciséis años?
En mi opinión, sí. Muchos de mis alumnos duermen poco porque se quedan con el móvil hasta muy tarde.
Entiendo esa preocupación, pero la prohibición no es la solución.
Las redes sociales también las usamos para estudiar y para comunicarnos con nuestros amigos.
Entonces, ¿qué propones?
Los colegios deberían enseñar a usar las redes sociales de forma responsable.
Es una buena idea, siempre que los padres también vigilen a sus hijos.
Entonces, ¿están de acuerdo en que la educación es más importante que la prohibición?
Sí, aunque siguen siendo necesarias unas normas claras.`,
  iklim: `
El verano de este año ha sido el más caluroso registrado en Sevilla en los últimos cincuenta años.
Según los expertos, una de las causas es la reducción de las zonas verdes en el centro de la ciudad.
El hormigón y el asfalto absorben el calor durante el día y lo liberan por la noche.
Como consecuencia, la temperatura en el centro puede ser varios grados más alta que en las afueras.
Para hacer frente a este problema, el ayuntamiento tiene previsto plantar diez mil árboles en tres años.
Además, los tejados de los edificios nuevos tendrán que cubrirse de plantas o pintarse de blanco.
Parte de los vecinos ha recibido bien el plan, aunque también hay quien duda de sus resultados.
Un comerciante afirmó que los árboles nuevos tardan años en crecer.
Los investigadores coinciden en que incluso los pasos pequeños pueden ayudar si se aplican de forma constante.
Si el plan funciona o no, no se sabrá hasta dentro de unos años.`,
  kerja: `
El año pasado, una empresa de software de Sevilla probó la semana laboral de cuatro días.
Los empleados trabajaban ocho horas diarias de lunes a jueves, sin reducción de sueldo.
Seis meses después, los resultados sorprendieron a mucha gente.
La productividad no bajó; al contrario, aumentó ligeramente.
El número de empleados que pidieron la baja por enfermedad también se redujo casi en una cuarta parte.
Aun así, no todos los empleados se sintieron beneficiados.
Algunos equipos tenían que terminar el mismo trabajo en menos tiempo, de modo que se sentían más presionados.
Entonces la dirección decidió que cada equipo podía organizar su propio horario.
Ahora otras empresas de la ciudad están estudiando un sistema parecido.
No obstante, los expertos advierten que este sistema no es adecuado para todo tipo de trabajo.`,
};

export default texts;
