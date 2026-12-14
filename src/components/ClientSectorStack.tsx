import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CLIENT_GROUPS, type ClientIndustry } from '../data/company';
import { LOGO_SCALE, clientLogo } from '../data/media';

/** How long each sector stays on top before the stack flips to the next one. */
const AUTO_MS = 4500;
/** How many panels peek out behind the front one. */
const PEEK = 3;

/**
 * Client sectors as a 3D stack of panels, like a deck of screens. The front panel shows a sector's logos;
 * on its turn it flips forward and down out of the stack and the next panel moves up to the front.
 * Sector tabs jump straight to a sector; the stack advances on its own until a visitor hovers or picks one.
 */
export function ClientSectorStack() {
  const n = CLIENT_GROUPS.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || userPicked || reduce) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % n), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, userPicked, reduce, n]);

  const pick = (industry: ClientIndustry) => {
    setUserPicked(true);
    setIndex(CLIENT_GROUPS.findIndex((g) => g.industry === industry));
  };

  const front = CLIENT_GROUPS[index];
  const behind = Array.from({ length: Math.min(PEEK, n - 1) }, (_, k) => CLIENT_GROUPS[(index + k + 1) % n]);
  const total = CLIENT_GROUPS.reduce((sum, g) => sum + g.clients.length, 0);

  return (
    <div>
      <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <h3 className="text-[clamp(26px,2.4vw,34px)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1c3232]">
          All {total}+ clients, by sector
        </h3>
        <div className="flex flex-wrap gap-2 lg:justify-end" role="tablist" aria-label="Client sectors">
          {CLIENT_GROUPS.map((g) => (
            <button
              key={g.industry}
              type="button"
              role="tab"
              aria-selected={front.industry === g.industry}
              onClick={() => pick(g.industry)}
              className={`rounded-full px-4 py-2.5 text-[15px] font-medium transition ${
                front.industry === g.industry ? 'bg-[#1c3232] text-white' : 'bg-white text-[#1c3232] hover:bg-[#85efe3]/40'
              }`}
            >
              {g.industry}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative mx-auto mt-24 max-w-[1180px] [perspective:1800px] sm:mt-28"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Panels waiting behind, each a step higher, smaller and fainter */}
        {behind
          .map((g, k) => ({ g, depth: k + 1 }))
          .reverse()
          .map(({ g, depth }) => (
            <motion.div
              key={g.industry}
              aria-hidden="true"
              initial={false}
              animate={{ y: -depth * 26, scale: 1 - depth * 0.045, opacity: 1 - depth * 0.18, rotateX: 6 }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
              style={{ zIndex: 10 - depth, transformOrigin: '50% 0%' }}
              className="absolute inset-x-0 top-0 h-full overflow-hidden rounded-[26px] bg-white shadow-[0_-6px_30px_rgba(28,50,50,0.08)] ring-1 ring-inset ring-[#1c3232]/[0.06]"
            >
              <PanelHeader industry={g.industry} count={g.clients.length} />
            </motion.div>
          ))}

        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={front.industry}
            role="tabpanel"
            aria-label={`${front.industry} clients`}
            initial={{ y: -26, scale: 0.955, opacity: 0.8, rotateX: 6 }}
            animate={{ y: 0, scale: 1, opacity: 1, rotateX: 0 }}
            exit={reduce ? { opacity: 0 } : { rotateX: -82, y: 90, opacity: 0, transition: { duration: 0.65, ease: [0.55, 0, 0.8, 0.4] } }}
            transition={{ type: 'spring', stiffness: 150, damping: 22 }}
            style={{ zIndex: 20, transformOrigin: '50% 100%' }}
            className="relative overflow-hidden rounded-[26px] bg-white shadow-[0_40px_80px_rgba(28,50,50,0.16)] ring-1 ring-inset ring-[#1c3232]/[0.06]"
          >
            <PanelHeader industry={front.industry} count={front.clients.length} />
            <SectorLogos industry={front.industry} clients={front.clients} />
          </motion.div>
        </AnimatePresence>

        {/* Floor shadow under the stack */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-1/2 h-12 w-[80%] -translate-x-1/2 rounded-[50%] bg-[#1c3232]/15 blur-2xl"
        />
      </div>

      {/* Which sector is up, and the auto-advance timer */}
      <div className="mt-14 flex items-center justify-center gap-2" aria-hidden="true">
        {CLIENT_GROUPS.map((g, i) => (
          <span key={g.industry} className="relative h-1.5 w-8 overflow-hidden rounded-full bg-[#1c3232]/12">
            {i === index && (
              <motion.span
                key={`${index}-${paused || userPicked}`}
                className="absolute inset-y-0 left-0 rounded-full bg-[#0f7d70]"
                initial={{ width: paused || userPicked || reduce ? '100%' : '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: paused || userPicked || reduce ? 0 : AUTO_MS / 1000, ease: 'linear' }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

function PanelHeader({ industry, count }: { industry: string; count: number }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#1c3232]/[0.07] px-5 py-3.5 sm:px-8">
      <div className="flex items-center gap-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1c3232]/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1c3232]/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#85efe3]" />
        </span>
        <span className="text-[15px] font-medium tracking-[-0.01em] text-[#1c3232]">{industry}</span>
      </div>
      <span className="text-[13px] font-medium text-[#1c3232]/50">
        {String(count).padStart(2, '0')} clients
      </span>
    </div>
  );
}

function SectorLogos({ industry, clients }: { industry: string; clients: string[] }) {
  // Only clients with a published logo are shown; the rest are counted in a "+N more" tile.
  const withLogos = clients.flatMap((c) => {
    const src = clientLogo(c);
    return src ? [{ name: c, src }] : [];
  });
  const moreCount = clients.length - withLogos.length;

  return (
    <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-8 lg:grid-cols-5">
      {withLogos.map((c) => (
        <li
          key={c.name}
          title={c.name}
          className="flex aspect-[5/3] items-center justify-center overflow-hidden rounded-[18px] bg-[#f4fbfa] p-5 ring-1 ring-inset ring-[#1c3232]/[0.05] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_36px_rgba(28,50,50,0.1)]"
        >
          <img
            src={c.src}
            alt={c.name}
            loading="lazy"
            style={LOGO_SCALE[c.name] ? { transform: `scale(${LOGO_SCALE[c.name]})` } : undefined}
            className="max-h-[52px] w-auto max-w-[78%] object-contain sm:max-h-[58px]"
          />
        </li>
      ))}
      {moreCount > 0 && (
        <li className="flex aspect-[5/3] flex-col items-center justify-center rounded-[18px] bg-[#1c3232] text-center text-white">
          <span className="text-[clamp(30px,3vw,42px)] font-medium leading-none tracking-[-0.03em] text-[#85efe3]">
            +{moreCount}
          </span>
          <span className="mt-2 text-[13px] font-medium text-white/60">more in {industry}</span>
        </li>
      )}
    </ul>
  );
}
