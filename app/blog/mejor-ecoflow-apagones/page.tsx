import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mejor EcoFlow para apagones diarios en 2026: guía definitiva",
  description:
    "¿Cuál es el mejor EcoFlow para apagones diarios? Te explicamos qué modelo elegir según la duración de los cortes de luz y por qué los paneles solares son clave.",
  alternates: { canonical: "/blog/mejor-ecoflow-apagones/" },
};

const FAQS = [
  {
    q: "¿Qué EcoFlow es mejor para apagones de muchas horas?",
    a: "Para apagones largos y diarios, la DELTA 2 ampliada con baterías extra o la DELTA 3 son las mejores opciones, idealmente combinadas con un panel solar para recargar durante el día.",
  },
  {
    q: "¿Sirve una RIVER 2 para apagones diarios?",
    a: "La RIVER 2 sirve para mantener lo esencial (luces, móviles, router) durante apagones cortos. Si los cortes son largos o quieres mantener una nevera, conviene una DELTA 2.",
  },
];

export default function Articulo() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Mejor EcoFlow para apagones diarios en 2026",
    description:
      "Guía para elegir el EcoFlow adecuado según la duración de los apagones.",
    datePublished: "2026-05-20",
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
          { name: "Mejor EcoFlow para apagones", href: "/blog/mejor-ecoflow-apagones/" },
        ]}
      />
      <article className="mx-auto max-w-3xl px-5 py-8">
        <time className="text-sm text-marino/40">20 de mayo de 2026</time>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          Mejor EcoFlow para apagones diarios en 2026: la guía definitiva
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          El mejor EcoFlow para apagones diarios depende de cuánto duran los
          cortes. Para apagones cortos basta una RIVER 2; para mantener una
          nevera y lo esencial, la DELTA 2 es la opción ideal; para cortes muy
          largos, la DELTA 2 ampliada o la DELTA 3 con panel solar.
        </p>

        <div className="prose-eco mt-10">
          <h2>El factor que lo decide todo: cuánto dura el apagón</h2>
          <p>
            Mucha gente elige el generador equivocado porque solo mira el precio.
            El dato que de verdad importa es cuántas horas seguidas se va la luz
            en tu zona, porque eso define la capacidad que necesitas.
          </p>

          <h3>Apagones cortos (1 a 3 horas)</h3>
          <p>
            Si los cortes son breves, una RIVER 2 cubre lo esencial: mantiene el
            router, carga los móviles y enciende las luces. Es la opción más
            económica y ligera.
          </p>

          <h3>Apagones medios (4 a 8 horas)</h3>
          <p>
            Aquí la DELTA 2 es la reina. Con 1.024 Wh puede mantener una nevera
            por turnos, ventiladores y televisor. Es la opción que recomendamos
            para la mayoría de las familias que sufren apagones diarios.
          </p>

          <h3>Apagones largos o de día completo</h3>
          <p>
            Cuando los cortes duran muchas horas o todo el día, una sola carga no
            basta. Necesitas una DELTA 2 ampliada con baterías extra o una DELTA
            3, y sobre todo un panel solar para recargar durante el día. El sol
            es más fiable que el horario eléctrico.
          </p>

          <h2>Por qué el panel solar deja de ser opcional</h2>
          <p>
            Si los apagones son diarios, recargar solo con el enchufe es un
            problema: a veces la luz vuelve apenas unas horas. Un panel solar te
            da independencia real. Incluso uno pequeño estira mucho la autonomía.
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
            Calcula qué modelo necesitas exactamente
          </p>
          <Link
            href="/guia/apagones/"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-ambar px-5 py-2.5 text-sm font-semibold text-marino transition hover:bg-white"
          >
            Usar la calculadora gratuita <span aria-hidden>→</span>
          </Link>
        </div>
      </article>
    </>
  );
}
