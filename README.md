# Talla Clara

```sh
([ -f .env ] || cp .env.example .env) && pnpm install && pnpm dev
```

## Productos de desarrollo

Con la base iniciada y las migraciones aplicadas, ejecuta `pnpm db:seed`. Lee los 18 artículos de `packages/assets/catalogo/catalogo.json` y usa las claves públicas de UploadThing. No requiere un token de escritura. Los precios, las tallas y las existencias de ejemplo se definen en `apps/api/src/db/seeds`. Puedes repetir la carga sin duplicar filas ni sobrescribir inventario existente.

## Actualizar una base existente a Drizzle 1.0 RC

1. Detén los procesos que ejecutan migraciones, incluido `pnpm dev`. Espera a que termine cualquier migración anterior antes de cambiar de versión.
2. Con la versión nueva y las dependencias instaladas, ejecuta `pnpm db:migrate` una sola vez por base. Drizzle actualiza el historial y aplica las migraciones pendientes. Evita ejecutar el migrador anterior después de este paso.
3. Cuando termine, inicia la aplicación. Si falla la actualización, revisa el historial de migraciones y los valores de `collection` antes de reintentar.

En una base nueva basta con el comando de inicio. La migración `normalize_variant_checks` actualiza el historial de Drizzle sin reconstruir las restricciones de precio y stock.

## Consultas paginadas

Cada página y su conteo comparten una conexión y una vista consistente de los datos. PostgreSQL limita cada consulta a 3 segundos. El límite termina al cerrar la transacción y no afecta a otras operaciones del pool.
