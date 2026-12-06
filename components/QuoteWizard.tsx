import React, { useMemo, useState } from 'react';
import { BRICK_RATES } from '../constants';
import { ServiceType } from '../types';

/**
 * QuoteWizard
 *
 * Step-by-step quote form (one question per screen, segmented progress bar),
 * adapted from the 21st.dev "Segmented Progress Questionnaire" pattern.
 * Single-choice steps auto-advance; Back is always available.
 */

type Sector = 'residential' | 'commercial';

const ACCENT = '#F88913';

// DEMO: BRICK_RATES are example rates, not the client's real pricing.
// Set to false once real rates are in constants.ts.
const DEMO_PRICING = true;

const SECTORS: { value: Sector; title: string; sub: string; icon: string }[] = [
  { value: 'residential', title: 'Residential', sub: 'Private homeowner / renovation', icon: '🏡' },
  { value: 'commercial', title: 'Commercial', sub: 'Builder, developer or business', icon: '🏢' },
];

const SERVICES: { value: ServiceType; title: string; sub: string }[] = [
  { value: ServiceType.BRICK, title: 'Bricklaying', sub: 'Walls, features, fireplaces' },
  { value: ServiceType.BLOCK, title: 'Blocklaying', sub: 'Structural block & foundations' },
  { value: ServiceType.VENEER, title: 'Brick Veneer', sub: 'New build or re-clad' },
  { value: ServiceType.RETAINING, title: 'Retaining Wall', sub: 'Engineered block retaining' },
];

const SIZE_PRESETS = [
  { label: 'Small', sub: 'Under 20 m²', value: 15 },
  { label: 'Medium', sub: '20–60 m²', value: 40 },
  { label: 'Large', sub: '60–150 m²', value: 100 },
  { label: 'Major', sub: '150 m² +', value: 200 },
];

const COMPLEXITY: { value: number; title: string; sub: string }[] = [
  { value: 1.0, title: 'Standard', sub: 'Flat site, easy access' },
  { value: 1.2, title: 'Moderate', sub: 'Slopes, corners, some detail' },
  { value: 1.5, title: 'Complex', sub: 'High detail or tight access' },
];

const STEP_LABELS = ['Project type', 'Service', 'Size', 'Site', 'Your details'];

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('en-NZ', { style: 'currency', currency: 'NZD', maximumFractionDigits: 0 }).format(val);

interface Props {
  onBookCall: () => void;
}

