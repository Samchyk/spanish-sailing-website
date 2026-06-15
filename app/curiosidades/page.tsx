import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorHero } from "@/components/interior-hero"
import {
  ProseLayout,
  ProseH2,
  ProseP,
  ProseHighlight,
  ProseDivider,
} from "@/components/prose-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Curiosidades sobre la Vela | España Sailing",
  description:
    "Datos sorprendentes, récords mundiales, anécdotas históricas y curiosidades fascinantes sobre el mundo de la vela y el yachting.",
}

const related = [
  { label: "Historia de la Vela", href: "/historia-de-la-vela", tag: "Historia" },
  { label: "Qué es la Vela", href: "/que-es-la-vela", tag: "Fundamentos" },
  { label: "Blog", href: "/blog", tag: "Artículos" },
]

const curiosidades = [
  {
    title: "La copa más antigua del deporte",
    body: "La America's Cup fue creada en 1851, convirtiéndola en el trofeo deportivo internacional más antiguo del mundo, incluso anterior a los Juegos Olímpicos modernos. Se disputa de forma ininterrumpida desde entonces, salvo durante las dos guerras mundiales.",
  },
  {
    title: "Un velero puede ir más rápido que el viento",
    body: "Contrariamente a la intuición, un velero moderno con foils puede superar la velocidad del viento que lo propulsa. El récord de velocidad a vela fue establecido en 2012 por el Vestas Sailrocket 2, que alcanzó 65,45 nudos (más de 121 km/h) con un viento de apenas 35 nudos.",
  },
  {
    title: "Colón no tenía brújula GPS",
    body: "Las tres naves de Colón navegaron hasta América sin más instrumentos que una brújula magnética, un astrolabio y una ampolleta de arena para medir el tiempo. La navegación por estima, calculando velocidad y rumbo para conocer la posición, era el único sistema disponible.",
  },
  {
    title: "El idioma náutico en el español cotidiano",
    body: "Muchas expresiones españolas cotidianas provienen de la náutica: 'estar a la deriva', 'poner rumbo a', 'llegar a buen puerto', 'ir viento en popa', 'naufragar', 'capotear el temporal' o 'estar entre Escila y Caribdis' son términos nacidos en el mar.",
  },
  {
    title: "El nudo náutico no es una milla terrestre",
    body: "Un nudo equivale a una milla náutica por hora, y una milla náutica equivale a 1.852 metros, ligeramente más que la milla terrestre (1.609 metros). La milla náutica se basa en la longitud de un minuto de arco del meridiano terrestre, una medida ligada a la geografía del planeta.",
  },
  {
    title: "España y la vuelta al mundo",
    body: "La primera circunnavegación del globo fue completada por una expedición española al mando de Juan Sebastián Elcano en 1522. Salieron 270 hombres con 5 naves en 1519; regresaron 18 hombres con una sola nave, la Victoria, tras 1.082 días de navegación.",
  },
  {
    title: "El color blanco de los veleros",
    body: "La mayoría de los veleros son blancos no por estética sino por practicidad: el blanco refleja la luz solar, manteniendo el interior más fresco, y es más fácil de mantener visualmente limpio. Además, los cascos de fibra de vidrio gelcoat son intrínsecamente blancos.",
  },
  {
    title: "El viento tiene nombre propio en España",
    body: "La tradición mediterránea y atlántica española ha bautizado los vientos: Tramontana (norte), Levante (este), Siroco (sureste caluroso), Poniente (oeste), Mistral (noroeste), Cierzo (norte de Aragón) y el Solano (viento cálido del sur). Cada viento tiene su carácter y sus implicaciones para la navegación.",
  },
]

export default function CuriosidadesPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Curiosidades"
        title="Curiosidades del Mar y la Vela"
        description="Récords, anécdotas, datos que asombran y conexiones inesperadas. El mundo de la vela está lleno de historias que merece la pena conocer."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Curiosidades", href: "/curiosidades" },
        ]}
        imageSrc="/images/ocean-waves.png"
        imageAlt="Olas del océano vistas desde arriba"
      />
      <ProseLayout related={related}>
        <ProseHighlight>
          La vela es el único deporte olímpico en el que la naturaleza participa activamente como
          campo de juego.
        </ProseHighlight>

        <div className="flex flex-col gap-12 mt-4">
          {curiosidades.map((c, i) => (
            <div key={i} className="flex flex-col gap-3">
              <ProseH2>{c.title}</ProseH2>
              <ProseP>{c.body}</ProseP>
              {i < curiosidades.length - 1 && <ProseDivider />}
            </div>
          ))}
        </div>
      </ProseLayout>
      <Footer />
    </>
  )
}
