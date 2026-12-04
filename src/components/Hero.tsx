import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, projects } from '../data/portfolio';
import { scrollToId } from '../hooks/useSmoothScroll';
import { useReducedMotion } from '../hooks/useMedia';
import { Magnetic, Particles } from './fx';
import { CodeIcon, GithubIcon, LinkedinIcon, MailIcon, PlayIcon } from './icons';

const chips = [
  { t: 'Java', cls: 'right-[8%] top-[22%]' },
  { t: 'Python', cls: 'right-[26%] top-[16%]' },
  { t: 'CNN • ResNet50', cls: 'right-[5%] bottom-[24%]' },
  { t: 'TensorFlow • Keras', cls: 'right-[24%] bottom-[16%]' },
];

const socials = [
  { href: profile.github, label: 'GitHub', Icon: GithubIcon },
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: profile.leetcode, label: 'LeetCode', Icon: CodeIcon },
  { href: `mailto:${profile.email}`, label: 'Email', Icon: MailIcon },
];

export default function Hero({ onPlay, onResume }: { onPlay: () => void; onResume: () => void }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 120]);
  const textY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -60]);

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      <Particles />
      {!reduced && [12, 38, 64].map((top, i) => <span key={i} className="streak" style={{ top: `${top}%`, animationDelay: `${i * 2.3}s` }} />)}
      <motion.div style={{ y: imgY }} className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]">
        <img src="/assets/portrait-1080.webp" srcSet="/assets/portrait-480.webp 480w, /assets/portrait-720.webp 720w, /assets/portrait-1080.webp 1080w" sizes="(min-width:1024px) 62vw, 100vw" alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover object-[50%_18%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </motion.div>

      {chips.map((c, i) => (
        <motion.span key={c.t} className={`absolute z-10 hidden rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs backdrop-blur lg:block ${c.cls}`} animate={reduced ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}>
          {c.t}
        </motion.span>
      ))}

      <motion.div style={{ y: textY }} className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-end px-5 pb-20 pt-28 sm:px-10 lg:justify-center lg:pb-0">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.35em] text-accent">
          <span className="section-title text-2xl">J</span> SERIES
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="section-title text-[22vw] sm:text-[14vw] lg:text-[11rem]">
          <span className="shimmer-text">{profile.first}</span>
        </motion.h1>
        <p className="font-serif text-2xl italic text-white/90 sm:text-4xl">{profile.name}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80 sm:text-sm">
          <span className="rounded border border-white/40 px-1.5 py-0.5 text-[11px]">B.Tech CSE (DS)</span>
          <span className="font-semibold text-green-400">CGPA 8.5</span>
          <span>2024 – Present</span>
          <span>{projects.length} Originals</span>
          <span className="hidden sm:inline">{profile.location}</span>
        </div>
        <p className="mt-2 text-sm font-medium text-white/90 sm:text-base">{profile.roles.join(' • ')}</p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{profile.intro}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button onClick={onPlay} className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-bold text-black transition hover:bg-white/80">
              <PlayIcon width={20} height={20} /> Play Intro
            </button>
          </Magnetic>
          <Magnetic>
            <button onClick={() => scrollToId('projects')} className="rounded-md bg-white/20 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/30">
              View My Projects
            </button>
          </Magnetic>
          <Magnetic>
            <button onClick={() => scrollToId('contact')} className="rounded-md border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10">
              Contact Me
            </button>
          </Magnetic>
          <button onClick={onResume} className="px-2 py-3 text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
            View Resume
          </button>
        </div>

        <ul className="mt-7 flex items-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/30 transition hover:scale-110 hover:border-white hover:bg-white hover:text-black">
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
