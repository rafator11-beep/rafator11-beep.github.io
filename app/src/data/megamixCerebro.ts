// ─── MEGAMIX · JUEGOS DE CABEZA (actualización Invierno 2026) ─────────────
// Preguntas de "pensar" para que juegue cualquiera, sepa mucho o poco:
// apostar, comparar, adivinar cifras, ordenar. La respuesta va detrás de 🔒 y
// la carta la enseña con un botón "Ver respuesta" (ver utils/cardAnswer.ts).
//
// INDIVIDUALES (🧠 + {player}): contesta el de turno, pero antes el resto
//   apuesta con el pulgar si acertará → toda la mesa está metida.
// GRUPALES (🧩, sin {player}): toda la mesa contesta a la vez.
// El mazo de Megamix ya alterna: primero una individual y luego una grupal.
//
// Todas las fechas y cifras están comprobadas; si añades más, que sean datos
// estables (nada que cambie cada temporada).

const APUESTA = 'La mesa apuesta antes: 👍 acierta / 👎 falla.';
const CASTIGO = 'Si falla, bebe 2; quien apostó mal, 1 trago.';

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

// ── 🧠 ¿MÁS O MENOS? ──────────────────────────────────────────────────────
export const CEREBRO_MAS_O_MENOS: string[] = [
  masOMenos('¿la Torre Eiffel mide más o menos de 300 metros?', 'MÁS: unos 330 m con la antena'),
  masOMenos('¿el Everest mide más o menos de 9.000 metros?', 'MENOS: 8.849 m'),
  masOMenos('¿de Madrid a Barcelona por carretera hay más o menos de 500 km?', 'MÁS: unos 620 km'),
  masOMenos('¿en España vivimos más o menos de 45 millones de personas?', 'MÁS: unos 49 millones'),
  masOMenos('¿el cuerpo humano adulto tiene más o menos de 200 huesos?', 'MÁS: 206'),
  masOMenos('¿un piano tiene más o menos de 100 teclas?', 'MENOS: 88'),
  masOMenos('¿en la ONU hay más o menos de 200 países?', 'MENOS: 193'),
  masOMenos('¿el Burj Khalifa mide más o menos de 1 kilómetro?', 'MENOS: 828 m'),
  masOMenos('¿la Guerra de los Cien Años duró más o menos de 100 años?', 'MÁS: 116 años (1337-1453)'),
  masOMenos('¿de la Tierra a la Luna hay más o menos de 500.000 km?', 'MENOS: unos 384.000 km'),
  masOMenos('¿una persona adulta tiene más o menos de 3 litros de sangre?', 'MÁS: unos 5 litros'),
  masOMenos('¿el Mundial de 2026 tuvo más o menos de 100 partidos?', 'MÁS: 104 partidos, con 48 selecciones'),
  masOMenos('¿el Tour de Francia tiene más o menos de 20 etapas?', 'MÁS: 21 etapas'),
  masOMenos('¿la Fosa de las Marianas tiene más o menos de 10 km de profundidad?', 'MÁS: casi 11 km'),
  masOMenos('¿una ballena azul puede pesar más o menos de 100 toneladas?', 'MÁS: hasta unas 150-200 toneladas'),
  masOMenos('¿la luz va a más o menos de 1 millón de km por segundo?', 'MENOS: unos 300.000 km/s'),
  masOMenos('¿una persona adulta tiene más o menos de 30 dientes?', 'MÁS: 32 contando las muelas del juicio'),
  masOMenos('¿la superficie del Sol está a más o menos de 10.000 °C?', 'MENOS: unos 5.500 °C'),
  masOMenos('¿la Gran Muralla China mide más o menos de 10.000 km sumando todos sus tramos?', 'MÁS: más de 21.000 km'),
  masOMenos('¿un guepardo corre a más o menos de 100 km/h?', 'MÁS: puede pasar de 100 km/h'),
  masOMenos('¿una maratón tiene más o menos de 40 km?', 'MÁS: 42,195 km'),
  masOMenos('¿el corazón late más o menos de 50.000 veces al día?', 'MÁS: unas 100.000 veces'),
  masOMenos('¿Isabel II reinó más o menos de 60 años?', 'MÁS: 70 años (1952-2022)'),
  masOMenos('¿Nadal ganó más o menos de 20 Grand Slams?', 'MÁS: 22'),
  masOMenos('¿Messi tiene más o menos de 7 Balones de Oro?', 'MÁS: 8'),
  masOMenos('¿el Teide mide más o menos de 4.000 metros?', 'MENOS: 3.715 m'),
  masOMenos('¿el río Tajo mide más o menos de 1.000 km?', 'MÁS: unos 1.007 km, el más largo de la Península'),
  masOMenos('¿un año en Marte dura más o menos de 500 días terrestres?', 'MÁS: unos 687 días'),
  masOMenos('¿la Estatua de la Libertad mide más o menos de 100 metros con su pedestal?', 'MENOS: unos 93 m'),
  masOMenos('¿Messi marcó más o menos de 80 goles en el año 2012?', 'MÁS: 91, récord en un año natural'),
];

