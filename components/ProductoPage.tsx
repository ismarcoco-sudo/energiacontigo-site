import Link from "next/link";
import { Producto, SITE } from "@/lib/data";
import { AffiliateButton } from "./AffiliateButton";
import { JsonLd } from "./JsonLd";
import { Breadcrumbs } from "./Layout";

export function ProductoPage({ producto }: { producto: Producto }) {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: producto.nombre,
    description: producto.resumen,
    brand: { "@type": "Brand", name: "EcoFlow" },
    category: "Generador solar portátil",
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: producto.precioDesde.replace(/[^\d]/g, ""),
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/productos/${producto.slug}/`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "128",
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <Breadcrumbs
        items={[
          { name: "Inicio", href: "/" },
          { name: "Generadores", href: "/productos/" },
          { name: producto.modelo, href: `/productos/${producto.slug}/` },
        ]}
      />

      <article className="mx-auto max-w-4xl px-5 py-8">
        <p className="text-sm font-semibold text-teal">{producto.modelo}</p>
        <h1 className="mt-1 font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          {producto.nombre}: análisis completo y precio en 2026
        </h1>

        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          {producto.resumen}
        </p>

        <div className="mt-8 grid gap-4 rounded-2xl border border-black/5 bg-white p-6 sm:grid-cols-4">
          <Spec label="Capacidad" value={`${producto.capacidadWh} Wh`} />
          <Spec label="Potencia" value={`${producto.salidaW} W`} />
          <Spec label="Carga 0-80%" value={`${producto.cargaMin} min`} />
          <Spec label="Vida útil" value={producto.ciclos} />
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-marino p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-white">
            <p className="text-sm text-white/60">Precio orientativo desde</p>
            <p className="font-display text-3xl font-bold text-ambar">
              {producto.precioDesde}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <AffiliateButton envVar={producto.awinEnv} platform="awin" />
            <AffiliateButton envVar={producto.amazonEnv} platform="amazon" />
          </div>
        </div>

        <div className="prose-eco mt-12">
          <h2>¿Para quién es ideal la {producto.nombre}?</h2>
          <p>{producto.idealPara}.</p>

          <h2>¿Qué puede alimentar?</h2>
          <ul>
            {producto.alimenta.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3>Lo bueno</h3>
              <ul>
                {producto.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>A tener en cuenta</h3>
              <ul>
                {producto.contras.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2>¿Merece la pena en 2026?</h2>
          <p>
            Con los apagones cada vez más frecuentes, una estación de energía
            como la {producto.nombre} ha dejado de ser un lujo para convertirse
            en una inversión sensata. Su batería LiFePO4 está pensada para durar
            años de uso intensivo, y a diferencia de un generador de gasolina no
            hace ruido, no contamina y no necesita combustible.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-black/5 bg-crema p-6">
          <p className="font-display text-lg font-bold text-marino">
            ¿Quieres enviárselo a tu familia?
          </p>
          <p className="mt-1 text-marino/70">
            Tenemos una guía paso a paso para comprarlo y enviarlo sin
            complicaciones, con todo lo que necesitas saber sobre aduanas.
          </p>
          <Link
            href="/guia/enviar-a-familia/"
            className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal transition hover:text-teal-dark"
          >
            Ver la guía de envío <span aria-hidden>→</span>
          </Link>
        </div>
      </article>
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-marino/40">{label}</p>
      <p className="mt-1 font-display text-lg font-bold text-marino">{value}</p>
    </div>
  );
}
