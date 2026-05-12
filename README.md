# Frontend — Compañía de Bomberos B-120

Sitio web oficial de la Compañía de Bomberos B-120 (San Juan de Miraflores, Lima, Perú). Incluye un sitio público con SSR para buen SEO y un panel de administración protegido con login.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — Estilos
- **shadcn/ui** — Componentes del panel admin (Card, Input, Table, Button)
- **JWT en cookie** — Autenticación del admin

## Requisitos

- Node.js >= 18
- El backend corriendo en `http://localhost:3001`

## Comandos

```bash
npm run dev     # Servidor de desarrollo (puerto 3000)
npm run build   # Build de producción
npm start       # Correr el build de producción
```

## Estructura de páginas

### Sitio público (SSR — buen SEO)

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio con hero, estadísticas y CTAs |
| `/nosotros` | Lista de efectivos (datos desde el backend, revalida cada 1 min) |
| `/servicios` | 6 servicios de emergencia en cards |
| `/himnos` | Himno del Perú, CGBVP y Compañía B-120 |
| `/contacto` | Número 116, dirección, teléfono y correo |

### Panel admin (protegido)

| Ruta | Descripción |
|------|-------------|
| `/login` | Formulario de acceso |
| `/admin/personal` | Tabla con la lista de efectivos |

Cualquier acceso a `/admin/*` sin sesión redirige automáticamente a `/login`.

## Colores de marca

Definidos en `src/app/globals.css`:

| Variable Tailwind | Color | Uso |
|-------------------|-------|-----|
| `bg-fire` | `#d32f2f` | Rojo principal (header, títulos, botones) |
| `bg-fire-dark` | `#b71c1c` | Rojo oscuro (hover, gradientes) |
| `bg-accent` | `#ffcc02` | Amarillo (detalles) |

## Autenticación

El login hace `POST /auth/login` al backend, guarda el JWT en cookie `token` (8h). El archivo `src/proxy.ts` protege todas las rutas `/admin/*` — si no hay cookie redirige a `/login`.

> **Nota:** En Next.js 16 el archivo `middleware.ts` fue renombrado a `proxy.ts` y la función exportada se llama `proxy()`.

## Variables de entorno

No se requiere `.env` en el frontend. La URL del backend está apuntando a `http://localhost:3001`. Para producción crea `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=https://tu-backend.com
```

Y actualiza los `fetch()` en las páginas y el login para usar `process.env.NEXT_PUBLIC_API_URL`.
