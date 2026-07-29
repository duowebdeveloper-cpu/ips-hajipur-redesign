import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { GALLERY, GALLERY_CATEGORIES, type GalleryCat } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCat | 'All'>('All');
  const [active, setActive] = useState<number | null>(null);

  const items = GALLERY.map((g, i) => ({ ...g, idx: i }));
  const filtered = filter === 'All' ? items : items.filter((g) => g.cat === filter);
  const filteredIdxs = filtered.map((g) => g.idx);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => {
      setActive((cur) => {
        if (cur === null) return cur;
        const pos = filteredIdxs.indexOf(cur);
        if (pos === -1) return cur;
        const next = (pos + dir + filteredIdxs.length) % filteredIdxs.length;
        return filteredIdxs[next];
      });
    },
    [filteredIdxs]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  const tabs: (GalleryCat | 'All')[] = ['All', ...GALLERY_CATEGORIES];

  return (
    <div className="page-enter">
      <section className="bg-navy-800 py-16 text-white">
        <div className="container-x">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Gallery</span>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl text-balance">Campus Gallery</h1>
          <p className="mt-4 max-w-xl text-white/75">A glimpse of everyday life, events and learning at IPS Hajipur.</p>
        </div>
      </section>

      <section className="py-20" aria-label="Gallery">
        <div className="container-x">
          {/* Category filter */}
          <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery categories">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                role="tab"
                aria-selected={filter === t}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === t ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((g, i) => (
              <Reveal key={g.idx} delay={(i % 4) * 60}>
                <button
                  onClick={() => setActive(g.idx)}
                  className="group relative block aspect-square w-full overflow-hidden rounded-xl shadow-card focus-visible:outline-none"
                  aria-label={`View image: ${g.alt}`}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" width={800} height={800} />
                  <div className="absolute inset-0 bg-navy-900/0 transition-colors duration-300 group-hover:bg-navy-900/30" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-navy-950/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button onClick={close} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close viewer">
            <X className="h-6 w-6" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous image">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY[active].src} alt={GALLERY[active].alt} className="max-h-[80vh] w-full rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-sm text-white/75">{GALLERY[active].alt}</figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next image">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
