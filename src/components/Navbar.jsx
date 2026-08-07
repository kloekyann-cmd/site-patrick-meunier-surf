'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkBase = 'transition-colors duration-300';
  const linkColor = scrolled ? 'text-anthracite-mid hover:text-anthracite' : 'text-anthracite hover:text-anthracite-mid';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-sable/92 backdrop-blur-md border-b border-sable-dark/20 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="h-[84px] md:h-[112px] flex items-center justify-between">

          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo/mola-mola-logo.png"
              alt="Mola Mola"
              className="object-contain block md:hidden"
              style={{ height: '60px', width: '60px' }}
            />
            <img
              src="/logo/mola-mola-logo.png"
              alt="Mola Mola"
              className="object-contain hidden md:block"
              style={{ height: '88px', width: '88px' }}
            />
            <span
              className={`font-brand font-bold text-4xl md:text-5xl tracking-wide transition-colors duration-300 ${scrolled ? 'text-anthracite' : 'text-sable'}`}
              style={{ WebkitTextStroke: '1.5px currentColor', paintOrder: 'stroke fill' }}
            >
              Mola Mola
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-9 text-xs tracking-widest uppercase">
            {[
              { href: '#services', label: 'Planches' },
              { href: '#services', label: 'Réparation' },
              { href: '#atelier',  label: 'Atelier' },
              { href: '#galerie',  label: 'Galerie' },
            ].map(({ href, label }) => (
              <li key={label}>
                <a href={href} className={`${linkBase} ${linkColor}`}>{label}</a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className={`${linkBase} text-turquoise hover:text-turquoise-dark font-medium`}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className={`md:hidden flex gap-5 text-xs tracking-widest uppercase ${linkBase} ${
            scrolled ? 'text-anthracite-mid' : 'text-anthracite'
          }`}>
            <a href="#services" className="hover:opacity-75 transition-opacity">Planches</a>
            <a href="#atelier"  className="hover:opacity-75 transition-opacity">Atelier</a>
            <a href="#galerie"  className="hover:opacity-75 transition-opacity">Galerie</a>
            <a href="#contact"  className="text-turquoise font-medium">Contact</a>
          </div>

        </div>
      </nav>
    </header>
  );
}
