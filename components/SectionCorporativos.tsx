import Image from "next/image"
import { CheckCircleIcon, WhatsAppIcon } from "@/components/icons"

const corpItems = [
  "Lanzamientos de producto",
  "After-office y cenas empresariales",
  "Team building con cocteleria",
  "Fiestas de fin de ano",
  "Branding personalizado en la barra",
]

export default function SectionCorporativos() {
  return (
    <section id="corporativos" className="py-24 bg-white max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text */}
          <div className="lg:w-1/2">
            <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-gold mb-3">
              Eventos corporativos
            </span>
            <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
              Experiencias para <span className="text-gold">empresas</span>
            </h2>
            <p className="text-text mb-4 leading-relaxed">
              Creamos experiencias de cocteleria a medida para eventos
              corporativos: lanzamientos de producto, after-office, cenas de fin
              de ano, team building y mas.
            </p>
            <p className="text-text mb-4 leading-relaxed">
              Nuestro equipo se adapta a las necesidades de cada empresa,
              brindando un servicio profesional que refleja la imagen de tu marca.
            </p>

            <ul className="list-none p-0 my-6" role="list">
              {corpItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-2 text-[0.95rem] text-text max-sm:text-[0.85rem]"
                >
                  <CheckCircleIcon />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/5492284227048"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-dark border-2 border-gold font-semibold px-7 py-2.5 rounded-md btn-gold-custom"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Consultar para empresa
            </a>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 mt-4 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.1)] max-lg:mt-8 aspect-[7/5]">
              <Image
                src="/images/evento-corporativo.jpg"
                alt="Evento corporativo con barra movil Boston"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
