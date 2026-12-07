// ─── MEGAMIX · JUEGOS DE CABEZA 2 (ampliación Invierno 2026) ──────────────
// Segunda tanda de preguntas de "pensar" para el Megamix. Mismas plantillas y
// misma mecánica que megamixCerebro.ts: la respuesta va detrás de 🔒 y la carta
// la enseña con un botón "Ver respuesta" (ver utils/cardAnswer.ts).
//
// INDIVIDUALES (🧠 + {player}): contesta el de turno, pero antes el resto
//   apuesta con el pulgar si acertará → toda la mesa está metida.
// GRUPALES (🧩, sin {player}): toda la mesa contesta a la vez.
//
// Formatos nuevos: COMPLETA EL REFRÁN / LA FRASE, ¿QUIÉN LO DIJO?,
// ADIVINA POR EMOJIS y ¿DE DÓNDE ES?
//
// Todos los datos son estables (nada que cambie cada temporada) y están
// revisados dos veces; ante la duda, el dato se ha quitado.

const APUESTA = 'La mesa apuesta antes: 👍 acierta / 👎 falla.';
const CASTIGO = 'Si falla, bebe 2; quien apostó mal, 1 trago.';

// ── Plantillas (mismos textos que megamixCerebro.ts) ─────────────────────
const masOMenos = (pregunta: string, respuesta: string) =>
  `🧠 ¿MÁS O MENOS? {player}, ${pregunta} ${APUESTA} ${CASTIGO} 🔒 ${respuesta}`;

const queFueAntes = (a: string, b: string, respuesta: string) =>
  `🧠 ¿QUÉ FUE ANTES? {player}: ¿${a} o ${b}? ${APUESTA} ${CASTIGO} 🔒 ${respuesta}`;

const eresMayor = (famoso: string, nacimiento: string) =>
  `🧠 ¿ERES MAYOR QUE…? {player}, ¿naciste antes o después que ${famoso}? ${APUESTA} ${CASTIGO} 🔒 ${famoso} nació ${nacimiento}`;

const quienEsMayor = (a: string, b: string, respuesta: string) =>
  `🧩 ¿QUIÉN ES MAYOR? ${a} o ${b}. A la de 3, todos a la vez: mano izquierda para ${a}, derecha para ${b}. Los que fallen beben 2. 🔒 ${respuesta}`;

const verdadOBulo = (frase: string, respuesta: string) =>
  `🧩 ¿VERDAD O BULO? "${frase}" A la de 3, todos a la vez: 👍 verdad / 👎 bulo. Los que fallen beben 1; si falla toda la mesa, beben 2. 🔒 ${respuesta}`;

const masCerca = (pregunta: string, respuesta: string) =>
  `🧩 EL QUE MÁS SE ACERQUE: ${pregunta} Cada uno dice su número en voz alta, sin repetir. El que más se acerque reparte 3; el que más se aleje bebe 2. 🔒 ${respuesta}`;

const ordenadlos = (criterio: string, cosas: string, respuesta: string) =>
  `🧩 ORDENADLOS ENTRE TODOS: ${criterio}: ${cosas}. Tenéis 30 segundos para poneros de acuerdo. Si acertáis, el capitán reparte 3; si falláis, bebe toda la mesa. 🔒 ${respuesta}`;

// ── Plantillas nuevas ────────────────────────────────────────────────────
const completaRefran = (inicio: string, respuesta: string) =>
  `🧠 COMPLETA EL REFRÁN: {player}, termínalo: "${inicio}…" ${APUESTA} ${CASTIGO} 🔒 ${respuesta}`;

const completaFrase = (pista: string, inicio: string, respuesta: string) =>
  `🧠 COMPLETA LA FRASE: {player}, ${pista} termínala: "${inicio}…" ${APUESTA} ${CASTIGO} 🔒 ${respuesta}`;

const quienLoDijo = (cita: string, autor: string) =>
  `🧠 ¿QUIÉN LO DIJO? {player}: “${cita}” ¿Quién la dijo? ${APUESTA} ${CASTIGO} 🔒 ${autor}`;

const emojis = (pista: string, tipo: string, respuesta: string) =>
  `🧩 ADIVINA POR EMOJIS: el capitán lee en voz alta: ${pista} Es ${tipo}. El primero que lo diga reparte 2; si nadie lo saca en 20 segundos, bebe toda la mesa. 🔒 ${respuesta}`;

const deDonde = (pregunta: string, respuesta: string) =>
  `🧩 ¿DE DÓNDE ES? ${pregunta} A la de 3, todos a la vez decís la respuesta en voz alta. Los que fallen beben 1; si acertáis todos, el capitán reparte 3. 🔒 ${respuesta}`;

