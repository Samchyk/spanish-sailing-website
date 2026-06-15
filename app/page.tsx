import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const sections = [
  {
    title: "Qué es la Vela",
    description:
      "Descubre el arte milenario de la navegación a vela y por qué sigue capturando la imaginación de generaciones enteras.",
    href: "/que-es-la-vela",
    tag: "Fundamentos",
  },
  {
    title: "Tipos de Navegación",
    description:
      "Desde la regata olímpica hasta el crucero de altura. Explora cada modalidad y encuentra la que resuena contigo.",
    href: "/tipos-de-navegacion",
    tag: "Modalidades",
  },
  {
    title: "Técnicas de Vela",
    description:
      "Las maniobras esenciales que todo navegante debe dominar: ceñida, orzada, virada y mucho más.",
    href: "/tecnicas-de-vela",
    tag: "Práctica",
  },
  {
    title: "Seguridad en el Mar",
    description:
      "Protocolos, equipamiento de seguridad y buenas prácticas que pueden salvar vidas en la mar.",
    href: "/seguridad-en-el-mar",
    tag: "Seguridad",
  },
  {
    title: "Equipamiento",
    description:
      "Guía completa del material náutico: desde los cascos hasta la electrónica de a bordo más avanzada.",
    href: "/equipamiento",
    tag: "Material",
  },
  {
    title: "Guía de Destinos",
    description:
      "Las mejores zonas de vela de España: Galicia, Baleares, Canarias y el litoral mediterráneo.",
    href: "/guia-de-destinos",
    tag: "Destinos",
  },
]

const featuredPosts = [
  {
    title: "Las regatas más importantes de la temporada",
    excerpt:
      "Un repaso por las competiciones que marcarán el calendario náutico español este año.",
    href: "/blog/regatas-temporada-2025",
    category: "Competición",
  },
  {
    title: "Cómo preparar tu velero para el verano",
    excerpt:
      "Lista de verificación completa para zarpar con todas las garantías en los meses de calor.",
    href: "/blog/preparar-velero-verano",
    category: "Mantenimiento",
  },
  {
    title: "Vela y sostenibilidad: el mar que queremos cuidar",
    excerpt:
      "Iniciativas y hábitos para que la navegación sea cada vez más respetuosa con el ecosistema marino.",
    href: "/blog/vela-sostenibilidad",
    category: "Medio ambiente",
  },
]

export default function HomePage() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        <Image
          src="/images/hero-ocean.png"
          alt="Velero navegando en el Mediterráneo al atardecer"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e2e]/70 via-[#0a1e2e]/30 to-[#0a1e2e]/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium tracking-[0.35em] uppercase text-white/50 mb-6">
              La guía de la vela en España
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] text-balance mb-8">
              El océano te espera
            </h1>
            <p className="font-sans text-lg text-white/70 leading-relaxed mb-10 max-w-xl text-pretty">
              Todo lo que necesitas saber sobre la vela y el yachting en España: técnicas, destinos,
              historia y la cultura náutica que nos define.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/que-es-la-vela"
                className="font-sans text-sm font-medium text-[#0a1e2e] bg-white hover:bg-white/90 transition-colors px-8 py-3.5 tracking-wide"
              >
                Comienza aquí
              </Link>
              <Link
                href="/blog"
                className="font-sans text-sm font-medium text-white border border-white/40 hover:border-white hover:bg-white/5 transition-colors px-8 py-3.5 tracking-wide"
              >
                Ver el blog
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-white/40">
            Descubrir
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* QUOTE BAND */}
      <section className="relative h-52 overflow-hidden">
        <Image
          src="/images/ocean-waves.png"
          alt="Olas del océano"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0a1e2e]/65 flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
            <p className="font-serif text-2xl lg:text-3xl font-bold text-white text-balance italic leading-snug">
              &ldquo;La vela es el único deporte donde el viento y el mar son los árbitros.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT SECTIONS GRID */}
      <section className="bg-[#f7f5f2] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#0a1e2e]/50 mb-3">
                Contenidos
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0a1e2e] leading-tight text-balance">
                Todo sobre la vela
              </h2>
            </div>
            <p className="font-sans text-base text-[#0a1e2e]/60 max-w-md leading-relaxed text-pretty">
              Desde los fundamentos hasta las técnicas más avanzadas. Una guía para todos los
              niveles y todas las pasiones náuticas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0a1e2e]/10">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group bg-[#f7f5f2] hover:bg-white transition-colors p-8 flex flex-col gap-4"
              >
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40">
                  {s.tag}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#0a1e2e] leading-snug text-balance">
                  {s.title}
                </h3>
                <p className="font-sans text-sm text-[#0a1e2e]/60 leading-relaxed flex-1 text-pretty">
                  {s.description}
                </p>
                <span className="font-sans text-sm font-medium text-[#0a1e2e] flex items-center gap-2 group-hover:gap-3 transition-all">
                  Leer más
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY BREAK */}
      <section className="relative h-80 lg:h-[420px] overflow-hidden">
        <Image
          src="/images/sail-detail.png"
          alt="Detalle de velas al viento"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0a1e2e]/55" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-white/50 mb-4">
              Historia &amp; cultura
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white text-balance mb-8">
              Siglos de navegación española
            </h2>
            <Link
              href="/historia-de-la-vela"
              className="font-sans text-sm font-medium text-white border border-white/40 hover:border-white hover:bg-white/10 transition-colors px-8 py-3.5"
            >
              Explorar la historia
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#0a1e2e]/50 mb-3">
                Últimas publicaciones
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0a1e2e] text-balance">
                Del blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="font-sans text-sm font-medium text-[#0a1e2e] border border-[#0a1e2e]/30 hover:border-[#0a1e2e] transition-colors px-6 py-3 self-start sm:self-auto shrink-0"
            >
              Ver todos los artículos
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0a1e2e]/10">
            {featuredPosts.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group bg-white hover:bg-[#f7f5f2] transition-colors p-8 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#0a1e2e]/40">
                    {post.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0a1e2e] leading-snug text-balance flex-1">
                  {post.title}
                </h3>
                <p className="font-sans text-sm text-[#0a1e2e]/60 leading-relaxed text-pretty">
                  {post.excerpt}
                </p>
                <span className="font-sans text-sm font-medium text-[#0a1e2e] flex items-center gap-2 group-hover:gap-3 transition-all">
                  Leer artículo
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HORIZON CTA */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src="/images/horizon.png"
          alt="Horizonte marino al anochecer"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0a1e2e]/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white text-balance mb-6">
              ¿Tienes preguntas? Estamos aquí.
            </h2>
            <Link
              href="/nosotros"
              className="font-sans text-sm font-medium text-[#0a1e2e] bg-white hover:bg-white/90 transition-colors px-8 py-3.5"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
