"use client"

import { useState, useEffect, useCallback } from "react"

const navItems = [
  { label: "Argetina2026", href: "#quienes-somos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Adicionales", href: "#adicionales" },
  { label: "Corporativos", href: "#corporativos" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60)

    const scrollPos = window.scrollY + 120
    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => {
      const el = section as HTMLElement
      const top = el.offsetTop
      const height = el.offsetHeight
      const id = el.getAttribute("id") || ""
      if (scrollPos >= top && scrollPos < top + height) {
        setActiveSection(id)
      }
    })
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    setMobileOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 navbar-transition ${
        scrolled
          ? "bg-bg/97 py-2.5 shadow-[0_2px_20px_rgba(0,0,0,0.08)] backdrop-blur-[10px]"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between flex-wrap">
        {/* Brand */}
        <a
          href="#"
          className={`font-serif font-bold text-[1.6rem] tracking-[3px] shrink-0 transition-colors duration-300 ${
            scrolled ? "text-dark" : "text-white"
          }`}
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        >
          Boston
        </a>

        {/* Mobile toggle */}
        <button
          className={`sm:hidden shrink-0 p-1.5 rounded border-2 transition-colors ${
            scrolled ? "border-dark" : "border-white/70"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir navegacion"
          aria-expanded={mobileOpen}
        >
          <svg className="w-5 h-5" viewBox="0 0 30 30" fill="none">
            <path
              stroke={scrolled ? "rgba(30,30,30,0.9)" : "rgba(255,255,255,0.9)"}
              strokeLinecap="round"
              strokeWidth="2"
              d="M4 7h22M4 15h22M4 23h22"
            />
          </svg>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden sm:flex items-center justify-center flex-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`nav-link-underline inline-block px-4 py-2 font-medium text-[0.9rem] tracking-[0.5px] transition-colors duration-300 ${
                  scrolled
                    ? activeSection === item.href.slice(1)
                      ? "text-gold"
                      : "text-dark hover:text-gold"
                    : activeSection === item.href.slice(1)
                      ? "text-gold"
                      : "text-white/90 hover:text-gold"
                } ${activeSection === item.href.slice(1) ? "active" : ""}`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href="https://wa.me/5492284227048"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 bg-gold text-dark border-2 border-gold font-semibold text-sm px-3 py-1.5 rounded-md btn-gold-custom"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Cotizar
            </a>
          </li>
        </ul>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="sm:hidden w-full order-3 mobile-nav-dropdown mt-2">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block px-4 py-2.5 rounded-md font-medium text-[0.9rem] text-dark transition-colors hover:bg-gold/10 ${
                      activeSection === item.href.slice(1) ? "text-gold" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="https://wa.me/5492284227048"
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-center gap-2 bg-gold text-dark border-2 border-gold font-semibold text-sm px-3 py-2.5 rounded-md btn-gold-custom"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Cotizar
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.808 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
    </svg>
  )
}