// ── 🧠 ¿MÁS O MENOS? ──────────────────────────────────────────────────────
export const CEREBRO2_MAS_O_MENOS: string[] = [
  masOMenos('¿España tiene más o menos de 45 provincias?', 'MÁS: 50 provincias'),
  masOMenos('¿España tiene más o menos de 15 comunidades autónomas?', 'MÁS: 17, más las ciudades autónomas de Ceuta y Melilla'),
  masOMenos('¿la Sagrada Familia empezó a construirse hace más o menos de 100 años?', 'MÁS: las obras empezaron en 1882'),
  masOMenos('¿el Mulhacén mide más o menos de 3.000 metros?', 'MÁS: 3.479 m, el pico más alto de la Península'),
  masOMenos('¿el río Amazonas mide más o menos de 5.000 km?', 'MÁS: entre 6.400 y 7.000 km según cómo se mida'),
  masOMenos('¿un pulpo tiene más o menos de 10 brazos?', 'MENOS: 8 brazos'),
  masOMenos('¿una araña tiene más o menos de 6 patas?', 'MÁS: 8 patas (no es un insecto, es un arácnido)'),
  masOMenos('¿la Segunda Guerra Mundial duró más o menos de 5 años?', 'MÁS: casi 6 años (1939-1945)'),
  masOMenos('¿Franco gobernó España más o menos de 40 años?', 'MENOS: unos 36 años (1939-1975)'),
  masOMenos('¿el cerebro humano adulto pesa más o menos de 2 kilos?', 'MENOS: entre 1,3 y 1,4 kg'),
  masOMenos('¿el Sistema Solar tiene más o menos de 10 planetas?', 'MENOS: 8 (Plutón dejó de serlo en 2006)'),
  masOMenos('¿en Júpiter cabrían más o menos de 1.000 Tierras?', 'MÁS: unas 1.300'),
  masOMenos('¿el Sol está a más o menos de 100 millones de km de la Tierra?', 'MÁS: unos 150 millones de km'),
  masOMenos('¿la luz del Sol tarda más o menos de 5 minutos en llegar a la Tierra?', 'MÁS: unos 8 minutos y 20 segundos'),
  masOMenos('¿el río Ebro mide más o menos de 1.000 km?', 'MENOS: unos 930 km'),
  masOMenos('¿hasta 2024, España había ganado más o menos de 3 Eurocopas?', 'MÁS: 4 (1964, 2008, 2012 y 2024)'),
  masOMenos('¿una persona adulta respira más o menos de 10.000 veces al día?', 'MÁS: unas 20.000 veces'),
  masOMenos('¿el intestino delgado mide más o menos de 3 metros?', 'MÁS: unos 6-7 metros'),
  masOMenos('¿un niño tiene más o menos de 15 dientes de leche?', 'MÁS: 20 dientes de leche'),
  masOMenos('¿un huevo de gallina tarda más o menos de 30 días en eclosionar?', 'MENOS: unos 21 días'),
  masOMenos('¿el embarazo de una elefanta dura más o menos de un año?', 'MÁS: unos 22 meses, el más largo de los mamíferos terrestres'),
  masOMenos('¿un colibrí bate las alas más o menos de 10 veces por segundo?', 'MÁS: muchas especies, entre 50 y 80 veces por segundo'),
  masOMenos('¿la Constitución española tiene más o menos de 100 artículos?', 'MÁS: 169 artículos'),
  masOMenos('¿el Imperio romano de Occidente cayó hace más o menos de 1.000 años?', 'MÁS: cayó en el año 476'),
  masOMenos('¿las Canarias tienen más o menos de 5 islas principales?', 'MÁS: 8, contando La Graciosa'),
  masOMenos('¿Nadal ganó más o menos de 10 Roland Garros?', 'MÁS: 14'),
  masOMenos('¿Michael Jordan ganó más o menos de 5 anillos de la NBA?', 'MÁS: 6 (1991-93 y 1996-98)'),
  masOMenos('¿un partido de baloncesto FIBA dura más o menos de 45 minutos de juego?', 'MENOS: 40 minutos (4 cuartos de 10)'),
  masOMenos('¿un tablero de ajedrez empieza con más o menos de 30 piezas?', 'MÁS: 32 piezas, 16 por bando'),
  masOMenos('¿un cubo de Rubik clásico tiene más o menos de 50 cuadraditos de colores?', 'MÁS: 54 (9 por cara)'),
  masOMenos('¿el abecedario español tiene más o menos de 25 letras?', 'MÁS: 27 letras'),
  masOMenos('¿la Guerra Civil española duró más o menos de 3 años?', 'MENOS: casi 3 años (julio de 1936 - abril de 1939)'),
  masOMenos('¿el Titanic medía más o menos de 200 metros de largo?', 'MÁS: unos 269 metros'),
  masOMenos('¿el Acueducto de Segovia tiene más o menos de 1.000 años?', 'MÁS: unos 2.000, es de época romana (siglos I-II)'),
  masOMenos('¿un panda gigante pasa más o menos de 5 horas al día comiendo?', 'MÁS: entre 10 y 16 horas al día, casi todo bambú'),
];

