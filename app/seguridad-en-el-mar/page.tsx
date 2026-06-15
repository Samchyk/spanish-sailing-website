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
  title: "Seguridad en el Mar | España Sailing",
  description:
    "Guía completa de seguridad náutica: equipamiento obligatorio, protocolos de emergencia, señales de socorro y buenas prácticas para navegar con seguridad.",
}

const related = [
  { label: "Equipamiento", href: "/equipamiento", tag: "Material" },
  { label: "Técnicas de Vela", href: "/tecnicas-de-vela", tag: "Práctica" },
  { label: "Clima y Vientos", href: "/clima-y-vientos", tag: "Clima" },
]

export default function SeguridadPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Seguridad"
        title="Seguridad en el Mar"
        description="La prudencia es la primera maniobra de todo buen navegante. Conocer los protocolos de seguridad no es opcional: puede salvar vidas."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar" },
        ]}
        imageSrc="/images/ocean-waves.png"
        imageAlt="Olas del océano"
      />
      <ProseLayout related={related}>
        <ProseH2>Equipamiento de seguridad obligatorio</ProseH2>
        <ProseP>
          La normativa española establece una lista de equipamiento de seguridad obligatorio que
          varía según la zona de navegación (1 a 7) y el tipo de embarcación. Para la navegación
          de recreo en aguas nacionales, el equipamiento mínimo habitualmente incluye:
        </ProseP>
        <ProseUl>
          <ProseLi>Chalecos salvavidas homologados para cada tripulante</ProseLi>
          <ProseLi>Aros salvavidas con rabiza</ProseLi>
          <ProseLi>Bengalas de señalización (paracaídas, mano y fumígena)</ProseLi>
          <ProseLi>Balsa salvavidas para navegación en zonas 1-4</ProseLi>
          <ProseLi>VHF marino (canal 16 siempre en escucha)</ProseLi>
          <ProseLi>Ancla y cadena o cabo</ProseLi>
          <ProseLi>Extintores según la eslora y potencia del motor</ProseLi>
          <ProseLi>Botiquín de primeros auxilios</ProseLi>
        </ProseUl>

        <ProseHighlight>
          El mejor equipamiento de seguridad es aquel que está bien mantenido, accesible y que
          todos los tripulantes saben cómo usar.
        </ProseHighlight>

        <ProseDivider />

        <ProseH2>El chaleco salvavidas</ProseH2>
        <ProseP>
          El chaleco salvavidas es el elemento de seguridad más importante a bordo. La normativa
          europea distingue entre varios niveles de flotabilidad (100N, 150N, 275N) según las
          condiciones de uso. Para navegación oceánica o en condiciones adversas, se recomienda
          un chaleco de 150N o superior con arnés integrado.
        </ProseP>
        <ProseP>
          Los chalecos hinchables automáticos ofrecen mayor comodidad y movilidad, pero requieren
          mantenimiento periódico (comprobación de la cápsula de CO2 y el pastillín automático).
          En vela ligera se usan chalecos de espuma específicos para la práctica deportiva.
        </ProseP>

        <ProseH2>Procedimientos de emergencia</ProseH2>

        <ProseH3>Hombre al agua (HAA)</ProseH3>
        <ProseP>
          El hombre al agua es la emergencia más frecuente y peligrosa en la vela. El protocolo
          básico es:
        </ProseP>
        <ProseUl>
          <ProseLi>Gritar &ldquo;Hombre al agua&rdquo; y no perder de vista a la persona en el agua.</ProseLi>
          <ProseLi>Lanzar inmediatamente el aro salvavidas con luz y señal de posición.</ProseLi>
          <ProseLi>Activar el botón MOB (Man Over Board) del GPS/plotter si está disponible.</ProseLi>
          <ProseLi>Virar y regresar al punto de caída mediante la maniobra de rescate adecuada.</ProseLi>
          <ProseLi>Contactar por VHF canal 16 si la situación lo requiere.</ProseLi>
        </ProseUl>

        <ProseH3>Señales de socorro</ProseH3>
        <ProseP>
          Las señales de socorro internacionales incluyen: activación del EPIRB (baliza de
          emergencia), bengalas rojas de paracaídas, señal Mayday por VHF, código Q (bandera de
          cuadrículas de la señal de socorro) y, en caso extremo, llamas a bordo o señales
          luminosas nocturnas.
        </ProseP>

        <ProseH2>Meteorología y toma de decisiones</ProseH2>
        <ProseP>
          La causa más común de accidentes náuticos no es el mal tiempo en sí, sino salir a navegar
          sin haber consultado correctamente la previsión meteorológica. En España, AEMET ofrece
          partes marítimos específicos por zonas costeras, actualizados varias veces al día.
        </ProseP>
        <ProseP>
          La regla de oro es sencilla: ante la duda, no zarpar. Saber decir &ldquo;hoy no&rdquo; es la
          decisión más valiente que puede tomar un navegante.
        </ProseP>

        <ProseH2>Comunicaciones a bordo</ProseH2>
        <ProseP>
          El VHF marino es el medio de comunicación estándar en el mar. El canal 16 es el canal de
          emergencia y guardia obligatorio. Antes de cualquier salida, es recomendable registrar el
          plan de navegación en Salvamento Marítimo (a través de su web o teléfono), indicando
          puerto de salida, destino, número de tripulantes y hora estimada de llegada.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
