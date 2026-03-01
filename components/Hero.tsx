export default function Hero() {
  return (
    <header
      id="inicio"
      className="relative min-h-screen flex items-center justify-center text-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/65 to-dark/75 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] px-4 py-8 mx-auto max-w-7xl">
        <p className="font-sans text-[0.85rem] font-semibold tracking-[4px] uppercase text-gold mb-4 max-sm:text-[0.7rem] max-sm:tracking-[2px]">
          Un bar en tu evento
        </p>
        <h1 className="font-serif text-[5rem] font-bold text-white tracking-[8px] mb-4 max-lg:text-[3.5rem] max-lg:tracking-[5px] max-md:text-[2.8rem] max-md:tracking-[4px] max-sm:text-[2.2rem] max-sm:tracking-[3px]">
          Boston
        </h1>
        <p className="text-[1.25rem] text-white/85 font-light mb-10 tracking-[1px] max-lg:text-base max-sm:text-[0.9rem] max-sm:mb-8">
          {"Cocteleria de calidad & bartenders especializados"}
        </p>
        <div className="flex items-center justify-center flex-wrap gap-4">
          <a
            href="#quienes-somos"
            className="inline-block border-2 border-white/70 text-white font-medium px-7 py-2.5 rounded-md text-lg btn-outline-custom max-sm:w-full max-sm:text-center"
          >
            Conocenos
          </a>
        </div>
      </div>

      {/* Scroll down arrow */}
      <a
        href="#quienes-somos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] text-gold text-2xl animate-hero-bounce hover:text-beige"
        aria-label="Desplazar hacia abajo"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
          <path
            fillRule="evenodd"
            d="M1.646 6.646a.5.5 0 0 1 .708 0L8 12.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
          />
          <path
            fillRule="evenodd"
            d="M1.646 2.646a.5.5 0 0 1 .708 0L8 8.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
          />
        </svg>
      </a>
    </header>
  )
}
