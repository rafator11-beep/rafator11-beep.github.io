import { useState, useEffect, useCallback, useMemo } from 'react';
import { GameMode, Player } from '@/types/game';
import { TASTE_CARD_TEMPLATES } from '@/data/tasteQuestionsContent';
import { buildGroupCards, buildProfileCards, buildTerrainCards, type StoredTaste } from '@/lib/tasteCards';
import { fetchThemeCards } from '@/services/customThemeService';
import {
  normasRonda,
  clasico,
  yoNunca,
  picante,
  nostalgia,
  quienEsMasProbable,
  pacovers,
  getMegamixContent,
  getStructuredMegamix,
  enLaCamaY,
  categoriasLetras,
  categoriasReto,
  isIndividualCard,
} from '@/data/gameContent';
import {
  clasicoExtra,
  yoNuncaExtra,
  picanteExtra,
  masProbableExtra,
  pacoversExtra,
  enLaCamaYExtra,
  categoriasLetrasExtra,
  categoriasRetoExtra,
} from '@/data/gameContentExtra';
import {
  quienEsMasProbableExtra2,
  yoNuncaExtra2,
  categoriasRetoExtra2,
  picanteExtra2,
  clasicoExtra2,
  pacoversExtra2,
  enLaCamaYExtra2,
  categoriasLetrasExtra2,
} from '@/data/gameContentExtra2';
import {
  clasicoExtra3,
  yoNuncaExtra3,
  picanteExtra3,
  masProbableExtra3,
  pacoversExtra3,
  espanaExtra3,
  enLaCamaYExtra3,
  categoriasLetrasExtra3,
  categoriasRetoExtra3,
} from '@/data/gameContentExtra3';
import { customPartyRetos as importedCustomRetos } from '@/data/customPartyRetos';
import { footballQuestions } from '@/data/footballQuestionsNew';
import { cultureQuestions } from '@/data/cultureQuestions';
import { cultureQuestionsNew2025 } from '@/data/cultureQuestionsNew2025';
import {
  triviaPrimaria,
  triviaESO,
  triviaBachillerato,
  triviaVidaCotidiana,
} from '@/data/triviaConocimientoContent';
import { buildGodDeck } from '@/lib/godDeck';
import { rememberQuizIds } from '@/lib/recentContent';
import { sanitizeCardText } from '../../components/game/CardDisplay';
import {
  megamixRetosV4,
  yoNuncaV4,
  picanteV4,
  votacionV4,
  normasV4,
  duelosV4,
  cadenasV4,
} from '@/data/gameContentExtra13';
import {
  yoNuncaV5,
  retosV5,
  picanteV5,
  votacionV5,
  clasicoV5,
  enLaCamaV5,
  espanaV5,
  normasV5,
  duelosV5,
} from '@/data/updatePostVerano2026';
import {
  yoNuncaV5b,
  retosV5b,
  picanteV5b,
  votacionV5b,
  clasicoV5b,
  enLaCamaV5b,
  espanaV5b,
  normasV5b,
  duelosV5b,
} from '@/data/updatePostVerano2026_v2';
import {
  manosArribaV5,
  elRankingV5,
  escenaV5,
  dosVerdadesV5,
  elMovilV5,
  diezSegundosV5,
  yoNuncaV5c,
  picanteV5c,
  votacionV5c,
  retosV5c,
  cadenaV5c,
  enLaCamaV5c,
} from '@/data/updatePostVerano2026_v3';
import {
  genYoNunca,
  genCadena,
  genCategorias,
  genCulturaChupistica,
  genDiezSegundos,
  genVotacion,
  genManosArriba,
  genTodosALaVez,
  genRanking,
  genEnLaCama,
  genRetos,
  genVerdadOBebe,
  genEscena,
  genMovil,
  genDosVerdades,
  genQuePrefieres,
  genParanoia,
} from '@/data/generatedParty';
import {
  moreYoNunca,
  morePicante,
  moreVotacion,
  moreClasico,
  moreEspana,
  moreEnLaCama,
  moreNormas,
  moreMimica,
  moreSalseo,
  moreTorneoRetos,
} from '@/data/extraContentIndex';
import { MEGAMIX_EXTRA_GENERAL, MEGAMIX_EXTRA_INDIVIDUAL } from '@/data/megamixCore';
import { MEGAMIX_CEREBRO_GENERAL, MEGAMIX_CEREBRO_INDIVIDUAL } from '@/data/megamixCerebro';
import { MEGAMIX_2026_GENERAL, MEGAMIX_2026_INDIVIDUAL } from '@/data/megamix2026';
import { MEGAMIX_CEREBRO2_GENERAL, MEGAMIX_CEREBRO2_INDIVIDUAL } from '@/data/megamixCerebro2';
import { MEGAMIX_VARIADO_GRUPO } from '@/data/megamixVariadoGrupo';
import { MEGAMIX_VARIADO_TURNO } from '@/data/megamixVariadoTurno';
import { MEGAMIX_VARIADO_ESPANA } from '@/data/megamixVariadoEspana';
import {
  getMegamixPhase,
  getMegamixMystery,
  isNoAlcoholMode,
  transformCardForNoAlcohol,
} from '@/utils/megamixExperience';
import { loadSeenCards, markCardSeen } from '@/utils/seenCards';

