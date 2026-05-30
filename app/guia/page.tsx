import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Qué generador solar comprar para casa: guía sin tecnicismos 2026",
  description:
    "Guía clara para elegir un generador solar portátil: qué es, cómo calcular lo que necesitas, qué modelos existen y cómo se carga. Sin tecnicismos y al grano.",
  alternates: { canonical: "/guia/" },
};

const FAQS = [
  {
    q: "¿Qué significa Wh en un generador solar?",
    a: "Wh (vatios-hora) es la capacidad: cuánta energía cabe dentro de la batería. Cuanto mayor es el número, más tiempo puede alimentar tus aparatos. Es el dato más importante a la hora de elegir.",
  },
  {
    q: "¿Necesito paneles solares con mi generador?",
    a: "No son obligatorios, pero son muy recomendables si los apagones son largos. El generador se carga en el enchufe cuando hay luz, pero si los cortes duran días, los paneles solares te permiten recargarlo con el sol.",
  },
  {
    q: "¿Un generador solar hace ruido como uno de gasolina?",
    a: "No. Las estaciones de energía portátiles como EcoFlow son silenciosas, no emiten humos y se pueden usar dentro de casa sin ningún riesgo, a diferencia de los generadores de combustible.",
  },
];

export default function Guia() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Cómo elegir un generador solar portátil para casa",
    step: [
      { "@type": "HowToStep", name: "Calcula tu consumo", text: "Suma los vatios de los aparatos que quieres mantener encendidos." },
      { "@type": "HowToStep", name: "Define las horas", text: "Decide cuántas horas de autonomía necesitas durante un apagón." },
      { "@type": "HowToStep", name: "Elige la capacidad", text: "Multiplica vatios por horas para saber cuántos Wh necesitas." },
      { "@type": "HowToStep", name: "Selecciona el modelo", text: "Elige el EcoFlow cuya capacidad cubra tu cálculo con margen." },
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
        ]}
      />
      <article className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          Qué generador solar comprar para casa: la guía sin tecnicismos
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          Elegir un generador solar es sencillo si entiendes tres cosas: cuánta
          energía consumes, cuántas horas la necesitas y qué capacidad tiene
          cada modelo. Te lo explicamos en 5 minutos.
        </p>

        <div className="prose-eco mt-10">
          <h2>1. Qué es realmente un generador solar portátil</h2>
          <p>
            Aunque muchos los llaman "generadores", las estaciones de energía
            como EcoFlow no generan electricidad por sí solas. Son baterías
            grandes que almacenan energía y la entregan cuando no hay luz.
            Piensa en ellas como un tanque: si no lo llenas antes, no hay nada
            que sacar.
          </p>
          <p>
            Se cargan enchufándolas a la corriente cuando hay luz, o con paneles
            solares. Cuando se va la luz, alimentan tus aparatos sin ruido, sin
            humos y sin combustible.
          </p>

          <h2>2. Cómo calcular lo que necesitas</h2>
          <p>
            El cálculo es simple: suma los vatios (W) de los aparatos que quieres
            mantener encendidos y multiplícalos por las horas que durará el
            apagón. El resultado, en vatios-hora (Wh), es la capacidad que
            necesitas.
          </p>
          <p>
            Por ejemplo: una nevera (150 W) + ventilador (60 W) + luces (50 W)
            durante 6 horas = 1.560 Wh. Para eso necesitarías una DELTA 2
            ampliada o gestionar el uso por turnos.
          </p>
          <p>
            <Link href="/guia/apagones/" className="font-semibold text-teal">
              Usa nuestra calculadora gratuita
            </Link>{" "}
            para hacerlo automáticamente.
          </p>

          <h2>3. Qué modelos existen y cuál elegir</h2>
          <ul>
            <li>
              RIVER 2 (256 Wh) — para lo esencial: luces, móviles y router.
            </li>
            <li>
              DELTA 2 (1.024 Wh) — la más recomendada: alimenta nevera y más.
            </li>
            <li>
              DELTA 3 (1.024 Wh) — la última generación, carga ultrarrápida.
            </li>
          </ul>
          <p>
            <Link href="/productos/comparativa/" className="font-semibold text-teal">
              Compara los tres modelos lado a lado
            </Link>
            .
          </p>

          <h2>4. El error más común: olvidar los paneles solares</h2>
          <p>
            Si los apagones en tu zona son largos o diarios, un generador sin
            paneles solares se queda corto. Cuando vuelve la luz solo unas horas,
            no siempre da tiempo a recargarlo del todo. El sol es más fiable que
            el horario eléctrico. Un panel solar, aunque sea pequeño, marca la
            diferencia.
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
      </article>
    </>
  );
}
