import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { SKILLS } from '../content';
import { Title } from './Reveal';

const COUNT = SKILLS.reduce((n, g) => n + g.items.length, 0);

function Word({ children, at, progress }: { children: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + 0.12], [0.22, 1]);
  return <motion.span className="skill" style={{ opacity }}>{children}</motion.span>;
}

/** The list lights up in reading order, at the speed you scroll. */
export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.7'] });
  let n = 0;
  return (
    <section className="section" id="skills" data-stop tabIndex={-1}>
      <Title>What I work with</Title>
      <div className="skills" ref={ref}>
        {SKILLS.map((g) => (
          <div className="skill-group" key={g.name}>
            <h3 className="group-name">{g.name}</h3>
            <p>
              {g.items.map((s, i) => {
                const at = (n++ / COUNT) * 0.88;
                const text = i < g.items.length - 1 ? `${s}, ` : s;
                return reduce ? <span key={s}>{text}</span> : <Word key={s} at={at} progress={scrollYProgress}>{text}</Word>;
              })}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