// Clean Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Barajado determinista por semilla (para re-barajar el mazo en cada "vuelta"
// sin repetir el mismo orden exacto cuando se agota el contenido).
function seededShuffle<T>(array: T[], seed: number): T[] {
  let s = seed >>> 0;
  const rand = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Cartas de "gustos" (ver PlayerSetup → sección Gustos) ─────────────────
// Si nadie rellenó gustos, esto devuelve [] y el mazo se construye exactamente
// igual que antes (no se nota ningún cambio).
function buildTasteCards(players: Player[]): string[] {
  if (!players || players.length === 0) return [];
  try {
    const raw = localStorage.getItem('fiesta_player_tastes');
    if (!raw) return [];
    const stored: Record<string, StoredTaste> = JSON.parse(raw);
    const cards: string[] = [];
    // Lo que contestaron en "¿Eres más de…?" y su "terreno" de cultura.
    cards.push(...buildProfileCards(players, stored));
    // Minijuegos que juntan a la gente según lo que contestó (equipos, tribus…).
    cards.push(...buildGroupCards(players, stored));
    cards.push(
      ...buildTerrainCards(players, stored, cultureQuestions as any[], footballQuestions as any[])
    );
    for (const p of players) {
      const taste = stored[p.id];
      if (!taste || !Array.isArray(taste.chips)) continue;
      for (const chipKey of taste.chips) {
        const templates = TASTE_CARD_TEMPLATES[chipKey];
        if (!templates || templates.length === 0) continue;
        // 1-2 cartas por gusto marcado, para no saturar el mazo con una sola persona.
        const picks = shuffleArray(templates).slice(0, Math.min(2, templates.length));
        for (const t of picks) {
          cards.push(t.replace(/\{taste_player\}/g, p.name));
        }
      }
      if (taste.free && taste.free.trim().length > 0) {
        cards.push(
          `🎯 GUSTOS: ${p.name} dijo que le gusta "${taste.free.trim()}". Que alguien del grupo le haga una pregunta rápida sobre eso; si ${p.name} tarda más de 5 segundos en responder, bebe 2.`
        );
      }
    }
    return cards;
  } catch {
    return [];
  }
}

const isDeckEvent = (card: string) => card.startsWith('TRIGGER:') || card.startsWith('📜');

// Mezcla cartas de gustos en el mazo a un ritmo fijo (cada ~16 cartas), en vez
// de simplemente concatenarlas y dejar que se diluyan en un pool de miles de
// cartas (donde casi nunca saldrían). Si tasteCards está vacío, devuelve deck igual.
// Cada carta SUSTITUYE a la siguiente de su mismo lado (individual/general) y
// que no sea un evento: insertarla desplazaba todo lo que venía detrás y
// rompía la alternancia individual/general del mazo estructurado.
export function interleaveTasteCards(deck: string[], tasteCards: string[]): string[] {
  if (tasteCards.length === 0) return deck;
  const shuffledTastes = shuffleArray(tasteCards);
  const out = [...deck];
  // Primera vuelta: una cada 8 cartas (≈ una por ronda con 4 jugadores), cada
  // carta una sola vez. Después solo vuelven a salir muy espaciadas, para que
  // en una misma partida no se repita ninguna.
  const GAP = 8;
  const LATER_GAP = Math.max(GAP, Math.ceil(120 / shuffledTastes.length));
  let tPtr = 0;
  for (let target = GAP; target < out.length; target += tPtr < shuffledTastes.length ? GAP : LATER_GAP) {
    const taste = shuffledTastes[tPtr % shuffledTastes.length];
    const individual = isIndividualCard(taste);
    for (let j = target; j < out.length && j < target + GAP; j++) {
      if (isDeckEvent(out[j]) || isIndividualCard(out[j]) !== individual) continue;
      out[j] = taste;
      tPtr++;
      break;
    }
  }
  return out;
}

function normalizeDeckEntries(items: any[]): string[] {
  return items
    .map((item) => (typeof item === 'string' ? item : String(item ?? '')))
    .map((item) => item.replace(/\s+/g, ' ').trim())
    .filter((item) => item.length > 0 && item !== 'undefined' && item !== 'null');
}

// customPartyRetos son objetos { id, text }: antes se metían tal cual en el
// mazo y salían como la carta "[object Object]".
const customRetoTexts = importedCustomRetos.map((r) => r.text);

export function isStructuredMode(mode: string): boolean {
  return mode === 'megamix' || mode === 'clasico';
}

function readVoteScores(category: string): Record<string, number> {
  try {
    const raw = localStorage.getItem('fiesta-party-votes');
    return (raw && JSON.parse(raw)?.[category]) || {};
  } catch {
    return {};
  }
}

// Mismo umbral que applyVoteWeights: con -3 o menos la carta deja de salir.
function isDownvoted(category: string): (card: string) => boolean {
  const scores = readVoteScores(category);
  return (card) => (scores[card] || 0) <= -3;
}

function applyVoteWeights(items: string[], category: string): string[] {
  try {
    const raw = localStorage.getItem('fiesta-party-votes');
    if (!raw) return items;
    const data = JSON.parse(raw);
    const scores: Record<string, number> = data?.[category] || {};
    const out: string[] = [];
    for (const t of items) {
      const s = scores[t] || 0;
      if (s <= -3) continue;
      out.push(t);
      if (s >= 3) out.push(t);
    }
    return out.length ? out : items;
  } catch {
    return items;
  }
}

// ─── Rotación entre partidas ───────────────────────────────────────────────
// Recuerda las cartas mostradas en sesiones recientes y las manda al fondo del
// mazo la próxima vez, para que cada partida (sobre todo Megamix) se sienta
// nueva sin quitar nada del pool. Todo protegido: si localStorage falla, se
// devuelve el mazo intacto.
const RECENT_KEY = 'beep_recent_cards';
const RECENT_CAP = 400;

function rotateByRecent(deck: string[], mode: string, sessionSize: number): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const seen: string[] = raw ? JSON.parse(raw)?.[mode] || [] : [];
    if (seen.length === 0) return deck;
    const seenSet = new Set(seen);
    const fresh = deck.filter((c) => !seenSet.has(c));
    const stale = deck.filter((c) => seenSet.has(c));
    // Si casi todo está "visto", no penalices: baraja normal.
    if (fresh.length < Math.max(sessionSize, deck.length * 0.15)) return deck;
    return [...shuffleArray(fresh), ...shuffleArray(stale)];
  } catch {
    return deck;
  }
}

