// Cartas que salen de lo que cada jugador contestó en "Gustos" (PlayerSetup):
// - 🕵️ ¿QUIÉN DIJO…?: la mesa adivina quién contestó qué en "¿Eres más de…?".
// - 🧭 BANDOS: los de una opción contra los de la otra, con sus nombres.
// - 🧩 EL TERRENO DE…: una pregunta de cultura del tema que le gusta a esa
//   persona; si falla en su terreno, bebe; el resto apuesta antes.
// Todas son GENERALES (juega toda la mesa) y la respuesta va tras 🔒, así que
// el nombre no se ve hasta pulsar "Ver respuesta".
import { PROFILE_PAIRS, TASTE_CHIPS, type ProfileAnswers } from '@/data/tasteQuestionsContent';

export interface StoredTaste {
  chips?: string[];
  free?: string;
  perfil?: ProfileAnswers;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  category?: string;
}

interface NamedPlayer {
  id: string;
  name: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const listNames = (names: string[]) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;

/** ¿Quién dijo…? y Bandos, a partir de "¿Eres más de…?". */
export function buildProfileCards(players: NamedPlayer[], stored: Record<string, StoredTaste>): string[] {
  const cards: string[] = [];
  for (const pair of PROFILE_PAIRS) {
    const sideA: string[] = [];
    const sideB: string[] = [];
    for (const p of players) {
      const answer = stored[p.id]?.perfil?.[pair.key];
      if (answer === 'a') sideA.push(p.name);
      else if (answer === 'b') sideB.push(p.name);
    }
    const answered = sideA.length + sideB.length;
    if (answered === 0) continue;

    // ¿Quién dijo…? sobre el lado minoritario (si es de uno solo, mejor aún).
    const [few, fewWord, otherWord] =
      sideA.length && (sideA.length <= sideB.length || !sideB.length)
        ? [sideA, pair.a.word, pair.b.word]
        : [sideB, pair.b.word, pair.a.word];
    if (few.length > 0 && few.length < Math.max(2, players.length)) {
      const quien = few.length === 1 ? 'Alguien de la mesa dijo' : `${few.length} personas de la mesa dijeron`;
      cards.push(
        `🕵️ ¿QUIÉN DIJO…? ${quien} que es más ${fewWord} que ${otherWord}. A la de 3, señalad a quién creéis. Los que fallen beben 1; si nadie acierta, ${few.length === 1 ? 'esa persona reparte' : 'ellos reparten'} 2. 🔒 ${listNames(few)}`
      );
    }

    // Bandos: solo si hay gente en los dos lados.
    if (sideA.length > 0 && sideB.length > 0) {
      cards.push(
        `🧭 BANDOS: ${pair.a.label} (${listNames(sideA)}) contra ${pair.b.label} (${listNames(sideB)}). Cada bando tiene 20 segundos para defender lo suyo y la mesa vota a la de 3. El bando que pierda bebe 2.`
      );
    }
  }
  return cards;
}

// Qué categorías de trivia encajan con cada gusto.
const CHIP_TRIVIA: Record<string, string[]> = {
  musica: ['musica', 'eurovision'],
  series: ['cine'],
  cine: ['cine'],
  gaming: ['gaming'],
  viajes: ['geografia'],
  comida: ['comida'],
  deporte: ['deportes'],
  historia: ['historia'],
  ciencia: ['ciencia', 'biologia', 'naturaleza'],
  libros: ['literatura'],
  anime: ['gaming'],
  festivales: ['musica', 'eurovision'],
  cocinar: ['comida'],
  naturaleza: ['naturaleza', 'biologia'],
  arte: ['arte'],
  tecnologia: ['tecnologia', 'ciencia', 'matematicas'],
  psicologia: ['psicologia'],
  nostalgia: ['nostalgia'],
};

const chipWord = (key: string) =>
  (TASTE_CHIPS.find((c) => c.key === key)?.label ?? key).replace(/^\S+\s/, '').toLowerCase();

/** El terreno de…: 1 pregunta por gusto marcado (máx. 3 por persona). */
export function buildTerrainCards(
  players: NamedPlayer[],
  stored: Record<string, StoredTaste>,
  culture: TriviaQuestion[],
  football: TriviaQuestion[]
): string[] {
  const cards: string[] = [];
  const used = new Set<string>();
  for (const p of players) {
    const chips = shuffle((stored[p.id]?.chips ?? []).filter((c) => c === 'futbol' || CHIP_TRIVIA[c]));
    for (const chip of chips.slice(0, 3)) {
      const pool =
        chip === 'futbol'
          ? football
          : culture.filter((q) => CHIP_TRIVIA[chip].includes(String(q.category ?? '').toLowerCase()));
      const q = shuffle(pool).find(
        (x) => !used.has(x.question) && Array.isArray(x.options) && x.options[x.correctIndex] != null
      );
      if (!q) continue;
      used.add(q.question);
      const opciones = q.options.map((o, i) => `${'ABCD'[i] ?? i + 1}) ${o}`).join('  ');
      cards.push(
        `🧩 EL TERRENO DE ${p.name.toUpperCase()}: dijo que le gusta ${chip === 'futbol' ? 'el fútbol' : chipWord(chip)}, así que esta es para ${p.name}: ${q.question} ${opciones}. Antes, la mesa apuesta 👍/👎. Si falla, ${p.name} bebe 2; si acierta, reparte 2 y los que apostaron en contra beben 1. 🔒 ${q.options[q.correctIndex]}`
      );
    }
  }
  return cards;
}

// ─── Minijuegos que JUNTAN a la gente según sus gustos ─────────────────────
// - 🤝 EQUIPO: los que comparten un gusto contra el resto, con un minijuego del tema.
// - 🥊 CHOQUE DE GUSTOS: dos personas con gustos distintos, cada una con su tema.
// - 💞 ALMAS GEMELAS / 🧲 POLOS OPUESTOS: la pareja que más / menos coincide.
// - 📊 ¿CUÁNTOS SOIS…?: la mesa adivina cuántos contestaron algo (respuesta tras 🔒).
// - 🙋 ¡EN PIE!: se levantan los de un bando; la app sabe quién miente.
// - 🏕️ TRIBUS: la mesa se parte en dos según un "¿Eres más de…?" y juegan por equipos.

interface ChipGame {
  /** Lo que se nombra en un choque: "un cantante o grupo". */
  thing: string;
  /** Minijuegos por equipos. {E} = el equipo, {R} = el resto. */
  team: string[];
}

export const CHIP_GAMES: Record<string, ChipGame> = {
  musica: {
    thing: 'un cantante o grupo',
    team: [
      'Tararead sin letra: {E} tararean una canción y {R} tienen 15 segundos para adivinarla; luego al revés. Al mejor de 3; quien pierda bebe 2.',
      'Cantantes en cadena: alternando {E} y {R}, decid cantantes o grupos sin repetir. El equipo que se quede 5 segundos en blanco bebe 2.',
      'Termina el estribillo: {R} empiezan una canción y {E} tienen que seguirla. 3 canciones; por cada fallo, {E} beben 1. Si aciertan las 3, {R} beben 2.',
    ],
  },
  series: {
    thing: 'una serie',
    team: [
      'Serie en 3 palabras: un equipo describe una serie con solo 3 palabras y el otro adivina. 1 minuto por equipo; el que acierte menos bebe 2.',
      'Personajes en cadena: alternando {E} y {R}, decid personajes de series sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  futbol: {
    thing: 'un futbolista',
    team: [
      'Futbolistas en cadena: alternando {E} y {R}, decid futbolistas de LaLiga sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Club y estadio: {R} dicen un club y {E} tienen 5 segundos para decir su estadio. 4 clubes; por cada fallo {E} beben 1, y si los aciertan todos, {R} beben 2.',
    ],
  },
  gaming: {
    thing: 'un videojuego',
    team: [
      'Videojuegos en cadena: alternando {E} y {R}, decid videojuegos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Sonido gamer: {E} imitan un sonido o una música de videojuego y {R} adivinan de qué juego es. 3 intentos; cada fallo de {R} es 1 trago para {R}.',
    ],
  },
  viajes: {
    thing: 'un país',
    team: [
      'Capitales al vuelo: {R} dicen un país y {E} tienen 5 segundos para decir su capital. 4 países; cada fallo, 1 trago para {E}. Si aciertan todas, {R} beben 2.',
      '¿Dónde estoy?: {E} describen un sitio del mundo sin decir su nombre y {R} tienen 30 segundos para adivinarlo. Luego al revés; el que no acierte bebe 2.',
    ],
  },
  comida: {
    thing: 'un plato',
    team: [
      'Tres ingredientes: {R} dicen un plato y {E} tienen 10 segundos para decir 3 de sus ingredientes. 3 platos; cada fallo, 1 trago para {E}.',
      'Platos españoles en cadena: alternando {E} y {R}, decid platos típicos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  moda: {
    thing: 'una marca de ropa',
    team: [
      'Marcas en cadena: alternando {E} y {R}, decid marcas de ropa sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Estilistas: cada equipo elige a alguien del otro y en 30 segundos describe el look que le pondría para una boda. La mesa decide el mejor; el otro equipo bebe 2.',
    ],
  },
  cotilleo: {
    thing: 'un famoso o famosa',
    team: [
      'Famosos en cadena: alternando {E} y {R}, decid famosos que hayan salido en un escándalo sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Portada de revista: cada equipo inventa el titular de cotilleo más loco sobre alguien de la mesa. La mesa decide el mejor; el equipo perdedor bebe 2.',
    ],
  },
  deporte: {
    thing: 'un deporte',
    team: [
      'Mini olimpiadas: una persona de {E} contra una de {R}, sentadilla contra la pared. El equipo del que se levante antes bebe 2.',
      'Deportes en cadena: alternando {E} y {R}, decid deportes olímpicos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  cine: {
    thing: 'una película',
    team: [
      'Peli sin hablar: {E} representan una película con gestos y {R} tienen 30 segundos para adivinarla. Luego al revés; el que no acierte bebe 2.',
      'Actores en cadena: alternando {E} y {R}, decid actores o actrices sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  anime: {
    thing: 'un anime o personaje friki',
    team: [
      'Frikis en cadena: alternando {E} y {R}, decid personajes de anime, cómic o fantasía sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Superpoderes: {R} dicen un superpoder y {E} tienen 5 segundos para decir un personaje que lo tenga. 4 poderes; cada fallo, 1 trago para {E}.',
    ],
  },
  libros: {
    thing: 'un libro o escritor',
    team: [
      'Primera frase: cada equipo inventa la primera frase de un libro sobre alguien de la mesa. La mesa elige la mejor; el otro equipo bebe 2.',
      'Escritores en cadena: alternando {E} y {R}, decid escritores o títulos de libros sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  mascotas: {
    thing: 'un animal',
    team: [
      'Zoo humano: {E} imitan un animal sin hablar y {R} adivinan. 3 animales por equipo; el que acierte menos bebe 2.',
      'Razas en cadena: alternando {E} y {R}, decid razas de perro o gato sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  fiesta: {
    thing: 'una canción de discoteca',
    team: [
      'DJ humano: cada equipo canta el estribillo de un temazo de discoteca. La mesa decide cuál da más ganas de bailar; el otro equipo bebe 2.',
      'Paso de baile: {E} inventan un paso, {R} lo copian y añaden otro, y así seguido. El primero que se equivoque hace beber 2 a su equipo.',
    ],
  },
  historia: {
    thing: 'un personaje histórico',
    team: [
      'Personajes históricos en cadena: alternando {E} y {R}, decid personajes históricos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      '¿Quién soy?: {E} piensan en un personaje histórico y {R} pueden hacer 10 preguntas de sí o no. Si no lo adivinan, {R} beben 2; si lo adivinan, {E} beben 2.',
    ],
  },
  ciencia: {
    thing: 'un científico o un invento',
    team: [
      'Tabla periódica en cadena: alternando {E} y {R}, decid elementos químicos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Explícalo como a un niño: {R} eligen algo (el arcoíris, la gravedad, el wifi) y {E} lo explican en 20 segundos. Si la mesa no lo entiende, {E} beben 2.',
    ],
  },
  redes: {
    thing: 'un influencer',
    team: [
      'Trend en directo: {E} hacen un baile o trend de TikTok y {R} tienen que copiarlo. La mesa decide quién lo ha hecho mejor; el otro equipo bebe 2.',
      'Influencers en cadena: alternando {E} y {R}, decid influencers o youtubers sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  realities: {
    thing: 'un reality o concursante',
    team: [
      'Realities en cadena: alternando {E} y {R}, decid realities o concursantes famosos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Gala de expulsión: cada equipo nomina a alguien del otro y defiende en 20 segundos por qué debería irse. La mesa decide; el equipo del expulsado bebe 2.',
    ],
  },
  motor: {
    thing: 'una marca de coches',
    team: [
      'Marcas de coches en cadena: alternando {E} y {R}, decid marcas de coches o motos sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Gran premio: cada equipo imita la salida de una carrera con ruidos incluidos. La mesa decide la más realista; el otro equipo bebe 2.',
    ],
  },
  baile: {
    thing: 'un estilo de baile',
    team: [
      'Batalla de baile: una persona de {E} contra una de {R}, 15 segundos cada una. La mesa decide; el equipo que pierda bebe 2.',
      'Coreografía exprés: cada equipo tiene 30 segundos para preparar 4 pasos juntos y bailarlos a la vez. La más descoordinada bebe 2.',
    ],
  },
  festivales: {
    thing: 'un festival o artista de festival',
    team: [
      'Cartel soñado: cada equipo monta en 30 segundos el cartel de su festival con 3 artistas. La mesa elige al que iría; el otro equipo bebe 2.',
      'Festivales en cadena: alternando {E} y {R}, decid festivales de música sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  cocinar: {
    thing: 'un ingrediente',
    team: [
      'Chef sin cocina: {R} dicen 3 ingredientes y {E} tienen 20 segundos para inventar y vender un plato con ellos. Si la mesa no se lo comería, {E} beben 2.',
      'Ingredientes en cadena: alternando {E} y {R}, decid ingredientes de la paella (o de lo que diga la mesa) sin repetir. El equipo que se atasque bebe 2.',
    ],
  },
  naturaleza: {
    thing: 'un animal salvaje',
    team: [
      'Sonidos del bosque: {E} imitan un animal salvaje y {R} adivinan. 3 por equipo; el que acierte menos bebe 2.',
      'Árboles y plantas en cadena: alternando {E} y {R}, decid árboles o plantas sin repetir. El equipo que se atasque 5 segundos bebe 2.',
    ],
  },
  arte: {
    thing: 'un pintor o artista',
    team: [
      'Dibujo a ciegas: alguien de {E} dibuja con los ojos cerrados lo que digan {R} y su equipo tiene 30 segundos para adivinarlo. Luego al revés; el que no acierte bebe 2.',
      'Cuadro viviente: cada equipo posa como un cuadro famoso y el otro tiene que adivinarlo. El que no acierte bebe 2.',
    ],
  },
  juegosmesa: {
    thing: 'un juego de mesa',
    team: [
      'Juegos de mesa en cadena: alternando {E} y {R}, decid juegos de mesa o de cartas sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Pictionary de bar: alguien de {E} dibuja en el móvil una palabra que elijan {R}; su equipo tiene 30 segundos. Luego al revés; el que no acierte bebe 2.',
    ],
  },
  tecnologia: {
    thing: 'una app o marca tecnológica',
    team: [
      'Apps en cadena: alternando {E} y {R}, decid apps del móvil sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Tiempo de pantalla: cada equipo suma las horas de pantalla de hoy de su gente. El equipo con más horas bebe 2.',
    ],
  },
  horoscopo: {
    thing: 'un signo del zodiaco',
    team: [
      'Adivina el signo: {E} intentan adivinar el signo de cada persona de {R}, y luego al revés. El equipo que acierte menos bebe 2.',
      'Signos en cadena: alternando {E} y {R}, decid signos del zodiaco y un famoso de ese signo. El equipo que se atasque bebe 2.',
    ],
  },
  psicologia: {
    thing: 'una emoción o rasgo de personalidad',
    team: [
      'Red flags: alternando {E} y {R}, decid red flags en una cita sin repetir. El equipo que se atasque 5 segundos bebe 2.',
      'Diagnóstico: cada equipo describe en 20 segundos la personalidad de alguien del otro. Si esa persona dice que no ha acertado nada, el equipo que describía bebe 2.',
    ],
  },
  nostalgia: {
    thing: 'una serie o dibujo de los 2000',
    team: [
      'Sintonías: {E} tararean la sintonía de una serie o dibujo antiguo y {R} adivinan. 3 por equipo; el que acierte menos bebe 2.',
      'Cosas de los 2000 en cadena: alternando {E} y {R}, decid cosas de los 2000 (juguetes, móviles, programas…) sin repetir. El equipo que se atasque bebe 2.',
    ],
  },
};

// Minijuegos por tribus (la mesa partida en dos).
const TRIBE_GAMES = [
  'Teléfono escacharrado: cada tribu inventa una frase difícil y la otra se la pasa al oído de uno en uno. La tribu a la que le llegue más cambiada bebe 2.',
  'Palabra encadenada: alternando tribus, cada palabra empieza por la última sílaba de la anterior. La tribu que falle bebe 2.',
  'Peli sin hablar: cada tribu representa una película para la otra, 30 segundos por turno y 2 turnos. La que acierte menos bebe 2.',
  'El que se ríe pierde: una persona de cada tribu se mira fijamente a los ojos. La tribu del primero que se ría bebe 2.',
  'Abecedario fiestero: alternando tribus, decid cosas que se llevan a una fiesta por orden (A, B, C…). La tribu que se atasque bebe 2.',
  'Piedra, papel o tijera en cadena: se enfrentan uno a uno por orden. La tribu que se quede sin nadie antes bebe 2.',
];

const COMPAT_QUESTIONS = [
  'vuestro plan perfecto de sábado',
  'una canción para un viaje en coche',
  'la peli que pondríais esta noche',
  'lo primero que pediríais en un bar',
  'el destino de vuestro próximo viaje',
  'el emoji que más usáis',
  'la comida que pediríais a domicilio ahora mismo',
];

const chipLabel = (key: string) => TASTE_CHIPS.find((c) => c.key === key)?.label ?? key;

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildGroupCards(players: NamedPlayer[], stored: Record<string, StoredTaste>): string[] {
  const cards: string[] = [];
  const chipsOf = (p: NamedPlayer) => new Set((stored[p.id]?.chips ?? []).filter((c) => CHIP_GAMES[c]));
  const perfilOf = (p: NamedPlayer) => stored[p.id]?.perfil ?? {};

  // 🤝 EQUIPO: gustos que comparten 2 o más personas (máx. 3 cartas).
  const teamCards: string[] = [];
  for (const key of Object.keys(CHIP_GAMES)) {
    const team = players.filter((p) => chipsOf(p).has(key));
    if (team.length < 2) continue;
    const rest = players.filter((p) => !chipsOf(p).has(key));
    const E = listNames(team.map((p) => p.name));
    const R = rest.length ? listNames(rest.map((p) => p.name)) : 'los demás';
    const game = pick(CHIP_GAMES[key].team)
      .replace(/\{E\}/g, rest.length ? E : 'una mitad de la mesa')
      .replace(/\{R\}/g, rest.length ? R : 'la otra mitad');
    teamCards.push(
      rest.length
        ? `🤝 EQUIPO ${chipLabel(key).toUpperCase()}: ${E} marcasteis ${chipLabel(key)} y jugáis juntos contra ${R}. ${game}`
        : `🤝 TODA LA MESA ES DE ${chipLabel(key).toUpperCase()}: os ha gustado a todos, así que partíos en dos mitades. ${game}`
    );
  }
  cards.push(...shuffle(teamCards).slice(0, 3));

  // 🥊 CHOQUE DE GUSTOS: parejas con un gusto que el otro no tiene (máx. 3).
  const clashes: string[] = [];
  const pairs: [NamedPlayer, NamedPlayer][] = [];
  for (let i = 0; i < players.length; i++)
    for (let j = i + 1; j < players.length; j++) pairs.push([players[i], players[j]]);
  for (const [a, b] of shuffle(pairs)) {
    if (clashes.length >= 3) break;
    const ca = chipsOf(a);
    const cb = chipsOf(b);
    const onlyA = [...ca].filter((c) => !cb.has(c));
    const onlyB = [...cb].filter((c) => !ca.has(c));
    if (!onlyA.length || !onlyB.length) continue;
    const x = pick(onlyA);
    const y = pick(onlyB);
    clashes.push(
      `🥊 CHOQUE DE GUSTOS: ${a.name} (${chipLabel(x)}) contra ${b.name} (${chipLabel(y)}). Por turnos y sin parar, ${a.name} dice ${CHIP_GAMES[x].thing} y ${b.name} ${CHIP_GAMES[y].thing}, sin repetir. El primero que tarde más de 5 segundos bebe 2. Revancha: ahora cada uno con el tema del otro; quien falle bebe 1.`
    );
  }
  cards.push(...clashes);

  // 💞 ALMAS GEMELAS / 🧲 POLOS OPUESTOS
  const scored = pairs.map(([a, b]) => {
    const pa = perfilOf(a);
    const pb = perfilOf(b);
    const same: string[] = [...chipsOf(a)].filter((c) => chipsOf(b).has(c)).map((c) => chipLabel(c).replace(/^\S+\s/, '').toLowerCase());
    const diff: string[] = [];
    for (const pair of PROFILE_PAIRS) {
      const x = pa[pair.key];
      const y = pb[pair.key];
      if (!x || !y) continue;
      if (x === y) same.push((x === 'a' ? pair.a : pair.b).label.replace(/^\S+\s/, '').toLowerCase());
      else diff.push(`${pair.a.label.replace(/^\S+\s/, '').toLowerCase()}/${pair.b.label.replace(/^\S+\s/, '').toLowerCase()}`);
    }
    return { a, b, same, diff };
  });
  const best = [...scored].sort((p, q) => q.same.length - p.same.length)[0];
  if (best && best.same.length >= 2) {
    for (const question of shuffle(COMPAT_QUESTIONS).slice(0, 2)) {
      cards.push(
        `💞 ALMAS GEMELAS: ${best.a.name} y ${best.b.name}, sois quienes más coincidís de la mesa (${best.same.slice(0, 4).join(', ')}). Prueba: a la de 3 decid a la vez ${question}. Si coincidís, repartís 3 entre los dos; si no, bebéis 2 cada uno.`
      );
    }
  }
  const worst = [...scored].sort((p, q) => q.diff.length - p.diff.length)[0];
  if (worst && worst.diff.length >= 2) {
    cards.push(
      `🧲 POLOS OPUESTOS: ${worst.a.name} y ${worst.b.name}, no podríais ser más distintos (${worst.diff.slice(0, 3).join(', ')}). Tenéis 30 segundos para encontrar 3 cosas que os gusten a los dos. Si no lo conseguís, bebéis 2 cada uno.`
    );
  }

  // 📊 ¿CUÁNTOS SOIS…?, 🙋 ¡EN PIE! y 🏕️ TRIBUS a partir de "¿Eres más de…?"
  const counted: string[] = [];
  const standUp: string[] = [];
  const tribes: string[] = [];
  for (const pair of PROFILE_PAIRS) {
    const sideA = players.filter((p) => perfilOf(p)[pair.key] === 'a').map((p) => p.name);
    const sideB = players.filter((p) => perfilOf(p)[pair.key] === 'b').map((p) => p.name);
    const answered = sideA.length + sideB.length;
    if (answered < 3) continue;
    const flip = Math.random() < 0.5;
    const [side, opt] = flip ? [sideA, pair.a] : [sideB, pair.b];
    const [side2, opt2] = flip ? [sideB, pair.b] : [sideA, pair.a];
    counted.push(
      `📊 ¿CUÁNTOS SOIS…? ¿Cuántas personas de la mesa dijeron que son ${opt.word}? A la de 3, cada uno enseña un número con los dedos. Los que fallen beben 1; quien acierte exacto reparte 2. 🔒 ${side.length}${side.length ? `: ${listNames(side)}` : ' (nadie)'}`
    );
    standUp.push(
      `🙋 ¡EN PIE! Que se levanten los que sean ${opt2.word} (solo quien contestó en Gustos). La app sabe la verdad: pulsad "Ver respuesta". Quien haya mentido bebe 3; los que están de pie brindan y beben 1. 🔒 ${side2.length ? listNames(side2) : 'Nadie debería estar de pie'}`
    );
    if (sideA.length && sideB.length) {
      tribes.push(
        `🏕️ TRIBUS: ¡${pair.a.label} contra ${pair.b.label}! Tribu ${pair.a.label}: ${listNames(sideA)}. Tribu ${pair.b.label}: ${listNames(sideB)}.${answered < players.length ? ' Quien no contestó se une a la tribu más pequeña.' : ''} ${pick(TRIBE_GAMES)}`
      );
    }
  }
  cards.push(...shuffle(counted).slice(0, 2), ...shuffle(standUp).slice(0, 2), ...shuffle(tribes).slice(0, 3));
  return cards;
}
