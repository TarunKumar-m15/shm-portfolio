import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CLIENT_LOGOS, LOGO_SCALE } from '../data/media';
import { CyberBackdrop } from './CyberBackdrop';

const STATEMENT =
  'We design, build and support secure software, AI vision and infrastructure for forward-thinking businesses.';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.22em] inline-block">
      {word}
    </motion.span>
  );
}

export function StatementSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = STATEMENT.split(' ');
  const row = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section aria-label="What we do" data-bg="#1c3232" className="relative isolate z-10 overflow-x-clip pb-24 pt-24 text-white lg:pb-32 lg:pt-32">
      <CyberBackdrop tone="dark" side="left" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-[114px]">
        <div ref={ref}>
          <p className="text-[clamp(36px,6.9vw,100px)] font-medium leading-[1] tracking-[-0.035em]">
            {words.map((w, i) => (
              <Word key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href="#talk"
            className="inline-flex items-center gap-2 rounded-full bg-[#85efe3] px-6 py-3.5 text-[15px] font-medium text-[#1c3232] transition hover:bg-white"
          >
            Request a proposal <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="https://shmtechnologies.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-medium text-white transition hover:border-white"
          >
            Apply for an internship ↗
          </a>
        </div>
      </div>

      {/* Client logos in their real brand colours, each on a white tile so dark marks stay legible */}
      <div className="marquee-mask mt-24 overflow-hidden py-3" aria-label="Some of our clients">
        <ul className="marquee-track flex w-max items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
          {row.map((logo, i) => (
            <li key={`${logo.name}-${i}`} aria-hidden={i >= CLIENT_LOGOS.length} className="shrink-0">
              <div className="flex h-[84px] w-[180px] items-center justify-center overflow-hidden rounded-2xl bg-white px-6 shadow-[0_12px_30px_rgba(0,0,0,0.22)] ring-1 ring-white/60 transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 sm:h-[96px] sm:w-[210px]">
                <img
                  src={logo.src}
                  alt={i < CLIENT_LOGOS.length ? logo.name : ''}
                  loading="lazy"
                  style={LOGO_SCALE[logo.name] ? { transform: `scale(${LOGO_SCALE[logo.name]})` } : undefined}
                  className="max-h-[48px] w-auto max-w-full object-contain sm:max-h-[54px]"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
