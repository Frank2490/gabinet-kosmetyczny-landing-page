import { Sparkles, Eye, Palette, Leaf, Brush, Wind } from 'lucide-react';

const services = [
  {
    Icon: Sparkles,
    name: 'Manicure & Pedicure',
    description:
      'Kompleksowa pielęgnacja dłoni i stóp z użyciem najwyższej jakości produktów.',
    price: 'od 80 zł',
  },
  {
    Icon: Eye,
    name: 'Stylizacja Rzęs',
    description:
      'Przedłużanie i zagęszczanie rzęs metodą 1:1, objętościową lub rosyjską.',
    price: 'od 180 zł',
  },
  {
    Icon: Palette,
    name: 'Makijaż',
    description:
      'Makijaż dzienny, wieczorowy oraz okolicznościowy dopasowany do Twoich potrzeb.',
    price: 'od 150 zł',
  },
  {
    Icon: Leaf,
    name: 'Zabiegi na Twarz',
    description:
      'Profesjonalne zabiegi pielęgnacyjne i oczyszczające dostosowane do typu skóry.',
    price: 'od 120 zł',
  },
  {
    Icon: Brush,
    name: 'Henna & Laminacja Brwi',
    description:
      'Stylizacja, henna i laminacja brwi dla idealnie zdefiniowanego spojrzenia.',
    price: 'od 60 zł',
  },
  {
    Icon: Wind,
    name: 'Masaż Relaksacyjny',
    description:
      'Relaksacyjny masaż całego ciała w aromatycznym otoczeniu naszego salonu.',
    price: 'od 160 zł',
  },
];

export default function Services() {
  return (
    <section id="uslugi" className="bg-cream py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <div className="text-center mb-10 lg:mb-16">
          <p
            className="text-gold uppercase tracking-widest font-sans mb-3"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Co oferujemy
          </p>
          <h2 className="font-display text-bordo text-3xl md:text-4xl mb-4">
            Nasze usługi
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-5" />
          <p className="font-sans text-gray-500 text-lg max-w-[500px] mx-auto leading-relaxed">
            Oferujemy szeroki zakres zabiegów kosmetycznych wykonywanych
            z najwyższą starannością
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {services.map((service) => (
            <div
              key={service.name}
              className="bg-white border border-gold-light/50 rounded-2xl p-6 md:p-8 flex flex-col transition-all duration-300 hover:shadow-lg hover:border-gold"
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-gold-light flex items-center justify-center mb-4 shrink-0">
                <service.Icon size={24} strokeWidth={1.5} className="text-gold-dark" />
              </div>

              {/* Name */}
              <h3 className="font-display text-bordo text-xl font-semibold">
                {service.name}
              </h3>

              {/* Description */}
              <p className="font-sans text-gray-600 text-sm leading-relaxed mt-2 flex-1">
                {service.description}
              </p>

              {/* Price */}
              <div className="mt-4 pt-4 border-t border-gold-light">
                <span
                  className="text-gold-dark font-semibold text-sm uppercase tracking-widest"
                  style={{ letterSpacing: '0.12em' }}
                >
                  {service.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
