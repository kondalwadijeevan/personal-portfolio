import { achievements, certifications } from '../data/portfolio';
import { Reveal, SplitText, Tilt } from './fx';

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.35em] text-accent">AWARDS & CERTIFICATIONS</p>
      </Reveal>
      <h2 className="section-title mt-2 text-6xl sm:text-8xl">
        <SplitText text="Achievements" />
      </h2>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.07}>
            <Tilt className="h-full">
              <article className={`flex h-full min-h-48 flex-col justify-end rounded-xl border p-5 ${i === 0 ? 'border-amber-400/40 bg-gradient-to-br from-amber-500/20 to-ink' : 'border-line bg-gradient-to-br from-panel to-ink'}`}>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-mute">{a.kind}</p>
                <h3 className="section-title mt-1 text-3xl">{a.title}</h3>
                <p className="mt-2 text-sm text-mute">{a.body}</p>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="section-title mt-14 text-4xl">Certifications</h3>
      </Reveal>
      <ul className="hide-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-3">
        {certifications.map((c) => (
          <li key={c.title} className="w-64 shrink-0 snap-start rounded-xl border border-line bg-panel p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/20 text-accent">✓</span>
            <p className="mt-4 font-semibold">{c.title}</p>
            <p className="mt-1 text-sm text-mute">{c.issuer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
