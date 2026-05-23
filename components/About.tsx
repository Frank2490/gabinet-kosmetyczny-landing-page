import Image from 'next/image';

const highlights = [
  {
    title: 'Certyfikowani specjaliści',
    subtitle: 'Stale podnosimy kwalifikacje',
  },
  {
    title: 'Naturalne kosmetyki',
    subtitle: 'Tylko sprawdzone marki',
  },
  {
    title: 'Indywidualne podejście',
    subtitle: 'Każda klientka jest wyjątkowa',
  },
];

export default function About() {
  return (
    <section id="o-nas" className="bg-cream py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Left column — image */}
          <div className="w-full lg:w-1/2 shrink-0">
            <div className="relative">
              {/* Decorative gold frame — hidden on mobile to prevent overflow */}
              <div
                className="absolute rounded-2xl border-2 border-gold inset-0 z-0 hidden lg:block"
                style={{ transform: 'translate(-12px, 12px)' }}
              />

              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden z-10 h-[340px] sm:h-[420px] lg:h-[560px]">
                <Image
                  src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&q=80"
                  alt="Zespół Salonu kosmetycznego Warszawa"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* Badge — bottom right */}
                <div className="absolute bottom-5 right-5 bg-bordo rounded-2xl p-4 text-center z-20">
                  <p className="font-display text-gold text-3xl leading-none">8+</p>
                  <p className="font-sans text-cream text-xs mt-1 leading-tight">
                    lat doświadczenia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column — content */}
          <div className="w-full lg:w-1/2">
            <p
              className="text-gold uppercase font-sans mb-3"
              style={{ fontSize: '13px', letterSpacing: '0.18em' }}
            >
              O nas
            </p>

            <h2 className="font-display text-bordo text-3xl md:text-4xl leading-tight">
              Pasja do piękna<br />od ponad 8 lat
            </h2>

            <div className="w-16 h-0.5 bg-gold mt-4" />

            <p className="font-sans text-gray-600 text-base leading-relaxed mt-6">
              Salon kosmetyczny Warszawa to miejsce, gdzie profesjonalizm spotyka się z pasją.
              Od ponad 8 lat tworzymy wyjątkowe doświadczenia dla naszych klientek, dbając
              o każdy detal i indywidualne podejście do każdej osoby.
            </p>

            <p className="font-sans text-gray-600 text-base leading-relaxed mt-4">
              Nasz zespół to wykwalifikowane kosmetyczki z wieloletnim doświadczeniem, które
              nieustannie podnoszą swoje kwalifikacje śledząc najnowsze trendy w branży beauty.
            </p>

            {/* Highlights */}
            <div className="flex flex-col sm:flex-row gap-6 mt-8">
              {highlights.map((h) => (
                <div key={h.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-light flex items-center justify-center shrink-0">
                    <span className="text-gold-dark font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <p className="font-sans text-bordo font-medium text-sm">{h.title}</p>
                    <p className="font-sans text-gray-500 text-xs mt-0.5">{h.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA button */}
            <a
              href="#kontakt"
              className="inline-block mt-8 px-8 py-3 bg-bordo text-cream font-medium rounded-full text-sm tracking-wide transition-colors duration-200 hover:bg-bordo-dark cursor-pointer"
            >
              Umów wizytę
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
