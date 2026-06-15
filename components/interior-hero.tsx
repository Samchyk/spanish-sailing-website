import Image from "next/image"
import Link from "next/link"

interface InteriorHeroProps {
  tag: string
  title: string
  description: string
  breadcrumb: { label: string; href: string }[]
  imageSrc?: string
  imageAlt?: string
}

export function InteriorHero({
  tag,
  title,
  description,
  breadcrumb,
  imageSrc = "/images/horizon.png",
  imageAlt = "Vista del mar",
}: InteriorHeroProps) {
  return (
    <section className="relative h-72 lg:h-96 flex items-end overflow-hidden pt-20">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1e2e]/60 via-[#0a1e2e]/40 to-[#0a1e2e]/90" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pb-10">
        {/* Breadcrumb */}
        <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4">
          {breadcrumb.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-2">
              {i > 0 && <span className="text-white/30 text-xs">/</span>}
              {i === breadcrumb.length - 1 ? (
                <span className="font-sans text-xs text-white/50">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="font-sans text-xs text-white/50 hover:text-white/80 transition-colors"
                >
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>
        <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-white/40 mb-3">
          {tag}
        </p>
        <h1 className="font-serif text-3xl lg:text-5xl font-bold text-white text-balance leading-tight mb-3">
          {title}
        </h1>
        <p className="font-sans text-base text-white/60 max-w-xl leading-relaxed text-pretty">
          {description}
        </p>
      </div>
    </section>
  )
}
