import { useEffect, useState } from 'react';
import Icon from './Icon';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Products & Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ currentRoute }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocClick = (e) => {
      if (!e.target.closest('#hd')) setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [menuOpen]);

  return (
    <header id="hd" className={scrolled ? 's' : ''}>
      <div className="nv">
        <a href="#home" className="lg">
          <span>
            <Icon name="droplet" />
          </span>
          Mauli Drip Irrigation
        </a>
        <nav id="nv" className={menuOpen ? 'open' : ''} aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-r={link.id}
              className={currentRoute === link.id ? 'act' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="b mob-call" href="tel:+919356161738">
            <Icon name="phone" />
            Call +91 93561 61738
          </a>
        </nav>
        <a className="b" href="tel:+919356161738">
          <Icon name="phone" />
          +91 93561 61738
        </a>
        <button
          className="bg"
          id="bg"
          aria-label="Toggle Menu"
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
        >
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}
