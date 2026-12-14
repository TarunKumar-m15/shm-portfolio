import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * Page-wide background that fades to the colour of whichever section is crossing the
 * middle of the viewport. Sections opt in with a `data-bg="#hex"` attribute and keep
 * their own backgrounds transparent, so one colour washes over the whole screen.
 */
export function usePageBackground(initial: string) {
  const [bg, setBg] = useState(initial);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.5;
      const zones = document.querySelectorAll<HTMLElement>('[data-bg]');
      let next = initial;
      zones.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) next = el.dataset.bg ?? next;
      });
      setBg((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [initial]);

  return bg;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Content that rises, sharpens and fades in as it scrolls into view. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 60,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
