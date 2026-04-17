import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
        alt="Salon kosmetyczny Centrum Kosmetyczne Kielce"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Mobile overlay — solid dark for text legibility */}
      <div
        className="absolute inset-0 md:hidden"
        style={{ background: 'rgba(74,14,34,0.72)' }}
      />

      {/* Desktop overlay — gradient left → transparent */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(to right, rgba(74,14,34,0.82) 0%, rgba(74,14,34,0.55) 45%, rgba(74,14,34,0.10) 75%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="max-w-[600px] mx-auto md:mx-0 text-center md:text-left animate-hero-in">

          {/* Label */}
          <p
            className="text-gold uppercase tracking-widest mb-4 font-sans"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Twoje miejsce piękna w Kielcach
          </p>

          {/* Heading */}
          <h1 className="font-display text-white text-3xl md:text-5xl leading-tight mb-5">
            Odkryj swoją<br />
            wyjątkową piękność
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-cream/90 text-base sm:text-lg mb-8 leading-relaxed">
            Profesjonalne zabiegi kosmetyczne w eleganckim wnętrzu.
            Oddaj się w ręce naszych ekspertów i poczuj różnicę.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 items-center md:items-start justify-center md:justify-start">
            <a
              href="#kontakt"
              className="w-full sm:w-auto px-7 py-3 bg-gold text-bordo-dark font-medium rounded-full text-sm tracking-wide transition-colors duration-200 hover:bg-gold-dark text-center cursor-pointer"
            >
              Umów wizytę
            </a>
            <a
              href="#uslugi"
              className="w-full sm:w-auto px-7 py-3 border border-cream/70 text-cream rounded-full text-sm tracking-wide transition-all duration-200 hover:border-gold hover:text-gold text-center cursor-pointer"
            >
              Poznaj ofertę
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
