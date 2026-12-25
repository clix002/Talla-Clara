<p align="center">
  <img src="apps/web/public/favicon.svg" width="52" alt="Talla Clara" />
</p>

<h1 align="center">Talla Clara</h1>

<p align="center">
  Catálogo de ropa con filtros en la URL, medidas en centímetros y probador virtual 3D.
</p>

<p align="center">
  <a href="MANUAL.pdf"><strong>Manual de usuario (PDF)</strong></a> ·
  <a href="#cómo-levantarlo">Cómo levantarlo</a> ·
  <a href="#núcleo-obligatorio">Núcleo obligatorio</a> ·
  <a href="#uso-de-ia">Uso de IA</a>
</p>

<p align="center">
  <img src="docs/manual/06-probador.png" alt="Probador virtual 3D de Talla Clara" width="880" />
</p>

---

## Qué problema resuelve

Comprar ropa en línea obliga a imaginar cómo se verá la prenda puesta y qué talla corresponde. **Talla Clara** junta en un solo lugar el catálogo filtrable, fotos por color, medidas reales en cm y un maniquí 3D interactivo para combinar prendas antes de decidir.

## Cómo levantarlo

Requisitos: **Node.js 22**, **pnpm** y **Podman**.

```sh
[ -f .env ] || cp .env.example .env
pnpm install
pnpm dev      # Levanta PostgreSQL, migraciones, API y web
pnpm db:seed  # En otra terminal: carga productos y usuario admin
```

- **Web:** `http://localhost:3001`
- **API / Docs:** `http://localhost:3000/api/docs`
- **Admin local:** `admin@tallaclara.local` / `AdminLocal123!` _(cambiar en `.env` antes del primer seed en producción; repetir el seed no rota claves existentes)_

## Qué incluye este MVP

| Incluido                                                         | Para después                                          |
| ---------------------------------------------------------------- | ----------------------------------------------------- |
| Búsqueda, filtros combinables y paginación por botones en la URL | Recomendación automática de talla con medidas propias |
| Detalle con selector de color/talla, stock y medidas en cm       | Carrito de compras y pasarela de pago                 |
| Vista **En modelo (3D)** y probador `/fitting-room`              | Paginación por cursor para catálogos muy grandes      |
| Login/registro (Better Auth), favoritos por cuenta y `/admin`    | Debounce en el buscador                               |
| Contrato OpenAPI en `/api/openapi.json` y `/api/docs`            | Guardar color/talla/vista en la URL del detalle       |
|                                                                  | Gestión de productos, variantes y stock en `/admin`   |

## Decisiones clave

- **Monorepo con tipos y validación compartida:** `packages/shared` define los esquemas Zod usados en `apps/web` y `apps/api`; Hono RPC (`hc<AppType>`) comparte el contrato sin duplicar tipos.
- **Paginación con botones (`?page=N`):** el listado principal usa **Anterior / Siguiente** para que filtros y página vivan en la URL, se puedan compartir y funcionen con **Atrás**.
- **Sin respuestas viejas:** la búsqueda usa `AbortSignal` para descartar resultados anteriores si llegan fuera de orden.
- **Favoritos optimistas sin parchear páginas a mano:** el botón muestra el estado pendiente desde `useMutationState` (validado con Zod) y al confirmar usa `cancelQueries` + `invalidateQueries`.
- **Base de datos consistente y segura:** PostgreSQL + Drizzle 1.0 RC con `statement_timeout = 3s` en lecturas paginadas, `transaction: true` en Better Auth e índices en `users`, `products` y `variants`.

## Núcleo obligatorio

| #   | Punto del núcleo                                       | Dónde se demuestra                                                                                                                            |
| --- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | TypeScript estricto sin `any` ni `@ts-ignore`          | `strict: true` en los 5 `tsconfig` · `pnpm typecheck`                                                                                         |
| 2   | Mismo esquema Zod en formulario y API (mismo mensaje)  | `packages/shared/src/schemas/auth.schema.ts` → `email-form.tsx` y `validate-credentials.ts` · `tests/e2e/auth.spec.ts`                        |
| 3   | Actualización optimista con reversión, aviso y fallo   | `use-favorite.ts`, `use-change-favorite.ts`, `use-favorite-change.ts` · `tests/e2e/auth.spec.ts` ([probar fallo](#probar-el-fallo-optimista)) |
| 4   | Filtros y página en la URL (compartible y «atrás»)     | `product-filters.schema.ts`, `use-product-filters.ts`, `pagination-controls.tsx` · `tests/e2e/products-ui.spec.ts`                            |
| 5   | Búsqueda descarta respuestas viejas (test en desorden) | `get-products.ts` (`AbortSignal`) · `tests/e2e/products-ui.spec.ts`                                                                           |
| 6   | Estados de carga, error y vacío en vistas con datos    | Skeletons, `RetryAlert` y vacíos en catálogo, detalle, favoritos y admin · `tests/e2e/products-ui.spec.ts`                                    |
| 7   | Flujo principal solo con teclado, foco y etiquetas     | Labels, `aria-*`, `Escape` en modales, precio y vista 3D por teclado · `tests/e2e/product-viewer.spec.ts`                                     |
| 8   | Prueba E2E (Playwright) y arranque con un solo comando | `pnpm dev` · `pnpm test:e2e` (50 pruebas E2E)                                                                                                 |

### Probar el fallo optimista

1. Inicia sesión en la app y abre **DevTools** (`F12`) → pestaña **Network**.
2. Bloquea `*/api/favorites/*` (o activa **Offline**).
3. Pulsa el corazón de un producto: cambia al instante, luego **revierte** y muestra el aviso de error.
4. Quita el bloqueo y vuelve a pulsar para confirmar que guarda correctamente.

## Comandos

```sh
pnpm dev                               # Levanta DB, migraciones, API y web
pnpm check                             # Lint y formato (Biome)
pnpm typecheck                         # Verificación de tipos estricta
pnpm test                              # Pruebas unitarias (Vitest)
pnpm exec playwright install chromium  # Solo la primera vez
pnpm test:e2e                          # Pruebas E2E (Playwright)
```

## Uso de IA

- **Herramientas:** Antigravity, Codex y CodeRabbit (revisión automática en PRs).
- **Para qué la usé:** yo definí la idea, la estructura del monorepo (`apps/web`, `apps/api`, `packages/shared`) y cómo separar las responsabilidades. Gran parte del código lo escribió la IA siguiendo esas indicaciones, y yo hice _code review_ paso a paso revisando tipado, capas y casos borde para pedir refactors. También la usé para agilizar pruebas unitarias/E2E y armar el manual en PDF.
- **Un ejemplo de algo que me propuso y corregí:** en favoritos dejó una actualización manual de la caché (`setQueriesData` sobre las páginas) y validación con `isPlainObject`; en los filtros de la URL puso un `.catch({})` silencioso que borraba todos los filtros si uno venía mal; y en la API `db/pagination/registry.ts` importaba módulos de negocio desde `db/`. Al revisarlo, pedí cambiarlo por `cancelQueries` + `invalidateQueries` con Zod (`changeFavoriteSchema`), quitar el `.catch({})` y mover cada paginador a su módulo.

## Seguimiento del MVP

![Tablero Kanban de Talla Clara en Notion](docs/manual/09-kanban-notion.png)

## Manual de usuario

Abre **[`MANUAL.pdf`](MANUAL.pdf)** para ver la guía paso a paso (para personas que no programan) con capturas anotadas, atajos de teclado y errores comunes.
