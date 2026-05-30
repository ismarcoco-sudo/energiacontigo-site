import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "EcoFlow sin aranceles en 2026: qué puedes importar y cómo",
  description:
    "Muchos países eliminaron los aranceles para equipos solares y baterías. Te explicamos qué significa, qué puedes enviar sin pagar de más y cómo aprovecharlo.",
  alternates: { canonical: "/blog/ecoflow-sin-aranceles/" },
};

const FAQS = [
  {
    q: "¿Es verdad que los equipos solares no pagan aranceles?",
    a: "Varios países han eliminado o reducido los aranceles de importación para paneles solares, inversores y baterías por su utilidad ante la crisis energética. Conviene confirmar la normativa vigente del país de destino, ya que puede cambiar.",
  },
  {
    q: "¿Una estación EcoFlow cuenta como equipo solar para la exención?",
    a: "En muchos casos sí, especialmente si se envía junto con paneles solares como un sistema. Las agencias de envío especializadas conocen la clasificación correcta y pueden orientarte.",
  },
];

export default function Articulo() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "EcoFlow sin aranceles en 2026: qué puedes importar y cómo",
    datePublished: "2026-05-12",
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Blog", href: "/blog/" },
          { name: "EcoFlow sin aranceles", href: "/blog/ecoflow-sin-aranceles/" },
        ]}
      />
      <article className="mx-auto max-w-3xl px-5 py-8">
        <time className="text-sm text-marino/40">12 de mayo de 2026</time>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          EcoFlow sin aranceles en 2026: qué puedes importar y cómo
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          Ante la crisis energética, varios países han eliminado los aranceles
          para equipos de energía solar: paneles, inversores y baterías. Esto
          abarata mucho enviar una solución energética a tu familia. Te
          explicamos cómo aprovecharlo.
        </p>

        <div className="prose-eco mt-10">
          <h2>Qué significa la exención de aranceles</h2>
          <p>
            Un arancel es el impuesto que se paga al importar un producto a un
            país. Cuando un gobierno lo elimina para los equipos solares,
            significa que esos productos entran sin ese coste adicional, lo que
            puede suponer un ahorro importante en el precio final.
          </p>

          <h2>Qué equipos suelen entrar en la exención</h2>
          <ul>
            <li>Paneles solares</li>
            <li>Inversores y controladores de carga</li>
            <li>Baterías y estaciones de energía portátiles</li>
          </ul>
          <p>
            Las estaciones EcoFlow, especialmente cuando se envían junto con
            paneles solares como un sistema completo, suelen beneficiarse de
            estas condiciones favorables.
          </p>

          <h2>Cómo aprovecharlo al enviar a tu familia</h2>
          <p>
            La clave está en trabajar con una agencia de envío especializada que
            conozca la clasificación aduanera correcta. Ellos gestionan los
            trámites y se aseguran de que el equipo entre bajo las condiciones
            más favorables. En nuestra{" "}
            <Link href="/guia/enviar-a-familia/" className="font-semibold text-teal">
              guía de envío paso a paso
            </Link>{" "}
            te explicamos todo el proceso.
          </p>

          <h2>Importante: confirma siempre la normativa vigente</h2>
          <p>
            Las normas de aduana cambian. Antes de enviar, confirma con la
            agencia las condiciones actuales del país de destino. Una buena
            agencia te dará esta información actualizada antes de hacer el envío.
          </p>

          <h2>Preguntas frecuentes</h2>
        </div>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-black/5 bg-white p-5">
              <summary className="cursor-pointer list-none font-semibold text-marino">
                {f.q}
              </summary>
              <p className="mt-3 leading-relaxed text-marino/70">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-marino p-6 text-center text-white">
          <p className="font-display text-lg font-bold">
            ¿Listo para ayudar a tu familia?
          </p>
          <Link
            href="/guia/enviar-a-familia/"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-ambar px-5 py-2.5 text-sm font-semibold text-marino transition hover:bg-white"
          >
            Ver la guía de envío <span aria-hidden>→</span>
          </Link>
        </div>
      </article>
    </>
  );
}
