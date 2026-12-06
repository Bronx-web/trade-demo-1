import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MASONRY_ASSETS, getAssetUrl } from '../constants/images';
import { CONTACT_INFO } from '../constants';

/**
 * Layered-depth parallax hero.
 * Background photo drifts slowly, copy and floating photo cards move at
 * different speeds on scroll. Transforms are written straight to the DOM
 * inside requestAnimationFrame (no React re-render per scroll tick).
 * Respects prefers-reduced-motion; floating cards are desktop-only.
 */

// [element ref index] -> speed multiplier (px moved per px scrolled)
const SPEEDS = { bg: 0.35, copy: -0.12, cardA: -0.28, cardB: -0.18, glance: -0.38 } as const;
type Layer = keyof typeof SPEEDS;

const GLANCE = [
  { label: 'Years on the tools', value: '15+' },
  { label: 'Projects completed', value: '350+' },
  { label: 'Workmanship guarantee', value: '10 yr' },
  { label: 'Client rating', value: '5.0 ★' },
];

const ParallaxHero: React.FC = () => {
  const layers = useRef<Partial<Record<Layer, HTMLElement | null>>>({});
  const set = (k: Layer) => (el: HTMLElement | null) => {
    layers.current[k] = el;
  };

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return; // hero off-screen, skip work
      (Object.keys(SPEEDS) as Layer[]).forEach((k) => {
        const el = layers.current[k];
        if (el) el.style.transform = `translate3d(0, ${(y * SPEEDS[k]).toFixed(1)}px, 0)`;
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

  const tel = CONTACT_INFO.phone.replace(/[^\d+]/g, '');

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gray-950 text-white">
      {/* Layer 0: slow background photo (oversized so drift never shows an edge) */}
      <div ref={set('bg')} className="absolute inset-x-0 -top-[6%] h-[118%] will-change-transform" aria-hidden="true">
        <img
          src={getAssetUrl(MASONRY_ASSETS.premium.heroBg)}
          alt=""
          className="w-full h-full object-cover hero-kenburns"
          fetchPriority="high"
        />
      </div>
      {/* Readability gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/70 to-gray-950/20" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-950/80 to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full grid lg:grid-cols-12 gap-10 items-center py-24 lg:py-28">
        {/* Layer 1: copy */}
        <div ref={set('copy')} className="lg:col-span-7 will-change-transform">
          <p className="hero-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-4 py-1.5 text-xs md:text-sm font-semibold tracking-widest uppercase text-gray-200">
            <span className="w-2 h-2 rounded-full bg-[#F88913] animate-pulse" />
            Licensed Building Practitioners · {CONTACT_INFO.address.split(',')[0]}
          </p>

          <h1 className="hero-rise [animation-delay:.1s] mt-6 text-[2.75rem] sm:text-6xl md:text-7xl font-bold oswald uppercase leading-[0.95] tracking-tight">
            Built To Last.
            <br />
            <span className="text-[#F88913]">One Brick</span>
            <br />
            At A Time.
          </h1>

          <p className="hero-rise [animation-delay:.2s] mt-6 text-lg md:text-xl text-gray-300 max-w-xl font-light">
            Precision brick &amp; block for residential and commercial builds across Christchurch and Canterbury.
          </p>

          <div className="hero-rise [animation-delay:.3s] mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              to="/booking"
              className="group inline-flex items-center justify-center gap-3 bg-[#F88913] hover:bg-[#FFA43D] text-white px-8 py-4 rounded-md font-bold oswald uppercase tracking-wider transition-all hover:scale-[1.03] active:scale-95 shadow-[0_10px_40px_-10px_rgba(248,137,19,0.8)]"
            >
              Get a Free Quote
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={`tel:${tel}`}
              className="inline-flex items-center justify-center gap-3 border border-white/30 bg-white/5 backdrop-blur hover:bg-white hover:text-gray-900 px-8 py-4 rounded-md font-bold oswald uppercase tracking-wider transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
              </svg>
              {CONTACT_INFO.phone}
            </a>
          </div>

          <div className="hero-rise [animation-delay:.4s] mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <span className="text-[#F88913] tracking-tighter">★★★★★</span> 5.0 local rating
            </span>
            <span className="flex items-center gap-2"><Tick /> Fixed-price quotes</span>
            <span className="flex items-center gap-2"><Tick /> 10-year workmanship guarantee</span>
          </div>
        </div>

        {/* Layers 2-4: floating photo cards + at-a-glance card (desktop) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[560px]" aria-hidden="true">
          <div ref={set('cardB')} className="absolute right-0 top-4 w-[78%] will-change-transform">
            <div className="hero-rise [animation-delay:.35s] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 rotate-[2deg]">
              <img src={getAssetUrl(MASONRY_ASSETS.premium.floatB)} alt="" className="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
          <div ref={set('cardA')} className="absolute left-0 top-[46%] w-[62%] will-change-transform">
            <div className="hero-rise [animation-delay:.5s] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-gray-950 -rotate-[3deg]">
              <img src={getAssetUrl(MASONRY_ASSETS.premium.floatA)} alt="" className="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
          <div ref={set('glance')} className="absolute right-2 bottom-0 w-[58%] will-change-transform">
            <div className="hero-rise [animation-delay:.65s] rounded-xl bg-white/90 text-gray-900 backdrop-blur-md shadow-2xl p-5">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest">At a glance</span>
                <span className="w-2 h-2 rounded-full bg-[#F88913]" />
              </div>
              {GLANCE.map((g) => (
                <div key={g.label} className="flex justify-between py-1.5 text-sm">
                  <span className="text-gray-500">{g.label}</span>
                  <span className="font-bold oswald">{g.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

const Tick = () => (
  <svg className="w-4 h-4 text-[#F88913]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
  </svg>
);

export default ParallaxHero;
