# EnergíaContigo — Sitio web Next.js

Sitio de afiliados de generadores solares EcoFlow, optimizado para SEO (Google), GEO (ChatGPT/Gemini/Perplexity) y experiencia de usuario. Orientado al mercado hispanohablante de España y la diáspora en EE.UU.

## Qué incluye

- 12 páginas optimizadas, cada una atacando una keyword específica
- Schema.org JSON-LD completo (Organization, WebSite, Product, FAQPage, HowTo, BreadcrumbList, Article, ItemList)
- Calculadora de consumo interactiva
- Sistema de afiliados con botones AWIN (EcoFlow) y Amazon, listos vía variables de entorno
- Sitemap y robots.txt automáticos
- Diseño responsive mobile-first
- Botón flotante de WhatsApp

## Mapa de keywords por página

| URL | Keyword principal |
|-----|-------------------|
| `/` | generador solar portátil casa |
| `/productos/` | comprar EcoFlow España |
| `/productos/comparativa/` | mejor EcoFlow para casa 2026 |
| `/productos/ecoflow-delta-2/` | EcoFlow DELTA 2 precio opiniones |
| `/productos/ecoflow-river-2/` | EcoFlow RIVER 2 |
| `/productos/ecoflow-delta-3/` | EcoFlow DELTA 3 España |
| `/guia/` | qué generador solar comprar para casa |
| `/guia/apagones/` | cuánto consume nevera apagón |
| `/guia/enviar-a-familia/` | cómo enviar generador solar a familia |
| `/blog/mejor-ecoflow-apagones/` | mejor EcoFlow para apagones |
| `/blog/ecoflow-sin-aranceles/` | solar sin aranceles 2026 |

## Configuración

1. Copia `.env.example` a `.env.local` y rellena tus enlaces de afiliado:
   - `NEXT_PUBLIC_AWIN_*` — tus links de AWIN (publisher ID 2915143)
   - `NEXT_PUBLIC_AMAZON_*` — tus links de Amazon Associates
   - `NEXT_PUBLIC_WHATSAPP` — tu número de WhatsApp
   - `NEXT_PUBLIC_CUBANCARGO` — link de referido del partner logístico
2. Cuando tengas el dominio, pon `SITE_URL=https://energiacontigo.com`

## Despliegue en Hostinger

### Opción A — Hosting con Node.js (recomendado)
Si tu plan de Hostinger soporta Node.js:
```bash
npm install
npm run build
npm run start   # arranca en el puerto 3000
```
Configura el puerto y el comando de arranque en el panel de Hostinger (sección Node.js App).

### Opción B — Exportación estática
El sitio es 100% estático. Para subirlo a un hosting normal:
1. Añade `output: 'export'` en `next.config.js`
2. Ejecuta `npm run build`
3. Sube el contenido de la carpeta `out/` a `public_html/` vía FTP o el gestor de archivos de Hostinger

### Opción C — Vercel (más fácil, gratis)
Sube el proyecto a GitHub y conéctalo a Vercel. Despliegue automático. Luego apunta tu dominio de Hostinger a Vercel vía DNS.

## Tras la aprobación de EcoFlow en AWIN

Cuando EcoFlow apruebe tu solicitud, sustituye en `.env.local` los enlaces placeholder por tus enlaces reales de AWIN. No hace falta tocar el código.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-sitemap
- Fuentes: Fraunces (display) + Mulish (body) vía Google Fonts
