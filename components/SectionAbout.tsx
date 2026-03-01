import {
  WhatsAppIcon,
  FireIcon,
  LightbulbIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/icons"

const premisas = [
  {
    icon: <FireIcon />,
    title: "Pasion",
    desc: "Amamos lo que hacemos y se nota en cada trago que servimos.",
  },
  {
    icon: <LightbulbIcon />,
    title: "Creatividad",
    desc: "Cada evento es unico y merece propuestas originales.",
  },
  {
    icon: <ShieldCheckIcon />,
    title: "Compromiso",
    desc: "Estamos hasta en el mas minimo detalle de tu evento.",
  },
  {
    icon: <StarIcon />,
    title: "Excelencia",
    desc: "Servicio premium que supera expectativas siempre.",
  },
]

export default function SectionAbout() {
  return (
    <section id="quienes-somos" className="py-24 bg-bg max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text Column */}
          <div className="lg:w-1/2">
            <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-gold mb-3">
              Quienes somos
            </span>
            <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
              Somos <span className="text-gold">Boston</span>
            </h2>
            <p className="text-[1.15rem] font-medium text-olive mb-4 leading-relaxed">
              Dicen que todo bartender tiene su herramienta favorita... y Boston
              tomo la suya para crear su identidad.
            </p>
            <p className="text-text mb-4 leading-relaxed">
              La coctelera Boston, esa clasica de dos piezas que usan todos los
              bartenders porque es practica, rapida y nunca falla. Y asi
              queriamos que fuera nuestro servicio: agil, versatil y detallista,
              como esa coctelera que te eleva la noche.
            </p>
            <p className="text-text mb-4 leading-relaxed">
              Por eso nos llamamos Boston. Porque estamos para mezclar momentos,
              sumar buena energia y hacer que cada trago en tu evento salga
              perfecto. Tan simple y tan real como eso.
            </p>
            <p className="text-text italic border-l-[3px] border-gold pl-4 my-6 leading-relaxed">
              Llevamos la cocteleria a otro nivel: bares de diseno, cocteles de
              autor, cristaleria impecable y un equipo que sabe como hacer que la
              noche fluya. Nos metemos en cada detalle para que tu evento no solo
              se vea increible, sino que se sienta inolvidable.
            </p>
            <p className="font-bold text-[1.1rem] text-dark">
              Porque una buena barra no acompana la fiesta: la hace.
            </p>
          </div>

          {/* Premisas Grid */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1 max-sm:gap-4 max-lg:gap-3">
              {premisas.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gold/[0.15] rounded-xl px-5 py-7 text-center premisa-hover max-sm:px-4 max-sm:py-5"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/[0.12] flex items-center justify-center mx-auto mb-4 text-xl text-gold">
                    {item.icon}
                  </div>
                  <h4 className="font-serif text-[1.1rem] mb-2 text-dark">
                    {item.title}
                  </h4>
                  <p className="text-[0.85rem] text-text-light leading-snug m-0">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Box */}
        <div className="mt-12 max-w-3xl mx-auto text-center">
          <div className="bg-white border border-gold/20 rounded-2xl px-8 py-10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] max-lg:px-6 max-lg:py-8 max-sm:px-5 max-sm:py-6">
            <p className="font-serif text-[1.25rem] text-dark mb-2 text-pretty max-sm:text-[1.1rem]">
              En Boston creamos experiencias inolvidables y nos encargamos de
              todo, estamos hasta en el mas minimo detalle.
            </p>
            <p className="text-text-light mb-6">
              Contactanos por WhatsApp, te asesoramos y cotizamos tu evento de
              manera personalizada.
            </p>
            <a
              href="https://wa.me/5492284227048"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-dark border-2 border-gold font-semibold px-7 py-2.5 rounded-md btn-gold-custom"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Asesoramiento personalizado
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
