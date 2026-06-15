"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  {
    label: "La Vela",
    href: "#",
    children: [
      { label: "Qué es la Vela", href: "/que-es-la-vela" },
      { label: "Historia de la Vela", href: "/historia-de-la-vela" },
      { label: "Tipos de Navegación", href: "/tipos-de-navegacion" },
      { label: "Curiosidades", href: "/curiosidades" },
    ],
  },
  {
    label: "Práctica",
    href: "#",
    children: [
      { label: "Técnicas de Vela", href: "/tecnicas-de-vela" },
      { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar" },
      { label: "Equipamiento", href: "/equipamiento" },
    ],
  },
  {
    label: "Destinos",
    href: "#",
    children: [
      { label: "Guía de Destinos", href: "/guia-de-destinos" },
      { label: "Clima y Vientos", href: "/clima-y-vientos" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/nosotros" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  const headerBase = isHome
    ? scrolled
      ? "bg-[#0a1e2e]/95 backdrop-blur-md border-b border-white/10"
      : "bg-transparent"
    : "bg-[#0a1e2e] border-b border-white/10"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBase}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        {/* Wordmark */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-serif text-xl lg:text-2xl font-bold text-white tracking-tight">
            España
          </span>
          <span className="font-sans text-[10px] lg:text-xs font-light text-white/60 tracking-[0.3em] uppercase">
            Sailing
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="font-sans text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide flex items-center gap-1">
                  {item.label}
                  <svg
                    className={`w-3 h-3 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2 w-52">
                    <div className="bg-[#0a1e2e]/98 backdrop-blur-md border border-white/10 py-2 shadow-2xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 font-sans text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-sm font-medium text-white/80 hover:text-white transition-colors tracking-wide"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[5px]" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-[#0a1e2e] border-t border-white/10 transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-[90vh] overflow-y-auto" : "max-h-0"}`}
      >
        <nav className="px-6 py-6 flex flex-col gap-1">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <>
                  <button
                    className="w-full text-left py-3 font-sans text-sm font-semibold text-white/50 tracking-widest uppercase"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                  >
                    {item.label}
                  </button>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block py-2.5 pl-4 font-sans text-base text-white/80 hover:text-white transition-colors border-l border-white/10"
                    >
                      {child.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  href={item.href}
                  className="block py-3 font-sans text-base font-medium text-white/80 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  )
}
