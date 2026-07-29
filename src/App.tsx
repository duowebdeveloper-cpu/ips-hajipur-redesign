import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FaqSchema from '@/components/FaqSchema';
import Home from '@/components/pages/Home';
import About from '@/components/pages/About';
import Academics from '@/components/pages/Academics';
import Facilities from '@/components/pages/Facilities';
import Gallery from '@/components/pages/Gallery';
import Admissions from '@/components/pages/Admissions';
import Contact from '@/components/pages/Contact';
import { NAV_ITEMS, type NavKey } from '@/data/content';

const TITLES: Record<NavKey, string> = {
  home: 'Indian Public School Hajipur | Best CBSE School in Hajipur',
  about: 'About Us | Indian Public School Hajipur',
  academics: 'Academics | Indian Public School Hajipur',
  facilities: 'Facilities | Indian Public School Hajipur',
  gallery: 'Gallery | Indian Public School Hajipur',
  admissions: 'Admissions Open 2026-27 | Indian Public School Hajipur',
  contact: 'Contact Us | Indian Public School Hajipur',
};

export default function App() {
  const [active, setActive] = useState<NavKey>('home');

  const navigate = (key: NavKey) => {
    setActive(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keep the document title + active nav in sync with the current "page".
  useEffect(() => {
    document.title = TITLES[active];
  }, [active]);

  const renderPage = () => {
    switch (active) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'about': return <About />;
      case 'academics': return <Academics onNavigate={navigate} />;
      case 'facilities': return <Facilities />;
      case 'gallery': return <Gallery />;
      case 'admissions': return <Admissions />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  // Index of active tab — used to set the hidden fallback for screen readers.
  const activeIndex = NAV_ITEMS.findIndex((n) => n.key === active);

  return (
    <div className="flex min-h-screen flex-col">
      <FaqSchema />
      <Navbar active={active} onNavigate={navigate} />
      <main id="main" className="flex-1" aria-label={NAV_ITEMS[activeIndex]?.label}>
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
