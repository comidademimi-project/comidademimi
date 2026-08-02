# ADR-0003: PostgreSQL como base principal

## Estado

Aceptada.

## Contexto

El negocio requiere datos relacionales: apartados, platillos, menus, puntos de venta, produccion, reparto y auditoria.

## Decision

Usar PostgreSQL desde el inicio.

## Consecuencias

- Consistencia transaccional.
- Consultas poderosas para operacion y reportes.
- Requiere migraciones cuidadosas.

