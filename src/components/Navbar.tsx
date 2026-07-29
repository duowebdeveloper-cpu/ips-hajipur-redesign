import { useEffect, useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { NAV_ITEMS, SCHOOL, type NavKey } from '@/data/content';

type NavbarProps = {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
};

export default function Navbar({ active, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (key: NavKey) => {
    onNavigate(key);
    setOpen(false);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-soft backdrop-blur' : 'bg-white'}`}>
      <nav className="container-x flex h-[var(--header-h)] items-center justify-between" aria-label="Primary">
        <button onClick={() => go('home')} className="flex items-center gap-2.5" aria-label={`${SCHOOL.full} — home`}>
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-800 text-gold-400">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="leading-tight text-left">
            <span className="block font-display text-base font-extrabold text-navy-800">IPS Hajipur</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-sky-500">Indian Public School</span>
          </span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <li key={item.key}>
                <button
                  onClick={() => go(item.key)}
                  className={`group relative rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'text-navy-800' : 'text-slate-600 hover:text-navy-800'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400 transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-lg text-navy-800 hover:bg-navy-50 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden">
          <div className="border-t border-navy-100 bg-white px-5 py-3">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.key;
                return (
                  <li key={item.key}>
                    <button
                      onClick={() => go(item.key)}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                        isActive ? 'bg-navy-50 text-navy-800' : 'text-slate-700 hover:bg-navy-50'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
