import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Building2, Cctv, CodeXml, Server, Zap, type LucideIcon } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/services';
import { PRACTICE_IMAGES } from '../data/media';

const LOGO_URL = 'https://shmtechnologies.com/logo-384.webp';

/** Short wheel label and icon for each practice area (full titles and summaries come from PRACTICE_AREAS). */
const WHEEL: Record<string, { label: string; icon: LucideIcon }> = {
  'software-web': { label: 'Software & Web', icon: CodeXml },
  'ai-automation': { label: 'AI & Automation', icon: BrainCircuit },
  'security-surveillance': { label: 'CCTV & Security', icon: Cctv },
  'cloud-networks': { label: 'Cloud & Networks', icon: Server },
  'wireless-power-safety': { label: 'Power & Safety', icon: Zap },
  'design-turnkey': { label: 'Turnkey Projects', icon: Building2 },
};

/** How long each practice stays lit before the wheel turns to the next. */
const STEP_MS = 2600;
const NEON = '#85efe3';

// Wheel geometry, in the SVG's 400 × 400 box.
const C = 200;
const ICON_R = 122;
const LABEL_R = 168;

/** A point on a circle; 0° is 12 o'clock and angles run clockwise. */
const at = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
};

/** An arc centred on `deg` for a label to follow. */
const labelArc = (deg: number) => {
  const a = at(LABEL_R, deg - 42);
  const b = at(LABEL_R, deg + 42);
  return `M ${a.x} ${a.y} A ${LABEL_R} ${LABEL_R} 0 0 1 ${b.x} ${b.y}`;
};

/**
 * The About visual: SHM's six practice areas on a slowly turning wheel around the logo, over a dark,
 * colour-lit tech backdrop. The practice that reaches 9 o'clock lights up and is described underneath.
 */
export function AboutServiceWheel() {
  const n = PRACTICE_AREAS.length;
  const step = 360 / n;
  const [k, setK] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (reduce || !inView) return;
    const t = window.setTimeout(() => setK((v) => v + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [k, reduce, inView]);

  const activeIndex = ((k % n) + n) % n;
  const area = PRACTICE_AREAS[activeIndex];
  // The wheel never spins back: it keeps turning one step further each time.
  const rotation = 270 - k * step;

  return (
    <div
      ref={ref}
      className="relative isolate aspect-[3/4.4] w-full overflow-hidden rounded-[30px] bg-[#05090a] text-white sm:aspect-[4/5] lg:aspect-[640/820]"
    >
      {/* Backdrop: the lit practice's photo, dark and moody */}
      <AnimatePresence initial={false}>
        <motion.img
          key={area.id}
          src={PRACTICE_IMAGES[area.id]}
          alt=""
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 0.32, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* RGB light pools drifting like gaming-gear lighting */}
      <motion.span
        aria-hidden="true"
        animate={reduce ? undefined : { x: ['-10%', '12%', '-10%'], y: ['0%', '-8%', '0%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[8%] top-[55%] h-[45%] w-[60%] rounded-full bg-[#ff2d6f]/25 blur-[80px]"
      />
      <motion.span
        aria-hidden="true"
        animate={reduce ? undefined : { x: ['8%', '-12%', '8%'], y: ['0%', '10%', '0%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[0%] top-[18%] h-[45%] w-[55%] rounded-full bg-[#2b6dff]/25 blur-[80px]"
      />
      <span aria-hidden="true" className="absolute left-1/2 top-[40%] h-[40%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#18b4a2]/20 blur-[70px]" />
      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_40%,transparent_0%,rgba(5,9,10,0.55)_65%,#05090a_100%)]" />

      {/* Top strip */}
      <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60 sm:inset-x-8 sm:top-8 sm:text-[11px]">
        <span>What we do</span>
        <span className="tabular-nums">
          {area.number} / {String(n).padStart(2, '0')}
        </span>
      </div>

      {/* The wheel */}
      <div className="absolute left-1/2 top-[34%] w-[84%] -translate-x-1/2 -translate-y-1/2 sm:top-[40%] sm:w-[90%]">
        <motion.svg
          viewBox="0 0 400 400"
          className="block h-auto w-full overflow-visible"
          initial={false}
          animate={{ rotate: rotation }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 40, damping: 14 }}
          aria-hidden="true"
        >
          <defs>
            {PRACTICE_AREAS.map((p, i) => (
              <path key={p.id} id={`about-wheel-arc-${p.id}`} d={labelArc(i * step)} fill="none" />
            ))}
            <filter id="about-wheel-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Faint guide rings */}
          <circle cx={C} cy={C} r={ICON_R} fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 6" />
          <circle cx={C} cy={C} r={LABEL_R + 18} fill="none" stroke="rgba(255,255,255,0.05)" />

          {PRACTICE_AREAS.map((p, i) => {
            const { label, icon: Icon } = WHEEL[p.id];
            const on = i === activeIndex;
            const pos = at(ICON_R, i * step);
            const colour = on ? NEON : 'rgba(255,255,255,0.82)';
            return (
              <g key={p.id} filter={on ? 'url(#about-wheel-glow)' : undefined}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={on ? 25 : 21}
                  fill={on ? 'rgba(133,239,227,0.12)' : 'rgba(255,255,255,0.04)'}
                  stroke={on ? NEON : 'rgba(255,255,255,0.18)'}
                  strokeWidth={on ? 1.6 : 1}
                  style={{ transition: 'all 0.5s ease' }}
                />
                {/* Icons turn with the wheel, like the reference's tilted glyphs */}
                <g transform={`rotate(${i * step} ${pos.x} ${pos.y})`}>
                  <Icon x={pos.x - 12} y={pos.y - 12} width={24} height={24} color={colour} strokeWidth={1.6} />
                </g>
                <text
                  fill={colour}
                  fontSize={on ? 14 : 12.5}
                  fontWeight={700}
                  letterSpacing="1.6"
                  style={{ textTransform: 'uppercase', transition: 'all 0.5s ease' }}
                >
                  <textPath href={`#about-wheel-arc-${p.id}`} startOffset="50%" textAnchor="middle">
                    {label}
                  </textPath>
                </text>
              </g>
            );
          })}
        </motion.svg>

        {/* Centre: the SHM badge, which stays still while the wheel turns */}
        <div className="absolute left-1/2 top-1/2 flex h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <motion.span
            aria-hidden="true"
            animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-[-14%] rounded-full bg-[#85efe3]/25 blur-xl"
          />
          <img
            src={LOGO_URL}
            alt="SHM Technologies"
            className="relative h-full w-full rounded-full object-cover shadow-[0_0_40px_rgba(133,239,227,0.35)] ring-2 ring-[#85efe3]/50"
          />
        </div>
      </div>

      {/* The lit practice, described */}
      <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={area.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: NEON }}>
              Practice {area.number}
            </div>
            <div className="mt-1.5 text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">{area.title}</div>
            <p className="mt-2 line-clamp-2 max-w-[460px] text-[14px] font-medium leading-[1.5] text-white/60 sm:text-[15px]">
              {area.summary}
            </p>
          </motion.div>
        </AnimatePresence>
        {/* Timer for the current practice */}
        <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.span
            key={k}
            className="block h-full rounded-full"
            style={{ background: NEON }}
            initial={{ width: reduce ? '100%' : '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: reduce ? 0 : STEP_MS / 1000, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  );
}
