import Image from 'next/image';

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    alt: 'Zabieg pielęgnacyjny',
    tall: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80',
    alt: 'Stylizacja paznokci',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    alt: 'Makijaż',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80',
    alt: 'Pielęgnacja rzęs',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    alt: 'Zabieg na twarz',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80',
    alt: 'Relaks w salonie',
    tall: false,
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-16 lg:py-24" style={{ backgroundColor: '#4A0E22' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <div className="text-center mb-8 md:mb-12">
          <p
            className="text-gold uppercase font-sans mb-3"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Nasze realizacje
          </p>
          <h2 className="font-display text-cream text-3xl md:text-4xl mb-4">Galeria</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">

          {/* Photo 1 — tall on desktop, uniform on mobile */}
          <div className="relative rounded-2xl overflow-hidden group h-[180px] sm:h-[280px] lg:h-auto lg:row-span-2">
            <div className="h-full lg:min-h-[500px]">
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-bordo-dark opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            </div>
          </div>

          {/* Photos 2–6 */}
          {photos.slice(1).map((photo) => (
            <div
              key={photo.src}
              className="relative rounded-2xl overflow-hidden group h-[180px] sm:h-[280px] lg:h-[240px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-bordo-dark opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
