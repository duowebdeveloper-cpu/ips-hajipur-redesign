import Reveal from '@/components/Reveal';
import { FACILITIES_FULL } from '@/data/content';

export default function Facilities() {
  return (
    <div className="page-enter">
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Facilities</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">Campus Facilities</h1>
          <p className="mt-4 max-w-xl text-white/75">Modern, safe and well-maintained facilities that support learning inside and outside the classroom.</p>
        </div>
      </section>

      <section className="py-20" aria-label="Facilities grid">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES_FULL.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="card card-lift group h-full overflow-hidden">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" width={800} height={550} />
                  <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-lg bg-white/90 text-navy-700 shadow-soft">
                    <f.icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="font-display text-lg font-bold text-navy-800">{f.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
