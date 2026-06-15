import Link from "next/link"

const footerLinks = {
  "La Vela": [
    { label: "Qué es la Vela", href: "/que-es-la-vela" },
    { label: "Historia de la Vela", href: "/historia-de-la-vela" },
    { label: "Tipos de Navegación", href: "/tipos-de-navegacion" },
    { label: "Curiosidades", href: "/curiosidades" },
  ],
  Práctica: [
    { label: "Técnicas de Vela", href: "/tecnicas-de-vela" },
    { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar" },
    { label: "Equipamiento", href: "/equipamiento" },
  ],
  Destinos: [
    { label: "Guía de Destinos", href: "/guia-de-destinos" },
    { label: "Clima y Vientos", href: "/clima-y-vientos" },
  ],
  Más: [
    { label: "Blog", href: "/blog" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Privacidad", href: "/privacidad" },
    { label: "Cookies", href: "/cookies" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0a1e2e] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 pb-16 border-b border-white/10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="mb-4">
              <span className="font-serif text-3xl font-bold text-white block leading-none">
                España
              </span>
              <span className="font-sans text-xs font-light text-white/50 tracking-[0.35em] uppercase">
                Sailing
              </span>
            </div>
            <p className="font-sans text-sm text-white/50 leading-relaxed">
              Tu guía completa sobre la vela y el yachting en España. Navega con conocimiento,
              navega con pasión.
            </p>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-white/40 mb-4">
                  {section}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-sans text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/30">
            &copy; {new Date().getFullYear()} España Sailing. Todos los derechos reservados.
          </p>
          <p className="font-sans text-xs text-white/20">
            Hecho con pasión por el mar
          </p>
        </div>
      </div>
    </footer>
  )
}
