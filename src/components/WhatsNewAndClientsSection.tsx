import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CAMPUS_AND_EVENTS } from '../data/company';
import { EVENT_PHOTOS } from '../data/media';
import { Reveal } from './ScrollTheme';
import { ClientSectorStack } from './ClientSectorStack';

// Illustrated tiles stand in for event photography.
const TILE_STYLES: Record<string, { bg: string; fg: string; glyph: string }> = {
  'Campus Drive': { bg: '#85efe3', fg: '#1c3232', glyph: 'Hiring' },
  'Cyber Session': { bg: '#1c3232', fg: '#85efe3', glyph: 'VAPT' },
  'AI Workshop': { bg: '#ffd029', fg: '#1c3232', glyph: 'AI' },
  'Campus Session': { bg: '#b488f1', fg: '#1c3232', glyph: 'Talk' },
};

export function WhatsNewAndClientsSection() {
  const railRef = useRef<HTMLUListElement>(null);
  const scrollRail = (dir: 1 | -1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="updates" data-bg="#dcf5f2" className="pb-4">
      <div className="pb-24 pt-24 lg:pb-32 lg:pt-32">
        {/* What's New */}
        <Reveal className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 sm:px-10 xl:px-[74px]">
          <h2 className="text-[clamp(44px,4.2vw,60px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#1c3232]">What&apos;s New</h2>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scrollRail(d as 1 | -1)}
                aria-label={d < 0 ? 'Previous stories' : 'Next stories'}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1c3232] shadow-[0_4px_20px_rgba(28, 50, 50,0.06)] transition hover:bg-[#1c3232] hover:text-white"
              >
                {d < 0 ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
              </button>
            ))}
          </div>
        </Reveal>

        <ul
          ref={railRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-2 sm:scroll-px-10 sm:px-10 xl:scroll-px-[74px] xl:px-[74px]"
        >
          {CAMPUS_AND_EVENTS.map((ev, i) => {
            const tile = TILE_STYLES[ev.type] ?? TILE_STYLES['Campus Drive'];
            return (
              <motion.li
                key={ev.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group w-[285px] shrink-0 snap-start"
              >
                <div
                  className="relative flex h-[370px] items-center justify-center overflow-hidden rounded-[20px]"
                  style={{ background: tile.bg, color: tile.fg }}
                >
                  {EVENT_PHOTOS[ev.title] ? (
                    <img
                      src={EVENT_PHOTOS[ev.title]}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  ) : (
                    <span className="text-[86px] font-medium leading-none tracking-[-0.05em]">{tile.glyph}</span>
                  )}
                  <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-[#1c3232]">
                    {ev.type}
                  </span>
                </div>
                <div className="mt-4 text-[13px] font-medium text-[#1c3232]/50">{ev.date}</div>
                <h3 className="mt-1 text-[18px] font-medium leading-[1.25] tracking-[-0.01em] text-[#1c3232]">
                  {ev.title}
                  <span className="text-[#1c3232]/55"> : {ev.detail}</span>
                </h3>
              </motion.li>
            );
          })}
        </ul>

        {/* Clients */}
        <div className="mx-auto mt-32 max-w-[1440px] px-5 sm:px-10 xl:px-[74px]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1220px] text-[clamp(38px,5vw,76px)] font-medium leading-[1.02] tracking-[-0.035em] text-[#1c3232]"
          >
            For 5+ years we&apos;ve been working with amazing <span className="text-[#0f7d70]">clients</span> to build
            secure, intelligent software and infrastructure.
          </motion.h2>

          <ClientSectorStack />
        </div>
      </div>
    </section>
  );
}
