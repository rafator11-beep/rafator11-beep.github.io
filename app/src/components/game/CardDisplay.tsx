import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Volume2, VolumeX, CheckCircle2, XCircle } from 'lucide-react';
import { generateAIChallenge } from '@/lib/aiService';
import { toast } from 'sonner';
import {
    isGeminiConfigured,
    geminiResolveDispute,
    geminiGenerateCustomPunishment
} from '@/services/geminiClient';
import { CountdownRing } from './CountdownRing';
import { extractTimeLimitSeconds } from '@/utils/timeLimit';
import { splitCardAnswer } from '@/utils/cardAnswer';

// ── TTS ───────────────────────────────────────────────────────────────────────
function useTTS(text: string) {
    const [speaking, setSpeaking] = useState(false);

    const speak = useCallback(() => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'es-ES';
        utter.rate = 0.92;
        utter.pitch = 1.05;
        const voices = window.speechSynthesis.getVoices();
        const esVoice = voices.find(v => v.lang.startsWith('es'));
        if (esVoice) utter.voice = esVoice;
        utter.onstart = () => setSpeaking(true);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
    }, [text]);

    const cancel = useCallback(() => {
        window.speechSynthesis?.cancel();
        setSpeaking(false);
    }, []);

    useEffect(() => () => { window.speechSynthesis?.cancel(); }, []);

    return { speaking, speak, cancel };
}

export interface CardDisplayProps {
    content: string;
    type?: 'common' | 'rare' | 'legendary' | 'chaos' | 'virus';
    onClick: () => void;
    onSuccess?: () => void;   // jugador hizo el reto → reparte
    onFail?: () => void;      // jugador no lo hizo → bebe
    gameMode: string;
    players?: any[];
    currentPlayer?: any;
    round?: number;
    onAIUpdate?: (newContent: string, newType: any) => void;
}

