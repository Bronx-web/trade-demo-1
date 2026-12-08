import React from 'react';
import { Check } from 'lucide-react';
import { BIZ, IMG, SERVICES } from '../../constants/west';
import { CtaBand, DemoTag, Eyebrow, PageHero } from '../../components/west/Layout';

const Services: React.FC = () => (
  <>
    <PageHero line1="What we" line2="build" tagline={['Brick', 'Block', 'Stone', 'Repairs']} img={IMG.whiteFeature} position="50% 45%" />

    <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
      <div className="text-center md:text-left">
      <Eyebrow>Services</Eyebrow>
      <p className="mt-4 mx-auto md:mx-0 max-w-2xl text-lg leading-relaxed text-ink/75">
        New homes, builders’ programmes and one-off jobs for homeowners across {BIZ.areas.join(', ')}, with free quotes on every job
      </p>
      </div>

      <div className="mt-16 space-y-20 md:space-y-28">
        {SERVICES.map((s, i) => (
          <article key={s.n} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className={`relative aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-paper ${i % 2 ? 'md:order-2' : ''}`}>
              <img src={s.img} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
              <DemoTag src={s.img} />
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-display uppercase text-4xl md:text-5xl leading-[0.95]">{s.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/75">{s.body}</p>
              <ul className="mt-6 inline-grid md:grid sm:grid-cols-2 gap-3 text-left">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>

    <CtaBand heading="Talk through your project" />
  </>
);

export default Services;
