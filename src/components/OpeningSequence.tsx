import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useMedia';
import { PlayIcon } from './icons';

// black -> studio card -> JEEVAN -> THE SERIES -> portrait -> PLAY
const TIMINGS = [600, 2200, 3800, 5200, 6800]; // ms at which stage 1..5 begins

export default function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(reduced ? 5 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMINGS.map((t, i) => window.setTimeout(() => setStage(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') onDone();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onDone]);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-black" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <AnimatePresence mode="wait">
        {stage === 1 && (
          <motion.p key="studio" className="px-6 text-center font-serif text-2xl italic tracking-wide text-white/80 sm:text-4xl" initial={{ opacity: 0, letterSpacing: '0.1em' }} animate={{ opacity: 1, letterSpacing: '0.25em' }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
            {profile.originalLabel}
          </motion.p>
        )}
        {stage === 2 && (
          <motion.h1 key="name" className="section-title shimmer-text text-[26vw] sm:text-[18vw]" initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            {profile.first}
          </motion.h1>
        )}
        {stage === 3 && (
          <motion.h2 key="series" className="section-title text-[14vw] tracking-[0.2em] text-accent sm:text-[9vw]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
            THE SERIES
          </motion.h2>
        )}
        {stage >= 4 && (
          <motion.div key="final" className="relative flex h-full w-full flex-col items-center justify-end pb-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <img src="/assets/portrait-720.webp" alt={`Portrait of ${profile.name}`} className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
            <div className="relative text-center">
              <p className="section-title text-6xl sm:text-8xl">{profile.first}</p>
              <p className="mt-1 text-xs tracking-[0.5em] text-mute">THE SERIES</p>
              {stage >= 5 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onDone}
                  className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-8 py-3 text-lg font-bold text-black"
                  autoFocus
                >
                  <PlayIcon width={22} height={22} /> PLAY
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={onDone} className="absolute bottom-5 right-5 rounded border border-white/20 px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/10">
        Skip intro ›
      </button>
    </motion.div>
  );
}
