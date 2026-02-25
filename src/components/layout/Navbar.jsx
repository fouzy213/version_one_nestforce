import { useState } from 'react';
import Icon from '../ui/Icon';

const navLinks = [
  { label: 'Home',               href: '#hero' },
  { label: 'Become distributor', href: '#cta' },
  { label: 'Contact',            href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-5">
      <div className="section-container">

        {/* ── Boîte nav arrondie (style maquette) ──────────────────────────── */}
        <div className="flex items-center justify-between
                        bg-white/[0.06] backdrop-blur-md
                        border border-white/[0.10]
                        rounded-2xl px-6 py-3">

          {/* Logo blanc avec drapeau tricolore — version SVG native pour fonds sombres */}
          <a href="#hero" className="group shrink-0">
            <img
              src="/images/logo-netforce-blanc.svg"
              alt="NetForce — High-Tech Tactical Glove"
              className="h-9 md:h-10 w-auto opacity-90 group-hover:opacity-100
                         transition-opacity duration-200 select-none"
              draggable="false"
            />
          </a>

          {/* Liens desktop */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 hover:text-white font-medium transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Hamburger mobile */}
          <button
            className="md:hidden p-1.5 rounded-lg text-white/70 hover:text-white
                       hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="w-5 h-5" />
          </button>
        </div>

        {/* ── Menu mobile déroulant ─────────────────────────────────────────── */}
        {menuOpen && (
          <div className="md:hidden mt-2 bg-hero-bg/95 backdrop-blur-md
                          border border-white/10 rounded-2xl px-6 py-4
                          flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm text-white/80 hover:text-white font-medium
                           border-b border-white/[0.06] last:border-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

      </div>
    </header>
  );
}
