import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default async function DataDeletionPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang === "en" ? "en" : "es";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-300 space-y-8 bg-slate-950 min-h-screen">
      <Link href={`/${lang}`} className="text-blue-400 hover:underline text-sm inline-block">
        ← Volver al inicio
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Eliminación de Datos Personales</h1>
        <p className="text-sm text-slate-400">Última actualización: diciembre de 2026</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Responsable</h2>
        <p>
          <strong>{siteConfig.brand.name}</strong> es el nombre comercial de{" "}
          <strong>{siteConfig.brand.legalName}</strong>, NIT <strong>{siteConfig.brand.nit}</strong>, con domicilio en{" "}
          <strong>{siteConfig.contact.address}</strong>. Correo de privacidad:{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Cómo solicitar la eliminación</h2>
        <p>
          Envía un correo a{" "}
          <a
            href={`mailto:${siteConfig.contact.email}?subject=Eliminaci%C3%B3n%20de%20datos`}
            className="text-blue-400 hover:underline"
          >
            {siteConfig.contact.email}
          </a>{" "}
          con el asunto <strong>“Eliminación de datos”</strong> e incluye:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Tu nombre completo y documento de identidad, si aplica.</li>
          <li>El correo o teléfono asociado al servicio.</li>
          <li>El nombre del servicio o proyecto.</li>
          <li>Una descripción clara de los datos que deseas eliminar.</li>
        </ul>
        <p>
          También puedes usar el enlace de correo anterior, que abre el mensaje con el asunto ya preparado.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Verificación y respuesta</h2>
        <p>
          Podemos pedir información adicional para verificar tu identidad y evitar eliminaciones no autorizadas.
          Responderemos y gestionaremos la solicitud en los plazos legales aplicables. Si necesitas una respuesta
          urgente, indícalo en el correo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Qué se elimina</h2>
        <p>
          Eliminaremos o anonimizaremos los datos personales que no debamos conservar por obligaciones legales,
          contables, tributarias o para la defensa de reclamaciones. Los datos necesarios para cumplir esas obligaciones
          se conservarán por el tiempo legal correspondiente y luego se eliminarán.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Datos en plataformas de terceros</h2>
        <p>
          Si tus datos fueron tratados a través de una plataforma de un cliente o de un tercero, como Meta o WhatsApp,
          la eliminación puede depender de ese responsable. Podemos orientarte y, cuando corresponda, trasladar la
          solicitud al responsable.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">6. Seguridad</h2>
        <p>
          Nunca solicitamos contraseñas, tokens, códigos de verificación, PIN ni datos completos de tarjetas por este
          canal. Si recibes una solicitud de ese tipo, no respondas y repórtala a {siteConfig.contact.email}.
        </p>
      </section>
    </main>
  );
}
