# Comida de Mimi

Portal y sistema operativo para Comida de Mimi.

## Objetivo

Construir una plataforma simple y escalable para:

- Mostrar el menu del dia y platillos disponibles.
- Permitir apartados con anticipo.
- Gestionar puntos de venta colaboradores.
- Recibir solicitudes de negocios interesados en vender Comida de Mimi.
- Administrar planeacion de produccion, reparto y ajustes operativos.

## Stack inicial

- Node.js
- TypeScript
- Fastify
- PostgreSQL
- Docker
- API REST
- JWT

## Primer arranque

```bash
npm install
cp .env.example .env
docker compose up -d postgres
npm run dev --workspace @comida-de-mimi/api
```

El API expone:

- `GET /health`
- `GET /api/v1/meta/modules`

## Documentacion

- [Vision de producto](docs/00-product-vision.md)
- [Arquitectura](docs/01-architecture.md)
- [Modelo de dominio](docs/02-domain-model.md)
- [Diseno de API](docs/03-api-design.md)
- [Base de datos](docs/04-database.md)
- [Implementacion del cliente web](docs/05-client-implementation.md)
- [Decisiones tecnicas](docs/decisions)
