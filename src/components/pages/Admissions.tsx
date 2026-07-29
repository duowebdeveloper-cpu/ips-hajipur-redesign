import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RippleButton from '@/components/RippleButton';
import { supabase } from '@/lib/supabase';
import { ADMISSION_STEPS } from '@/data/content';

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'grade', string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[0-9+\-\s()]{7,15}$/;

function EnquiryForm() {
  const [values, setValues] = useState({ name: '', phone: '', email: '', grade: 'Nursery', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (): boolean => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Please enter your name.';
    if (!values.phone.trim()) e.phone = 'Please enter your phone number.';
    else if (!phoneRe.test(values.phone)) e.phone = 'Please enter a valid phone number.';
    if (values.email.trim() && !emailRe.test(values.email)) e.email = 'Please enter a valid email.';
    if (!values.grade) e.grade = 'Please select a grade.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setErrorMsg('');
    const { error } = await supabase.from('admissions_enquiries').insert({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim() || null,
      grade: values.grade,
      message: values.message.trim() || null,
      source: 'admissions',
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
      return;
    }
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-sky-50 text-sky-500">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-navy-800">Enquiry received!</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-600">Thank you, {values.name.split(' ')[0]}. Our admissions team will contact you within one working day.</p>
        <button onClick={() => { setStatus('idle'); setValues({ name: '', phone: '', email: '', grade: 'Nursery', message: '' }); }} className="mt-6 font-semibold text-navy-700 hover:text-gold-500">
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="ad-name" className="mb-1.5 block text-sm font-semibold text-navy-800">Parent / Guardian Name</label>
        <input id="ad-name" type="text" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })}
          className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.name ? 'border-red-400' : 'border-navy-200'}`}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? 'ad-name-err' : undefined} />
        {errors.name && <p id="ad-name-err" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ad-phone" className="mb-1.5 block text-sm font-semibold text-navy-800">Phone Number</label>
          <input id="ad-phone" type="tel" value={values.phone} onChange={(e) => setValues({ ...values, phone: e.target.value })}
            className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.phone ? 'border-red-400' : 'border-navy-200'}`}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'ad-phone-err' : undefined} />
          {errors.phone && <p id="ad-phone-err" className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="ad-email" className="mb-1.5 block text-sm font-semibold text-navy-800">Email <span className="font-normal text-slate-400">(optional)</span></label>
          <input id="ad-email" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })}
            className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.email ? 'border-red-400' : 'border-navy-200'}`}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'ad-email-err' : undefined} />
          {errors.email && <p id="ad-email-err" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="ad-grade" className="mb-1.5 block text-sm font-semibold text-navy-800">Seeking Admission to</label>
        <select id="ad-grade" value={values.grade} onChange={(e) => setValues({ ...values, grade: e.target.value })}
          className="w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm outline-none focus:border-navy-500">
          {['Nursery', 'LKG', 'UKG', 'Class I-V', 'Class VI-VIII', 'Class IX-X', 'Class XI-XII'].map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="ad-msg" className="mb-1.5 block text-sm font-semibold text-navy-800">Message <span className="font-normal text-slate-400">(optional)</span></label>
        <textarea id="ad-msg" rows={3} value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })}
          className="w-full resize-none rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm outline-none focus:border-navy-500" />
      </div>

      {status === 'error' && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMsg}</p>}

      <RippleButton type="submit" variant="navy" disabled={status === 'submitting'} className="w-full disabled:opacity-70">
        {status === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : <>Submit Enquiry <Send className="h-4 w-4" /></>}
      </RippleButton>
    </form>
  );
}

export default function Admissions() {
  return (
    <div className="page-enter">
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Admissions</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">Admissions Open for 2026–27</h1>
          <p className="mt-4 max-w-xl text-white/75">A simple, transparent admission process. Seats are limited — apply early.</p>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" aria-label="Admission process">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Admission Process</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Four simple steps</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 90}>
                <li className="card card-lift h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 font-display text-lg font-bold text-gold-400">{s.step}</span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy-800">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Prospectus + Enquiry form */}
      <section className="bg-navy-50/50 py-20" aria-label="Prospectus and enquiry">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Prospectus</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Download our prospectus</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 text-pretty">
              Get the complete school brochure with details on curriculum, facilities, fee structure and the admission
              process in one handy document.
            </p>
            <RippleButton variant="gold" className="mt-6">
              Download Prospectus
            </RippleButton>
            <div className="mt-10 rounded-2xl border border-navy-100/70 bg-white p-6 shadow-card">
              <h3 className="font-display text-base font-bold text-navy-800">Required Documents</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {['Birth certificate', 'Previous school report card', 'Transfer certificate (if applicable)', 'Passport-size photographs', 'Address proof of parent/guardian'].map((d) => (
                  <li key={d} className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" /> {d}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-navy-800">Admission Enquiry</h2>
              <p className="mt-2 text-sm text-slate-600">Fill in your details and our team will get back to you.</p>
              <div className="mt-6"><EnquiryForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
