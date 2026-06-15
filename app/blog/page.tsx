import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorHero } from "@/components/interior-hero"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog de Vela | España Sailing",
  description:
    "Artículos, reportajes y consejos sobre vela y yachting en España. Noticias del mundo náutico, entrevistas y guías prácticas.",
}

export const posts = [
  {
    slug: "regatas-temporada-2025",
    title: "Las regatas más importantes de la temporada",
    excerpt:
      "Un repaso por las competiciones que marcarán el calendario náutico español este año: Copa del Rey, Trofeo Princesa Sofía y más.",
    category: "Competición",
    readTime: "5 min",
  },
  {
    slug: "preparar-velero-verano",
    title: "Cómo preparar tu velero para el verano",
    excerpt:
      "Lista de verificación completa para zarpar con todas las garantías en los meses de calor. Mantenimiento, revisiones y provisiones.",
    category: "Mantenimiento",
    readTime: "7 min",
  },
  {
    slug: "vela-sostenibilidad",
    title: "Vela y sostenibilidad: el mar que queremos cuidar",
    excerpt:
      "Iniciativas y hábitos para que la navegación sea cada vez más respetuosa con el ecosistema marino.",
    category: "Medio ambiente",
    readTime: "6 min",
  },
  {
    slug: "aprender-a-navegar-adultos",
    title: "Nunca es tarde: aprender a navegar siendo adulto",
    excerpt:
      "Romper el mito de que la vela es solo para quien empezó de pequeño. Guía práctica para adultos que quieren aprender a navegar.",
    category: "Iniciación",
    readTime: "8 min",
  },
  {
    slug: "mejores-veleros-charter-baleares",
    title: "Los mejores veleros para charter en Baleares",
    excerpt:
      "Desde el Bavaria hasta el Beneteau Oceanis. Qué buscar al alquilar un velero y cuáles son los más populares en el Mediterráneo.",
    category: "Embarcaciones",
    readTime: "9 min",
  },
  {
    slug: "travesia-atlantica-arc",
    title: "La ARC: la travesía atlántica que todo navegante sueña",
    excerpt:
      "Todo lo que necesitas saber sobre la Atlantic Rally for Cruisers, la regata transoceánica más popular del mundo.",
    category: "Travesías",
    readTime: "10 min",
  },
  {
    slug: "mujer-vela-espana",
    title: "La mujer en la vela española: un horizonte sin límites",
    excerpt:
      "El auge de la navegación femenina en España, las campeonas que han marcado historia y los retos que quedan por delante.",
    category: "Sociedad",
    readTime: "7 min",
  },
  {
    slug: "veleros-electricos-futuro",
    title: "¿Son los veleros eléctricos el futuro de la náutica?",
    excerpt:
      "La revolución eléctrica llega al mar: motores auxiliares, baterías de litio y propulsión híbrida en los veleros del mañana.",
    category: "Tecnología",
    readTime: "8 min",
  },
]

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <>
      <Header />
      <InteriorHero
        tag="Blog"
        title="Artículos y reportajes"
        description="Las últimas noticias, guías prácticas y reportajes en profundidad sobre el mundo de la vela y el yachting en España."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
        imageSrc="/images/ocean-waves.png"
        imageAlt="Olas del océano mediterráneo"
      />

      <main className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          {/* Featured post */}
          <div className="mb-2">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-8">
              Artículo destacado
            </p>
          </div>
          <Link
            href={`/blog/${featured.slug}`}
            className="group flex flex-col lg:flex-row gap-px bg-[#0a1e2e]/10 mb-2"
          >
            <div className="bg-white group-hover:bg-[#f7f5f2] transition-colors p-10 lg:p-14 flex-1 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#0a1e2e]/40">
                  {featured.category}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
                <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
                <span className="font-sans text-[10px] text-[#0a1e2e]/40">
                  {featured.readTime} de lectura
                </span>
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#0a1e2e] leading-tight text-balance">
                {featured.title}
              </h2>
              <p className="font-sans text-base text-[#0a1e2e]/60 leading-relaxed max-w-xl text-pretty">
                {featured.excerpt}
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
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Divider */}
          <div className="w-full h-px bg-[#0a1e2e]/10 my-14" />

          {/* Rest of posts */}
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-8">
            Todos los artículos
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0a1e2e]/10">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white hover:bg-[#f7f5f2] transition-colors p-8 flex flex-col gap-4"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#0a1e2e]/40">
                    {post.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#0a1e2e] leading-snug text-balance flex-1">
                  {post.title}
                </h2>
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
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
