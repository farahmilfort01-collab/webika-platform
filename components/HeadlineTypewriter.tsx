'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function HeadlineTypewriter() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll('.head h1, .head h2')) as HTMLElement[];
    els.forEach((el) => { delete el.dataset.tw; });
    const run = () => {
      els.forEach((el) => {
        if (el.dataset.tw) return;
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.92 || r.bottom < 0) return;
        el.dataset.tw = '1';
        const txt = el.textContent || '';
        el.textContent = '';
        let i = 0;
        const step = () => {
          el.textContent = txt.slice(0, i);
          i++;
          if (i <= txt.length) setTimeout(step, 20);
        };
        step();
      });
    };
    run();
    window.addEventListener('scroll', run, { passive: true });
    return () => window.removeEventListener('scroll', run);
  }, [pathname]);
  return null;
}
