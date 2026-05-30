import type { Metadata } from "next";
import { ProductoPage } from "@/components/ProductoPage";
import { getProducto } from "@/lib/data";

export const metadata: Metadata = {
  title: "EcoFlow DELTA 2: precio, opiniones y análisis 2026",
  description:
    "EcoFlow DELTA 2 al detalle: 1.024 Wh, 1.800 W, carga en 50 min. Alimenta nevera, TV y luces. Precio orientativo, pros y contras. La opción más recomendada.",
  alternates: { canonical: "/productos/ecoflow-delta-2/" },
};

export default function Page() {
  return <ProductoPage producto={getProducto("ecoflow-delta-2")!} />;
}
