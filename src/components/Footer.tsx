import { useState, type FormEvent } from 'react';
import { GraduationCap, MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, Twitter, ChevronRight } from 'lucide-react';
import { SCHOOL, QUICK_LINKS, SOCIALS, type NavKey } from '@/data/content';

const socialIcons: Record<string, typeof Facebook> = { Facebook, Instagram, Youtube, Twitter };

type FooterProps = {
  onNavigate: (key: NavKey) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail('');
  };

  return (
    <footer className="bg-navy-800 text-white">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + newsletter */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold-400 text-navy-900">
                <GraduationCap className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-base font-extrabold">IPS Hajipur</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-300">Indian Public School</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              The best CBSE school in Hajipur — empowering young minds for a brighter tomorrow since {SCHOOL.est}.
            </p>
            <form onSubmit={subscribe} className="mt-6">
              <label htmlFor="newsletter" className="mb-2 block text-sm font-semibold">Newsletter</label>
              {done ? (
                <p className="rounded-lg bg-white/10 px-4 py-3 text-sm text-gold-300">Subscribed. Thank you!</p>
              ) : (
                <div className="flex gap-2">
                  <input
                    id="newsletter" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold-400"
                  />
                  <button type="submit" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gold-400 text-navy-900 transition-colors hover:bg-gold-300" aria-label="Subscribe">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-gold-300">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.key}>
                  <button onClick={() => onNavigate(link.key)} className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-gold-300">
                    <ChevronRight className="h-4 w-4 text-gold-400" /> {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact info */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-gold-300">Reach Us</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3 text-white/70"><MapPin className="h-5 w-5 shrink-0 text-gold-400" /> {SCHOOL.address}</li>
              <li className="flex gap-3 text-white/70"><Phone className="h-5 w-5 shrink-0 text-gold-400" /> <a href={`tel:${SCHOOL.phone}`} className="hover:text-gold-300">{SCHOOL.phone}</a></li>
              <li className="flex gap-3 text-white/70"><Mail className="h-5 w-5 shrink-0 text-gold-400" /> <a href={`mailto:${SCHOOL.email}`} className="hover:text-gold-300">{SCHOOL.email}</a></li>
              <li className="flex gap-3 text-white/70"><Clock className="h-5 w-5 shrink-0 text-gold-400" /> {SCHOOL.hours}</li>
            </ul>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <a key={s.label} href={s.href} aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-gold-400 hover:text-navy-900">
                    {Icon && <Icon className="h-5 w-5" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Map */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-gold-300">Find Us</h2>
            <div className="mt-5 overflow-hidden rounded-lg border border-white/15">
              <iframe
                title="Indian Public School Hajipur location"
                src="https://www.google.com/maps?q=Hajipur,Bihar&output=embed"
                className="h-44 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">© {new Date().getFullYear()} {SCHOOL.full}. All rights reserved.</p>
          <p className="text-xs text-white/50">Best CBSE School in Hajipur · Admissions Open 2026-27</p>
        </div>
      </div>
    </footer>
  );
}
