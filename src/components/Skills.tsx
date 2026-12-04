import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillCategories, skillEvidence } from '../data/portfolio';
import { Reveal, SplitText, Tilt } from './fx';

export default function Skills() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <section id="skills" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.35em] text-accent">BROWSE BY GENRE</p>
      </Reveal>
      <h2 className="section-title mt-2 text-6xl sm:text-8xl">
        <SplitText text="Technical Skills" />
      </h2>
      <p className="mt-3 text-mute">Tap a skill to see where it shows up in my work.</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.08}>
            <Tilt className="h-full">
              <div className="h-full rounded-xl border border-line bg-gradient-to-br from-panel to-ink p-5">
                <h3 className="section-title text-3xl">{c.genre}</h3>
                <p className="text-xs text-mute">{c.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((s) => {
                    const key = `${c.id}:${s}`;
                    return (
                      <li key={s}>
                        <button onClick={() => setPicked(picked === key ? null : key)} aria-pressed={picked === key} className={`rounded-full border px-3 py-1 text-sm transition ${picked === key ? 'border-accent bg-accent text-white' : 'border-line hover:border-white/50'}`}>
                          {s}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <AnimatePresence>
                  {picked?.startsWith(`${c.id}:`) && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 overflow-hidden border-l-2 border-accent pl-3 text-sm text-white/80">
                      {skillEvidence[picked.slice(c.id.length + 1)] ?? 'Part of my core coursework and technical toolkit.'}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
