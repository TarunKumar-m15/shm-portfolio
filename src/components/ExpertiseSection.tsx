import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/services';
import { PRACTICE_IMAGES } from '../data/media';
import { Reveal } from './ScrollTheme';
import { CyberBackdrop } from './CyberBackdrop';
import { ExpertiseDeck } from './ExpertiseDeck';
import { IndustriesArc } from './IndustriesArc';

export function ExpertiseSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  // Floating preview image that trails the cursor over the list (desktop only).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.6 });
  const py = useSpring(my, { stiffness: 180, damping: 22, mass: 0.6 });

  return (
    <section id="expertise" data-bg="#122424" className="relative isolate overflow-x-clip py-24 text-white lg:py-36">
      <CyberBackdrop tone="dark" side="left" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-[74px]">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="text-[clamp(44px,5vw,72px)] font-medium leading-[0.98] tracking-[-0.03em] text-white">Expertise</h2>
          <p className="max-w-[470px] text-[17px] font-medium leading-[1.5] text-white/60 lg:justify-self-end">
            24 services across six practice areas — from code and cloud to cameras, cabling and fire safety, all
            delivered by one in-house team.
          </p>
        </Reveal>

        <ExpertiseDeck />

        <ul
          className="relative mt-16 border-t border-white/10"
          onMouseMove={(e) => {
            mx.set(e.clientX);
            my.set(e.clientY);
          }}
          onMouseLeave={() => setHoverId(null)}
        >
          {PRACTICE_AREAS.map((area) => {
            const isOpen = openId === area.id;
            return (
              <li
                key={area.id}
                id={`svc-${area.id}`}
                onMouseEnter={() => setHoverId(area.id)}
                className="scroll-mt-24 border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : area.id)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[48px_1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[80px_1fr_auto] lg:py-9"
                >
                  <span className="text-[15px] font-medium text-[#85efe3]/70">{area.number}</span>
                  <span className="text-[clamp(26px,3.4vw,48px)] font-medium leading-[1.05] tracking-[-0.025em] text-white transition duration-500 group-hover:translate-x-3 group-hover:text-[#85efe3]">
                    {area.title}
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
                      isOpen ? 'rotate-45 bg-[#85efe3] text-[#1c3232]' : 'bg-white/[0.08] text-white group-hover:bg-[#85efe3] group-hover:text-[#1c3232]'
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 sm:pl-[96px] lg:grid-cols-[1.1fr_1fr]">
                        <div>
                          <img
                            src={PRACTICE_IMAGES[area.id]}
                            alt=""
                            loading="lazy"
                            className="mb-6 aspect-[16/9] w-full rounded-[20px] object-cover lg:hidden"
                          />
                          <p className="max-w-[520px] text-[17px] font-medium leading-[1.5] text-white/65">{area.summary}</p>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {area.technologies.map((t) => (
                              <span key={t} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[13px] font-medium text-white/80">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ul>
                          {area.serviceNames.map((s) => (
                            <li key={s} className="border-b border-white/10 py-3 text-[20px] font-medium tracking-[-0.01em] text-white last:border-0">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Cursor-trailing preview */}
        <motion.div
          aria-hidden="true"
          style={{ x: px, y: py }}
          className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block"
        >
          <AnimatePresence>
            {hoverId && !openId && (
              <motion.img
                key={hoverId}
                src={PRACTICE_IMAGES[hoverId]}
                alt=""
                initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -ml-[160px] -mt-[220px] h-[200px] w-[300px] max-w-none rounded-[20px] object-cover shadow-[0_30px_60px_rgba(28, 50, 50,0.25)]"
              />
            )}
          </AnimatePresence>
        </motion.div>

        <IndustriesArc />
      </div>
    </section>
  );
}
