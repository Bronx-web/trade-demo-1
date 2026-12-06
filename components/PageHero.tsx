import React from 'react';
import { useParallax } from '../hooks/useParallax';

/**
 * Inner-page parallax hero (About, Careers, ...).
 * Full-bleed photo drifts slowly behind centred title + subtitle.
 */
interface PageHeroProps {
  image: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
}

const PageHero: React.FC<PageHeroProps> = ({ image, title, subtitle }) => {
  const layer = useParallax({ bg: 0.3, copy: -0.1 });

  return (
    <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden bg-gray-950 text-white">
      <div ref={layer('bg')} className="absolute inset-x-0 -top-[8%] h-[120%] will-change-transform" aria-hidden="true">
        <img src={image} alt="" className="w-full h-full object-cover hero-kenburns" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/50 to-gray-950/20" aria-hidden="true" />
      <div ref={layer('copy')} className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 pb-24 md:pb-28 text-center will-change-transform">
        <h1 className="hero-rise text-5xl md:text-7xl font-bold oswald uppercase tracking-tight leading-none">{title}</h1>
        {subtitle && (
          <p className="hero-rise [animation-delay:.2s] mt-5 text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