// ── 🧠 ¿QUÉ FUE ANTES? ────────────────────────────────────────────────────
export const CEREBRO_QUE_FUE_ANTES: string[] = [
  queFueAntes('el teléfono', 'la bombilla de Edison', 'El teléfono (1876); la bombilla, 1879'),
  queFueAntes('la imprenta de Gutenberg', 'el descubrimiento de América', 'La imprenta (hacia 1450); América, 1492'),
  queFueAntes('la caída del Muro de Berlín', 'la Expo de Sevilla', 'El Muro (1989); la Expo, 1992'),
  queFueAntes('la llegada del hombre a la Luna', 'la muerte de Franco', 'La Luna (1969); Franco murió en 1975'),
  queFueAntes('Google', 'las monedas de euro', 'Google (1998); el euro en el bolsillo, 2002'),
  queFueAntes('el primer iPhone', 'el Mundial que ganó España', 'El iPhone (2007); el Mundial, 2010'),
  queFueAntes('Facebook', 'YouTube', 'Facebook (2004); YouTube, 2005'),
  queFueAntes('el hundimiento del Titanic', 'la Primera Guerra Mundial', 'El Titanic (1912); la guerra empezó en 1914'),
  queFueAntes('Cleopatra', 'la Gran Pirámide de Guiza', 'La pirámide, de lejos (hacia 2560 a. C.); Cleopatra murió en el 30 a. C.'),
  queFueAntes('la Revolución francesa', 'la independencia de Estados Unidos', 'La independencia de EE. UU. (1776); la Revolución, 1789'),
  queFueAntes('la fundación del Real Madrid', 'la del FC Barcelona', 'El Barça (1899); el Madrid, 1902'),
  queFueAntes('el nacimiento de Cervantes', 'el de Shakespeare', 'Cervantes (1547); Shakespeare, 1564'),
  queFueAntes('la Coca-Cola', 'la Torre Eiffel', 'La Coca-Cola (1886); la Torre Eiffel, 1889'),
  queFueAntes('la Constitución española', 'el Mundial 82 en España', 'La Constitución (1978); el Mundial, 1982'),
  queFueAntes('WhatsApp', 'Instagram', 'WhatsApp (2009); Instagram, 2010'),
  queFueAntes('el primer Gran Hermano en España', 'la primera Operación Triunfo', 'Gran Hermano (2000); OT, 2001'),
  queFueAntes('la Universidad de Oxford', 'el Imperio azteca', 'Oxford: ya se daban clases hacia 1096; Tenochtitlan se fundó en 1325'),
  queFueAntes('Netflix', 'Google', 'Netflix (1997); Google, 1998'),
  queFueAntes('el lanzamiento de ChatGPT', 'el Mundial de Qatar', 'El Mundial (empezó el 20/11/2022); ChatGPT salió el 30/11/2022'),
  queFueAntes('el Tetris', 'Super Mario Bros', 'El Tetris (1984); Super Mario Bros, 1985'),
  queFueAntes('la penicilina', 'la Guerra Civil española', 'La penicilina (1928); la guerra, 1936'),
  queFueAntes('el primer Mundial de fútbol', 'la Segunda República española', 'El Mundial (julio de 1930); la República, abril de 1931'),
  queFueAntes('la Gioconda', 'el descubrimiento de América', 'América (1492); Leonardo empezó la Gioconda hacia 1503'),
  queFueAntes('la fregona', 'el chupa chups', 'El Chupa Chups (1958); la fregona, 1964. Los dos, inventos españoles'),
  queFueAntes('la PlayStation', 'el euro', 'La PlayStation (1994 en Japón); el euro, 1999 (en monedas, 2002)'),
  queFueAntes('los Juegos Olímpicos de Barcelona', 'la Expo de Sevilla', 'La Expo (abril de 1992); Barcelona 92 empezó en julio'),
  queFueAntes('el primer móvil con cámara', 'el primer Harry Potter', 'Harry Potter (libro, 1997); el primer móvil con cámara, 2000'),
  queFueAntes('Spotify', 'el iPhone', 'El iPhone (2007); Spotify, 2008'),
  queFueAntes('la mili obligatoria acabó en España', 'llegaron las monedas de euro', 'Se acabó la mili (2001); el euro, 2002'),
];

