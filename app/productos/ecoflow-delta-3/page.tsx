import type { Metadata } from "next";
import { ProductoPage } from "@/components/ProductoPage";
import { getProducto } from "@/lib/data";

export const metadata: Metadata = {
  title: "EcoFlow DELTA 3: precio y análisis del modelo 2026",
  description:
    "EcoFlow DELTA 3 al detalle: la última generación con carga ultrarrápida y 4.000 ciclos. Análisis, precio orientativo, pros y contras frente a la DELTA 2.",
  alternates: { canonical: "/productos/ecoflow-delta-3/" },
};

export default function Page() {
  return <ProductoPage producto={getProducto("ecoflow-delta-3")!} />;
}
