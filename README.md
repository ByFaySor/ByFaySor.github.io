# faysor.com — PortafCuan
Sitio web personal y currículum de **Adrian Romero**, Software Engineer y Full Stack
Developer. Construido con [Astro](https://astro.build) con un enfoque de
**componentes reutilizables**, diseño **editorial tipo dossier de ingeniería** y
optimización (HTML semántico, metadatos, `hreflang` y datos estructurados `schema.org`).

## ✨ Características

- **Astro (100 % estático):** HTML puro en el build, sin JavaScript innecesario en el cliente.
- **Bilingüe ES/EN** con URLs por idioma (`/` y `/en/`) y selector en la cabecera.
- **Diseño por componentes** en `src/components` (Nav, Hero, About, Experience, Projects, Skills, Education, Recommendations, Contact, Footer...).
- **Sistema de diseño** centralizado en `src/styles/global.css`: tokens de color/tipografía, tema claro y oscuro, layout responsive y estilos de impresión.
- **Contenido centralizado** y tipado en `src/data/cv.ts`: para actualizar el CV basta con editar un único archivo.
- **SEO + IA:** títulos, descripciones, Open Graph, Twitter Cards, `canonical`, `hreflang`, `sitemap.xml`, `robots.txt` y JSON-LD `Person` / `WebSite` / `WebPage`.
- **Accesible:** HTML semántico, `skip-link`, foco visible, `aria-*`, navegación por teclado (incluido cerrar el menú con `Esc`) y respeto por `prefers-reduced-motion`.
- **Tema claro/oscuro** automático (según el sistema) con botón y persistencia en `localStorage`.
- **Listo para reclutadores:** página de CV dedicada en `/cv/` (ES) y `/en/cv/` (EN) con un documento A4 de dos páginas, más botón *Imprimir / PDF* con estilos de impresión dedicados (siempre en claro, sin cromo de navegación).
- **Rendimiento:** imágenes diferidas con dimensiones declaradas, sin frameworks de UI en el cliente, CSS mínimo.

## 🎨 Dirección de diseño

- **Concepto:** «dossier de ingeniería» editorial. Etiquetas de sección fijas a la izquierda, línea de tiempo con columna de fechas y proyectos como filas de lectura.
- **Paleta «Petrol & Marigold»:** papel `#F3F4EF`, tinta `#101A17`, marca `#0F6B5C`, señal `#E8A013`; base oscura `#0B1210`.
- **Tipografía:** *Bricolage Grotesque* (display) + *IBM Plex Sans* (cuerpo); monoespaciada del sistema solo para metadatos técnicos.
- **Detalle:** una única superficie audaz (panel oscuro de contacto) y acento marigold desplazado tras la fotografía del hero.
- Contraste verificado según **WCAG 2.2 AA** en claro y oscuro.

## 🗂️ Estructura

```
├── public/                 # Estáticos servidos tal cual (img, favicon, CNAME, robots.txt)
├── src/
│   ├── components/         # Componentes Astro reutilizables
│   │   ├── Portfolio.astro # Compone la página completa a partir de las secciones
│   │   ├── CvDocument.astro# Documento A4 para /cv/ (ES) y /en/cv/ (EN)
│   │   ├── Section.astro   # Envoltorio de sección (etiqueta lateral + título + contenido)
│   │   └── Icon.astro      # Iconos SVG en línea (estilo Lucide)
│   ├── data/cv.ts          # ⭐ TODO el contenido del CV (texto ES/EN, proyectos, skills...)
│   ├── data/cv-document.ts # Selección y redacción curada para el PDF de reclutadores
│   ├── i18n/
│   │   ├── ui.ts           # Cadenas de interfaz (menús, botones, títulos de sección)
│   │   └── utils.ts        # Utilidades de idioma (getLangFromUrl, useTranslations...)
│   ├── layouts/BaseLayout.astro   # <head>, SEO, datos estructurados, scripts
│   ├── pages/
│   │   ├── index.astro     # Versión en español  →  /
│   │   ├── cv.astro        # CV para reclutadores (ES) → /cv/
│   │   └── en/index.astro  # Versión en inglés    →  /en/
│   └── styles/global.css   # Sistema de diseño (tokens, componentes, responsive, print)
├── scripts/
│   └── generate-cv-pdf.mjs # Imprime /cv/ y /en/cv/ en A4 con Chrome headless
├── astro.config.mjs
└── package.json
```

## 🚀 Desarrollo

Requiere **Node.js 20+**.

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # genera el sitio estático en ./dist
npm run preview  # previsualiza el build de producción
npm run check    # comprobación de tipos de Astro/TypeScript
```

## ✏️ Cómo actualizar el contenido

Casi todo el contenido vive en **`src/data/cv.ts`**. Cada texto es un par
`{ es, en }`. Por ejemplo, para añadir un proyecto:

```ts
{
  id: 'mi-proyecto',
  name: 'Mi Proyecto',
  client: 'Cliente',
  year: '2026',
  description: { es: '...', en: '...' },
  stack: ['Node.js', 'PostgreSQL'],
  url: 'https://ejemplo.com',
  image: '/img/imagenes/mi-proyecto.png', // opcional
  imageWidth: 1440,                        // se recomienda declarar para evitar saltos de layout
  imageHeight: 960,
  imageAlt: { es: '...', en: '...' },
}
```

Los textos de la interfaz (menú, botones, títulos de sección) se editan en
`src/i18n/ui.ts`. Los ajustes visuales se hacen en `src/styles/global.css`.
Las imágenes se colocan en `public/img/`.

## 📄 CV en PDF

Además del portafolio, el sitio publica una versión de currículum en A4 pensada
para reclutadores:

- **Páginas:** `/cv/` (español) y `/en/cv/` (inglés), con botón de descarga e impresión.
- **PDF generados:** `public/cv/adrian-romero-cv-es.pdf` y `public/cv/adrian-romero-cv-en.pdf`.
- **Contenido curado** en `src/data/cv-document.ts` (resumen, proyectos y habilidades);
  la experiencia y la formación se reutilizan de `src/data/cv.ts` para no duplicar datos.

Para regenerar los PDF después de editar el contenido:

```bash
npm run build    # compila el sitio en ./dist
npm run cv:pdf   # imprime /cv/ y /en/cv/ en A4 con Chrome headless
```

`npm run cv:pdf` requiere **Google Chrome** (o Chromium). Si no está en una ruta
habitual, indica el binario con la variable de entorno `CHROME_PATH`.

## 🌐 Despliegue (GitHub Pages con GitHub Actions)

El workflow `.github/workflows/deploy.yml` compila el proyecto y lo publica en
GitHub Pages al hacer push a `master`.

> **⚠️ Configuración única requerida (solo la primera vez):**
> En el repositorio ve a **Settings → Pages → Build and deployment → Source** y
> selecciona **“GitHub Actions”**. Después, haz push a `master` (o lanza el
> workflow manualmente desde la pestaña **Actions**).

El dominio personalizado `faysor.com` se conserva vía `public/CNAME`.

## 📦 Tecnologías

Astro 5 · TypeScript · CSS moderno (custom properties, `color-mix`, grid/flex) ·
`@astrojs/sitemap`.

---

© Adrian Romero (FaySor). Todos los derechos reservados.
