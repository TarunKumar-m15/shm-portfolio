import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App';

// Inertia smooth scrolling; skipped for visitors who prefer reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 }, autoRaf: true });
  // Pause while the mobile menu locks the page.
  new MutationObserver(() => {
    if (document.body.style.overflow === 'hidden') lenis.stop();
    else lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ['style'] });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
