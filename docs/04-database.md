# Base de datos

## Motor

PostgreSQL sera la fuente de verdad transaccional.

## Convenciones

- Tablas en plural y `snake_case`.
- Llaves primarias UUID.
- Dinero en centavos (`integer` o `bigint` segun volumen futuro).
- `created_at` y `updated_at` en tablas operativas.
- Estados como texto con restricciones `check` al inicio; se evaluaran enums o tablas catalogo cuando el dominio madure.

## Migracion inicial

La migracion SQL inicial esta en:

- `infra/db/migrations/001_initial_schema.sql`

## Principio operativo

El sistema debe conservar:

- Lo planeado.
- Lo publicado.
- Lo apartado.
- Lo producido.
- Lo enviado.
- Lo ajustado.
- Lo pagado.
- Lo confirmado manualmente.
- Lo personalizado por el cliente.

Esa separacion permite operar con flexibilidad sin perder trazabilidad.

## Pagos manuales

Los anticipos se registran en `reservation_payments`.

Un pago manual no confirma por si solo el apartado. La confirmacion requiere:

- Usuario interno responsable.
- Fecha de revision.
- Estado del pago.
- Referencia o nota operativa.

## Personalizacion

Los componentes seleccionables se separan en:

- `dish_components`: catalogo reutilizable de porciones, ingredientes o complementos.
- `dish_component_options`: reglas para usar un componente dentro de un platillo.
- `reservation_customizations`: elecciones hechas por el cliente en un apartado.

Esta separacion evita duplicar componentes y permite que el mismo arroz, frijol o complemento tenga reglas diferentes por platillo.

## Ventanas de apartado

Cada menu puede definir `reservations_open_at` y `reservations_close_at`.

Para el caso "apartados del dia siguiente", el menu de manana tendra una ventana de apertura/cierre configurada por el administrador. El API publico debe rechazar apartados fuera de esa ventana.
