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
    <footer style={{ backgroundColor: '#4A0E22' }} className="pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

          {/* Column 1 — Logo & description */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#hero" className="flex flex-col leading-tight items-center md:items-start">
              <span className="font-display text-gold text-2xl">Centrum Kosmetyczne</span>
              <span className="text-gold-light text-sm tracking-widest mt-0.5">Kielce</span>
            </a>
            <p className="font-sans text-cream/60 text-sm leading-relaxed mt-4 max-w-[260px]">
              Twoje miejsce piękna w sercu Kielc. Profesjonalne zabiegi kosmetyczne
              w eleganckim wnętrzu.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="mt-6 inline-flex items-center justify-center w-10 h-10 rounded-full text-base transition-all duration-200 hover:bg-gold/10 cursor-pointer"
              style={{ border: '1px solid rgba(201,168,76,0.40)' }}
            >
              📸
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
                <span className="text-gold shrink-0" style={{ fontSize: '14px' }}>📍</span>
                <span className="font-sans text-cream/60 text-sm leading-relaxed text-left">
                  Piekoszowska 111A/7,&nbsp;25-632 Kielce
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold shrink-0" style={{ fontSize: '14px' }}>📞</span>
                <a
                  href="tel:880703730"
                  className="font-sans text-cream/60 text-sm transition-colors duration-200 hover:text-gold cursor-pointer"
                >
                  880 703 730
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold shrink-0" style={{ fontSize: '14px' }}>📸</span>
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
              © 2024 Centrum Kosmetyczne Kielce. Wszelkie prawa zastrzeżone.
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
