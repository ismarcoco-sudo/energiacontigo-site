"use client";

import { useState } from "react";
import Link from "next/link";

type Aparato = {
  id: string;
  nombre: string;
  watts: number;
  icono: string;
};

const APARATOS: Aparato[] = [
  { id: "luces", nombre: "Luces LED (5)", watts: 50, icono: "💡" },
  { id: "movil", nombre: "Cargar móviles", watts: 30, icono: "📱" },
  { id: "router", nombre: "Router / internet", watts: 20, icono: "📶" },
  { id: "ventilador", nombre: "Ventilador", watts: 60, icono: "🌀" },
  { id: "tv", nombre: "Televisor", watts: 100, icono: "📺" },
  { id: "nevera", nombre: "Nevera", watts: 150, icono: "🧊" },
];

export function Calculadora() {
  const [activos, setActivos] = useState<Record<string, boolean>>({
    luces: true,
    movil: true,
    router: true,
  });
  const [horas, setHoras] = useState(6);

  const toggle = (id: string) =>
    setActivos((s) => ({ ...s, [id]: !s[id] }));

  const wattsTotal = APARATOS.reduce(
    (sum, a) => sum + (activos[a.id] ? a.watts : 0),
    0
  );
  const whNecesarios = Math.round(wattsTotal * horas);

  let recomendado: { nombre: string; slug: string; nota: string };
  if (whNecesarios <= 220) {
    recomendado = {
      nombre: "EcoFlow RIVER 2",
      slug: "/productos/ecoflow-river-2/",
      nota: "Suficiente para lo esencial.",
    };
  } else if (whNecesarios <= 950) {
    recomendado = {
      nombre: "EcoFlow DELTA 2",
      slug: "/productos/ecoflow-delta-2/",
      nota: "El equilibrio ideal para un hogar.",
    };
  } else {
    recomendado = {
      nombre: "EcoFlow DELTA 3",
      slug: "/productos/ecoflow-delta-3/",
      nota: "Necesitas máxima capacidad y autonomía.",
    };
  }

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm md:p-8">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-teal">
        Calculadora gratuita
      </p>
      <h3 className="mb-5 font-display text-2xl font-bold text-marino">
        ¿Qué necesitas mantener encendido?
      </h3>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {APARATOS.map((a) => (
          <button
            key={a.id}
            onClick={() => toggle(a.id)}
            className={`flex flex-col items-start gap-1 rounded-xl border-2 p-3 text-left transition ${
              activos[a.id]
                ? "border-teal bg-teal/5"
                : "border-black/5 bg-crema hover:border-black/15"
            }`}
          >
            <span className="text-2xl" aria-hidden>
              {a.icono}
            </span>
            <span className="text-sm font-semibold text-marino">{a.nombre}</span>
            <span className="text-xs text-marino/50">{a.watts} W</span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="horas" className="text-sm font-semibold text-marino">
            Horas de apagón
          </label>
          <span className="text-sm font-bold text-teal">{horas} h</span>
        </div>
        <input
          id="horas"
          type="range"
          min={1}
          max={24}
          step={1}
          value={horas}
          onChange={(e) => setHoras(Number(e.target.value))}
          className="w-full accent-teal"
        />
      </div>

      <div className="mt-7 rounded-xl bg-marino p-5 text-white">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-white/70">Energía que necesitas</span>
          <span className="font-display text-3xl font-bold text-ambar">
            {whNecesarios.toLocaleString("es-ES")} Wh
          </span>
        </div>
        <div className="mt-4 border-t border-white/15 pt-4">
          <p className="text-sm text-white/70">Te recomendamos</p>
          <p className="font-display text-xl font-bold">{recomendado.nombre}</p>
          <p className="mt-1 text-sm text-white/60">{recomendado.nota}</p>
          <Link
            href={recomendado.slug}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-ambar px-5 py-2.5 text-sm font-semibold text-marino transition hover:bg-white"
          >
            Ver este modelo <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      <p className="mt-3 text-xs text-marino/40">
        Cálculo orientativo. El consumo real depende de cada electrodoméstico y
        de su uso. Las neveras antiguas consumen más al arrancar.
      </p>
    </div>
  );
}
