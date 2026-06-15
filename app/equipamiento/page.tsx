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
  title: "Equipamiento de Vela | España Sailing",
  description:
    "Guía completa del equipamiento náutico: cascos, velas, aparejos, instrumentos, indumentaria y todo lo que necesitas para navegar con seguridad y eficiencia.",
}

const related = [
  { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar", tag: "Seguridad" },
  { label: "Técnicas de Vela", href: "/tecnicas-de-vela", tag: "Práctica" },
  { label: "Tipos de Navegación", href: "/tipos-de-navegacion", tag: "Modalidades" },
]

export default function EquipamientoPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Material"
        title="Equipamiento"
        description="Conocer tu material es tan importante como conocer el mar. Una guía detallada de todo lo que hace falta a bordo de un velero moderno."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Equipamiento", href: "/equipamiento" },
        ]}
        imageSrc="/images/marina.png"
        imageAlt="Marina con veleros amarrados"
      />
      <ProseLayout related={related}>
        <ProseH2>El casco</ProseH2>
        <ProseP>
          El casco es la estructura principal del velero. Los materiales modernos más comunes son
          la fibra de vidrio (poliéster o epoxy), el carbono para embarcaciones de competición y
          el acero o aluminio para veleros oceánicos de gran tamaño.
        </ProseP>
        <ProseP>
          La forma del casco determina en gran medida el comportamiento del velero: un casco estrecho
          y profundo será más eficiente en ceñida; uno más ancho y plano, más estable y rápido
          en rumbos largos. La quilla aporta el lastre necesario para mantener el barco erguido y
          la superficie lateral que permite ceñir.
        </ProseP>

        <ProseH2>El aparejo</ProseH2>
        <ProseP>
          El aparejo comprende el palo, la botavara, los estays y obenques, y todos los cabos y
          poleas que permiten izar, cazar y controlar las velas. Existen dos grandes familias:
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>Aparejo de sloop:</strong> un solo palo con una vela mayor y un foque o
            génova. Es el más común en veleros de recreo y regata.
          </ProseLi>
          <ProseLi>
            <strong>Aparejo de ketch o yawl:</strong> dos palos, el mayor y el mesana. Ofrece
            mayor flexibilidad en la distribución de superficie vélica.
          </ProseLi>
        </ProseUl>

        <ProseHighlight>
          Un aparejo bien mantenido y calibrado puede marcar la diferencia entre llegar al
          destino cómodamente o tener que soportar una travesía innecesariamente dura.
        </ProseHighlight>

        <ProseDivider />

        <ProseH2>Las velas</ProseH2>

        <ProseH3>Vela mayor</ProseH3>
        <ProseP>
          La vela mayor es la principal vela del velero. Va unida al palo por la relinga de pujamen
          (vertical) y a la botavara por la de gratil (horizontal). Los materiales van desde el
          dacron económico hasta el laminado de Dyneema o el carbono para la competición.
        </ProseP>

        <ProseH3>Foque y génova</ProseH3>
        <ProseP>
          El foque es la vela delantera básica. Cuando su superficie supera el triángulo del
          forestay (la relinga del palo al bauprés), se llama génova. Los foques enrollables son
          los más cómodos para el crucero; los barcos de regata suelen usar foques de proa
          intercambiables.
        </ProseP>

        <ProseH3>Espinnaker y gennaker</ProseH3>
        <ProseP>
          Para rumbos largos y empopados, se usan estas velas ligeras de gran superficie que
          literalmente se inflan como globos para capturar todo el viento posible. El espinnaker
          simétrico es más propio de la regata; el asimétrico (gennaker) se usa tanto en regata
          como en crucero por su mayor facilidad de manejo.
        </ProseP>

        <ProseH2>Instrumentación y electrónica</ProseH2>
        <ProseP>
          Los veleros modernos llevan una batería de instrumentos que facilitan la navegación y
          aumentan la seguridad:
        </ProseP>
        <ProseUl>
          <ProseLi>GPS/plotter cartográfico: posicionamiento y navegación electrónica.</ProseLi>
          <ProseLi>Sonda: profundidad bajo la quilla.</ProseLi>
          <ProseLi>Anemómetro: velocidad y dirección del viento.</ProseLi>
          <ProseLi>Corredera: velocidad sobre el agua.</ProseLi>
          <ProseLi>VHF marino: comunicaciones y emergencias.</ProseLi>
          <ProseLi>AIS: sistema de identificación automática de buques.</ProseLi>
          <ProseLi>EPIRB: baliza de emergencia de posición.</ProseLi>
        </ProseUl>

        <ProseH2>Indumentaria técnica</ProseH2>
        <ProseP>
          Navegar exige una indumentaria específica: ropa de aguas (chubasquero y pantalón
          impermeables y transpirables), botas de goma antideslizantes, guantes de vela, gorra y
          gafas de sol polarizadas. Para navegación nocturna o en aguas frías, el traje de neopreno
          o el traje seco son imprescindibles.
        </ProseP>
        <ProseP>
          La hipotermia es un riesgo real en el mar, incluso en verano si las condiciones empeoran.
          Llevar siempre una capa de abrigo adicional en una bolsa estanca es una precaución
          elemental.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
