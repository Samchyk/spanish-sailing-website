import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorHero } from "@/components/interior-hero"
import { ContactForm } from "@/components/contact-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nosotros | España Sailing",
  description:
    "Conoce el equipo detrás de España Sailing, nuestra misión y cómo puedes ponerte en contacto con nosotros.",
}

const values = [
  {
    title: "Rigor editorial",
    description:
      "Todo el contenido de España Sailing es revisado por navegantes con experiencia. No publicamos información sin contrastar.",
  },
  {
    title: "Pasión genuina",
    description:
      "Somos navegantes antes que escritores. La vela no es un tema: es nuestra forma de vida.",
  },
  {
    title: "Accesibilidad",
    description:
      "Creemos que el conocimiento náutico debe ser libre y comprensible para todos, desde el novato curioso hasta el patrón experimentado.",
  },
  {
    title: "Respeto por el mar",
    description:
      "Defendemos la sostenibilidad náutica y la protección de los ecosistemas marinos en todo lo que publicamos.",
  },
]

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Nosotros"
        title="Quiénes somos"
        description="España Sailing es un proyecto editorial dedicado a la cultura de la vela y el yachting en España. Sin anuncios, sin intereses comerciales: solo el mar."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
        ]}
        imageSrc="/images/marina.png"
        imageAlt="Marina española al atardecer"
      />

      {/* MISSION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            <div className="lg:w-1/2">
              <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#0a1e2e]/40 mb-4">
                Nuestra misión
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0a1e2e] leading-tight text-balance mb-8">
                Un horizonte para todos los navegantes
              </h2>
              <p className="font-sans text-base text-[#0a1e2e]/65 leading-relaxed mb-5 text-pretty">
                España Sailing nació de una convicción sencilla: la información sobre vela y yachting
                disponible en español es escasa, dispersa y frecuentemente superficial. Decidimos
                cambiar eso.
              </p>
              <p className="font-sans text-base text-[#0a1e2e]/65 leading-relaxed mb-5 text-pretty">
                Somos un equipo de apasionados del mar que combina experiencia náutica directa con
                rigor periodístico. Nuestro objetivo es construir la referencia de la cultura
                náutica en España: un lugar al que acudir tanto si estás pensando en tu primera
                clase de vela como si llevas veinte años cruzando océanos.
              </p>
              <p className="font-sans text-base text-[#0a1e2e]/65 leading-relaxed text-pretty">
                No tenemos intereses comerciales ni relaciones con marcas que condicionen nuestro
                contenido. España Sailing es independiente y siempre lo será.
              </p>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="relative h-80 lg:h-[480px] overflow-hidden">
                <Image
                  src="/images/horizon.png"
                  alt="Horizonte marino al atardecer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#0a1e2e] hidden lg:block" />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#f7f5f2] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-14">
            <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#0a1e2e]/40 mb-4">
              Nuestros principios
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0a1e2e] text-balance">
              Lo que nos guía
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0a1e2e]/10">
            {values.map((v) => (
              <div key={v.title} className="bg-[#f7f5f2] p-10 flex flex-col gap-4">
                <div className="w-8 h-px bg-[#0a1e2e]" />
                <h3 className="font-serif text-2xl font-bold text-[#0a1e2e]">{v.title}</h3>
                <p className="font-sans text-base text-[#0a1e2e]/60 leading-relaxed text-pretty">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OCEAN BREAK */}
      <section className="relative h-56 overflow-hidden">
        <Image
          src="/images/sail-detail.png"
          alt="Velas al viento"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0a1e2e]/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <blockquote>
            <p className="font-serif text-2xl lg:text-3xl font-bold text-white italic text-balance max-w-3xl">
              &ldquo;El mar une a los que el mar separa.&rdquo;
            </p>
            <cite className="font-sans text-xs text-white/40 tracking-widest uppercase mt-3 block not-italic">
              Proverbio marinero
            </cite>
          </blockquote>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-white py-20 lg:py-28" id="contacto">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left */}
            <div className="lg:w-5/12 shrink-0">
              <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#0a1e2e]/40 mb-4">
                Contacto
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#0a1e2e] leading-tight text-balance mb-6">
                Escríbenos
              </h2>
              <p className="font-sans text-base text-[#0a1e2e]/60 leading-relaxed mb-10 text-pretty">
                Tienes una pregunta, una sugerencia de contenido o quieres proponer una colaboración.
                Estamos aquí y leemos todos los mensajes.
              </p>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-1">
                    Tiempo de respuesta
                  </p>
                  <p className="font-sans text-sm text-[#0a1e2e]/70">Máximo 48 horas laborables</p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-1">
                    Idiomas
                  </p>
                  <p className="font-sans text-sm text-[#0a1e2e]/70">Español e inglés</p>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#0a1e2e]/40 mb-1">
                    Colaboraciones
                  </p>
                  <p className="font-sans text-sm text-[#0a1e2e]/70 leading-relaxed">
                    Estamos abiertos a colaborar con navegantes, fotógrafos y periodistas náuticos.
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="flex-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
