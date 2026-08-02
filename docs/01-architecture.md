# Arquitectura

## Decision recomendada

Usar un monolito modular:

- Un solo backend desplegable.
- Modulos internos con fronteras claras.
- Base de datos PostgreSQL compartida.
- API REST versionada.
- JWT para sesiones del panel interno y futuras integraciones.

Esta decision mantiene el proyecto simple mientras permite crecer durante anos. Si algun modulo se vuelve grande, podra separarse despues con menos dolor.

## Alternativas consideradas

### Monolito modular

Ventajas:

- Menos infraestructura.
- Desarrollo mas rapido.
- Transacciones simples.
- Facil de operar para un negocio en etapa inicial.

Desventajas:

- Requiere disciplina para respetar fronteras entre modulos.
- Un despliegue contiene todos los modulos.

### Microservicios desde el inicio

Ventajas:

- Escalamiento independiente por servicio.
- Fronteras tecnicas fuertes.

Desventajas:

- Mucha complejidad operativa.
- Costos altos de observabilidad, despliegue y comunicacion.
- Riesgo de frenar el producto antes de validar el negocio.

### Backend as a Service

Ventajas:

- Velocidad inicial.
- Menos codigo de infraestructura.

Desventajas:

- Riesgo de acoplamiento.
- Menor control sobre procesos operativos complejos.

## Modulos iniciales

- Catalogo: platillos, precios, categorias e imagenes.
- Menus: menu del dia, disponibilidad y publicacion.
- Apartados: reservaciones, anticipos y estado.
- Puntos de venta: colaboradores, ubicaciones y estado.
- Solicitudes: negocios interesados en vender Comida de Mimi.
- Produccion: planeacion diaria y cantidades por platillo.
- Reparto: asignaciones a puntos de venta y ajustes.
- Identidad: usuarios internos, roles y autenticacion.
- Auditoria: eventos relevantes y cambios manuales.

## Reglas arquitectonicas

- Los modulos exponen casos de uso, no tablas.
- La capa HTTP valida datos y delega a casos de uso.
- La base de datos no debe filtrarse como modelo de dominio.
- Todo ajuste operativo relevante debe quedar auditado.
- El portal publico solo ve informacion publicada.
- El panel interno debe requerir autenticacion y roles.

