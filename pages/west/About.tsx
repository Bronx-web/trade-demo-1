import React from 'react';
import { Check } from 'lucide-react';
import { BIZ, IMG, PILLARS, PROCESS } from '../../constants/west';
import { CtaBand, DemoTag, Eyebrow, PageHero, SlashLine } from '../../components/west/Layout';

const About: React.FC = () => (
  <>
    <PageHero line1="About" line2="Us." tagline={[...(BIZ.established ? ['Est. ' + BIZ.established] : []), BIZ.base, BIZ.region]} img={IMG.darkGable} position="50% 40%" />

    <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-[1fr_1.1fr] gap-12 md:gap-20 items-start">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper md:sticky md:top-28">
        <img src={IMG.trowel} alt={`${BIZ.short} on site`} className="w-full h-full object-cover" />
        <DemoTag src={IMG.trowel} />
      </div>
      <div className="text-center md:text-left">
        <Eyebrow>Who we are</Eyebrow>
        <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">
          {BIZ.aboutHeading}
        </h2>
        <SlashLine parts={['Brick', 'Block', 'Stone']} className="mt-4" />
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
          {BIZ.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <ul className="mt-8 inline-grid md:grid sm:grid-cols-2 gap-3 text-left">
          {BIZ.credentials.map((c) => (
            <li key={c} className="flex items-start gap-3 text-sm">
              <Check className="w-4 h-4 mt-0.5 shrink-0" /> {c}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="text-center md:text-left">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Three things, every job.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-10">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="border-t border-ink pt-6 text-center md:text-left">
              <h3 className="font-display uppercase text-3xl">{p.title}</h3>
              <p className="mt-3 text-ink/70">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
      <div className="text-center md:text-left">
      <Eyebrow>The process</Eyebrow>
      <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">From quote to clean-up.</h2>
      </div>
      <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
        {PROCESS.map((s) => (
          <li key={s.n} className="bg-white p-8 text-center md:text-left">
            <h3 className="font-display uppercase text-2xl">{s.title}</h3>
            <p className="mt-2 text-ink/70">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>

    <CtaBand heading="Ready when you are." cta="Discuss your project" />
  </>
);

export default About;
