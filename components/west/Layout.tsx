import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight, Facebook } from 'lucide-react';
import { BIZ, IMG, NAV } from '../../constants/west';

/* ---------- small shared bits ---------- */

export const Arrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ArrowUpRight className={`inline-block w-[1em] h-[1em] -mt-[0.15em] ${className}`} strokeWidth={2.25} />
);

export const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <p className={`w-eyebrow ${light ? 'text-white/70' : 'text-ink/60'}`}>{children}</p>
);

/** Slash-separated keyword line, e.g. "Bricklaying / Hamilton / Waikato". */
export const SlashLine: React.FC<{ parts: string[]; light?: boolean; className?: string }> = ({ parts, light, className = '' }) => (
  <p className={`w-eyebrow ${light ? 'text-white/80' : 'text-ink/60'} ${className}`}>
    {parts.map((p, i) => (
      <React.Fragment key={p}>
        {i > 0 && <span className="mx-2 opacity-50">/</span>}
        {p}
      </React.Fragment>
    ))}
  </p>
);

export const Button: React.FC<{
  to?: string;
  href?: string;
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'outline-light' | 'outline-dark';
}> = ({ to, href, children, variant = 'dark' }) => {
  const styles = {
    dark: 'bg-ink text-white hover:bg-black',
    light: 'bg-white text-ink hover:bg-paper',
    'outline-light': 'border border-white/60 text-white hover:bg-white hover:text-ink',
    'outline-dark': 'border border-ink text-ink hover:bg-ink hover:text-white',
  }[variant];
  const cls = `inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition-colors ${styles}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return (
    <a href={href} className={cls} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
};

/* ---------- header ---------- */

export const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,0.08)]' : ''}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 bg-ink text-white px-3 py-2">
        Skip to content
      </a>
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label={`${BIZ.short} home`}>
          <img src={IMG.logoBlack} alt="" className="h-14 w-14 object-contain" />
          <span className="hidden sm:block leading-none">
            <span className="block font-display text-xl tracking-wide uppercase">West Bricklaying</span>
            <span className="block text-[11px] uppercase tracking-[0.3em] text-ink/60 mt-1">Waikato · Est. {BIZ.established}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {NAV.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `group text-sm uppercase tracking-[0.14em] ${isActive ? 'text-ink' : 'text-ink/60 hover:text-ink'}`
              }
            >
              {({ isActive }) => (
                <span className="flex items-baseline gap-1.5">
                  <span className="text-[10px] text-ink/40">{l.n}</span>
                  <span className={`border-b ${isActive ? 'border-ink' : 'border-transparent group-hover:border-ink/40'}`}>{l.label}</span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={BIZ.phoneHref}
            className="hidden md:inline-flex items-center gap-2 bg-ink text-white px-4 py-2.5 text-sm font-semibold tracking-wide hover:bg-black"
          >
            <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
          </a>
          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-white">
          <nav className="mx-auto max-w-7xl px-5 py-4 flex flex-col" aria-label="Mobile">
            {NAV.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className="flex items-baseline gap-3 py-3 border-b border-line last:border-0">
                <span className="text-xs text-ink/40">{l.n}</span>
                <span className="font-display text-2xl uppercase">{l.label}</span>
              </NavLink>
            ))}
            <a href={BIZ.phoneHref} className="mt-4 inline-flex justify-center items-center gap-2 bg-ink text-white px-4 py-3.5 font-semibold">
              <Phone className="w-4 h-4" /> Call {BIZ.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

/* ---------- page hero (subpages) ---------- */

export const PageHero: React.FC<{ line1: string; line2: string; tagline: string[]; img: string; position?: string }> = ({
  line1,
  line2,
  tagline,
  img,
  position = 'center',
}) => (
  <section className="relative h-[62vh] min-h-[420px] max-h-[640px] bg-ink overflow-hidden">
    <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" style={{ objectPosition: position }} />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
    <div className="relative h-full mx-auto max-w-7xl px-5 md:px-8 flex flex-col justify-end pb-14 md:pb-20">
      <SlashLine parts={tagline} light />
      <h1 className="mt-4 font-display uppercase text-white leading-[0.9] text-6xl sm:text-7xl md:text-8xl">
        {line1}
        <br />
        {line2}
      </h1>
    </div>
  </section>
);

/* ---------- closing CTA band ---------- */

export const CtaBand: React.FC<{ heading: string; cta?: string }> = ({ heading, cta = 'Get in touch' }) => (
  <section className="bg-ink text-white">
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-[1fr_auto] gap-10 items-end">
      <div>
        <Eyebrow light>Free quotes · {BIZ.areas.join(' · ')}</Eyebrow>
        <h2 className="mt-4 font-display uppercase text-5xl md:text-7xl leading-[0.95]">{heading}</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button to="/contact" variant="light">
          {cta} <Arrow />
        </Button>
        <Button href={BIZ.phoneHref} variant="outline-light">
          <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
        </Button>
      </div>
    </div>
  </section>
);

/* ---------- footer ---------- */

export const Footer: React.FC = () => (
  <footer className="bg-black text-white/80">
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
      <div>
        <img src={IMG.logoWhite} alt={BIZ.name} className="h-28 w-28 object-contain" />
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
          Brick, block and stone work for homes and builders across the {BIZ.region}. Est. {BIZ.established}.
        </p>
      </div>
      <div>
        <Eyebrow light>Contact</Eyebrow>
        <ul className="mt-4 space-y-2 text-sm">
          <li><a href={BIZ.phoneHref} className="hover:text-white">{BIZ.phoneDisplay}</a></li>
          <li><a href={BIZ.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a></li>
          <li>
            <a href={BIZ.facebookHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Facebook className="w-4 h-4" /> Facebook
            </a>
          </li>
        </ul>
      </div>
      <div>
        <Eyebrow light>Site</Eyebrow>
        <ul className="mt-4 space-y-2 text-sm">
          {NAV.map((l) => (
            <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 flex flex-col md:flex-row gap-2 justify-between text-xs text-white/50">
        <p>© {new Date().getFullYear()} {BIZ.name}</p>
        <p>{BIZ.base} · {BIZ.region} · New Zealand</p>
      </div>
    </div>
  </footer>
);

/** Thin banner marking this as an unpublished preview. Remove at launch. */
export const PreviewStrip: React.FC = () => (
  <div className="bg-[#f3f1ec] text-ink/70 text-[11px] uppercase tracking-[0.2em] text-center py-2 px-4">
    Website preview for {BIZ.name}: not live yet
  </div>
);
