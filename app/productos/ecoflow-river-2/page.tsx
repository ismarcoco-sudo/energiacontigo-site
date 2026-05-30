import type { Metadata } from "next";
import { ProductoPage } from "@/components/ProductoPage";
import { getProducto } from "@/lib/data";

export const metadata: Metadata = {
  title: "EcoFlow RIVER 2: precio y análisis para lo esencial 2026",
  description:
    "EcoFlow RIVER 2 al detalle: la opción más asequible y ligera. Ideal para luces, móviles y router durante apagones. Precio orientativo, pros y contras.",
  alternates: { canonical: "/productos/ecoflow-river-2/" },
};

export default function Page() {
  return <ProductoPage producto={getProducto("ecoflow-river-2")!} />;
}
