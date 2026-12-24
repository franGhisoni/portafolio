import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { List } from '@phosphor-icons/react/dist/csr/List';
import { Moon } from '@phosphor-icons/react/dist/csr/Moon';
import { Pause } from '@phosphor-icons/react/dist/csr/Pause';
import { Play } from '@phosphor-icons/react/dist/csr/Play';
import { Sun } from '@phosphor-icons/react/dist/csr/Sun';
import { X } from '@phosphor-icons/react/dist/csr/X';
import { EASE_OUT } from '../motion';
import { useTour } from '../tour';

const LINKS = [
  ['projects', 'Projects'],
  ['clients', 'Clients'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
] as const;

/** Which section crosses the middle of the screen. */
function useCurrent() {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const areas: Array<[string, Element | null]> = [
      ['', document.getElementById('hero')],
      ['projects', document.getElementById('more')],
      ...LINKS.slice(1).map(([id]) => [id, document.getElementById(id)] as [string, Element | null]),
      ['', document.getElementById('contact')],
    ];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setCurrent(areas.find(([, el]) => el === e.target)?.[0] ?? '');
      }
    }, { rootMargin: '-50% 0px -50% 0px' });
    areas.forEach(([, el]) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return current;
}

function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);

  const flip = () => {
    const next = !dark;
    const apply = () => {
      flushSync(() => setDark(next));
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
      document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = next ? '#101314' : '#e8eaea';
      try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* private mode */ }
    };
    if (reduce || !document.startViewTransition) { apply(); return; }
    // The new theme opens as a circle from the button itself.
    const r = ref.current!.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  };

  return (
    <button type="button" ref={ref} className="icon-btn" onClick={flip} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? 'sun' : 'moon'}
          initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function TourButton() {
  const { playing, toggle, beat, dwell } = useTour();
  return (
    <button type="button" className="tour-btn" data-playing={playing} onClick={toggle} aria-label={playing ? 'Pause the tour' : 'Play the tour'}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        {playing && <circle key={beat} cx="20" cy="20" r="18.5" pathLength="1" style={{ animationDuration: `${dwell}ms` }} />}
      </svg>
      {playing ? <Pause size={16} weight="fill" /> : <Play size={16} weight="fill" />}
    </button>
  );
}

export function Header() {
  const current = useCurrent();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="head" data-open={open}>
      <a href="#hero" className="logo" aria-label="Francisco Ghisoni, back to top" onClick={() => setOpen(false)}>FG.</a>
      <nav className="head-nav" aria-label="Sections">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
            {label}
            {current === id && <motion.span className="head-mark" layoutId="head-mark" transition={{ duration: 0.45, ease: EASE_OUT }} />}
          </a>
        ))}
      </nav>
      <div className="head-tools">
        <ThemeButton />
        {!reduce && <TourButton />}
        <button type="button" ref={menuBtn} className="icon-btn menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
          >
            {LINKS.map(([id, label], i) => (
              <span className="mask" key={id}>
                <motion.a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.6, delay: 0.08 + i * 0.05, ease: EASE_OUT }}
                >
                  {label}
                </motion.a>
              </span>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
