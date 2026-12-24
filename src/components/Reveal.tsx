import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, SLOW } from '../motion';

const view = { once: true, amount: 0.4 } as const;

/** Section titles rise from behind their own baseline. The observed box never moves, only its content. */
export function Title({ children }: { children: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.h2 className="title" initial={reduce ? 'in' : 'out'} whileInView="in" viewport={view}>
      <span className="mask">
        <motion.span variants={{ out: { y: '105%' }, in: { y: 0 } }} transition={{ duration: SLOW, ease: EASE_OUT }}>
          {children}
        </motion.span>
      </span>
    </motion.h2>
  );
}

export function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
