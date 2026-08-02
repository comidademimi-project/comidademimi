# Implementacion del cliente web

## Objetivo

El cliente web debe resolver dos experiencias:

1. Portal publico para clientes, prospectos y negocios interesados.
2. Panel interno para administracion y operacion.

Al inicio pueden vivir en la misma aplicacion frontend, separadas por rutas y permisos.

## Recomendacion tecnica

Usar React con TypeScript.

Para el proyecto completo, la recomendacion principal es Next.js porque:

- Ayuda al portal publico con SEO.
- Maneja rutas publicas y privadas con claridad.
- Permite crecer hacia contenido de marca, menus publicados y paginas compartibles.
- Sigue siendo viable para construir un panel interno.

Alternativa simple: Vite + React. Es mas rapido y ligero, pero menos conveniente si el portal publico necesitara posicionarse en buscadores o compartir paginas indexables.

## Rutas publicas iniciales

- `/`: menu del dia o menu disponible para apartar.
- `/menu/manana`: menu del dia siguiente, si esta publicado y dentro de ventana de apartado.
- `/puntos-de-venta`: puntos colaboradores activos.
- `/vender-comida-de-mimi`: solicitud para negocios interesados.
- `/acerca-de-nosotros`: historia, propuesta y confianza.

## Flujo publico de apartado

1. Cliente entra por QR, publicidad o enlace.
2. Ve el menu publicado.
3. Selecciona platillo.
4. Personaliza porciones/componentes permitidos.
5. Ingresa nombre y telefono.
6. Registra datos del anticipo: metodo, monto y referencia.
7. El sistema crea el apartado como pendiente de revision.
8. Operacion confirma o rechaza manualmente el pago.

## Estados visibles para cliente

- `pending_payment`: apartado creado, falta registrar pago.
- `pending_payment_review`: pago registrado, esperando confirmacion.
- `confirmed`: apartado confirmado.
- `payment_rejected`: pago rechazado o no validado.
- `cancelled`: apartado cancelado.
- `fulfilled`: comida entregada.

## Personalizacion de platillos

El portal no debe permitir escribir cualquier ingrediente libremente al inicio.

Debe mostrar opciones configuradas por el administrador:

- Arroz
- Frijoles
- Chile relleno chico
- Chile relleno grande
- Complementos futuros

Cada opcion debe respetar:

- Cantidad minima.
- Cantidad maxima.
- Cantidad incluida por defecto.
- Precio adicional.
- Si es obligatoria u opcional.

Esto evita pedidos ambiguos y facilita operacion.

## Ventana de apartados

El frontend debe consultar el menu y respetar:

- `reservationsOpenAt`
- `reservationsCloseAt`

Si el cliente entra fuera de horario:

- Puede ver el menu si esta publicado.
- No puede crear apartado.
- Debe ver un mensaje claro de proximo horario disponible.

La validacion real debe vivir en el backend. El frontend solo mejora la experiencia.

## Panel interno inicial

Rutas recomendadas:

- `/admin/login`
- `/admin/menu`
- `/admin/platillos`
- `/admin/componentes`
- `/admin/apartados`
- `/admin/produccion`
- `/admin/reparto`
- `/admin/puntos-de-venta`
- `/admin/solicitudes`

## Pantallas internas prioritarias

1. Apartados pendientes de revision de pago.
2. Menu del dia siguiente con ventana de apartado.
3. Editor de platillos y componentes.
4. Planeacion de produccion.
5. Asignaciones por punto de venta.

## Regla importante

El cliente web nunca debe decidir si un pago es valido. Solo captura la informacion. La aprobacion pertenece al panel interno y debe quedar auditada.
