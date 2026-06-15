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
  title: "Tipos de Navegación a Vela | España Sailing",
  description:
    "Explora todas las modalidades de navegación a vela: regata, crucero, vela ligera, oceánica y más. Encuentra la que se adapta a tu perfil y pasión.",
}

const related = [
  { label: "Técnicas de Vela", href: "/tecnicas-de-vela", tag: "Práctica" },
  { label: "Equipamiento", href: "/equipamiento", tag: "Material" },
  { label: "Guía de Destinos", href: "/guia-de-destinos", tag: "Destinos" },
]

export default function TiposPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Modalidades"
        title="Tipos de Navegación"
        description="La vela no es una sola cosa. Es un universo de modalidades, cada una con su propio carácter, sus propios barcos y sus propias emociones."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Tipos de Navegación", href: "/tipos-de-navegacion" },
        ]}
        imageSrc="/images/marina.png"
        imageAlt="Marina con veleros"
      />
      <ProseLayout related={related}>
        <ProseH2>Vela ligera</ProseH2>
        <ProseP>
          La vela ligera engloba todas las embarcaciones pequeñas que se tripulan sin cabina: desde
          el mítico Optimist en que aprenden los niños hasta el Laser (ILCA), el 49er o el Nacra 17
          olímpicos. Son barcos ágiles, físicamente demandantes y extraordinariamente sensibles al
          viento y al trimado de velas.
        </ProseP>
        <ProseP>
          En España, la vela ligera es la modalidad con mayor número de federados. Las escuelas
          náuticas comienzan la enseñanza en optimist y, progresivamente, los jóvenes pasan a
          clases más exigentes como el Laser o el 420.
        </ProseP>

        <ProseH3>Clases olímpicas de vela ligera</ProseH3>
        <ProseUl>
          <ProseLi>ILCA 6 y ILCA 7 (ex-Laser): el monotipo por excelencia, masculino y femenino.</ProseLi>
          <ProseLi>49er y 49erFX: skiff de dos tripulantes, velocidad extrema.</ProseLi>
          <ProseLi>Nacra 17: catamarán mixto con foils, el futuro de la vela olímpica.</ProseLi>
          <ProseLi>IQFoil: windsurf de foil, disciplina de nueva generación.</ProseLi>
        </ProseUl>

        <ProseHighlight>
          La vela ligera es donde se forjan los campeones, pero también donde millones de personas
          descubren la pasión por el mar cada verano.
        </ProseHighlight>

        <ProseDivider />

        <ProseH2>Crucero</ProseH2>
        <ProseP>
          El crucero es la modalidad más popular entre los navegantes aficionados. Se practica en
          veleros de entre 8 y 15 metros (o más), que disponen de cabina, cocina, literas y todos
          los elementos necesarios para vivir a bordo durante días o semanas. El objetivo no es la
          velocidad sino el placer del viaje, los ancorajes en calas vírgenes y la vida en el mar.
        </ProseP>
        <ProseP>
          En España, el charter náutico está muy desarrollado, especialmente en Baleares y Canarias.
          Miles de familias y grupos de amigos alquilan veleros cada verano para explorar las costas
          a su propio ritmo, con o sin patrón.
        </ProseP>

        <ProseH2>Regata de crucero</ProseH2>
        <ProseP>
          A caballo entre la competición y el placer del crucero, la regata de crucero permite a
          los propietarios de barcos de mediano y gran tamaño competir contra otros veleros similares.
          El sistema de compensación ORC o IRC iguala las posibilidades de barcos de diferentes
          características.
        </ProseP>
        <ProseP>
          La Copa del Rey de Vela, que se celebra cada agosto en Palma de Mallorca, es el evento
          más destacado de esta modalidad en España y uno de los más prestigiosos del mundo.
        </ProseP>

        <ProseDivider />

        <ProseH2>Vela oceánica</ProseH2>
        <ProseP>
          La vela oceánica o de altura es la expresión más pura del espíritu aventurero de la
          navegación. Las travesías del Atlántico, la circunnavegación del globo o las grandes
          regatas offshore como la Transat o la Barcelona World Race exigen un nivel de preparación,
          autonomía y resistencia mental que pone a prueba los límites humanos.
        </ProseP>

        <ProseH2>Windsurf y kitesurf</ProseH2>
        <ProseP>
          Aunque tienen su propia identidad, el windsurf y el kitesurf comparten los fundamentos
          de la vela: el aprovechamiento del viento como fuente de propulsión. España es uno de los
          mejores destinos del mundo para ambas disciplinas, gracias a lugares como Tarifa, El
          Médano (Tenerife) o Los Lances, donde el viento de Levante sopla con fuerza casi
          garantizada.
        </ProseP>

        <ProseH2>Vela adaptada</ProseH2>
        <ProseP>
          La vela adaptada permite a personas con discapacidad física practicar la navegación con
          embarcaciones y equipamiento especialmente diseñados. En España, la RFEV tiene un programa
          activo de vela paralímpica que ha cosechado medallas en competiciones internacionales.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
