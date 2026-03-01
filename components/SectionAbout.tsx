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
            <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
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
                  className="bg-white border border-gold/15 rounded-xl px-5 py-7 text-center premisa-hover max-sm:px-4 max-sm:py-5"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/12 flex items-center justify-center mx-auto mb-4 text-xl text-gold">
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
            <p className="font-serif text-[1.25rem] text-dark mb-2 max-sm:text-[1.1rem]">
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
              rel="noopener"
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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.808 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
    </svg>
  )
}

function FireIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 16c3.314 0 6-2 6-5.5 0-1.44-.667-2.607-1.261-3.539C11.764 5.337 11 3.182 11 2c0 0-1.093 1.975-3 3-1.362.738-2.329 1.891-2.744 3.092C5.092 8.46 5 8.826 5 9.193 5 11.654 6.122 14 8 16" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1" />
    </svg>
  )
}

function ShieldCheckIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56" />
      <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
    </svg>
  )
}
