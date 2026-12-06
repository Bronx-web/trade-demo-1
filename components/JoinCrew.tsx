import React, { useState } from 'react';

/**
 * "Join Our Crew" recruitment section with a short job application form.
 * Bricklaying firms struggle to find good tradespeople, so this gives
 * applicants a direct line in. Lives on the Careers page (/careers).
 */

const ROLES = ['Qualified Bricklayer', 'Blocklayer', 'Apprentice', 'Labourer'];
const PERKS = [
  'Steady year-round work, residential & commercial',
  'Top rates, paid weekly',
  'Apprenticeships & BCITO training supported',
  'Good gear, safe sites, solid crew',
];

const empty = { name: '', phone: '', email: '', role: '', years: '', licence: '', message: '' };

const JoinCrew: React.FC = () => {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.role) {
      setError('Please add your name, phone and the role you are after.');
      return;
    }
    setError('');
    setSending(true);
    // Supabase connects here: insert into `job_applications`
    // { name, phone, email, role, years, licence, message }
    setTimeout(() => {
      setSending(false);
      setDone(true);
    }, 1200);
  };

  const input =
    'w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#F88913] focus:ring-2 focus:ring-[#F88913]/30 focus:outline-none transition';

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Pitch */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="text-3xl md:text-4xl font-bold oswald uppercase text-gray-900 leading-tight">Why Work With Us</h2>
          <p className="mt-4 text-gray-600 text-lg">
            We're a tight crew that builds homes and commercial projects across Canterbury. Show up, work hard, and
            we'll look after you.
          </p>
          <ul className="mt-8 space-y-4">
            {PERKS.map((p) => (
              <li key={p} className="flex items-start gap-4 text-gray-800">
                <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full bg-[#F88913]/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#F88913]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 rounded-2xl bg-gray-900 text-white shadow-2xl p-6 md:p-10">
          {done ? (
            <div className="h-full flex flex-col items-center justify-center text-center wiz-in py-12">
              <div className="w-16 h-16 rounded-full bg-[#F88913]/15 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#F88913]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold oswald uppercase">Cheers {form.name.split(' ')[0]}!</h3>
              <p className="mt-2 text-gray-300">Application received. We'll give you a call on {form.phone} within a couple of days.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold oswald uppercase">Apply in 60 Seconds</h3>
              <p className="text-sm text-gray-400 -mt-2">No CV needed. We'll call you for a yarn.</p>

              <div>
                <span className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Role you're after *</span>
                <div className="grid grid-cols-2 gap-2">
                  {ROLES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, role: r }))}
                      aria-pressed={form.role === r}
                      className={`rounded-md border-2 px-3 py-3 text-sm font-semibold transition-all ${
                        form.role === r ? 'border-[#F88913] bg-[#F88913]/15 text-white' : 'border-gray-700 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input className={input} placeholder="Full name *" autoComplete="name" value={form.name} onChange={update('name')} aria-label="Full name" />
                <input className={input} placeholder="Phone *" type="tel" autoComplete="tel" value={form.phone} onChange={update('phone')} aria-label="Phone" />
              </div>
              <input className={input} placeholder="Email (optional)" type="email" autoComplete="email" value={form.email} onChange={update('email')} aria-label="Email" />
              <div className="grid sm:grid-cols-2 gap-4">
                <select className={input} value={form.years} onChange={update('years')} aria-label="Years experience">
                  <option value="">Years experience</option>
                  <option>None yet, keen to learn</option>
                  <option>1-3 years</option>
                  <option>3-5 years</option>
                  <option>5+ years</option>
                </select>
                <select className={input} value={form.licence} onChange={update('licence')} aria-label="Driver licence">
                  <option value="">Driver licence</option>
                  <option>Full licence</option>
                  <option>Restricted</option>
                  <option>Learner / none</option>
                </select>
              </div>
              <textarea className={`${input} min-h-[96px]`} placeholder="Anything else? Tickets, LBP, past jobs..." value={form.message} onChange={update('message')} aria-label="Message" />

              {error && <p className="text-sm text-red-400" role="alert">{error}</p>}

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-[#F88913] hover:bg-[#FFA43D] disabled:opacity-70 text-white py-4 rounded-md font-bold oswald uppercase tracking-wider transition-all active:scale-[0.98] shadow-[0_10px_40px_-10px_rgba(248,137,19,0.7)]"
              >
                {sending ? 'Sending...' : 'Send My Application'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default JoinCrew;
