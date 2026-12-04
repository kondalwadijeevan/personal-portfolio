import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { introSlides, profile } from '../data/portfolio';
import { useEscape, useScrollLock } from '../hooks/useSmoothScroll';
import { CloseIcon } from './icons';

const SLIDE_MS = 4200;

export default function PlayIntro({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useScrollLock(true);
  useEscape(true, onClose);

  const next = useCallback(() => setI((v) => Math.min(v + 1, introSlides.length - 1)), []);
  const prev = useCallback(() => setI((v) => Math.max(v - 1, 0)), []);

  const advance = useCallback(() => (i >= introSlides.length - 1 ? onClose() : next()), [i, next, onClose]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [next, prev]);

  const s = introSlides[i];
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Highlight reel" className="fixed inset-0 z-[75] overflow-hidden bg-black" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <img src="/assets/portrait-1080.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/70" />

      <div className="absolute inset-x-4 top-4 z-10 flex gap-1.5 sm:inset-x-10">
        {introSlides.map((_, n) => (
          <div key={n} className="h-1 flex-1 overflow-hidden rounded bg-white/25">
            <div
              key={n}
              className="h-full bg-white"
              onAnimationEnd={n === i ? advance : undefined}
              style={{
                width: n < i ? '100%' : n === i ? undefined : '0%',
                animation: n === i ? `fill ${SLIDE_MS}ms linear forwards` : undefined,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          </div>
        ))}
      </div>
      <style>{`@keyframes fill{from{width:0}to{width:100%}}`}</style>

      <button onClick={onClose} aria-label="Close highlight reel" className="absolute right-4 top-9 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/50 hover:bg-white/20 sm:right-10">
        <CloseIcon />
      </button>
      <button className="absolute inset-y-0 left-0 z-10 w-1/3" onClick={prev} aria-label="Previous slide" />
      <button className="absolute inset-y-0 right-0 z-10 w-1/3" onClick={next} aria-label="Next slide" />

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-6 pb-[14vh] sm:px-16">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
            <p className="text-xs font-semibold tracking-[0.4em] text-accent">{s.kicker.toUpperCase()}</p>
            <h2 className="section-title mt-2 text-[16vw] sm:text-[9rem]">{s.title}</h2>
            <p className="mt-2 max-w-2xl font-serif text-xl italic text-white/85 sm:text-3xl">{s.body}</p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-8 text-xs text-white/50">
          {profile.name} • Space pauses • ← → to navigate • Esc closes
        </p>
      </div>
    </motion.div>
  );
}
