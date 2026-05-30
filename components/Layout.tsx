import Link from "next/link";
import { SITE, NAV } from "@/lib/data";
import { JsonLd } from "./JsonLd";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-crema/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-marino text-ambar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M13 2L4.5 13H11l-1 9 8.5-11H12l1-9z" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-xl font-bold text-marino">
            Energía<span className="text-teal">Contigo</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-marino/80 transition hover:text-teal"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/productos/"
          className="rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-dark"
        >
          Ver generadores
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-marino text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-xl font-bold text-white">
            Energía<span className="text-ambar">Contigo</span>
          </span>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            {SITE.tagline}. Te ayudamos a comprar directamente al fabricante, al
            precio real, y a enviarlo a tu familia sin los sobreprecios de los
            intermediarios.
          </p>
          <div className="mt-5 space-y-1.5 text-sm">
            <p>
              <a href={`mailto:${SITE.email}`} className="text-white/70 transition hover:text-ambar">
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="text-white/70 transition hover:text-ambar">
                {SITE.telefono}
              </a>
            </p>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Secciones</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/60 transition hover:text-ambar">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Información</p>
          <ul className="space-y-2 text-sm text-white/60">
            <li>
              <Link href="/guia/enviar-a-familia/" className="transition hover:text-ambar">
                Cómo enviar a tu familia
              </Link>
            </li>
            <li>
              <Link href="/guia/" className="transition hover:text-ambar">
                Guía de compra
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-6 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-sm text-white/60">
            Un proyecto de{" "}
            <span className="font-semibold text-white">{SITE.marca.nombre}</span>
            <span className="text-white/40"> · {SITE.marca.lema}</span>
          </p>
          <p className="max-w-md text-xs text-white/40">{SITE.marca.descripcion}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-white/50">
          <p>
            EnergíaContigo participa en programas de afiliados de EcoFlow y
            Amazon. Las compras realizadas a través de nuestros enlaces pueden
            generar una comisión sin coste adicional para ti: pagas exactamente
            el mismo precio que pagarías comprando directamente al fabricante.
            Eso es lo que nos permite mantener este contenido gratuito y sin
            inflar precios.
          </p>
          <p className="mt-3">
            © {new Date().getFullYear()} EnergíaContigo · EmpatIA. EcoFlow es una
            marca registrada de su titular. No somos la tienda oficial.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.href}`,
    })),
  };
  return (
    <nav aria-label="Migas de pan" className="mx-auto max-w-4xl px-5 pt-6">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-marino/50">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? (
              <span className="text-marino/70">{it.name}</span>
            ) : (
              <Link href={it.href} className="transition hover:text-teal">
                {it.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-teal text-white shadow-lg transition hover:scale-105 hover:bg-teal-dark"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.42 1.31-1.95 1.36-.5.05-.94.23-3.16-.66-2.66-1.05-4.36-3.76-4.49-3.94-.13-.18-1.08-1.44-1.08-2.75 0-1.31.69-1.95.93-2.22.24-.27.53-.34.71-.34.18 0 .35 0 .51.01.16.01.39-.06.6.46.24.58.81 2 .88 2.14.07.14.12.31.02.49-.09.18-.14.29-.27.45-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.27.14.43.12.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.6-.14.24.09 1.55.73 1.81.87.27.14.45.2.51.31.07.11.07.63-.17 1.31z" />
      </svg>
    </a>
  );
}
