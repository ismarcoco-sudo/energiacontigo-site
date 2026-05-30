import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTOS, SITE } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Comprar EcoFlow en España: generadores recomendados 2026",
  description:
    "Catálogo de generadores solares EcoFlow recomendados para casa y para enviar a la familia. RIVER 2, DELTA 2 y DELTA 3 comparados, con precios orientativos.",
  alternates: { canonical: "/productos/" },
};

export default function Catalogo() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRODUCTOS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.nombre,
      url: `${SITE.url}/productos/${p.slug}/`,
    })),
  };

  return (
    <>
      <JsonLd data={listSchema} />
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Generadores", href: "/productos/" },
        ]}
      />
      <div className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold text-marino md:text-4xl">
          Generadores EcoFlow recomendados para 2026
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-marino/70">
          Estos son los tres modelos que cubren la mayoría de las necesidades,
          del más básico al más completo. Cada uno tiene su análisis detallado
          con precio orientativo, pros y contras.
        </p>

        <div className="mt-10 space-y-5">
          {PRODUCTOS.map((p) => (
            <div
              key={p.slug}
              className="grid gap-5 rounded-2xl border border-black/5 bg-white p-6 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-teal">{p.modelo}</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-marino">
                  {p.nombre}
                </h2>
                <p className="mt-2 text-marino/70">{p.idealPara}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-marino/60">
                  <span>⚡ {p.capacidadWh} Wh</span>
                  <span>🔌 {p.salidaW} W</span>
                  <span>⏱ Carga {p.cargaMin} min</span>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <div className="md:text-right">
                  <p className="text-xs text-marino/40">Desde</p>
                  <p className="font-display text-2xl font-bold text-marino">
                    {p.precioDesde}
                  </p>
                </div>
                <Link
                  href={`/productos/${p.slug}/`}
                  className="rounded-lg bg-ambar px-5 py-2.5 text-sm font-semibold text-marino transition hover:bg-ambar-dark hover:text-white"
                >
                  Ver análisis completo
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-marino p-7 text-center text-white">
          <p className="font-display text-xl font-bold">
            ¿No sabes cuál elegir?
          </p>
          <p className="mt-2 text-white/70">
            Usa nuestra calculadora gratuita o compara los tres modelos lado a
            lado.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/guia/apagones/"
              className="rounded-lg bg-ambar px-5 py-2.5 text-sm font-semibold text-marino transition hover:bg-white"
            >
              Calcular lo que necesito
            </Link>
            <Link
              href="/productos/comparativa/"
              className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Comparar los tres
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
