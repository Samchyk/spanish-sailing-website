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
  title: "Guía de Destinos de Vela en España | España Sailing",
  description:
    "Los mejores destinos de navegación a vela en España: Baleares, Canarias, Galicia, Costa Brava, Andalucía y el Cantábrico.",
}

const related = [
  { label: "Clima y Vientos", href: "/clima-y-vientos", tag: "Clima" },
  { label: "Tipos de Navegación", href: "/tipos-de-navegacion", tag: "Modalidades" },
  { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar", tag: "Seguridad" },
]

export default function GuiaDestinosPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Destinos"
        title="Guía de Destinos"
        description="Con más de 8.000 kilómetros de costa, España es uno de los destinos de vela más completos del mundo. Descubre dónde navegar y cuándo."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Guía de Destinos", href: "/guia-de-destinos" },
        ]}
        imageSrc="/images/marina.png"
        imageAlt="Marina española con veleros"
      />
      <ProseLayout related={related}>
        <ProseH2>Islas Baleares</ProseH2>
        <ProseP>
          Mallorca, Menorca, Ibiza y Formentera forman el archipiélago más popular para la vela
          en España. Sus aguas cristalinas, el Mediterráneo azul profundo, la abundancia de calas
          protegidas y una infraestructura náutica de primer nivel hacen de las Baleares el destino
          favorito del yachting europeo entre mayo y octubre.
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>Palma de Mallorca:</strong> sede de la Copa del Rey de Vela cada agosto. La
            bahía de Palma ofrece vientos regulares de 10-20 nudos y condiciones ideales para la
            regata.
          </ProseLi>
          <ProseLi>
            <strong>Menorca:</strong> más tranquila y auténtica. El viento norte (Tramontana) puede
            ser intenso, pero ofrece condiciones de navegación emocionantes.
          </ProseLi>
          <ProseLi>
            <strong>Formentera:</strong> aguas someras y transparentes, ideal para el crucero
            pausado entre calas de arena blanca.
          </ProseLi>
        </ProseUl>

        <ProseHighlight>
          Las Baleares concentran más charters de veleros que cualquier otra región de España.
          Entre junio y septiembre, la oferta es extraordinaria.
        </ProseHighlight>

        <ProseDivider />

        <ProseH2>Islas Canarias</ProseH2>
        <ProseP>
          Las Canarias son el destino invernal por excelencia de la vela europea. Su clima
          primaveral durante todo el año, los alisios constantes del noreste y la proximidad a
          África convierten al archipiélago en el punto de partida ideal para las travesías
          transatlánticas.
        </ProseP>
        <ProseP>
          La ARC (Atlantic Rally for Cruisers), que parte de Las Palmas de Gran Canaria cada
          noviembre, es la regata transoceánica más popular del mundo, con centenares de veleros
          participando cada edición.
        </ProseP>
        <ProseUl>
          <ProseLi><strong>Lanzarote:</strong> los vientos alisios más constantes del archipiélago.</ProseLi>
          <ProseLi><strong>Fuerteventura:</strong> paraíso del windsurf y kitesurf, especialmente en Corralejo.</ProseLi>
          <ProseLi><strong>La Graciosa:</strong> isla virgen, sin coches, con una sola marina pequeña.</ProseLi>
        </ProseUl>

        <ProseH2>Galicia y el Cantábrico</ProseH2>
        <ProseP>
          La ría de Arousa, la ría de Vigo, las Rías Altas y la Costa da Morte conforman uno de
          los paisajes náuticos más espectaculares de Europa. La navegación gallega tiene un
          carácter diferente al mediterráneo: el Atlántico es más exigente, los vientos más
          variables y la meteorología requiere más respeto, pero la recompensa es única.
        </ProseP>
        <ProseP>
          La Semana Galega de Vela, en las Rías Baixas, es uno de los eventos regata más
          importantes del norte de España, con participación internacional creciente.
        </ProseP>

        <ProseH2>Costa Brava y Cataluña</ProseH2>
        <ProseP>
          Desde Portbou hasta el delta del Ebro, la costa catalana ofrece una combinación de
          puertos históricos, calas escondidas y condiciones de navegación que varían
          considerablemente entre el norte, dominado por la Tramontana, y el sur, más suave y
          estable.
        </ProseP>
        <ProseP>
          La Tramontana es el fenómeno meteorológico más característico del norte de Cataluña:
          un viento del norte frío y seco que puede alcanzar 60-80 nudos en su máxima expresión.
          Saber leerla y respetarla es esencial para navegar con seguridad por el Cap de Creus.
        </ProseP>

        <ProseH2>Andalucía y el Estrecho</ProseH2>
        <ProseP>
          La costa andaluza atlántica, desde Huelva hasta Tarifa, y la mediterránea, hasta Almería,
          ofrecen condiciones muy diversas. Tarifa, con su viento de Levante casi permanente, es
          la capital mundial del windsurf y el kitesurf. El Estrecho de Gibraltar, por su parte,
          es uno de los pasos más frecuentados del mundo y requiere planificación cuidadosa por las
          corrientes, el tráfico marítimo y los cambios meteorológicos rápidos.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
