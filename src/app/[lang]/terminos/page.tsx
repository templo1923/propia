import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default async function TermsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang === "en" ? "en" : "es";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-300 space-y-8 bg-slate-950 min-h-screen">
      <Link href={`/${lang}`} className="text-blue-400 hover:underline text-sm inline-block">
        ← Volver al inicio
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Términos y Condiciones del Servicio</h1>
        <p className="text-sm text-slate-400">Última actualización: diciembre de 2026</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Identidad</h2>
        <p>
          Estos términos regulan los servicios ofrecidos por <strong>{siteConfig.brand.name}</strong>, nombre
          comercial de <strong>{siteConfig.brand.legalName}</strong>, NIT{" "}
          <strong>{siteConfig.brand.nit}</strong>, con domicilio en{" "}
          <strong>{siteConfig.contact.address}</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Objeto y servicios</h2>
        <p>
          {siteConfig.brand.name} presta servicios de desarrollo de software a medida, automatización, integración de
          APIs, infraestructura cloud, soporte técnico y consultoría relacionada. El alcance, entregables, plazos y
          precio de cada proyecto se acuerdan por escrito en una cotización, propuesta o contrato.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Cotizaciones, pagos y facturación</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Los valores se expresan en la moneda indicada en la cotización y pueden variar según alcance y impuestos.</li>
          <li>Los pagos se realizan por los medios acordados. El inicio o la entrega pueden estar sujetos a anticipos.</li>
          <li>Los servicios no incluyen costos de terceros salvo que se indiquen expresamente.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Obligaciones del cliente</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Entregar información veraz, completa y oportuna para ejecutar el proyecto.</li>
          <li>Contar con autorizaciones y bases legales para los datos que comparta o procese.</li>
          <li>Usar los servicios conforme a la ley, las políticas de terceros y las instrucciones de {siteConfig.brand.name}.</li>
          <li>No solicitar ni usar los servicios para spam, fraude, suplantación o actividades prohibidas.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Propiedad intelectual</h2>
        <p>
          Salvo pacto distinto, una vez pagados los honorarios, el cliente recibe los derechos sobre el código y los
          entregables desarrollados específicamente para su proyecto. {siteConfig.brand.name} conserva la titularidad
          de sus librerías, herramientas, metodologías, componentes reutilizables y conocimiento previo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">6. Confidencialidad</h2>
        <p>
          Cada parte protegerá la información confidencial de la otra y la usará solo para ejecutar el proyecto. Esta
          obligación sobrevive a la terminación del contrato durante el tiempo legalmente aplicable.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">7. Plataformas de terceros</h2>
        <p>
          Algunos servicios se integran con plataformas como Meta, WhatsApp, proveedores cloud o pasarelas de pago.
          Dichas plataformas tienen sus propios términos, políticas y procesos de revisión. {siteConfig.brand.name} no
          garantiza la aprobación, permanencia o disponibilidad de servicios de terceros.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">8. Soporte y garantía</h2>
        <p>
          El soporte y la garantía se rigen por lo acordado en cada propuesta. Salvo pacto escrito, no cubren cambios
          de alcance, mal uso, modificaciones de terceros, fallos de plataformas externas o causas ajenas a{" "}
          {siteConfig.brand.name}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">9. Limitación de responsabilidad</h2>
        <p>
          En la medida permitida por la ley, {siteConfig.brand.name} no responde por lucro cesante, pérdida de datos,
          interrupciones de terceros o daños indirectos. La responsabilidad total se limita al valor efectivamente
          pagado por el servicio que originó el reclamo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">10. Terminación</h2>
        <p>
          Cualquiera de las partes puede terminar el servicio por incumplimiento grave, mutuo acuerdo o causas legales.
          Las obligaciones de pago, confidencialidad y propiedad intelectual que por su naturaleza deban sobrevivir
          seguirán vigentes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">11. Ley aplicable y contacto</h2>
        <p>
          Estos términos se rigen por las leyes de la República de Colombia. Para cualquier asunto relacionado, escribe
          a{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>{" "}
          o comunícate al {siteConfig.contact.phone}.
        </p>
      </section>
    </main>
  );
}
