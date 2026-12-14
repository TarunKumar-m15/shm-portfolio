import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/company';
import { PRACTICE_AREAS } from '../data/services';

export const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#expertise', label: 'Expertise', mega: true },
  { href: '#updates', label: 'News' },
  { href: '#talk', label: 'Contact' },
];

const LOGO_URL = 'https://shmtechnologies.com/logo-384.webp';

export function BrandMark({ size = 40 }: { size?: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-full bg-[#1c3232] text-xs font-semibold text-[#85efe3]"
      >
        shm
      </span>
    );
  }
  return (
    <span style={{ width: size, height: size }} className="block overflow-hidden rounded-full bg-white">
      <img
        src={LOGO_URL}
        alt=""
        width={size}
        height={size}
        onError={() => setFailed(true)}
        className="h-full w-full scale-[1.24] object-cover"
        style={{ clipPath: 'circle(43% at 50% 50%)' }}
      />
    </span>
  );
}

/** Small "say hello" glyph used for the top-right contact button. */
function HelloGlyph() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 10h20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H14l-6 4v-4H6a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" />
      <path d="M11 17h.01M16 17h.01M21 17h.01" strokeWidth="3" />
    </svg>
  );
}

export function SiteHeader() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#hero');
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    // Highlight the section that has most recently crossed the reading line. Compare page
    // positions rather than menu order: the menu lists About before Work, but on the page
    // Work comes first, so "last match in menu order" would always pick Work over About.
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = '#hero';
      let best = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= probe && top > best) {
          best = top;
          current = `#${id}`;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  return (
    <>
      {/* Logo + contact glyph scroll away with the page; only the nav pill stays fixed */}
      <div className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 xl:px-[74px]">
          <a href="#hero" className="flex items-center gap-2.5" aria-label="SHM Technologies home">
            <BrandMark size={38} />
            <span className="text-[17px] font-semibold tracking-[-0.01em] text-white">SHM Technologies</span>
          </a>
          <a
            href="#talk"
            aria-label="Start a conversation"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-white transition hover:-rotate-12 hover:text-[#1c3232] lg:flex"
          >
            <HelloGlyph />
          </a>
        </div>
      </div>

      {/* Floating pill navigation (desktop) */}
      <nav aria-label="Primary" className="fixed left-1/2 top-5 z-50 hidden -translate-x-1/2 lg:block" onMouseLeave={scheduleClose}>
        <ul className="relative flex items-center rounded-full bg-white p-[7px] shadow-[0_6px_30px_rgba(28, 50, 50,0.08)]">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href} onMouseEnter={link.mega ? openMega : scheduleClose}>
                <a
                  href={link.href}
                  onFocus={link.mega ? openMega : undefined}
                  onClick={() => setMegaOpen(false)}
                  aria-haspopup={link.mega ? 'true' : undefined}
                  aria-expanded={link.mega ? megaOpen : undefined}
                  className="relative block px-3 py-2 text-[15px] font-medium leading-none text-[#1c3232]"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-[#1c3232]/[0.07]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              onMouseEnter={openMega}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-[calc(100%+10px)] w-[880px] -translate-x-1/2 rounded-[24px] bg-white p-8 shadow-[0_20px_60px_rgba(28, 50, 50,0.14)]"
            >
              <div className="grid grid-cols-3 gap-x-8 gap-y-7">
                {PRACTICE_AREAS.map((area) => (
                  <div key={area.id}>
                    <div className="text-[13px] font-medium text-[#1c3232]/50">{area.title}</div>
                    <ul className="mt-2.5 space-y-1.5">
                      {area.serviceNames.map((s) => (
                        <li key={s}>
                          <a
                            href={`#svc-${area.id}`}
                            onClick={() => setMegaOpen(false)}
                            className="text-[15px] font-medium text-[#1c3232] transition hover:text-[#0f7d70]"
                          >
                            {s}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile menu pill */}
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        className="fixed right-5 top-5 z-50 rounded-full bg-white px-5 py-3 text-[15px] font-medium text-[#1c3232] shadow-[0_6px_30px_rgba(28, 50, 50,0.1)] max-sm:shadow-[0_8px_28px_rgba(28,50,50,0.16)] max-sm:ring-1 max-sm:ring-[#1c3232]/10 lg:hidden"
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[45] flex flex-col bg-[#dcf5f2] px-5 pb-8 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="py-1 text-[52px] font-medium leading-[1.05] tracking-[-0.03em] text-[#1c3232]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="space-y-2 border-t border-[#1c3232]/10 pt-5 text-[15px] font-medium text-[#1c3232]">
              <a href={`mailto:${CONTACT_INFO.email}`} className="block">
                {CONTACT_INFO.email}
              </a>
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="block">
                {CONTACT_INFO.phone}
              </a>
              <div className="flex flex-wrap gap-4 pt-2 text-[#1c3232]/60">
                {CONTACT_INFO.socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                    {s.name} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