// ── 🧠 ¿ERES MAYOR QUE…? ──────────────────────────────────────────────────
export const CEREBRO_ERES_MAYOR: string[] = [
  eresMayor('Rosalía', 'el 25 de septiembre de 1992'),
  eresMayor('Bad Bunny', 'el 10 de marzo de 1994'),
  eresMayor('Aitana', 'el 27 de abril de 1999'),
  eresMayor('Quevedo', 'el 7 de diciembre de 2001'),
  eresMayor('Lamine Yamal', 'el 13 de julio de 2007'),
  eresMayor('Pedri', 'el 25 de noviembre de 2002'),
  eresMayor('Carlos Alcaraz', 'el 5 de mayo de 2003'),
  eresMayor('Ibai Llanos', 'el 26 de marzo de 1995'),
  eresMayor('la princesa Leonor', 'el 31 de octubre de 2005'),
  eresMayor('Billie Eilish', 'el 18 de diciembre de 2001'),
  eresMayor('Dua Lipa', 'el 22 de agosto de 1995'),
  eresMayor('Zendaya', 'el 1 de septiembre de 1996'),
  eresMayor('Kylian Mbappé', 'el 20 de diciembre de 1998'),
  eresMayor('Vinícius Júnior', 'el 12 de julio de 2000'),
  eresMayor('Jude Bellingham', 'el 29 de junio de 2003'),
  eresMayor('Bizarrap', 'el 29 de agosto de 1998'),
  eresMayor('C. Tangana', 'el 16 de julio de 1990'),
  eresMayor('Karol G', 'el 14 de febrero de 1991'),
  eresMayor('TheGrefg', 'el 24 de abril de 1997'),
  eresMayor('Ester Expósito', 'el 26 de enero de 2000'),
  eresMayor('Taylor Swift', 'el 13 de diciembre de 1989'),
  eresMayor('Harry Styles', 'el 1 de febrero de 1994'),
  eresMayor('Marc Márquez', 'el 17 de febrero de 1993'),
  eresMayor('Rauw Alejandro', 'el 10 de enero de 1993'),
  eresMayor('AuronPlay', 'el 5 de noviembre de 1988'),
  eresMayor('Úrsula Corberó', 'el 11 de agosto de 1989'),
  eresMayor('Ed Sheeran', 'el 17 de febrero de 1991'),
  eresMayor('Rihanna', 'el 20 de febrero de 1988'),
];

