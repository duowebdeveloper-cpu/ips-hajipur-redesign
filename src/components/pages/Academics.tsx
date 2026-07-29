import { Download, CheckCircle2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RippleButton from '@/components/RippleButton';
import { CLASSES_OFFERED, CURRICULUM, METHODOLOGY, EXAM_SYSTEM, DOWNLOADS, type NavKey } from '@/data/content';

type AcademicsProps = {
  onNavigate: (key: NavKey) => void;
};

export default function Academics({ onNavigate }: AcademicsProps) {
  return (
    <div className="page-enter">
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Academics</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">Academics at IPS Hajipur</h1>
          <p className="mt-4 max-w-xl text-white/75">A CBSE curriculum designed for conceptual clarity, critical thinking and holistic growth.</p>
        </div>
      </section>

      {/* Classes offered */}
      <section className="py-20" aria-label="Classes offered">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Classes Offered</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">From foundation to senior secondary</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLASSES_OFFERED.map((c, i) => (
              <Reveal key={c.name} delay={i * 70}>
                <article className="card card-lift h-full p-6">
                  <span className="inline-block rounded-md bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-600">{c.grades}</span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy-800">{c.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={CLASSES_OFFERED.length * 70}>
              <article className="flex h-full flex-col items-center justify-center rounded-2xl bg-navy-800 p-6 text-center text-white">
                <p className="font-display text-base font-bold">Ready to enrol?</p>
                <p className="mt-1.5 text-sm text-white/70">Admissions open for 2026-27.</p>
                <RippleButton variant="gold" className="mt-4" onClick={() => onNavigate('admissions')}>Apply Now</RippleButton>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="bg-navy-50/50 py-20" aria-label="Curriculum">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Curriculum</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">A balanced, future-ready curriculum</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 text-pretty">
              Our curriculum follows the CBSE framework and the principles of the National Education Policy 2020, ensuring
              a strong academic foundation alongside co-scholastic development.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CURRICULUM.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-xl border border-navy-100/70 bg-white p-4 shadow-card">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
                  <span className="text-sm text-slate-700">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Teaching methodology */}
      <section className="py-20" aria-label="Teaching methodology">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Teaching Methodology</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">How we teach</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((m, i) => (
              <Reveal key={m.title} delay={i * 70}>
                <article className="card card-lift h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-gold-400">
                    <m.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-800">{m.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{m.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Examination system */}
      <section className="bg-navy-50/50 py-20" aria-label="Examination system">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Examination System</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Fair and continuous assessment</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 text-pretty">
              We follow a continuous and comprehensive evaluation model that tracks progress throughout the year rather
              than relying on a single exam.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="space-y-3">
              {EXAM_SYSTEM.map((e, i) => (
                <li key={i} className="flex gap-4 rounded-xl border border-navy-100/70 bg-white p-4 shadow-card">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold-100 font-display text-sm font-bold text-gold-600">{i + 1}</span>
                  <span className="text-sm text-slate-700">{e}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-20" aria-label="Downloads">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Downloads</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Forms & resources</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOWNLOADS.map((d, i) => (
              <Reveal key={d.title} delay={i * 60}>
                <a href="#" className="card card-lift flex items-center justify-between gap-4 p-5">
                  <span>
                    <span className="block font-semibold text-navy-800">{d.title}</span>
                    <span className="text-xs text-slate-400">{d.size}</span>
                  </span>
                  <Download className="h-5 w-5 shrink-0 text-navy-600" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