// ── 🧠 ¿QUÉ FUE ANTES? ────────────────────────────────────────────────────
export const CEREBRO2_QUE_FUE_ANTES: string[] = [
  queFueAntes('el primer coche de Benz', 'la primera película de los hermanos Lumière', 'El coche de Benz (1886); el cine de los Lumière, 1895'),
  queFueAntes('la Estatua de la Libertad', 'la Torre Eiffel', 'La Estatua de la Libertad (1886); la Torre Eiffel, 1889'),
  queFueAntes('el Guernica de Picasso', 'la Segunda Guerra Mundial', 'El Guernica (1937); la guerra empezó en 1939'),
  queFueAntes('la toma de Granada', 'el descubrimiento de América', 'Granada (2 de enero de 1492); América, el 12 de octubre del mismo año'),
  queFueAntes('el Quijote', 'el viaje del Mayflower a América', 'El Quijote (1605); el Mayflower, 1620'),
  queFueAntes('la Revolución rusa', 'la Primera Guerra Mundial', 'La guerra (1914); la Revolución rusa, 1917'),
  queFueAntes('la bomba de Hiroshima', 'la muerte de Hitler', 'Hitler murió antes (abril de 1945); Hiroshima fue en agosto de 1945'),
  queFueAntes('el 23-F', 'el Mundial 82', 'El 23-F (febrero de 1981); el Mundial, 1982'),
  queFueAntes('la entrada de España en la Comunidad Europea', 'la Expo de Sevilla', 'La entrada en la CEE (1986); la Expo, 1992'),
  queFueAntes('la Game Boy', 'la caída del Muro de Berlín', 'La Game Boy (abril de 1989 en Japón); el Muro cayó en noviembre de 1989'),
  queFueAntes('Windows 95', 'los primeros juegos de Pokémon', 'Windows 95 (agosto de 1995); Pokémon Rojo y Verde, febrero de 1996 en Japón'),
  queFueAntes('Los Simpson', 'Friends', 'Los Simpson (1989); Friends, 1994'),
  queFueAntes('Jurassic Park', 'El Rey León', 'Jurassic Park (1993); El Rey León, 1994'),
  queFueAntes('la primera película de Star Wars', 'el primer Superman de Christopher Reeve', 'Star Wars (1977); Superman, 1978'),
  queFueAntes('Twitter', 'el primer iPhone', 'Twitter (2006); el iPhone, 2007'),
  queFueAntes('la primera peli de Harry Potter', 'la primera de El Señor de los Anillos', 'Harry Potter, por un mes: noviembre de 2001; El Señor de los Anillos, diciembre de 2001'),
  queFueAntes('Wikipedia', 'las monedas de euro', 'Wikipedia (enero de 2001); el euro en el bolsillo, 2002'),
  queFueAntes('la máquina de vapor de Watt', 'la Revolución francesa', 'La máquina de Watt (patente de 1769); la Revolución, 1789'),
  queFueAntes('la coronación de Napoleón como emperador', 'la Constitución de Cádiz', 'Napoleón emperador (1804); la Pepa, 1812'),
  queFueAntes('la abolición de la esclavitud en Estados Unidos', 'la invención del teléfono', 'La abolición (1865); el teléfono, 1876'),
  queFueAntes('el nacimiento de Mozart', 'la independencia de Estados Unidos', 'Mozart (1756); la independencia, 1776'),
  queFueAntes('la muerte de Cervantes', 'la de Shakespeare', 'Cervantes (22 de abril de 1616); Shakespeare murió el 23 de abril en el calendario inglés de entonces, que en el nuestro era el 3 de mayo'),
  queFueAntes('la Primera República española', 'la invención del teléfono', 'La Primera República (1873); el teléfono, 1876'),
  queFueAntes('la Inquisición española', 'el descubrimiento de América', 'La Inquisición (1478); América, 1492'),
  queFueAntes('el primer Tour de Francia', 'el primer Mundial de Fórmula 1', 'El Tour (1903); la Fórmula 1, 1950'),
  queFueAntes('el primer festival de Eurovisión', 'la primera emisión de TVE', 'Eurovisión (mayo de 1956); TVE empezó en octubre de 1956'),
  queFueAntes('la victoria de Massiel en Eurovisión', 'la llegada del hombre a la Luna', 'Massiel (1968); la Luna, 1969'),
  queFueAntes('el estreno de Verano azul', 'el de Los Simpson', 'Verano azul (1981); Los Simpson, 1989'),
  queFueAntes('el Walkman', 'el Pac-Man', 'El Walkman (1979); el Pac-Man, 1980'),
  queFueAntes('Amazon', 'Google', 'Amazon (1994); Google, 1998'),
  queFueAntes('la primera página web', 'el primer SMS', 'La web (entre finales de 1990 y 1991); el primer SMS, diciembre de 1992'),
  queFueAntes('Gmail', 'YouTube', 'Gmail (2004); YouTube, 2005'),
  queFueAntes('el primer Roland Garros de Nadal', 'el primer Mundial de F1 de Fernando Alonso', 'Nadal (junio de 2005); Alonso fue campeón en septiembre de 2005'),
  queFueAntes('el primer anillo de la NBA de Pau Gasol', 'el Mundial de Sudáfrica', 'El anillo de Gasol (2009); el Mundial, 2010'),
  queFueAntes('el primer vuelo de los hermanos Wright', 'el hundimiento del Titanic', 'Los hermanos Wright (1903); el Titanic, 1912'),
];

// ── 🧠 ¿ERES MAYOR QUE…? ──────────────────────────────────────────────────
export const CEREBRO2_ERES_MAYOR: string[] = [
  eresMayor('Andrés Iniesta', 'el 11 de mayo de 1984'),
  eresMayor('Iker Casillas', 'el 20 de mayo de 1981'),
  eresMayor('Fernando Torres', 'el 20 de marzo de 1984'),
  eresMayor('Antonio Banderas', 'el 10 de agosto de 1960'),
  eresMayor('Javier Bardem', 'el 1 de marzo de 1969'),
  eresMayor('Lady Gaga', 'el 28 de marzo de 1986'),
  eresMayor('Justin Bieber', 'el 1 de marzo de 1994'),
  eresMayor('Ariana Grande', 'el 26 de junio de 1993'),
  eresMayor('Selena Gomez', 'el 22 de julio de 1992'),
  eresMayor('Tom Holland', 'el 1 de junio de 1996'),
  eresMayor('Timothée Chalamet', 'el 27 de diciembre de 1995'),
  eresMayor('Erling Haaland', 'el 21 de julio de 2000'),
  eresMayor('Gavi', 'el 5 de agosto de 2004'),
  eresMayor('Nico Williams', 'el 12 de julio de 2002'),
  eresMayor('Olivia Rodrigo', 'el 20 de febrero de 2003'),
  eresMayor('Sabrina Carpenter', 'el 11 de mayo de 1999'),
  eresMayor('Ilia Topuria', 'el 21 de enero de 1997'),
  eresMayor('Mario Casas', 'el 12 de junio de 1986'),
  eresMayor('David Bisbal', 'el 5 de junio de 1979'),
  eresMayor('Lewis Hamilton', 'el 7 de enero de 1985'),
  eresMayor('Carlos Sainz (el piloto de F1)', 'el 1 de septiembre de 1994'),
  eresMayor('Aitana Bonmatí', 'el 18 de enero de 1998'),
  eresMayor('MrBeast', 'el 7 de mayo de 1998'),
  eresMayor('elRubius', 'el 13 de febrero de 1990'),
  eresMayor('Duki', 'el 24 de junio de 1996'),
];

