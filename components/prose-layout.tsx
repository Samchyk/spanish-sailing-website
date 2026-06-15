import Link from "next/link"

interface RelatedLink {
  label: string
  href: string
  tag: string
}

interface ProseLayoutProps {
  children: React.ReactNode
  related?: RelatedLink[]
}

export function ProseLayout({ children, related }: ProseLayoutProps) {
  return (
    <main className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col lg:flex-row gap-16">
        {/* Article */}
        <article className="flex-1 min-w-0 prose-custom">{children}</article>

        {/* Sidebar */}
        {related && related.length > 0 && (
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-28">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-6">
                Relacionados
              </p>
              <div className="flex flex-col gap-px bg-[#0a1e2e]/10">
                {related.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group bg-white hover:bg-[#f7f5f2] transition-colors p-5 flex flex-col gap-1.5"
                  >
                    <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#0a1e2e]/40">
                      {link.tag}
                    </span>
                    <span className="font-sans text-sm font-medium text-[#0a1e2e] group-hover:underline leading-snug">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </main>
  )
}

// Prose typography helpers
export function ProseH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#0a1e2e] mt-12 mb-4 leading-tight text-balance">
      {children}
    </h2>
  )
}

export function ProseH3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-xl font-bold text-[#0a1e2e] mt-8 mb-3 leading-snug">
      {children}
    </h3>
  )
}

export function ProseP({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-base text-[#0a1e2e]/75 leading-relaxed mb-5 text-pretty">
      {children}
    </p>
  )
}

export function ProseUl({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mb-5 flex flex-col gap-2 pl-0">
      {children}
    </ul>
  )
}

export function ProseLi({ children }: { children: React.ReactNode }) {
  return (
    <li className="font-sans text-base text-[#0a1e2e]/75 leading-relaxed flex gap-3">
      <span className="mt-2 w-1 h-1 rounded-full bg-[#0a1e2e]/40 shrink-0" />
      <span>{children}</span>
    </li>
  )
}

export function ProseHighlight({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="border-l-2 border-[#0a1e2e] pl-6 py-1 my-8">
      <p className="font-serif text-xl lg:text-2xl font-bold text-[#0a1e2e] italic leading-snug text-balance">
        {children}
      </p>
    </blockquote>
  )
}

export function ProseDivider() {
  return <div className="w-12 h-px bg-[#0a1e2e]/20 my-10" />
}
