import { WhatsAppIcon, InstagramIcon } from "@/components/icons"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark pt-12 pb-6 text-white/70">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="block font-serif text-2xl font-bold tracking-[3px] text-gold max-md:text-xl">
              BOSTON
            </span>
            <p className="text-[0.85rem] text-white/50 mt-1">
              Un bar en tu evento
            </p>
          </div>

          {/* Social */}
          <div className="flex justify-center gap-4">
            <a
              href="https://wa.me/5492284227048"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 footer-social-link"
            >
              <WhatsAppIcon />
            </a>
            <a
              href="https://www.instagram.com/boston.barras"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir en Instagram"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 footer-social-link"
            >
              <InstagramIcon />
            </a>
          </div>

          {/* Location */}
          <div className="text-center md:text-right">
            <p className="text-[0.9rem] text-white/60 m-0 max-sm:text-[0.85rem]">
              Olavarria, Buenos Aires
            </p>
            <p className="text-gold font-semibold text-[0.9rem] m-0 max-sm:text-[0.85rem]">
              2284 227048
            </p>
          </div>
        </div>

        <hr className="border-white/[0.08] my-8 mt-8 mb-4" />

        <p className="text-center text-[0.8rem] text-white/35 m-0">
          {`© ${currentYear} Boston Barras Moviles. Todos los derechos reservados.`}
        </p>
      </div>
    </footer>
  )
}
