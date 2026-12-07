import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { GAME_MODES, GameMode, TAB_MAPPING } from '@/types/game';
import { ModeTile } from '@/components/game/ModeTile';

interface FiestaTabProps {
  onSelectMode: (mode: GameMode) => void;
}

const HERO_ID: GameMode = 'megamix';

export function FiestaTab({ onSelectMode }: FiestaTabProps) {
  // En el orden de TAB_MAPPING (no en el de GAME_MODES), que es el que se decide a mano.
  const fiestaModes = TAB_MAPPING.fiesta
    .map((id) => GAME_MODES.find((m) => m.id === id))
    .filter((m): m is (typeof GAME_MODES)[number] => !!m);
  const hero = fiestaModes.find((m) => m.id === HERO_ID);
  const rest = fiestaModes.filter((m) => m.id !== HERO_ID);

  return (
    <div className="app-shell !pt-0">
      {/* ── MEGAMIX: la joya de la corona ─────────────────────────── */}
      {hero && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectMode(hero.id)}
          className="megamix-hero group mb-5 w-full p-5 text-left"
        >
          <div className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full bg-[#ff2fa8]/25 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[hsl(var(--neon-orange)/0.18)] blur-[60px]" />
          <span className="pointer-events-none absolute -right-3 -top-2 select-none text-[110px] leading-none opacity-[0.16] rotate-12">
            {hero.icon}
          </span>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="section-badge !px-2.5 !py-1 !text-[10px]">
                <Sparkles className="mr-1 h-3 w-3" />
                El favorito
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white/55">
                <span className="live-dot" />
                Sin internet
              </span>
            </div>

            <h2 className="mt-3 font-title text-[44px] font-black leading-[0.95] tracking-tight text-white">
              <span className="premium-title">MEGA</span>MIX
            </h2>
            <p className="mt-2 max-w-[19rem] text-[13px] leading-snug text-white/65">
              Todos los modos en una sola partida: retos, yo nunca, duelos, normas y torneos.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold text-white/70">
              <span className="megamix-chip">🃏 30K+ cartas</span>
              <span className="megamix-chip">👥 2–20</span>
              <span className="megamix-chip">⚔️ Torneos</span>
            </div>

            <span className="megamix-cta mt-4">
              <Play className="h-5 w-5 fill-current" />
              Jugar Megamix
            </span>
          </div>
        </motion.button>
      )}

      {/* ── RESTO DE MODOS ─────────────────────────────────────────── */}
      <div className="mb-3 flex items-baseline justify-between px-1">
        <h3 className="text-[11px] font-black uppercase tracking-[0.22em] text-white/45">Más modos</h3>
        <span className="text-[11px] font-semibold text-white/30">{rest.length} juegos</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {rest.map((mode, index) => (
          <ModeTile key={mode.id} mode={mode} index={index} onClick={() => onSelectMode(mode.id)} />
        ))}
      </div>
    </div>
  );
}
