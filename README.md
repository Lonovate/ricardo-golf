# RV Golf — Ricardo Velazquez Golf

Sitio web bilingue (ES/EN) para clases privadas de golf con Ricardo Velazquez en Puerto Rico.

## Requisitos

- Node.js 18+
- npm

## Instalacion

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores:

| Variable                   | Descripcion                        |
|----------------------------|------------------------------------|
| `NEXT_PUBLIC_SITE_URL`     | URL publica del sitio              |
| `NEXT_PUBLIC_CALENDLY_URL` | URL del evento en Calendly         |
| `RESEND_API_KEY`           | API key de Resend (correo)         |
| `CONTACT_TO_EMAIL`         | Correo destino del formulario      |
| `CONTACT_FROM_EMAIL`       | Correo remitente del formulario    |

Sin `RESEND_API_KEY`, el formulario de contacto funciona en modo desarrollo (imprime en consola).

Sin `NEXT_PUBLIC_CALENDLY_URL`, la seccion de reservas muestra un estado de espera con enlace al formulario de contacto.

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Se redirige automaticamente a `/es` o `/en` segun el idioma del navegador.

## Build

```bash
npm run build
npm start
```

## Como cambiar textos

Edita los archivos JSON en `dictionaries/`:
- `dictionaries/es.json` — textos en espanol
- `dictionaries/en.json` — textos en ingles

Busca los textos marcados con `TODO:` para localizar contenido provisional.

## Como cambiar imagenes y videos

Edita `lib/media.ts`. Cada recurso tiene `src`, `alt` bilingue y dimensiones. Para usar imagenes locales, colocalas en `public/media/` y referencia con `/media/nombre.jpg`.

Si usas un dominio externo diferente a Unsplash, agregalo en `next.config.ts` > `images.remotePatterns`.

## Estructura

```
app/[lang]/           Rutas con segmento de idioma
components/layout/    Header, Footer, MobileNav, LanguageSwitcher, StickyBookingCta
components/sections/  Secciones de la pagina principal
components/ui/        Componentes reutilizables
lib/                  Configuracion, utilidades, integraciones
dictionaries/         Traducciones ES/EN
proxy.ts              Redireccion de idioma (reemplaza middleware en Next.js 16)
```
# ricardo-golf
