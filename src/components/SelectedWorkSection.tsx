import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ENTERPRISE_PRODUCTS, type EnterpriseProduct } from '../data/products';
import { PRODUCT_IMAGES } from '../data/media';

interface SelectedWorkSectionProps {
  onAddProductToBrief: (productName: string) => void;
}

const SYSTEM_FLOWS: Record<string, { step: string; layer: string; detail: string }[]> = {
  'ai-smart-cctv-attendance': [
    { step: 'RTSP / ONVIF Camera Feed', layer: 'Edge Ingest', detail: 'Connects to existing compatible IP cameras and NVRs with zero hardware replacement.' },
    { step: 'Face Detection & Matching', layer: 'Python CV', detail: 'Detects arrivals and departures against enrolled workforce lists.' },
    { step: 'Attendance & Hours Engine', layer: 'PostgreSQL', detail: 'Logs arrival, break durations, and total working hours with photo proof.' },
    { step: 'Live Operator Console', layer: 'React 19', detail: 'Displays live presence, exception queues, and daily activity summaries.' },
  ],
  'shm-hrms': [
    { step: 'Biometric & Geo-Fence Check-in', layer: 'Flutter / Web', detail: 'Pairs camera face matching with verified GPS boundary check-ins.' },
    { step: 'Leave & Shift Policy Engine', layer: 'Node.js / TS', detail: 'Manages multi-shift rosters, leave balances, and automated approvals.' },
    { step: 'Payroll & Payslip Compiler', layer: 'MySQL / PG', detail: 'Automates salary cycles, statutory deductions, and digital payslips.' },
    { step: 'Workforce Admin Hub', layer: 'React 19', detail: 'Unified operations portal built for growing enterprises.' },
  ],
  'school-management-system': [
    { step: 'Student & Admissions Vault', layer: 'Next.js / TS', detail: 'Organizes admissions pipelines, academic histories, and guardian records.' },
    { step: 'Dynamic Timetable Allocator', layer: 'PHP 8.3 Core', detail: 'Balances faculty availability, classrooms, and lab schedules.' },
    { step: 'Fee Billing & Payment Gateway', layer: 'Payment APIs', detail: 'Automates term invoicing, reconciliation, and instant digital receipts.' },
    { step: 'Exams & Report Cards', layer: 'AWS Cloud', detail: 'Publishes verified grading sheets and institutional portals.' },
  ],
  'hospital-management-system': [
    { step: 'OPD & IPD Patient Flow', layer: 'React 19', detail: 'Coordinates outpatient queues, ward beds, and admissions seamlessly.' },
    { step: 'Clinical EMR / EHR Records', layer: 'Python / PG', detail: 'Maintains encrypted patient histories aligned to HIPAA standards.' },
    { step: 'Lab & Radiology Telemetry', layer: 'Redis Sync', detail: 'Streams diagnostic reports directly into clinician workflows.' },
    { step: 'Pharmacy & Inventory Control', layer: 'Audit Ledger', detail: 'Tracks batch expiries, dispensations, and automatic stock alerts.' },
  ],
};

const EASE = [0.16, 1, 0.3, 1] as const;

/** Each project's poster: two giant title words around its photo, in its own colour theme. */
interface PosterTheme {
  top: string;
  bottom: string;
  accent: string;
  base: string;
}
const POSTERS: Record<string, PosterTheme> = {
  'ai-smart-cctv-attendance': { top: 'Smart', bottom: 'Vision', accent: '#ff3b3b', base: '#1c0405' },
  'shm-hrms': { top: 'People', bottom: 'First', accent: '#3fe08a', base: '#03170c' },
  'school-management-system': { top: 'Learn', bottom: 'Smarter', accent: '#ffb547', base: '#1f1204' },
  'hospital-management-system': { top: 'Care', bottom: 'Flow', accent: '#38b8ff', base: '#031627' },
};

/** How long each poster stays in the middle before the carousel slides on. */
const AUTO_MS = 4200;
/** How long a clicked poster stays lifted and glowing. */
const HIGHLIGHT_MS = 2000;
/** Pause between a highlight ending and the carousel sliding on. */
const RESUME_MS = 700;

