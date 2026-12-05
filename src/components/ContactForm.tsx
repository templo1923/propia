"use client";

import type { FormEvent } from "react";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";

export default function ContactForm({ lang, dict }: { lang: string; dict: any }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const subject = encodeURIComponent(`Solicitud de proyecto - ${name || "Kiamber"}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}\n\nEnviado desde ${siteConfig.urls.domain}`
    );

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
      <div className="max-w-3xl mx-auto bg-slate-950 border border-slate-800 p-8 md:p-12 rounded-3xl space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">{dict.nav.contact}</h2>
          <p className="text-slate-400 text-sm">
            Completa el formulario y se abrirá tu correo para enviarnos la solicitud a {siteConfig.contact.email}.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-slate-300">Nombre Completo</label>
              <input
                required
                id="name"
                name="name"
                type="text"
                placeholder="Ej. Juan Pérez"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 text-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-slate-300">Correo Corporativo</label>
              <input
                required
                id="email"
                name="email"
                type="email"
                placeholder="correo@empresa.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 text-white"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-semibold text-slate-300">Mensaje o Detalle del Proyecto</label>
            <textarea
              required
              id="message"
              name="message"
              rows={4}
              placeholder="Describe brevemente tus requerimientos..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 text-white"
            />
          </div>
          <div className="flex items-start space-x-3">
            <input required type="checkbox" id="privacy" className="mt-1 w-4 h-4 rounded border-slate-800 bg-slate-900 text-blue-600 focus:ring-0" />
            <label htmlFor="privacy" className="text-xs text-slate-400">
              Acepto la{" "}
              <Link href={`/${lang}/privacidad`} className="text-blue-400 hover:underline">
                Política de Privacidad
              </Link>{" "}
              y el Tratamiento de Datos Personales.
            </label>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3.5 rounded-xl transition shadow-lg shadow-blue-600/20">
            Enviar Solicitud
          </button>
          <p className="text-[11px] text-slate-500 text-center">
            También puedes escribir a{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-400 hover:underline">
              {siteConfig.contact.email}
            </a>{" "}
            o al {siteConfig.contact.phone}.
          </p>
        </form>
      </div>
    </section>
  );
}
