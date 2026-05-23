import { MapPin, Phone, AtSign } from 'lucide-react';

const contactItems = [
  {
    Icon: MapPin,
    label: 'Adres',
    content: (
      <div className="text-center">
        <p className="font-sans text-gray-700 text-base break-words">Marszałkowska 42/8</p>
        <p className="font-sans text-gray-700 text-base break-words">00-672 Warszawa</p>
      </div>
    ),
  },
  {
    Icon: Phone,
    label: 'Telefon',
    content: (
      <a
        href="tel:880703730"
        className="font-sans text-gray-700 text-base transition-colors duration-200 hover:text-gold cursor-pointer text-center block break-words"
      >
        880 703 730
      </a>
    ),
  },
  {
    Icon: AtSign,
    label: 'Instagram',
    content: (
      <a
        href="https://www.instagram.com/centrum_kosmetyczne_kielce?igsh=MWJqZHkzcWducGx0eQ%3D%3D&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
        className="font-sans text-gray-700 text-base transition-colors duration-200 hover:text-gold break-all cursor-pointer text-center block"
      >
        @centrum_kosmetyczne_kielce
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <section id="kontakt" className="bg-cream py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <div className="text-center mb-10 lg:mb-16">
          <p
            className="text-gold uppercase font-sans mb-3"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Kontakt
          </p>
          <h2 className="font-display text-bordo text-3xl md:text-4xl mb-4">Umów wizytę</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-3" />
          <p className="font-sans text-gray-500 text-lg mt-3">
            Skontaktuj się z nami i zadbaj o siebie już dziś
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto max-w-3xl">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center p-6 bg-white rounded-2xl max-w-sm mx-auto w-full"
              style={{ border: '1px solid rgba(201,168,76,0.30)' }}
            >
              {/* Icon circle */}
              <div
                className="rounded-full bg-gold-light flex items-center justify-center mx-auto"
                style={{ width: '50px', height: '50px' }}
              >
                <item.Icon size={22} strokeWidth={1.5} className="text-gold-dark" />
              </div>

              {/* Label */}
              <p
                className="font-sans text-bordo font-medium text-sm uppercase text-center mt-3 mb-2"
                style={{ letterSpacing: '0.1em' }}
              >
                {item.label}
              </p>

              {/* Value */}
              {item.content}
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <a
            href="tel:880703730"
            className="w-full sm:w-auto text-center px-12 py-4 bg-bordo text-cream font-medium text-base rounded-full transition-colors duration-200 hover:bg-bordo-dark cursor-pointer"
          >
            Zadzwoń i umów wizytę
          </a>
        </div>
      </div>
    </section>
  );
}
