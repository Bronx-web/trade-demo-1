import React from 'react';
import { BIZ, LOGO } from '../../constants/west';

// Client logo, or an obvious "YOUR LOGO" placeholder box when LOGO paths are empty.
const SiteLogo: React.FC<{ light?: boolean; className?: string }> = ({ light, className = '' }) => {
  const src = light ? LOGO.light : LOGO.dark;
  if (src) return <img src={src} alt={BIZ.name} className={`object-contain ${className}`} />;
  return (
    <span
      role="img"
      aria-label="Logo placeholder"
      className={`aspect-square inline-flex items-center justify-center border-2 border-dashed font-display uppercase text-[10px] leading-tight text-center tracking-widest ${
        light ? 'border-white/60 text-white/80' : 'border-ink/40 text-ink/60'
      } ${className}`}
    >
      Your
      <br />
      Logo
    </span>
  );
};

export default SiteLogo;
