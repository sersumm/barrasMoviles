"use client"

export default function SectionCTA() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector("#contacto")
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="py-20 bg-dark relative overflow-hidden cta-radial max-md:py-14 max-sm:py-12">
      <div className="mx-auto max-w-7xl px-4 text-center relative z-10">
        <h2 className="font-serif text-[2.5rem] text-white mb-3 text-balance max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
          {"¿Estas planeando un evento?"}
        </h2>
        <p className="text-[1.1rem] text-white/70 mb-8 max-sm:text-[0.95rem]">
          Armamos la propuesta ideal para vos
        </p>
        <a
          href="#contacto"
          onClick={handleScroll}
          className="inline-block bg-gold text-dark border-2 border-gold font-semibold px-7 py-3 rounded-md text-lg btn-gold-custom"
        >
          Escribinos ahora
        </a>
      </div>
    </section>
  )
}