// ── 🧠 COMPLETA EL REFRÁN / LA FRASE ─────────────────────────────────────
export const CEREBRO2_COMPLETA: string[] = [
  completaRefran('A quien madruga', 'Dios le ayuda'),
  completaRefran('Camarón que se duerme', 'se lo lleva la corriente'),
  completaRefran('Más vale pájaro en mano', 'que ciento volando'),
  completaRefran('No por mucho madrugar', 'amanece más temprano'),
  completaRefran('En casa del herrero', 'cuchillo de palo'),
  completaRefran('Perro ladrador', 'poco mordedor'),
  completaRefran('Ojos que no ven', 'corazón que no siente'),
  completaRefran('Dime con quién andas', 'y te diré quién eres'),
  completaRefran('A caballo regalado', 'no le mires el diente'),
  completaRefran('Cría cuervos', 'y te sacarán los ojos'),
  completaRefran('Al pan, pan', 'y al vino, vino'),
  completaRefran('El que con niños se acuesta', 'mojado se levanta'),
  completaRefran('Hasta el cuarenta de mayo', 'no te quites el sayo'),
  completaRefran('Agua que no has de beber', 'déjala correr'),
  completaRefran('De tal palo', 'tal astilla'),
  completaRefran('Cuando el río suena', 'agua lleva'),
  completaFrase('es el anuncio de turrones El Almendro,', 'Vuelve a casa, vuelve', 'por Navidad'),
  completaFrase('es un eslogan mítico de la DGT,', 'Si bebes, no', 'conduzcas'),
  completaFrase('es de Star Wars,', 'Que la fuerza', 'te acompañe'),
  completaFrase('es de Toy Story,', 'Hasta el infinito', 'y más allá'),
  completaFrase('es de Aquí no hay quien viva,', 'Un poquito de', 'por favor'),
  completaFrase('es de Antonio Recio en La que se avecina,', '¡Soy mayorista,', 'no limpio pescado!'),
  completaFrase('es de la peli Apolo 13,', 'Houston,', 'tenemos un problema'),
  completaFrase('es una canción de Los del Río,', 'Dale a tu cuerpo alegría', 'Macarena'),
  completaFrase('es una canción de Raphael,', 'Qué pasará, qué misterio habrá', 'puede ser mi gran noche'),
  completaFrase('es de Sherlock Holmes,', 'Elemental, querido', 'Watson'),
  completaFrase('es de Darth Vader,', 'Luke, yo soy tu', 'padre'),
  completaFrase('es un anuncio de tarjetas,', 'Hay cosas que el dinero no puede comprar; para todo lo demás', 'MasterCard'),
  completaFrase('es un eslogan de bebida energética,', 'Red Bull te da', 'alas'),
  completaFrase('es una campaña mítica de la MTV,', 'Amo a Laura', 'pero esperaré hasta el matrimonio'),
];

// ── 🧠 ¿QUIÉN LO DIJO? ────────────────────────────────────────────────────
export const CEREBRO2_QUIEN_LO_DIJO: string[] = [
  quienLoDijo('La religión es el opio del pueblo.', 'Karl Marx'),
  quienLoDijo('Con diez cañones por banda, viento en popa a toda vela…', 'José de Espronceda (Canción del pirata)'),
  quienLoDijo('Llegué, vi, vencí.', 'Julio César (“Veni, vidi, vici”)'),
  quienLoDijo('Ser o no ser, esa es la cuestión.', 'William Shakespeare, en boca de Hamlet'),
  quienLoDijo('Tengo un sueño.', 'Martin Luther King, en 1963'),
  quienLoDijo('Es un pequeño paso para el hombre, pero un gran salto para la humanidad.', 'Neil Armstrong, al pisar la Luna en 1969'),
  quienLoDijo('¿Por qué? ¿Por qué?', 'José Mourinho, en la rueda de prensa tras la ida de semifinales de Champions contra el Barça (2011)'),
  quienLoDijo('En un lugar de la Mancha, de cuyo nombre no quiero acordarme…', 'Miguel de Cervantes (el arranque del Quijote)'),
  quienLoDijo('Verde que te quiero verde.', 'Federico García Lorca (Romance sonámbulo)'),
  quienLoDijo('Caminante, no hay camino, se hace camino al andar.', 'Antonio Machado'),
  quienLoDijo('Dios no juega a los dados.', 'Albert Einstein'),
  quienLoDijo('Dadme un punto de apoyo y moveré el mundo.', 'Arquímedes'),
  quienLoDijo('Y sin embargo, se mueve.', 'Galileo Galilei (según la tradición, tras retractarse ante la Inquisición)'),
  quienLoDijo('¿Por qué no te callas?', 'El rey Juan Carlos I, a Hugo Chávez en 2007'),
  quienLoDijo('Españoles, Franco ha muerto.', 'Carlos Arias Navarro, en 1975'),
  quienLoDijo('¡Quieto todo el mundo! ¡Se sienten, coño!', 'Antonio Tejero, en el 23-F'),
  quienLoDijo('Puedo prometer y prometo.', 'Adolfo Suárez'),
  quienLoDijo('Partido a partido.', 'Diego Pablo Simeone, el Cholo'),
  quienLoDijo('Ganar, y ganar, y ganar, y volver a ganar.', 'Luis Aragonés'),
  quienLoDijo('¡Que inventen ellos!', 'Miguel de Unamuno'),
];

