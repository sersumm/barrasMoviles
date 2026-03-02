import {
  WhatsAppIcon,
  CupIcon,
  GemIcon,
  SmileIcon,
  PeopleIcon,
} from "@/components/icons"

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

export default function SectionServices() {
  return (
    <section id="servicios" className="py-24 bg-dark max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-beige mb-3">
            Nuestros servicios
          </span>
          <h2 className="font-serif text-[2.5rem] font-bold !text-white mb-6 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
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
                  ? "border-gold bg-gradient-to-b from-gold/[0.08] to-dark-soft"
                  : "border-gold/[0.1]"
              }`}
            >
              {service.badge && (
                <span className="absolute top-4 right-4 bg-gold text-dark text-[0.7rem] font-bold tracking-[1px] uppercase px-3 py-1 rounded-full">
                  {service.badge}
                </span>
              )}
              <div className="service-icon-el w-16 h-16 rounded-full bg-gold/[0.1] flex items-center justify-center mx-auto mb-5 text-2xl text-gold transition-all duration-300">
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
          <p className="text-white/70 text-[1.05rem] mb-5 text-pretty">
            Vos elegis el tipo de experiencia. Escribinos y te asesoramos para
            encontrar el bar ideal para tu evento.
          </p>
          <a
            href="https://wa.me/5492284227048"
            target="_blank"
            rel="noopener noreferrer"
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
