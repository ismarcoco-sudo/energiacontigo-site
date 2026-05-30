import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTOS } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Mejor EcoFlow para casa 2026: comparativa RIVER 2 vs DELTA 2 vs DELTA 3",
  description:
    "Comparativa honesta de los EcoFlow para el hogar en 2026. RIVER 2, DELTA 2 y DELTA 3 lado a lado: capacidad, precio y para quién es cada uno. Te decimos cuál elegir.",
  alternates: { canonical: "/productos/comparativa/" },
};

const FAQS = [
  {
    q: "¿Cuál es el mejor EcoFlow para una casa en 2026?",
    a: "Para la mayoría de los hogares, la EcoFlow DELTA 2 es la mejor opción: con 1.024 Wh y 1.800 W de salida alimenta nevera, ventiladores y televisor a la vez, a un precio equilibrado. Si solo necesitas lo esencial, la RIVER 2 es suficiente; si quieres lo último y máxima vida útil, la DELTA 3.",
  },
  {
    q: "¿Qué diferencia hay entre la EcoFlow DELTA 2 y la DELTA 3?",
    a: "Ambas tienen 1.024 Wh de capacidad. La DELTA 3 es más reciente: carga más rápido (menos de una hora), tiene más ciclos de vida (4.000 frente a 3.000) y mejor app. La DELTA 2 sigue siendo excelente y suele ser más económica.",
  },
  {
    q: "¿Vale la pena la RIVER 2 o mejor invertir en una DELTA?",
    a: "La RIVER 2 vale la pena si tu objetivo es mantener lo básico durante apagones cortos: luces, móviles y router. Si necesitas mantener una nevera o usar el equipo durante apagones largos, conviene invertir en una DELTA 2.",
  },
];

export default function Comparativa() {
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
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Generadores", href: "/productos/" },
          { name: "Comparativa", href: "/productos/comparativa/" },
        ]}
      />
      <div className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold text-marino md:text-4xl">
          Mejor EcoFlow para casa en 2026: comparativa completa
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          Respuesta rápida: la <strong>EcoFlow DELTA 2</strong> es la mejor opción
          para la mayoría de hogares por su equilibrio entre precio y capacidad.
          La <strong>RIVER 2</strong> es ideal para lo esencial y la{" "}
          <strong>DELTA 3</strong> para quien quiere la última generación.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-marino/10">
                <th className="p-3 text-left font-semibold text-marino/50">
                  Característica
                </th>
                {PRODUCTOS.map((p) => (
                  <th
                    key={p.slug}
                    className="p-3 text-left font-display text-base font-bold text-marino"
                  >
                    {p.modelo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-marino/80">
              <Row label="Capacidad" values={PRODUCTOS.map((p) => `${p.capacidadWh} Wh`)} />
              <Row label="Potencia" values={PRODUCTOS.map((p) => `${p.salidaW} W`)} />
              <Row label="Carga 0-80%" values={PRODUCTOS.map((p) => `${p.cargaMin} min`)} />
              <Row label="Vida útil" values={PRODUCTOS.map((p) => p.ciclos)} />
              <Row label="Precio desde" values={PRODUCTOS.map((p) => p.precioDesde)} />
              <Row label="Ideal para" values={PRODUCTOS.map((p) => p.idealPara)} />
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PRODUCTOS.map((p) => (
            <Link
              key={p.slug}
              href={`/productos/${p.slug}/`}
              className="rounded-xl border border-black/5 bg-white p-5 transition hover:border-teal/40 hover:shadow-md"
            >
              <p className="font-display text-lg font-bold text-marino">
                {p.nombre}
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                Ver análisis <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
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
      </div>
    </>
  );
}

function Row({ label, values }: { label: string; values: string[] }) {
  return (
    <tr className="border-b border-black/5">
      <td className="p-3 font-medium text-marino/50">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="p-3">
          {v}
        </td>
      ))}
    </tr>
  );
}
