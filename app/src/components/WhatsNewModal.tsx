import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Zap, Flame, Brain, Trophy, Star, Eye, Users } from 'lucide-react';

const CURRENT_VERSION = '5.5';
const STORAGE_KEY = 'beep_version_seen';

const updates = [
  {
    icon: <Users className="w-5 h-5 text-teal-400" />,
    color: 'from-teal-950/60 to-slate-950/60 border-teal-500/30',
    label: 'NUEVO · 5.5',
    title: 'Cartas según vuestros gustos 💫',
    desc: 'Rellenad "Gustos" en la sala previa (29 temas y 14 "¿Eres más de…?") y el megamix os junta: equipos por gustos, choques 1 contra 1, tribus playa contra montaña, almas gemelas, polos opuestos, ¿quién dijo…?, ¡en pie! y preguntas de vuestro terreno.',
  },
  {
    icon: <Star className="w-5 h-5 text-amber-400" />,
    color: 'from-amber-950/60 to-slate-950/60 border-amber-500/30',
    label: 'NUEVO · 5.4',
    title: '+1.000 cartas de todo 🎉',
    desc: 'Retos, verdades, duelos, yo nunca, votaciones, nostalgia de los 90 y 2000, España, picante, humor negro, minijuegos de mesa y cartas de Navidad (solo en diciembre). Más juegos de cabeza: adivina por emojis, ¿de dónde es?, completa el refrán y ¿quién lo dijo?',
  },
  {
    icon: <Brain className="w-5 h-5 text-sky-400" />,
    color: 'from-sky-950/60 to-slate-950/60 border-sky-500/30',
    label: 'MEGAMIX · NUEVO',
    title: 'Juegos de cabeza 🧠',
    desc: '¿Más o menos?, ¿Qué fue antes?, ¿Eres mayor que…? para el de turno (y el resto apuesta), y ¿Quién es mayor?, ¿Verdad o bulo?, El que más se acerque y Ordenadlos para toda la mesa.',
  },
  {
    icon: <Eye className="w-5 h-5 text-lime-400" />,
    color: 'from-lime-950/60 to-slate-950/60 border-lime-500/30',
    label: 'CARTAS',
    title: 'Respuesta oculta 👀',
    desc: 'Las preguntas ya no enseñan la solución: primero pensáis y apostáis, luego pulsáis "Ver respuesta". También en la trivia de siempre.',
  },
  {
    icon: <Flame className="w-5 h-5 text-rose-400" />,
    color: 'from-rose-950/60 to-slate-950/60 border-rose-500/30',
    label: 'ACTUALIDAD',
    title: 'Cartas de 2026 📱',
    desc: 'Yo nunca, votaciones y retos de lo que se vive ahora: IA, Wrapped, pádel, alquileres, memes… Y fuera las cartas repetidas que salían dos veces.',
  },
  {
    icon: <Sparkles className="w-5 h-5 text-fuchsia-400" />,
    color: 'from-fuchsia-950/60 to-slate-950/60 border-fuchsia-500/30',
    label: 'DISEÑO',
    title: 'Inicio renovado ✨',
    desc: 'El Megamix en grande arriba y el resto de modos en una cuadrícula con su propio color. Menos scroll, más jugar.',
  },
];

export function WhatsNewModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (seen !== CURRENT_VERSION) {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, CURRENT_VERSION);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="whats-new"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9000] bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="w-full max-w-sm bg-gradient-to-b from-slate-900 to-black border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="relative px-6 pt-6 pb-4 bg-gradient-to-r from-violet-950/60 to-slate-900">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-4 h-4 text-white/60" />
              </button>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-violet-400" />
                <span className="text-[10px] font-black text-violet-400 uppercase tracking-[0.3em]">BEEP v{CURRENT_VERSION} · INVIERNO 2026</span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">¿Qué hay de nuevo?</h2>
              <p className="text-white/40 text-xs mt-0.5">Cartas hechas con vuestros gustos y más de 1.000 cartas nuevas</p>
            </div>

            {/* Updates list */}
            <div className="flex flex-col gap-2 px-4 py-3 max-h-[60vh] overflow-y-auto">
              {updates.map((u, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.07 * i }}
                  className={`flex gap-3 items-start bg-gradient-to-r ${u.color} border rounded-2xl p-3`}
                >
                  <div className="mt-0.5 shrink-0">{u.icon}</div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">{u.label}</span>
                    </div>
                    <p className="font-black text-white text-sm leading-tight">{u.title}</p>
                    <p className="text-white/55 text-xs leading-snug mt-0.5">{u.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="px-4 pb-5 pt-2">
              <button
                onClick={handleClose}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 active:scale-[0.98] text-white font-black text-base uppercase tracking-widest transition-all shadow-lg shadow-violet-900/40"
              >
                ¡A jugar! 🎉
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
