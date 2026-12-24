import { useId, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { Plus } from '@phosphor-icons/react/dist/csr/Plus';
import { MORE, type Entry } from '../content';
import { EASE_OUT, STANDARD } from '../motion';
import { Rise, Title } from './Reveal';

function Row({ item, open, onToggle, onPeek }: { item: Entry; open: boolean; onToggle: () => void; onPeek: (img?: string) => void }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <li className="row" data-open={open} onPointerEnter={(e) => e.pointerType === 'mouse' && onPeek(open ? undefined : item.img)}>
      <h4>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => { onToggle(); onPeek(open ? item.img : undefined); }}>
          <span className="row-title">{item.title}</span>
          <span className="row-line">{item.line}</span>
          <span className="row-plus"><Plus size={20} aria-hidden="true" /></span>
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="row-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
          >
            <div className="row-in">
              <div>
                {item.points.map((p) => <p key={p}>{p}</p>)}
                <p className="caption-stack">{item.stack}</p>
                {item.link && (
                  <p>
                    <a className="link" href={item.link} target="_blank" rel="noreferrer">
                      <span>Open {item.title}</span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </p>
                )}
              </div>
              {item.img && <img src={`/work/${item.img}-720.webp`} alt={`${item.title} screenshot`} width={720} height={450} loading="lazy" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function MoreWork() {
  const [open, setOpen] = useState<string[]>([]);
  const [peek, setPeek] = useState<string>();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 28, mass: 0.6 });

  return (
    <section className="section" id="more" data-stop tabIndex={-1}>
      <Title>More things I've built</Title>
      <div
        className="groups"
        onPointerMove={(e) => {
          mx.set(e.clientX);
          // Near the top the preview stays below the header.
          const top = Math.max(e.clientY, 320);
          my.set(top);
          if (!peek) { x.jump(e.clientX); y.jump(top); }
        }}
        onPointerLeave={() => setPeek(undefined)}
      >
        {MORE.map((g) => (
          <Rise className="group" key={g.group}>
            <h3 className="group-name">{g.group}</h3>
            <ul>
              {g.items.map((item) => (
                <Row key={item.title} item={item} open={open.includes(item.title)} onToggle={() => setOpen((o) => (o.includes(item.title) ? o.filter((t) => t !== item.title) : [...o, item.title]))} onPeek={setPeek} />
              ))}
            </ul>
          </Rise>
        ))}
      </div>
      {!reduce && (
        <motion.div className="peek" style={{ x, y }} aria-hidden="true">
          <AnimatePresence>
            {peek && (
              <motion.img
                key={peek}
                src={`/work/${peek}-720.webp`}
                alt=""
                initial={{ clipPath: 'inset(100% 0 0 0 round 10px)', scale: 1.08 }}
                animate={{ clipPath: 'inset(0% 0 0 0 round 10px)', scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: STANDARD, ease: EASE_OUT }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
