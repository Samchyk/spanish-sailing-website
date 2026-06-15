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
  title: "Técnicas de Vela | España Sailing",
  description:
    "Aprende las técnicas esenciales de la navegación a vela: maniobras, trimado de velas, ceñida, virada, empopada y mucho más.",
}

const related = [
  { label: "Tipos de Navegación", href: "/tipos-de-navegacion", tag: "Modalidades" },
  { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar", tag: "Seguridad" },
  { label: "Equipamiento", href: "/equipamiento", tag: "Material" },
]

export default function TecnicasPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Práctica"
        title="Técnicas de Vela"
        description="Dominar el viento requiere práctica, paciencia y conocimiento. Aquí encontrarás las técnicas fundamentales que todo navegante debe conocer."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Técnicas de Vela", href: "/tecnicas-de-vela" },
        ]}
        imageSrc="/images/sail-detail.png"
        imageAlt="Detalle de velas al viento"
      />
      <ProseLayout related={related}>
        <ProseH2>Los ángulos de navegación</ProseH2>
        <ProseP>
          Todo en la vela gira en torno al ángulo entre el rumbo del barco y la dirección del
          viento. Este ángulo determina qué velas usar, cómo posicionarlas y qué velocidad es
          posible alcanzar. Los ángulos principales son:
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>Ceñida (30-45°):</strong> navegando casi contra el viento. El ángulo más
            exigente técnicamente.
          </ProseLi>
          <ProseLi>
            <strong>Través (90°):</strong> con el viento llegando perpendicular. Generalmente la
            posición más rápida.
          </ProseLi>
          <ProseLi>
            <strong>Largo (120-150°):</strong> viento por la aleta de popa. Cómoda y rápida.
          </ProseLi>
          <ProseLi>
            <strong>Empopada (180°):</strong> viento directo por la popa. Exige técnica para
            evitar la trasluchada involuntaria.
          </ProseLi>
        </ProseUl>

        <ProseHighlight>
          El objetivo del trimado de velas no es lo que parece bonito, sino lo que hace ir más
          rápido al barco.
        </ProseHighlight>

        <ProseH2>Maniobras fundamentales</ProseH2>

        <ProseH3>La virada (cambio de amura a proa)</ProseH3>
        <ProseP>
          La virada consiste en girar la proa del barco a través del ojo del viento para cambiar de
          amura. Es la maniobra más frecuente en la ceñida y debe ejecutarse con velocidad suficiente
          para superar el momento en que la proa apunta directamente contra el viento, donde el barco
          puede quedarse en facha si no hay inercia suficiente.
        </ProseP>
        <ProseP>
          En vela ligera, la virada implica además el paso de la tripulación de un lado al otro del
          barco y el traslado del tangón en las clases que lo utilizan.
        </ProseP>

        <ProseH3>La trasluchada (cambio de amura a popa)</ProseH3>
        <ProseP>
          La trasluchada es la maniobra equivalente en la empopada: se gira la popa a través del
          viento. La vela mayor y el tangón cruzan de un lado al otro, generando fuerzas
          importantes. Una trasluchada involuntaria puede ser peligrosa, especialmente con viento
          fuerte; por eso el navegante debe controlar siempre la botavara.
        </ProseP>

        <ProseDivider />

        <ProseH2>Trimado de velas</ProseH2>
        <ProseP>
          El trimado es el ajuste fino de las velas para extraer el máximo rendimiento del viento.
          Los parámetros principales son la <strong>tensión de escota</strong>, la{" "}
          <strong>tensión de driza</strong>, el <strong>contraviento</strong> y la{" "}
          <strong>posición del punto de escota</strong>.
        </ProseP>
        <ProseP>
          Una vela bien trimada mostrará sus flejes (pequeñas cintas de lana cosidas) volando
          horizontalmente en paralelo. Si el fleje de barlovento cae, la vela está muy cazada; si
          es el de sotavento el que cae, la vela está muy lascada.
        </ProseP>

        <ProseH2>Lectura del viento y las condiciones</ProseH2>
        <ProseP>
          La lectura del viento es una habilidad que se desarrolla con la experiencia. El viento
          aparente, que es el que percibe el navegante a bordo, combina el viento real con el viento
          generado por el movimiento del barco. Entender esta diferencia es fundamental para tomar
          decisiones tácticas correctas.
        </ProseP>
        <ProseP>
          Las racheadas (ondas en la superficie del agua de color más oscuro), las nubes, los
          cambios en la dirección de los flejes y las propias sensaciones corporales son las
          herramientas del navegante para anticipar cambios en el viento.
        </ProseP>

        <ProseH2>La ceñida óptima</ProseH2>
        <ProseP>
          La ceñida óptima es la combinación perfecta entre el ángulo con el viento y la velocidad
          del barco. Subir demasiado (orza excesiva) reduce la velocidad; bajar demasiado (lascar
          en exceso) aumenta la velocidad pero alarga el recorrido. Encontrar ese equilibrio
          es el arte de la ceñida, y distingue a los buenos navegantes de los mediocres.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
