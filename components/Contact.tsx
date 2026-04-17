const contactItems = [
  {
    icon: '📍',
    label: 'Adres',
    content: (
      <>
        <p className="font-sans text-gray-700 text-base">Piekoszowska 111A/7</p>
        <p className="font-sans text-gray-700 text-base">25-632 Kielce</p>
      </>
    ),
  },
  {
    icon: '📞',
    label: 'Telefon',
    content: (
      <a
        href="tel:880703730"
        className="font-sans text-gray-700 text-base transition-colors duration-200 hover:text-gold cursor-pointer"
      >
        880 703 730
      </a>
    ),
  },
  {
    icon: '📸',
    label: 'Instagram',
    content: (
      <a
        href="https://www.instagram.com/centrum_kosmetyczne_kielce?igsh=MWJqZHkzcWducGx0eQ%3D%3D&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
        className="font-sans text-gray-700 text-base transition-colors duration-200 hover:text-gold break-all cursor-pointer"
      >
        @centrum_kosmetyczne_kielce
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <section id="kontakt" className="bg-cream py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-gold uppercase font-sans mb-3"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Kontakt
          </p>
          <h2 className="font-display text-bordo text-4xl mb-4">Umów wizytę</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-3" />
          <p className="font-sans text-gray-500 text-lg mt-3">
            Skontaktuj się z nami i zadbaj o siebie już dziś
          </p>
        </div>

        {/* Single centered column */}
        <div className="max-w-[600px] mx-auto">

          {/* Contact items — column on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row items-start sm:justify-center gap-8">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-start gap-4 w-full sm:w-auto">
                <div
                  className="rounded-full bg-gold-light flex items-center justify-center shrink-0"
                  style={{ width: '50px', height: '50px', fontSize: '20px' }}
                >
                  {item.icon}
                </div>
                <div>
                  <p
                    className="font-sans text-bordo font-medium text-sm uppercase mb-1"
                    style={{ letterSpacing: '0.1em' }}
                  >
                    {item.label}
                  </p>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          {/* Button — full width mobile, auto desktop */}
          <div className="flex justify-center mt-10">
            <a
              href="tel:880703730"
              className="w-full sm:w-auto text-center px-12 py-4 bg-bordo text-cream font-medium text-base rounded-full transition-colors duration-200 hover:bg-bordo-dark cursor-pointer"
            >
              Zadzwoń i umów wizytę
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
