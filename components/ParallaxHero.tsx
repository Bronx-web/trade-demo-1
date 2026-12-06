import React from 'react';
import { Link } from 'react-router-dom';
import { MASONRY_ASSETS, getAssetUrl } from '../constants/images';
import { CONTACT_INFO } from '../constants';
import { useParallax } from '../hooks/useParallax';

/**
 * Home hero: full-bleed photo that drifts slowly behind copy that moves
 * slightly faster on scroll (layered-depth parallax).
 */
const ParallaxHero: React.FC = () => {
  const layer = useParallax({ bg: 0.35, copy: -0.12 });
  const tel = CONTACT_INFO.phone.replace(/[^\d+]/g, '');

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gray-950 text-white">
      {/* Background photo (oversized so the drift never shows an edge) */}
      <div ref={layer('bg')} className="absolute inset-x-0 -top-[6%] h-[118%] will-change-transform" aria-hidden="true">
        <img
          src={getAssetUrl(MASONRY_ASSETS.premium.heroBg)}
          alt=""
          className="w-full h-full object-cover hero-kenburns"
          fetchPriority="high"
        />
      </div>
      {/* Readability gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/65 to-gray-950/10" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-950/80 to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 lg:py-28">
        <div ref={layer('copy')} className="max-w-3xl will-change-transform">
          <h1 className="hero-rise text-[2.75rem] sm:text-6xl md:text-7xl font-bold oswald uppercase leading-[0.95] tracking-tight">
            Built To Last.
            <br />
            <span className="text-[#F88913]">One Brick</span>
            <br />
            At A Time.
          </h1>

          <p className="hero-rise [animation-delay:.15s] mt-6 text-lg md:text-xl text-gray-300 max-w-xl font-light">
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

          <div className="hero-rise [animation-delay:.45s] mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-gray-300">
            {/* Answers the top homeowner complaints: delays/no-shows, poor communication, price creep */}
            <span className="flex items-center gap-2"><Tick /> Quick turnarounds, done on schedule</span>
            <span className="flex items-center gap-2"><Tick /> Quick replies, clear updates</span>
            <span className="flex items-center gap-2"><Tick /> Honest quotes, no surprise costs</span>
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
