import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Cctv } from 'lucide-react';
import { AI_CCTV_PRODUCTS } from '../data/products';
import { VISION_IMAGES } from '../data/media';
import { Reveal } from './ScrollTheme';
import { CyberBackdrop } from './CyberBackdrop';

interface VisionShowcaseSectionProps {
  onAddProductToBrief: (productName: string) => void;
}

const SEVERITY_TONE = {
  Normal: 'bg-[#85efe3] text-[#1c3232]',
  Warning: 'bg-[#ffd029] text-[#1c3232]',
  Critical: 'bg-[#ff6b6b] text-white',
} as const;

const COUNT = AI_CCTV_PRODUCTS.length;
/** Milliseconds the ring takes to move on by one dashboard. */
const MS_PER_CARD = 3200;
/** How long a clicked dashboard stays in front, playing, before it rejoins the rotation. */
const HOLD_MS = 6000;

const mod = (n: number) => ((n % COUNT) + COUNT) % COUNT;
/** Signed, continuous distance from the front of the ring (-5.5 … 5.5 for eleven cards). */
const ringOffset = (d: number) => mod(d + COUNT / 2) - COUNT / 2;

interface Layout {
  firstStep: number; // % of a card's width from the centre to the first side card
  step: number; // % between the stacked side cards
  depth: number; // how far side cards sink back
  turn: number; // how far side cards turn away (deg)
}

