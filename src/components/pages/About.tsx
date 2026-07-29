import { Target, Eye } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { SCHOOL, CAMPUS_IMG, MISSION, VISION, VALUES, LEADERSHIP, TIMELINE } from '@/data/content';

export default function About() {
  return (
    <div className="page-enter">
      {/* Page header */}
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">About Us</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">About Indian Public School, Hajipur</h1>
          <p className="mt-4 max-w-xl text-white/75">A brief introduction to our history, mission and the people who lead our school.</p>
        </div>
      </section>

      {/* History */}
      <section className="py-20" aria-label="School history">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-lift">
              <img src={CAMPUS_IMG} alt="Indian Public School Hajipur campus" loading="lazy" className="aspect-[4/3] w-full object-cover" width={1000} height={750} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">Our History</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">A journey of {new Date().getFullYear() - SCHOOL.est} years</h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 text-pretty">
              Founded in {SCHOOL.est} with just 120 students and 8 teachers, {SCHOOL.full} has grown into one of the most
              respected CBSE schools in {SCHOOL.city}. Affiliated to the {SCHOOL.affiliation}, we serve over 2,400
              students from Nursery to Class XII with a commitment to academic excellence and character building.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 text-pretty">
              Over the years we have expanded our infrastructure, embraced modern teaching methods, and stayed rooted in
              the values that define our institution — integrity, care and a relentless focus on every child's growth.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-navy-50/50 py-20" aria-label="Mission and vision">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="card h-full p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-gold-400">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-navy-800">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 text-pretty">{MISSION}</p>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="card h-full p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-50 text-sky-500">
                <Eye className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-navy-800">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 text-pretty">{VISION}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20" aria-label="Core values">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Core Values</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">What we stand for</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <article className="card card-lift h-full p-6 text-center">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gold-50 text-gold-500">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-800">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-navy-50/50 py-20" aria-label="Leadership">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Leadership</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Meet our leadership team</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <article className="card card-lift overflow-hidden text-center">
                  <div className="overflow-hidden">
                    <img src={m.img} alt={m.name} loading="lazy" className="aspect-[4/3] w-full object-cover" width={400} height={300} />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-bold text-navy-800">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-gold-600">{m.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20" aria-label="Our timeline">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Journey</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">Milestones over the years</h2>
          </Reveal>
          <ol className="mx-auto mt-12 max-w-3xl space-y-6">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 60}>
                <li className="flex gap-5 rounded-2xl border border-navy-100/70 bg-white p-5 shadow-card">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-navy-800 font-display text-sm font-bold text-gold-400">{t.year}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy-800">{t.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{t.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