// ── A QUIÉN SE NOMBRA EN LA CARTA ─────────────────────────────────────────────
// Antes salía el primer jugador cuyo nombre estuviera DENTRO del texto como
// trozo ("asda" dentro de "asdasd", "Ana" dentro de "Anabel"), aunque la carta
// fuera del jugador de turno. Ahora: el de turno si se le nombra; si no, el
// nombre completo más largo que aparezca como palabra; si no, el de turno.
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function namedInText(text: string, name: string): boolean {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(name)}($|[^\\p{L}\\p{N}])`, 'iu').test(text);
}

export function pickDisplayPlayer<P extends { name?: string }>(
  text: string,
  players: P[] | undefined,
  currentPlayer: P | null | undefined
): P | null {
  if (currentPlayer?.name && namedInText(text, currentPlayer.name)) return currentPlayer;
  const named = (players ?? [])
    .filter((p) => p.name && namedInText(text, p.name))
    .sort((a, b) => (b.name?.length ?? 0) - (a.name?.length ?? 0));
  return named[0] ?? currentPlayer ?? null;
}

// ── SANITIZE ──────────────────────────────────────────────────────────────────
export function sanitizeCardText(text: string): string {
    if (!text) return '';
    let clean = text.trim();
    clean = clean.replace(/^["'""''«»]+/, '');
    clean = clean.replace(/^es\s*[:\-,]?\s+/i, '');
    clean = clean.replace(/^🎭\s*M[IÍ]MICA\s*:\s*/i, '');
    clean = clean.replace(/^🤐\s*BOCA\s*CERRADA\s*:\s*/i, '');
    clean = clean.replace(/^📜\s*NORMA\s*:\s*/i, '');
    clean = clean.replace(/^NORMA\s*:\s*/i, '');
    clean = clean.replace(/^NUEVA\s*NORMA\s*:\s*/i, '');
    clean = clean.replace(/^🙈\s*(?:Yo\s*nunca[.…]*\s*)?/i, '');
    clean = clean.replace(/^🎯\s*/i, '');
    clean = clean.replace(/^🌶️\s*/i, '');
    clean = clean.replace(/^🗳️\s*/i, '');
    clean = clean.replace(/^🇪🇸\s*/i, '');
    clean = clean.replace(/^🛌\s*/i, '');
    clean = clean.replace(/^(🎄|📼|💀)\s*/u, '');
    clean = clean.replace(/^🔤\s*/i, '');
    clean = clean.replace(/^🍺\s*/i, '');
    clean = clean.replace(/^🍻\s*/i, '');
    clean = clean.replace(/^🥃\s*/i, '');
    clean = clean.replace(/^(reto\s*:?\s*)+/i, '');
    clean = clean.replace(/^(norma\s*:?\s*)+/i, '');
    clean = clean.replace(/\s{2,}/g, ' ').trim();
    clean = clean.replace(/["'""''«»]+$/, '');
    if (clean.length > 0) clean = clean.charAt(0).toUpperCase() + clean.slice(1);
    return clean;
}

// ── DRINK MULTIPLIER ─────────────────────────────────────────────────────────
export function processDrinkingMultiplier(text: string, round: number = 1): React.ReactNode {
    let extraDrinks = 0;
    if (round >= 6 && round <= 12) extraDrinks = 1;
    if (round >= 13) extraDrinks = 2;

    if (extraDrinks === 0) {
        const parts = text.split(/(🍺.*?tragos?|🍻.*?doble|🥃.*?fondo|🥂.*?grupal!)/i);
        return parts.filter(Boolean).map((part, i) => {
            if (part && part.match(/(🍺|🍻|🥃|🥂)/)) {
                return <span key={i} className="text-red-400 font-extrabold block mt-2 text-lg animate-pulse drop-shadow-[0_0_10px_rgba(239,68,68,0.7)]">{part}</span>;
            }
            return part;
        });
    }

    const regex = /(🍺.*?)(\d+)(\s*tragos?.*)/i;
    const segments = text.split(/(\n🍺.*|\n🍻.*|\n🥃.*|\n🥂.*)/i);
    return segments.filter((s): s is string => Boolean(s)).map((segment, i) => {
        if (segment.match(/(\n🍺|\n🍻|\n🥃|\n🥂)/)) {
            let modified = segment;
            const match = modified.match(regex);
            if (match) {
                const newNum = Math.min(parseInt(match[2], 10) + extraDrinks, 5);
                modified = `${match[1]}${newNum}${match[3]} 🔥`;
            } else if (modified.toLowerCase().includes('bebe 1 trago')) {
                modified = modified.replace(/bebe 1 trago/i, `bebe ${1 + extraDrinks} tragos 🔥`);
            }
            return <span key={i} className="text-red-500 font-black block mt-2 text-lg drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-bounce">{modified.trim()}</span>;
        }
        return <span key={i}>{segment}</span>;
    });
}

// ── CARD TYPE DETECTION ───────────────────────────────────────────────────────
export type CardKind = 'yo_nunca' | 'reto' | 'votacion' | 'grupal' | 'picante' | 'norma' | 'duelo' | 'espana' | 'categorias' | 'verdad_o_bebe' | 'cadena' | 'trivia_express' | 'mimica' | 'cerebro' | 'cerebro_grupo' | 'navidad' | 'nostalgia' | 'humor_negro' | 'gustos' | 'generic';

// Extrae la palabra/concepto real de una carta de mímica ("🎭 MÍMICA: X — Sin
// hablar...") para poder mandarla en privado solo a quien actúa. Si no hace
// match (formato inesperado), devuelve null y se cae al comportamiento normal
// (mostrar la carta entera, mejor que romper el juego).
export function extractMimicaWord(content: string): string | null {
    const m = content.match(/MÍMICA:\s*([^—]+?)\s*(?:—|$)/i);
    return m ? m[1].trim() : null;
}

// Texto que ve TODA la mesa en la pantalla compartida cuando sale una carta de
// mímica: framing genérico sin la palabra, que solo le llega al actor por su
// móvil (buzón privado, ver SpectatorView.tsx / PartyGame.tsx).
export function maskMimicaCard(content: string, actorName?: string): string {
    const who = actorName ? actorName : 'A quien le toque';
    return `🎭 MÍMICA: ${who} tiene que representar algo — solo esa persona ve la palabra en su móvil. El resto, ¡a adivinar sin hablar! Si no adivinan en 30s, bebe 2.`;
}

// Tipos de carta donde tiene sentido que CADA móvil conectado responda desde el
// suyo (flujo tipo Kahoot) en vez de leerse en voz alta / actuarse por un jugador.
export const INTERACTIVE_CARD_KINDS: CardKind[] = ['votacion', 'trivia_express'];

// Cartas hechas con lo que cada uno contestó en Gustos (lib/tasteCards.ts).
const GUSTOS_PREFIX = /^(🕵️|🧭|🤝|🥊|💞|🧲|📊|🙋|🏕️)/u;

export function detectCardKind(content: string): CardKind {
    const c = content.toLowerCase();
    if (GUSTOS_PREFIX.test(content)) return 'gustos';
    if (c.startsWith('🧠')) return 'cerebro';
    if (c.startsWith('🧩')) return 'cerebro_grupo';
    if (c.startsWith('🎄')) return 'navidad';
    if (c.startsWith('📼')) return 'nostalgia';
    if (c.startsWith('💀') && !/votad|votación|más votado|yo nunca/.test(c)) return 'humor_negro';
    if (c.includes('yo nunca') || c.startsWith('🙈')) return 'yo_nunca';
    if (c.startsWith('🙌') || c.includes('todos a la vez')) return 'grupal';
    if (c.startsWith('🎤') || c.includes('verdad o bebe')) return 'verdad_o_bebe';
    if (c.startsWith('🔗') || c.includes('cadena:')) return 'cadena';
    if (c.startsWith('⚡') || c.includes('trivia express')) return 'trivia_express';
    if (c.includes('quién es más probable') || c.includes('más probable') || c.startsWith('🗳️') || c.includes('votad')) return 'votacion';
    if (c.startsWith('⚔️') || c.includes('duelo')) return 'duelo';
    if (c.startsWith('🇪🇸') || c.includes('españa:')) return 'espana';
    if (c.startsWith('🔤') || c.includes('categorías')) return 'categorias';
    if (c.startsWith('🎭') || c.includes('mímica') || c.includes('mimica')) return 'mimica';
    if (c.startsWith('🌶️') || c.includes('picante') || c.includes('beso') || c.includes('lamer')) return 'picante';
    if (c.includes('norma:') || c.startsWith('📜')) return 'norma';
    if (c.startsWith('🎯') || c.includes('reto:') || c.includes('{player}')) return 'reto';
    return 'generic';
}

// ── CARD THEMES ───────────────────────────────────────────────────────────────
const KIND_CONFIG: Record<CardKind, {
    bg: string; accent: string; emoji: string; label: string;
    textDark: boolean; showDrinkButtons: boolean;
}> = {
    yo_nunca:       { bg: 'from-emerald-900 via-teal-950 to-slate-950',   accent: '#10b981', emoji: '🙈', label: 'YO NUNCA HE...', textDark: false, showDrinkButtons: true },
    reto:           { bg: 'from-blue-900 via-indigo-950 to-slate-950',    accent: '#3b82f6', emoji: '🎯', label: 'RETO',           textDark: false, showDrinkButtons: true },
    votacion:       { bg: 'from-violet-800 via-purple-900 to-slate-950',  accent: '#8b5cf6', emoji: '🗳️', label: '¿QUIÉN ES?',    textDark: false, showDrinkButtons: false },
    grupal:         { bg: 'from-pink-800 via-rose-900 to-slate-950',      accent: '#f43f5e', emoji: '🙌', label: 'TODOS A LA VEZ', textDark: false, showDrinkButtons: false },
    verdad_o_bebe:  { bg: 'from-orange-800 via-red-900 to-slate-950',     accent: '#f97316', emoji: '🎤', label: 'VERDAD O BEBE',  textDark: false, showDrinkButtons: true },
    cadena:         { bg: 'from-cyan-800 via-sky-900 to-slate-950',       accent: '#06b6d4', emoji: '🔗', label: 'RETO EN CADENA', textDark: false, showDrinkButtons: false },
    trivia_express: { bg: 'from-yellow-700 via-amber-900 to-slate-950',   accent: '#eab308', emoji: '⚡', label: 'TRIVIA EXPRESS', textDark: false, showDrinkButtons: false },
    picante:        { bg: 'from-rose-900 via-pink-950 to-slate-950',      accent: '#f43f5e', emoji: '🌶️', label: 'PICANTE 🔞',    textDark: false, showDrinkButtons: true },
    norma:          { bg: 'from-amber-800 via-orange-900 to-slate-950',   accent: '#f59e0b', emoji: '📜', label: 'NUEVA NORMA',   textDark: false, showDrinkButtons: false },
    duelo:          { bg: 'from-red-900 via-rose-950 to-slate-950',       accent: '#ef4444', emoji: '⚔️', label: 'DUELO',         textDark: false, showDrinkButtons: false },
    espana:         { bg: 'from-red-800 via-yellow-900 to-slate-950',     accent: '#ef4444', emoji: '🇪🇸', label: 'ESPAÑA',       textDark: false, showDrinkButtons: true },
    categorias:     { bg: 'from-cyan-800 via-blue-900 to-slate-950',      accent: '#06b6d4', emoji: '🔤', label: 'CATEGORÍAS',    textDark: false, showDrinkButtons: false },
    mimica:         { bg: 'from-fuchsia-900 via-purple-950 to-slate-950', accent: '#d946ef', emoji: '🎭', label: 'MÍMICA',        textDark: false, showDrinkButtons: false },
    cerebro:        { bg: 'from-sky-800 via-indigo-950 to-slate-950',    accent: '#38bdf8', emoji: '🧠', label: '¿TE LA SABES?', textDark: false, showDrinkButtons: true },
    cerebro_grupo:  { bg: 'from-lime-800 via-emerald-950 to-slate-950',  accent: '#a3e635', emoji: '🧩', label: 'TODA LA MESA',  textDark: false, showDrinkButtons: false },
    navidad:        { bg: 'from-red-800 via-emerald-950 to-slate-950',   accent: '#ef4444', emoji: '🎄', label: 'NAVIDAD',       textDark: false, showDrinkButtons: false },
    nostalgia:      { bg: 'from-orange-800 via-fuchsia-950 to-slate-950', accent: '#fb923c', emoji: '📼', label: 'NOSTALGIA',     textDark: false, showDrinkButtons: false },
    gustos:         { bg: 'from-teal-700 via-fuchsia-950 to-slate-950',  accent: '#2dd4bf', emoji: '💫', label: 'VUESTROS GUSTOS', textDark: false, showDrinkButtons: false },
    humor_negro:    { bg: 'from-zinc-800 via-neutral-950 to-black',      accent: '#a1a1aa', emoji: '💀', label: 'HUMOR NEGRO',   textDark: false, showDrinkButtons: false },
    generic:        { bg: 'from-indigo-900 via-purple-950 to-slate-950',  accent: '#6366f1', emoji: '🎲', label: 'MEGAMIX',       textDark: false, showDrinkButtons: false },
};

const RARITY_OVERRIDE: Record<string, Partial<typeof KIND_CONFIG['generic']>> = {
    legendary: { bg: 'from-yellow-700 via-amber-800 to-slate-950', accent: '#fbbf24', emoji: '👑', label: '👑 LEGENDARIA' },
    chaos:     { bg: 'from-pink-700 via-purple-800 to-slate-950',  accent: '#ec4899', emoji: '💥', label: '💥 MODO CAOS' },
    virus:     { bg: 'from-green-800 via-emerald-900 to-slate-950', accent: '#22c55e', emoji: '🦠', label: '🦠 VIRUS' },
};

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export const CardDisplay = React.memo(({
    content, type = 'common', onClick, onSuccess, onFail,
    gameMode, players, currentPlayer, round = 1, onAIUpdate
}: CardDisplayProps) => {
    const kind = detectCardKind(content);
    // Mímica: la pantalla compartida (host/mesa) NUNCA debe mostrar la palabra
    // real — solo quien actúa la recibe en privado por su móvil (buzón
    // privateFor, ver PartyGame.tsx / SpectatorView.tsx). Si no hay
    // currentPlayer (p. ej. mazo en modo local sin jugador activo claro), se
    // enmascara igualmente para no chafar la mecánica.
    // Respuesta oculta (🔒): solo se enseña al pulsar "Ver respuesta".
    const { question: questionText, answer: hiddenAnswer } = splitCardAnswer(content);
    const cleanText = kind === 'mimica'
        ? maskMimicaCard(content, currentPlayer?.name)
        : sanitizeCardText(questionText).replace(/^[🧠🧩]\s*/u, '');
    const timeLimitSeconds = extractTimeLimitSeconds(content);
    const baseConfig = KIND_CONFIG[kind];
    const rarityOverride = type !== 'common' ? RARITY_OVERRIDE[type] : {};
    const cfg = { ...baseConfig, ...rarityOverride };

    const [isGenerating, setIsGenerating] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);
    const [answerShown, setAnswerShown] = useState(false);
    const [canClickVirus, setCanClickVirus] = useState(false);
    const [resultState, setResultState] = useState<'none' | 'success' | 'fail'>('none');
    const { speaking, speak, cancel } = useTTS(cleanText);

    const [showJudgePanel, setShowJudgePanel] = useState(false);
    const [disputeText, setDisputeText] = useState('');
    const [judgeRuling, setJudgeRuling] = useState<string | null>(null);
    const [loadingRuling, setLoadingRuling] = useState(false);

    const [customPunishment, setCustomPunishment] = useState<string | null>(null);
    const [loadingPunishment, setLoadingPunishment] = useState(false);

    useEffect(() => {
        setIsRevealed(false);
        setAnswerShown(false);
        setResultState('none');
        setCanClickVirus(false);
        setShowJudgePanel(false);
        setDisputeText('');
        setJudgeRuling(null);
        setCustomPunishment(null);
        if (type === 'virus') {
            const t = setTimeout(() => setCanClickVirus(true), 600);
            return () => clearTimeout(t);
        }
    }, [content, type]);

    const handleResolveDispute = async (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disputeText.trim() || loadingRuling) return;
        setLoadingRuling(true);
        setJudgeRuling(null);
        try {
            const playerNames = players?.map(p => p.name) || [currentPlayer?.name || 'Jugador'];
            const res = await geminiResolveDispute(playerNames, disputeText);
            setJudgeRuling(res || "El juez está confuso. Bebed todos para solucionar las dudas.");
        } catch {
            setJudgeRuling("Error al llamar al tribunal de bar. Bebed un trago de paz.");
        } finally {
            setLoadingRuling(false);
        }
    };

    const handleGeneratePunishment = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (loadingPunishment) return;
        setLoadingPunishment(true);
        setCustomPunishment(null);
        try {
            const pName = displayPlayer?.name || 'Jugador';
            const statsSummary = `${pName} falló el reto y no quiere beber.`;
            const punishment = await geminiGenerateCustomPunishment(pName, statsSummary);
            setCustomPunishment(punishment || "Haz 10 flexiones o bebe 3 tragos.");
        } catch {
            setCustomPunishment("Error de la ruleta. Haz una imitación graciosa de tu artista favorito.");
        } finally {
            setLoadingPunishment(false);
        }
    };

    const displayPlayer = pickDisplayPlayer(cleanText, players, currentPlayer);

    const handleSuccess = (e: React.MouseEvent) => {
        e.stopPropagation();
        setResultState('success');
        setTimeout(() => { if (onSuccess) onSuccess(); else onClick(); }, 700);
    };

    const handleFail = (e: React.MouseEvent) => {
        e.stopPropagation();
        setResultState('fail');
        setTimeout(() => { if (onFail) onFail(); else onClick(); }, 700);
    };

    const handleMagicAI = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isGenerating) return;
        setIsGenerating(true);
        try {
            const intensities: ('soft' | 'medium' | 'hard')[] = ['soft', 'medium', 'hard'];
            const result = await generateAIChallenge(players || [], gameMode, intensities[Math.floor(Math.random() * 3)]);
            onAIUpdate?.(result.content, result.type);
            toast.success('Reto sorpresa ✨', { style: { background: '#1e1b4b', color: '#fff' } });
        } catch {
            toast.error('Error generando reto');
        } finally {
            setIsGenerating(false);
        }
    };

    // XP por tipo de carta
    const xpOnSuccess = kind === 'verdad_o_bebe' ? 20
        : kind === 'picante' ? 25
        : kind === 'reto' ? 15
        : kind === 'yo_nunca' ? 10
        : kind === 'espana' ? 10
        : 12;
    const xpOnFail = kind === 'verdad_o_bebe' ? 5
        : kind === 'picante' ? 3
        : 2;

    // Detectar si hay castigo de bebida en el texto
    const hasDrinkPenalty = /bebe|trago|fondo|doble/i.test(cleanText);
    const hasRewardOnSuccess = /reparte|elige.*beba|ganador/i.test(cleanText);

    return (
        <div className="w-full max-w-sm mx-auto relative select-none" style={{ perspective: '1200px' }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={content}
                    initial={{ rotateY: -80, scale: 0.9, opacity: 0 }}
                    animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                    exit={{ rotateY: 80, scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        // Sin preserve-3d: el contenedor de PartyGame ya gira en 3D y
                        // anidar otro contexto 3D recortaba la cabecera en algunos móviles.
                        borderColor: resultState === 'success' ? '#22c55e'
                            : resultState === 'fail' ? '#ef4444'
                            : `${cfg.accent}40`,
                        boxShadow: resultState === 'success' ? '0 0 40px rgba(34,197,94,0.4)'
                            : resultState === 'fail' ? '0 0 40px rgba(239,68,68,0.4)'
                            : `0 20px 60px -20px ${cfg.accent}50`,
                    }}
                    className={`w-full rounded-[2rem] overflow-hidden shadow-2xl bg-gradient-to-b ${cfg.bg} flex flex-col relative border-2`}
                >
                    {/* Particles for legendary/chaos */}
                    {(type === 'legendary' || type === 'chaos') && (
                        <>
                            <div className="card-particle card-particle-1" />
                            <div className="card-particle card-particle-2" />
                            <div className="card-particle card-particle-3" />
                            <div className="card-particle card-particle-4" />
                            <div className="card-particle card-particle-5" />
                        </>
                    )}

                    {/* Top shine */}
                    <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-white/12 to-transparent pointer-events-none" />

                    {/* ── HEADER ── */}
                    <div className="flex items-center justify-between px-4 pt-4 pb-2">
                        {/* TTS */}
                        <motion.button
                            whileTap={{ scale: 0.88 }}
                            onClick={e => { e.stopPropagation(); if (speaking) cancel(); else speak(); }}
                            className="p-2.5 rounded-2xl bg-white/10 border border-white/15 text-white"
                        >
                            {speaking ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                        </motion.button>

                        {/* Mode label + emoji */}
                        <div className="flex min-w-0 flex-col items-center gap-1.5 px-2">
                            <motion.span
                                key={`emoji-${content}`}
                                initial={{ scale: 0, rotate: -20 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.05 }}
                                className="text-3xl leading-none"
                                style={{ filter: `drop-shadow(0 0 10px ${cfg.accent}80)` }}
                            >
                                {cfg.emoji}
                            </motion.span>
                            <span className="whitespace-nowrap text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                                {cfg.label}
                            </span>
                        </div>

                        {/* AI */}
                        <motion.button
                            whileTap={{ scale: 0.88 }}
                            onClick={handleMagicAI}
                            disabled={isGenerating}
                            className="p-2.5 rounded-2xl bg-white/10 border border-white/15 text-white"
                        >
                            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        </motion.button>
                    </div>

                    {/* ── RELOJ: cartas "en N segundos" — antes había que contar de memoria ── */}
                    {timeLimitSeconds && (
                        <div className="flex justify-center mb-2">
                            <CountdownRing seconds={timeLimitSeconds} resetKey={content} size={64} />
                        </div>
                    )}

                    {/* ── PLAYER PILL ── */}
                    {displayPlayer && (
                        <motion.div
                            key={`player-${displayPlayer.id || displayPlayer.name}`}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.1, type: 'spring', stiffness: 350 }}
                            className="mx-4 mb-3 flex items-center gap-2 px-3 py-1.5 rounded-full self-center w-fit"
                            style={{ background: `${cfg.accent}25`, border: `1px solid ${cfg.accent}50` }}
                        >
                            {displayPlayer.avatar_url ? (
                                <img src={displayPlayer.avatar_url} alt="" className="w-5 h-5 rounded-full object-cover" />
                            ) : (
                                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                                    style={{ background: cfg.accent }}>
                                    {displayPlayer.name?.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <span className="text-xs font-black uppercase tracking-wider text-white">{displayPlayer.name}</span>
                        </motion.div>
                    )}

                    {/* ── MAIN TEXT BOX ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 }}
                        className="mx-4 mb-4 rounded-[1.5rem] p-5 relative overflow-hidden min-h-[140px] flex items-center justify-center"
                        style={{
                            background: 'rgba(0,0,0,0.45)',
                            border: '1px solid rgba(255,255,255,0.10)',
                            backdropFilter: 'blur(12px)',
                        }}
                    >
                        <div className="absolute top-0 inset-x-0 h-px bg-white/15" />

                        {showJudgePanel ? (
                            <form onSubmit={handleResolveDispute} onClick={e => e.stopPropagation()} className="w-full flex flex-col gap-2">
                                <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest text-center">⚖️ Tribunal de BEEP</p>
                                <textarea
                                    placeholder="Escribe el pique... (ej: Rafa no ha tocado el suelo en la flexión)"
                                    value={disputeText}
                                    onChange={e => setDisputeText(e.target.value)}
                                    className="w-full h-16 p-2.5 bg-black/60 border border-white/10 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50 resize-none font-medium"
                                />
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        disabled={loadingRuling}
                                        className="flex-1 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all"
                                    >
                                        {loadingRuling ? 'JUZGANDO...' : 'DICTAR SENTENCIA'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setShowJudgePanel(false); setDisputeText(''); setJudgeRuling(null); }}
                                        className="px-3 py-2 rounded-xl bg-white/10 text-white font-bold text-xs uppercase"
                                    >
                                        X
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="w-full flex flex-col justify-center">
                                {/* Rarity badge */}
                                {type !== 'common' && (
                                    <div className="flex justify-center mb-3">
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] px-3 py-0.5 rounded-full"
                                            style={{ background: `${cfg.accent}25`, color: cfg.accent, border: `1px solid ${cfg.accent}40` }}>
                                            {type === 'legendary' ? '👑 LEGENDARIA' : type === 'chaos' ? '💥 CAOS' : type === 'rare' ? '⭐ RARA' : '🦠 VIRUS'}
                                        </span>
                                    </div>
                                )}

                                {/* Text */}
                                <p className={`text-base md:text-lg font-semibold text-center leading-relaxed text-white`}
                                    style={{ maxHeight: '35vh', overflowY: 'auto' }}>
                                    {processDrinkingMultiplier(cleanText, round)}
                                </p>

                                {/* Respuesta oculta: primero piensa (y apuesta) la mesa, luego se ve. */}
                                {hiddenAnswer && (
                                    <div className="mt-4 flex justify-center">
                                        {!answerShown ? (
                                            <motion.button
                                                whileTap={{ scale: 0.94 }}
                                                onClick={(e) => { e.stopPropagation(); setAnswerShown(true); }}
                                                className="rounded-2xl px-5 py-3 text-sm font-black uppercase tracking-wider text-white"
                                                style={{ background: `${cfg.accent}30`, border: `1.5px solid ${cfg.accent}90`, boxShadow: `0 0 24px ${cfg.accent}40` }}
                                            >
                                                👀 Ver respuesta
                                            </motion.button>
                                        ) : (
                                            <motion.div
                                                initial={{ scale: 0.6, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                                                className="w-full rounded-2xl px-4 py-3 text-center"
                                                style={{ background: `${cfg.accent}22`, border: `1.5px solid ${cfg.accent}` }}
                                            >
                                                <span className="block text-[10px] font-black uppercase tracking-[0.25em]" style={{ color: cfg.accent }}>Respuesta</span>
                                                <span className="mt-1 block text-lg font-black leading-snug text-white">{hiddenAnswer}</span>
                                            </motion.div>
                                        )}
                                    </div>
                                )}

                                {/* Mímica en un solo dispositivo (modo local sin móviles conectados):
                                    no hay otra forma de enseñarle la palabra solo al actor que un
                                    botón que solo se pulsa/mantiene a propósito, de espaldas al resto. */}
                                {kind === 'mimica' && (
                                    <div className="mt-3 flex justify-center">
                                        {!isRevealed ? (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setIsRevealed(true); }}
                                                className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-fuchsia-200 hover:bg-fuchsia-500/20"
                                            >
                                                👁 Solo quien actúa: ver palabra
                                            </button>
                                        ) : (
                                            <span className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/15 px-4 py-2 text-sm font-black text-white">
                                                {extractMimicaWord(content) || 'Error al leer la palabra'}
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* Sentencia del Juez */}
                                {judgeRuling && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="mt-4 p-3.5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 text-[11px] text-cyan-300 font-mono leading-relaxed"
                                    >
                                        <span className="font-black text-cyan-400 block mb-1">⚖️ SENTENCIA DEL JUEZ:</span>
                                        {judgeRuling}
                                    </motion.div>
                                )}

                                {/* Castigo de la ruleta */}
                                {customPunishment && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="mt-4 p-3.5 rounded-xl border border-pink-500/30 bg-pink-950/20 text-xs text-pink-300 leading-relaxed font-semibold animate-pulse"
                                    >
                                        <span className="font-black text-pink-400 block mb-1 text-[11px] uppercase tracking-wider">🎲 CASTIGO PERSONALIZADO:</span>
                                        {customPunishment}
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Virus accept button */}
                        {type === 'virus' && (
                            <motion.button
                                animate={{ opacity: canClickVirus ? 1 : 0.4, scale: canClickVirus ? 1 : 0.95 }}
                                onClick={e => { e.stopPropagation(); if (canClickVirus) onClick(); }}
                                className="mt-4 w-full py-3 rounded-2xl font-black text-black text-sm uppercase tracking-widest transition-all"
                                style={{ background: canClickVirus ? '#22c55e' : '#4b5563', touchAction: 'manipulation' }}
                            >
                                {canClickVirus ? 'ACEPTAR VIRUS 🦠' : 'CARGANDO...'}
                            </motion.button>
                        )}
                    </motion.div>

                    {/* ── BOTONES EXTRAS DE IA ── */}
                    {isGeminiConfigured() && type !== 'virus' && resultState === 'none' && !showJudgePanel && (
                        <div className="mx-4 mb-3 grid grid-cols-2 gap-2">
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={(e) => { e.stopPropagation(); setShowJudgePanel(true); }}
                                className="h-9 flex items-center justify-center gap-1.5 rounded-xl bg-cyan-600/10 border border-cyan-500/30 text-cyan-300 font-black text-[10px] uppercase tracking-wider active:scale-95 transition-transform"
                            >
                                <span>⚖️ JUEZ</span>
                            </motion.button>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handleGeneratePunishment}
                                disabled={loadingPunishment}
                                className="h-9 flex items-center justify-center gap-1.5 rounded-xl bg-pink-600/10 border border-pink-500/30 text-pink-300 font-black text-[10px] uppercase tracking-wider active:scale-95 transition-transform"
                            >
                                {loadingPunishment ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-pink-400" />
                                ) : (
                                    <span>🎲 CASTIGO</span>
                                )}
                            </motion.button>
                        </div>
                    )}

                    {/* ── DRINK BUTTONS (reto/yo_nunca/picante/verdad_o_bebe/espana) ── */}
                    {cfg.showDrinkButtons && type !== 'virus' && resultState === 'none' && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="mx-4 mb-4 grid grid-cols-2 gap-3"
                        >
                            {/* SUCCESS */}
                            <motion.button
                                whileTap={{ scale: 0.93 }}
                                onClick={handleSuccess}
                                className="flex flex-col items-center gap-1 py-4 rounded-[1.5rem] transition-all relative overflow-hidden"
                                style={{
                                    background: 'rgba(34,197,94,0.12)',
                                    border: '2px solid rgba(34,197,94,0.45)',
                                    touchAction: 'manipulation',
                                }}
                            >
                                <CheckCircle2 className="w-7 h-7 text-green-400" />
                                <span className="text-[11px] font-black text-green-300 uppercase tracking-wider">
                                    {kind === 'yo_nunca' ? 'Lo he hecho' : kind === 'verdad_o_bebe' ? 'Respondo' : 'Lo hizo ✅'}
                                </span>
                                <span className="text-[10px] font-black text-green-400 bg-green-500/15 px-2 py-0.5 rounded-full border border-green-500/30">
                                    +{xpOnSuccess} XP 👑
                                </span>
                                {hasRewardOnSuccess && (
                                    <span className="text-[9px] text-green-300/60">Reparte tragos</span>
                                )}
                            </motion.button>

                            {/* FAIL */}
                            <motion.button
                                whileTap={{ scale: 0.93 }}
                                onClick={handleFail}
                                className="flex flex-col items-center gap-1 py-4 rounded-[1.5rem] transition-all"
                                style={{
                                    background: 'rgba(239,68,68,0.12)',
                                    border: '2px solid rgba(239,68,68,0.45)',
                                    touchAction: 'manipulation',
                                }}
                            >
                                <XCircle className="w-7 h-7 text-red-400" />
                                <span className="text-[11px] font-black text-red-300 uppercase tracking-wider">
                                    {kind === 'yo_nunca' ? 'No lo he hecho' : kind === 'verdad_o_bebe' ? 'Paso — bebo' : 'No lo hizo ❌'}
                                </span>
                                <span className="text-[10px] font-black text-red-400 bg-red-500/15 px-2 py-0.5 rounded-full border border-red-500/30">
                                    +{xpOnFail} XP 🍺
                                </span>
                                {hasDrinkPenalty && (
                                    <span className="text-[9px] text-red-300/60">Bebe el castigo</span>
                                )}
                            </motion.button>
                        </motion.div>
                    )}

                    {/* ── RESULT FLASH ── */}
                    <AnimatePresence>
                        {resultState !== 'none' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="mx-4 mb-4 py-4 rounded-[1.5rem] flex items-center justify-center gap-3 font-black text-lg uppercase tracking-widest"
                                style={{
                                    background: resultState === 'success' ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)',
                                    border: `2px solid ${resultState === 'success' ? '#22c55e' : '#ef4444'}`,
                                }}
                            >
                                {resultState === 'success' ? (
                                    <><CheckCircle2 className="w-6 h-6 text-green-400" /><span className="text-green-300">+{xpOnSuccess} XP — Reparte 👑</span></>
                                ) : (
                                    <><XCircle className="w-6 h-6 text-red-400" /><span className="text-red-300">+{xpOnFail} XP — ¡A beber! 🍺</span></>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ── FOOTER SPACER ── */}
                    <div className="h-3" />
                </motion.div>
            </AnimatePresence>
        </div>
    );
}, (prev, next) =>
    prev.content === next.content &&
    prev.type === next.type &&
    prev.round === next.round &&
    prev.gameMode === next.gameMode &&
    prev.players?.length === next.players?.length &&
    prev.currentPlayer?.id === next.currentPlayer?.id
);
