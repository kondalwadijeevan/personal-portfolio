import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotion } from '../hooks/useMedia';

export default function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('custom-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setActive(!!t?.closest('a, button, input, textarea, [data-cursor]'));
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      document.body.classList.remove('custom-cursor');
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-white" style={{ x, y, translateX: '-50%', translateY: '-50%' }} />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] rounded-full border border-white/70 mix-blend-difference"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: active ? 56 : 32, height: active ? 56 : 32, backgroundColor: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0)' }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
