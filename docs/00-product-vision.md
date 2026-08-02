# Vision de producto

## Proposito

Comida de Mimi necesita dos productos conectados:

1. Un portal publico para clientes, prospectos y puntos de venta.
2. Una herramienta interna para operar menus, apartados, produccion, colaboradores y reparto.

La prioridad no es tener muchas pantallas, sino crear una base confiable para vender, planear y ajustar la operacion diaria sin perder control.

## Audiencias

- Cliente final: entra por QR o publicidad, consulta el menu del dia y aparta comida.
- Punto de venta colaborador: recibe platillos asignados y puede reportar disponibilidad o ventas.
- Negocio interesado: solicita vender Comida de Mimi.
- Administrador: define menus, precios, produccion, asignaciones y ajustes.
- Operacion/reparto: ejecuta entregas y modifica cantidades cuando la realidad cambia.

## MVP recomendado

1. Menu del dia como pantalla principal.
2. Apartado con datos del cliente, anticipo y confirmacion manual de pago.
3. Directorio de puntos de venta.
4. Solicitud para negocios interesados.
5. Panel interno basico para administrar platillos, menu y produccion.

## Decisiones de negocio confirmadas

- Los pagos de apartados se confirmaran manualmente al inicio.
- Los clientes podran personalizar platillos usando porciones o componentes configurados por el administrador.
- El administrador podra definir la ventana de horario en la que se permiten apartados para el menu del dia siguiente.

## Preguntas abiertas

- El apartado garantiza platillo especifico, horario de recoleccion o solo prioridad.
- Habra entrega a domicilio desde el inicio o solo puntos de venta.
- Quien puede editar cantidades durante reparto y como se auditan esos cambios.
- Las ventas de puntos colaboradores se registraran en tiempo real o por corte.
- Que comprobantes de pago aceptara operacion: imagen, referencia bancaria, efectivo o nota manual.
- Si una personalizacion cambia el precio o solo cambia la composicion del platillo.

## Riesgos tempranos

- Sobredisenar el sistema antes de validar el flujo de venta real.
- No distinguir entre plan de produccion y realidad operativa.
- No auditar ajustes manuales de inventario/reparto.
- Confirmar pagos manualmente sin auditoria ni responsable asignado.
- Mezclar logica publica e interna sin permisos claros.
