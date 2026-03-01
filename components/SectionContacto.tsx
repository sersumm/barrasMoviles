"use client"

import { useState } from "react"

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
    window.open(whatsappUrl, "_blank")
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
                <div className="w-11 h-11 rounded-full bg-gold/12 flex items-center justify-center text-gold text-[1.1rem] shrink-0">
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
                <div className="w-11 h-11 rounded-full bg-gold/12 flex items-center justify-center text-gold text-[1.1rem] shrink-0">
                  <WhatsAppIcon />
                </div>
                <div className="flex flex-col">
                  <strong className="text-[0.85rem] text-dark">WhatsApp</strong>
                  <a
                    href="https://wa.me/5492284227048"
                    target="_blank"
                    rel="noopener"
                    className="text-[0.9rem] text-text-light hover:text-gold transition-colors"
                  >
                    2284 227048
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/12 flex items-center justify-center text-gold text-[1.1rem] shrink-0">
                  <InstagramIcon />
                </div>
                <div className="flex flex-col">
                  <strong className="text-[0.85rem] text-dark">Instagram</strong>
                  <a
                    href="https://www.instagram.com/boston.barras?igsh=bmtwbXFpN3Fpam1t&utm_source=qr"
                    target="_blank"
                    rel="noopener"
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
              className="bg-white border border-gold/12 rounded-2xl p-10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] max-lg:p-6 max-sm:p-5"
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
                    placeholder="Tu nombre completo"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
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
                    placeholder="Tu telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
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
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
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
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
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
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all"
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
                    className="w-full border border-[#e0ddd0] rounded-lg px-4 py-2.5 text-[0.9rem] bg-bg text-text form-input-custom transition-all resize-y"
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

function GeoIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.808 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
      <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z" />
    </svg>
  )
}
