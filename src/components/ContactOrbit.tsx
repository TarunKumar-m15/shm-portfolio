import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Cctv, Cpu, ShieldCheck, type LucideIcon } from 'lucide-react';

export interface OrbitContact {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  /** Either an icon or a photo fills the chip's round avatar. */
  icon?: LucideIcon;
  photo?: string;
  /** Where the chip sits on desktop, in px from the orbit's centre (y grows downwards). */
  x: number;
  y: number;
}

/** Ring radii in px on desktop; smaller screens scale the whole stage down. */
const RINGS = [170, 275, 385];

/** Glowing balls that trace each ring, at their own speed and direction. */
const TRACERS = [
  { ring: 0, duration: 16, reverse: false, start: 40 },
  { ring: 1, duration: 24, reverse: true, start: 200 },
  { ring: 1, duration: 24, reverse: true, start: 20 },
  { ring: 2, duration: 34, reverse: false, start: 300 },
  { ring: 2, duration: 34, reverse: false, start: 120 },
];

/** Small service badges riding the inner ring. */
const SATELLITES: { icon: LucideIcon; start: number }[] = [
  { icon: ShieldCheck, start: 30 },
  { icon: Cctv, start: 150 },
  { icon: Cpu, start: 270 },
];

/**
 * The ways to reach SHM as an orbit: concentric rings with glowing tracers, the contact options as
 * chips sitting on the rings, and the call to action in the centre. On phones and tablets the chips
 * drop into a list under a smaller orbit.
 */
