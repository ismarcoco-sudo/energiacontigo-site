import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Blog: guías de energía portátil y EcoFlow para casa y familia",
  description:
    "Artículos prácticos sobre generadores solares EcoFlow, apagones, aduanas y energía portátil. Información honesta para elegir bien y ayudar a tu familia.",
  alternates: { canonical: "/blog/" },
};

const POSTS = [
  {
    slug: "mejor-ecoflow-apagones",
    titulo: "Mejor EcoFlow para apagones diarios en 2026",
    excerpt:
      "Si los cortes de luz son diarios, no todos los EcoFlow sirven igual. Te explicamos cuál elegir según la duración de los apagones en tu zona.",
    fecha: "2026-05-20",
  },
  {
    slug: "ecoflow-sin-aranceles",
    titulo: "EcoFlow sin aranceles en 2026: qué puedes importar y cómo",
    excerpt:
      "Muchos países han eliminado los aranceles para equipos solares. Te explicamos qué significa esto y cómo aprovecharlo al enviar a tu familia.",
    fecha: "2026-05-12",
  },
];

export default function Blog() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Blog", href: "/blog/" }]} />
      <div className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold text-marino md:text-4xl">
          Blog de energía portátil
        </h1>
        <p className="mt-4 text-lg text-marino/70">
          Guías honestas para entender la energía portátil, elegir bien y ayudar
          a tu familia.
        </p>
        <div className="mt-10 space-y-5">
          {POSTS.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}/`}
              className="block rounded-2xl border border-black/5 bg-white p-6 transition hover:border-teal/40 hover:shadow-md"
            >
              <time className="text-xs text-marino/40">
                {new Date(p.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
              </time>
              <h2 className="mt-1 font-display text-xl font-bold text-marino">
                {p.titulo}
              </h2>
              <p className="mt-2 leading-relaxed text-marino/70">{p.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                Leer artículo <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
