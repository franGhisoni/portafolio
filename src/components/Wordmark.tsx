import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { clamp01, easeInOut } from '../motion';

const LETTERS = [...'GHISONI'];
const MIN = 62;
const MAX = 125;
const SAMPLES = [62, 74, 87, 100, 112, 125];
const REACH = 0.17;
/** Side bearings of G and I in em, cancelled so the ink itself touches both margins. */
const BEARING = [0.043, 0.062];

/**
 * The surname set edge to edge in a variable-width face. Letters near the
 * pointer widen and the rest give up exactly that space, so the line always
 * spans the full measure. Advances are sampled once; after that every frame is
 * arithmetic plus seven style writes, and the loop sleeps when nothing moves.
 */
export function Wordmark() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = box.current!;
    const spans = [...el.querySelectorAll<HTMLSpanElement>('.wm-l')];
    const frameEl = el.parentElement!;
    let table: number[][] = [];
    let width = 0;
    let height = 0;
    let fontSize = 0;
    /** Resting width. Short, wide windows get a wider and therefore lower word. */
    let neutral = 92;
    let raf = 0;
    let dead = false;
    let introStart = 0;
    let pointer = 0.5;
    let x = 0.5;
    let force = 0;
    let wanted = 0;

    const advance = (i: number, w: number) => {
      const row = table[i];
      let k = 0;
      while (k < SAMPLES.length - 2 && w > SAMPLES[k + 1]) k++;
      const t = (w - SAMPLES[k]) / (SAMPLES[k + 1] - SAMPLES[k]);
      return row[k] + (row[k + 1] - row[k]) * t;
    };
    const total = (ws: number[]) => ws.reduce((sum, w, i) => sum + advance(i, w), 0);

    const paint = (at: number, amount: number) => {
      // Letter centres at neutral width, as a fraction of the line.
      let run = 0;
      const all = total(LETTERS.map(() => neutral));
      const raw = LETTERS.map((_, i) => {
        const a = advance(i, neutral);
        const c = (run + a / 2) / all;
        run += a;
        return amount * 74 * Math.exp(-((c - at) ** 2) / (2 * REACH * REACH));
      });
      const goal = width / fontSize + BEARING[0] + BEARING[1];
      let lo = -40;
      let hi = MAX;
      let ws = raw;
      for (let k = 0; k < 16; k++) {
        const mid = (lo + hi) / 2;
        ws = raw.map((r) => Math.min(MAX, Math.max(MIN, mid + r)));
        if (total(ws) > goal) hi = mid;
        else lo = mid;
      }
      spans.forEach((s, i) => { s.style.fontStretch = `${ws[i].toFixed(2)}%`; });
    };

    const measure = () => {
      const probe = document.createElement('span');
      probe.className = 'wm-probe';
      el.appendChild(probe);
      table = LETTERS.map((l) => SAMPLES.map((w) => {
        probe.textContent = l;
        probe.style.fontStretch = `${w}%`;
        return probe.getBoundingClientRect().width / 200;
      }));
      probe.remove();
    };
    const fit = () => {
      width = frameEl.clientWidth;
      height = window.innerHeight;
      neutral = window.innerHeight / window.innerWidth < 0.57 ? 114 : 92;
      fontSize = width / (total(LETTERS.map(() => neutral)) - BEARING[0] - BEARING[1]);
      el.style.fontSize = `${fontSize}px`;
      paint(x, force);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!introStart) introStart = now;
      const t = (now - introStart) / 1700;
      if (t < 1) {
        // Entrance: one wave of width travels across the name and settles.
        const e = easeInOut(clamp01(t));
        paint(-0.15 + e * 1.3, Math.sin(Math.PI * clamp01(t)));
        raf = requestAnimationFrame(frame);
        return;
      }
      x += (pointer - x) * 0.12;
      force += (wanted - force) * 0.09;
      paint(x, force);
      if (Math.abs(pointer - x) > 0.0008 || Math.abs(wanted - force) > 0.002) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };

    const hero = el.closest('.stage') ?? el;
    const onMove = (e: Event) => {
      const p = e as PointerEvent;
      if (p.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight) return;
      pointer = clamp01((p.clientX - r.left) / r.width);
      const near = 1 - clamp01((r.top - p.clientY) / (window.innerHeight * 0.55));
      wanted = near;
      wake();
    };
    const onLeave = () => { wanted = 0; wake(); };

    const ro = new ResizeObserver(() => { if (table.length && (frameEl.clientWidth !== width || window.innerHeight !== height)) fit(); });
    document.fonts.load('800 200px "Archivo Variable"', 'GHISON').finally(() => {
      if (dead) return;
      measure();
      fit();
      el.dataset.ready = 'true';
      ro.observe(el.closest('.stage') ?? frameEl);
      if (reduce) return;
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
      wake();
    });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce]);

  return (
    <div className="wordmark" ref={box} aria-hidden="true">
      {LETTERS.map((l, i) => (
        <span className="wm-m" key={i}>
          <span className="wm-l" style={{ '--i': i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </div>
  );
}