// ── 🧩 ¿QUIÉN ES MAYOR? ───────────────────────────────────────────────────
export const CEREBRO2_QUIEN_ES_MAYOR: string[] = [
  quienEsMayor('Cristiano Ronaldo', 'Lewis Hamilton', 'Hamilton, por un mes: 7/1/1985 contra 5/2/1985'),
  quienEsMayor('Djokovic', 'Messi', 'Djokovic (22/5/1987); Messi, 24/6/1987'),
  quienEsMayor('Iniesta', 'Fernando Torres', 'Torres (20/3/1984); Iniesta, 11/5/1984'),
  quienEsMayor('Justin Bieber', 'Bad Bunny', 'Bieber, por 9 días: 1/3/1994 contra 10/3/1994'),
  quienEsMayor('Ariana Grande', 'Marc Márquez', 'Márquez (17/2/1993); Ariana, 26/6/1993'),
  quienEsMayor('Lady Gaga', 'Nadal', 'Lady Gaga (28/3/1986); Nadal, 3/6/1986'),
  quienEsMayor('Selena Gomez', 'Miley Cyrus', 'Selena (22/7/1992); Miley, 23/11/1992'),
  quienEsMayor('Tom Holland', 'Zendaya', 'Tom Holland (1/6/1996); Zendaya, 1/9/1996'),
  quienEsMayor('Timothée Chalamet', 'Ibai', 'Ibai (26/3/1995); Chalamet, 27/12/1995'),
  quienEsMayor('Haaland', 'Vinícius', 'Vinícius, por 9 días: 12/7/2000 contra 21/7/2000'),
  quienEsMayor('Nico Williams', 'Pedri', 'Nico Williams (12/7/2002); Pedri, 25/11/2002'),
  quienEsMayor('Olivia Rodrigo', 'Alcaraz', 'Olivia Rodrigo (20/2/2003); Alcaraz, 5/5/2003'),
  quienEsMayor('Sabrina Carpenter', 'Aitana', 'Aitana, por dos semanas: 27/4/1999 contra 11/5/1999'),
  quienEsMayor('MrBeast', 'Mbappé', 'MrBeast (7/5/1998); Mbappé, 20/12/1998'),
  quienEsMayor('Javier Bardem', 'Jennifer Lopez', 'Bardem (1/3/1969); J.Lo, 24/7/1969'),
  quienEsMayor('Pedro Pascal', 'Enrique Iglesias', 'Pedro Pascal (2/4/1975); Enrique, 8/5/1975'),
  quienEsMayor('Margot Robbie', 'The Weeknd', 'The Weeknd (16/2/1990); Margot Robbie, 2/7/1990'),
  quienEsMayor('elRubius', 'C. Tangana', 'elRubius (13/2/1990); C. Tangana, 16/7/1990'),
  quienEsMayor('Miley Cyrus', 'Rosalía', 'Rosalía (25/9/1992); Miley, 23/11/1992'),
  quienEsMayor('David Bisbal', 'Pau Gasol', 'Bisbal (5/6/1979); Gasol, 6/7/1980'),
  quienEsMayor('Mario Casas', 'Sergio Ramos', 'Ramos (30/3/1986); Mario Casas, 12/6/1986'),
  quienEsMayor('Aitana Bonmatí', 'Bizarrap', 'Aitana Bonmatí (18/1/1998); Bizarrap, 29/8/1998'),
  quienEsMayor('Carlos Sainz', 'Harry Styles', 'Harry Styles (1/2/1994); Sainz, 1/9/1994'),
  quienEsMayor('Ilia Topuria', 'TheGrefg', 'Topuria (21/1/1997); TheGrefg, 24/4/1997'),
  quienEsMayor('Xavi Hernández', 'Ronaldinho', 'Xavi (25/1/1980); Ronaldinho, 21/3/1980'),
];

// ── 🧩 ¿VERDAD O BULO? ────────────────────────────────────────────────────
export const CEREBRO2_VERDAD_O_BULO: string[] = [
  verdadOBulo('El corazón de una gamba está en la cabeza.', 'VERDAD'),
  verdadOBulo('Los murciélagos son ciegos.', 'BULO: ven, y además se orientan con ecos'),
  verdadOBulo('Los camellos guardan agua en la joroba.', 'BULO: la joroba es grasa'),
  verdadOBulo('Los toros se enfurecen con el color rojo.', 'BULO: no distinguen bien el rojo; embisten al movimiento del capote'),
  verdadOBulo('Afeitarse hace que el pelo crezca más fuerte.', 'BULO: solo lo corta, no cambia cómo crece'),
  verdadOBulo('Los vikingos llevaban cascos con cuernos.', 'BULO: es un invento del siglo XIX'),
  verdadOBulo('Einstein suspendía matemáticas en el colegio.', 'BULO: era muy buen alumno en matemáticas'),
  verdadOBulo('La Antártida es el desierto más grande del mundo.', 'VERDAD: casi no llueve ni nieva, y es más grande que el Sáhara'),
  verdadOBulo('Las huellas dactilares de los koalas se parecen tanto a las humanas que se pueden confundir.', 'VERDAD'),
  verdadOBulo('Los flamencos son rosas por lo que comen.', 'VERDAD: por los pigmentos de las gambitas y algas que comen'),
  verdadOBulo('Los perros solo ven en blanco y negro.', 'BULO: distinguen sobre todo azules y amarillos'),
  verdadOBulo('El hueso más pequeño del cuerpo humano está en el oído.', 'VERDAD: el estribo'),
  verdadOBulo('Las uñas y el pelo siguen creciendo después de morir.', 'BULO: la piel se retrae y lo parece'),
  verdadOBulo('El azúcar pone a los niños hiperactivos.', 'BULO: los estudios no encuentran esa relación'),
  verdadOBulo('Mercurio es el planeta más caliente del Sistema Solar.', 'BULO: es Venus, por su atmósfera'),
  verdadOBulo('Marte es rojo por el óxido de hierro de su superficie.', 'VERDAD: está literalmente oxidado'),
  verdadOBulo('Los Reyes Católicos eran primos.', 'VERDAD: primos segundos; necesitaron dispensa del Papa'),
  verdadOBulo('Colón murió creyendo que había llegado a Asia.', 'VERDAD'),
  verdadOBulo('La Inquisición española se abolió definitivamente en el siglo XIX.', 'VERDAD: en 1834'),
  verdadOBulo('Las islas Canarias se llaman así por los pájaros canarios.', 'BULO: es al revés; el nombre viene de los perros (canis, en latín)'),
  verdadOBulo('La Sagrada Familia lleva más de 140 años en obras.', 'VERDAD: empezó en 1882'),
  verdadOBulo('La peseta duró más de 100 años.', 'VERDAD: de 1868 a 2002'),
  verdadOBulo('España tiene la misma hora que Berlín por una decisión de 1940.', 'VERDAD: por geografía nos tocaría la de Londres'),
  verdadOBulo('El cubo de Rubik lo inventó un japonés.', 'BULO: Ernő Rubik, un húngaro'),
  verdadOBulo('Los delfines duermen con medio cerebro despierto.', 'VERDAD'),
  verdadOBulo('Las estrellas de mar no tienen cerebro.', 'VERDAD'),
  verdadOBulo('En los caballitos de mar, el que se queda embarazado es el macho.', 'VERDAD'),
  verdadOBulo('El ornitorrinco es un mamífero que pone huevos.', 'VERDAD'),
  verdadOBulo('Las arañas son insectos.', 'BULO: son arácnidos (8 patas, no 6)'),
  verdadOBulo('La sangre es azul dentro de las venas.', 'BULO: siempre es roja; las venas solo lo parecen a través de la piel'),
  verdadOBulo('La mayor parte del calor del cuerpo se pierde por la cabeza.', 'BULO: se pierde por cualquier parte que vaya destapada'),
  verdadOBulo('Crujirse los dedos provoca artrosis.', 'BULO'),
  verdadOBulo('Big Ben es el nombre de la torre del reloj de Londres.', 'BULO: es el nombre de la campana; la torre se llama Torre Isabel'),
  verdadOBulo('Frankenstein es el nombre del monstruo.', 'BULO: es el del doctor que lo crea'),
  verdadOBulo('Walt Disney fue congelado para resucitarlo en el futuro.', 'BULO: fue incinerado'),
  verdadOBulo('Marie Curie ganó dos premios Nobel en ciencias distintas.', 'VERDAD: Física (1903) y Química (1911)'),
  verdadOBulo('El Cola Cao es un invento español.', 'VERDAD: nació en Barcelona en 1946'),
  verdadOBulo('Australia es más ancha que la Luna.', 'VERDAD: unos 4.000 km de ancho contra 3.474 km de diámetro lunar'),
  verdadOBulo('Hay más árboles en la Tierra que estrellas en la Vía Láctea.', 'VERDAD: unos 3 billones de árboles contra unos cientos de miles de millones de estrellas'),
  verdadOBulo('Los tiburones no tienen huesos.', 'VERDAD: su esqueleto es de cartílago'),
];

