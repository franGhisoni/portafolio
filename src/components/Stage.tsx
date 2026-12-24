import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Play } from '@phosphor-icons/react';
import { EMAIL, SCENES, type Project } from '../content';
import { clamp01, EASE_IN, EASE_OUT, easeInOut, SLOW } from '../motion';
import { useTour } from '../tour';
import { Wordmark } from './Wordmark';

const N = SCENES.length;

/** Each scene rests for the first and last quarter of its scroll and changes in between. */
const change = (t: number) => easeInOut(clamp01((t - 0.22) / 0.56));

const IMG_SIZES = '(max-width: 899px) 100vw, 60vw';
const srcSet = (id: string) => `/work/${id}-720.webp 720w, /work/${id}.webp 1440w`;

function Media({ p, near, active, eager }: { p: Project; near: boolean; active: boolean; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) v.play().catch(() => {});
    else v.pause();
  }, [active, near]);

  return (
    <>
      <img
        src={`/work/${p.id}.webp`}
        srcSet={srcSet(p.id)}
        sizes={IMG_SIZES}
        width={1440}
        height={900}
        alt={p.alt}
        loading={eager || near ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      {p.video && near && (
        <video
          ref={ref}
          src={`/work/${p.id}.mp4`}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          data-on={rolling}
          onPlaying={() => setRolling(true)}
        />
      )}
    </>
  );
}

/** One picture inside the screen. It wipes up over the previous one, which drifts away underneath. */
function Layer({ i, pos, active }: { i: number; pos: MotionValue<number>; active: number }) {
  const enter = useTransform(pos, (v) => (i === 0 ? 1 : change(v - i)));
  const leave = useTransform(pos, (v) => (i === N - 1 ? 0 : change(v - i - 1)));
  const clip = useTransform(enter, (t) => `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`);
  const y = useTransform(() => `${((1 - enter.get()) * 22 - leave.get() * 14).toFixed(3)}%`);
  const scale = useTransform(() => 1 + (1 - enter.get()) * 0.1);
  const visibility = useTransform((): 'visible' | 'hidden' => (enter.get() <= 0 || leave.get() >= 1 ? 'hidden' : 'visible'));
  const shade = useTransform(leave, [0, 1], [0, 0.45]);
  return (
    <motion.div className="layer" style={{ clipPath: clip, visibility, zIndex: i }}>
      <motion.div className="layer-in" style={{ y, scale }}>
        <Media p={SCENES[i]} near={Math.abs(active - i) <= 1} active={active === i} eager={i === 0} />
      </motion.div>
      <motion.div className="layer-shade" style={{ opacity: shade }} />
    </motion.div>
  );
}

const lines = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  gone: { transition: { staggerChildren: 0.03 } },
};
const line = {
  hidden: { y: '105%' },
  shown: { y: 0, transition: { duration: 0.85, ease: EASE_OUT } },
  gone: { y: '-105%', transition: { duration: 0.32, ease: EASE_IN } },
};
const soft = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
  gone: { opacity: 0, y: -10, transition: { duration: 0.24, ease: EASE_IN } },
};