const QuoteWizard: React.FC<Props> = ({ onBookCall }) => {
  const [step, setStep] = useState(0);
  const [sector, setSector] = useState<Sector | null>(null);
  const [service, setService] = useState<ServiceType | null>(null);
  const [area, setArea] = useState<number>(0);
  const [complexity, setComplexity] = useState<number | null>(null);
  const [includeMaterials, setIncludeMaterials] = useState(true);
  const [details, setDetails] = useState({ name: '', phone: '', email: '', address: '', notes: '', company: '' });
  const [documents, setDocuments] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const total = STEP_LABELS.length;

  const estimate = useMemo(() => {
    if (!service || !area) return null;
    const labour = BRICK_RATES.labour[service] * area * (complexity ?? 1);
    const materials = includeMaterials ? BRICK_RATES.materials[service] * area : 0;
    const subtotal = labour + materials;
    const gst = subtotal * BRICK_RATES.taxRate;
    return { labour, materials, subtotal, gst, total: subtotal + gst };
  }, [service, area, complexity, includeMaterials]);

  const go = (n: number) => {
    setError('');
    setStep(n);
  };

  // Auto-advance after a short beat so the selection highlight is visible
  const pickAndNext = (fn: () => void) => {
    fn();
    setTimeout(() => go(step + 1), 220);
  };

  const next = () => {
    if (step === 0 && !sector) return setError('Please choose residential or commercial.');
    if (step === 1 && !service) return setError('Please pick the service you need.');
    if (step === 2 && !(area > 0)) return setError('Please choose a size or enter your m².');
    if (step === 3 && complexity === null) return setError('Please describe your site.');
    go(step + 1);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.name.trim() || !details.phone.trim()) {
      setError('Please add your name and phone so we can call you back.');
      return;
    }
    setError('');
    setSubmitting(true);
    // Supabase connects here: insert into `quotes`
    // { sector, service, area, complexity, includeMaterials, ...details, estimate, documents }
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 1400);
  };

  const cardBase =
    'group relative w-full text-left rounded-xl border-2 p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F88913]';
  const cardState = (selected: boolean) =>
    selected
      ? 'border-[#F88913] bg-[#F88913]/5 shadow-md'
      : 'border-gray-200 bg-white hover:border-[#FFA43D] hover:-translate-y-0.5 hover:shadow-md';

  const Check = ({ on }: { on: boolean }) => (
    <span
      className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
        on ? 'bg-[#F88913] border-[#F88913] text-white scale-100' : 'border-gray-300 text-transparent'
      }`}
      aria-hidden="true"
    >
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );

  /* ---------------- Result screen ---------------- */
  if (done && estimate) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border-t-8 border-[#F88913] p-6 md:p-10 wiz-in">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-[#F88913]/10 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#F88913]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold oswald uppercase">Thanks {details.name.split(' ')[0]}, request received</h2>
          <p className="text-gray-600 mt-2">We'll call you on {details.phone} to confirm details and lock in a site visit.</p>
        </div>

        {DEMO_PRICING && (
          <div className="mt-6 flex items-start gap-3 rounded-lg border-2 border-dashed border-[#F88913] bg-[#F88913]/5 p-4 text-left" role="note">
            <span className="shrink-0 rounded bg-[#F88913] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">Demo</span>
            <p className="text-sm text-gray-700">
              <strong>This is an example estimate.</strong> It uses sample rates to show how the calculator works.
              Your own prices per m² get added when we build your site for real.
            </p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3 text-sm md:text-base">
            <Row label="Project" value={`${sector === 'commercial' ? 'Commercial' : 'Residential'} · ${SERVICES.find((s) => s.value === service)?.title}`} />
            <Row label="Area" value={`${area} m²`} />
            <Row label="Labour" value={formatCurrency(estimate.labour)} />
            {includeMaterials && <Row label="Materials" value={formatCurrency(estimate.materials)} />}
            <Row label="GST (15%)" value={formatCurrency(estimate.gst)} />
          </div>
          <div className="text-center bg-gray-900 text-white rounded-xl p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFA43D]">{DEMO_PRICING ? 'Example Estimate' : 'Ballpark Estimate'}</p>
            <p className="text-4xl md:text-5xl font-bold oswald mt-1">{formatCurrency(estimate.total)}</p>
            <p className="text-xs text-gray-400 mt-2">incl. GST · fixed price after site inspection</p>
          </div>
        </div>

        {sector === 'commercial' && (
          <p className="mt-6 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-4">
            Commercial jobs are priced from plans and specs. Have drawings ready? Email them through and we'll return a
            detailed tender-ready quote.
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onBookCall}
            className="bg-[#F88913] hover:bg-[#FFA43D] text-white px-8 py-4 rounded-md font-bold oswald uppercase tracking-wider transition-all active:scale-95 shadow-md"
          >
            Book a Call Now
          </button>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setStep(0);
            }}
            className="px-8 py-4 rounded-md font-bold oswald uppercase tracking-wider border-2 border-gray-200 hover:border-gray-400 transition-all"
          >
            Start Another Quote
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Wizard ---------------- */
  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-10" noValidate>
      {/* Segmented progress */}
      <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${total}`}>
        <div className="flex gap-1.5 mb-3" aria-hidden="true">
          {STEP_LABELS.map((_, i) => (
            <span key={i} className="h-1.5 flex-1 rounded-full bg-gray-200 overflow-hidden">
              <span
                className="block h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: i <= step ? '100%' : '0%', backgroundColor: ACCENT }}
              />
            </span>
          ))}
        </div>
        <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
          <span>
            Step {step + 1} of {total} · <span className="text-[#F88913]">{STEP_LABELS[step]}</span>
          </span>
          <span>{Math.round(((step + 1) / total) * 100)}%</span>
        </div>
      </div>

      <div key={step} className="mt-8 min-h-[300px] wiz-in">
        {step === 0 && (
          <Fieldset title="Is this a residential or commercial project?" sub="This helps us send the right person and pricing.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SECTORS.map((s) => (
                <button
                  type="button"
                  key={s.value}
                  aria-pressed={sector === s.value}
                  onClick={() => pickAndNext(() => setSector(s.value))}
                  className={`${cardBase} ${cardState(sector === s.value)} py-8`}
                >
                  <Check on={sector === s.value} />
                  <span className="text-4xl block mb-3">{s.icon}</span>
                  <span className="block text-xl font-bold oswald uppercase">{s.title}</span>
                  <span className="block text-sm text-gray-500 mt-1">{s.sub}</span>
                </button>
              ))}
            </div>
          </Fieldset>
        )}

        {step === 1 && (
          <Fieldset title="What do you need built?" sub="Pick the closest match. We'll confirm on site.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES.map((s) => (
                <button
                  type="button"
                  key={s.value}
                  aria-pressed={service === s.value}
                  onClick={() => pickAndNext(() => setService(s.value))}
                  className={`${cardBase} ${cardState(service === s.value)}`}
                >
                  <Check on={service === s.value} />
                  <span className="block text-lg font-bold oswald uppercase">{s.title}</span>
                  <span className="block text-sm text-gray-500 mt-1">{s.sub}</span>
                </button>
              ))}
            </div>
          </Fieldset>
        )}

        {step === 2 && (
          <Fieldset title="Roughly how big is the job?" sub="A rough idea is fine. Pick a size or type your m².">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SIZE_PRESETS.map((p) => (
                <button
                  type="button"
                  key={p.label}
                  aria-pressed={area === p.value}
                  onClick={() => pickAndNext(() => setArea(p.value))}
                  className={`${cardBase} ${cardState(area === p.value)} text-center p-4`}
                >
                  <span className="block text-lg font-bold oswald uppercase">{p.label}</span>
                  <span className="block text-xs text-gray-500 mt-1">{p.sub}</span>
                </button>
              ))}
            </div>
            <div className="mt-6">
              <label htmlFor="area" className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                Or exact area (m²)
              </label>
              <input
                id="area"
                type="number"
                min={1}
                placeholder="e.g. 50"
                value={area === 0 ? '' : area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full sm:w-60 bg-gray-50 border border-gray-200 rounded-md p-3 focus:ring-2 focus:ring-[#F88913] outline-none"
              />
            </div>
          </Fieldset>
        )}

        {step === 3 && (
          <Fieldset title="What's the site like?" sub="Access and detail affect labour time.">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {COMPLEXITY.map((c) => (
                <button
                  type="button"
                  key={c.value}
                  aria-pressed={complexity === c.value}
                  onClick={() => setComplexity(c.value)}
                  className={`${cardBase} ${cardState(complexity === c.value)}`}
                >
                  <Check on={complexity === c.value} />
                  <span className="block text-lg font-bold oswald uppercase">{c.title}</span>
                  <span className="block text-sm text-gray-500 mt-1">{c.sub}</span>
                </button>
              ))}
            </div>
            <label className="mt-6 flex items-center gap-3 cursor-pointer select-none bg-gray-50 border border-gray-200 rounded-lg p-4">
              <input
                type="checkbox"
                checked={includeMaterials}
                onChange={(e) => setIncludeMaterials(e.target.checked)}
                className="w-5 h-5 accent-[#F88913]"
              />
              <span>
                <span className="block font-semibold text-gray-800">Include materials</span>
                <span className="block text-xs text-gray-500">Untick if you're supplying your own bricks or block.</span>
              </span>
            </label>
          </Fieldset>
        )}

        {step === 4 && (
          <Fieldset title="Last step. Where do we send your estimate?" sub="We'll call same day to confirm details. No spam, ever.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Your name *" value={details.name} onChange={(v) => setDetails({ ...details, name: v })} autoComplete="name" />
              <Input label="Phone *" type="tel" value={details.phone} onChange={(v) => setDetails({ ...details, phone: v })} autoComplete="tel" />
              <Input label="Email" type="email" value={details.email} onChange={(v) => setDetails({ ...details, email: v })} autoComplete="email" />
              {sector === 'commercial' ? (
                <Input label="Company" value={details.company} onChange={(v) => setDetails({ ...details, company: v })} autoComplete="organization" />
              ) : (
                <Input label="Site address" value={details.address} onChange={(v) => setDetails({ ...details, address: v })} autoComplete="street-address" />
              )}
              {sector === 'commercial' && (
                <Input label="Site address" value={details.address} onChange={(v) => setDetails({ ...details, address: v })} autoComplete="street-address" />
              )}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wider">Anything else?</label>
                <textarea
                  rows={3}
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                  placeholder="Access, timing, plans available..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-md p-3 focus:ring-2 focus:ring-[#F88913] outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quote-documents" className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wider">
                  Additional documents or plans (optional)
                </label>
                <input
                  id="quote-documents"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.dwg,.dxf"
                  onChange={(e) => setDocuments(Array.from(e.target.files ?? []))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-md p-3 text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-white file:px-3 file:py-2 file:font-semibold file:text-gray-700 hover:file:bg-gray-100"
                />
                {documents.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-gray-600" aria-live="polite">
                    {documents.map((file) => <li key={`${file.name}-${file.lastModified}`}>{file.name}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </Fieldset>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-semibold text-[#F88913]">
          {error}
        </p>
      )}

      {/* Actions */}
      <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="px-5 py-3 font-bold oswald uppercase tracking-wider text-gray-500 hover:text-gray-900 transition-colors">
            ← Back
          </button>
        ) : (
          <span className="text-xs text-gray-400">Takes about 60 seconds</span>
        )}
        {step < total - 1 ? (
          <button
            type="button"
            onClick={next}
            className="bg-[#F88913] hover:bg-[#FFA43D] text-white px-8 py-3 rounded-md font-bold oswald uppercase tracking-wider transition-all active:scale-95 shadow-md"
          >
            Next →
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#F88913] hover:bg-[#FFA43D] disabled:opacity-70 text-white px-8 py-3 rounded-md font-bold oswald uppercase tracking-wider transition-all active:scale-95 shadow-md flex items-center gap-2"
          >
            {submitting && (
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {submitting ? 'Calculating...' : 'Get My Estimate'}
          </button>
        )}
      </div>
    </form>
  );
};

const Fieldset: React.FC<{ title: string; sub: string; children: React.ReactNode }> = ({ title, sub, children }) => (
  <fieldset>
    <legend className="text-2xl md:text-3xl font-bold oswald uppercase text-gray-900">{title}</legend>
    <p className="text-gray-500 mt-1 mb-6">{sub}</p>
    {children}
  </fieldset>
);

const Input: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
}> = ({ label, value, onChange, type = 'text', autoComplete }) => (
  <label className="block">
    <span className="block text-xs font-bold text-gray-500 uppercase mb-1.5 tracking-wider">{label}</span>
    <input
      type={type}
      value={value}
      autoComplete={autoComplete}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-gray-200 rounded-md p-3 focus:ring-2 focus:ring-[#F88913] outline-none"
    />
  </label>
);

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between border-b border-gray-100 pb-2 text-gray-600">
    <span>{label}</span>
    <span className="font-semibold text-gray-900">{value}</span>
  </div>
);

export default QuoteWizard;
