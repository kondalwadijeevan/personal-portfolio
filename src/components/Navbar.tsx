import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile, sectionMeta, viewerProfiles, type SectionId, type ViewerId } from '../data/portfolio';
import { scrollToId } from '../hooks/useSmoothScroll';
import { CloseIcon, DownloadIcon, MenuIcon } from './icons';

type Props = { order: SectionId[]; viewer: ViewerId; onViewer: (id: ViewerId) => void; onResume: () => void };

export default function Navbar({ order, viewer, onViewer, onResume }: Props) {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const h = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [{ id: 'home', label: 'Home' }, ...order.map((s) => ({ id: sectionMeta[s].id, label: sectionMeta[s].nav })), { id: 'contact', label: 'Contact' }];
  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/90 backdrop-blur' : 'bg-gradient-to-b from-black/80 to-transparent'}`} animate={{ y: hidden && !open ? -90 : 0 }} transition={{ duration: 0.3 }}>
        <nav className="mx-auto flex h-16 max-w-[1500px] items-center gap-6 px-5 sm:px-10" aria-label="Primary">
          <button onClick={() => go('home')} className="section-title text-3xl text-accent sm:text-4xl" aria-label={`${profile.name} — home`}>
            {profile.first}
          </button>
          <ul className="hidden items-center gap-5 text-sm text-white/80 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="transition hover:text-white">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-3">
            <label className="hidden items-center gap-2 text-xs text-mute sm:flex">
              <span className="sr-only">Viewer profile</span>
              <select value={viewer} onChange={(e) => onViewer(e.target.value as ViewerId)} className="rounded border border-line bg-panel px-2 py-1.5 text-white">
                {viewerProfiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <button onClick={onResume} className="inline-flex items-center gap-2 rounded bg-accent px-3.5 py-1.5 text-sm font-semibold transition hover:bg-red-700">
              <DownloadIcon width={16} height={16} /> Resume
            </button>
            <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink/95 px-8 backdrop-blur lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {links.map((l, i) => (
              <motion.button key={l.id} onClick={() => go(l.id)} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }} className="section-title py-1 text-left text-5xl">
                {l.label}
              </motion.button>
            ))}
            <select value={viewer} onChange={(e) => onViewer(e.target.value as ViewerId)} aria-label="Viewer profile" className="mt-6 w-48 rounded border border-line bg-panel px-3 py-2">
              {viewerProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
