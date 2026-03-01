import Image from "next/image"

const adicionales = [
  {
    img: "/images/punto-frio.jpg",
    alt: "Punto de frio con conservadora de hielo y cervezas para eventos",
    title: "Punto de Frio",
    desc: "Con el punto de frio podes enfriar cualquier tipo de bebida durante tu evento. Clave en la recepcion. Porque la cerveza tambien merece su momento.",
  },
  {
    img: "/images/carrito-shots.jpg",
    alt: "Carrito de shots para pista de baile en eventos",
    title: "Carrito de Shots",
    desc: "Llevamos un carro de shots a la pista de baile para que brinden mientras se divierten bailando. El unico y mas buscado de la noche.",
  },
  {
    img: "/images/cerveza-tirada.jpg",
    alt: "Bar de cerveza tirada para recepcion de eventos",
    title: "Bar de Cerveza Tirada",
    desc: "Recibimos a tus invitados con una recepcion de cerveza bien fria lista para celebrar ese momento tan especial.",
  },
  {
    img: "/images/gin-tirado.jpg",
    alt: "Estacion de gin tonic para eventos premium",
    title: "Gin Tirado",
    desc: "Una estacion lista para servir gin tonic perfecto, frio y balanceado. Rapido, estetico y siempre a la altura de tu evento.",
  },
]

export default function SectionAdicionales() {
  return (
    <section id="adicionales" className="py-24 bg-bg max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-gold mb-3">
            Servicios adicionales
          </span>
          <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
            Adicionales que elevan <span className="text-gold">tu noche</span>
          </h2>
          <p className="text-[1.1rem] text-text-light max-w-[600px] mx-auto">
            Propuestas innovadoras para tu evento
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {adicionales.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl overflow-hidden border border-gold/[0.12] flex flex-col h-full adicional-hover"
            >
              <div className="h-[220px] max-md:h-[180px] max-sm:h-[160px] overflow-hidden shrink-0 relative">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  className="object-cover img-zoom"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col max-sm:p-5">
                <h3 className="font-serif text-[1.2rem] text-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-[0.9rem] text-text-light m-0 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
