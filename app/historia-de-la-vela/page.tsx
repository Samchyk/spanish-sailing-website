import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorHero } from "@/components/interior-hero"
import {
  ProseLayout,
  ProseH2,
  ProseH3,
  ProseP,
  ProseHighlight,
  ProseDivider,
} from "@/components/prose-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Historia de la Vela | España Sailing",
  description:
    "Viaja a través del tiempo y descubre la fascinante historia de la navegación a vela en España, desde las primeras embarcaciones fenicias hasta los campeones olímpicos.",
}

const related = [
  { label: "Qué es la Vela", href: "/que-es-la-vela", tag: "Fundamentos" },
  { label: "Curiosidades", href: "/curiosidades", tag: "Curiosidades" },
  { label: "Tipos de Navegación", href: "/tipos-de-navegacion", tag: "Modalidades" },
]

export default function HistoriaPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Historia"
        title="Historia de la Vela"
        description="Siglos de navegación, exploración y conquistas del mar. El vínculo entre España y la vela es tan antiguo como la propia civilización mediterránea."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Historia de la Vela", href: "/historia-de-la-vela" },
        ]}
        imageSrc="/images/horizon.png"
        imageAlt="Horizonte marino al anochecer"
      />
      <ProseLayout related={related}>
        <ProseH2>Los orígenes mediterráneos</ProseH2>
        <ProseP>
          La historia de la vela en la Península Ibérica comienza hace más de tres mil años, cuando
          los fenicios establecieron factorías comerciales en las costas mediterráneas y atlánticas.
          Sus embarcaciones de vela cuadra, impulsadas por el viento del norte en verano, abrieron
          las primeras rutas comerciales entre Oriente y Occidente que atravesaban las aguas
          españolas.
        </ProseP>
        <ProseP>
          Los griegos y los cartagineses continuaron esta tradición náutica, y más tarde los romanos
          perfeccionaron el diseño de los veleros mercantes. La <em>corbita</em> romana, una
          robusta embarcación de vela cuadra con un foque adicional, transportaba trigo, aceite y
          ánforas de garum por todo el Mare Nostrum, incluyendo el litoral hispano.
        </ProseP>

        <ProseHighlight>
          Cuando Colón zarpó de Palos de la Frontera en 1492, llevaba bajo sus velas la acumulación
          de siglos de conocimiento náutico mediterráneo.
        </ProseHighlight>

        <ProseH2>La era de los descubrimientos</ProseH2>
        <ProseP>
          El siglo XV marca el gran salto de la vela española hacia el Atlántico. La carabela, un
          velero ligero con velas latinas y cuadras combinadas, se convirtió en el instrumento de
          la expansión española por el mundo. Con apenas 25 metros de eslora, estas embarcaciones
          cruzaron océanos, bordearon continentes y cartografiaron el planeta.
        </ProseP>
        <ProseP>
          La nao de Colón, la Santa María, y las carabelas Pinta y Niña inauguraron una era de
          navegación oceánica que transformó la historia. Posteriormente, Juan Sebastián Elcano
          completó la primera circunnavegación del globo en 1522, a bordo de la Victoria, una
          nao de vela cuadra que tardó tres años en dar la vuelta al mundo.
        </ProseP>

        <ProseDivider />

        <ProseH2>La vela como deporte moderno</ProseH2>
        <ProseP>
          No es hasta el siglo XIX cuando la vela evoluciona de actividad puramente utilitaria a
          deporte. En Inglaterra, los primeros clubes náuticos de recreo surgen en las décadas de
          1820 y 1830, y el modelo se extiende rápidamente por Europa. En España, el Real Club
          Náutico de Barcelona, fundado en 1876, es uno de los clubes de vela más antiguos del
          continente.
        </ProseP>

        <ProseH3>La vela en los Juegos Olímpicos</ProseH3>
        <ProseP>
          La vela aparece en los Juegos Olímpicos desde 1900, salvo en la edición de 1904. España
          ha participado de forma regular desde los Juegos de 1920 en Amberes, y a lo largo del
          siglo XX ha ido construyendo una tradición olímpica que culminó con varias medallas en
          las últimas décadas.
        </ProseP>
        <ProseP>
          El año 1992 supuso un hito histórico para la vela española: los Juegos Olímpicos de
          Barcelona, celebrados en las aguas del Puerto Olímpico diseñado específicamente para la
          ocasión, proyectaron la vela española al primer plano mundial y generaron una generación
          de navegantes de élite cuyo legado llega hasta hoy.
        </ProseP>

        <ProseH2>El siglo XXI: tecnología y tradición</ProseH2>
        <ProseP>
          La vela contemporánea vive una revolución tecnológica sin precedentes. Los foilers, barcos
          que literalmente vuelan sobre el agua sustentados por hidrofoils, han transformado las
          regatas de alto rendimiento. La America&apos;s Cup, la competición de vela más antigua
          del mundo, se disputa hoy con catamaranes que alcanzan velocidades superiores a 90 km/h.
        </ProseP>
        <ProseP>
          Pero junto a esta vanguardia tecnológica, la vela tradicional goza de una salud
          extraordinaria. La restauración de embarcaciones clásicas, las regatas de barcos de
          madera y el interés creciente por las travesías oceánicas de larga distancia demuestran
          que el romanticismo del viento en las velas sigue tan vivo como siempre.
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
