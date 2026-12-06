import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Star } from 'lucide-react';
import { BIZ, IMG, SERVICES, FEATURED, REVIEWS, PILLARS, PROJECTS } from '../../constants/west';
import { Arrow, Button, CtaBand, Eyebrow, SlashLine } from '../../components/west/Layout';
import { Reveal, prefersReducedMotion, useParallax } from '../../components/west/Motion';

// Hero slideshow: his strongest finished jobs, each with a short caption.
const HERO_SLIDES = [
  { img: IMG.hero, title: 'Black-on-black veneer', place: 'Waikato', pos: '50% 62%' },
  { img: IMG.whiteFeature, title: 'White brick feature home', place: 'Hamilton', pos: '50% 55%' },
  { img: IMG.redHome, title: 'Red brick new build', place: 'Hamilton', pos: '50% 60%' },
  { img: IMG.darkGable, title: 'Charcoal brick gable', place: 'Waikato', pos: '50% 45%' },
  { img: IMG.blackHome2, title: 'Black brick home', place: 'Waikato', pos: '50% 60%' },
];
const SLIDE_MS = 6000;

// Thumbnails for the auto-scrolling work strip under the hero.
const STRIP = PROJECTS.slice(0, 12);

const Home: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const f = FEATURED[slide];
  const go = (d: number) => setSlide((s) => (s + d + FEATURED.length) % FEATURED.length);

  const [hero, setHero] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = window.setTimeout(() => setHero((h) => (h + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [hero]);
  const parallax = useParallax<HTMLDivElement>(0.35);
  const cur = HERO_SLIDES[hero];

  return (
    <>
      {/* 1. Hero: crossfading work slideshow with Ken Burns zoom + scroll parallax */}
      <section className="relative h-[calc(100svh-7rem)] min-h-[520px] bg-ink overflow-hidden">
        <div ref={parallax} className="absolute inset-0 will-change-transform">
          {HERO_SLIDES.map((s, i) => (
            <div key={s.img} className={`w-slide absolute inset-0 overflow-hidden ${i === hero ? 'is-on' : ''}`} aria-hidden={i !== hero}>
              <img
                src={s.img}
                alt={i === hero ? `${s.title}, ${s.place}. Built by West Bricklaying` : ''}
                className="w-full h-full object-cover"
                style={{ objectPosition: s.pos }}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

        <div className="relative h-full mx-auto max-w-7xl px-5 md:px-8 flex flex-col justify-end pb-8 md:pb-16">
          <div className="hidden sm:block">
            <SlashLine parts={['Bricklaying', BIZ.base, BIZ.region]} light />
          </div>
          <h1 className="sm:mt-5 font-display uppercase text-white leading-[0.88] text-[15vw] sm:text-8xl md:text-[9rem] overflow-hidden">
            <span className="block w-rise">Laid level.</span>
            <span className="block w-rise" style={{ animationDelay: '150ms' }}>
              Built solid.
            </span>
          </h1>
          <div className="mt-6 md:mt-8 grid md:grid-cols-[1fr_auto] gap-6 md:gap-8 items-end">
            <p className="hidden sm:block max-w-lg text-white/85 text-lg leading-relaxed">
              Brick, block and stone work across the {BIZ.region}. Trade-qualified, Master Brick & Blocklayers member, laying
              since {BIZ.established}.
            </p>
            <div className="flex gap-3">
              <Button to="/projects" variant="light">
                See the work <Arrow />
              </Button>
              <Button href={BIZ.phoneHref} variant="outline-light">
                <Phone className="w-4 h-4" /> <span className="sm:hidden">Call</span>
                <span className="hidden sm:inline">{BIZ.phoneDisplay}</span>
              </Button>
            </div>
          </div>

          {/* current project caption + progress */}
          <div className="mt-6 md:mt-10 flex items-center gap-4 text-white">
            <p key={hero} className="text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/80 animate-in fade-in duration-700 truncate">
              {cur.title}<span className="hidden sm:inline"> · {cur.place}</span>
            </p>
            <div className="ml-auto flex gap-1.5 shrink-0">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.img}
                  onClick={() => setHero(i)}
                  aria-label={`Show ${s.title}`}
                  className="relative h-[3px] w-4 sm:w-10 bg-white/30 overflow-hidden"
                >
                  {i === hero && <span key={hero} className="w-progress absolute inset-0 bg-white" />}
                  {i < hero && <span className="absolute inset-0 bg-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work strip: auto-scrolling thumbnails */}
      <section className="bg-ink py-3 overflow-hidden" aria-label="Recent work">
        <Link to="/projects" className="marquee-track w-marquee gap-3">
          {[...STRIP, ...STRIP].map((p, i) => (
            <div key={i} className="relative h-24 w-36 sm:h-32 sm:w-48 shrink-0 overflow-hidden" aria-hidden={i >= STRIP.length}>
              <img src={p.img} alt={i < STRIP.length ? p.title : ''} loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </Link>
      </section>

      {/* Rating strip */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-wrap gap-x-10 gap-y-2 items-center text-sm">
          <span className="flex items-center gap-2">
            <span className="flex text-ink">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</span>
            <strong>{BIZ.ratings.google.score}</strong> on Google ({BIZ.ratings.google.count} reviews)
          </span>
          <span><strong>{BIZ.ratings.builderscrack.score}</strong> on Builderscrack ({BIZ.ratings.builderscrack.count} reviews)</span>
          <span className="text-ink/60">Master Brick & Blocklayers member</span>
          <span className="text-ink/60">Public liability insured</span>
        </div>
      </section>

      {/* 2. Our standard */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <Reveal className="aspect-[4/5] overflow-hidden bg-paper">
          <img src={IMG.redGable} alt="Red clay brick gable and pillar" className="w-full h-full object-cover" loading="lazy" />
        </Reveal>
        <Reveal delay={120}>
          <Eyebrow>Our standard</Eyebrow>
          <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">
            Every course
            <br />
            checked.
          </h2>
          <SlashLine parts={['Set-out', 'Joints', 'Clean-up']} className="mt-4" />
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            West Bricklaying is a Hamilton crew that has been laying brick and block around the {BIZ.region} since{' '}
            {BIZ.established}. Red clay, black-on-black, painted brick, blockwork and stone: we take on the full range and finish
            every job the same way, square, clean and on programme.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Builders get a bricklayer who turns up and keeps the site tidy. Homeowners get straight answers and a free quote.
          </p>
          <div className="mt-8">
            <Button to="/about" variant="outline-dark">
              About us <Arrow />
            </Button>
          </div>
        </Reveal>
      </section>

      {/* 3. Services */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <Reveal><h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Brick. Block. Stone.</h2></Reveal>
            </div>
            <Link to="/services" className="text-sm uppercase tracking-[0.14em] border-b border-ink pb-1">
              All services <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
              <Link to="/services" className="group block h-full bg-white">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display uppercase text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.line}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.14em]">
                    Learn more <Arrow />
                  </p>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured projects */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Featured work</Eyebrow>
            <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Recent builds.</h2>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous project" className="p-3 border border-ink hover:bg-ink hover:text-white">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button onClick={() => go(1)} aria-label="Next project" className="p-3 border border-ink hover:bg-ink hover:text-white">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <Reveal>
        <div key={slide} className="mt-12 grid md:grid-cols-[1.6fr_1fr] gap-6 animate-in fade-in duration-500">
          <div className="aspect-[4/3] md:aspect-auto md:h-[560px] overflow-hidden bg-paper">
            <img src={f.main} alt={f.title} className="w-full h-full object-cover" style={{ objectPosition: '50% 65%' }} />
          </div>
          <div className="flex flex-col gap-6">
            <div className="aspect-[4/3] md:aspect-auto md:h-[360px] overflow-hidden bg-paper">
              <img src={f.detail} alt={`${f.title}, detail`} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Featured project</p>
              <h3 className="mt-2 font-display uppercase text-3xl">{f.title}</h3>
              <p className="mt-2 text-ink/70">{f.note}</p>
              <Link to="/projects" className="mt-4 inline-block text-sm uppercase tracking-[0.14em] border-b border-ink pb-1">
                All projects <Arrow />
              </Link>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* 5. Pillars band */}
      <section className="relative bg-ink text-white overflow-hidden">
        <img src={IMG.texture} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-3 gap-10">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="border-t border-white/40 pt-6">
              <h3 className="font-display uppercase text-4xl">{p.title}</h3>
              <p className="mt-3 text-white/75">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
          <Eyebrow>What clients say</Eyebrow>
          <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Word gets around.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal as="figure" key={r.who} delay={i * 120} className="bg-white p-8 flex flex-col">
                <span className="flex text-ink">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</span>
                <blockquote className="mt-5 text-lg leading-relaxed flex-1">“{r.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-ink/60">
                  {r.who} · {r.where}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <CtaBand heading="Got a build coming up?" />
    </>
  );
};

export default Home;
