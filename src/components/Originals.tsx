import { motion } from 'framer-motion';
import { projects, type Project } from '../data/portfolio';
import { Reveal, SplitText } from './fx';
import Poster from './Poster';

export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projects" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.35em] text-accent">
          <span className="section-title text-lg">J</span> ORIGINALS
        </p>
      </Reveal>
      <h2 className="section-title mt-2 text-6xl sm:text-8xl">
        <SplitText text="Projects" />
      </h2>
      <p className="mt-3 max-w-xl text-mute">Two deep-learning projects built with a team of three. Select one to open the full episode.</p>

      <div className="hide-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-2 lg:overflow-visible">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1} className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
            <motion.article className="group h-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-white/30" whileHover={{ y: -4 }} onClick={() => onOpen(p)} data-cursor>
              <motion.div layoutId={`poster-${p.id}`}>
                <Poster project={p} className="aspect-[16/10] w-full" />
              </motion.div>
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-mute">
                  {p.featured && <span className="rounded bg-accent px-1.5 py-0.5 text-white">Featured</span>}
                  <span>Team of {p.teamSize}</span>
                  {p.stat && (
                    <span className="text-green-400">
                      {p.stat.value} {p.stat.label}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 font-serif text-lg italic text-white/70">{p.tagline}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-white/80">
                      {t}
                    </li>
                  ))}
                </ul>
                <button className="mt-5 rounded-md bg-white/10 px-4 py-2 text-sm font-semibold transition group-hover:bg-white group-hover:text-black" aria-label={`Open ${p.title}`}>
                  View details ›
                </button>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
