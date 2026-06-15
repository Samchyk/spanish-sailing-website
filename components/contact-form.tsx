"use client"

import { useState } from "react"

type Status = "idle" | "sending" | "sent" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    // Simulate async submission — replace with a real endpoint as needed
    await new Promise((r) => setTimeout(r, 1200))
    setStatus("sent")
  }

  const inputClass =
    "w-full font-sans text-sm text-foreground bg-transparent border-b border-[#0a1e2e]/20 focus:border-[#0a1e2e] outline-none py-3 transition-colors placeholder:text-[#0a1e2e]/30"

  if (status === "sent") {
    return (
      <div className="border border-[#0a1e2e]/10 p-10 flex flex-col gap-4">
        <div className="w-8 h-px bg-[#0a1e2e]" />
        <h3 className="font-serif text-2xl font-bold text-[#0a1e2e]">Mensaje recibido</h3>
        <p className="font-sans text-base text-[#0a1e2e]/60 leading-relaxed">
          Gracias por ponerte en contacto con nosotros. Te responderemos en un plazo de 48 horas.
        </p>
        <button
          onClick={() => {
            setStatus("idle")
            setForm({ name: "", email: "", subject: "", message: "" })
          }}
          className="font-sans text-sm font-medium text-[#0a1e2e] border border-[#0a1e2e]/20 hover:border-[#0a1e2e] transition-colors px-6 py-3 self-start mt-2"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="sr-only">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="sr-only">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Correo electrónico"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="subject" className="sr-only">
          Asunto
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={form.subject}
          onChange={handleChange}
          className={`${inputClass} cursor-pointer`}
        >
          <option value="" disabled>
            Asunto
          </option>
          <option value="consulta">Consulta general</option>
          <option value="colaboracion">Propuesta de colaboración</option>
          <option value="contenido">Sugerencia de contenido</option>
          <option value="error">Reportar un error</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="sr-only">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tu mensaje"
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="font-sans text-xs text-[#0a1e2e]/40 max-w-xs leading-relaxed">
          Al enviar este formulario aceptas nuestra{" "}
          <a href="/privacidad" className="underline underline-offset-2 hover:text-[#0a1e2e]/70 transition-colors">
            política de privacidad
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="font-sans text-sm font-medium text-white bg-[#0a1e2e] hover:bg-[#0a1e2e]/80 disabled:opacity-50 disabled:cursor-wait transition-colors px-8 py-3.5 shrink-0"
        >
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>
    </form>
  )
}
