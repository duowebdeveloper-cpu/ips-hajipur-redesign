import { ChevronRight, ArrowRight, Quote } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RippleButton from '@/components/RippleButton';
import { useReveal, useCountUp } from '@/hooks/useScrollEffects';
import {
  HERO_IMG, PRINCIPAL_IMG, SCHOOL, WHY_CHOOSE, PRINCIPAL, HIGHLIGHTS, FACILITIES_PREVIEW, NEWS, type NavKey,
} from '@/data/content';

type HomeProps = {
  onNavigate: (key: NavKey) => void;
};

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const count = useCountUp(value, visible);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-bold text-navy-800 sm:text-4xl">
        {count}<span className="text-gold-400">{suffix}</span>
      </p>
      <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-800" aria-label="Welcome">
        <img
          src={HERO_IMG}
          alt="Happy students of Indian Public School Hajipur"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          fetchPriority="high"
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-800/95 to-navy-700/80" />
        <div className="container-x relative flex min-h-[88vh] flex-col justify-center py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300 animate-slide-up">
              Admissions Open 2026–27
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] text-white text-balance sm:text-5xl lg:text-6xl animate-slide-up" style={{ animationDelay: '80ms' }}>
              Empowering Young Minds for a Brighter Tomorrow
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 text-pretty sm:text-lg animate-slide-up" style={{ animationDelay: '160ms' }}>
              A leading CBSE school in {SCHOOL.city} offering quality education, experienced faculty and holistic
              development from Nursery to Class XII.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center animate-slide-up" style={{ animationDelay: '240ms' }}>
              <RippleButton variant="gold" onClick={() => onNavigate('admissions')}>
                Apply for Admission <ChevronRight className="h-4 w-4" />
              </RippleButton>
              <RippleButton variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/15" onClick={() => onNavigate('contact')}>
                Contact School
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20" aria-label="Why choose us">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl text-balance">
              A trusted foundation for your child
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="card card-lift h-full p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-50 text-sky-500">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-800">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About + Principal */}
      <section className="bg-navy-50/50 py-20" aria-label="About the school">
        <div className="container-x">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px]">
              <div>
                <span className="eyebrow">About the School</span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl text-balance">
                  Nurturing potential since {SCHOOL.est}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 text-pretty">
                  {SCHOOL.full} is a {SCHOOL.affiliation.toLowerCase()}-affiliated institution committed to academic
                  excellence and holistic growth. For over {new Date().getFullYear() - SCHOOL.est} years, we have served
                  the families of {SCHOOL.city} with a caring environment, modern facilities and a curriculum that
                  balances knowledge with values.
                </p>
                <blockquote className="mt-6 flex gap-4 rounded-2xl border-l-4 border-gold-400 bg-white p-5 shadow-soft">
                  <Quote className="h-7 w-7 shrink-0 text-gold-400" />
                  <div>
                    <p className="font-display text-base font-medium leading-relaxed text-navy-800 text-balance">"{PRINCIPAL.quote}"</p>
                    <p className="mt-3 text-sm font-semibold text-navy-800">{PRINCIPAL.name}</p>
                    <p className="text-xs text-slate-500">{PRINCIPAL.role}</p>
                  </div>
                </blockquote>
                <RippleButton variant="navy" className="mt-7" onClick={() => onNavigate('about')}>
                  Read More <ArrowRight className="h-4 w-4" />
                </RippleButton>
              </div>
              <div className="relative mx-auto max-w-[360px]">
                <div className="overflow-hidden rounded-2xl shadow-lift">
                  <img src={PRINCIPAL_IMG} alt={`Portrait of ${PRINCIPAL.name}`} loading="lazy" className="aspect-[4/5] w-full object-cover" width={700} height={875} />
                </div>
                <span className="absolute -bottom-4 -right-4 hidden rounded-xl bg-gold-400 px-5 py-3 text-center shadow-soft sm:block">
                  <span className="block font-display text-xl font-bold text-navy-900">26</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-navy-900">Years of Service</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights / counters */}
      <section className="py-20" aria-label="School highlights">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Highlights</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">A legacy of measurable impact</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {HIGHLIGHTS.map((h) => (
              <StatItem key={h.label} {...h} />
            ))}
          </div>
        </div>
      </section>

      {/* Facilities preview */}
      <section className="bg-navy-50/50 py-20" aria-label="Facilities preview">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="eyebrow">Our Facilities</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl text-balance">Spaces designed for learning</h2>
            </div>
            <button onClick={() => onNavigate('facilities')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors hover:text-gold-500">
              View all facilities <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES_PREVIEW.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <article className="card card-lift group overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" width={700} height={438} />
                    <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-lg bg-white/90 text-navy-700 shadow-soft">
                      <f.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-bold text-navy-800">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{f.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="py-20" aria-label="Latest news">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Latest News</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-800 sm:text-3xl">News & announcements</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {NEWS.map((n, i) => (
              <Reveal key={n.title} delay={i * 80}>
                <article className="card card-lift group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={n.img} alt={n.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" width={600} height={375} />
                    <span className="absolute left-3 top-3 rounded-full bg-navy-800/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-300">{n.tag}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <time className="text-xs font-medium uppercase tracking-wide text-slate-400">{n.date}</time>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-navy-800">{n.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{n.excerpt}</p>
                    <a href="#" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors hover:text-gold-500">
                      Read more <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