// ── 🧩 ¿QUIÉN ES MAYOR? ───────────────────────────────────────────────────
export const CEREBRO_QUIEN_ES_MAYOR: string[] = [
  quienEsMayor('Shakira', 'Piqué', 'Shakira, 10 años justos: los dos nacieron un 2 de febrero (1977 y 1987)'),
  quienEsMayor('Rosalía', 'Bad Bunny', 'Rosalía (1992); Bad Bunny es de 1994'),
  quienEsMayor('Messi', 'Cristiano Ronaldo', 'Cristiano (5/2/1985); Messi, 24/6/1987'),
  quienEsMayor('Nadal', 'Messi', 'Nadal (3/6/1986); Messi, 24/6/1987'),
  quienEsMayor('Taylor Swift', 'Rihanna', 'Rihanna (20/2/1988); Taylor, 13/12/1989'),
  quienEsMayor('la princesa Leonor', 'Lamine Yamal', 'Leonor (31/10/2005); Lamine, 13/7/2007'),
  quienEsMayor('Alcaraz', 'Pedri', 'Pedri (25/11/2002); Alcaraz, 5/5/2003'),
  quienEsMayor('Pedro Sánchez', 'la reina Letizia', 'Pedro Sánchez (29/2/1972); Letizia, 15/9/1972'),
  quienEsMayor('Ibai', 'Dua Lipa', 'Ibai (26/3/1995); Dua Lipa, 22/8/1995'),
  quienEsMayor('Billie Eilish', 'Quevedo', 'Quevedo, por 11 días: 7/12/2001 contra 18/12/2001'),
  quienEsMayor('Harry Styles', 'Bad Bunny', 'Harry Styles (1/2/1994); Bad Bunny, 10/3/1994'),
  quienEsMayor('Ed Sheeran', 'Karol G', 'Karol G, por 3 días: 14/2/1991 contra 17/2/1991'),
  quienEsMayor('Mbappé', 'Bizarrap', 'Bizarrap (29/8/1998); Mbappé, 20/12/1998'),
  quienEsMayor('Vinícius', 'Ester Expósito', 'Ester Expósito (26/1/2000); Vini, 12/7/2000'),
  quienEsMayor('Fernando Alonso', 'Beyoncé', 'Alonso (29/7/1981); Beyoncé, 4/9/1981'),
  quienEsMayor('Penélope Cruz', 'Leonardo DiCaprio', 'Penélope (28/4/1974); DiCaprio, 11/11/1974'),
  quienEsMayor('Raphael', 'Mick Jagger', 'Raphael (5/5/1943); Jagger, 26/7/1943'),
  quienEsMayor('Felipe VI', 'Alejandro Sanz', 'Felipe VI (30/1/1968); Sanz, 18/12/1968'),
  quienEsMayor('Marc Márquez', 'Rauw Alejandro', 'Rauw Alejandro (10/1/1993); Márquez, 17/2/1993'),
  quienEsMayor('Brad Pitt', 'Keanu Reeves', 'Brad Pitt (18/12/1963); Keanu, 2/9/1964'),
  quienEsMayor('Úrsula Corberó', 'Taylor Swift', 'Úrsula (11/8/1989); Taylor, 13/12/1989'),
  quienEsMayor('Sergio Ramos', 'Nadal', 'Ramos (30/3/1986); Nadal, 3/6/1986'),
  quienEsMayor('Ronaldinho', 'Pau Gasol', 'Ronaldinho (21/3/1980); Gasol, 6/7/1980'),
  quienEsMayor('Alcaraz', 'Jude Bellingham', 'Alcaraz (5/5/2003); Bellingham, 29/6/2003'),
  quienEsMayor('Enrique Iglesias', 'Shakira', 'Enrique (8/5/1975); Shakira, 2/2/1977'),
  quienEsMayor('Jennifer Lopez', 'Felipe VI', 'Felipe VI (30/1/1968); J.Lo, 24/7/1969'),
  quienEsMayor('Paul McCartney', 'Mick Jagger', 'McCartney (18/6/1942); Jagger, 26/7/1943'),
  quienEsMayor('Mr. Bean (Rowan Atkinson)', 'Ana Obregón', 'Rowan Atkinson (6/1/1955); Ana Obregón, 18/3/1955'),
];

// ── 🧩 ¿VERDAD O BULO? ────────────────────────────────────────────────────
export const CEREBRO_VERDAD_O_BULO: string[] = [
  verdadOBulo('Los pulpos tienen tres corazones.', 'VERDAD'),
  verdadOBulo('Un día en Venus dura más que un año en Venus.', 'VERDAD: tarda 243 días en girar sobre sí mismo y 225 en dar la vuelta al Sol'),
  verdadOBulo('La Gran Muralla China se ve a simple vista desde la Luna.', 'BULO'),
  verdadOBulo('Los plátanos son un poquito radiactivos.', 'VERDAD: por el potasio, aunque es inofensivo'),
  verdadOBulo('Cleopatra vivió más cerca de la llegada a la Luna que de la construcción de la Gran Pirámide.', 'VERDAD'),
  verdadOBulo('Las personas solo usamos el 10 % del cerebro.', 'BULO'),
  verdadOBulo('La miel bien guardada puede durar miles de años.', 'VERDAD: se ha encontrado miel comestible en tumbas egipcias'),
  verdadOBulo('Los tiburones existen desde antes que los árboles.', 'VERDAD: unos 450 millones de años contra unos 385'),
  verdadOBulo('Napoleón era bajísimo.', 'BULO: medía alrededor de 1,69 m, lo normal en su época'),
  verdadOBulo('La Universidad de Oxford es más antigua que el Imperio azteca.', 'VERDAD'),
  verdadOBulo('Los avestruces esconden la cabeza bajo tierra cuando tienen miedo.', 'BULO'),
  verdadOBulo('Un rayo nunca cae dos veces en el mismo sitio.', 'BULO: los rascacielos reciben decenas al año'),
  verdadOBulo('Medido desde su base, el Everest no es la montaña más alta del mundo.', 'VERDAD: el Mauna Kea, en Hawái, mide más desde el fondo del mar'),
  verdadOBulo('La ñ solo se usa en español.', 'BULO: también en gallego, asturiano, tagalo o bretón, entre otros'),
  verdadOBulo('Hay pingüinos en el Polo Norte.', 'BULO: viven en el hemisferio sur'),
  verdadOBulo('La Torre Eiffel crece unos centímetros en verano.', 'VERDAD: el hierro se dilata con el calor'),
  verdadOBulo('Botánicamente, el plátano es una baya y la fresa no.', 'VERDAD'),
  verdadOBulo('El logo de Chupa Chups lo diseñó Salvador Dalí.', 'VERDAD'),
  verdadOBulo('La fregona la inventó un español.', 'VERDAD: Manuel Jalón, en 1964'),
  verdadOBulo('Los Reyes Católicos se casaron en Valladolid.', 'VERDAD: en 1469'),
  verdadOBulo('Una cucaracha puede vivir varios días sin cabeza.', 'VERDAD: hasta una semana o más'),
  verdadOBulo('Los koalas pueden dormir hasta 20 horas al día.', 'VERDAD'),
  verdadOBulo('El símbolo del euro se inspira en la letra griega épsilon.', 'VERDAD'),
  verdadOBulo('La Coca-Cola era verde al principio.', 'BULO'),
  verdadOBulo('El color de la caja negra de los aviones es negro.', 'BULO: es naranja, para encontrarla mejor'),
  verdadOBulo('Las jirafas tienen el mismo número de vértebras en el cuello que las personas.', 'VERDAD: siete'),
  verdadOBulo('Los peces de colores solo tienen 3 segundos de memoria.', 'BULO: recuerdan cosas durante meses'),
  verdadOBulo('El Sol es blanco, no amarillo.', 'VERDAD: lo vemos amarillo por la atmósfera'),
  verdadOBulo('Escocia tiene como animal nacional el unicornio.', 'VERDAD'),
];

