import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CLIENTS } from '../content';
import { EASE_OUT } from '../motion';
import { Rise, Title } from './Reveal';

/** Logos only. Pointing at one explains, in a shared line, what was built for it. */
export function Clients() {
  const [on, setOn] = useState<number | null>(null);
  const client = on === null ? null : CLIENTS[on];
  return (
    <section className="section" id="clients" data-stop tabIndex={-1}>
      <Title>Trusted by</Title>
      <Rise>
        <ul className="logos" data-focus={on !== null} onPointerLeave={() => setOn(null)}>
          {CLIENTS.map((c, i) => {
            const mark = (
              <span
                className="logo-mark"
                role="img"
                aria-label={c.name}
                style={{ '--src': `url(/clients/${c.logo})`, '--ratio': c.ratio, '--k': c.scale } as React.CSSProperties}
              />
            );
            const on_ = { onPointerEnter: () => setOn(i), onFocus: () => setOn(i), onBlur: () => setOn(null) };
            return (
              <li key={c.name} data-on={on === i}>
                {c.link
                  ? <a href={c.link} target="_blank" rel="noreferrer" {...on_}>{mark}</a>
                  : <span className="logo-cell" {...on_}>{mark}</span>}
                <span className="logo-role">{c.role}</span>
              </li>
            );
          })}
        </ul>
        <p className="logo-note" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={client?.name ?? 'all'}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {client ? client.role : 'Wineries, agencies, insurers and builders, in Argentina and the United States.'}
            </motion.span>
          </AnimatePresence>
        </p>
      </Rise>
    </section>
  );
}
