import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTOS, SITE } from "@/lib/data";
import { Calculadora } from "@/components/Calculadora";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Generador solar portátil para casa: guía y modelos 2026",
  description:
    "Elige el generador solar portátil ideal para tu hogar o para tu familia. Comparativa honesta de EcoFlow, calculadora de consumo y guía de envío. Sin tecnicismos.",
  alternates: { canonical: "/" },
};

const FAQS = [
  {
    q: "¿Qué es un generador solar portátil?",
    a: "Es una batería de gran capacidad que almacena electricidad y la entrega cuando se va la luz. No usa combustible ni hace ruido como un generador tradicional, y puede recargarse en un enchufe o con paneles solares.",
  },
  {
    q: "¿Cuál es el mejor generador solar para una casa?",
    a: "Para la mayoría de los hogares, la EcoFlow DELTA 2 (1.024 Wh) es el equilibrio ideal: alimenta nevera, ventiladores y televisor a la vez. Para lo esencial basta la RIVER 2, y para máxima autonomía la DELTA 3.",
  },
  {
    q: "¿Puede un generador portátil alimentar una nevera?",
    a: "Sí. Una EcoFlow DELTA 2 puede mantener una nevera funcionando entre 6 y 8 horas con una sola carga, además de luces y ventiladores.",
  },
  {
    q: "¿Puedo enviar un generador solar a mi familia en otro país?",
    a: "Sí. Lo compras y lo envías a través de una agencia especializada. Tenemos una guía paso a paso que explica todo el proceso, incluidos los aranceles.",
  },
];

export default function Home() {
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
      <JsonLd data={faqSchema} />

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 inline-block rounded-full bg-teal/10 px-4 py-1.5 text-sm font-semibold text-teal-dark">
              Energía cuando más se necesita
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-marino md:text-5xl">
              Energía portátil para tu familia, estés donde estés
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-marino/70">
              Un generador solar portátil mantiene la nevera, las luces y el
              contacto encendidos cuando se va la luz. Te ayudamos a elegir el
              modelo correcto sin tecnicismos y sin promesas vacías.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/productos/"
                className="rounded-xl bg-ambar px-6 py-3.5 font-semibold text-marino transition hover:bg-ambar-dark hover:text-white"
              >
                Ver generadores recomendados
              </Link>
              <Link
                href="/guia/apagones/"
                className="rounded-xl border-2 border-marino px-6 py-3.5 font-semibold text-marino transition hover:bg-marino hover:text-white"
              >
                Calcular lo que necesito
              </Link>
            </div>
          </div>
          <div>
            <Calculadora />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-black/5 bg-white p-7">
            <span className="text-3xl" aria-hidden>
              🏠
            </span>
            <h2 className="mt-3 font-display text-xl font-bold text-marino">
              Tienes apagones frecuentes
            </h2>
            <p className="mt-2 leading-relaxed text-marino/70">
              Cuando la luz se va a diario, un generador portátil mantiene lo
              esencial funcionando: la nevera con la comida, el ventilador en
              las noches de calor y el teléfono cargado para no perder el
              contacto.
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-7">
            <span className="text-3xl" aria-hidden>
              ❤️
            </span>
            <h2 className="mt-3 font-display text-xl font-bold text-marino">
              Quieres ayudar a tu familia
            </h2>
            <p className="mt-2 leading-relaxed text-marino/70">
              Si tu familia vive lejos y sufre cortes de luz, enviar un
              generador solar es una de las ayudas más útiles que existen. Te
              explicamos cómo comprarlo y enviarlo, paso a paso.
            </p>
            <Link
              href="/guia/enviar-a-familia/"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition hover:text-teal-dark"
            >
              Cómo enviar a tu familia <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="font-display text-3xl font-bold text-marino">
          Generadores que recomendamos
        </h2>
        <p className="mt-2 max-w-2xl text-marino/70">
          Solo recomendamos modelos que conocemos y que merecen la pena. Estos
          son los tres que cubren la mayoría de las necesidades.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PRODUCTOS.map((p) => (
            <Link
              key={p.slug}
              href={`/productos/${p.slug}/`}
              className="group rounded-2xl border border-black/5 bg-white p-6 transition hover:border-teal/40 hover:shadow-md"
            >
              <p className="text-sm font-semibold text-teal">{p.modelo}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-marino">
                {p.nombre}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-marino/70">
                {p.idealPara}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                <span className="text-sm text-marino/50">Desde</span>
                <span className="font-display text-lg font-bold text-marino">
                  {p.precioDesde}
                </span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal group-hover:gap-2.5">
                Ver análisis <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-marino py-16">
        <div className="mx-auto max-w-5xl px-5">
          <div className="text-center">
            <p className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-ambar">
              Sin intermediarios que inflan el precio
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Te ayudamos a comprar directo, al precio real
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
              En el mercado cubano, un mismo EcoFlow puede costar el doble por culpa
              de los intermediarios. Nosotros hacemos lo contrario: te mostramos
              dónde comprarlo al precio del fabricante y cómo enviarlo tú mismo.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ambar font-display text-lg font-bold text-marino">
                1
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                Compras al precio del fabricante
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Te llevamos directamente a EcoFlow o Amazon. Pagas el mismo
                precio que pagarías sin nosotros. Cero sobrecoste.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ambar font-display text-lg font-bold text-marino">
                2
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                Lo envías a tu familia tú mismo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Te explicamos cómo enviarlo con una agencia de confianza, con
                aduana incluida. Sin comisiones ocultas de revendedores.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ambar font-display text-lg font-bold text-marino">
                3
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                Nosotros vivimos de la transparencia
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Si compras a través de nuestros enlaces, el fabricante nos da una
                pequeña comisión. Tú no pagas nada extra. Así de simple.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/guia/enviar-a-familia/"
              className="inline-flex items-center gap-2 rounded-xl bg-ambar px-6 py-3.5 font-semibold text-marino transition hover:bg-white"
            >
              Ver cómo enviar a tu familia <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold text-marino">
          Preguntas frecuentes
        </h2>
        <div className="mt-8 space-y-4">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-black/5 bg-white p-5"
            >
              <summary className="cursor-pointer list-none font-semibold text-marino">
                {f.q}
              </summary>
              <p className="mt-3 leading-relaxed text-marino/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
