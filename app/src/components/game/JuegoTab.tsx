import { useState } from 'react';
import { motion } from 'framer-motion';
import { GAME_MODES, GameMode, TAB_MAPPING, PlayMode } from '@/types/game';
import { Globe, Smartphone, Trophy } from 'lucide-react';
import { ModeTile } from '@/components/game/ModeTile';

interface JuegoTabProps {
  onSelectMode: (mode: GameMode, selectedPlayMode: PlayMode) => void;
}

export function JuegoTab({ onSelectMode }: JuegoTabProps) {
  const [playMode, setPlayMode] = useState<PlayMode>('local');
  const juegoModes = GAME_MODES.filter((m) => TAB_MAPPING.juego.includes(m.id));

  return (
    <div className="app-shell !pt-0">

      {/* ── CABECERA COMPACTA + LOCAL/ONLINE ────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative mb-5 overflow-hidden rounded-[26px] border border-[hsl(var(--neon-cyan)/0.22)] p-5"
        style={{
          background: 'linear-gradient(135deg, rgba(0,180,255,0.12) 0%, rgba(25,15,50,0.95) 45%, rgba(12,8,25,0.98) 100%)',
          boxShadow: '0 20px 50px -24px rgba(0,180,255,0.35), 0 0 0 1px rgba(255,255,255,0.04) inset',
        }}
      >
        <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[hsl(var(--neon-cyan)/0.14)] blur-[70px]" />

        <div className="relative z-10">
          <span className="section-badge !px-2.5 !py-1 !text-[10px]" style={{ borderColor: 'hsl(var(--neon-cyan)/0.4)', background: 'hsl(var(--neon-cyan)/0.1)', color: 'hsl(var(--neon-cyan))' }}>
            <Trophy className="mr-1 h-3 w-3" />
            Competitivo
          </span>
          <h1 className="mt-2.5 font-title text-[28px] font-black leading-tight tracking-tight text-white">
            Juega en serio.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #fff 0%, hsl(var(--neon-cyan)) 50%, hsl(var(--neon-purple)) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Gana con estilo.
            </span>
          </h1>

          {/* Toggle local / online */}
          <div className="mt-4 flex overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
            {(['local', 'online'] as PlayMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setPlayMode(m)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${
                  playMode === m
                    ? 'bg-white/12 text-white shadow-sm ring-1 ring-white/15'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {m === 'local' ? <Smartphone className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                {m === 'local' ? 'Local' : 'Online'}
              </button>
            ))}
          </div>
          <p className="mt-2 px-1 text-xs text-white/45">
            {playMode === 'local' ? 'Mismo dispositivo: pasad el móvil en cada turno.' : 'Sala online con código: cada uno desde su móvil.'}
          </p>
        </div>
      </motion.div>

      {/* ── GRID DE MODOS ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {juegoModes.map((mode, index) => (
          <ModeTile
            key={mode.id}
            mode={mode}
            index={index}
            onClick={() => onSelectMode(mode.id, playMode)}
            extraTag={
              <span className={`mode-tile-badge ${playMode === 'online' ? 'mode-tile-badge-online' : ''}`}>
                {playMode === 'local' ? 'Local' : 'Online'}
              </span>
            }
          />
        ))}
      </div>
    </div>
  );
}
