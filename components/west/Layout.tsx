import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight, Facebook } from 'lucide-react';
import { BIZ, NAV, isDemo } from '../../constants/west';
import SiteLogo from './SiteLogo';

/* ---------- small shared bits ---------- */

export const Arrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ArrowUpRight className={`inline-block w-[1em] h-[1em] -mt-[0.15em] ${className}`} strokeWidth={2.25} />
);

/** Small label above a heading. Hidden on screen (reads as template filler) but kept for screen readers and search engines. */
export const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children }) => (
  <p className="sr-only">{children}</p>
);

/** Visible small uppercase label, e.g. footer column titles. */
export const Label: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <p className={`w-eyebrow ${light ? 'text-white/70' : 'text-ink/60'}`}>{children}</p>
);

/** Keyword line, e.g. "Bricklaying, Town, Region". Hidden on screen, kept for search engines. */
export const SlashLine: React.FC<{ parts: string[]; light?: boolean; className?: string }> = ({ parts }) => (
  <p className="sr-only">{parts.join(', ')}</p>
);

export const Button: React.FC<{
  to?: string;
  href?: string;
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'outline-light' | 'outline-dark';
  className?: string;
}> = ({ to, href, children, variant = 'dark', className = '' }) => {
  const styles = {
    dark: 'bg-ink text-white hover:bg-black',
    light: 'bg-white text-ink hover:bg-paper',
    'outline-light': 'border border-white/60 text-white hover:bg-white hover:text-ink',
    'outline-dark': 'border border-ink text-ink hover:bg-ink hover:text-white',
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 ${className} px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition-colors ${styles}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return (
    <a href={href} className={cls} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
};

/** "Demo image" tag over a stock photo. Parent must be positioned (relative/absolute). */
export const DemoTag: React.FC<{ src: string }> = ({ src }) =>
  isDemo(src) ? (
    <span className="absolute top-3 right-3 z-10 bg-black/70 text-white text-[10px] font-semibold uppercase tracking-[0.2em] px-2 py-1 pointer-events-none">
      Demo image
    </span>
  ) : null;

/* ---------- review bits ---------- */

const AVATAR_COLOURS = ['#9a3b2e', '#3d5a4a', '#5b4a8a', '#a06a1f', '#2f4f6f'];

/** Reviewer picture: their photo when given, otherwise a coloured circle with their initial (as Google shows it). */
export const ReviewAvatar: React.FC<{ who: string; src?: string; index: number }> = ({ who, src, index }) =>
  src ? (
    <img src={src} alt="" className="w-11 h-11 rounded-full object-cover shrink-0" loading="lazy" />
  ) : (
    <span
      aria-hidden="true"
      className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center text-white font-semibold text-lg"
      style={{ backgroundColor: AVATAR_COLOURS[index % AVATAR_COLOURS.length] }}
    >
      {who.trim().charAt(0).toUpperCase()}
    </span>
  );

/** Logo of the site the review came from (Google "G", otherwise nothing). */
export const ReviewSource: React.FC<{ where: string }> = ({ where }) =>
  /google/i.test(where) ? (
    <svg viewBox="0 0 48 48" className="w-6 h-6 shrink-0" role="img" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  ) : null;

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
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0" aria-label={`${BIZ.short} home`}>
          <SiteLogo className="h-11 sm:h-14 w-auto shrink-0" />
          <span className="block leading-none min-w-0">
            <span className="block font-display text-lg sm:text-xl tracking-wide uppercase truncate">{BIZ.short}</span>
            <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-ink/60 mt-1 truncate">{BIZ.region}{BIZ.established ? ` · Since ${BIZ.established}` : ''}</span>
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
    <div className="absolute inset-x-0 top-0 mx-auto max-w-7xl"><DemoTag src={img} /></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
    <div className="relative h-full mx-auto max-w-7xl px-5 md:px-8 flex flex-col justify-end pb-14 md:pb-20 text-center md:text-left">
      <SlashLine parts={tagline} light />
      <h1 className="font-display uppercase text-white leading-[0.9] text-6xl sm:text-7xl md:text-8xl">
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
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-[1fr_auto] gap-10 items-end text-center md:text-left">
      <div>
        <Eyebrow light>Free quotes · {BIZ.areas.join(' · ')}</Eyebrow>
        <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.95]">{heading}</h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button to="/contact" variant="light" className="w-full sm:w-auto">
          {cta} <Arrow />
        </Button>
        <Button href={BIZ.phoneHref} variant="outline-light" className="w-full sm:w-auto">
          <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
        </Button>
      </div>
    </div>
  </section>
);

/* ---------- footer ---------- */

export const Footer: React.FC = () => (
  <footer className="bg-black text-white/80">
    <div className="mx-auto max-w-7xl px-6 md:px-8 py-14 md:py-16 grid gap-10 md:gap-12 md:grid-cols-[1.2fr_1fr_1fr] text-center md:text-left">
      <div className="flex flex-col items-center md:items-start">
        <SiteLogo light className="h-32 w-auto" />
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
          {BIZ.footerBlurb}
        </p>
      </div>
      <div>
        <Label light>Contact</Label>
        {/* mobile: big tap targets */}
        <div className="mt-4 grid gap-3 md:hidden">
          <a href={BIZ.phoneHref} className="flex items-center justify-center gap-2 bg-white text-ink py-3.5 text-sm font-semibold uppercase tracking-[0.12em]">
            <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
          </a>
          <div className={`grid gap-3 ${BIZ.facebookHref ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <a href={BIZ.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border border-white/30 py-3 text-sm">
              WhatsApp
            </a>
            {BIZ.facebookHref && (
              <a href={BIZ.facebookHref} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border border-white/30 py-3 text-sm">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            )}
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-sm hidden md:block">
          <li><a href={BIZ.phoneHref} className="hover:text-white">{BIZ.phoneDisplay}</a></li>
          <li><a href={BIZ.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a></li>
          {BIZ.facebookHref && (
            <li>
              <a href={BIZ.facebookHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            </li>
          )}
        </ul>
      </div>
      <div>
        <Label light>Site</Label>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm md:block md:space-y-2">
          {NAV.map((l) => (
            <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 flex flex-col md:flex-row gap-1 md:gap-2 justify-between text-center md:text-left text-xs text-white/50">
        <p>© {new Date().getFullYear()} {BIZ.name}</p>
        <p>{BIZ.base} · {BIZ.region} · New Zealand</p>
      </div>
    </div>
  </footer>
);

/** Thin banner marking this as an unpublished preview. Remove at launch. */
export const PreviewStrip: React.FC = () => (
  <div className="bg-[#f3f1ec] text-ink/70 text-[11px] uppercase tracking-[0.2em] text-center py-2 px-4">
    Website preview for {BIZ.name}: not live yet, anything tagged demo is an example
  </div>
);
