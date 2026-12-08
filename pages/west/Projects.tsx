import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { IMG, PROJECTS, Project } from '../../constants/west';
import { CtaBand, DemoTag, PageHero } from '../../components/west/Layout';

const FILTERS = ['All', 'Brick', 'Block', 'Stone', 'Repairs'] as const;
type Filter = (typeof FILTERS)[number];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<number | null>(null);
  const list: Project[] = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tag === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % list.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + list.length) % list.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, list.length]);

  return (
    <>
      <PageHero line1="Selected" line2="work." tagline={['New builds', 'Feature brick', 'Repairs']} img={IMG.blackHome2} position="50% 60%" />

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24">
        <div className="flex flex-wrap justify-center md:justify-start gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border ${
                filter === f ? 'bg-ink text-white border-ink' : 'border-line hover:border-ink'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {list.map((p, i) => (
            <button key={p.title} onClick={() => setOpen(i)} className="group mb-5 block w-full break-inside-avoid text-left">
              <div className="relative overflow-hidden bg-paper">
                <img src={p.img} alt={p.title} loading="lazy" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]" />
                <DemoTag src={p.img} />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <p className="font-display uppercase text-lg">{p.title}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-ink/50 shrink-0">
                  {p.tag} · {p.place}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {open !== null && list[open] && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="absolute top-5 right-5 text-white p-2" aria-label="Close" onClick={() => setOpen(null)}>
            <X className="w-8 h-8" />
          </button>
          <button
            className="absolute left-3 md:left-8 text-white p-3"
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length); }}
          >
            <ArrowLeft className="w-7 h-7" />
          </button>
          <figure className="max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={list[open].img} alt={list[open].title} className="max-h-[80vh] max-w-[88vw] object-contain mx-auto" />
            <figcaption className="mt-4 text-center text-white">
              <span className="font-display uppercase text-xl">{list[open].title}</span>
              <span className="block text-xs uppercase tracking-[0.16em] text-white/60 mt-1">
                {list[open].tag} · {list[open].place}
              </span>
            </figcaption>
          </figure>
          <button
            className="absolute right-3 md:right-8 text-white p-3"
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % list.length); }}
          >
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>
      )}

      <CtaBand heading="A closer look at your job?" />
    </>
  );
};

export default Projects;
