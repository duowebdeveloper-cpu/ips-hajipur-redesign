import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RippleButton from '@/components/RippleButton';
import { supabase } from '@/lib/supabase';
import { SCHOOL } from '@/data/content';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[0-9+\-\s()]{7,15}$/;

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (): boolean => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Please enter your name.';
    if (!values.email.trim()) e.email = 'Please enter your email.';
    else if (!emailRe.test(values.email)) e.email = 'Please enter a valid email address.';
    if (!values.phone.trim()) e.phone = 'Please enter your phone number.';
    else if (!phoneRe.test(values.phone)) e.phone = 'Please enter a valid phone number.';
    if (!values.message.trim()) e.message = 'Please enter your message.';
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
      email: values.email.trim(),
      grade: 'General Enquiry',
      message: values.message.trim(),
      source: 'contact',
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
      return;
    }
    setStatus('success');
  };

  const info = [
    { icon: MapPin, label: 'Address', value: SCHOOL.address },
    { icon: Phone, label: 'Phone', value: SCHOOL.phone },
    { icon: Mail, label: 'Email', value: SCHOOL.email },
    { icon: Clock, label: 'Office Hours', value: SCHOOL.officeHours },
  ];

  return (
    <div className="page-enter">
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Contact</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">Get in Touch</h1>
          <p className="mt-4 max-w-xl text-white/75">We're here to help. Reach out with any questions about admissions, academics or campus visits.</p>
        </div>
      </section>

      <section className="py-20" aria-label="Contact form and information">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <div className="card p-7 sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-sky-50 text-sky-500">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold text-navy-800">Thank you!</h2>
                  <p className="mt-2 max-w-sm text-sm text-slate-600">Your message has been received. Our team will respond within one working day.</p>
                  <button onClick={() => { setStatus('idle'); setValues({ name: '', email: '', phone: '', message: '' }); }} className="mt-6 font-semibold text-navy-700 hover:text-gold-500">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <h2 className="font-display text-xl font-bold text-navy-800">Send us a message</h2>
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-navy-800">Full Name</label>
                    <input id="c-name" type="text" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })}
                      className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.name ? 'border-red-400' : 'border-navy-200'}`}
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
                    {errors.name && <p id="c-name-err" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-navy-800">Email</label>
                      <input id="c-email" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })}
                        className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.email ? 'border-red-400' : 'border-navy-200'}`}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
                      {errors.email && <p id="c-email-err" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-sm font-semibold text-navy-800">Phone</label>
                      <input id="c-phone" type="tel" value={values.phone} onChange={(e) => setValues({ ...values, phone: e.target.value })}
                        className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.phone ? 'border-red-400' : 'border-navy-200'}`}
                        aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'c-phone-err' : undefined} />
                      {errors.phone && <p id="c-phone-err" className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold text-navy-800">Message</label>
                    <textarea id="c-msg" rows={4} value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })}
                      className={`w-full resize-none rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-navy-500 ${errors.message ? 'border-red-400' : 'border-navy-200'}`}
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-msg-err' : undefined} />
                    {errors.message && <p id="c-msg-err" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
                  </div>
                  {status === 'error' && (
                    <p className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                      <AlertTriangle className="h-4 w-4 shrink-0" /> {errorMsg}
                    </p>
                  )}
                  <RippleButton type="submit" variant="navy" disabled={status === 'submitting'} className="w-full disabled:opacity-70">
                    {status === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : <>Send Message <Send className="h-4 w-4" /></>}
                  </RippleButton>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info + map */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col gap-6">
              <div className="card p-7">
                <h2 className="font-display text-xl font-bold text-navy-800">Contact Information</h2>
                <ul className="mt-6 space-y-5">
                  {info.map((item) => (
                    <li key={item.label} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-500">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{item.label}</p>
                        <p className="font-medium text-navy-800">{item.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card overflow-hidden border-l-4 border-l-red-400 p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-50 text-red-500">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-500">Emergency Contact</p>
                    <a href={`tel:${SCHOOL.emergency}`} className="font-display text-lg font-bold text-navy-800">{SCHOOL.emergency}</a>
                  </div>
                </div>
              </div>

              <div className="card overflow-hidden">
                <iframe
                  title="Indian Public School Hajipur location map"
                  src="https://www.google.com/maps?q=Hajipur,Bihar&output=embed"
                  className="h-60 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
