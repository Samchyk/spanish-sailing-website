"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("es-cookie-consent")
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem("es-cookie-consent", "accepted")
    setVisible(false)
  }

  const reject = () => {
    localStorage.setItem("es-cookie-consent", "rejected")
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 left-0 right-0 z-[100] bg-[#0a1e2e]/97 backdrop-blur-md border-t border-white/10 px-6 py-5 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <p className="font-sans text-sm text-white/70 leading-relaxed max-w-2xl">
          Utilizamos cookies propias y de terceros para mejorar tu experiencia de navegación.
          Puedes aceptarlas o rechazarlas. Para más información, consulta nuestra{" "}
          <Link href="/cookies" className="text-white underline underline-offset-2 hover:text-white/80 transition-colors">
            política de cookies
          </Link>
          .
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={reject}
            className="font-sans text-sm text-white/50 hover:text-white transition-colors px-4 py-2 border border-white/20 hover:border-white/40"
          >
            Rechazar
          </button>
          <button
            onClick={accept}
            className="font-sans text-sm font-medium text-[#0a1e2e] bg-white hover:bg-white/90 transition-colors px-6 py-2"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}
