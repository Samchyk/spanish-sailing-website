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
  title: "Política de Privacidad | España Sailing",
  description:
    "Política de privacidad de España Sailing. Información sobre cómo tratamos tus datos personales.",
}

export default function PrivacidadPage() {
  return (
    <>
      <Header />
      <InteriorHero
        tag="Legal"
        title="Política de Privacidad"
        description="En España Sailing respetamos tu privacidad y nos comprometemos a proteger tus datos personales conforme al RGPD."
        breadcrumb={[
          { label: "Inicio", href: "/" },
          { label: "Privacidad", href: "/privacidad" },
        ]}
      />
      <ProseLayout>

        <ProseH2>1. Responsable del tratamiento</ProseH2>
        <ProseP>
          El responsable del tratamiento de los datos personales recogidos a través de este sitio
          web es España Sailing, con domicilio en España. Puedes contactar con nosotros a través del
          formulario disponible en la página{" "}
          <a href="/nosotros" className="text-[#0a1e2e] underline underline-offset-2 hover:opacity-70 transition-opacity">
            Nosotros
          </a>
          .
        </ProseP>

        <ProseH2>2. Datos que recopilamos</ProseH2>
        <ProseP>
          España Sailing únicamente recopila datos personales cuando el usuario los facilita
          voluntariamente, concretamente a través del formulario de contacto. Los datos recogidos
          son los siguientes:
        </ProseP>
        <ProseUl>
          <ProseLi>Nombre y apellidos</ProseLi>
          <ProseLi>Dirección de correo electrónico</ProseLi>
          <ProseLi>Asunto y contenido del mensaje enviado</ProseLi>
        </ProseUl>
        <ProseP>
          No recopilamos datos especialmente sensibles, datos bancarios ni información de menores
          de edad de forma deliberada.
        </ProseP>

        <ProseH2>3. Finalidad del tratamiento</ProseH2>
        <ProseP>
          Los datos personales facilitados a través del formulario de contacto se utilizan
          exclusivamente para:
        </ProseP>
        <ProseUl>
          <ProseLi>Responder a las consultas o solicitudes enviadas por el usuario.</ProseLi>
          <ProseLi>
            Gestionar posibles colaboraciones editoriales cuando el usuario las solicita
            expresamente.
          </ProseLi>
        </ProseUl>
        <ProseP>
          No utilizamos los datos para enviar comunicaciones comerciales ni los cedemos a terceros
          con fines de marketing.
        </ProseP>

        <ProseH2>4. Base jurídica</ProseH2>
        <ProseP>
          El tratamiento de los datos se basa en el consentimiento del usuario, prestado de forma
          libre e inequívoca al enviar el formulario de contacto, de conformidad con el artículo 6.1.a)
          del Reglamento (UE) 2016/679 (RGPD).
        </ProseP>

        <ProseH2>5. Conservación de los datos</ProseH2>
        <ProseP>
          Los datos personales se conservan durante el tiempo estrictamente necesario para gestionar
          la solicitud del usuario y, en todo caso, durante el plazo máximo de 12 meses a partir de
          la recepción del mensaje, salvo que exista una relación de colaboración activa que justifique
          una conservación más prolongada.
        </ProseP>

        <ProseH2>6. Derechos del usuario</ProseH2>
        <ProseP>
          De acuerdo con el RGPD y la Ley Orgánica 3/2018 (LOPDGDD), el usuario tiene derecho a:
        </ProseP>
        <ProseUl>
          <ProseLi>
            <strong>Acceso:</strong> conocer qué datos personales suyos son tratados.
          </ProseLi>
          <ProseLi>
            <strong>Rectificación:</strong> corregir datos inexactos o incompletos.
          </ProseLi>
          <ProseLi>
            <strong>Supresión:</strong> solicitar la eliminación de sus datos.
          </ProseLi>
          <ProseLi>
            <strong>Oposición:</strong> oponerse al tratamiento de sus datos.
          </ProseLi>
          <ProseLi>
            <strong>Portabilidad:</strong> recibir sus datos en un formato estructurado y de uso
            común.
          </ProseLi>
          <ProseLi>
            <strong>Limitación:</strong> solicitar que se restrinja el tratamiento de sus datos.
          </ProseLi>
        </ProseUl>
        <ProseP>
          Para ejercer cualquiera de estos derechos, puedes contactarnos a través del formulario de
          la página Nosotros. También puedes presentar una reclamación ante la Agencia Española de
          Protección de Datos (AEPD) en{" "}
          <a
            href="https://www.aepd.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0a1e2e] underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            www.aepd.es
          </a>
          .
        </ProseP>

        <ProseH2>7. Medidas de seguridad</ProseH2>
        <ProseP>
          España Sailing ha adoptado las medidas técnicas y organizativas necesarias para garantizar
          la seguridad e integridad de los datos personales y evitar su pérdida, alteración y/o acceso
          por parte de terceros no autorizados, de conformidad con lo establecido en el RGPD.
        </ProseP>

        <ProseH2>8. Cookies</ProseH2>
        <ProseP>
          Este sitio web utiliza cookies. Para más información, consulta nuestra{" "}
          <a href="/cookies" className="text-[#0a1e2e] underline underline-offset-2 hover:opacity-70 transition-opacity">
            política de cookies
          </a>
          .
        </ProseP>

        <ProseH2>9. Modificaciones</ProseH2>
        <ProseP>
          España Sailing se reserva el derecho de modificar la presente política de privacidad para
          adaptarla a novedades legislativas o jurisprudenciales. En tales casos, se anunciará en
          esta página el cambio realizado con antelación suficiente a su entrada en vigor.
        </ProseP>

        <ProseDivider />

        <ProseH3>Contacto</ProseH3>
        <ProseP>
          Si tienes cualquier duda sobre esta política de privacidad, puedes escribirnos a través
          del formulario de contacto disponible en{" "}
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
