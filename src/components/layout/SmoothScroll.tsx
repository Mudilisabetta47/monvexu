'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

let instance: Lenis | null = null;
export const getLenis = () => instance;

/**
 * Sanftes Scrollen (Lenis). Auf Touch-Geraeten und bei prefers-reduced-motion
 * bleibt natives Scrollen aktiv – dort ist es schlicht besser.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const goingBack = useRef(false);

  // Zurück-Knopf: der Browser stellt die alte Position selbst wieder her
  useEffect(() => {
    const onPop = () => { goingBack.current = true; };
    const onClickAny = () => { goingBack.current = false; };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClickAny, true);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClickAny, true);
    };
  }, []);

  // Neue Seite beginnt immer oben, auch wenn beim Klick noch sanft gescrollt wurde
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (goingBack.current) { goingBack.current = false; return; }
    const target = window.location.hash.length > 1 ? document.querySelector<HTMLElement>(window.location.hash) : null;
    if (instance) instance.scrollTo(target ?? 0, { immediate: true, force: true });
    else if (!target) window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !fine) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    instance = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest('a');
      const href = a?.getAttribute('href');
      if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const hash = href.startsWith('#') ? href : href.startsWith('/#') && location.pathname === '/' ? href.slice(1) : null;
      if (!hash || hash.length < 2) return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { duration: 1.4 });
      history.replaceState(null, '', hash);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
