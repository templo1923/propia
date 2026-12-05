import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default async function RefundsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang === "en" ? "en" : "es";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-300 space-y-8 bg-slate-950 min-h-screen">
      <Link href={`/${lang}`} className="text-blue-400 hover:underline text-sm inline-block">
        ← Volver al inicio
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Política de Reembolsos y Cancelaciones</h1>
        <p className="text-sm text-slate-400">Última actualización: diciembre de 2026</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Identidad</h2>
        <p>
          Esta política aplica a los servicios de <strong>{siteConfig.brand.name}</strong>, nombre comercial de{" "}
          <strong>{siteConfig.brand.legalName}</strong>, NIT <strong>{siteConfig.brand.nit}</strong>, con domicilio en{" "}
          <strong>{siteConfig.contact.address}</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Servicios digitales</h2>
        <p>
          Los servicios son intangibles y se prestan de forma digital. Al tratarse de trabajo profesional y desarrollo
          a medida, los reembolsos se evalúan según el avance real del proyecto y lo pactado en la propuesta.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Regla general</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Si el servicio no ha iniciado y el cliente cancela antes de que comencemos, se devuelve el valor pagado menos costos de terceros no reembolsables.</li>
          <li>Si el servicio ya inició, se devuelve la parte no ejecutada, descontando horas, licencias y costos ya comprometidos.</li>
          <li>Los anticipos que financian trabajo ya realizado o costos de terceros no son reembolsables.</li>
          <li>No hay reembolso por servicios ya entregados y aceptados, salvo falla comprobable imputable a {siteConfig.brand.name}.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Cómo solicitar un reembolso</h2>
        <p>
          Escribe a{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>{" "}
          con el asunto “Solicitud de reembolso”, indicando el proyecto, el pago y el motivo. Responderemos en un plazo
          razonable y solicitaremos la información necesaria para verificar el caso.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Derechos legales</h2>
        <p>
          Esta política no limita los derechos que la ley colombiana reconozca al consumidor. Si existe un conflicto,
          puedes acudir a la autoridad competente.
        </p>
      </section>
    </main>
  );
}
