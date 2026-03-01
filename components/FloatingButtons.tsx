import { WhatsAppIcon, InstagramIcon } from "@/components/icons"

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-[1000] max-md:bottom-4 max-md:right-4 max-sm:bottom-3 max-sm:right-3 max-sm:gap-2">
      <a
        href="https://wa.me/5492284227048"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-[0_4px_15px_rgba(0,0,0,0.2)] floating-btn-base hover:bg-[#20bd5a] hover:shadow-[0_6px_20px_rgba(37,211,102,0.4)] max-md:w-12 max-md:h-12 max-sm:w-11 max-sm:h-11"
      >
        <WhatsAppIcon className="w-6 h-6 max-md:w-5 max-md:h-5" />
      </a>
      <a
        href="https://www.instagram.com/boston.barras"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Seguir en Instagram"
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_4px_15px_rgba(0,0,0,0.2)] floating-btn-base hover:shadow-[0_6px_20px_rgba(225,48,108,0.4)] max-md:w-12 max-md:h-12 max-sm:w-11 max-sm:h-11"
        style={{
          background:
            "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
        }}
      >
        <InstagramIcon className="w-6 h-6 max-md:w-5 max-md:h-5" />
      </a>
    </div>
  )
}