// ── 🧩 EL QUE MÁS SE ACERQUE ──────────────────────────────────────────────
export const CEREBRO_MAS_CERCA: string[] = [
  masCerca('¿en qué año se inauguró la Torre Eiffel?', '1889'),
  masCerca('¿en qué año se estrenó la peli Titanic?', '1997'),
  masCerca('¿cuántos metros mide el Everest?', '8.849 m'),
  masCerca('¿en qué año nació Picasso?', '1881, en Málaga'),
  masCerca('¿cuántos habitantes tiene la ciudad de Madrid?', 'Unos 3,4 millones'),
  masCerca('¿en qué año llegó la primera PlayStation a Europa?', '1995'),
  masCerca('¿cuántos años reinó Isabel II de Inglaterra?', '70 años'),
  masCerca('¿en qué año se estrenó Aquí no hay quien viva?', '2003'),
  masCerca('¿cuántos goles marcó Messi en el año 2012?', '91'),
  masCerca('¿en qué año se fundó Mercadona?', '1977'),
  masCerca('¿en qué año se descubrió la penicilina?', '1928'),
  masCerca('¿cuántos huesos tiene el cuerpo humano adulto?', '206'),
  masCerca('¿cuántos kilómetros hay en avión de Madrid a Nueva York?', 'Unos 5.800 km'),
  masCerca('¿en qué año se hundió el Titanic?', '1912'),
  masCerca('¿cuántas teclas tiene un piano?', '88'),
  masCerca('¿en qué año se inauguró el Metro de Madrid?', '1919'),
  masCerca('¿cuántos metros mide el Teide?', '3.715 m'),
  masCerca('¿en qué año pisó el hombre la Luna?', '1969'),
  masCerca('¿cuántos países forman la Unión Europea?', '27'),
  masCerca('¿en qué año se publicó la primera parte del Quijote?', '1605'),
  masCerca('¿cuántas selecciones jugaron el Mundial de 2026?', '48'),
  masCerca('¿en qué año cayó el Muro de Berlín?', '1989'),
  masCerca('¿cuántos kilómetros mide el Camino de Santiago francés desde Roncesvalles?', 'Unos 760-790 km'),
  masCerca('¿a cuántos grados hierve el agua en la cima del Everest?', 'A unos 70 °C'),
];

