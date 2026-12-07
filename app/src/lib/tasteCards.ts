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
