import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { PRACTICE_AREAS } from '../data/services';
import { PRACTICE_IMAGES, SERVICE_IMAGES } from '../data/media';

/** How long a picked card stays lifted and glowing before it slides back into the deck. */
const HIGHLIGHT_MS = 2000;

interface DeckCard {
  key: string;
  service: string;
  areaId: string;
  areaNumber: string;
  areaTitle: string;
}

/**
 * The 24 services as a fanned 3D deck of glass cards. The deck tilts towards the cursor and the card under
 * it lifts; picking a card pops it out with a teal edge glow for two seconds, then it returns to its place.
 */
export function ExpertiseDeck() {
  const cards = useMemo<DeckCard[]>(
    () =>
      PRACTICE_AREAS.flatMap((a) =>
        a.serviceNames.map((s) => ({ key: `${a.id}-${s}`, service: s, areaId: a.id, areaNumber: a.number, areaTitle: a.title })),
      ),
    [],
  );
  const n = cards.length;
  const reduce = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageW, setStageW] = useState(1200);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStageW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const narrow = stageW < 640;

  // Deck tilt follows the cursor (springy, no re-render).
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rx = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const ry = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const [focus, setFocus] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const spread = narrow ? 0.74 : 0.84; // share of the stage width the deck spans
  const leftOf = (i: number) => 0.5 + (i / (n - 1) - 0.5) * spread;

  const onMove = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const fx = (clientX - r.left) / r.width;
    const fy = (clientY - r.top) / r.height;
    if (!reduce) {
      tiltY.set((fx - 0.5) * 22);
      tiltX.set(-(fy - 0.5) * 12);
    }
    const i = Math.round(((fx - 0.5) / spread + 0.5) * (n - 1));
    setFocus(i < 0 || i >= n ? null : i);
  };

  const pick = (i: number) => {
    window.clearTimeout(timer.current);
    setPicked(i);
    timer.current = window.setTimeout(() => setPicked(null), HIGHLIGHT_MS);
  };

  const shown = picked ?? focus;
  const caption = shown != null ? cards[shown] : null;

  return (
    <div className="mt-14 lg:mt-16">
      <div
        ref={stageRef}
        onPointerMove={(e) => e.pointerType !== 'touch' && onMove(e.clientX, e.clientY)}
        onPointerLeave={() => {
          setFocus(null);
          tiltX.set(0);
          tiltY.set(0);
        }}
        style={{ touchAction: 'pan-y' }}
        className="relative h-[280px] select-none [perspective:1600px] sm:h-[400px] lg:h-[460px]"
      >
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="absolute inset-0">
          {cards.map((c, i) => {
            const t = i / (n - 1);
            const isPicked = picked === i;
            const lift = picked == null && focus != null ? Math.max(0, 1 - Math.abs(i - focus) / 2.5) : 0;
            // A sweeping arc from lower left to upper right, like a fanned deck.
            const arcY = (0.5 - t) * (narrow ? 70 : 150) - Math.sin(t * Math.PI) * (narrow ? 26 : 60) + (narrow ? 14 : 34);
            const centreX = (0.5 - leftOf(i)) * stageW;
            const showLabel = isPicked || (picked == null && focus === i) || (focus == null && picked == null && i === n - 1);
            return (
              <motion.button
                key={c.key}
                type="button"
                aria-label={`${c.service}, ${c.areaTitle}`}
                onClick={() => pick(i)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setFocus(i)}
                onBlur={() => setFocus(null)}
                initial={false}
                animate={
                  isPicked
                    ? { x: centreX, y: narrow ? -20 : -40, z: narrow ? 160 : 260, rotateY: 0, rotateX: 0, rotateZ: 0, scale: narrow ? 1.25 : 1.2 }
                    : {
                        x: 0,
                        y: arcY - lift * (narrow ? 22 : 46),
                        z: lift * (narrow ? 30 : 70) + i * 2,
                        rotateY: -26,
                        rotateX: 10,
                        rotateZ: (t - 0.5) * 26 * (1 - lift * 0.6),
                        scale: 1,
                      }
                }
                transition={{ type: 'spring', stiffness: isPicked ? 220 : 260, damping: isPicked ? 22 : 28 }}
                style={{ left: `${leftOf(i) * 100}%`, zIndex: isPicked ? 100 : i, transformStyle: 'preserve-3d' }}
                className="absolute top-1/2 -ml-[60px] -mt-[81px] h-[162px] w-[120px] cursor-pointer outline-none sm:-ml-[80px] sm:-mt-[108px] sm:h-[216px] sm:w-[160px] lg:-ml-[96px] lg:-mt-[130px] lg:h-[260px] lg:w-[192px]"
              >
                <span
                  className={`relative block h-full w-full overflow-hidden rounded-[14px] bg-[#0e1f1f] text-left transition-[box-shadow] duration-500 sm:rounded-[18px] ${
                    isPicked
                      ? 'shadow-[0_0_0_2px_#85efe3,0_0_60px_rgba(133,239,227,0.55),0_40px_80px_rgba(0,0,0,0.6)]'
                      : 'shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_24px_50px_rgba(0,0,0,0.5)]'
                  }`}
                >
                  <img
                    src={SERVICE_IMAGES[c.service] ?? PRACTICE_IMAGES[c.areaId]}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-x-0 top-0 h-[62%] w-full object-cover"
                  />
                  <span className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-transparent via-transparent to-[#0e1f1f]" />
                  {/* glass sheen */}
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18)_0%,transparent_32%,transparent_70%,rgba(133,239,227,0.10)_100%)]" />
                  <span className="absolute left-2 top-2 rounded-full bg-black/45 px-1.5 py-0.5 text-[9px] font-semibold text-[#85efe3] backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:text-[10px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`absolute inset-x-2.5 bottom-2.5 transition-opacity duration-300 sm:inset-x-3.5 sm:bottom-3.5 ${showLabel ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#85efe3] sm:text-[10px]">
                      {c.areaNumber} · SHM
                    </span>
                    <span className="mt-1 block text-[12px] font-medium leading-[1.15] text-white sm:text-[15px] lg:text-[16px]">{c.service}</span>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div aria-live="polite" className="mt-4 flex h-14 flex-col items-center justify-start text-center">
        <AnimatePresence mode="wait" initial={false}>
          {caption ? (
            <motion.div
              key={caption.key + (picked != null ? '-picked' : '')}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <div className={`text-[20px] font-medium tracking-[-0.01em] sm:text-[24px] ${picked != null ? 'text-[#85efe3]' : 'text-white'}`}>
                {caption.service}
              </div>
              <div className="text-[13px] font-medium text-white/55">
                {caption.areaNumber} · {caption.areaTitle}
              </div>
            </motion.div>
          ) : (
            <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[14px] font-medium text-white/45">
              {narrow ? 'Tap a card to see the service' : 'Move across the deck and pick a service'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
