const navLinks = [
  { label: 'Strona główna', href: '#hero' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Opinie', href: '#opinie' },
  { label: 'Kontakt', href: '#kontakt' },
];

const INSTAGRAM_URL =
  'https://www.instagram.com/centrum_kosmetyczne_kielce?igsh=MWJqZHkzcWducGx0eQ%3D%3D&utm_source=qr';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#4A0E22' }} className="pt-12 md:pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Top three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left">

          {/* Column 1 — Logo & description */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#hero" className="flex flex-col leading-tight items-center md:items-start">
              <span className="font-display text-gold text-2xl">Salon kosmetyczny</span>
              <span className="text-gold-light text-sm tracking-widest mt-0.5">Warszawa</span>
            </a>
            <p className="font-sans text-cream/60 text-sm leading-relaxed mt-4 max-w-[260px]">
              Twoje miejsce piękna w sercu Warszawy. Profesjonalne zabiegi kosmetyczne
              w eleganckim wnętrzu.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="mt-6 inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:bg-gold/10 cursor-pointer"
              style={{ border: '1px solid rgba(201,168,76,0.40)' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="#C9A84C" stroke="none"/>
              </svg>
            </a>
          </div>

          {/* Column 2 — Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="text-gold font-medium text-sm uppercase mb-6"
              style={{ letterSpacing: '0.14em' }}
            >
              Nawigacja
            </p>
            <ul className="flex flex-col gap-3 items-center md:items-start">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-cream/60 text-sm transition-colors duration-200 hover:text-gold cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="text-gold font-medium text-sm uppercase mb-6"
              style={{ letterSpacing: '0.14em' }}
            >
              Kontakt
            </p>
            <ul className="flex flex-col gap-4 items-center md:items-start">
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <span className="font-sans text-cream/60 text-sm leading-relaxed text-left">
                  Marszałkowska 42/8,&nbsp;00-672 Warszawa
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.68 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6.29 6.29l1.62-1.62a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
                </svg>
                <a
                  href="tel:880703730"
                  className="font-sans text-cream/60 text-sm transition-colors duration-200 hover:text-gold cursor-pointer"
                >
                  880 703 730
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="#C9A84C" stroke="none"/>
                </svg>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-cream/60 text-sm transition-colors duration-200 hover:text-gold break-all cursor-pointer"
                >
                  @centrum_kosmetyczne_kielce
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="mt-12 pt-8" style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <p className="font-sans text-cream/40 text-xs">
              © 2024 Salon kosmetyczny Warszawa. Wszelkie prawa zastrzeżone.
            </p>
            <p className="font-sans text-cream/40 text-xs">
              Wykonano z ❤️ dla piękna
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
