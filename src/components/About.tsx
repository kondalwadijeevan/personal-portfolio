import { interests, profile, softSkills, strengths } from '../data/portfolio';
import { Reveal, SplitText } from './fx';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.35em] text-accent">EPISODE 1 • THE PILOT</p>
      </Reveal>
      <h2 className="section-title mt-2 text-6xl sm:text-8xl">
        <SplitText text="About Me" />
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="font-serif text-2xl italic leading-snug text-white/90 sm:text-4xl">{profile.intro}</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-mute">{profile.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            {[
              ['Studying', 'B.Tech CSE (Data Science)'],
              ['College', 'CMR College of Engineering and Technology'],
              ['CGPA', '8.5'],
              ['Based in', profile.location],
              ['Languages', profile.languages.join(', ')],
              ['Seeking', profile.roles.join(' / ')],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line bg-panel/70 p-4">
                <dt className="text-[11px] uppercase tracking-widest text-mute">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="space-y-6">
          <Reveal delay={0.1}>
            <h3 className="section-title text-3xl">Strengths</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              {strengths.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className="section-title text-3xl">Soft Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span key={s} className="rounded-full border border-line bg-panel px-3 py-1 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <h3 className="section-title text-3xl">Off Screen</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {interests.map((s) => (
                <span key={s} className="rounded-full border border-line px-3 py-1 text-sm text-mute">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
