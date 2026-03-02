"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { WhatsAppIcon } from "@/components/icons"

const navItems = [
  { label: "Quienes Somos", href: "#quienes-somos" },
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
  const navRef = useRef<HTMLElement>(null)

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
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  /* Close mobile nav on outside click */
  useEffect(() => {
    if (!mobileOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [mobileOpen])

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
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 navbar-transition ${
        scrolled
          ? "bg-bg/[0.97] py-2.5 shadow-[0_2px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm"
          : "bg-transparent py-4"
      }`}
      role="navigation"
      aria-label="Navegacion principal"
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
          aria-label={mobileOpen ? "Cerrar navegacion" : "Abrir navegacion"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <svg className="w-5 h-5" viewBox="0 0 30 30" fill="none" aria-hidden="true">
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
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-gold text-dark border-2 border-gold font-semibold text-sm px-3 py-1.5 rounded-md btn-gold-custom"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Contáctanos
            </a>
          </li>
        </ul>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            className="sm:hidden w-full order-3 mobile-nav-dropdown mobile-nav-enter mt-2"
            role="menu"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href} role="none">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    role="menuitem"
                    className={`block px-4 py-2.5 rounded-md font-medium text-[0.9rem] text-dark transition-colors hover:bg-gold/10 ${
                      activeSection === item.href.slice(1) ? "text-gold" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2" role="none">
                <a
                  href="https://wa.me/5492284227048"
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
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
