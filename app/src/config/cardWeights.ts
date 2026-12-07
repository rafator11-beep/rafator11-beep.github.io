// Pesos relativos por tipo de carta para el mazo de Megamix/Clásico.
// El motor (ver src/data/gameContent.ts, función buildMegamixDeck) elige el tipo
// de la siguiente carta con probabilidad proporcional a su peso (no por volumen
// de cartas disponibles, que es como funcionaba antes). Pesos más altos = sale
// más a menudo. 1.0 es la referencia "normal".
//
// Tipos GENERAL (participa toda la mesa, no avanza el turno del jugador):
// Las cartas de Navidad salen sobre todo del 1 de diciembre al 6 de enero;
// el resto del año, casi nunca (no apetece hablar de turrón en agosto).
function isChristmasSeason(d = new Date()): boolean {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

export const GENERAL_TYPE_WEIGHTS: Record<string, number> = {
  yoNunca: 1.15,
  picante: 1.35,
  // El pool antiguo de humor negro es casi todo "Yo nunca" con 💀: pesa menos
  // ahora que hay uno nuevo con votaciones (megamixHumorNegro).
  humorNegro: 0.8,
  enLaCama: 1.2,
  masProbable: 1.25,
  grupal: 1.45,
  cadena: 1.05,
  pacovers: 0.75,
  espana: 0.65,
  mimica: 0.95,
  // Solo 67 cartas: con más peso se repetían en cada partida.
  megamixEspañaGeneral: 1.0,
  // Núcleo de Megamix escrito a mano (src/data/megamixCore.ts).
  megamixYoNunca: 1.6,
  megamixHumorNegro: 1.9,
  megamixVotaciones: 1.4,
  megamixTodos: 1.3,
  megamixAnecdotas: 1.0,
  megamixBomba: 1.4,
  megamixQuizEspana: 0.7,
  megamixPicante: 1.2,
  megamixVidaEspana: 1.4,
  // Invierno 2026 · juegos de cabeza (src/data/megamixCerebro.ts): toda la
  // mesa contesta a la vez, con la respuesta oculta tras "Ver respuesta".
  cerebroQuienEsMayor: 1.3,
  cerebroVerdadOBulo: 1.4,
  cerebroMasCerca: 1.3,
  cerebroOrdenad: 1.1,
  // Invierno 2026 · actualidad (src/data/megamix2026.ts).
  megamix2026YoNunca: 1.4,
  megamix2026Votaciones: 1.3,
  megamix2026HumorNegro: 1.6,
  // Tanda variada Invierno 2026 (megamixVariadoGrupo / megamixVariadoEspana).
  variadoYoNunca: 1.3,
  variadoVotaciones: 1.2,
  variadoTodos: 1.2,
  variadoAnecdotas: 0.9,
  variadoNavidad: isChristmasSeason() ? 1.6 : 0.1,
  variadoEspana: 1.0,
  variadoNostalgia: 1.1,
  variadoPicante: 1.1,
  variadoHumorNegro: 1.6,
  variadoFiesta: 1.2,
  // Juegos de cabeza, segunda tanda (megamixCerebro2): emojis, ¿de dónde es?…
  cerebro2QuienEsMayor: 0.8,
  cerebro2VerdadOBulo: 1.0,
  cerebro2MasCerca: 0.9,
  cerebro2Ordenad: 0.8,
  cerebro2Emojis: 1.2,
  cerebro2DeDonde: 0.9,
  // customPartyRetos ("Si has..., bebe"): pocas cartas, peso bajo para no repetirlas.
  customRetos: 0.05,
};

// Tipos INDIVIDUAL (actúa el jugador activo, sí avanza el turno):
export const INDIVIDUAL_TYPE_WEIGHTS: Record<string, number> = {
  retos: 1.35,
  // Había demasiadas verdades (~30 % de las individuales) entre todos los pools 🎤.
  verdadOBebe: 1.0,
  triviaExpress: 0.45,
  categorias: 0.55,
  duelos: 1.15,
  clasico: 0.7,
  // Solo 52 cartas: con 2.4 salían en una de cada cuatro individuales.
  megamixEspañaIndividual: 0.9,
  // Núcleo de Megamix escrito a mano (src/data/megamixCore.ts).
  megamixRetos: 1.6,
  megamixVerdades: 1.2,
  megamixDuelos: 1.0,
  megamixRetosDia: 1.2,
  megamixVerdadesPicantes: 0.8,
  megamixHumorNegroTurno: 1.6,
  // Pool extra que useGameContent inyecta (antes iba suelto al final del mazo
  // y solo aparecía gracias al shuffle global). Peso ≈ su cuota original.
  torneoRetos: 0.25,
  // Invierno 2026 · juegos de cabeza: contesta el de turno y el resto apuesta.
  cerebroMasOMenos: 1.4,
  cerebroQueFueAntes: 1.3,
  cerebroEresMayor: 1.2,
  // Invierno 2026 · retos de actualidad.
  megamix2026Retos: 1.3,
  megamix2026HumorNegroTurno: 1.6,
  // Tanda variada Invierno 2026 (megamixVariadoTurno).
  variadoRetos: 1.4,
  variadoVerdades: 1.2,
  variadoDuelos: 1.0,
  // Juegos de cabeza, segunda tanda (megamixCerebro2).
  cerebro2MasOMenos: 0.7,
  cerebro2QueFueAntes: 0.7,
  cerebro2EresMayor: 0.6,
  cerebro2Completa: 0.7,
  cerebro2QuienLoDijo: 0.6,
};

// Ventana de variedad: un tipo no vuelve a salir hasta que hayan salido otros
// VARIETY_WINDOW tipos distintos de su lado (general o individual, que van
// intercalados, así que se aplica por separado a cada uno).
export const VARIETY_WINDOW = 4;

// ─── Eventos del mazo ─────────────────────────────────────────────────────
// Cada cuántas RONDAS entra cada evento (ocupan el hueco de carta general).
// Una ronda = cada jugador ha tenido su individual = 2 × jugadores cartas.
// Antes iba por cartas fijas (cada 10/15/20/25) y con 4 jugadores los eventos
// se comían la mitad de las cartas grupales. Si dos coinciden, el de menor
// prioridad se retrasa. Prioridad: impostor > torneo > norma > especial.
export const TRIGGER_EVERY_ROUNDS = {
  impostor: 5,
  torneo: 2,
  norma: 3,
  especial: 4, // trivia fútbol/cultura, duelo, virus
} as const;

// Mínimo de cartas entre eventos del mismo tipo (con 2-3 jugadores una ronda
// son muy pocas cartas).
const TRIGGER_MIN_CARDS: Record<keyof typeof TRIGGER_EVERY_ROUNDS, number> = {
  impostor: 30,
  torneo: 14,
  norma: 20,
  especial: 16,
};

export type TriggerKind = keyof typeof TRIGGER_EVERY_ROUNDS;

// El ritmo (eventos, fases, virus) se mide en "rondas de ritmo" de como mucho
// 8 jugadores: con 24 personas una ronda real son 48 cartas y el torneo
// saldría cada 96, el final épico no llegaría nunca y un virus de 3 rondas
// duraría 150 cartas.
export const PACE_MAX_PLAYERS = 8;
export const pacePlayers = (playersCount: number) =>
  Math.min(PACE_MAX_PLAYERS, Math.max(2, playersCount));

export function triggerIntervals(playersCount: number): Record<TriggerKind, number> {
  const cardsPerRound = 2 * pacePlayers(playersCount);
  const out = {} as Record<TriggerKind, number>;
  for (const k of Object.keys(TRIGGER_EVERY_ROUNDS) as TriggerKind[]) {
    out[k] = Math.max(TRIGGER_MIN_CARDS[k], TRIGGER_EVERY_ROUNDS[k] * cardsPerRound);
  }
  return out;
}

// ─── Intensidad por fases ─────────────────────────────────────────────────
// Cada tipo tiene una intensidad; según la fase de la partida, su peso se
// multiplica: al principio manda lo suave y lo picante casi no sale; al final
// es al revés. Tipos sin entrada cuentan como 'media'.
export type Intensity = 'suave' | 'media' | 'fuerte';

export const TYPE_INTENSITY: Record<string, Intensity> = {
  // generales
  yoNunca: 'suave',
  megamixYoNunca: 'suave',
  megamixTodos: 'suave',
  megamixQuizEspana: 'suave',
  cadena: 'suave',
  pacovers: 'suave',
  espana: 'suave',
  customRetos: 'suave',
  picante: 'fuerte',
  enLaCama: 'fuerte',
  humorNegro: 'fuerte',
  // El humor negro nuevo no es sexual: sale durante toda la partida.
  megamixHumorNegro: 'media',
  megamixPicante: 'fuerte',
  megamixVidaEspana: 'suave',
  cerebroQuienEsMayor: 'media',
  cerebroVerdadOBulo: 'media',
  cerebroMasCerca: 'media',
  cerebroOrdenad: 'media',
  megamix2026YoNunca: 'suave',
  // individuales
  megamix2026HumorNegro: 'media',
  variadoPicante: 'fuerte',
  variadoHumorNegro: 'media',
  variadoNostalgia: 'suave',
  variadoEspana: 'suave',
  cerebro2QuienEsMayor: 'media',
  cerebro2VerdadOBulo: 'media',
  cerebro2MasCerca: 'media',
  cerebro2Ordenad: 'media',
  cerebro2Emojis: 'media',
  cerebro2DeDonde: 'media',
  cerebro2MasOMenos: 'media',
  cerebro2QueFueAntes: 'media',
  cerebro2EresMayor: 'media',
  cerebro2Completa: 'media',
  cerebro2QuienLoDijo: 'media',
  megamix2026HumorNegroTurno: 'media',
  cerebroMasOMenos: 'media',
  cerebroQueFueAntes: 'media',
  cerebroEresMayor: 'media',
  triviaExpress: 'suave',
  categorias: 'suave',
  clasico: 'suave',
  megamixVerdadesPicantes: 'fuerte',
  megamixHumorNegroTurno: 'media',
};

export const PHASE_INTENSITY_MULTIPLIER: Record<
  'Calienta motores' | 'La previa se anima' | 'Modo locura' | 'Final épico',
  Record<Intensity, number>
> = {
  'Calienta motores': { suave: 1.6, media: 1.0, fuerte: 0.25 },
  'La previa se anima': { suave: 1.1, media: 1.2, fuerte: 0.8 },
  'Modo locura': { suave: 0.7, media: 1.1, fuerte: 1.4 },
  'Final épico': { suave: 0.5, media: 1.0, fuerte: 1.6 },
};
