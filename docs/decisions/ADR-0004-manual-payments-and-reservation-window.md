# ADR-0004: Pagos manuales y ventana de apartados

## Estado

Aceptada.

## Contexto

Comida de Mimi quiere iniciar con confirmacion manual de pagos y permitir que el administrador controle los horarios en los que se pueden hacer apartados para el dia siguiente.

## Decision

Los pagos de apartados se registraran como eventos revisables por operacion. Un apartado solo se considera confirmado cuando un usuario interno aprueba el pago.

Cada menu tendra una ventana configurable de apartados con `reservations_open_at` y `reservations_close_at`.

## Consecuencias

- No se depende de una pasarela de pagos en el MVP.
- Se mantiene trazabilidad de quien confirmo o rechazo cada pago.
- El portal publico puede rechazar apartados fuera del horario configurado.
- Mas adelante se podra agregar pago automatico sin romper el flujo manual.