function rememberSession(deck: string[], mode: string, sessionSize: number): void {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const store = raw ? JSON.parse(raw) : {};
    const prev: string[] = Array.isArray(store?.[mode]) ? store[mode] : [];
    const justShown = deck.slice(0, Math.max(12, sessionSize));
    const merged = [...justShown, ...prev].slice(0, RECENT_CAP);
    store[mode] = merged;
    localStorage.setItem(RECENT_KEY, JSON.stringify(store));
  } catch {
    /* sin persistencia, no pasa nada */
  }
}

export const useGameContent = (
  mode: GameMode,
  currentIndex: number,
  currentPlayerName: string,
  playersCount: number = 4,
  players: Player[] = []
) => {
  const [content, setContent] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<any | null>(null);
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<string>>(new Set());
  const [questionNumber, setQuestionNumber] = useState(0);
  // Key that forces re-shuffle on each new game (changes on mount)
  const [reshuffleKey] = useState(() => Date.now());
  // Se aplica al mostrar la carta (currentText), no al generar el mazo: así
  // cambiarlo a mitad de partida no rehace el mazo ni repite cartas.
  const [noAlcohol, setNoAlcohol] = useState(isNoAlcoholMode);

  useEffect(() => {
    const refresh = () => setNoAlcohol(isNoAlcoholMode());
    window.addEventListener('beep:no-alcohol-change', refresh);
    return () => window.removeEventListener('beep:no-alcohol-change', refresh);
  }, []);

  useEffect(() => {
    let modeContent: any[] = [];

    switch (mode) {
      case 'megamix':
        // Todo el contenido (base + oleadas V4/V5/V5b/V5c + plantillas
        // generadas) está fusionado dentro de los pools tipados que usa
        // getStructuredMegamix (ver src/data/gameContent.ts). Antes, solo
        // las primeras 500 cartas pasaban por el algoritmo de alternancia
        // G/I ponderada; el resto eran arrays crudos concatenados sin
        // estructura, así que una partida larga degeneraba en un bloque
        // desordenado. Ahora TODO pasa por el mismo algoritmo, con un count
        // alto para cubrir sesiones largas (los punteros por tipo reciclan
        // con módulo, así que no hay riesgo de bucle infinito ni de
        // quedarnos sin cartas: ver getStructuredMegamix ~línea 6105+).
        modeContent = getStructuredMegamix(2500, playersCount, {
          extraGeneral: {
            customRetos: customRetoTexts,
            ...MEGAMIX_EXTRA_GENERAL,
            ...MEGAMIX_CEREBRO_GENERAL,
            ...MEGAMIX_2026_GENERAL,
            ...MEGAMIX_CEREBRO2_GENERAL,
            ...MEGAMIX_VARIADO_GRUPO,
            ...MEGAMIX_VARIADO_ESPANA,
          },
          extraIndividual: {
            torneoRetos: moreTorneoRetos,
            ...MEGAMIX_EXTRA_INDIVIDUAL,
            ...MEGAMIX_CEREBRO_INDIVIDUAL,
            ...MEGAMIX_2026_INDIVIDUAL,
            ...MEGAMIX_CEREBRO2_INDIVIDUAL,
            ...MEGAMIX_VARIADO_TURNO,
          },
          exclude: isDownvoted(mode),
          seen: loadSeenCards(mode),
          withoutFiller: true,
        });
        break;
      case 'clasico':
        // Mismo algoritmo estructurado que 'megamix', pero restringido a los
        // tipos "clásicos" (sin mímica, duelos, trivia express, humor negro,
        // cadena ni grupal — ese es el sabor diferenciado de este modo).
        modeContent = getStructuredMegamix(2500, playersCount, {
          generalKeys: ['yoNunca', 'picante', 'enLaCama', 'masProbable', 'pacovers', 'espana'],
          individualKeys: ['retos', 'categorias', 'clasico'],
          extraGeneral: { customRetos: customRetoTexts },
          exclude: isDownvoted(mode),
          seen: loadSeenCards(mode),
        });
        break;
      case 'yo_nunca':
      case 'yo_nunca_equipos':
        modeContent = shuffleArray([
          ...yoNunca,
          ...yoNuncaExtra,
          ...yoNuncaExtra2,
          ...yoNuncaExtra3,
          ...yoNuncaV4,
          ...yoNuncaV5,
          ...yoNuncaV5b,
          ...yoNuncaV5c,
          ...moreYoNunca,
          ...genYoNunca,
        ]);
        break;
      case 'picante':
        modeContent = shuffleArray([
          ...picante,
          ...picanteExtra,
          ...picanteExtra2,
          ...picanteExtra3,
          ...picanteV4,
          ...picanteV5,
          ...picanteV5b,
          ...picanteV5c,
          ...morePicante,
        ]);
        break;
      case 'espana':
        modeContent = shuffleArray([
          ...nostalgia,
          ...pacoversExtra,
          ...pacoversExtra2,
          ...espanaExtra3,
          ...espanaV5,
          ...espanaV5b,
          ...moreEspana,
        ]);
        break;
      case 'votacion':
        modeContent = shuffleArray([
          ...quienEsMasProbable,
          ...masProbableExtra,
          ...quienEsMasProbableExtra2,
          ...masProbableExtra3,
          ...votacionV4,
          ...votacionV5,
          ...votacionV5b,
          ...votacionV5c,
          ...moreVotacion,
          ...manosArribaV5,
          ...elRankingV5,
          ...genVotacion,
          ...genManosArriba,
          ...genTodosALaVez,
          ...genRanking,
          ...genQuePrefieres,
          ...genParanoia,
        ]);
        break;
      case 'pacovers':
        modeContent = shuffleArray([
          ...pacovers,
          ...pacoversExtra,
          ...pacoversExtra2,
          ...pacoversExtra3,
          ...espanaV5,
          ...espanaV5b,
          ...moreEspana,
        ]);
        break;
      default:
        modeContent = getMegamixContent(200);
    }

    let cleanedContent = normalizeDeckEntries(modeContent as any[]);
    // Gustos: solo en los modos "mezcla" (megamix/clasico) tiene sentido meter
    // una carta de vez en cuando sobre un jugador concreto. Si nadie rellenó
    // gustos, buildTasteCards devuelve [] y esto no cambia nada.
    if (mode === 'megamix' || mode === 'clasico') {
      const tasteCards = buildTasteCards(players);
      cleanedContent = interleaveTasteCards(cleanedContent, tasteCards);
    }
    const sessionSize = Math.max(18, playersCount * 12);
    let rotated: string[];
    if (isStructuredMode(mode)) {
      // El orden YA es la partida (patrón G/I + triggers espaciados): barajar
      // aquí deshacía todo el algoritmo. Los votos se aplican dentro del
      // generador (exclude) y los pools se barajan en cada partida. Lo visto
      // en partidas anteriores lo ordena el generador (seen) y se apunta
      // carta a carta según sale (efecto de markCardSeen, más abajo).
      rotated = cleanedContent;
    } else {
      const weighted = normalizeDeckEntries(applyVoteWeights(cleanedContent, mode));
      // Baraja + manda al fondo lo visto en partidas recientes (frescura entre sesiones)
      rotated = rotateByRecent(shuffleArray(weighted), mode, sessionSize);
      rememberSession(rotated, mode, sessionSize);
    }
    setContent(rotated);

    // Reset used questions for fresh game
    setUsedQuestionIds(new Set());
    setQuestionNumber(0);

    // Tema personalizado (Fase 5): se pide en paralelo, sin bloquear el inicio
    // de la partida. Si tarda, falla, o no hay tema puesto, no pasa nada — el
    // mazo ya está jugable desde el principio con el banco normal.
    if (mode === 'megamix' || mode === 'clasico') {
      const theme = (localStorage.getItem('fiesta_party_theme') || '').trim();
      if (theme) {
        fetchThemeCards(theme).then((themeCards) => {
          if (themeCards.length === 0) return;
          setContent((prev) => interleaveTasteCards(prev, themeCards));
        });
      }
    }

    // Pre-load first trivia question synchronously to avoid 'Cargando pregunta' flash
    if (mode === 'trivia_futbol' || mode === 'cultura') {
      const isFootball = mode === 'trivia_futbol';
      const sourceQuestions = (
        isFootball
          ? footballQuestions
          : [
              ...cultureQuestions,
              ...cultureQuestionsNew2025,
              ...triviaPrimaria,
              ...triviaESO,
              ...triviaBachillerato,
              ...triviaVidaCotidiana,
            ]
      ) as any[];
      if (sourceQuestions && sourceQuestions.length > 0) {
        const shuffled = shuffleArray(sourceQuestions);
        setCurrentQuestion(shuffled[0]);
        setUsedQuestionIds(new Set([shuffled[0].question]));
        setQuestionNumber(1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- playersCount ya resume lo que importa de players
  }, [mode, reshuffleKey, playersCount]);

  const loadNextQuestion = useCallback(() => {
    setQuestionNumber((prev) => prev + 1);

    const isFootball = mode === 'trivia_futbol';
    const sourceQuestions = (
      isFootball
        ? footballQuestions
        : [
            ...cultureQuestions,
            ...cultureQuestionsNew2025,
            ...triviaPrimaria,
            ...triviaESO,
            ...triviaBachillerato,
            ...triviaVidaCotidiana,
          ]
    ) as any[];

    // Safety check
    if (!sourceQuestions || sourceQuestions.length === 0) {
      return;
    }

    const shuffledQuestions = shuffleArray(sourceQuestions);
    const availableQuestions = shuffledQuestions.filter((q) => !usedQuestionIds.has(q.question));

    if (availableQuestions.length > 0) {
      const randomQ = availableQuestions[0];
      setCurrentQuestion(randomQ);
      setUsedQuestionIds((prev) => new Set([...prev, randomQ.question]));
    } else {
      setUsedQuestionIds(new Set());
      const randomQ = shuffledQuestions[0];
      setCurrentQuestion(randomQ);
    }
  }, [mode, usedQuestionIds]);

  const loadSpecificQuestion = useCallback(
    (category: 'futbol' | 'cultura') => {
      const isFootball = category === 'futbol';
      const sourceQuestions = (
        isFootball
          ? footballQuestions
          : [
              ...cultureQuestions,
              ...cultureQuestionsNew2025,
              ...triviaPrimaria,
              ...triviaESO,
              ...triviaBachillerato,
              ...triviaVidaCotidiana,
            ]
      ) as any[];

      // Safety check
      if (!sourceQuestions || sourceQuestions.length === 0) {
        console.error('No questions found for category:', category);
        // Set a fallback question so the game doesn't hang
        setCurrentQuestion({
          question: `Error: No hay preguntas de ${category} disponibles.`,
          options: ['Continuar'],
          correctIndex: 0,
          category: 'Error',
          difficulty: 1,
        });
        return;
      }

      const seenKey = `beep_trivia_seen_${category}`;
      let persistedSeen = new Set<string>();
      try {
        persistedSeen = new Set(JSON.parse(localStorage.getItem(seenKey) || '[]'));
      } catch {
        /* ignore */
      }

      const shuffledQuestions = shuffleArray(sourceQuestions);
      // No visto ni en esta partida ni en partidas recientes.
      let availableQuestions = shuffledQuestions.filter(
        (q) => !usedQuestionIds.has(q.question) && !persistedSeen.has(q.question)
      );
      if (availableQuestions.length === 0) {
        availableQuestions = shuffledQuestions.filter((q) => !usedQuestionIds.has(q.question));
      }

      if (availableQuestions.length > 0) {
        const randomQ = availableQuestions[0];
        setCurrentQuestion(randomQ);
        setUsedQuestionIds((prev) => new Set([...prev, randomQ.question]));
        rememberQuizIds([randomQ.question], seenKey);
      } else {
        setUsedQuestionIds(new Set());
        const randomQ = shuffledQuestions[0];
        setCurrentQuestion(randomQ);
        rememberQuizIds([randomQ.question], seenKey);
      }
    },
    [usedQuestionIds]
  );

  // Carta tal cual está en el mazo, con sus placeholders. Clasificarla
  // (isIndividualCard) hay que hacerlo sobre esta: una vez sustituido
  // {player} por el nombre, las cartas que solo eran individuales por llevar
  // {player} parecían generales y el turno no pasaba.
  const currentRawCard = useMemo(() => {
    if (content.length === 0) return '';
    // Al agotar el mazo se re-baraja con otra semilla en cada vuelta, para
    // no repetir el mismo orden exacto (evita repeticiones en pantalla).
    const lap = Math.floor(currentIndex / content.length);
    const deck = lap === 0 ? content : seededShuffle(content, lap * 2654435761);
    const pos = currentIndex % content.length;
    return (
      deck.slice(pos).find((item) => typeof item === 'string' && item.trim().length > 0) ||
      deck.find((item) => typeof item === 'string' && item.trim().length > 0) ||
      ''
    );
  }, [content, currentIndex]);

  // Apunta cada carta que sale de verdad para que la próxima partida la deje
  // para el final. Es idempotente: si el efecto corre dos veces no duplica.
  useEffect(() => {
    if (isStructuredMode(mode) && currentRawCard) markCardSeen(mode, currentRawCard);
  }, [mode, currentRawCard]);

  const currentText = useMemo(() => {
    if (mode === 'trivia_futbol' || mode === 'cultura') {
      return currentQuestion?.question || 'Cargando pregunta...';
    }
    if (!currentRawCard) return 'Siguiente carta';
    const resolved = currentRawCard.replace(/{player}/g, currentPlayerName);
    return noAlcohol ? transformCardForNoAlcohol(resolved) : resolved;
  }, [currentRawCard, currentPlayerName, mode, currentQuestion, noAlcohol]);

  const getCurrentContent = useCallback(() => currentText, [currentText]);

  const getNextPreview = () => {
    if (!content || content.length === 0) return getMegamixMystery('Sorpresa');
    const next = currentIndex + 1;
    const lap = Math.floor(next / content.length);
    const deck = lap === 0 ? content : seededShuffle(content, lap * 2654435761);
    const nextBase = deck[next % content.length];
    return getMegamixMystery(nextBase);
  };

  const getMegamixPhaseForIndex = () => getMegamixPhase(currentIndex, playersCount);

  return {
    content,
    currentQuestion,
    setCurrentQuestion,
    usedQuestionIds,
    setUsedQuestionIds,
    loadNextQuestion,
    loadSpecificQuestion: loadSpecificQuestion as (category: 'futbol' | 'cultura') => void,
    getCurrentContent,
    currentRawCard,
    getNextPreview,
    getMegamixPhaseForIndex,
    questionNumber,
  };
};