// ── 🧩 EL QUE MÁS SE ACERQUE ──────────────────────────────────────────────
export const CEREBRO2_MAS_CERCA: string[] = [
  masCerca('¿en qué año se inauguró el Museo del Prado?', '1819'),
  masCerca('¿en qué año murió Cervantes?', '1616'),
  masCerca('¿cuántos países reconocidos por la ONU hay en África?', '54'),
  masCerca('¿cuántos kilómetros mide el Nilo?', 'Unos 6.650 km'),
  masCerca('¿en qué año ganó España su primera Eurocopa?', '1964'),
  masCerca('¿cuántos años tenía Mozart cuando murió?', '35'),
  masCerca('¿en qué año abrió la primera tienda de Zara?', '1975, en A Coruña'),
  masCerca('¿en qué año se inauguró el Santiago Bernabéu?', '1947'),
  masCerca('¿en qué año se inauguró el Camp Nou?', '1957'),
  masCerca('¿cuántos kilómetros de diámetro tiene la Tierra?', 'Unos 12.742 km'),
  masCerca('¿a cuántos grados bajo cero está el cero absoluto?', '-273,15 °C'),
  masCerca('¿cuántas cartas tiene una baraja de póker sin comodines?', '52'),
  masCerca('¿en qué año se estrenó Médico de familia?', '1995'),
  masCerca('¿en qué año murió Elvis Presley?', '1977'),
  masCerca('¿en qué año murió Michael Jackson?', '2009'),
  masCerca('¿en qué año se separaron los Beatles?', '1970'),
  masCerca('¿cuántas sinfonías compuso Beethoven?', '9'),
  masCerca('¿en qué año se inauguró el AVE Madrid-Sevilla?', '1992'),
  masCerca('¿en qué año se aprobó el voto de las mujeres en España?', '1931'),
  masCerca('¿cuántos huesos tiene un bebé al nacer?', 'Entre 270 y 300 (luego se fusionan hasta 206)'),
  masCerca('¿cuántos litros de agua caben en una piscina olímpica?', 'Unos 2,5 millones de litros'),
  masCerca('¿cuántas casillas tiene un tablero de ajedrez?', '64'),
  masCerca('¿cuántos días tarda Mercurio en dar la vuelta al Sol?', '88 días'),
  masCerca('¿cuántos kilos pesa un elefante africano macho adulto?', 'Unos 6.000 kg'),
  masCerca('¿en qué año se publicó Cien años de soledad?', '1967'),
  masCerca('¿en qué año empezó a emitir TVE?', '1956'),
  masCerca('¿cuántos kilómetros hay por carretera de Madrid a Sevilla?', 'Unos 530 km'),
  masCerca('¿en qué año pintó Velázquez Las Meninas?', '1656'),
  masCerca('¿en qué año se estrenó la primera película de Star Wars?', '1977'),
  masCerca('¿en qué año empezó la Guerra Civil española?', '1936'),
];

