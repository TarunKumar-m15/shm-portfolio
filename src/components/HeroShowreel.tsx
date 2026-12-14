import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MD_HERO_PORTRAIT } from '../data/media';
import { LEADERSHIP_HIGHLIGHT } from '../data/company';
import { CyberBackdrop } from './CyberBackdrop';


export function HeroShowreel() {
  const trackRef = useRef<HTMLDivElement>(null);

  // The image frame grows to full size as it scrolls into place, and the photo eases in slightly.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start end', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.84, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.55], [48, 30]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <div data-bg="#122424" className="relative isolate overflow-x-clip">
      <CyberBackdrop tone="dark" side="right" />
      <section id="hero" className="mx-auto flex min-h-[620px] max-w-[1440px] items-center px-5 pb-10 pt-36 max-sm:min-h-0 max-sm:flex-col max-sm:items-start max-sm:pb-12 max-sm:pt-32 sm:px-10 lg:min-h-[720px] xl:px-[74px]">
        <h1 className="max-w-[1100px] text-[clamp(56px,10vw,150px)] font-medium leading-[0.9] tracking-[-0.04em] text-white max-sm:text-[15.5vw]">
          {['Enterprise', 'Software &', 'AI Solutions'].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={i === 2 ? "block text-[#85efe3]" : "block"}
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Phones only: a one-line intro and clear next steps right under the headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 sm:hidden"
        >
          <p className="max-w-[330px] text-[17px] font-medium leading-[1.45] text-white/70">
            Custom software, AI video analytics and secure IT infrastructure, built by one in-house team.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#talk"
              className="inline-flex items-center gap-2 rounded-full bg-[#85efe3] px-5 py-3.5 text-[15px] font-medium text-[#1c3232] shadow-[0_10px_30px_rgba(133,239,227,0.18)] active:scale-[0.97]"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-white/[0.08] px-5 py-3.5 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 backdrop-blur active:scale-[0.97]"
            >
              See our work
            </a>
          </div>
        </motion.div>
      </section>

      {/* Sticky hero image */}
      <div ref={trackRef} className="relative h-[170vh] px-5 pb-20 max-sm:h-[125vh] max-sm:pb-12 sm:px-10 xl:px-[74px]">
        <div className="sticky top-[max(80px,calc(50vh-430px))] mx-auto max-w-[1292px]">
          <motion.figure
            style={{ scale, borderRadius: radius }}
            className="relative isolate block aspect-[4/5] w-full overflow-hidden bg-[radial-gradient(110%_90%_at_72%_100%,#1f4d48_0%,#143030_45%,#0b1818_100%)] ring-1 ring-inset ring-white/[0.06] sm:aspect-[16/10] lg:aspect-[1278/800]"
          >
            <CyberBackdrop tone="dark" side="left" />

            {/* Soft light pool behind the MD */}
            <span
              aria-hidden="true"
              className="absolute bottom-[-20%] left-1/2 h-[80%] w-[80%] -translate-x-1/2 rounded-full bg-[#18b4a2]/20 blur-[80px] sm:left-auto sm:right-[2%] sm:w-[50%] sm:translate-x-0"
            />

            {/* The MD, standing on the bottom edge */}
            <motion.img
              src={MD_HERO_PORTRAIT.src}
              alt={MD_HERO_PORTRAIT.alt}
              style={{ scale: photoScale }}
              className="absolute bottom-0 left-1/2 h-[78%] w-auto max-w-none origin-bottom -translate-x-1/2 object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)] sm:left-auto sm:right-[5%] sm:h-[94%] sm:translate-x-0"
            />

            {/* Phones: legibility fade under the caption */}
            <span className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0b1818]/90 to-transparent sm:hidden" />

            <figcaption className="absolute inset-x-6 top-6 text-left text-white sm:inset-x-auto sm:left-10 sm:top-1/2 sm:max-w-[46%] sm:-translate-y-1/2 lg:left-14">
              <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#85efe3] sm:text-[13px]">
                {LEADERSHIP_HIGHLIGHT.role} · SHM Technologies
              </span>
              <span className="mt-2 block text-[clamp(30px,4.6vw,66px)] font-medium leading-[1] tracking-[-0.03em]">
                {LEADERSHIP_HIGHLIGHT.name}
              </span>
              <span className="mt-5 hidden max-w-[440px] text-[16px] font-medium leading-[1.5] text-white/65 sm:block lg:text-[17px]">
                {LEADERSHIP_HIGHLIGHT.bio}
              </span>
              <span className="mt-8 hidden h-px w-16 bg-[#85efe3]/50 sm:block" />
              <span className="mt-6 hidden text-[clamp(20px,2.2vw,30px)] font-medium leading-[1.15] tracking-[-0.02em] text-white/90 sm:block">
                See more. Secure smarter.
              </span>
            </figcaption>

            {/* Phones: tagline at the foot of the card */}
            <span className="absolute inset-x-6 bottom-6 text-[22px] font-medium leading-[1.1] tracking-[-0.02em] text-white sm:hidden">
              See more. Secure smarter.
            </span>
          </motion.figure>
        </div>
      </div>
    </div>
  );
}
