import React, { useState } from 'react';
import { Phone, MessageCircle, Facebook, MapPin } from 'lucide-react';
import { BIZ, IMG } from '../../constants/west';
import { Arrow, Eyebrow, PageHero } from '../../components/west/Layout';

// SUPABASE CONNECT POINT: when lead capture is wired, POST this form to the
// leads table instead of (or as well as) opening WhatsApp. No backend for the preview.
const JOB_TYPES = ['New build brick veneer', 'Blockwork', 'Stone / outdoor fireplace', 'Letterbox / small job', 'Repair', 'Other'];

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', suburb: '', job: JOB_TYPES[0], details: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi ${BIZ.owner}, quote request from the website.\nName: ${form.name}\nSuburb: ${form.suburb}\nJob: ${form.job}\n${form.details}`;
    window.open(`${BIZ.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const blocks = [
    { icon: Phone, label: 'Phone', value: BIZ.phoneDisplay, href: BIZ.phoneHref },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Message us', href: BIZ.whatsappHref },
    { icon: Facebook, label: 'Facebook', value: BIZ.short, href: BIZ.facebookHref },
    { icon: MapPin, label: 'Service area', value: BIZ.areas.join(' · ') },
  ];

  const field = 'w-full border border-line bg-white px-4 py-3.5 focus:outline-none focus:border-ink';

  return (
    <>
      <PageHero line1="Let’s" line2="build." tagline={['Free quotes', BIZ.base, BIZ.region]} img={IMG.redGableHd} position="50% 40%" />

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-[1fr_1.1fr] gap-16">
        <div>
          <div className="text-center md:text-left">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="mt-4 font-display uppercase text-5xl md:text-6xl leading-[0.95]">Call, text or send the details.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            Send a few details and a photo or plans if you have them. {BIZ.owner} will come back to you with a free quote.
          </p>
          </div>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {blocks.filter((b) => b.label !== 'Facebook' || b.href).map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="py-5 flex items-center gap-5">
                <Icon className="w-5 h-5 shrink-0" />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.16em] text-ink/50">{label}</p>
                  {href ? (
                    <a href={href} className="text-lg font-semibold hover:underline" {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {value}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="bg-paper p-6 md:p-10 self-start">
          <p className="font-display uppercase text-3xl text-center md:text-left">Quote request</p>
          <p className="mt-2 text-sm text-ink/60 text-center md:text-left">Sends straight to {BIZ.owner} on WhatsApp.</p>
          <div className="mt-8 grid gap-4">
            <label className="grid gap-2 text-sm">
              Name
              <input required className={field} value={form.name} onChange={set('name')} autoComplete="name" />
            </label>
            <label className="grid gap-2 text-sm">
              Suburb / town
              <input required className={field} value={form.suburb} onChange={set('suburb')} placeholder="e.g. Rototuna" />
            </label>
            <label className="grid gap-2 text-sm">
              Type of job
              <select className={field} value={form.job} onChange={set('job')}>
                {JOB_TYPES.map((j) => <option key={j}>{j}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm">
              Details
              <textarea rows={5} className={field} value={form.details} onChange={set('details')} placeholder="Size, brick type, timing…" />
            </label>
            <button type="submit" className="mt-2 inline-flex justify-center items-center gap-2 bg-ink text-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] hover:bg-black">
              Send on WhatsApp <Arrow />
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Contact;
