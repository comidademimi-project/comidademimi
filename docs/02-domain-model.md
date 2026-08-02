# Modelo de dominio

## Entidades principales

### Dish

Representa un platillo vendible.

- Nombre
- Descripcion
- Precio base
- Estado activo/inactivo
- Categoria opcional
- Componentes o porciones personalizables

### DishComponent

Representa una porcion, ingrediente o complemento que el cliente puede seleccionar al personalizar un platillo.

- Nombre
- Tipo: porcion, ingrediente o complemento
- Precio adicional base opcional
- Estado activo/inactivo

### DishComponentOption

Define como un componente puede usarse dentro de un platillo especifico.

- Platillo
- Componente
- Cantidad minima
- Cantidad maxima
- Cantidad incluida por defecto
- Precio adicional configurable para ese platillo
- Obligatorio/opcional

### Menu

Representa una oferta para una fecha o periodo.

- Fecha
- Estado: borrador, publicado, cerrado
- Platillos incluidos
- Cantidad planeada por platillo
- Ventana de apartados: apertura y cierre configurables por el administrador

### Reservation

Apartado de comida por un cliente.

- Cliente
- Platillo
- Cantidad
- Personalizaciones elegidas
- Total
- Anticipo
- Estado: pendiente de pago, pendiente de revision, confirmado, cancelado, entregado

### ReservationPayment

Registro de anticipo asociado a un apartado.

- Apartado
- Metodo de pago
- Monto
- Referencia o nota
- Estado: pendiente de revision, confirmado, rechazado
- Usuario que confirma o rechaza
- Fecha de revision

### SalesPoint

Punto de venta colaborador.

- Nombre comercial
- Contacto
- Ubicacion
- Estado

### PartnerRequest

Solicitud de un negocio interesado en vender Comida de Mimi.

- Nombre del negocio
- Contacto
- Ubicacion
- Mensaje
- Estado de evaluacion

### ProductionPlan

Plan diario de produccion.

- Fecha
- Cantidades planeadas por platillo
- Estado

### DistributionAllocation

Asignacion de platillos a un punto de venta.

- Plan de produccion
- Punto de venta
- Platillo
- Cantidad planeada
- Cantidad enviada
- Cantidad ajustada
- Motivo de ajuste

## Conceptos clave

- Plan no es realidad: el sistema debe distinguir lo planeado de lo producido, enviado, vendido o devuelto.
- Ajuste operativo: cualquier cambio manual posterior al plan debe registrar usuario, fecha y motivo.
- Publicacion: un menu puede existir internamente sin estar visible para clientes.
- Pago manual: un apartado no debe considerarse confirmado hasta que un usuario interno apruebe el pago.
- Personalizacion simple: al inicio los componentes sirven para armar el platillo del cliente; no deben confundirse todavia con inventario contable completo.
- Ventana de apartado: el sistema debe rechazar apartados fuera del horario configurado para el menu correspondiente.
