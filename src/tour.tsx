import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';
import { easeInOut } from './motion';

/** Milliseconds each stop stays on screen while the tour plays. */
export const DWELL = 5200;
const TRAVEL = 1.35;

interface Tour {
  playing: boolean;
  toggle: () => void;
  goTo: (y: number, duration?: number) => void;
  /** Bumps on every stop, so the play button can restart its ring. */
  beat: number;
  /** How long the current stop lasts, in milliseconds. */
  dwell: number;
}

const TourContext = createContext<Tour>({ playing: false, toggle: () => {}, goTo: () => {}, beat: 0, dwell: DWELL });
export const useTour = () => useContext(TourContext);

/** Every place the presentation can rest: the scenes, then each section. */
/** A stop can ask for more time with data-dwell. */
function dwellAt(y: number): number {
  const el = [...document.querySelectorAll<HTMLElement>('[data-dwell]')].find((s) => Math.abs(s.getBoundingClientRect().top + window.scrollY - y) < 4);
  return el ? Number(el.dataset.dwell) : DWELL;
}

function readStops(): number[] {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const stops = [...document.querySelectorAll<HTMLElement>('[data-stop]')].map((el) =>
    Math.min(max, Math.round(el.getBoundingClientRect().top + y)),
  );
  return [...new Set(stops)].sort((a, b) => a - b);
}

export function TourProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const [dwell, setDwell] = useState(DWELL);
  /** Where the last keyboard or tour move is heading, so quick key presses add up. */
  const target = useRef<number | null>(null);

  const goTo = useCallback((y: number, duration = TRAVEL) => {
    target.current = y;
    const done = () => { if (target.current === y) target.current = null; };
    if (lenis.current) lenis.current.scrollTo(y, { duration, easing: easeInOut, force: true, onComplete: done });
    else { window.scrollTo(0, y); done(); }
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    const from = target.current ?? window.scrollY;
    const stops = readStops();
    const next = dir > 0 ? stops.find((s) => s > from + 8) : stops.reverse().find((s) => s < from - 8);
    if (next === undefined) return false;
    goTo(next);
    return true;
  }, [goTo]);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ lerp: 0.115, autoRaf: true });
    lenis.current = instance;
    return () => { instance.destroy(); lenis.current = null; };
  }, [reduce]);

  // In-page links travel with the same curve as everything else.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      const el = document.getElementById(a.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      setPlaying(false);
      history.replaceState(null, '', a.hash);
      goTo(Math.round(el.getBoundingClientRect().top + window.scrollY));
      el.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') setPlaying(false);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setPlaying(false);
        step(e.key === 'ArrowRight' ? 1 : -1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  useEffect(() => {
    if (!playing) return;
    // Playing from the last stop starts over.
    if (!step(1)) goTo(0, 2);
    let id = 0;
    const rest = () => {
      const ms = dwellAt(target.current ?? window.scrollY);
      setDwell(ms);
      setBeat((b) => b + 1);
      id = window.setTimeout(() => { if (step(1)) rest(); else setPlaying(false); }, ms);
    };
    rest();
    // Any real input hands control back to the visitor.
    const stop = () => setPlaying(false);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchmove', stop, { passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
    };
  }, [playing, step, goTo]);

  const toggle = useCallback(() => setPlaying((p) => !p), []);
  const value = useMemo(() => ({ playing, toggle, goTo, beat, dwell }), [playing, toggle, goTo, beat, dwell]);
  return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}
