import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
    </section>
  );
}
