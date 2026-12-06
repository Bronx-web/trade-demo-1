import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Star } from 'lucide-react';
import { BIZ, IMG, SERVICES, FEATURED, REVIEWS, PILLARS } from '../../constants/west';
import { Arrow, Button, CtaBand, Eyebrow, SlashLine } from '../../components/west/Layout';

const Home: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const f = FEATURED[slide];
  const go = (d: number) => setSlide((s) => (s + d + FEATURED.length) % FEATURED.length);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative h-[calc(100svh-7rem)] min-h-[560px] bg-ink overflow-hidden">
        <img
          src={IMG.hero}
          alt="Black brick veneer home with timber accents, built by West Bricklaying"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 62%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
        <div className="relative h-full mx-auto max-w-7xl px-5 md:px-8 flex flex-col justify-end pb-14 md:pb-20">
          <SlashLine parts={['Bricklaying', BIZ.base, BIZ.region]} light />
          <h1 className="mt-5 font-display uppercase text-white leading-[0.88] text-[17vw] sm:text-8xl md:text-[9rem]">
            Laid level.
            <br />
            Built solid.
          </h1>
          <div className="mt-8 grid md:grid-cols-[1fr_auto] gap-8 items-end">
            <p className="max-w-lg text-white/85 text-lg leading-relaxed">
              Brick, block and stone work for new homes, builders and homeowners across the {BIZ.region}. Trade-qualified, Master
              Brick & Blocklayers member, laying since {BIZ.established}.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/projects" variant="light">
                See the work <Arrow />
              </Button>
              <Button href={BIZ.phoneHref} variant="outline-light">
                <Phone className="w-4 h-4" /> {BIZ.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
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
        <div className="aspect-[4/5] overflow-hidden bg-paper">
          <img src={IMG.redGable} alt="Red clay brick gable and pillar" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div>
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
        </div>
      </section>

      {/* 3. Services */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Brick. Block. Stone.</h2>
            </div>
            <Link to="/services" className="text-sm uppercase tracking-[0.14em] border-b border-ink pb-1">
              All services <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <Link key={s.n} to="/services" className="group bg-white">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="text-xs text-ink/50">{s.n}</p>
                  <h3 className="mt-1 font-display uppercase text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.line}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.14em]">
                    Learn more <Arrow />
                  </p>
                </div>
              </Link>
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
            <span className="text-sm tabular-nums text-ink/60">
              0{slide + 1} / 0{FEATURED.length}
            </span>
            <button onClick={() => go(-1)} aria-label="Previous project" className="p-3 border border-ink hover:bg-ink hover:text-white">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button onClick={() => go(1)} aria-label="Next project" className="p-3 border border-ink hover:bg-ink hover:text-white">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div key={slide} className="mt-12 grid md:grid-cols-[1.6fr_1fr] gap-6 animate-in fade-in duration-500">
          <div className="aspect-[4/3] md:aspect-auto md:h-[560px] overflow-hidden bg-paper">
            <img src={f.main} alt={f.title} className="w-full h-full object-cover" style={{ objectPosition: '50% 65%' }} />
          </div>
          <div className="flex flex-col gap-6">
            <div className="aspect-[4/3] md:aspect-auto md:h-[360px] overflow-hidden bg-paper">
              <img src={f.detail} alt={`${f.title}, detail`} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Featured / 0{slide + 1}</p>
              <h3 className="mt-2 font-display uppercase text-3xl">{f.title}</h3>
              <p className="mt-2 text-ink/70">{f.note}</p>
              <Link to="/projects" className="mt-4 inline-block text-sm uppercase tracking-[0.14em] border-b border-ink pb-1">
                All projects <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Pillars band */}
      <section className="relative bg-ink text-white overflow-hidden">
        <img src={IMG.texture} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-3 gap-10">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="border-t border-white/40 pt-6">
              <p className="text-xs text-white/60">0{i + 1}</p>
              <h3 className="mt-2 font-display uppercase text-4xl">{p.title}</h3>
              <p className="mt-3 text-white/75">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
          <Eyebrow>What clients say</Eyebrow>
          <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Word gets around.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <figure key={r.who} className="bg-white p-8 flex flex-col">
                <span className="flex text-ink">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</span>
                <blockquote className="mt-5 text-lg leading-relaxed flex-1">“{r.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-ink/60">
                  {r.who} · {r.where}
                </figcaption>
              </figure>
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
