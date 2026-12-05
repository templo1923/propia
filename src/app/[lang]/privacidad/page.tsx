import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = rawLang === "en" ? "en" : "es";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-slate-300 space-y-8 bg-slate-950 min-h-screen">
      <Link href={`/${lang}`} className="text-blue-400 hover:underline text-sm inline-block">
        ← Volver al inicio
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Política de Privacidad y Tratamiento de Datos Personales</h1>
        <p className="text-sm text-slate-400">Última actualización: diciembre de 2026</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">1. Responsable del tratamiento</h2>
        <p>
          <strong>{siteConfig.brand.name}</strong> es el nombre comercial de{" "}
          <strong>{siteConfig.brand.legalName}</strong>, identificado con NIT{" "}
          <strong>{siteConfig.brand.nit}</strong>, con domicilio en{" "}
          <strong>{siteConfig.contact.address}</strong>.
        </p>
        <p>
          Correo de contacto y protección de datos:{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>
          . Teléfono: {siteConfig.contact.phone}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">2. Datos que podemos tratar</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Datos de identificación y contacto: nombre, correo electrónico, teléfono y empresa.</li>
          <li>Datos de facturación y contratación: identificación tributaria, dirección, cotizaciones y comprobantes.</li>
          <li>Datos necesarios para prestar servicios de software, automatización, integración y soporte.</li>
          <li>Datos técnicos de uso: dirección IP, navegador, registros de acceso y errores.</li>
          <li>Datos que el cliente nos entrega o que se transmiten por plataformas conectadas, cuando son necesarios para operar un servicio contratado.</li>
        </ul>
        <p>
          No solicitamos contraseñas, códigos de verificación, PIN ni datos completos de tarjetas por canales no seguros.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">3. Finalidades</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Atender solicitudes, cotizaciones y comunicaciones comerciales.</li>
          <li>Prestar, mantener y soportar los servicios contratados.</li>
          <li>Facturar, cobrar y cumplir obligaciones contables y legales.</li>
          <li>Prevenir fraudes, proteger la seguridad y diagnosticar fallos técnicos.</li>
          <li>Mejorar nuestros servicios y cumplir requerimientos de autoridades competentes.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">4. Base legal</h2>
        <p>
          Tratamos datos con fundamento en la autorización del titular, la ejecución de un contrato, el cumplimiento
          de obligaciones legales y, cuando aplica, nuestro interés legítimo. Para datos sensibles o de menores de edad
          solicitaremos autorización expresa cuando la ley lo exija.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">5. Derechos del titular</h2>
        <p>
          De acuerdo con la Ley 1581 de 2012 y sus normas reglamentarias, puedes conocer, actualizar, rectificar y
          suprimir tus datos, revocar la autorización y presentar quejas ante la Superintendencia de Industria y
          Comercio.
        </p>
        <p>
          Para ejercer tus derechos escribe a{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
            {siteConfig.contact.email}
          </a>{" "}
          indicando tu nombre, medio de contacto y la solicitud. Responderemos en los plazos legales aplicables.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">6. Conservación</h2>
        <p>
          Conservamos los datos durante la relación contractual y el tiempo necesario para cumplir obligaciones
          legales, contables, tributarias y de defensa. Cuando ya no sean necesarios, los eliminaremos o
          anonimizaremos de forma segura.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">7. Encargados y transferencias</h2>
        <p>
          Podemos usar proveedores de hosting, correo, bases de datos, pagos, analítica, mensajería y soporte. Estos
          proveedores tratan datos por cuenta nuestra o como responsables independientes según el servicio. Algunos
          pueden estar ubicados fuera de Colombia; en esos casos aplicamos las garantías y autorizaciones que exige la
          ley.
        </p>
        <p>
          Cuando un servicio se presta a través de plataformas de terceros, como Meta o WhatsApp, el tratamiento también
          se rige por las políticas de esas plataformas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">8. Seguridad</h2>
        <p>
          Aplicamos medidas razonables de seguridad administrativas, técnicas y organizativas para proteger los datos
          contra acceso no autorizado, pérdida, alteración o divulgación. Ningún sistema es infalible; si ocurre un
          incidente relevante, actuaremos conforme a la ley.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">9. Cookies</h2>
        <p>
          El sitio puede usar cookies técnicas necesarias para su funcionamiento y, si se habilitan, cookies de
          medición. Puedes configurar tu navegador para bloquearlas; algunas funciones podrían dejar de funcionar.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">10. Eliminación de datos</h2>
        <p>
          Puedes solicitar la eliminación de tus datos en la página{" "}
          <Link href={`/${lang}/eliminacion-de-datos`} className="text-blue-400 hover:underline">
            Eliminación de datos
          </Link>{" "}
          o escribiendo a {siteConfig.contact.email}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">11. Cambios</h2>
        <p>
          Podemos actualizar esta política para reflejar cambios legales u operativos. Publicaremos la versión vigente
          en esta página con su fecha de actualización.
        </p>
      </section>
    </main>
  );
}
