'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function HeadlineTypewriter() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll('.head h1, .head h2')) as HTMLElement[];
    els.forEach((el) => { delete el.dataset.wasIn; delete el.dataset.run; delete el.dataset.full; });
    let runCounter = 0;
    const run = () => {
      els.forEach((el) => {
        if (!el.dataset.full) el.dataset.full = el.textContent || '';
        const r = el.getBoundingClientRect();
        const inView = r.top <= window.innerHeight * 0.92 && r.bottom >= 0;
        const wasIn = el.dataset.wasIn === '1';
        if (inView && !wasIn) {
          el.dataset.wasIn = '1';
          const txt = el.dataset.full as string;
          el.textContent = '';
          let i = 0;
          runCounter++;
          const runId = String(runCounter);
          el.dataset.run = runId;
          const step = () => {
            if (el.dataset.run !== runId) return;
            el.textContent = txt.slice(0, i);
            i++;
            if (i <= txt.length) setTimeout(step, 20);
          };
          step();
        } else if (!inView && wasIn) {
          el.dataset.wasIn = '0';
        }
      });
    };
    run();
    window.addEventListener('scroll', run, { passive: true });
    return () => window.removeEventListener('scroll', run);
  }, [pathname]);
  return null;
}
