import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Premium Home sections: animated trust stats, testimonial carousel, quote CTA band.
 * Testimonial carousel adapted from 21st.dev "Testimonials Section with Logo Marquee"
 * (snap-scroll cards, star ratings, arrows + dots pager), restyled to site brand.
 *
 * PLACEHOLDER CONTENT: STATS and TESTIMONIALS below are demo copy.
 * Replace with the client's real numbers and genuine reviews before going live.
 */

const STATS = [
  { value: 15, suffix: '+', label: 'Years on the tools' },
  { value: 350, suffix: '+', label: 'Projects completed' },
  { value: 10, suffix: 'yr', label: 'Workmanship guarantee' },
  { value: 5, suffix: '.0', star: true, label: 'Average client rating' },
];

const TESTIMONIALS = [
  { quote: 'Lines are dead straight and the site was spotless every afternoon. Our new brick front looks better than the render.', name: 'Sarah M.', role: 'Homeowner, Rolleston', rating: 5 },
  { quote: 'Turned up when they said, priced it fairly, and finished a week early. Will use again on our next build.', name: 'James T.', role: 'Builder, Christchurch', rating: 5 },
  { quote: 'The outdoor fireplace is the centrepiece of our backyard now. Real craftsmanship and a great team to deal with.', name: 'Priya & Ben K.', role: 'Homeowners, Lincoln', rating: 5 },
  { quote: 'Block retaining wall went in through a tight access with zero fuss. Engineer signed it off first time.', name: 'Mark R.', role: 'Developer, Selwyn', rating: 5 },
  { quote: 'Heritage repoint done with real care. Colour match on the mortar is spot on, you cannot tell old from new.', name: 'Helen W.', role: 'Homeowner, Merivale', rating: 5 },
];

/* ---------- hooks ---------- */

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver !== 'function') return setInView(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return { ref, inView };
}

const CountUp: React.FC<{ to: number; start: boolean; duration?: number }> = ({ to, start, duration = 1600 }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to, duration]);
  return <>{n}</>;
};

/* ---------- Stats bar ---------- */