function Caption({ p }: { p: Project }) {
  return (
    <motion.div className="caption" variants={lines} initial="hidden" animate="shown" exit="gone">
      <h3 className="caption-title">
        <span className="mask"><motion.span variants={line}>{p.title}</motion.span></span>
      </h3>
      <motion.p className="caption-kind" variants={soft}>{p.kind}</motion.p>
      <motion.p className="caption-line" variants={soft}>{p.line}</motion.p>
      <motion.p className="caption-stack" variants={soft}>{p.stack}</motion.p>
      {p.link && (
        <motion.p variants={soft}>
          <a className="link" href={p.link.href} target="_blank" rel="noreferrer">
            <span>{p.link.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </motion.p>
      )}
    </motion.div>
  );
}

function Tick({ i, pos, active, onPick }: { i: number; pos: MotionValue<number>; active: boolean; onPick: () => void }) {
  const fill = useTransform(pos, (v) => clamp01(v - i));
  return (
    <button type="button" className="tick" data-active={active} onClick={onPick} aria-label={`Go to ${SCENES[i].title}`} aria-current={active}>
      <span className="tick-name">{SCENES[i].title}</span>
      <span className="tick-bar"><motion.span style={{ scaleX: fill }} /></span>
    </button>
  );
}

function HeroCopy() {
  const { toggle } = useTour();
  const reduce = useReducedMotion();
  const words = ['I design and ship', 'AI products that run', 'in production.'];
  return (
    <>
      <h1 className="hero-title">
        <span className="sr-only">Francisco Ghisoni. I design and ship AI products that run in production.</span>
        {words.map((w, i) => (
          <span className="mask" key={w} aria-hidden="true">
            <motion.span
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: SLOW, delay: 0.35 + i * 0.08, ease: EASE_OUT }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75, ease: EASE_OUT }}
      >
        <p className="hero-sub">
          I'm Francisco, an AI Product Engineer. I build agents, interfaces and the backends that hold them up.
        </p>
        <div className="hero-cta">
          {reduce ? (
            <a className="btn btn-main" href="#projects">See the work</a>
          ) : (
            <button type="button" className="btn btn-main" onClick={toggle}>
              <Play size={16} weight="fill" aria-hidden="true" />
              Play the tour
            </button>
          )}
          <a className="btn btn-quiet" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </motion.div>
    </>
  );
}

/** Places the shared screen: over the hero slot at 0, exactly on the scene slot at 1. */
function useScreen(pos: MotionValue<number>, stage: RefObject<HTMLElement>, from: RefObject<HTMLElement>, to: RefObject<HTMLElement>) {
  const delta = useRef({ x: 0, y: 0, s: 1 });
  const transform = useMotionValue('none');

  const place = useCallback(() => {
    const t = 1 - change(clamp01(pos.get()));
    const d = delta.current;
    // A shallow arc instead of a straight diagonal.
    const y = d.y * t - Math.sin(Math.PI * t) * 18;
    transform.set(`translate3d(${(d.x * t).toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(1 + (d.s - 1) * t).toFixed(5)})`);
  }, [pos, transform]);

  useLayoutEffect(() => {
    const read = () => {
      const a = from.current!.getBoundingClientRect();
      const b = to.current!.getBoundingClientRect();
      delta.current = { x: a.left - b.left, y: a.top - b.top, s: a.width / b.width };
      place();
    };
    read();
    const ro = new ResizeObserver(read);
    [stage, from, to].forEach((r) => ro.observe(r.current!));
    document.fonts.ready.then(read);
    return () => ro.disconnect();
  }, [from, place, stage, to]);

  useMotionValueEvent(pos, 'change', place);
  return transform;
}

function LiveStage() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heroSlot = useRef<HTMLDivElement>(null);
  const sceneSlot = useRef<HTMLDivElement>(null);
  const { goTo, playing } = useTour();
  const [scene, setScene] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
  /** 0 is the hero, 1 to N are the scenes. */
  const pos = useTransform(scrollYProgress, (v) => v * N);
  const transform = useScreen(pos, stage, heroSlot, sceneSlot);

  useMotionValueEvent(pos, 'change', (v) => {
    // The first caption waits until the screen has cleared its place.
    const next = v < 0.7 ? 0 : Math.max(1, Math.min(N, Math.floor(v + 0.5)));
    setScene((s) => (s === next ? s : next));
  });

  const goScene = useCallback((n: number, duration?: number) => {
    const el = wrap.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    goTo(Math.round(top + ((el.offsetHeight - stage.current!.offsetHeight) * n) / N), duration);
  }, [goTo]);

  // When a wheel gesture ends between two scenes, finish the move in the same direction.
  const playingRef = useRef(playing);
  playingRef.current = playing;
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let timer = 0;
    let dir = 0;
    let armed = false;
    const settle = () => {
      if (!armed || playingRef.current) return;
      const v = pos.get();
      if (v <= 0.001 || v >= N - 0.001) return;
      const rest = Math.abs(v - Math.round(v));
      if (rest < 0.004) return;
      armed = false;
      goScene(dir > 0 ? Math.ceil(v - 0.05) : Math.floor(v + 0.05), 0.95);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY) return;
      dir = Math.sign(e.deltaY);
      armed = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 190);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener('wheel', onWheel); };
  }, [goScene, pos]);

  const out = useTransform(pos, (v) => easeInOut(clamp01(v / 0.62)));
  const copyY = useTransform(out, [0, 1], ['0vh', '-18vh']);
  const copyOpacity = useTransform(out, [0, 0.75], [1, 0]);
  const copyEvents = useTransform(out, (v): 'auto' | 'none' => (v > 0.5 ? 'none' : 'auto'));
  const copyVisible = useTransform(out, (v): 'visible' | 'hidden' => (v >= 1 ? 'hidden' : 'visible'));
  const markY = useTransform(out, [0, 1], ['0%', '118%']);
  const railOpacity = useTransform(pos, [0.55, 0.95], [0, 1]);
  const railEvents = useTransform(pos, (v): 'auto' | 'none' => (v > 0.6 ? 'auto' : 'none'));
  const railVisible = useTransform(pos, (v): 'visible' | 'hidden' => (v > 0.55 ? 'visible' : 'hidden'));
  const active = Math.max(0, scene - 1);

  return (
    <section className="stage-wrap" ref={wrap} id="hero" style={{ '--n': N } as React.CSSProperties}>
      {Array.from({ length: N + 1 }, (_, i) => (
        <div key={i} className="stage-stop" data-stop id={i === 1 ? 'projects' : undefined} tabIndex={-1} style={{ '--i': i } as React.CSSProperties} />
      ))}
      <div className="stage" ref={stage}>
        <div className="glow" aria-hidden="true">
          {SCENES.map((p, i) => (
            <img key={p.id} src={`/work/${p.id}-glow.webp`} alt="" data-on={scene > 0 && active === i} />
          ))}
        </div>

        <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity, pointerEvents: copyEvents, visibility: copyVisible }}>
          <HeroCopy />
        </motion.div>
        <div className="hero-slot" ref={heroSlot} />
        <motion.div className="hero-mark" style={{ y: markY }}><Wordmark /></motion.div>

        <div className="scene-copy">
          <h2 className="sr-only">Selected projects</h2>
          <AnimatePresence mode="wait" initial={false}>
            {scene > 0 && <Caption key={SCENES[active].id} p={SCENES[active]} />}
          </AnimatePresence>
        </div>
        <div className="scene-slot" ref={sceneSlot}>
          <motion.div className="screen" style={{ transform }}>
            <div className="screen-in">
              {SCENES.map((p, i) => <Layer key={p.id} i={i} pos={pos} active={active} />)}
            </div>
          </motion.div>
        </div>

        <motion.nav className="rail" aria-label="Projects" style={{ opacity: railOpacity, pointerEvents: railEvents, visibility: railVisible }}>
          {SCENES.map((p, i) => (
            <Tick key={p.id} i={i} pos={pos} active={scene === i + 1} onPick={() => goScene(i + 1)} />
          ))}
        </motion.nav>
      </div>
    </section>
  );
}

