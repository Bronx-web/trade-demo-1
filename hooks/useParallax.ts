import { useEffect, useRef } from 'react';

/**
 * Scroll parallax for a set of layers. Pass speed multipliers
 * (px moved per px scrolled; positive = slower than page, negative = faster).
 * Returns a ref-setter per layer: <div ref={layer('bg')} />.
 * Transforms go straight to the DOM inside requestAnimationFrame, so there is
 * no React re-render per scroll tick. No-op under prefers-reduced-motion.
 */
export function useParallax<K extends string>(speeds: Record<K, number>) {
  const els = useRef<Partial<Record<K, HTMLElement | null>>>({});
  const speedsRef = useRef(speeds);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return; // hero off-screen, skip work
      (Object.keys(speedsRef.current) as K[]).forEach((k) => {
        const el = els.current[k];
        if (el) el.style.transform = `translate3d(0, ${(y * speedsRef.current[k]).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (k: K) => (el: HTMLElement | null) => {
    els.current[k] = el;
  };
}
