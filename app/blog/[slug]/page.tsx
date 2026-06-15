import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { InteriorHero } from "@/components/interior-hero";
import {
  ProseLayout,
  ProseH2,
  ProseH3,
  ProseP,
  ProseUl,
  ProseLi,
  ProseHighlight,
  ProseDivider,
} from "@/components/prose-layout";
import { posts } from "../page";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | España Sailing`,
    description: post.excerpt,
  };
}

function ArticleContent({ slug }: { slug: string }) {
  switch (slug) {
    case "regatas-temporada-2025":
      return (
        <>
          <ProseH2>El calendario se llena de viento</ProseH2>
          <ProseP>
            La temporada 2025 promete ser una de las más activas de los últimos
            años en el panorama regatista español. Con la vuelta a la normalidad
            plena en los calendarios deportivos y una afluencia de participantes
            internacionales que no deja de crecer, los grandes eventos de la
            vela nacional se preparan para superar sus propios récords de
            participación.
          </ProseP>
          <ProseH2>Trofeo Princesa Sofía — Palma de Mallorca (Abril)</ProseH2>
          <ProseP>
            El Trofeo Princesa Sofía es la primera gran cita del año para las
            clases olímpicas en España. Celebrado en la bahía de Palma, su
            combinación de vientos de 10-20 nudos y una logística impecable lo
            convierte en el evento de pretemporada favorito de los mejores
            navegantes del mundo. En 2025 se esperan más de 800 participantes de
            70 países.
          </ProseP>
          <ProseHighlight>
            El Trofeo Princesa Sofía no solo es una regata: es el termómetro del
            nivel olímpico mundial antes de los grandes campeonatos.
          </ProseHighlight>
          <ProseH2>Copa del Rey de Vela — Palma de Mallorca (Agosto)</ProseH2>
          <ProseP>
            La Copa del Rey es, sin duda, el evento de crucero-regata más
            prestigioso de España y uno de los más importantes de Europa. Cada
            agosto, las aguas de la bahía de Palma se llenan de grandes yates de
            regata que compiten durante una semana bajo el sol mediterráneo y la
            mirada atenta del mundo náutico.
          </ProseP>
          <ProseH2>Semana de Vela de Santander (Agosto)</ProseH2>
          <ProseP>
            En el Cantábrico, la Semana de Vela de Santander aúna competición en
            clases olímpicas con un ambiente festivo que hace de la ciudad un
            epicentro náutico durante varios días. Los vientos atlánticos
            imprevisibles añaden un elemento de incertidumbre que pone a prueba
            a los mejores.
          </ProseP>
          <ProseH2>Barcelona World Race (Diciembre)</ProseH2>
          <ProseP>
            La edición 2025 de la Barcelona World Race, la regata de doble mano
            que da la vuelta al mundo sin escalas, arranca en diciembre desde el
            Port Olímpic. Una de las competiciones más duras y emotivas del
            mundo de la vela oceánica.
          </ProseP>
        </>
      );

    case "preparar-velero-verano":
      return (
        <>
          <ProseH2>El velero también tiene que prepararse</ProseH2>
          <ProseP>
            Los meses de verano concentran la mayor actividad náutica del año en
            España, y el barco acusa el uso intensivo. Una preparación rigurosa
            antes de zarpar garantiza no solo el disfrute de la travesía sino,
            sobre todo, la seguridad de la tripulación.
          </ProseP>
          <ProseH2>Revisión del casco y la obra viva</ProseH2>
          <ProseP>
            La obra viva (la parte del casco sumergida) debe estar limpia de
            incrustaciones biológicas y con la pintura antifouling en buen
            estado. Si el barco ha pasado el invierno en el agua, revisar el
            estado del timón, la quilla, los ánodos de zinc y los orificios de
            fondo es imprescindible antes de la temporada alta.
          </ProseP>
          <ProseHighlight>
            Un casco sucio puede reducir la velocidad del velero hasta en un
            20%. La limpieza no es solo estética: es rendimiento.
          </ProseHighlight>
          <ProseH2>Lista de verificación del aparejo</ProseH2>
          <ProseUl>
            <ProseLi>
              Inspección visual de obenques, estays y tensores: buscar fisuras o
              corrosión.
            </ProseLi>
            <ProseLi>
              Estado de los cabos: jarcia de labor, escotas, drizas y
              amantillos.
            </ProseLi>
            <ProseLi>
              Velas: costuras, refuerzos, velcros y enrolladores.
            </ProseLi>
            <ProseLi>
              Bloques, poleas y winches: lubricación y funcionamiento.
            </ProseLi>
            <ProseLi>
              Botavara y fijaciones: comprobar el kicker y el cunningham.
            </ProseLi>
          </ProseUl>
          <ProseH2>Motor auxiliar</ProseH2>
          <ProseP>
            El motor del velero es el elemento de seguridad en situaciones sin
            viento o en maniobras de puerto. Antes del verano: cambiar el
            aceite, revisar el filtro de combustible, el impeler de la bomba de
            agua y comprobar que el sistema de refrigeración funciona
            correctamente.
          </ProseP>
          <ProseH2>Provisiones y agua</ProseH2>
          <ProseP>
            Calcular las provisiones en función de la autonomía prevista, con un
            margen del 20%. El agua potable es el recurso más crítico: verificar
            el estado del depósito y del sistema de filtrado. Llevar siempre
            agua embotellada de reserva.
          </ProseP>
        </>
      );

    case "vela-sostenibilidad":
      return (
        <>
          <ProseH2>El mar nos da, nosotros debemos devolver</ProseH2>
          <ProseP>
            La vela es, por definición, uno de los deportes más sostenibles que
            existen: aprovecha la energía del viento sin contaminar ni consumir
            combustibles fósiles. Y sin embargo, el mundo náutico en su conjunto
            tiene una huella ambiental que merece atención: antifoulings
            tóxicos, plásticos en los fondeos, vertidos de aguas grises y la
            huella de carbono del transporte hasta los puertos.
          </ProseP>
          <ProseH2>Fondeo responsable</ProseH2>
          <ProseP>
            El ancla puede destruir praderas de posidonia oceánica, el pulmón
            verde del Mediterráneo. Fondear sobre posidonia está prohibido en
            muchas zonas de las Baleares y el litoral mediterráneo. Usar los
            campos de boyas instalados por las autoridades, o fondear sobre
            arena, es la práctica correcta.
          </ProseP>
          <ProseHighlight>
            La posidonia oceánica produce el 50% del oxígeno del Mediterráneo y
            alberga a centenares de especies. Protegerla es una responsabilidad
            de todo navegante.
          </ProseHighlight>
          <ProseH2>Gestión de residuos a bordo</ProseH2>
          <ProseUl>
            <ProseLi>
              Nunca arrojar plásticos ni basura al mar, ni siquiera lejos de la
              costa.
            </ProseLi>
            <ProseLi>
              Llevar los residuos al puerto y separarlos correctamente.
            </ProseLi>
            <ProseLi>
              Usar productos de limpieza biodegradables a bordo.
            </ProseLi>
            <ProseLi>
              Evitar el uso de antifoulings con biocidas altamente tóxicos.
            </ProseLi>
          </ProseUl>
          <ProseH2>Iniciativas que marcan el camino</ProseH2>
          <ProseP>
            Organizaciones como Ocean Cleaning, Surfrider Foundation o la red
            española de limpieza de fondos marinos organizan regularmente
            jornadas de voluntariado donde navegantes y submarinistas colaboran
            para limpiar los fondos y las playas. Participar en estas
            iniciativas es una forma tangible de devolver algo al mar.
          </ProseP>
        </>
      );

    case "aprender-a-navegar-adultos":
      return (
        <>
          <ProseH2>El mito del &ldquo;ya es tarde&rdquo;</ProseH2>
          <ProseP>
            Uno de los mayores frenos para que los adultos se inicien en la vela
            es la creencia de que, sin haber empezado de niño, el aprendizaje
            será mucho más difícil o incompleto. Esta idea es, simplemente,
            falsa. Los adultos tienen ventajas significativas sobre los niños en
            el aprendizaje de la vela: mayor capacidad de comprensión teórica,
            más paciencia y una motivación personal más consciente.
          </ProseP>
          <ProseH2>Por dónde empezar</ProseH2>
          <ProseP>
            El primer paso es contactar con una escuela náutica homologada por
            la Real Federación Española de Vela. Los cursos de iniciación para
            adultos suelen durar entre 20 y 40 horas lectivas
            (teórico-prácticas) y permiten obtener la titulación de Patrón de
            Embarcaciones de Recreo (PER), con la que ya es posible navegar de
            forma autónoma.
          </ProseP>
          <ProseHighlight>
            Aprender a navegar de adulto es uno de esos regalos que uno se hace
            a sí mismo y que dura toda la vida.
          </ProseHighlight>
          <ProseH2>Las titulaciones náuticas en España</ProseH2>
          <ProseUl>
            <ProseLi>
              <strong>Patrón de Navegación Básica (PNB):</strong> para
              navegación en aguas interiores y hasta 2 millas de la costa.
            </ProseLi>
            <ProseLi>
              <strong>Patrón de Embarcaciones de Recreo (PER):</strong> hasta 12
              millas de la costa. Es la titulación más habitual.
            </ProseLi>
            <ProseLi>
              <strong>Patrón de Costa (PC):</strong> hasta 25 millas.
            </ProseLi>
            <ProseLi>
              <strong>Capitán de Yate:</strong> navegación sin límite de
              distancia a la costa.
            </ProseLi>
          </ProseUl>
          <ProseH2>El primer verano a bordo</ProseH2>
          <ProseP>
            Muchos navegantes adultos noveles optan por hacer su primera
            experiencia real apuntándose como tripulantes en un barco con patrón
            experimentado. Esta es una excelente manera de adquirir horas de mar
            antes de navegar en solitario o con la propia familia.
          </ProseP>
        </>
      );

    case "mejores-veleros-charter-baleares":
      return (
        <>
          <ProseH2>El mercado del charter en Baleares</ProseH2>
          <ProseP>
            Las Islas Baleares concentran la mayor flota de barcos de alquiler
            de España, con miles de veleros disponibles cada temporada. La
            competencia es alta y la calidad general muy buena. Saber qué buscar
            al elegir un velero de charter puede marcar la diferencia entre unas
            vacaciones perfectas y una experiencia decepcionante.
          </ProseP>
          <ProseH2>Qué valorar al elegir un velero</ProseH2>
          <ProseUl>
            <ProseLi>
              <strong>Año de construcción:</strong> barcos de menos de 5 años
              garantizan mejor estado general.
            </ProseLi>
            <ProseLi>
              <strong>Número de cabinas y baños:</strong> adaptar el barco al
              número de tripulantes.
            </ProseLi>
            <ProseLi>
              <strong>Motor auxiliar:</strong> potencia suficiente para las
              maniobras de puerto.
            </ProseLi>
            <ProseLi>
              <strong>Instrumentación:</strong> GPS, VHF, sonda y corredera como
              mínimo.
            </ProseLi>
            <ProseLi>
              <strong>Estado del aparejo y las velas:</strong> exigir fotos
              recientes.
            </ProseLi>
          </ProseUl>
          <ProseHighlight>
            Un velero de charter bien elegido es aquel que se adapta al nivel de
            experiencia y al estilo de navegación de quienes lo van a tripular.
          </ProseHighlight>
          <ProseH2>Los modelos más populares</ProseH2>
          <ProseH3>Bavaria 37-45</ProseH3>
          <ProseP>
            Los Bavaria son los veleros de charter más frecuentes en las
            Baleares. Robustos, fáciles de maniobrar, con buen espacio interior
            y precio competitivo. El Bavaria 40 es el equilibrio perfecto entre
            comodidad y facilidad de manejo para tripulaciones no expertas.
          </ProseP>
          <ProseH3>Beneteau Oceanis 40-50</ProseH3>
          <ProseP>
            Los Oceanis de Beneteau destacan por su diseño interior cuidado y su
            comodidad en el mar. Son algo más caros que los Bavaria pero ofrecen
            más espacio de vida a bordo.
          </ProseP>
          <ProseH3>Jeanneau Sun Odyssey</ProseH3>
          <ProseP>
            Los Sun Odyssey son veleros muy marineros, con buen comportamiento
            con viento y mar, ideales para tripulaciones con algo más de
            experiencia que quieren navegar más y descansar menos.
          </ProseP>
        </>
      );

    case "travesia-atlantica-arc":
      return (
        <>
          <ProseH2>La travesía de los sueños</ProseH2>
          <ProseP>
            La Atlantic Rally for Cruisers, conocida como ARC, es sin duda la
            travesía oceánica más popular del mundo. Cada noviembre, entre 200 y
            300 veleros parten de Las Palmas de Gran Canaria con destino a
            Rodney Bay, en Santa Lucía (Caribe), cubriendo aproximadamente 2.700
            millas náuticas a través del Atlántico.
          </ProseP>
          <ProseH2>Historia de la ARC</ProseH2>
          <ProseP>
            La primera edición de la ARC se celebró en 1986, con solo 24 barcos
            participantes. Desde entonces, más de 7.000 veleros han completado
            la travesía, convirtiendo a la ARC en un fenómeno social y náutico
            único. La media de duración es de 18-20 días, aunque los veleros más
            rápidos pueden cruzar en menos de 12.
          </ProseP>
          <ProseHighlight>
            Hacer la ARC no es una competición, es una experiencia
            transformadora. La mayoría de quienes la hacen dicen que cambia su
            perspectiva de la vida para siempre.
          </ProseHighlight>
          <ProseH2>Preparación necesaria</ProseH2>
          <ProseP>
            La ARC no es solo una regata: es una expedición oceánica de casi
            tres semanas. La preparación del barco incluye revisión completa del
            aparejo, instalación de EPIRB y balsa salvavidas, provisiones para
            25 días (con margen), y sistemas de generación eléctrica autónomos
            (paneles solares, generador eólico).
          </ProseP>
          <ProseH2>La experiencia a bordo</ProseH2>
          <ProseP>
            Una vez en el Atlántico, los alisios empujan los veleros de forma
            constante y confortable. Los días se suceden entre guardias de 4
            horas, lecturas, pesca, astronomía y largas conversaciones. Muchos
            navegantes describen esta rutina oceánica como una de las
            experiencias más liberadoras y meditativas de su vida.
          </ProseP>
        </>
      );

    case "mujer-vela-espana":
      return (
        <>
          <ProseH2>Una tradición en transformación</ProseH2>
          <ProseP>
            Durante décadas, la vela fue percibida como un deporte
            predominantemente masculino. Ese paradigma ha cambiado de forma
            radical en España en los últimos veinte años. Hoy, las mujeres
            representan más del 30% de los federados en vela ligera, un
            porcentaje que no deja de crecer, y en la élite olímpica la
            presencia femenina española es absolutamente destacada.
          </ProseP>
          <ProseH2>Campeonas que marcaron la historia</ProseH2>
          <ProseP>
            La historia de la vela femenina española está llena de nombres que
            merecen ser recordados. Theresa Zabell, doble campeona olímpica en
            los Juegos de Barcelona 1992 y Atlanta 1996, fue la primera española
            en ganar dos oros olímpicos y abrió un camino que después
            recorrieron Marina Alabau, campeona olímpica de RS:X en Londres
            2012, y Támara Echegoyen, que ganó el oro en 470 femenino en los
            mismos Juegos.
          </ProseP>
          <ProseHighlight>
            Theresa Zabell no solo ganó medallas: demostró que en el mar el
            viento sopla igual para hombres y mujeres.
          </ProseHighlight>
          <ProseH2>El presente: más mujeres, más visible</ProseH2>
          <ProseP>
            Las escuelas náuticas españolas registran un incremento sostenido de
            matriculaciones femeninas. El charter, la vela de crucero y los
            clubs náuticos también reflejan esta tendencia. Las regatas
            exclusivamente femeninas, como la Copa de la Reina, han crecido en
            número de participantes y en cobertura mediática.
          </ProseP>
          <ProseH2>Retos pendientes</ProseH2>
          <ProseP>
            A pesar de los avances, las mujeres siguen estando
            infrarrepresentadas en los puestos directivos de clubs náuticos y
            federaciones, y en la vela oceánica de larga distancia la brecha
            todavía es significativa. El trabajo por delante es cultural tanto
            como deportivo.
          </ProseP>
        </>
      );

    case "veleros-electricos-futuro":
      return (
        <>
          <ProseH2>La revolución silenciosa</ProseH2>
          <ProseP>
            La propulsión eléctrica en la náutica de recreo lleva años creciendo
            de forma discreta pero constante. Los veleros, que por definición
            usan el viento como fuente principal de energía, son candidatos
            ideales para la electrificación de su motor auxiliar, el único
            componente que genera emisiones contaminantes a bordo.
          </ProseP>
          <ProseH2>Motores eléctricos auxiliares</ProseH2>
          <ProseP>
            Fabricantes como Torqeedo, ePropulsion y Oceanvolt llevan años
            perfeccionando motores eléctricos específicamente diseñados para
            veleros. La integración con paneles solares y generadores eólicos
            permite, en condiciones favorables, navegar meses sin conectar el
            barco a la red eléctrica del puerto.
          </ProseP>
          <ProseHighlight>
            Un velero con motor eléctrico y paneles solares puede recargarse
            completamente en un día de sol mediterráneo. La energía del sol para
            mover el barco del sol.
          </ProseHighlight>
          <ProseH2>El desafío de las baterías</ProseH2>
          <ProseP>
            La autonomía sigue siendo el principal reto de la propulsión
            eléctrica marina. Las baterías de litio ofrecen la mayor densidad
            energética disponible hoy, pero su coste sigue siendo elevado y el
            peso a bordo es significativo. Para veleros de crucero que motorizan
            principalmente para maniobras de puerto y fondeos, la autonomía
            actual es más que suficiente.
          </ProseP>
          <ProseH2>Veleros eléctricos de producción</ProseH2>
          <ProseP>
            Empresas como X-Yachts, Excess y Maxim Marine ya ofrecen modelos con
            propulsión eléctrica de serie o como opción destacada. La tendencia
            es clara: la próxima generación de veleros de producción integrará
            la electrificación como estándar, no como excepción.
          </ProseP>
          <ProseH2>¿Son el futuro?</ProseH2>
          <ProseP>
            Para los veleros de recreo que usan el motor principalmente en
            puerto y en calmas, la respuesta es sí. La combinación de vela para
            propulsión y eléctrico para maniobras es la más limpia, silenciosa y
            coherente con la filosofía del navegante a vela. El futuro de la
            náutica huele a mar, no a diésel.
          </ProseP>
        </>
      );

    default:
      return <ProseP>Artículo no encontrado.</ProseP>;
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map((p) => ({ label: p.title, href: `/blog/${p.slug}`, tag: p.category }));

  return (
    <>
      <Header />
      <InteriorHero
        tag={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${slug}` },
        ]}
        imageSrc="/images/horizon.png"
        imageAlt={post.title}
      />

      <ProseLayout related={related}>
        {/* Article meta */}
        <div className="flex items-center gap-3 mb-10 pb-6 border-b border-[#0a1e2e]/10">
          <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#0a1e2e]/40">
            {post.category}
          </span>
          <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
          <span className="w-1 h-1 rounded-full bg-[#0a1e2e]/20" />
          <span className="font-sans text-xs text-[#0a1e2e]/40">
            {post.readTime} de lectura
          </span>
        </div>

        <ArticleContent slug={slug} />

        <ProseDivider />

        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#0a1e2e] hover:underline mt-4"
        >
          <svg
            className="w-4 h-4 rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
          Volver al blog
        </Link>
      </ProseLayout>

      <Footer />
    </>
  );
}
