# ADR-0005: Componentes de platillo para personalizacion

## Estado

Aceptada.

## Contexto

Los clientes podran personalizar platillos eligiendo porciones o ingredientes como arroz, frijoles, chile relleno chico o chile relleno grande.

## Decision

Modelar esas opciones como componentes de platillo reutilizables, configurados por el administrador y asociados a platillos mediante reglas.

## Consecuencias

- El cliente puede personalizar sin que el sistema nazca con inventario contable completo.
- El administrador puede activar, desactivar y limitar opciones por platillo.
- El modelo permite cobrar extras por componente cuando el negocio lo necesite.
- Si despues se requiere inventario por ingrediente, podra agregarse como modulo separado.
