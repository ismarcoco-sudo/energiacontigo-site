import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Cómo enviar un generador solar a tu familia: guía paso a paso 2026",
  description:
    "Guía completa para enviar un generador EcoFlow a tu familia en otro país. Cómo comprarlo, qué agencia usar, cuánto tarda y qué pasa con los aranceles.",
  alternates: { canonical: "/guia/enviar-a-familia/" },
};

const FAQS = [
  {
    q: "¿Cuánto tarda en llegar un generador EcoFlow enviado al extranjero?",
    a: "Depende de la agencia y el destino, pero lo habitual es entre 15 y 35 días. Las agencias especializadas ofrecen seguimiento del envío y gestión de aduana incluida.",
  },
  {
    q: "¿Hay que pagar aranceles por enviar un generador solar?",
    a: "Muchos países han eliminado o reducido los aranceles para equipos de energía solar y baterías por su utilidad ante los cortes de luz. Conviene confirmar la normativa vigente del país de destino antes de enviar.",
  },
  {
    q: "¿Es mejor comprarlo aquí y enviarlo, o comprarlo ya en el país de destino?",
    a: "Comprarlo donde tú estás (España o EE.UU.) suele salir bastante más barato que comprarlo en el país de destino, donde los precios pueden duplicarse. Por eso muchas familias prefieren comprarlo y enviarlo.",
  },
];

export default function EnviarFamilia() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Cómo enviar un generador solar EcoFlow a tu familia",
    step: [
      { "@type": "HowToStep", name: "Elige el modelo", text: "Selecciona el EcoFlow adecuado según las necesidades de tu familia." },
      { "@type": "HowToStep", name: "Cómpralo", text: "Adquiérelo donde estás, a precio de origen, más barato que en destino." },
      { "@type": "HowToStep", name: "Elige agencia de envío", text: "Usa una agencia especializada que gestione aduana y ofrezca seguimiento." },
      { "@type": "HowToStep", name: "Tu familia lo recibe", text: "El equipo llega a domicilio o a un punto de recogida en 15-35 días." },
    ],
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
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Guía", href: "/guia/" },
          { name: "Enviar a la familia", href: "/guia/enviar-a-familia/" },
        ]}
      />
      <article className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          Cómo enviar un generador solar a tu familia, paso a paso
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          Enviar un generador EcoFlow a tu familia es más sencillo de lo que
          parece: lo compras donde estás (más barato), lo entregas a una agencia
          especializada y ellos lo hacen llegar con la aduana gestionada. Aquí
          tienes el proceso completo.
        </p>

        <div className="mt-10 space-y-6">
          {[
            {
              n: 1,
              t: "Elige el modelo adecuado",
              d: "Piensa en lo que tu familia necesita mantener encendido. Para una nevera y lo básico, la DELTA 2 es ideal. Para apagones largos, añade un panel solar.",
              link: { href: "/productos/comparativa/", label: "Ver comparativa de modelos" },
            },
            {
              n: 2,
              t: "Cómpralo donde estás",
              d: "Comprarlo en España o EE.UU. suele costar mucho menos que comprarlo en el país de destino. El precio puede llegar a duplicarse allí, así que esta es la parte donde más ahorras.",
            },
            {
              n: 3,
              t: "Elige una agencia de envío de confianza",
              d: "Usa una agencia especializada que gestione la aduana y ofrezca número de seguimiento. Trabajamos con socios logísticos de confianza que entregan a domicilio.",
              link: { href: SITE.cubancargo, label: "Ver agencia de envío recomendada", external: true },
            },
            {
              n: 4,
              t: "Tu familia lo recibe",
              d: "Según la agencia y el destino, el equipo llega en 15 a 35 días, a domicilio o a un punto de recogida. Tu familia solo tiene que presentar su documento de identidad.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="flex gap-5 rounded-2xl border border-black/5 bg-white p-6"
            >
              <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-teal font-display text-lg font-bold text-white">
                {s.n}
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-marino">
                  {s.t}
                </h2>
                <p className="mt-2 leading-relaxed text-marino/70">{s.d}</p>
                {s.link && (
                  <a
                    href={s.link.href}
                    {...(s.link.external
                      ? { target: "_blank", rel: "nofollow noopener" }
                      : {})}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition hover:text-teal-dark"
                  >
                    {s.link.label} <span aria-hidden>→</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border-2 border-dashed border-marino/15 bg-crema p-6">
          <h2 className="font-display text-xl font-bold text-marino">
            How to send an EcoFlow to your family abroad
          </h2>
          <p className="mt-2 leading-relaxed text-marino/70">
            Buy the EcoFlow where you live — prices are far lower than in the
            destination country. Then use a specialized shipping agency that
            handles customs and offers tracking. Delivery usually takes 15 to 35
            days, door to door. It is one of the most useful gifts you can send
            to a family dealing with daily blackouts.
          </p>
        </div>

        <div className="prose-eco mt-12">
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

        <div className="mt-10 text-center">
          <Link
            href="/productos/"
            className="inline-flex items-center gap-2 rounded-xl bg-ambar px-6 py-3.5 font-semibold text-marino transition hover:bg-ambar-dark hover:text-white"
          >
            Ver generadores recomendados <span aria-hidden>→</span>
          </Link>
        </div>
      </article>
    </>
  );
}
