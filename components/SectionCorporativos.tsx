import Image from "next/image"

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
            <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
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

            <ul className="list-none p-0 my-6">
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
              rel="noopener"
              className="inline-flex items-center gap-2 bg-gold text-dark border-2 border-gold font-semibold px-7 py-2.5 rounded-md btn-gold-custom"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Consultar para empresa
            </a>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 mt-4 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.1)] max-lg:mt-8">
              <Image
                src="/images/evento-corporativo.jpg"
                alt="Evento corporativo con barra movil Boston"
                width={700}
                height={500}
                className="w-full block"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CheckCircleIcon() {
  return (
    <svg
      className="w-4 h-4 text-gold shrink-0"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.808 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
    </svg>
  )
}