/** One project as a motion poster. The centre poster plays its title animation; the others wait, dimmed. */
function ProjectPoster({ suite, active }: { suite: EnterpriseProduct; active: boolean }) {
  const t = POSTERS[suite.id];
  const reduce = useReducedMotion();
  const words = { hidden: { opacity: 0 }, shown: { opacity: 1 } };

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[26px] ring-1 ring-inset ring-white/10"
      style={{ background: `radial-gradient(120% 80% at 50% 45%, ${t.accent}33 0%, ${t.base} 60%, #050707 100%)` }}
    >
      {/* Photo, tinted into the poster's colour */}
      {PRODUCT_IMAGES[suite.id] && (
        <motion.img
          src={PRODUCT_IMAGES[suite.id]}
          alt=""
          loading="lazy"
          draggable={false}
          initial={false}
          animate={{ scale: active && !reduce ? 1 : 1.12 }}
          transition={{ duration: 5, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover opacity-55 grayscale"
        />
      )}
      <span className="absolute inset-0 mix-blend-color" style={{ background: t.accent }} />
      <span
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, ${t.base}f2 0%, ${t.base}40 34%, ${t.base}30 60%, ${t.base}fa 100%)` }}
      />

      {/* Glowing ring behind the subject, like the poster's halo */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={active && !reduce ? { scale: [0.94, 1.02, 0.94], opacity: 1 } : { scale: 0.94, opacity: 0.5 }}
        transition={active && !reduce ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
        className="absolute left-1/2 top-[46%] aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
        style={{ borderColor: `${t.accent}cc`, boxShadow: `0 0 40px ${t.accent}66, inset 0 0 40px ${t.accent}40` }}
      />

      {/* Poster furniture */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:inset-x-6 sm:top-6">
        <span>
          {suite.number} · {suite.badge}
        </span>
        <span>SHM ®</span>
      </div>

      {/* Giant title words: the top one fades out like the reference, the bottom one glows */}
      <motion.div
        initial="hidden"
        animate={active ? 'shown' : 'hidden'}
        transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
        className="absolute inset-x-0 top-[13%] text-center"
      >
        <motion.span
          variants={{ hidden: { opacity: 0, y: -30 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.9, ease: EASE }}
          className="block bg-clip-text text-[clamp(52px,7vw,84px)] font-bold uppercase leading-[0.85] tracking-[-0.04em] text-transparent max-sm:text-[52px]"
          style={{ backgroundImage: `linear-gradient(180deg, #ffffff 0%, ${t.accent}aa 55%, transparent 100%)` }}
        >
          {t.top}
        </motion.span>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={active ? 'shown' : 'hidden'}
        className="absolute inset-x-0 bottom-[19%] text-center"
      >
        <motion.span
          variants={{ hidden: { opacity: 0, y: 34, letterSpacing: '0.04em' }, shown: { opacity: 1, y: 0, letterSpacing: '-0.04em' } }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="block text-[clamp(48px,6.4vw,78px)] font-bold uppercase leading-[0.85] max-sm:text-[46px]"
          style={{ color: t.accent, textShadow: `0 0 30px ${t.accent}99, 0 4px 0 ${t.base}` }}
        >
          {t.bottom}
        </motion.span>
        <motion.span
          variants={words}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80"
        >
          {suite.category}
        </motion.span>
      </motion.div>

      {/* Footer: project name and its key fact */}
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 border-t border-white/15 pt-3 sm:inset-x-6 sm:bottom-6">
        <span className="min-w-0 text-[13px] font-medium leading-[1.25] text-white sm:text-[14px]">{suite.name}</span>
        <span className="shrink-0 text-right">
          <span className="block text-[9px] font-semibold uppercase tracking-[0.16em]" style={{ color: t.accent }}>
            {suite.metricsLabel}
          </span>
          <span className="block text-[12px] font-medium text-white/85">{suite.metricsValue}</span>
        </span>
      </div>
    </div>
  );
}

/** The four projects as a carousel of motion posters: the middle one large and lit, its neighbours smaller and dimmed. */
function PosterCarousel({ onOpen }: { onOpen: (suite: EnterpriseProduct) => void }) {
  const n = ENTERPRISE_PRODUCTS.length;
  const [active, setActive] = useState(0);
  // A clicked poster is held in the middle, lifted and glowing, for HIGHLIGHT_MS; then the carousel moves on.
  const [highlightAt, setHighlightAt] = useState<number | null>(null);
  const resumeSoon = useRef(false);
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

  // End the highlight after 2 seconds.
  useEffect(() => {
    if (highlightAt === null) return;
    const timer = window.setTimeout(() => {
      resumeSoon.current = true;
      setHighlightAt(null);
    }, HIGHLIGHT_MS);
    return () => window.clearTimeout(timer);
  }, [highlightAt]);

  // Keep the posters moving; straight after a highlight the next slide comes quickly.
  useEffect(() => {
    if (highlightAt !== null || reduce) return;
    const delay = resumeSoon.current ? RESUME_MS : AUTO_MS;
    resumeSoon.current = false;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % n), delay);
    return () => window.clearTimeout(timer);
  }, [active, highlightAt, reduce, n]);

  const highlight = (i: number) => {
    setActive(i);
    setHighlightAt(Date.now());
  };
  const go = (dir: 1 | -1) => setActive((a) => (a + dir + n) % n);
  const startX = useRef<number | null>(null);
  const current = ENTERPRISE_PRODUCTS[active];
  const accent = POSTERS[current.id].accent;

  return (
    <div>
      <div className="flex justify-center">
        <span className="rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80 ring-1 ring-inset ring-white/40">
          Selected work
        </span>
      </div>

      <div
        ref={stageRef}
        className="relative mt-8 h-[440px] touch-pan-y select-none overflow-hidden sm:h-[600px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {/* Floor glow takes the colour of the poster in the middle */}
        <motion.span
          aria-hidden="true"
          animate={{ backgroundColor: accent }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute bottom-[-6%] left-1/2 h-[30%] w-[60%] -translate-x-1/2 rounded-[50%] opacity-25 blur-[70px]"
        />

        {ENTERPRISE_PRODUCTS.map((suite, i) => {
          // Shortest way round the loop, so posters slide in from the nearer side.
          let d = i - active;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const isActive = d === 0;
          const lifted = isActive && highlightAt !== null;
          const visible = Math.abs(d) <= 1;
          const gap = narrow ? 215 : 330;
          const glow = POSTERS[suite.id].accent;
          return (
            <motion.button
              key={suite.id}
              type="button"
              aria-label={`Highlight ${suite.name}`}
              aria-pressed={lifted}
              tabIndex={visible ? 0 : -1}
              onClick={() => highlight(i)}
              initial={false}
              animate={{
                x: d * gap,
                y: lifted ? -16 : 0,
                scale: lifted ? 1.06 : isActive ? 1 : 0.8,
                opacity: visible ? 1 : 0,
                filter: isActive ? 'brightness(1.08)' : 'brightness(0.45)',
                boxShadow: lifted
                  ? `0 0 0 2px ${glow}, 0 0 60px 6px ${glow}88, 0 40px 80px rgba(0,0,0,0.55)`
                  : `0 0 0 0px ${glow}00, 0 0 0px 0px ${glow}00, 0 40px 80px rgba(0,0,0,0.55)`,
              }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
              style={{ zIndex: 10 - Math.abs(d) }}
              className="absolute left-1/2 top-[4%] -ml-[130px] h-[380px] w-[260px] rounded-[26px] shadow-[0_40px_80px_rgba(0,0,0,0.55)] sm:-ml-[190px] sm:h-[540px] sm:w-[380px]"
            >
              <ProjectPoster suite={suite} active={isActive} />
            </motion.button>
          );
        })}
      </div>

      {/* Caption for the poster in the middle */}
      <div className="mt-6 flex flex-col items-center text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="max-w-[560px]"
          >
            <div className="text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.12em] text-white">{current.name}</div>
            <p className="mt-2 line-clamp-2 text-[15px] font-medium leading-[1.5] text-white/55">{current.tagline}</p>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => onOpen(current)}
          className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-[#0d1111] transition hover:brightness-110 active:scale-[0.97]"
          style={{ background: accent, boxShadow: `0 10px 30px ${accent}55` }}
        >
          View project <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function SelectedWorkSection({ onAddProductToBrief }: SelectedWorkSectionProps) {
  const [inspecting, setInspecting] = useState<EnterpriseProduct | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspecting(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="work" data-bg="#0d1111" className="relative overflow-x-clip pb-24 pt-24 lg:pb-32 lg:pt-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[74px]">
        <h2 className="sr-only">Selected work</h2>
        <PosterCarousel onOpen={setInspecting} />
      </div>

      {/* Animated Case Modal */}
      <AnimatePresence>
        {inspecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={inspecting.name}
            onClick={() => setInspecting(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c3232]/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[30px] bg-[#dcf5f2] p-7 text-[#1c3232] shadow-2xl sm:p-9"
            >
              {PRODUCT_IMAGES[inspecting.id] && (
                <img src={PRODUCT_IMAGES[inspecting.id]} alt="" className="-mx-7 -mt-7 mb-7 block h-60 w-[calc(100%+3.5rem)] max-w-none object-cover sm:-mx-9 sm:-mt-9 sm:w-[calc(100%+4.5rem)]" />
              )}
              <div className="flex items-start justify-between gap-4 border-b border-[#1c3232]/15 pb-5">
                <div>
                  <div className="text-[11px] text-[#0f7d70]">
                    {inspecting.number} · {inspecting.badge} · {inspecting.category}
                  </div>
                  <h3 className="mt-1.5 text-3xl font-medium tracking-[-0.025em]">{inspecting.name}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close case details"
                  onClick={() => setInspecting(null)}
                  className="rounded-full border border-[#1c3232]/20 p-2 text-[#1c3232]/70 hover:border-[#1c3232] hover:text-[#1c3232]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#1c3232]/75">{inspecting.tagline}</p>

              <div className="mt-6 space-y-3">
                <div className="text-[10px] text-[#0f7d70]">
                  System Dataflow Architecture
                </div>
                {(SYSTEM_FLOWS[inspecting.id] || []).map((stage, i) => (
                  <div key={stage.step} className="rounded-2xl bg-white p-4">
                    <div className="text-[10px] font-semibold text-[#0f7d70]">
                      0{i + 1} · {stage.layer}
                    </div>
                    <div className="text-sm font-medium text-[#1c3232]">{stage.step}</div>
                    <p className="mt-1 text-xs text-[#1c3232]/70">{stage.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1c3232]/15 pt-5">
                <span className="text-[11px] text-[#1c3232]/60">
                  Stack: {inspecting.stack.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = inspecting.name;
                    setInspecting(null);
                    onAddProductToBrief(chosen);
                  }}
                  className="rounded-full bg-[#1c3232] px-5 py-2.5 text-xs font-semibold text-[#85efe3] transition hover:bg-[#85efe3] hover:text-[#1c3232]"
                >
                  Discuss {inspecting.name} →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
