"use client"

import Image from "next/image"
import { ChevronDownIcon } from "@/components/icons"

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <header
      id="inicio"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image (optimized) */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Boston Barras Moviles - cocteleria para eventos"
        fill
        priority
        className="object-cover"
        sizes="100vw"
        quality={85}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/65 to-dark/75 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] px-4 py-8 mx-auto max-w-7xl">
        <p className="font-sans text-[0.85rem] font-semibold tracking-[4px] uppercase text-gold mb-4 max-sm:text-[0.7rem] max-sm:tracking-[2px]">
          Un bar en tu evento
        </p>
        <h1 className="font-serif text-[5rem] font-bold text-white tracking-[8px] mb-4 text-balance max-lg:text-[3.5rem] max-lg:tracking-[5px] max-md:text-[2.8rem] max-md:tracking-[4px] max-sm:text-[2.2rem] max-sm:tracking-[3px]">
          Boston
        </h1>
        <p className="text-[1.25rem] text-white/85 font-light mb-10 tracking-[1px] max-lg:text-base max-sm:text-[0.9rem] max-sm:mb-8">
          {"Cocteleria de calidad & bartenders especializados"}
        </p>
        <div className="flex items-center justify-center flex-wrap gap-4">
          <a
            href="#quienes-somos"
            onClick={(e) => handleScroll(e, "#quienes-somos")}
            className="inline-block border-2 border-white/70 text-white font-medium px-7 py-2.5 rounded-md text-lg btn-outline-custom max-sm:w-full max-sm:text-center"
          >
            Conocenos
          </a>
        </div>
      </div>

      {/* Scroll down arrow */}
      <a
        href="#quienes-somos"
        onClick={(e) => handleScroll(e, "#quienes-somos")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] text-gold text-2xl animate-hero-bounce hover:text-beige transition-colors"
        aria-label="Desplazar hacia abajo"
      >
        <ChevronDownIcon className="w-6 h-6" />
      </a>
    </header>
  )
}
