import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorHero } from "@/components/interior-hero"
import {
  ProseLayout,
  ProseH2,
  ProseH3,
  ProseP,
  ProseUl,
  ProseLi,
  ProseHighlight,
  ProseDivider,
} from "@/components/prose-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Qué es la Vela | España Sailing",
  description:
    "Descubre qué es la navegación a vela, sus fundamentos, sus modalidades y por qué es uno de los deportes y hobbies más apasionantes del mundo.",
}

const related = [
  { label: "Historia de la Vela", href: "/historia-de-la-vela", tag: "Historia" },
  { label: "Tipos de Navegación", href: "/tipos-de-navegacion", tag: "Modalidades" },
  { label: "Técnicas de Vela", href: "/tecnicas-de-vela", tag: "Práctica" },
  { label: "Equipamiento", href: "/equipamiento", tag: "Material" },
]

export default function QueEsLaVelaPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Fundamentos"
        title="Qué es la Vela"
        description="El arte de aprovechar el viento para desplazarse sobre el agua: una tradición milenaria convertida en deporte, pasión y estilo de vida."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Qué es la Vela", href: "/que-es-la-vela" },
        ]}
        imageSrc="/images/sail-detail.png"
        imageAlt="Velas al viento"
      />
      <ProseLayout related={related}>
        <ProseH2>La navegación a vela en esencia</ProseH2>
        <ProseP>
          La vela es el arte de propulsar una embarcación utilizando la fuerza del viento capturada
          en superficies textiles llamadas velas. A diferencia de otros medios de navegación, no
          requiere combustible: el viento es el único motor, y aprender a leerlo y dominarlo es la
          gran habilidad del navegante.
        </ProseP>
        <ProseP>
          En España, la vela ha formado parte de la cultura durante siglos. Desde los primeros
          pescadores del Cantábrico hasta los campeones olímpicos modernos, el vínculo entre los
          españoles y el mar se expresa de forma natural a través de la navegación a vela.
        </ProseP>

        <ProseHighlight>
          Navegar a vela es aprender el idioma del viento. Cada ráfaga es una frase, cada maniobra
          una respuesta.
        </ProseHighlight>

        <ProseH2>Principios básicos</ProseH2>
        <ProseP>
          Una vela funciona de forma similar a un ala de avión. Cuando el viento incide sobre ella
          con el ángulo correcto, genera una diferencia de presión entre sus dos caras que produce
          sustentación — en este caso horizontal — impulsando la embarcación hacia adelante. Esta
          fuerza aerodinámica, combinada con la resistencia lateral que ofrece la quilla, permite
          navegar incluso con el viento de costado o ligeramente de frente.
        </ProseP>
        <ProseP>
          Los ángulos de navegación definen las posibilidades del velero: ceñida (casi contra el
          viento), través (viento de costado), largo y empopada (viento por la popa). Cada ángulo
          tiene sus propias técnicas de trimado de velas y comportamientos del barco.
        </ProseP>

        <ProseDivider />

        <ProseH2>Por qué practicar la vela</ProseH2>
        <ProseUl>
          <ProseLi>
            <strong>Conexión con la naturaleza:</strong> navegar a vela te obliga a observar el
            viento, las nubes, el mar y el cielo de una forma que pocas actividades permiten.
          </ProseLi>
          <ProseLi>
            <strong>Trabajo en equipo:</strong> en la mayoría de modalidades, la tripulación debe
            coordinarse con precisión, desarrollando comunicación y confianza mutua.
          </ProseLi>
          <ProseLi>
            <strong>Desafío intelectual y físico:</strong> la vela requiere estrategia táctica,
            conocimientos meteorológicos y una condición física que mejora con la práctica.
          </ProseLi>
          <ProseLi>
            <strong>Accesible a todas las edades:</strong> desde niños que aprenden en optimist
            hasta personas mayores que disfrutan de travesías tranquilas, la vela no tiene límites
            de edad.
          </ProseLi>
          <ProseLi>
            <strong>Comunidad:</strong> los clubes náuticos en España forman comunidades vibrantes
            donde el compañerismo y la pasión por el mar se viven intensamente.
          </ProseLi>
        </ProseUl>

        <ProseH2>La vela en España hoy</ProseH2>
        <ProseP>
          España cuenta con más de 8.000 kilómetros de costa y un clima privilegiado que convierte
          al país en uno de los destinos de vela más atractivos del mundo. Con tres mares (el
          Cantábrico, el Mediterráneo y el Atlántico) y los archipiélagos de Baleares y Canarias,
          las posibilidades de navegación son prácticamente infinitas.
        </ProseP>
        <ProseP>
          La Real Federación Española de Vela (RFEV) gestiona la actividad deportiva federada, pero
          el mundo de la vela en España va mucho más allá: cruceros familiares, regatas amateurs,
          escuelas náuticas, alquiler de embarcaciones y una floreciente cultura del charter
          conforman un ecosistema rico y accesible.
        </ProseP>

        <ProseH3>Primeros pasos</ProseH3>
        <ProseP>
          Si quieres iniciarte en la vela, el camino más recomendable es apuntarse a una escuela
          náutica homologada por la RFEV. En pocas sesiones aprenderás los fundamentos: izar velas,
          realizar maniobras básicas y entender cómo leer el viento. A partir de ahí, el horizonte
          es literalmente ilimitado.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
