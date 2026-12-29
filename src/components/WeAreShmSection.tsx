import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter } from './KineticPrimitives';
import { WORKFLOW_STAGES, LEADERSHIP_HIGHLIGHT } from '../data/company';
import { AboutServiceWheel } from './AboutServiceWheel';
import { TeamHero } from './TeamHero';
import { Reveal } from './ScrollTheme';

const COUNTERS = [
  { target: 100, suffix: '%', label: 'Custom & in-house' },
  { target: 5, suffix: '+', label: 'Years of experience in our team' },
  { target: 24, suffix: ' h', label: 'Reply time' },
];

export function WeAreShmSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="about">
      <TeamHero />

      <div data-bg="#dcf5f2" className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10 lg:pb-36 xl:px-[74px]">
        <motion.h3
          initial={{ opacity: 0, y: 70, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 text-[clamp(44px,6vw,88px)] font-medium leading-[0.95] tracking-[-0.035em] text-[#1c3232] lg:mt-36"
        >
          Built around <br className="hidden sm:block" />
          real business needs.
        </motion.h3>

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* Left: copy, button, counters */}
          <div>
            <div className="max-w-[470px] space-y-5 text-[17px] font-medium leading-[1.5] text-[#1c3232]/70">
              <Reveal>
                <p>
                  SHM Technologies is a software engineering company that builds custom digital products — turning
                  everyday processes into simpler, connected experiences.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  From business portals and workflow systems to real-time applications, AI video analytics and
                  security-conscious infrastructure, we turn practical requirements into technology that works.
                </p>
              </Reveal>
            </div>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="group relative z-10 mt-9 inline-flex items-center gap-2 rounded-full bg-[#1c3232] px-5 py-3 text-[15px] font-medium text-white transition hover:bg-[#85efe3] hover:text-[#1c3232]"
            >
              {open ? 'Show less' : 'About Us'}
              <ArrowRight className={`h-4 w-4 transition ${open ? 'rotate-90' : 'group-hover:translate-x-0.5'}`} />
            </button>

            <dl className="mt-20 max-w-[520px]">
              {COUNTERS.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-[1fr_1fr] items-center gap-6 border-b border-[#1c3232]/10 py-7 first:pt-0"
                >
                  <dt className="sr-only">{c.label}</dt>
                  <dd>
                    <AnimatedCounter
                      target={c.target}
                      suffix={c.suffix}
                      className="text-[clamp(56px,6vw,80px)] font-medium leading-none tracking-[-0.03em] text-[#1c3232]"
                    />
                  </dd>
                  <dd aria-hidden="true" className="text-[22px] font-medium leading-[1.15] tracking-[-0.01em] text-[#1c3232]">
                    {c.label}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>

          {/* Right: SHM's practice areas on a turning wheel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ clipPath: 'inset(12% 8% 12% 8% round 30px)' }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 30px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-[30px] shadow-[0_40px_90px_rgba(18,36,36,0.3)]"
            >
              <AboutServiceWheel />
            </motion.div>
          </div>
        </div>

        {/* Expanded: how we work */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-24">
                <h3 className="text-[clamp(36px,4.5vw,60px)] font-medium leading-[1] tracking-[-0.03em] text-[#1c3232]">
                  How we turn problems into working software.
                </h3>
                <ol className="mt-12 grid gap-px overflow-hidden rounded-[30px] bg-[#1c3232]/10 sm:grid-cols-3">
                  {WORKFLOW_STAGES.map((s) => (
                    <li key={s.number} className="bg-white p-7">
                      <div className="text-[13px] font-medium text-[#0f7d70]">{s.number}</div>
                      <div className="mt-6 text-[24px] font-medium tracking-[-0.01em] text-[#1c3232]">{s.title}</div>
                      <div className="text-[15px] font-medium text-[#1c3232]/55">{s.detail}</div>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-[#1c3232]/70">
                  <span>Direct line to the MD:</span>
                  <a href={`mailto:${LEADERSHIP_HIGHLIGHT.email}`} className="text-[#1c3232] underline-offset-4 hover:underline">
                    {LEADERSHIP_HIGHLIGHT.email}
                  </a>
                  <a href={`tel:${LEADERSHIP_HIGHLIGHT.phone.replace(/\s/g, '')}`} className="text-[#1c3232] underline-offset-4 hover:underline">
                    {LEADERSHIP_HIGHLIGHT.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
