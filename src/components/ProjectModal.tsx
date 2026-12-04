import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { useEscape, useScrollLock } from '../hooks/useSmoothScroll';
import { CloseIcon, ExternalIcon, GithubIcon } from './icons';
import Poster from './Poster';

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useScrollLock(true);
  useEscape(true, onClose);
  return (
    <motion.div className="fixed inset-0 z-[65] overflow-y-auto bg-black/80 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()} className="mx-auto my-6 w-[94%] max-w-4xl overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl sm:my-12">
        <div className="relative">
          <motion.div layoutId={`poster-${project.id}`}>
            <Poster project={project} className="aspect-[16/8] w-full" />
          </motion.div>
          <button onClick={onClose} aria-label="Close project" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/60 hover:bg-white/20" autoFocus>
            <CloseIcon />
          </button>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-mute">
            <span>Team of {project.teamSize}</span>
            {project.stat && (
              <span className="text-green-400">
                {project.stat.value} {project.stat.label}
              </span>
            )}
          </div>
          <h2 className="mt-3 text-2xl font-bold sm:text-4xl">{project.title}</h2>
          <p className="mt-2 font-serif text-xl italic text-white/70">{project.tagline}</p>
          <p className="mt-5 leading-relaxed text-white/85">{project.description}</p>

          <h3 className="section-title mt-8 text-3xl">Key Features</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>

          <h3 className="section-title mt-8 text-3xl">Tech Stack</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-line bg-ink px-3 py-1 text-sm">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 font-semibold text-black hover:bg-white/80">
                <GithubIcon width={18} height={18} /> View on GitHub <ExternalIcon width={14} height={14} />
              </a>
            ) : (
              <span className="rounded-md border border-line px-5 py-2.5 text-sm text-mute">GitHub repository: not published yet</span>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
