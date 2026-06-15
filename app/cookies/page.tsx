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
  ProseDivider,
} from "@/components/prose-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Cookies | España Sailing",
  description:
    "Política de cookies de España Sailing. Información sobre los tipos de cookies que utilizamos y cómo gestionarlas.",
}

export default function CookiesPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Legal"
        title="Política de Cookies"
        description="Información transparente sobre qué cookies utiliza España Sailing, para qué sirven y cómo puedes controlarlas."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Cookies", href: "/cookies" },
        ]}
      />
      <ProseLayout>


        <ProseH2>1. ¿Qué son las cookies?</ProseH2>
        <ProseP>
          Las cookies son pequeños archivos de texto que los sitios web almacenan en el dispositivo
          del usuario cuando este los visita. Sirven para que el sitio recuerde información sobre
          su visita, como el idioma preferido u otras configuraciones, con el fin de que la próxima
          visita sea más sencilla y el sitio resulte más útil.
        </ProseP>

        <ProseH2>2. Tipos de cookies que utilizamos</ProseH2>

        <ProseH3>2.1 Cookies estrictamente necesarias</ProseH3>
        <ProseP>
          Estas cookies son imprescindibles para el funcionamiento del sitio web y no pueden
          desactivarse en nuestros sistemas. Por lo general, solo se establecen en respuesta a
          acciones realizadas por el usuario, como recordar sus preferencias de cookies.
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>es-cookie-consent:</strong> almacena la preferencia de aceptación o rechazo
            del banner de cookies. Duración: 12 meses. Tipo: local storage.
          </ProseLi>
        </ProseUl>

        <ProseH3>2.2 Cookies analíticas</ProseH3>
        <ProseP>
          Estas cookies nos permiten contar las visitas y conocer las fuentes de tráfico para poder
          medir y mejorar el rendimiento del sitio. Toda la información que recogen es agregada
          y, por tanto, anónima.
        </ProseP>
        <ProseP>
          España Sailing utiliza Vercel Analytics para el análisis de tráfico de forma anónima y
          respetuosa con la privacidad. Vercel Analytics no establece cookies de seguimiento
          individuales ni comparte datos con terceros con fines publicitarios.
        </ProseP>

        <ProseH3>2.3 Cookies de terceros</ProseH3>
        <ProseP>
          España Sailing no instala cookies de terceros con fines publicitarios ni de retargeting.
          No hay redes sociales integradas que establezcan cookies en este sitio, excepto si el
          usuario hace clic voluntariamente en un enlace externo.
        </ProseP>

        <ProseH2>3. Cómo gestionar tus cookies</ProseH2>

        <ProseH3>3.1 A través de nuestro banner</ProseH3>
        <ProseP>
          Al acceder por primera vez a España Sailing, aparece un banner que te permite aceptar
          o rechazar las cookies no estrictamente necesarias. Puedes modificar tu elección en
          cualquier momento vaciando el almacenamiento local de tu navegador para este sitio.
        </ProseP>

        <ProseH3>3.2 A través de tu navegador</ProseH3>
        <ProseP>
          Puedes configurar tu navegador para bloquear o alertarte sobre estas cookies, aunque en
          ese caso es posible que algunas partes del sitio no funcionen correctamente. A continuación
          encontrarás instrucciones para los navegadores más comunes:
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>Google Chrome:</strong> Configuración &rarr; Privacidad y seguridad &rarr;
            Cookies y otros datos de sitios.
          </ProseLi>
          <ProseLi>
            <strong>Mozilla Firefox:</strong> Preferencias &rarr; Privacidad y seguridad.
          </ProseLi>
          <ProseLi>
            <strong>Safari:</strong> Preferencias &rarr; Privacidad.
          </ProseLi>
          <ProseLi>
            <strong>Microsoft Edge:</strong> Configuración &rarr; Privacidad, búsqueda y servicios.
          </ProseLi>
        </ProseUl>

        <ProseH2>4. Cookies y datos personales</ProseH2>
        <ProseP>
          Las cookies analíticas que utilizamos no están vinculadas a ningún dato personal
          identificable. Para más información sobre cómo tratamos tus datos personales, consulta
          nuestra{" "}
          <a href="/privacidad" className="text-[#0a1e2e] underline underline-offset-2 hover:opacity-70 transition-opacity">
            política de privacidad
          </a>
          .
        </ProseP>

        <ProseH2>5. Modificaciones de esta política</ProseH2>
        <ProseP>
          España Sailing puede actualizar esta política de cookies para reflejar cambios en el
          uso de cookies o por motivos operativos, legales o regulatorios. Cualquier cambio se
          publicará en esta página con la fecha de actualización correspondiente.
        </ProseP>

        <ProseDivider />

        <ProseH3>¿Tienes preguntas?</ProseH3>
        <ProseP>
          Si tienes alguna duda sobre nuestra política de cookies, puedes escribirnos a través del
          formulario de contacto disponible en{" "}
          <a href="/nosotros" className="text-[#0a1e2e] underline underline-offset-2 hover:opacity-70 transition-opacity">
            nuestra página Nosotros
          </a>
          .
        </ProseP>
      </ProseLayout>
      <Footer />
    </>
  )
}