function DashboardCard({
  index,
  pos,
  layout,
  playing,
  onPick,
}: {
  index: number;
  pos: MotionValue<number>;
  layout: Layout;
  playing: boolean;
  onPick: (i: number) => void;
}) {
  const p = AI_CCTV_PRODUCTS[index];
  const d = useTransform(pos, (v) => ringOffset(index - v));
  const x = useTransform(d, (v) => {
    const ad = Math.abs(v);
    const k = Math.min(ad, 1);
    return `${-50 + Math.sign(v) * (k * layout.firstStep + Math.max(ad - 1, 0) * layout.step)}%`;
  });
  const z = useTransform(d, (v) => {
    const ad = Math.abs(v);
    return -Math.min(ad, 1) * layout.depth - ad * 26;
  });
  const rotateY = useTransform(d, (v) => Math.sign(v) * Math.min(Math.abs(v), 1) * layout.turn);
  // Cards fade out at the very back of the ring, where they cross from one side to the other.
  const opacity = useTransform(d, (v) => Math.min(1, Math.max(0, (5.3 - Math.abs(v)) / 0.7)));
  const zIndex = useTransform(d, (v) => Math.round(100 - Math.abs(v) * 10));
  const shade = useTransform(d, (v) => Math.min(0.55, Math.abs(v) * 0.22));
  const frontness = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2.5));

  return (
    <motion.button
      type="button"
      aria-label={`Play ${p.dashboardName}`}
      onClick={() => onPick(index)}
      style={{ x, z, rotateY, opacity, zIndex, transformStyle: 'preserve-3d' }}
      className={`absolute left-1/2 top-1/2 aspect-[16/10] w-[80%] -translate-y-1/2 cursor-pointer overflow-hidden rounded-[18px] bg-[#122424] shadow-[0_30px_60px_rgba(0,0,0,0.45)] transition-[box-shadow] duration-500 sm:w-[58%] sm:rounded-[24px] lg:w-[52%] ${
        playing ? 'ring-2 ring-[#85efe3] shadow-[0_0_70px_rgba(133,239,227,0.35),0_30px_60px_rgba(0,0,0,0.5)]' : 'ring-1 ring-white/10'
      }`}
    >
      <motion.img
        src={VISION_IMAGES[p.id]}
        alt={`${p.name} dashboard example`}
        draggable={false}
        animate={{ scale: playing ? 1.08 : 1 }}
        transition={{ duration: playing ? HOLD_MS / 1000 : 0.6, ease: playing ? 'linear' : 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Side cards fall into shadow; the front card keeps a soft curved edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.28), transparent 10%, transparent 90%, rgba(0,0,0,0.28))' }}
      />
      <motion.span aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-[#0b1818]" />

      {/* Live telemetry fades in as a card reaches the front */}
      <motion.div aria-hidden="true" style={{ opacity: frontness }} className="pointer-events-none absolute inset-0 text-left">
        <div className="absolute inset-0 bg-gradient-to-t from-[#122424]/75 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex max-w-[calc(100%-110px)] items-center gap-2 rounded-full bg-[#122424]/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur sm:left-5 sm:top-5 sm:px-3.5 sm:py-2 sm:text-[12px]">
          <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-red-400" />
          <span className="truncate">
            {playing ? 'LIVE · ' : ''}
            {p.simulatedTelemetry.cameraId}
            <span className="hidden sm:inline"> · {p.simulatedTelemetry.zone}</span>
          </span>
        </div>
        <span className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[11px] font-medium sm:right-5 sm:top-5 sm:px-3.5 sm:py-2 sm:text-[12px] ${SEVERITY_TONE[p.severity]}`}>
          {p.severity}
        </span>
        <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-end justify-between gap-4 text-white sm:inset-x-7 sm:bottom-6">
          <div>
            <div className="text-[11px] font-medium text-white/65 sm:text-[13px]">{p.simulatedTelemetry.primaryMetricLabel}</div>
            <div className="text-[clamp(22px,3vw,44px)] font-medium leading-none tracking-[-0.03em]">{p.simulatedTelemetry.primaryMetricValue}</div>
          </div>
          <div className="hidden text-[13px] font-medium text-white/70 md:block">{p.simulatedTelemetry.statusText}</div>
        </div>
      </motion.div>

      {/* Playing: a detection scan sweeps the frame and a bar counts down to rejoining the ring */}
      <AnimatePresence>
        {playing && (
          <motion.div
            key="play"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0"
          >
            <motion.span
              className="absolute inset-x-0 h-[18%] bg-gradient-to-b from-transparent via-[#85efe3]/25 to-transparent"
              initial={{ top: '-18%' }}
              animate={{ top: '100%' }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            />
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
              <motion.span
                className="block h-full origin-left bg-[#85efe3]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
              />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function VisionShowcaseSection({ onAddProductToBrief }: VisionShowcaseSectionProps) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });

  // Side cards stack tighter on phones so the ring stays inside the screen.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const layout: Layout = narrow ? { firstStep: 54, step: 3, depth: 260, turn: 68 } : { firstStep: 72, step: 6.5, depth: 140, turn: 62 };

  // The ring's position, in cards. It drifts forward continuously; a clicked card holds it still for a while.
  const pos = useMotionValue(0);
  const [activeIdx, setActiveIdx] = useState(0);
  useMotionValueEvent(pos, 'change', (v) => {
    const a = mod(Math.round(v));
    setActiveIdx((cur) => (cur === a ? cur : a));
  });

  const [held, setHeld] = useState<number | null>(null);
  const dragging = useRef(false);
  const dragMoved = useRef(false);
  const settle = useRef<AnimationPlaybackControls | null>(null);
  const holdTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(holdTimer.current), []);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView || held !== null || dragging.current || settle.current) return;
    pos.set(pos.get() + Math.min(delta, 50) / MS_PER_CARD);
  });

  const glideTo = (target: number, then?: () => void) => {
    settle.current?.stop();
    settle.current = animate(pos, target, {
      type: 'spring',
      stiffness: 110,
      damping: 22,
      onComplete: () => {
        settle.current = null;
        then?.();
      },
    });
  };

  const pick = (i: number) => {
    if (dragMoved.current) return; // a drag, not a click
    window.clearTimeout(holdTimer.current);
    if (held === i) {
      setHeld(null); // clicking the playing card sends it straight back into the ring
      return;
    }
    setHeld(i);
    glideTo(pos.get() + ringOffset(i - pos.get()));
    holdTimer.current = window.setTimeout(() => setHeld(null), HOLD_MS);
  };

  const active = AI_CCTV_PRODUCTS[held ?? activeIdx];

  // Warm the cache so every card is ready before it turns to the front.
  useEffect(() => {
    Object.values(VISION_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section id="vision" data-bg="#1c3232" className="relative isolate overflow-x-clip py-24 text-white lg:py-36">
      <CyberBackdrop tone="dark" side="right" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-[74px]">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="text-[15px] font-medium text-[#85efe3]">AI Video Analytics</div>
            <h2 className="mt-3 text-[clamp(44px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.03em]">
              Existing cameras.
              <br />
              Smarter outcomes.
            </h2>
          </div>
          <p className="max-w-[470px] text-[17px] font-medium leading-[1.5] text-white/65 lg:justify-self-end">
            Eleven detection dashboards that run on compatible IP cameras and NVRs you already own — with alerts, event
            images and daily reports.
          </p>
        </Reveal>

        {/* A slowly turning ring of the eleven dashboards */}
        <div className="mt-16 lg:mt-20">
          <div className="text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`text-[clamp(26px,3vw,40px)] font-medium leading-[1.05] tracking-[-0.02em] ${held !== null ? 'text-[#85efe3]' : ''}`}
              >
                {active.dashboardName}
              </motion.div>
            </AnimatePresence>
            <div className="mt-2 inline-flex items-center gap-2 text-[13px] font-medium text-white/55">
              <Cctv className="h-4 w-4 text-[#85efe3]" />
              {active.number} of {String(COUNT).padStart(2, '0')} dashboards
            </div>
          </div>

          <motion.div
            ref={stageRef}
            onPanStart={() => {
              dragging.current = true;
              dragMoved.current = true;
              settle.current?.stop();
              settle.current = null;
              window.clearTimeout(holdTimer.current);
              setHeld(null);
            }}
            onPan={(_, info) => {
              const w = stageRef.current?.clientWidth ?? 1000;
              pos.set(pos.get() - info.delta.x / (w * 0.4));
            }}
            onPanEnd={(_, info) => {
              dragging.current = false;
              const w = stageRef.current?.clientWidth ?? 1000;
              glideTo(Math.round(pos.get() - info.velocity.x / (w * 1.2)));
              window.setTimeout(() => (dragMoved.current = false), 0);
            }}
            style={{ touchAction: 'pan-y' }}
            className="relative mt-8 aspect-[16/11] select-none [perspective:1400px] sm:aspect-[16/8.4] lg:mt-10 lg:aspect-[16/7.2]"
          >
            {AI_CCTV_PRODUCTS.map((p, i) => (
              <DashboardCard key={p.id} index={i} pos={pos} layout={layout} playing={held === i} onPick={pick} />
            ))}
          </motion.div>

          <p className="mt-6 text-center text-[13px] font-medium text-white/45 lg:mt-8">
            {held !== null ? 'Playing — rejoins the rotation in a moment' : 'Click any dashboard to play it'}
          </p>

          <div className="mx-auto mt-12 max-w-[1100px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid gap-8 md:grid-cols-[1fr_1fr]"
              >
                <div>
                  <h3 className="text-[28px] font-medium leading-[1.1] tracking-[-0.02em]">{active.name}</h3>
                  <p className="mt-3 text-[15px] font-medium leading-[1.55] text-white/65">{active.description}</p>
                  <p className="mt-2 text-[15px] font-medium text-white/45">Typical use: {active.typicalUse}</p>
                  <button
                    type="button"
                    onClick={() => onAddProductToBrief(active.dashboardName)}
                    className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#85efe3] px-5 py-3 text-[15px] font-medium text-[#1c3232] transition hover:bg-white"
                  >
                    Request a demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </button>
                </div>
                <ul className="border-t border-white/10">
                  {active.capabilities.map((c) => (
                    <li key={c} className="border-b border-white/10 py-3 text-[15px] font-medium text-white/80">
                      {c}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <p className="mt-6 text-[12px] font-medium text-white/40">{active.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