/** Same content without scroll-linked movement: reduced motion and very low windows. */
function StillStage() {
  return (
    <>
      <section className="still-hero" id="hero" data-stop>
        <div className="hero-copy"><HeroCopy /></div>
        <img className="still-shot" src="/work/ticket.webp" srcSet={srcSet('ticket')} sizes={IMG_SIZES} width={1440} height={900} alt="" />
        <div className="hero-mark"><Wordmark /></div>
      </section>
      <section className="still-list" id="projects" tabIndex={-1}>
        <h2 className="sr-only">Selected projects</h2>
        {SCENES.map((p) => (
          <article className="still-item" key={p.id} data-stop>
            <img className="still-shot" src={`/work/${p.id}.webp`} srcSet={srcSet(p.id)} sizes={IMG_SIZES} width={1440} height={900} alt={p.alt} loading="lazy" />
            <div className="caption">
              <h3 className="caption-title">{p.title}</h3>
              <p className="caption-kind">{p.kind}</p>
              <p className="caption-line">{p.line}</p>
              <p className="caption-stack">{p.stack}</p>
              {p.link && <p><a className="link" href={p.link.href} target="_blank" rel="noreferrer"><span>{p.link.label}</span><ArrowUpRight size={18} aria-hidden="true" /></a></p>}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

const LOW = '(max-height: 479px)';
const watchLow = (fn: () => void) => {
  const q = window.matchMedia(LOW);
  q.addEventListener('change', fn);
  return () => q.removeEventListener('change', fn);
};

export function Stage() {
  const reduce = useReducedMotion();
  // A phone on its side has no room for a pinned scene, so it scrolls normally.
  const low = useSyncExternalStore(watchLow, () => window.matchMedia(LOW).matches);
  return reduce || low ? <StillStage /> : <LiveStage />;
}