export function ContactOrbit({ contacts, briefHref }: { contacts: OrbitContact[]; briefHref: string }) {
  const reduce = useReducedMotion();
  const spin = (duration: number, reverse: boolean, start: number) =>
    reduce
      ? { initial: { rotate: start }, animate: { rotate: start } }
      : {
          initial: { rotate: start },
          animate: { rotate: start + (reverse ? -360 : 360) },
          transition: { duration, ease: 'linear' as const, repeat: Infinity },
        };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative isolate mt-10 overflow-hidden rounded-[36px] bg-[radial-gradient(120%_90%_at_50%_70%,#123332_0%,#0b1c1c_45%,#060f10_100%)] text-white shadow-[0_40px_100px_rgba(18,36,36,0.3)] ring-1 ring-inset ring-white/[0.06] max-sm:rounded-[28px] sm:mt-14"
    >
      {/* Orbit stage */}
      <div className="relative h-[340px] [--s:0.5] sm:h-[420px] sm:[--s:0.66] lg:h-[640px] lg:[--s:0.82] xl:[--s:1]">
        {/* Everything in the stage is placed from this centre point */}
        <div className="absolute left-1/2 top-[58%] lg:top-[62%]">
          {/* Glow behind the centre */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#18b4a2]/[0.14] blur-[90px]"
            style={{ scale: 'var(--s)' } as CSSProperties}
          />

          {RINGS.map((r, i) => (
            <span
              key={r}
              aria-hidden="true"
              className="absolute left-0 top-0 rounded-full border border-[#85efe3]/[0.22] [mask-image:linear-gradient(to_bottom,black_55%,transparent_92%)]"
              style={{
                width: `calc(${r * 2}px * var(--s))`,
                height: `calc(${r * 2}px * var(--s))`,
                transform: 'translate(-50%, -50%)',
                borderColor: `rgba(133,239,227,${0.28 - i * 0.05})`,
                boxShadow: 'inset 0 0 40px rgba(133,239,227,0.05)',
              }}
            />
          ))}

          {/* Tracers: a rotating ring-sized frame carries a glowing ball on its edge */}
          {TRACERS.map((t, i) => {
            const r = RINGS[t.ring];
            return (
              <motion.span
                key={i}
                aria-hidden="true"
                {...spin(t.duration, t.reverse, t.start)}
                className="absolute"
                style={{
                  left: `calc(${-r}px * var(--s))`,
                  top: `calc(${-r}px * var(--s))`,
                  width: `calc(${r * 2}px * var(--s))`,
                  height: `calc(${r * 2}px * var(--s))`,
                }}
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9fff8] shadow-[0_0_10px_3px_rgba(133,239,227,0.85),0_0_28px_8px_rgba(24,180,162,0.45)]" />
              </motion.span>
            );
          })}

          {/* Service badges on the inner ring; each badge turns back so its icon stays upright */}
          {SATELLITES.map(({ icon: Icon, start }, i) => {
            const r = RINGS[0];
            return (
              <motion.span
                key={i}
                aria-hidden="true"
                {...spin(40, false, start)}
                className="absolute"
                style={{
                  left: `calc(${-r}px * var(--s))`,
                  top: `calc(${-r}px * var(--s))`,
                  width: `calc(${r * 2}px * var(--s))`,
                  height: `calc(${r * 2}px * var(--s))`,
                }}
              >
                <motion.span
                  {...spin(40, true, -start)}
                  className="absolute left-1/2 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0f2a29] text-[#85efe3] ring-1 ring-[#85efe3]/35 shadow-[0_0_18px_rgba(133,239,227,0.25)] max-sm:h-7 max-sm:w-7"
                >
                  <Icon className="h-4 w-4 max-sm:h-3.5 max-sm:w-3.5" />
                </motion.span>
              </motion.span>
            );
          })}

          {/* Centre call to action */}
          <div className="absolute left-0 top-0 w-[300px] -translate-x-1/2 -translate-y-1/2 text-center max-sm:w-[240px]">
            <div className="text-[clamp(26px,3.2vw,44px)] font-medium leading-[1.05] tracking-[-0.03em] text-white/90">
              Let&apos;s build
            </div>
            <div className="bg-gradient-to-r from-[#85efe3] via-[#4fd8ff] to-[#85efe3] bg-clip-text text-[clamp(30px,3.8vw,54px)] font-semibold leading-[1.05] tracking-[-0.03em] text-transparent">
              together
            </div>
            <a
              href={briefHref}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#18b4a2,#2bb3e8)] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_10px_30px_rgba(24,180,162,0.4)] ring-1 ring-inset ring-white/25 transition hover:brightness-110 active:scale-[0.97] lg:mt-5 lg:px-6 lg:py-3 lg:text-[15px]"
            >
              Send a project brief <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          {/* Desktop: the contact chips sit on the rings */}
          {contacts.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute hidden lg:block"
              style={{ left: `calc(${c.x}px * var(--s))`, top: `calc(${c.y}px * var(--s))` }}
            >
              <div className="-translate-x-1/2 -translate-y-1/2">
                <ContactChip c={c} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Phones and tablets: the same chips as a list under the orbit */}
      <ul className="relative grid gap-2.5 px-4 pb-5 sm:grid-cols-2 sm:gap-3 sm:px-8 sm:pb-8 lg:hidden">
        {contacts.map((c) => (
          <li key={c.label}>
            <ContactChip c={c} block />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ContactChip({ c, block = false }: { c: OrbitContact; block?: boolean }) {
  const Icon = c.icon;
  return (
    <a
      href={c.href}
      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group flex items-center gap-3 rounded-full bg-[linear-gradient(100deg,rgba(24,180,162,0.32),rgba(43,179,232,0.14))] py-1.5 pl-1.5 pr-4 ring-1 ring-inset ring-[#85efe3]/30 backdrop-blur-md transition duration-300 hover:ring-[#85efe3]/80 hover:shadow-[0_0_30px_rgba(133,239,227,0.35)] ${
        block ? 'w-full' : 'w-max max-w-[280px] shadow-[0_12px_30px_rgba(0,0,0,0.35)]'
      }`}
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0f2a29] text-[#85efe3] ring-2 ring-[#85efe3]/50">
        {c.photo ? (
          <img src={c.photo} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        ) : (
          Icon && <Icon className="h-5 w-5" />
        )}
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85efe3]/80">{c.label}</span>
        <span className="block truncate text-[15px] font-medium leading-[1.25] text-white">{c.value}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#85efe3]" />
    </a>
  );
}
