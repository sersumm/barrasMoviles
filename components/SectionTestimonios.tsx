import { StarFillIcon } from "@/components/icons"

const testimonials = [
  {
    text: "Excelente servicio y atencion impecable. La barra fue lo mas comentado de toda la fiesta. Superaron nuestras expectativas.",
    author: "Lucia M.",
    event: "Casamiento",
  },
  {
    text: "Profesionales y elegantes. Contratamos el servicio premium para nuestro evento corporativo y quedamos encantados con los tragos de autor.",
    author: "Martin R.",
    event: "Evento Corporativo",
  },
  {
    text: "El bar teens fue un exito total en el cumple de mi hija. Los chicos no pararon de pedir tragos. Se divirtieron muchisimo.",
    author: "Carolina S.",
    event: "Cumpleanos de 15",
  },
]

export default function SectionTestimonios() {
  return (
    <section id="testimonios" className="py-24 bg-bg max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-gold mb-3">
            Testimonios
          </span>
          <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
            Lo que dicen{" "}
            <span className="text-gold">nuestros clientes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-white border border-gold/[0.12] rounded-2xl p-8 h-full testimonial-hover max-md:p-6"
            >
              <div className="flex gap-1 text-gold text-[0.9rem] mb-4" aria-label={`Valoracion: 5 de 5 estrellas`}>
                {[...Array(5)].map((_, i) => (
                  <StarFillIcon key={i} />
                ))}
              </div>
              <blockquote className="italic text-text text-[0.95rem] leading-relaxed mb-5">
                {`"${t.text}"`}
              </blockquote>
              <div>
                <strong className="block text-[0.95rem] text-dark">
                  {t.author}
                </strong>
                <span className="text-[0.8rem] text-text-light">{t.event}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
