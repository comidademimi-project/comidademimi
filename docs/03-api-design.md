# Diseno inicial de API REST

## Convenciones

- Versionado: `/api/v1`
- JSON como formato principal.
- Errores con estructura consistente.
- Fechas en ISO 8601.
- Dinero guardado en centavos para evitar errores de decimales.

## Endpoints publicos MVP

- `GET /api/v1/public/menu/today`
- `GET /api/v1/public/menu/tomorrow`
- `GET /api/v1/public/sales-points`
- `POST /api/v1/public/reservations`
- `POST /api/v1/public/partner-requests`

## Endpoints internos MVP

- `POST /api/v1/auth/login`
- `GET /api/v1/admin/dishes`
- `POST /api/v1/admin/dishes`
- `GET /api/v1/admin/dish-components`
- `POST /api/v1/admin/dish-components`
- `GET /api/v1/admin/menus`
- `POST /api/v1/admin/menus`
- `POST /api/v1/admin/menus/:id/publish`
- `PATCH /api/v1/admin/menus/:id/reservation-window`
- `GET /api/v1/admin/reservations`
- `POST /api/v1/admin/reservations/:id/payments/:paymentId/confirm`
- `POST /api/v1/admin/reservations/:id/payments/:paymentId/reject`
- `GET /api/v1/admin/production-plans`
- `POST /api/v1/admin/production-plans`
- `PATCH /api/v1/admin/distribution-allocations/:id`

## Apartados con pago manual

Flujo inicial recomendado:

1. El cliente crea un apartado desde el portal publico.
2. El sistema lo registra como `pending_payment_review` si incluye datos de anticipo.
3. Un usuario interno revisa el pago.
4. Si el pago es valido, el apartado cambia a `confirmed`.
5. Si el pago no es valido, queda `payment_rejected` o se cancela manualmente.

## Personalizacion de platillos

El payload publico de `POST /api/v1/public/reservations` debe permitir selecciones como:

```json
{
  "menuItemId": "uuid",
  "quantity": 2,
  "customer": {
    "name": "Cliente Demo",
    "phone": "5555555555"
  },
  "customizations": [
    {
      "dishComponentOptionId": "uuid",
      "quantity": 1
    }
  ],
  "payment": {
    "method": "transfer",
    "amountCents": 5000,
    "reference": "Transferencia 123"
  }
}
```

## Estados HTTP

- `200`: lectura o actualizacion exitosa.
- `201`: recurso creado.
- `400`: validacion fallida.
- `401`: falta autenticacion.
- `403`: permisos insuficientes.
- `404`: recurso no existe.
- `409`: conflicto de negocio.
- `500`: error inesperado.
