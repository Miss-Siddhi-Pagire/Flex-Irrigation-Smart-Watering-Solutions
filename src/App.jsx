import { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollWidgets from './components/ScrollWidgets';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import { PRODUCTS } from './data/products';
import { useRevealObserver } from './hooks/useRevealObserver';

const PAGES = ['home', 'about', 'services', 'gallery', 'contact'];

function getHashRoute() {
  const h = window.location.hash.slice(1);
  return PAGES.includes(h) ? h : 'home';
}

export default function App() {
  const initialRoute = getHashRoute();
  const shouldPlayLoader =
    initialRoute === 'home' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [route, setRoute] = useState(initialRoute);
  const [heroReady, setHeroReady] = useState(!shouldPlayLoader);
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [quoteProduct, setQuoteProduct] = useState(PRODUCTS[0].n);

  const curtainRef = useRef(null);
  const prevRouteRef = useRef(initialRoute);

  const handleRevealHero = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Hash router listener
  useEffect(() => {
    const onHashChange = () => {
      const next = getHashRoute();
      setRoute(next);
      if (next === 'home') {
        setHeroReady(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll to top & play curtain wipe when returning to Home
  useEffect(() => {
    window.scrollTo(0, 0);
    if (prevRouteRef.current !== route && route === 'home' && curtainRef.current) {
      const curtain = curtainRef.current;
      curtain.classList.remove('wipe');
      void curtain.offsetWidth;
      curtain.classList.add('wipe');
    }
    prevRouteRef.current = route;
  }, [route]);

  // IntersectionObserver for .rv reveals & counters
  useRevealObserver(route);

  // Global Hero parallax, 3D tilt, card spotlight & button ripple
  useEffect(() => {
    const canHover = window.matchMedia('(hover:hover)').matches;

    const onPointerMove = (e) => {
      const activeBg = document.querySelector('.sl.on .sl-bg');
      if (activeBg && canHover) {
        const px = (e.clientX / window.innerWidth - 0.5) * -22;
        const py = (e.clientY / window.innerHeight - 0.5) * -16;
        activeBg.style.setProperty('--px', `${px.toFixed(1)}px`);
        activeBg.style.setProperty('--py', `${py.toFixed(1)}px`);
      }

      const el = e.target.closest && e.target.closest('.sp');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      if (el.classList.contains('tl') && canHover) {
        el.style.transform = `rotateX(${(0.5 - y / r.height) * 9}deg) rotateY(${(x / r.width - 0.5) * 11}deg) translateY(-8px)`;
      }
    };

    const onPointerOut = (e) => {
      const el = e.target.closest && e.target.closest('.tl');
      if (el) el.style.transform = '';
    };

    const onClick = (e) => {
      const btn = e.target.closest && e.target.closest('.b');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const s = document.createElement('span');
      s.className = 'rpl';
      const sz = Math.max(r.width, r.height);
      s.style.width = `${sz}px`;
      s.style.height = `${sz}px`;
      s.style.left = `${e.clientX - r.left - sz / 2}px`;
      s.style.top = `${e.clientY - r.top - sz / 2}px`;
      btn.appendChild(s);
      setTimeout(() => s.remove(), 650);
    };

    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerout', onPointerOut);
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <>
      {shouldPlayLoader && <Preloader onRevealHero={handleRevealHero} />}
      <div id="curtain" ref={curtainRef} aria-hidden="true" />
      <Header currentRoute={route} />

      <main>
        {route === 'home' && (
          <Home key="home" heroReady={heroReady} onSelectService={setActiveServiceTab} />
        )}
        {route === 'about' && <About key="about" />}
        {route === 'services' && (
          <Services
            key="services"
            activeTab={activeServiceTab}
            onSelectTab={setActiveServiceTab}
            onSelectQuote={setQuoteProduct}
          />
        )}
        {route === 'gallery' && <Gallery key="gallery" />}
        {route === 'contact' && <Contact key="contact" selectedProduct={quoteProduct} />}
      </main>

      <Footer onSelectService={setActiveServiceTab} />
      <ScrollWidgets />
    </>
  );
}
