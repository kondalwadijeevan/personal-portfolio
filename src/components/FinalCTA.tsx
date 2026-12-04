import { useState, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import { Magnetic, Reveal } from './fx';
import { CodeIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './icons';

const links = [
  { href: profile.github, label: 'GitHub', Icon: GithubIcon },
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: profile.leetcode, label: 'LeetCode', Icon: CodeIcon },
  { href: `mailto:${profile.email}`, label: profile.email, Icon: MailIcon },
];

export default function FinalCTA({ onResume }: { onResume: () => void }) {
  const [sent, setSent] = useState(false);

  // No backend is configured, so the form opens the visitor's email app with the message pre-filled.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${String(d.get('name') ?? '')}`);
    const body = encodeURIComponent(`${String(d.get('message') ?? '')}\n\n— ${String(d.get('name') ?? '')} (${String(d.get('email') ?? '')})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field = 'w-full rounded-md border border-line bg-panel px-4 py-3 text-sm outline-none transition focus:border-white/60';

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden px-5 pb-10 pt-24 sm:px-10 sm:pt-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="mx-auto max-w-[1100px] text-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.4em] text-accent">SEASON 3 • EPISODE NEXT</p>
          <h2 className="section-title shimmer-text mt-3 text-[16vw] sm:text-[9rem]">TO BE CONTINUED…</h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-xl italic text-white/80 sm:text-2xl">Open to entry-level Software Developer, Data Analyst and Machine Learning roles. Let’s write the next episode together.</p>
        </Reveal>

        <div className="mt-10 grid gap-8 text-left md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <ul className="space-y-3">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 transition hover:border-white/50 hover:bg-white/5">
                    <Icon /> <span className="break-all text-sm">{label}</span>
                  </a>
                </li>
              ))}
              <li>
                <Magnetic>
                  <button onClick={onResume} className="mt-2 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-bold text-black hover:bg-white/80">
                    <DownloadIcon width={18} height={18} /> View & Download Resume
                  </button>
                </Magnetic>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="space-y-3" aria-label="Contact form">
              <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
              <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
              <textarea name="message" required rows={5} placeholder="Your message" aria-label="Your message" className={field} />
              <button type="submit" className="rounded-md bg-accent px-6 py-3 font-semibold hover:bg-red-700">
                Send message
              </button>
              <p className="text-xs text-mute">{sent ? 'Your email app should have opened with the message ready to send.' : 'No form backend is connected yet, so this opens your email app with the message pre-filled.'}</p>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 border-t border-line pt-6 text-xs text-mute">
          <p>© {new Date().getFullYear()} {profile.name} • {profile.location}</p>
          <p className="mt-1">A personal portfolio with a fictional streaming-platform look. Not affiliated with Netflix or any other streaming service.</p>
        </footer>
      </div>
    </section>
  );
}
