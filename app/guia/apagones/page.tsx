import type { Metadata } from "next";
import { Calculadora } from "@/components/Calculadora";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Cuánta energía necesitas en un apagón: calculadora gratuita 2026",
  description:
    "Calcula gratis cuánta energía necesitas durante un apagón según tus electrodomésticos. Descubre qué EcoFlow te conviene y cuánto consume una nevera o un ventilador.",
  alternates: { canonical: "/guia/apagones/" },
};

const FAQS = [
  {
    q: "¿Cuánto consume una nevera durante un apagón?",
    a: "Una nevera doméstica consume entre 100 y 200 W mientras funciona, pero no está encendida todo el tiempo: enciende y apaga por ciclos. En la práctica, una EcoFlow DELTA 2 puede mantener una nevera entre 6 y 8 horas.",
  },
  {
    q: "¿Cuánta batería necesito para pasar un apagón de toda la noche?",
    a: "Para mantener lo esencial (nevera por turnos, ventilador, luces y móviles) durante una noche de unas 8-10 horas, necesitas alrededor de 1.000 Wh, que es la capacidad de una EcoFlow DELTA 2.",
  },
  {
    q: "¿Cuánto dura una batería solar en un apagón?",
    a: "Depende de su capacidad (Wh) y de lo que conectes. La calculadora de esta página te lo dice exactamente según tus aparatos y las horas que necesites.",
  },
];

export default function Apagones() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Cómo calcular la energía que necesitas en un apagón",
    step: [
      { "@type": "HowToStep", name: "Selecciona tus aparatos", text: "Marca los electrodomésticos que quieres mantener encendidos." },
      { "@type": "HowToStep", name: "Indica las horas", text: "Ajusta cuántas horas dura normalmente el apagón." },
      { "@type": "HowToStep", name: "Lee el resultado", text: "La calculadora te muestra los Wh necesarios y el modelo recomendado." },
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
          { name: "Calculadora de apagones", href: "/guia/apagones/" },
        ]}
      />
      <div className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold leading-tight text-marino md:text-4xl">
          ¿Cuánta energía necesitas durante un apagón?
        </h1>
        <p className="mt-5 rounded-xl bg-teal/5 p-5 text-lg leading-relaxed text-marino">
          Marca los aparatos que quieres mantener encendidos y las horas de
          apagón. La calculadora te dirá al instante cuántos Wh necesitas y qué
          generador EcoFlow te conviene. Gratis y sin registro.
        </p>

        <div className="mt-8">
          <Calculadora />
        </div>

        <div className="prose-eco mt-12">
          <h2>Cuánto consume cada aparato común</h2>
          <p>
            Estos son los consumos aproximados de los aparatos que más se usan
            durante un apagón. Recuerda que el consumo real varía según el
            modelo y la antigüedad de cada electrodoméstico.
          </p>
          <ul>
            <li>Nevera: 100 a 200 W (por ciclos, no continuo)</li>
            <li>Ventilador: 40 a 70 W</li>
            <li>Televisor: 80 a 120 W</li>
            <li>Router de internet: 10 a 20 W</li>
            <li>Luces LED: 5 a 10 W cada una</li>
            <li>Cargar un móvil: 15 a 30 W</li>
          </ul>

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
