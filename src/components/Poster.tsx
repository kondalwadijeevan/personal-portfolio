import type { Project } from '../data/portfolio';

/** Typographic "poster" art for a project (no images needed). */
export default function Poster({ project, className = '' }: { project: Project; className?: string }) {
  const h = project.hue;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `radial-gradient(120% 90% at 20% 10%, hsl(${h} 85% 38%) 0%, hsl(${h} 70% 14%) 55%, #07070a 100%)` }}>
      <span aria-hidden className="section-title absolute -right-4 -top-6 select-none text-[11rem] leading-none text-white/10">
        {project.short[0]}
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
        <p className="mb-1 text-[10px] font-semibold tracking-[0.35em] text-white/70">
          <span className="text-accent">J</span> ORIGINAL
        </p>
        <p className="section-title text-3xl sm:text-4xl">{project.short}</p>
      </div>
    </div>
  );
}