// ── 🧩 ORDENADLOS ENTRE TODOS ─────────────────────────────────────────────
export const CEREBRO_ORDENAD: string[] = [
  ordenadlos('Del más antiguo al más moderno', 'iPod, Walkman, CD', 'Walkman (1979) → CD (1982) → iPod (2001)'),
  ordenadlos('Del más alto al más bajo', 'Torre Eiffel, Estatua de la Libertad, Burj Khalifa', 'Burj Khalifa (828 m) → Torre Eiffel (330 m) → Estatua de la Libertad (93 m)'),
  ordenadlos('Por año de fundación, del más antiguo al más nuevo', 'Atlético de Madrid, FC Barcelona, Real Madrid', 'Barça (1899) → Real Madrid (1902) → Atlético (1903)'),
  ordenadlos('De más a menos habitantes', 'Sevilla, Barcelona, Valencia, Madrid', 'Madrid → Barcelona → Valencia → Sevilla'),
  ordenadlos('Del mayor al más joven', 'Messi, Cristiano, Nadal', 'Cristiano (1985) → Nadal (1986) → Messi (1987)'),
  ordenadlos('De la mayor a la más joven', 'Aitana, Shakira, Rosalía', 'Shakira (1977) → Rosalía (1992) → Aitana (1999)'),
  ordenadlos('Por fecha de lanzamiento', 'Instagram, YouTube, Facebook, Twitter', 'Facebook (2004) → YouTube (2005) → Twitter (2006) → Instagram (2010)'),
  ordenadlos('Del planeta más grande al más pequeño', 'Tierra, Saturno, Marte, Júpiter', 'Júpiter → Saturno → Tierra → Marte'),
  ordenadlos('Del río más largo al más corto', 'Guadalquivir, Duero, Tajo, Ebro', 'Tajo → Ebro → Duero → Guadalquivir'),
  ordenadlos('Por fecha, del más antiguo al más reciente', 'Juegos de Barcelona, Constitución, monedas de euro, Mundial 82', 'Constitución (1978) → Mundial 82 → Barcelona 92 → euro (2002)'),
  ordenadlos('Por año de estreno', 'Frozen, Toy Story, Shrek', 'Toy Story (1995) → Shrek (2001) → Frozen (2013)'),
  ordenadlos('De más a menos superficie', 'Brasil, India, Rusia, Canadá', 'Rusia → Canadá → Brasil → India'),
  ordenadlos('Del pico más alto al más bajo', 'Aneto, Teide, Mulhacén', 'Teide (3.715) → Mulhacén (3.479) → Aneto (3.404)'),
  ordenadlos('De más a menos habitantes', 'Estados Unidos, India, Indonesia, China', 'India → China → Estados Unidos → Indonesia'),
  ordenadlos('Por fecha, del más antiguo al más reciente', 'teléfono, bombilla, avión, televisión', 'Teléfono (1876) → bombilla (1879) → avión (1903) → televisión (años 20)'),
  ordenadlos('Por año de lanzamiento', 'Nintendo Switch, PlayStation 2, Wii', 'PS2 (2000) → Wii (2006) → Switch (2017)'),
  ordenadlos('Del animal más pesado al más ligero', 'elefante africano, ballena azul, hipopótamo, jirafa', 'Ballena azul → elefante → hipopótamo → jirafa'),
  ordenadlos('Por fecha de nacimiento, del más antiguo al más reciente', 'Picasso, Velázquez, Goya, Dalí', 'Velázquez (1599) → Goya (1746) → Picasso (1881) → Dalí (1904)'),
  ordenadlos('Por año, del más antiguo al más reciente', 'ChatGPT, iPhone, WhatsApp, Google', 'Google (1998) → iPhone (2007) → WhatsApp (2009) → ChatGPT (2022)'),
  ordenadlos('Por año, del más antiguo al más reciente', 'Mundial de Sudáfrica, Eurocopa de Austria y Suiza, Eurocopa de Polonia y Ucrania', 'Euro 2008 → Mundial 2010 → Euro 2012 (las tres ganadas por España)'),
];

// ── Pools para el mazo ────────────────────────────────────────────────────
export const MEGAMIX_CEREBRO_INDIVIDUAL: Record<string, string[]> = {
  cerebroMasOMenos: CEREBRO_MAS_O_MENOS,
  cerebroQueFueAntes: CEREBRO_QUE_FUE_ANTES,
  cerebroEresMayor: CEREBRO_ERES_MAYOR,
};

export const MEGAMIX_CEREBRO_GENERAL: Record<string, string[]> = {
  cerebroQuienEsMayor: CEREBRO_QUIEN_ES_MAYOR,
  cerebroVerdadOBulo: CEREBRO_VERDAD_O_BULO,
  cerebroMasCerca: CEREBRO_MAS_CERCA,
  cerebroOrdenad: CEREBRO_ORDENAD,
};
