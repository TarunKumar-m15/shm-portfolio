import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/company';
import { TEAM_PHOTOS } from '../data/media';

// Staggered "group shot" poses: vertical drop (px at desktop size), tilt and stacking order.
// The tiles stand in front of the headline, like a team posing in front of a studio wall.
const POSES = [
  { y: 70, r: -3, z: 3 },
  { y: 10, r: 2, z: 5 },
  { y: 110, r: -1, z: 2 },
  { y: 30, r: 3, z: 6 },
  { y: 0, r: -2, z: 7 },
  { y: 60, r: 2, z: 4 },
  { y: 120, r: -2, z: 3 },
  { y: 20, r: 1, z: 6 },
  { y: 80, r: -3, z: 2 },
];

/**
 * Teal "studio wall" (the colour comes from the page background) with an oversized white headline and the SHM team
 * lined up in front of it, overlapping the type.
 */
export function TeamHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // The wall text drifts slower than the people, which adds a little depth.
  const textY = useTransform(scrollYProgress, [0, 1], ['-8%', '4%']);

  // On desktop the line-up is wider than the screen, so it pans with the page:
  // scrolling down slides it right-to-left to bring in the people on the right,
  // scrolling up slides it back. Mobile shows everyone in a grid and doesn't pan.
  const rowRef = useRef<HTMLUListElement>(null);
  const [overflow, setOverflow] = useState(0);
  useEffect(() => {
    const measure = () => {
      const row = rowRef.current;
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      setOverflow(row && desktop ? Math.max(0, row.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  // Timed to the row: the pan runs while the cards are fully on screen, so the first
  // person is whole as the row settles in and the last person just before it leaves.
  const { scrollYProgress: rowProgress } = useScroll({ target: rowRef, offset: ['start 50vh', 'start -3vh'] });
  const panRaw = useTransform(rowProgress, [0, 1], [0, -overflow]);
  const rowX = useSpring(panRaw, { stiffness: 120, damping: 30, mass: 0.4 });

  // Leadership stands centre-stage; the people at either end come into view as the row pans.
  const STAGE_ORDER = [2, 3, 5, 1, 0, 4, 6, 7, 8];
  const withPhotos = TEAM_MEMBERS.filter((m) => TEAM_PHOTOS[m.name]);
  const members = STAGE_ORDER.map((i) => withPhotos[i]).filter(Boolean);

  return (
    <div
      ref={ref}
      data-bg="#9ccecb"
      className="relative overflow-x-clip"
    >
      <h2 className="sr-only">Real people. Real tech. Meet the SHM Technologies team.</h2>

      {/* Wall type */}
      <motion.div
        aria-hidden="true"
        style={{ y: textY }}
        className="pointer-events-none relative z-0 px-5 pt-28 text-white sm:px-10 lg:pt-32 xl:px-[74px]"
      >
        <div className="text-[clamp(64px,13.2vw,200px)] font-medium leading-[0.86] tracking-[-0.045em]">
          Real people.
        </div>
        <div className="text-[clamp(64px,13.2vw,200px)] font-medium leading-[0.86] tracking-[-0.045em]">
          Real tech.
        </div>
      </motion.div>

      {/* The line-up */}
      {/* One in-view trigger for the whole row: individual tiles can start fully clipped by the frame. */}
      <motion.ul
        ref={rowRef}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.07 }}
        style={{ x: rowX }}
        className="relative z-10 -mt-3 grid grid-cols-3 gap-3 px-5 pb-10 sm:-mt-8 sm:px-10 lg:-mt-[24px] lg:flex lg:w-max lg:flex-nowrap lg:items-start lg:gap-0 lg:px-[4vw] lg:pb-44 xl:-mt-[36px]"
      >
        {members.map((m, i) => {
          const pose = POSES[i % POSES.length];
          const href = m.linkedin && m.linkedin !== 'https://linkedin.com/' ? m.linkedin : undefined;
          const Tag = href ? 'a' : 'div';
          return (
            <motion.li
              key={m.name}
              variants={{ hidden: { opacity: 0, y: 160 }, shown: { opacity: 1, y: 0 } }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: pose.z, ['--pose-y' as string]: `${pose.y}px`, ['--pose-r' as string]: `${pose.r}deg` }}
              className="lg:-mx-[1.1vw] lg:w-[clamp(150px,14vw,230px)] lg:shrink-0 lg:translate-y-[var(--pose-y)] lg:rotate-[var(--pose-r)]"
            >
              <Tag
                {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={`${m.name}, ${m.role}`}
                className="group relative block overflow-hidden rounded-[18px] bg-[#1c3232] shadow-[0_24px_50px_rgba(28, 50, 50,0.28)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-4 lg:rounded-[22px]"
              >
                <img
                  src={TEAM_PHOTOS[m.name]}
                  alt=""
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05] lg:aspect-[3/5]"
                />
                <span className="absolute inset-x-2 bottom-2 rounded-[12px] bg-white/95 px-2.5 py-1.5 text-left opacity-100 backdrop-blur transition duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                  <span className="block truncate text-[12px] font-medium leading-tight text-[#1c3232] lg:text-[13px]">{m.name}</span>
                  <span className="block truncate text-[11px] font-medium leading-tight text-[#1c3232]/60">{m.role}</span>
                </span>
              </Tag>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
