import { useRef } from 'react';
import { motion } from 'framer-motion';

/** Hanging pull cord on the neon frame; a downward tug (or Enter/Space) toggles Lights-Off. */
export function PullCord({ lightsOn, reduced, onPull }: { lightsOn: boolean; reduced: boolean; onPull: () => void }) {
  const dragged = useRef(false);
  return <div className="absolute z-[35] top-2 sm:top-4 left-[22%] flex flex-col items-center pointer-events-none">
    <motion.button type="button" aria-label={lightsOn ? 'Pull cord: lights off' : 'Pull cord: lights on'} aria-pressed={!lightsOn}
      className="archive-cord pointer-events-auto flex flex-col items-center touch-none px-2"
      drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} dragSnapToOrigin
      whileHover={reduced ? undefined : { rotate: [0, 4, -3, 0], transition: { duration: 0.8 } }}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={(_, info) => { if (info.offset.y > 30) onPull(); setTimeout(() => { dragged.current = false; }, 0); }}
      onClick={() => { if (!dragged.current) onPull(); }}>
      <span className="archive-cord-line h-16 sm:h-20" />
      <span className="archive-cord-knob" />
    </motion.button>
  </div>;
}
