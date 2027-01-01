'use client';

import { useEffect, useRef } from 'react';

/** Stumme Endlos-Anzeige. Läuft nur, wenn sie sichtbar ist; sonst (oder bei „weniger Bewegung“) bleibt das Standbild. */
export function LoopVideo({ src, poster, className, label }: { src: string; poster: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // React setzt „muted“ nicht zuverlässig als Attribut; iOS Safari verlangt es für Autoplay
    v.muted = true;
    v.defaultMuted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} src={src} poster={poster} className={className} muted loop playsInline preload="none" disablePictureInPicture aria-label={label} />;
}
