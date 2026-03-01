export default function SectionServices() {
  return (
    <section id="servicios" className="py-24 bg-dark max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-beige mb-3">
            Nuestros servicios
          </span>
          <h2 className="font-serif text-[2.5rem] font-bold text-white mb-6 max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
            {"Elegi tu experiencia "}
            <span className="text-gold">Boston</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className={`bg-dark-soft border rounded-2xl px-6 py-8 text-center h-full relative overflow-hidden service-card-hover max-sm:px-5 max-sm:py-6 ${
                service.featured
                  ? "border-gold bg-gradient-to-b from-gold/8 to-dark-soft"
                  : "border-gold/10"
              }`}
            >
              {service.badge && (
                <span className="absolute top-4 right-4 bg-gold text-dark text-[0.7rem] font-bold tracking-[1px] uppercase px-3 py-1 rounded-full">
                  {service.badge}
                </span>
              )}
              <div className="service-icon-el w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 text-2xl text-gold transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-white text-[1.25rem] mb-3">
                {service.title}
              </h3>
              <p className="text-white/60 text-[0.9rem] m-0 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/70 text-[1.05rem] mb-5">
            Vos elegis el tipo de experiencia. Escribinos y te asesoramos para
            encontrar el bar ideal para tu evento.
          </p>
          <a
            href="https://wa.me/5492284227048"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 bg-gold text-dark border-2 border-gold font-semibold px-7 py-2.5 rounded-md btn-gold-custom"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Elegir mi bar
          </a>
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    icon: <CupIcon />,
    title: "Bar Clasico",
    desc: "La opcion que nunca falla: cocteleria clasica, estetica cuidada y servicio completo. Cocteles que todos conocen, atencion agil y una barra que acompana perfecto cualquier tipo de evento.",
    featured: false,
    badge: null,
  },
  {
    icon: <GemIcon />,
    title: "Bar Boston",
    desc: "El upgrade que transforma la noche: cocteles de autor, cristaleria premium, detalles mas finos y una experiencia pensada para sorprender. El bar para quienes quieren elevar su evento de verdad.",
    featured: true,
    badge: "Premium",
  },
  {
    icon: <SmileIcon />,
    title: "Bar Teens",
    desc: "Diversion asegurada sin alcohol: smoothies, frapuccinos, mocktails, milkshakes y jugos naturales. Color, frescura y propuestas pensadas para fiestas de adolescentes y eventos familiares.",
    featured: false,
    badge: null,
  },
  {
    icon: <PeopleIcon />,
    title: "Bartenders y Mobiliario",
    desc: "Bartenders profesionales que preparan cocteles increibles y le ponen toda la onda, junto a un mobiliario impecable que hace que el bar se vea tan bien como se sirve.",
    featured: false,
    badge: null,
  },
]

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.808 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
    </svg>
  )
}

function CupIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
      <path fillRule="evenodd" d="M1.903 4A1.5 1.5 0 0 1 3.396 2.5h9.208a1.5 1.5 0 0 1 1.493 1.5v.455a3.047 3.047 0 0 1-1.82 2.78L11.523 7.6a4.97 4.97 0 0 1-.776 1.873l.362.168a.5.5 0 0 1-.424.906l-.744-.346q-.27.29-.59.524V12.5H11.5a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1H6.65v-1.775a4.98 4.98 0 0 1-2.647-4.4V4zm1.493-.5a.5.5 0 0 0-.5.5v2.325a3.98 3.98 0 0 0 3.602 3.961.5.5 0 0 1 .452.496V12.5h2.1V10.78a.5.5 0 0 1 .452-.496 3.98 3.98 0 0 0 2.698-1.737l.278-.46a.5.5 0 0 1 .28-.222l.89-.369A2.047 2.047 0 0 0 14.097 5.5V4a.5.5 0 0 0-.5-.5z" />
    </svg>
  )
}

function GemIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
      <path d="M3.1.7a.5.5 0 0 1 .4-.2h9a.5.5 0 0 1 .4.2l2.976 3.974c.149.185.156.45.01.644L8.4 15.3a.5.5 0 0 1-.8 0L.1 5.3a.5.5 0 0 1 0-.6z" />
    </svg>
  )
}

function SmileIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16M7 6.5C7 7.328 6.552 8 6 8s-1-.672-1-1.5S5.448 5 6 5s1 .672 1 1.5M4.285 9.567a.5.5 0 0 1 .683.183A3.5 3.5 0 0 0 8 11.5a3.5 3.5 0 0 0 3.032-1.75.5.5 0 1 1 .866.5A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1-3.898-2.25.5.5 0 0 1 .183-.683M10 8c-.552 0-1-.672-1-1.5S9.448 5 10 5s1 .672 1 1.5S10.552 8 10 8" />
    </svg>
  )
}

function PeopleIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
      <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
    </svg>
  )
}
