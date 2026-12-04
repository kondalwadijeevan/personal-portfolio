import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { seasons } from '../data/portfolio';
import { Reveal, SplitText, Tilt } from './fx';

export default function Seasons() {
  const [active, setActive] = useState(seasons[seasons.length - 1].id);
  const season = seasons.find((s) => s.id === active) ?? seasons[0];

  return (
    <section id="journey" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.35em] text-accent">MY JOURNEY</p>
      </Reveal>
      <h2 className="section-title mt-2 text-6xl sm:text-8xl">
        <SplitText text="Education" />
      </h2>

      <div role="tablist" aria-label="Seasons" className="hide-scrollbar mt-8 flex gap-2 overflow-x-auto border-b border-line">
        {seasons.map((s) => (
          <button key={s.id} role="tab" aria-selected={s.id === active} onClick={() => setActive(s.id)} className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition ${s.id === active ? 'text-white' : 'text-mute hover:text-white'}`}>
            {s.label}
            {s.id === active && <motion.span layoutId="season-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={season.id} role="tabpanel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="mt-8">
          <h3 className="font-serif text-3xl italic sm:text-5xl">
            {season.title} <span className="ml-2 font-sans text-sm not-italic text-mute">{season.period}</span>
          </h3>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {season.episodes.map((ep, n) => (
              <li key={ep.title}>
                <Tilt className="h-full">
                  <article className="flex h-full gap-4 rounded-xl border border-line bg-panel p-5 transition hover:border-white/30">
                    <span className="section-title text-5xl text-white/20">{String(n + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-semibold">{ep.title}</h4>
                        {ep.badge && <span className="rounded bg-accent/20 px-2 py-0.5 text-xs font-bold text-red-300">{ep.badge}</span>}
                      </div>
                      <p className="mt-1 text-xs text-mute">{ep.meta}</p>
                      <p className="mt-3 text-sm leading-relaxed text-white/80">{ep.body}</p>
                    </div>
                  </article>
                </Tilt>
              </li>
            ))}
          </ol>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
