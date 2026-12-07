import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { GameModeInfo } from '@/types/game';

// Color neón propio de cada modo: así se distinguen de un vistazo en la
// cuadrícula. Si un modo nuevo no está aquí, cae en el rosa de la marca.
export const MODE_ACCENTS: Record<string, string> = {
  megamix: '#ff2fa8',
  speed_round: '#facc15',
  clasico: '#34d399',
  yo_nunca: '#22d3ee',
  yo_nunca_equipos: '#60a5fa',
  picante: '#f43f5e',
  espana: '#fbbf24',
  votacion: '#a78bfa',
  pacovers: '#fb923c',
  megaboard: '#e879f9',
  cultura: '#f472b6',
  trivia_futbol: '#4ade80',
  futbol: '#2dd4bf',
  tictactoe: '#38bdf8',
  poker: '#cbd5e1',
  parchis: '#f87171',
};

export const accentFor = (id: string) => MODE_ACCENTS[id] ?? '#ff2fa8';

// Las descripciones vienen con "¡NUEVO!" delante en algún modo: ya lo dice la
// etiqueta, así que en la tarjeta compacta sobra.
const shortDescription = (text: string) => text.replace(/^¡NUEVO!\s*/i, '');

interface ModeTileProps {
  mode: GameModeInfo;
  index: number;
  onClick: () => void;
  /** Etiqueta extra arriba a la derecha (p. ej. Local / Online). */
  extraTag?: ReactNode;
}

export function ModeTile({ mode, index, onClick, extraTag }: ModeTileProps) {
  const accent = accentFor(mode.id);
  const isNew = !!mode.badge && /nuevo|v4/i.test(mode.badge);
  const badgeText = mode.badge?.replace(/\s*v4$/i, '');

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 + index * 0.03, type: 'spring', stiffness: 300, damping: 24 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="mode-tile group text-left"
      style={{ '--tile-accent': accent } as CSSProperties}
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-1.5">
          <span className="mode-tile-icon">{mode.icon}</span>
          <div className="flex flex-col items-end gap-1">
            {badgeText && (
              <span className={`mode-tile-badge ${isNew ? 'mode-tile-badge-new' : ''}`}>{badgeText}</span>
            )}
            {mode.adultOnly && <span className="mode-tile-badge mode-tile-badge-adult">+18</span>}
            {extraTag}
          </div>
        </div>

        <h2 className="mt-3 text-[15px] font-black leading-tight text-white">{mode.name}</h2>
        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-white/55">
          {shortDescription(mode.description)}
        </p>

        {mode.teamBased && (
          <span className="mt-auto flex items-center gap-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-white/45">
            <Users className="h-3 w-3" /> Equipos
          </span>
        )}
      </div>
    </motion.button>
  );
}
