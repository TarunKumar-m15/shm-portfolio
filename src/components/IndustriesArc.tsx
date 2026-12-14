import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/company';
import { INDUSTRY_IMAGES } from '../data/media';

/** One colour wash per industry card, laid over its photo (top colour fading into a deep base). */
const WASHES: [string, string][] = [
  ['#18b4a2', '#0b1818'],
  ['#3a6df0', '#0d1230'],
  ['#ff7a1a', '#2a0b05'],
  ['#e0245e', '#2a0612'],
  ['#ffd84a', '#2b2105'],
  ['#1fbf55', '#062213'],
  ['#b488f1', '#1b0f2e'],
  ['#ff5a4e', '#2c0807'],
  ['#2bb3e8', '#05202c'],
  ['#85efe3', '#0d2626'],
];

/**
 * Industries we serve as a fan of tall cards on an arc. Arrows, a swipe or a click on a card turn the
 * fan so that card stands upright in the middle.
 */
export function IndustriesArc() {
  const n = INDUSTRIES_SERVED.length;
  const [active, setActive] = useState(Math.floor(n / 2) - 1);
  const reduce = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = narrow ? 13 : 9; // degrees between neighbouring cards
  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  // Swipe to turn the fan.
  const startX = useRef<number | null>(null);

  return (
    <div className="mt-28">
      <div className="flex items-end justify-between gap-6">
        <h3 className="text-[clamp(32px,3vw,44px)] font-medium tracking-[-0.025em] text-white">Industries we serve</h3>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(active + d)}
              disabled={d < 0 ? active === 0 : active === n - 1}
              aria-label={d < 0 ? 'Previous industry' : 'Next industry'}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.08] text-white ring-1 ring-inset ring-white/15 transition hover:bg-[#85efe3] hover:text-[#1c3232] disabled:opacity-30 disabled:hover:bg-white/[0.08] disabled:hover:text-white"
            >
              {d < 0 ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative mt-6 h-[420px] touch-pan-y select-none overflow-hidden sm:h-[520px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
      >
        {/* The arc's floor glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-[50%] bg-[#18b4a2]/15 blur-[70px]"
        />

        <ul aria-label="Industries we serve">
          {INDUSTRIES_SERVED.map((ind, i) => {
            const d = i - active;
            const [top, base] = WASHES[i % WASHES.length];
            const isActive = d === 0;
            const hidden = Math.abs(d) > (narrow ? 2 : 5);
            return (
              <motion.li
                key={ind.name}
                initial={false}
                animate={{
                  rotate: d * step,
                  y: isActive ? -18 : 0,
                  scale: isActive ? 1.04 : 1,
                  opacity: hidden ? 0 : 1 - Math.abs(d) * 0.07,
                }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 22 }}
                style={{ zIndex: 50 - Math.abs(d), transformOrigin: '50% 240%' }}
                className="absolute left-1/2 top-[64px] -ml-[78px] h-[250px] w-[156px] sm:top-[60px] sm:-ml-[105px] sm:h-[340px] sm:w-[210px]"
              >
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${ind.name}: ${ind.tag}`}
                  aria-current={isActive || undefined}
                  tabIndex={hidden ? -1 : 0}
                  className={`group relative block h-full w-full overflow-hidden rounded-[22px] text-left text-white shadow-[0_30px_60px_rgba(0,0,0,0.45)] ring-1 ring-inset transition-[box-shadow] duration-500 ${
                    isActive ? 'ring-white/40 shadow-[0_30px_80px_rgba(24,180,162,0.35)]' : 'ring-white/10'
                  }`}
                >
                  {INDUSTRY_IMAGES[ind.name] && (
                    <img
                      src={INDUSTRY_IMAGES[ind.name]}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover grayscale-[35%]"
                    />
                  )}
                  {/* Colour wash, Swiss-gradient style */}
                  <span
                    className="absolute inset-0 mix-blend-multiply"
                    style={{ background: `linear-gradient(180deg, ${top} 0%, ${top}cc 38%, ${base} 100%)` }}
                  />
                  <span
                    className="absolute inset-0 opacity-70"
                    style={{ background: `linear-gradient(180deg, ${top}55 0%, transparent 45%, ${base}ee 100%)` }}
                  />

                  <span className="absolute left-4 top-3 text-[26px] font-medium tracking-[-0.03em] sm:left-5 sm:top-4 sm:text-[34px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {/* Name runs down the side, like the reference's spine labels */}
                  <span className="absolute right-3 top-4 origin-top-right translate-x-[-1.2em] rotate-90 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 sm:right-4 sm:text-[11px]">
                    {ind.name} ™
                  </span>

                  <span className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                    <span className="block text-[17px] font-medium leading-[1.1] tracking-[-0.01em] sm:text-[21px]">{ind.name}</span>
                    <span className="mt-1 block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-white/70 sm:text-[12px]">
                      {ind.tag}
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Position dots */}
      <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
        {INDUSTRIES_SERVED.map((ind, i) => (
          <span
            key={ind.name}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-[#85efe3]' : 'w-1.5 bg-white/25'}`}
          />
        ))}
      </div>
    </div>
  );
}
