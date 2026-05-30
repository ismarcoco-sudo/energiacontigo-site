export const SITE = {
  name: "EnergiaContigo",
  url: "https://energiacontigo.com",
  tagline: "Energía portátil para tu familia, estés donde estés",
  description:
    "Guía honesta para elegir y enviar generadores solares EcoFlow. Energía portátil para apagones y para acompañar a tu familia, sin tecnicismos ni promesas vacías.",
  email: "ismar@empat-ia.net",
  telefono: "+34 612 459 698",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "https://wa.me/34612459698",
  cubancargo: process.env.NEXT_PUBLIC_CUBANCARGO || "https://cubancargos.com",
  marca: {
    nombre: "EmpatIA",
    lema: "Inteligencia con Alma",
    descripcion:
      "Un proyecto de EmpatIA, agencia de tecnología y marketing con propósito. Usamos la IA para amplificar lo humano, no para sustituirlo.",
  },
};

export type Producto = {
  slug: string;
  nombre: string;
  modelo: string;
  capacidadWh: number;
  salidaW: number;
  cargaMin: number;
  precioDesde: string;
  ciclos: string;
  idealPara: string;
  resumen: string;
  pros: string[];
  contras: string[];
  alimenta: string[];
  awinEnv: string;
  amazonEnv: string;
};

export const PRODUCTOS: Producto[] = [
  {
    slug: "ecoflow-river-2",
    nombre: "EcoFlow RIVER 2",
    modelo: "RIVER 2",
    capacidadWh: 256,
    salidaW: 300,
    cargaMin: 60,
    precioDesde: "239 €",
    ciclos: "3.000+ ciclos",
    idealPara: "Lo esencial: luces, móviles, router y ventilador pequeño",
    resumen:
      "La opción más ligera y económica. Perfecta para mantener lo básico encendido durante un apagón corto: cargar teléfonos, mantener el router de internet y encender luces LED.",
    pros: [
      "La más asequible para empezar",
      "Ligera y fácil de transportar",
      "Carga del 0 al 100% en una hora",
      "Batería LiFePO4 de larga duración",
    ],
    contras: [
      "Capacidad limitada para electrodomésticos grandes",
      "No alimenta una nevera durante muchas horas",
    ],
    alimenta: [
      "Router de internet · más de 40 horas",
      "5 luces LED · más de 20 horas",
      "Cargar móvil · 20 veces",
      "Ventilador pequeño · 8 horas",
    ],
    awinEnv: "NEXT_PUBLIC_AWIN_RIVER2",
    amazonEnv: "NEXT_PUBLIC_AMAZON_RIVER2",
  },
  {
    slug: "ecoflow-delta-2",
    nombre: "EcoFlow DELTA 2",
    modelo: "DELTA 2",
    capacidadWh: 1024,
    salidaW: 1800,
    cargaMin: 80,
    precioDesde: "599 €",
    ciclos: "3.000+ ciclos · 10 años de vida útil",
    idealPara: "Un hogar completo: nevera, ventiladores, TV y luces a la vez",
    resumen:
      "El modelo más vendido y el equilibrio perfecto entre precio y capacidad. Con 1.024 Wh y salida de 1.800 W puede alimentar una nevera, ventiladores y televisor al mismo tiempo. La opción que recomendamos para la mayoría de las familias.",
    pros: [
      "Equilibrio ideal entre precio y potencia",
      "Alimenta una nevera durante varias horas",
      "Carga al 80% en solo 50 minutos",
      "Ampliable hasta 3 kWh con baterías extra",
      "Onda sinusoidal pura: protege electrodomésticos antiguos",
    ],
    contras: [
      "Más pesada que la RIVER 2",
      "Para apagones muy largos conviene añadir paneles solares",
    ],
    alimenta: [
      "Nevera · 6 a 8 horas",
      "Ventilador · más de 20 horas",
      "Televisor · 9 horas",
      "Router de internet · más de 45 horas",
    ],
    awinEnv: "NEXT_PUBLIC_AWIN_DELTA2",
    amazonEnv: "NEXT_PUBLIC_AMAZON_DELTA2",
  },
  {
    slug: "ecoflow-delta-3",
    nombre: "EcoFlow DELTA 3",
    modelo: "DELTA 3",
    capacidadWh: 1024,
    salidaW: 1800,
    cargaMin: 56,
    precioDesde: "699 €",
    ciclos: "4.000+ ciclos · más de 10 años",
    idealPara: "Familias que quieren la última generación con carga ultrarrápida",
    resumen:
      "La generación más reciente. Misma capacidad que la DELTA 2 pero con carga aún más rápida, más ciclos de vida y mejor gestión inteligente vía app. La mejor inversión a largo plazo si el presupuesto lo permite.",
    pros: [
      "Carga completa en menos de una hora",
      "4.000 ciclos: la mayor vida útil de su gama",
      "Control y monitorización por app",
      "Funciona como SAI con conmutación en 10 ms",
    ],
    contras: [
      "Precio superior a la DELTA 2",
      "Diferencia de capacidad pequeña frente a la DELTA 2",
    ],
    alimenta: [
      "Nevera · 6 a 8 horas",
      "Ventilador · más de 20 horas",
      "Televisor · 9 horas",
      "Bomba de agua pequeña · según consumo",
    ],
    awinEnv: "NEXT_PUBLIC_AWIN_DELTA3",
    amazonEnv: "NEXT_PUBLIC_AMAZON_DELTA3",
  },
];

export function getProducto(slug: string) {
  return PRODUCTOS.find((p) => p.slug === slug);
}

export const NAV = [
  { href: "/productos/", label: "Generadores" },
  { href: "/productos/comparativa/", label: "Comparativa" },
  { href: "/guia/", label: "Guía" },
  { href: "/guia/apagones/", label: "Calculadora" },
  { href: "/blog/", label: "Blog" },
];
