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
  title: "Clima y Vientos para Navegar en España | España Sailing",
  description:
    "Guía meteorológica para navegantes: los vientos de España, temporadas de navegación, cómo interpretar partes marítimos y fuentes de información fiables.",
}

const related = [
  { label: "Guía de Destinos", href: "/guia-de-destinos", tag: "Destinos" },
  { label: "Seguridad en el Mar", href: "/seguridad-en-el-mar", tag: "Seguridad" },
  { label: "Técnicas de Vela", href: "/tecnicas-de-vela", tag: "Práctica" },
]

export default function ClimaPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Clima"
        title="Clima y Vientos"
        description="El viento es el motor del navegante. Conocer los patrones de viento de cada región española es imprescindible para navegar con seguridad y eficiencia."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Clima y Vientos", href: "/clima-y-vientos" },
        ]}
        imageSrc="/images/horizon.png"
        imageAlt="Horizonte marino al anochecer"
      />
      <ProseLayout related={related}>
        <ProseH2>Los grandes vientos de España</ProseH2>
        <ProseP>
          España está situada en una posición geográfica privilegiada donde confluyen el Atlántico
          y el Mediterráneo, la influencia africana y la europea, generando una variedad de regímenes
          de viento extraordinaria. Conocer cada viento, su carácter y sus implicaciones es parte
          del conocimiento fundamental del navegante español.
        </ProseP>

        <ProseH3>Tramontana</ProseH3>
        <ProseP>
          El viento más temido del Mediterráneo norte. Sopla del norte a nordeste, frío, seco y a
          menudo muy fuerte. Es especialmente intenso en el Golfo de León, el Cap de Creus y el
          norte de Menorca. Puede aparecer con muy poco aviso y alcanzar fuerza de tormenta
          (grados 9-10 en la escala Beaufort) en cuestión de horas.
        </ProseP>

        <ProseH3>Levante</ProseH3>
        <ProseP>
          Viento del este que atraviesa el Estrecho de Gibraltar acelerado por el efecto Venturi
          del angosto paso. En Tarifa puede soplar a 30-40 nudos de forma sostenida durante días.
          En el Mediterráneo, el Levante es más moderado pero puede traer humedad y cielos cubiertos.
        </ProseP>

        <ProseH3>Alisios</ProseH3>
        <ProseP>
          Los vientos alisios del noreste son los que dominan en las Islas Canarias durante gran
          parte del año. Frescos, regulares y generalmente de 15-25 nudos, son ideales para la
          navegación de crucero. Son los mismos vientos que empujaron las carabelas de Colón hacia
          América.
        </ProseP>

        <ProseH3>Vendaval y Poniente</ProseH3>
        <ProseP>
          Vientos del oeste y suroeste que traen lluvias atlánticas al norte y al oeste de España.
          En el Estrecho, el Poniente es la cara opuesta al Levante y puede generar una mar
          cruzada especialmente incómoda cuando ambos vientos se alternan.
        </ProseP>

        <ProseHighlight>
          Antes de zarpar, consult siempre el parte marítimo de AEMET. Un navegante que respeta
          la meteorología es un navegante que siempre vuelve a puerto.
        </ProseHighlight>

        <ProseDivider />

        <ProseH2>Temporadas de navegación</ProseH2>

        <ProseH3>Mediterráneo</ProseH3>
        <ProseUl>
          <ProseLi>
            <strong>Mayo-junio:</strong> ideal. Vientos moderados, temperaturas agradables, menos
            tráfico que en verano.
          </ProseLi>
          <ProseLi>
            <strong>Julio-agosto:</strong> alta temporada. Vientos termales de tarde (Embat en
            Baleares), calor intenso, puertos llenos.
          </ProseLi>
          <ProseLi>
            <strong>Septiembre-octubre:</strong> excelente. Menos afluencia, vientos más estables,
            mar aún templado.
          </ProseLi>
          <ProseLi>
            <strong>Noviembre-abril:</strong> temporada baja. Posibles borrascas, pero clima
            templado respecto al norte de Europa.
          </ProseLi>
        </ProseUl>

        <ProseH3>Atlántico y Cantábrico</ProseH3>
        <ProseP>
          La temporada óptima en el Cantábrico es más corta: julio y agosto son los meses más
          estables. El otoño puede traer borrascas atlánticas profundas. La primavera es variable
          pero hermosa. Galicia tiene su propio microclima, con mayor frecuencia de nieblas en
          primavera.
        </ProseP>

        <ProseH2>Cómo interpretar el parte marítimo</ProseH2>
        <ProseP>
          El parte marítimo de AEMET se divide por zonas (Finisterre, Vizcaya, Tarifa, Palos,
          Baleares, Canarias...) e incluye: estado del mar (altura de ola en metros), viento
          (dirección y fuerza en nudos), visibilidad y fenómenos significativos. El código Beaufort
          es la escala universal de fuerza del viento, que va del 0 (calma) al 12 (huracán).
        </ProseP>
        <ProseP>
          Para la vela de recreo, vientos de fuerza 3-5 (7-21 nudos) son ideales. A partir de
          fuerza 6 (22-27 nudos) conviene valorar si la embarcación y la tripulación están
          preparadas. Fuerza 7 o superior (más de 28 nudos) exige experiencia y un barco bien
          preparado.
        </ProseP>

        <ProseH2>Fuentes de información meteorológica</ProseH2>
        <ProseUl>
          <ProseLi><strong>AEMET:</strong> la fuente oficial española. Partes marítimos actualizados cada 6 horas.</ProseLi>
          <ProseLi><strong>Windy.com:</strong> visualización gráfica del viento, olas y lluvia. Muy intuitiva.</ProseLi>
          <ProseLi><strong>PredictWind:</strong> herramienta de planificación de travesías con múltiples modelos.</ProseLi>
          <ProseLi><strong>NavionicsBoating:</strong> cartografía náutica con integración meteorológica.</ProseLi>
        </ProseUl>
      </ProseLayout>
      <Footer />
    </>
  )
}
