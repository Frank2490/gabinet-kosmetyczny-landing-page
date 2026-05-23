const reviews = [
  {
    name: 'Anna K.',
    role: 'Stała klientka',
    content:
      'Jestem klientką Salonu kosmetycznego od ponad trzech lat i nigdy się nie zawiodłam. Zabiegi na twarz zrobiły cuda dla mojej cery, a panie zawsze podchodzą do mnie z pełnym profesjonalizmem i ciepłem. Polecam z całego serca!',
    rating: 5,
  },
  {
    name: 'Marta W.',
    role: 'Stała klientka',
    content:
      'Stylizacja rzęs na najwyższym poziomie! Efekt utrzymuje się długo, a sama atmosfera salonu sprawia że każda wizyta to prawdziwy relaks. Wreszcie znalazłam miejsce gdzie czuję się wyjątkowo.',
    rating: 5,
  },
  {
    name: 'Karolina M.',
    role: 'Klientka',
    content:
      'Byłam tu po raz pierwszy na manicure hybrydowym i jestem zachwycona. Pani kosmetyczka była bardzo dokładna, a efekt lepszy niż w niejednym salonie w centrum miasta. Na pewno wrócę!',
    rating: 5,
  },
];

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('');
}

export default function Reviews() {
  return (
    <section id="opinie" className="bg-bordo py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <div className="text-center mb-10 lg:mb-16">
          <p
            className="text-gold uppercase font-sans mb-3"
            style={{ fontSize: '13px', letterSpacing: '0.18em' }}
          >
            Opinie
          </p>
          <h2 className="font-display text-cream text-3xl md:text-4xl mb-4">
            Co mówią nasze klientki
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-2xl p-6 md:p-8 flex flex-col"
              style={{
                backgroundColor: '#4A0E22',
                border: '1px solid rgba(201,168,76,0.20)',
              }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-gold" style={{ fontSize: '18px' }}>
                    ★
                  </span>
                ))}
              </div>

              {/* Decorative quote mark */}
              <div
                className="font-display text-gold leading-none mt-2"
                style={{ fontSize: '64px', opacity: 0.30, lineHeight: 1 }}
              >
                &ldquo;
              </div>

              {/* Review text */}
              <p className="font-sans text-cream/90 text-base leading-relaxed mt-2 italic flex-1">
                {review.content}
              </p>

              {/* Separator + author */}
              <div
                className="mt-6 pt-6 flex items-center gap-3"
                style={{ borderTop: '1px solid rgba(201,168,76,0.20)' }}
              >
                <div
                  className="rounded-full bg-gold flex items-center justify-center shrink-0 font-semibold text-sm text-bordo-dark"
                  style={{ width: '44px', height: '44px' }}
                >
                  {initials(review.name)}
                </div>
                <div>
                  <p className="font-sans text-cream font-medium text-sm">{review.name}</p>
                  <p className="font-sans text-gold-light text-xs mt-0.5">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
