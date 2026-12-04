import { motion } from 'framer-motion';
import { viewerProfiles, type ViewerId } from '../data/portfolio';

export default function ProfileSelector({ onSelect }: { onSelect: (id: ViewerId) => void }) {
  return (
    <motion.div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink px-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5 }}>
      <h2 className="font-sans text-3xl font-medium sm:text-5xl">Who’s watching?</h2>
      <p className="mt-2 text-sm text-mute">Choose a profile. It only changes the order of the episodes.</p>
      <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3">
        {viewerProfiles.map((p, i) => (
          <motion.button
            key={p.id}
            onClick={() => onSelect(p.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group flex flex-row items-center gap-4 rounded-lg p-3 text-left sm:flex-col sm:gap-3 sm:text-center"
          >
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-md border-2 border-transparent text-4xl font-display transition group-hover:border-white sm:h-32 sm:w-32 sm:text-6xl" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 80% 45%), hsl(${p.hue} 70% 18%))` }}>
              {p.label[0]}
            </span>
            <span>
              <span className="block text-lg text-mute transition group-hover:text-white">{p.label}</span>
              <span className="block text-xs text-mute/70">{p.blurb}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
