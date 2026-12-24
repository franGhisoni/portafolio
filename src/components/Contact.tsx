import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { Check } from '@phosphor-icons/react/dist/csr/Check';
import { Copy } from '@phosphor-icons/react/dist/csr/Copy';
import { EMAIL, GITHUB, LINKEDIN, SODIUM } from '../content';
import { EASE_OUT } from '../motion';
import { Rise, Title } from './Reveal';

export function Contact() {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState('done');
    } catch {
      setState('failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2200);
  };
  const label = { idle: 'Copy address', done: 'Copied', failed: 'Copy it by hand' }[state];

  return (
    <footer className="section contact" id="contact" data-stop tabIndex={-1}>
      <Title>Tell me what you need built.</Title>
      <Rise>
        <p className="contact-mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <div className="hero-cta">
          <a className="btn btn-main" href={`mailto:${EMAIL}`}>Email me</a>
          <button type="button" className="btn btn-quiet copy" onClick={copy}>
            {state === 'done' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span className="copy-label" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={state} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
                  {label}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </div>
        <ul className="foot">
          {[['GitHub', GITHUB], ['LinkedIn', LINKEDIN], ['Sodium, my studio', SODIUM]].map(([name, href]) => (
            <li key={name}>
              <a className="link" href={href} target="_blank" rel="noreferrer"><span>{name}</span><ArrowUpRight size={18} aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </Rise>
    </footer>
  );
}