// ── 🧩 ORDENADLOS ENTRE TODOS ─────────────────────────────────────────────
export const CEREBRO2_ORDENAD: string[] = [
  ordenadlos('Por año de estreno', 'Matrix, Titanic, Avatar', 'Titanic (1997) → Matrix (1999) → Avatar (2009)'),
  ordenadlos('Por año de estreno', 'Juego de Tronos, Los Simpson, Breaking Bad, Friends', 'Los Simpson (1989) → Friends (1994) → Breaking Bad (2008) → Juego de Tronos (2011)'),
  ordenadlos('Del cuadro más antiguo al más moderno', 'Guernica, La Gioconda, El grito, Las Meninas', 'La Gioconda (hacia 1503) → Las Meninas (1656) → El grito (1893) → Guernica (1937)'),
  ordenadlos('Por fecha de nacimiento, del más antiguo al más reciente', 'Mozart, Beethoven, Bach', 'Bach (1685) → Mozart (1756) → Beethoven (1770)'),
  ordenadlos('De más a menos superficie', 'Italia, España, Alemania, Francia', 'Francia → España → Alemania → Italia'),
  ordenadlos('De la comunidad más grande a la más pequeña', 'Aragón, Andalucía, Castilla-La Mancha, Castilla y León', 'Castilla y León → Andalucía → Castilla-La Mancha → Aragón'),
  ordenadlos('Por fecha, del más antiguo al más reciente', 'Primera Guerra Mundial, Revolución francesa, Guerra Civil española, descubrimiento de América', 'América (1492) → Revolución francesa (1789) → Primera Guerra Mundial (1914) → Guerra Civil (1936)'),
  ordenadlos('Por año de fundación', 'Google, Apple, Microsoft, Amazon', 'Microsoft (1975) → Apple (1976) → Amazon (1994) → Google (1998)'),
  ordenadlos('Por año de lanzamiento', 'Game Boy, Nintendo DS, NES, Nintendo Switch', 'NES (1983 en Japón) → Game Boy (1989) → DS (2004) → Switch (2017)'),
  ordenadlos('Por fecha de nacimiento, del más antiguo al más reciente', 'Lorca, Cervantes, Antonio Machado, Quevedo', 'Cervantes (1547) → Quevedo (1580) → Machado (1875) → Lorca (1898)'),
  ordenadlos('Del océano más grande al más pequeño', 'Atlántico, Ártico, Pacífico, Índico', 'Pacífico → Atlántico → Índico → Ártico'),
  ordenadlos('Del continente más grande al más pequeño', 'Europa, África, Asia, América', 'Asia → América → África → Europa'),
  ordenadlos('De la isla más grande a la más pequeña', 'Gran Canaria, Lanzarote, Tenerife, Fuerteventura', 'Tenerife → Fuerteventura → Gran Canaria → Lanzarote'),
  ordenadlos('Del más rápido al más lento', 'avestruz, guepardo, persona, halcón peregrino en picado', 'Halcón peregrino (más de 300 km/h) → guepardo (unos 110) → avestruz (unos 70) → persona (unos 45)'),
  ordenadlos('Por año de estreno', 'Coco, Buscando a Nemo, Del revés, Up', 'Buscando a Nemo (2003) → Up (2009) → Del revés (2015) → Coco (2017)'),
  ordenadlos('Por fecha de estreno', 'Crepúsculo, El Señor de los Anillos, Harry Potter, Los juegos del hambre (las primeras de cada saga)', 'Harry Potter (nov. 2001) → El Señor de los Anillos (dic. 2001) → Crepúsculo (2008) → Los juegos del hambre (2012)'),
  ordenadlos('Por el año de su primer Mundial ganado', 'España, Francia, Argentina, Inglaterra', 'Inglaterra (1966) → Argentina (1978) → Francia (1998) → España (2010)'),
  ordenadlos('Por año de sus Juegos Olímpicos de verano', 'Londres, Atenas, Pekín, Barcelona', 'Barcelona (1992) → Atenas (2004) → Pekín (2008) → Londres (2012)'),
  ordenadlos('Del formato más antiguo al más moderno', 'DVD, VHS, Blu-ray, CD', 'VHS (1976) → CD (1982) → DVD (mediados de los 90) → Blu-ray (2006)'),
  ordenadlos('De más a menos habitantes', 'España, Italia, Alemania, Francia', 'Alemania → Francia → Italia → España'),
  ordenadlos('De la montaña más alta a la más baja', 'Mont Blanc, Kilimanjaro, Aconcagua, Everest', 'Everest (8.849) → Aconcagua (6.961) → Kilimanjaro (5.895) → Mont Blanc (unos 4.800)'),
  ordenadlos('Por el año en que empezó su reinado', 'Felipe VI, Isabel II de España, Juan Carlos I, Alfonso XIII', 'Isabel II (1833) → Alfonso XIII (1886) → Juan Carlos I (1975) → Felipe VI (2014)'),
  ordenadlos('Del mayor al más joven', 'Alejandro Sanz, Julio Iglesias, Rosalía, Raphael', 'Raphael (mayo de 1943) → Julio Iglesias (septiembre de 1943) → Alejandro Sanz (1968) → Rosalía (1992)'),
  ordenadlos('Por año de fundación', 'Mercadona, El Corte Inglés, Telepizza, Zara', 'El Corte Inglés (1940) → Zara (1975) → Mercadona (1977) → Telepizza (1987)'),
  ordenadlos('Por año de estreno', 'La casa de papel, Verano azul, Aquí no hay quien viva, Cuéntame cómo pasó', 'Verano azul (1981) → Cuéntame (2001) → Aquí no hay quien viva (2003) → La casa de papel (2017)'),
];

// ── 🧩 ADIVINA POR EMOJIS ─────────────────────────────────────────────────
const PELI = 'una película';
const SERIE = 'una serie';
const CANCION = 'una canción';
const REFRAN = 'un refrán';
const CIUDAD = 'una ciudad española';
const FAMOSO = 'un famoso';

