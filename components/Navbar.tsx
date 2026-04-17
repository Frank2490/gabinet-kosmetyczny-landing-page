'use client';

import { useState } from 'react';

const navLinks = [
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-bordo shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">

        {/* Logo */}
        <a href="#hero" className="flex flex-col leading-tight shrink-0">
          <span className="font-display text-gold text-lg md:text-2xl tracking-wide whitespace-nowrap">
            Centrum Kosmetyczne
          </span>
          <span className="text-gold-light text-[10px] md:text-xs tracking-[0.2em] uppercase">
            Kielce
          </span>
        </a>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream text-sm tracking-wide transition-colors duration-200 hover:text-gold cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="ml-2 px-5 py-2 text-sm border border-gold text-gold rounded-full transition-all duration-200 hover:bg-gold hover:text-bordo-dark font-medium tracking-wide cursor-pointer"
          >
            Umów wizytę
          </a>
        </div>

        {/* Hamburger button — mobile only */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] cursor-pointer shrink-0"
        >
          <span
            className={`block h-[2px] w-6 bg-gold rounded transition-all duration-300 origin-center ${
              isOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gold rounded transition-all duration-200 ${
              isOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gold rounded transition-all duration-300 origin-center ${
              isOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-bordo-dark flex flex-col items-center gap-6 py-10 px-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-cream text-lg tracking-wide transition-colors duration-200 hover:text-gold cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setIsOpen(false)}
            className="mt-2 px-8 py-3 text-base border border-gold text-gold rounded-full transition-all duration-200 hover:bg-gold hover:text-bordo-dark font-medium tracking-wide cursor-pointer"
          >
            Umów wizytę
          </a>
        </div>
      </div>
    </nav>
  );
}
