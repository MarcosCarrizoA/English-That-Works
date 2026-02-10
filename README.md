# Web B2B - Capacitacion en Ingles Corporativo

Sitio institucional en Astro para captacion de leads B2B.

## Stack

- Astro
- TypeScript
- Tailwind CSS
- @astrojs/sitemap

## Variables de entorno

Crea un archivo `.env` basado en `.env.example`.

```env
PUBLIC_SITE_URL=https://example.com
PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
PUBLIC_WHATSAPP_LINK=https://wa.me/5491100000000
```

## Comandos

- `npm install` instala dependencias
- `npm run dev` inicia entorno local en `http://localhost:4321`
- `npm run build` genera build de produccion
- `npm run preview` previsualiza build

## Rutas principales

- `/` Home institucional B2B
- `/contacto` Formulario para empresas
- `/gracias` Confirmacion post envio
- `/privacidad` Politica de privacidad
- `/404` Pagina de error

## Nota SEO

- Configura `PUBLIC_SITE_URL` para canonical y sitemap.
- Reemplaza `public/og.jpg` por una imagen real de 1200x630 para compartir en redes.