export const CEREBRO2_EMOJIS: string[] = [
  emojis('🦁👑', PELI, 'El Rey León'),
  emojis('🚢🧊💔', PELI, 'Titanic'),
  emojis('🕷️🧑', PELI, 'Spider-Man'),
  emojis('🦈🌊😱', PELI, 'Tiburón'),
  emojis('👻🔫🚫', PELI, 'Cazafantasmas'),
  emojis('🧙‍♂️💍🌋', PELI, 'El Señor de los Anillos'),
  emojis('🐠🔍', PELI, 'Buscando a Nemo'),
  emojis('❄️👸⛄', PELI, 'Frozen'),
  emojis('🦖🏝️🚙', PELI, 'Jurassic Park'),
  emojis('🧸🤠🚀', PELI, 'Toy Story'),
  emojis('👦🏠🎄🪤', PELI, 'Solo en casa'),
  emojis('👽📞🏠', PELI, 'E.T., el extraterrestre'),
  emojis('🐀👨‍🍳🍲', PELI, 'Ratatouille'),
  emojis('🧪🚐💰', SERIE, 'Breaking Bad'),
  emojis('🏦🎭🔴', SERIE, 'La casa de papel'),
  emojis('🐉👑⚔️❄️', SERIE, 'Juego de Tronos'),
  emojis('🦑🎮💰', SERIE, 'El juego del calamar'),
  emojis('☕👫👫👫🛋️', SERIE, 'Friends'),
  emojis('🐢🐢', CANCION, 'Despacito'),
  emojis('🌊☀️⛵', `${CANCION} de Serrat`, 'Mediterráneo'),
  emojis('⛽🔥', `${CANCION} de reguetón`, 'Gasolina (Daddy Yankee)'),
  emojis('🐕💀🦠', REFRAN, 'Muerto el perro, se acabó la rabia'),
  emojis('🐟👄💀', REFRAN, 'Por la boca muere el pez'),
  emojis('🍞❌🥞', REFRAN, 'A falta de pan, buenas son tortas'),
  emojis('🐒👗', REFRAN, 'Aunque la mona se vista de seda, mona se queda'),
  emojis('🌊🐟🎣', REFRAN, 'A río revuelto, ganancia de pescadores'),
  emojis('🍊🦇🔥', CIUDAD, 'Valencia'),
  emojis('🐻🌳', CIUDAD, 'Madrid (el oso y el madroño)'),
  emojis('⛪🐚🚶', CIUDAD, 'Santiago de Compostela'),
  emojis('🐂🏃‍♂️🔴⚪', CIUDAD, 'Pamplona (San Fermín)'),
  emojis('🎾🏆🟤', FAMOSO, 'Rafa Nadal, el rey de la tierra batida'),
  emojis('🐐⚽🇦🇷', FAMOSO, 'Leo Messi'),
  emojis('🍎🌳🧠', FAMOSO, 'Isaac Newton'),
  emojis('🏎️1️⃣4️⃣🇪🇸', FAMOSO, 'Fernando Alonso'),
  emojis('👨‍🚀🌕👣', FAMOSO, 'Neil Armstrong'),
];

// ── 🧩 ¿DE DÓNDE ES? ──────────────────────────────────────────────────────
export const CEREBRO2_DE_DONDE: string[] = [
  deDonde('¿De qué país es el kebab?', 'Turquía'),
  deDonde('¿De qué país es la marca IKEA?', 'Suecia'),
  deDonde('¿De qué país es LEGO?', 'Dinamarca'),
  deDonde('¿De qué país es la marca Nokia?', 'Finlandia'),
  deDonde('¿De qué país es Samsung?', 'Corea del Sur'),
  deDonde('¿De qué comunidad autónoma es Zara?', 'Galicia (Arteixo, A Coruña)'),
  deDonde('¿De qué comunidad autónoma es Mercadona?', 'Comunidad Valenciana'),
  deDonde('¿De qué comunidad autónoma es la cerveza Mahou?', 'Comunidad de Madrid'),
  deDonde('¿De qué comunidad autónoma es la fabada?', 'Asturias'),
  deDonde('¿De qué comunidad autónoma es la ensaimada?', 'Islas Baleares (Mallorca)'),
  deDonde('¿De qué comunidad autónoma es el salmorejo?', 'Andalucía (Córdoba)'),
  deDonde('¿De qué comunidad autónoma es la Tomatina?', 'Comunidad Valenciana (Buñol)'),
  deDonde('¿De qué comunidad autónoma es el Descenso del Sella?', 'Asturias'),
  deDonde('¿De qué ciudad es la Feria de Abril?', 'Sevilla'),
  deDonde('¿De qué país es Shakira?', 'Colombia (Barranquilla)'),
  deDonde('¿Dónde nació Freddie Mercury?', 'En Zanzíbar, hoy parte de Tanzania'),
  deDonde('¿De qué país es Rihanna?', 'Barbados'),
  deDonde('¿De qué país es Bizarrap?', 'Argentina'),
  deDonde('¿De qué ciudad es la pizza margarita?', 'Nápoles (Italia)'),
  deDonde('¿En qué país nació el ron Bacardí?', 'Cuba (Santiago de Cuba, 1862)'),
  deDonde('¿De qué país es la cerveza Heineken?', 'Países Bajos'),
  deDonde('¿De qué país es la marca Toyota?', 'Japón'),
  deDonde('¿De qué país es Adidas?', 'Alemania'),
  deDonde('¿De dónde es el tango?', 'Del Río de la Plata: Argentina y Uruguay'),
  deDonde('¿De qué comunidad autónoma es el pisto manchego?', 'Castilla-La Mancha'),
];

// ── Pools para el mazo ────────────────────────────────────────────────────
export const MEGAMIX_CEREBRO2_INDIVIDUAL: Record<string, string[]> = {
  cerebro2MasOMenos: CEREBRO2_MAS_O_MENOS,
  cerebro2QueFueAntes: CEREBRO2_QUE_FUE_ANTES,
  cerebro2EresMayor: CEREBRO2_ERES_MAYOR,
  cerebro2Completa: CEREBRO2_COMPLETA,
  cerebro2QuienLoDijo: CEREBRO2_QUIEN_LO_DIJO,
};

export const MEGAMIX_CEREBRO2_GENERAL: Record<string, string[]> = {
  cerebro2QuienEsMayor: CEREBRO2_QUIEN_ES_MAYOR,
  cerebro2VerdadOBulo: CEREBRO2_VERDAD_O_BULO,
  cerebro2MasCerca: CEREBRO2_MAS_CERCA,
  cerebro2Ordenad: CEREBRO2_ORDENAD,
  cerebro2Emojis: CEREBRO2_EMOJIS,
  cerebro2DeDonde: CEREBRO2_DE_DONDE,
};