export const StatsBar: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section className="relative z-20 bg-white px-6 sm:px-8 lg:px-12"><div className="-mt-12 md:-mt-14">
      <div
        ref={ref}
        className={`reveal ${inView ? 'is-in' : ''} max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100 overflow-hidden`}
      >
        {STATS.map((s) => (
          <div key={s.label} className="p-6 md:p-8 text-center group">
            <p className="text-3xl md:text-5xl font-bold oswald text-gray-900">
              <CountUp to={s.value} start={inView} />
              <span className={s.star ? 'text-gray-900' : 'text-[#F88913]'}>{s.suffix}</span>
              {s.star && <span className="text-[#F88913]">★</span>}
            </p>
            <p className="mt-2 text-xs md:text-sm font-semibold uppercase tracking-widest text-gray-500">{s.label}</p>
            <span className="block mx-auto mt-4 h-0.5 w-8 bg-[#F88913] transition-all duration-500 group-hover:w-16" />
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

/* ---------- Testimonials ---------- */

const Star: React.FC<{ off?: boolean }> = ({ off }) => (
  <svg className={off ? 'text-gray-300' : 'text-[#F88913]'} width="16" height="16" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M6 .8 7.6 4.2l3.6.4-2.7 2.5.8 3.6L6 8.9 2.7 10.7l.8-3.6L.8 4.6l3.6-.4z" fill="currentColor" />
  </svg>
);

export const Testimonials: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState({ i: 0, n: 1 });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const read = () => {
      const card = el.firstElementChild as HTMLElement | null;
      const per = Math.max(1, Math.round(el.clientWidth / Math.max(1, card?.offsetWidth ?? el.clientWidth)));
      const n = Math.max(1, Math.ceil(TESTIMONIALS.length / per));
      const i = Math.min(n - 1, Math.max(0, Math.round(el.scrollLeft / Math.max(1, el.clientWidth - 1))));
      setPage({ i, n });
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      el.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, []);

  const turn = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: 'smooth' });
    else el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div ref={ref} className={`reveal ${inView ? 'is-in' : ''} max-w-7xl mx-auto px-6 sm:px-8 lg:px-12`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#F88913] font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-3">Client Reviews</p>
            <h2 className="text-4xl md:text-5xl font-bold oswald uppercase text-gray-900 leading-tight">
              Trusted Across <span className="text-gray-300">Canterbury</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}
            </div>
            <span className="text-sm font-semibold text-gray-600">5.0 from local homeowners & builders</span>
          </div>
        </div>
        {/* DEMO ONLY: remove this note once real reviews replace TESTIMONIALS */}
        <p className="-mt-8 mb-8 text-xs italic text-gray-400">Example reviews. Your real Google reviews will go here.</p>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Testimonials"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              turn(e.key === 'ArrowRight' ? 1 : -1);
            }
          }}
          className="snap-track grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc((100%-1.5rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)] gap-6 overflow-x-auto snap-x snap-mandatory py-3 px-1 focus:outline-none"
        >
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="snap-start flex flex-col gap-5 min-h-[260px] p-7 rounded-2xl bg-gray-50 border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:border-[#F88913]/40"
            >
              <div className="flex gap-0.5" role="img" aria-label={`${t.rating} out of 5`}>
                {[0, 1, 2, 3, 4].map((s) => <Star key={s} off={s >= t.rating} />)}
              </div>
              <blockquote className="relative text-gray-800 text-base md:text-lg leading-relaxed">
                <span className="absolute -top-4 -left-1 text-6xl leading-none text-[#F88913]/20 oswald" aria-hidden="true">“</span>
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold oswald">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-gray-900">{t.name}</span>
                  <span className="block text-xs text-gray-500">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {page.n > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            <button type="button" onClick={() => turn(-1)} aria-label="Previous testimonials" className="w-10 h-10 rounded-full border border-gray-300 text-gray-600 hover:border-[#F88913] hover:bg-[#F88913] hover:text-white transition-all">
              ←
            </button>
            <div className="flex gap-1.5">
              {Array.from({ length: page.n }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Page ${i + 1}`}
                  aria-current={page.i === i ? 'true' : undefined}
                  onClick={() => trackRef.current?.scrollTo({ left: i * (trackRef.current?.clientWidth ?? 0), behavior: 'smooth' })}
                  className={`h-1.5 rounded-full transition-all duration-300 ${page.i === i ? 'w-6 bg-[#F88913]' : 'w-1.5 bg-gray-300'}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => turn(1)} aria-label="Next testimonials" className="w-10 h-10 rounded-full border border-gray-300 text-gray-600 hover:border-[#F88913] hover:bg-[#F88913] hover:text-white transition-all">
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

/* ---------- Quote CTA band ---------- */

export const QuoteCta: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section className="px-6 sm:px-8 lg:px-12 py-16 md:py-20 bg-white">
      <div
        ref={ref}
        className={`reveal ${inView ? 'is-in' : ''} relative max-w-6xl mx-auto overflow-hidden rounded-3xl bg-gray-900 text-white px-8 py-12 md:px-16 md:py-16`}
      >
        {/* brick-bond texture */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(#fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px)',
            backgroundSize: '80px 40px, 80px 80px, 80px 80px',
            backgroundPosition: '0 0, 0 0, 40px 40px',
          }}
        />
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#F88913]/30 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[#FFA43D] font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-3">Residential & Commercial</p>
            <h2 className="text-3xl md:text-5xl font-bold oswald uppercase leading-tight">Get Your Estimate in 60 Seconds</h2>
            <p className="mt-3 text-gray-300">Answer 5 quick questions. No obligation, no hard sell, same-day call back.</p>
          </div>
          <Link
            to="/booking"
            className="group shrink-0 inline-flex items-center gap-3 bg-[#F88913] hover:bg-[#FFA43D] text-white px-8 py-4 rounded-md font-bold oswald tracking-wider uppercase transition-all hover:scale-[1.03] active:scale-95 shadow-[0_10px_40px_-10px_rgba(248,137,19,0.7)]"
          >
            Start My Quote
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
