# emamut Website

[![Netlify Status](https://api.netlify.com/api/v1/badges/dbc8a8b0-6a5b-4772-9fe1-61c3b503e65e/deploy-status)](https://app.netlify.com/sites/emamut/deploys)

Sitio web oficial de **Emamut** (*Soluciones Tecnológicas Innovadoras*), construido con **Astro**, **Tailwind CSS v4** y **DatoCMS**, y desplegado en **Netlify** (`https://emamut.netlify.app/`).

## Stack Tecnológico

- **Framework:** [Astro](https://astro.build/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **CMS:** [DatoCMS](https://www.datocms.com/) vía GraphQL (`graphql-request`)
- **Markdown:** `marked` para el renderizado de artículos del blog
- **Iconos:** `astro-icon` con colecciones de Iconify (`lucide`, `simple-icons`, `tabler`, `fa6-brands`, `fa6-solid`)
- **Rendimiento y Analítica:** `@astrojs/partytown`
- **Formateo:** Prettier con `prettier-plugin-astro`

## Estructura del Proyecto

- **`/src/components`**: Componentes reutilizables (`Hero.astro`, `Portfolio.astro`, `BlogSection.astro`, `Contact.astro`, `Menu.astro`, `Footer.astro`, `ThemeToggle.astro`, tarjetas y formularios).
- **`/src/layouts`**: Layout base (`Layout.astro`) con soporte para modo claro/oscuro y metadatos.
- **`/src/pages`**: Páginas principales (`index.astro`, `blog.astro` y rutas dinámicas `blog/[slug].astro`).
- **`/src/lib`**: Cliente y consultas GraphQL hacia DatoCMS (`datocms.js`).
- **`/src/styles`**: Estilos globales y tokens de diseño en `global.css`.
- **`/src/images`**: Imágenes optimizadas durante la compilación.
- **`/public`**: Recursos estáticos (favicons, `site.webmanifest` e imágenes de respaldo).
- **`DESIGN.md`**: Guía de referencia del sistema de diseño (*Caldera*).
- **`netlify.toml`**: Configuración de despliegue en Netlify.

## Requisitos

- **Node.js** `22` (ver `.nvmrc`)
- **pnpm** (`11.x`, definido en `package.json`)

## Instalación y Configuración

1. Clona este repositorio:
   ```bash
   git clone https://github.com/emamut-dev/website.git
   cd website
   ```

2. Instala las dependencias:
   ```bash
   pnpm install
   ```

3. Configura las variables de entorno copiando `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```
   Completa la variable requerida en `.env`:
   - `DATOCMS_TOKEN`: Token de API de solo lectura (*Read-only API token*) de DatoCMS.

## Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm dev` / `pnpm start` | Inicia el servidor de desarrollo local (`astro dev`). |
| `pnpm build` | Genera el sitio estático de producción en `dist/` (`astro build`). |
| `pnpm preview` | Previsualiza localmente la compilación de producción (`astro preview`). |
| `pnpm astro` | Ejecuta comandos de la CLI de Astro. |

## Despliegue

El proyecto está configurado para desplegarse automáticamente en **Netlify** mediante `netlify.toml`:

- **Comando de build:** `pnpm run build`
- **Directorio publicado:** `dist`
- **Versión de Node.js:** `22`
- **Variable requerida en Netlify:** `DATOCMS_TOKEN`

## Contribuciones

¡Las contribuciones son bienvenidas! Por favor, abre un issue o un pull request en el repositorio.

## Licencia

Este proyecto está bajo la licencia MIT.
