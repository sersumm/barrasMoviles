"use client"

import { useState } from "react"
import { GeoIcon, WhatsAppIcon, InstagramIcon, SendIcon } from "@/components/icons"

export default function SectionContacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    fecha: "",
    lugar: "",
    mensaje: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    let text = "Hola! Me contacto desde la web de Boston Barras.\n\n"
    text += `*Nombre:* ${formData.nombre}\n`
    text += `*Telefono:* ${formData.telefono}\n`
    text += `*Email:* ${formData.email}\n`

    if (formData.fecha) {
      text += `*Fecha del evento:* ${formData.fecha}\n`
    }
    if (formData.lugar) {
      text += `*Lugar del evento:* ${formData.lugar}\n`
    }
    if (formData.mensaje) {
      text += `*Mensaje:* ${formData.mensaje}\n`
    }

    const whatsappUrl = `https://wa.me/5492284227048?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="contacto" className="py-24 bg-bg max-md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:w-5/12">
            <span className="inline-block font-sans text-xs font-semibold tracking-[3px] uppercase text-gold mb-3">
              Contacto
            </span>
            <h2 className="font-serif text-[2.5rem] font-bold text-dark mb-6 max-lg:text-[2rem] max-md:text-[1.75rem] max-sm:text-[1.5rem]">
              Escribinos
            </h2>
            <p className="text-text leading-relaxed mb-8">
              Completa el formulario y nos ponemos en contacto para asesorarte y
              cotizar tu evento de manera personalizada.
            </p>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/[0.12] flex items-center justify-center text-gold shrink-0">
                  <GeoIcon />
                </div>
                <div className="flex flex-col">
                  <strong className="text-[0.85rem] text-dark">Ubicacion</strong>
                  <span className="text-[0.9rem] text-text-light">
                    Olavarria, Buenos Aires
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/[0.12] flex items-center justify-center text-gold shrink-0">
                  <WhatsAppIcon />
                </div>
                <div className="flex flex-col">
                  <strong className="text-[0.85rem] text-dark">WhatsApp</strong>
                  <a
                    href="https://wa.me/5492284227048"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.9rem] text-text-light hover:text-gold transition-colors"
                  >
                    2284 227048
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/[0.12] flex items-center justify-center text-gold shrink-0">
                  <InstagramIcon />
                </div>
                <div className="flex flex-col">
                  <strong className="text-[0.85rem] text-dark">Instagram</strong>
                  <a
                    href="https://www.instagram.com/boston.barras"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.9rem] text-text-light hover:text-gold transition-colors"
                  >
                    @boston.barras
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-7/12">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-gold/[0.12] rounded-2xl p-10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] max-lg:p-6 max-sm:p-5"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Nombre y apellido
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    autoComplete="name"
                    placeholder="Tu nombre completo"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="telefono"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Numero de telefono
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    required
                    autoComplete="tel"
                    placeholder="Tu telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="fecha"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Fecha del evento
                  </label>
                  <input
                    type="date"
                    id="fecha"
                    name="fecha"
                    required
                    value={formData.fecha}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="lugar"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Lugar del evento
                  </label>
                  <input
                    type="text"
                    id="lugar"
                    name="lugar"
                    placeholder="Salon, quinta, direccion..."
                    value={formData.lugar}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="mensaje"
                    className="block text-[0.85rem] font-semibold text-dark mb-1"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    placeholder="Contanos sobre tu evento..."
                    value={formData.mensaje}
                    onChange={handleChange}
                    className="w-full border border-border-input rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all resize-y"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gold text-dark border-2 border-gold font-semibold px-7 py-3 rounded-md text-lg btn-gold-custom"
                  >
                    <SendIcon />
                    Enviar consulta
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
