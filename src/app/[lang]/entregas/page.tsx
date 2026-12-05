import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default async function DeliveryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang === "en" ? "en" : "es";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-300 space-y-8 bg-slate-950 min-h-screen">
      <Link href={`/${lang}`} className="text-blue-400 hover:underline text-sm inline-block">
        ← Volver al inicio
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Política de Entrega de Servicios Digitales</h1>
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
        <h2 className="text-xl font-semibold text-white">2. Naturaleza digital</h2>
        <p>
          Todos los servicios se entregan de forma digital: código fuente, repositorios, documentación, accesos,
          configuraciones, informes y sesiones de capacitación. No hay envíos físicos.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Plazos y forma de entrega</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Los plazos se acuerdan en la propuesta o contrato y pueden depender de la información que entregue el cliente.</li>
          <li>La entrega se realiza por correo electrónico, repositorio, panel de control o el medio acordado.</li>
          <li>Si hay pagos pendientes, la entrega final puede quedar sujeta a su confirmación.</li>
          <li>El cliente debe revisar y reportar observaciones dentro del plazo pactado.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Recepción y aceptación</h2>
        <p>
          La entrega se considera recibida cuando el cliente accede a los entregables o confirma su recepción. Las
          observaciones se atienden según el alcance y la garantía acordados.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Contacto</h2>
        <p>
          Para consultas sobre entregas escribe a{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>{" "}
          o comunícate al {siteConfig.contact.phone}.
        </p>
      </section>
    </main>
  );
}
