---
title: Navegacion
description: Guia de la interfaz de Stellar PLD — secciones del menu lateral, filtros, busqueda, tablas y patrones comunes de la plataforma.
---

# Navegacion

Stellar PLD organiza su interfaz en secciones accesibles desde el **menu lateral (sidebar)**. Cada seccion agrupa funcionalidades relacionadas, y los modulos visibles dependen de tu [rol](/roles/).

## Secciones del menu lateral

La navegacion principal se encuentra en el lado izquierdo de la pantalla. Estas son las secciones disponibles:

### Dashboard

Pantalla de inicio con un resumen visual del estado de la plataforma. Dependiendo de tu rol, veras:

- **Dashboard PLD**: Alertas pendientes, distribucion por tipo, tendencias de deteccion. Visible para roles de cumplimiento y administracion.
- **Dashboard de Cartera**: Estado de los creditos activos, indicadores de cobranza, vencimientos proximos. Visible para roles de credito y cobranza.

### Clientes

Gestion de expedientes de clientes (KYC). Desde esta seccion puedes:

- Consultar el listado de clientes registrados
- Ver el detalle de cada cliente: datos personales, identificacion, actividad economica, origen de recursos
- Acceder a los documentos y archivos adjuntos del expediente
- Consultar el perfil transaccional y las evaluaciones de riesgo

### Alertas

Centro de trabajo del area de cumplimiento. Incluye:

- Listado de alertas generadas automaticamente por los 19 servicios de deteccion
- Filtros por tipo (Relevante / Inusual), estado (Pendiente / Dictaminada / Descartada) y fecha
- Vista de detalle de cada alerta con la informacion del cliente y la operacion que la genero
- Proceso de dictaminacion para clasificar y resolver cada alerta

### Reportes

Gestion de reportes regulatorios CNBV. Permite:

- Ver los reportes generados y su estado (Borrador / Revisado / Enviado)
- Descargar los archivos CSV con las 36 columnas regulatorias
- Filtrar por tipo de reporte y periodo

### Prestamos

Gestion del ciclo completo de creditos. Se subdivide en:

| Subseccion              | Descripcion                                            |
| ----------------------- | ------------------------------------------------------ |
| **Productos**           | Catalogo de tipos de credito configurados en la SOFOM  |
| **Instancias**          | Creditos individuales otorgados a clientes             |
| **Amortizacion**        | Tablas de pagos generadas para cada credito            |
| **Transacciones**       | Movimientos financieros: disposiciones, pagos, ajustes |
| **Asignacion de pagos** | Aplicacion de pagos a conceptos de amortizacion        |

### Exportaciones

Generacion y descarga de archivos Excel con datos del portafolio. Util para conciliacion contable y auditorias externas.

### Configuracion

Disponible para administradores y CTO. Incluye:

- Datos generales de la SOFOM
- Gestion de usuarios y asignacion de roles
- Configuracion de sucursales
- Parametros del sistema

::: tip
Si no ves alguna de estas secciones en tu menu lateral, es porque tu rol no tiene acceso a ella. Consulta [Roles y Permisos](/roles/) para conocer que modulos corresponden a tu rol.
:::

## Patrones comunes de la interfaz

### Tablas con paginacion

La mayoria de las secciones presentan la informacion en **tablas paginadas**. Estas tablas comparten un comportamiento consistente:

- **Paginacion**: Navega entre paginas usando los controles en la parte inferior de la tabla. Puedes ajustar la cantidad de registros por pagina.
- **Ordenamiento**: Haz clic en el encabezado de una columna para ordenar los resultados de forma ascendente o descendente.
- **Seleccion**: Algunas tablas permiten seleccionar multiples registros para realizar acciones en lote.

### Filtros y busqueda

Cada listado incluye opciones de filtrado en la parte superior:

- **Busqueda por texto**: Busca por nombre, numero de referencia u otros campos clave
- **Filtros por estado**: Filtra registros por su estado actual (activo, pendiente, completado, etc.)
- **Filtros por fecha**: Selecciona un rango de fechas para acotar los resultados
- **Filtros especificos**: Cada modulo puede incluir filtros adicionales relevantes a su contexto (tipo de alerta, tipo de producto, etc.)

::: info
Los filtros se aplican de inmediato al seleccionarlos. Puedes combinar multiples filtros para refinar tu busqueda. Para limpiar los filtros, utiliza el boton de restablecer.
:::

### Vistas de detalle

Al hacer clic en un registro de cualquier tabla, accedes a su **vista de detalle**. Estas vistas generalmente incluyen:

- **Informacion principal**: Datos del registro organizados en secciones o pestanas
- **Pestanas**: Para registros con mucha informacion, el contenido se organiza en pestanas tematicas
- **Acciones**: Botones de accion disponibles segun tu rol y el estado del registro (editar, dictaminar, generar reporte, etc.)
- **Historial**: Pista de auditoria con las acciones realizadas sobre el registro

### Formularios

Los formularios de captura y edicion siguen un patron consistente:

- Los campos obligatorios estan claramente marcados
- La validacion se muestra en tiempo real conforme capturas informacion
- Los botones de accion principales (guardar, cancelar) se encuentran al final del formulario
- Algunos formularios incluyen campos condicionales que aparecen segun las opciones seleccionadas

::: warning
Asegurate de guardar los cambios antes de navegar a otra seccion. Los datos no guardados se perderan al cambiar de pagina.
:::

### Notificaciones y mensajes

La plataforma utiliza mensajes temporales (toasts) para confirmar acciones exitosas o informar errores. Estos mensajes aparecen brevemente en la esquina de la pantalla y desaparecen automaticamente.

## Paginas relacionadas

- [Primeros Pasos](/introduccion/primeros-pasos) — Como ingresar a la plataforma
- [Roles y Permisos](/roles/) — Que secciones estan disponibles para cada rol
- [Alertas](/alertas/) — Detalle del modulo de alertas
- [Reportes](/reportes/) — Detalle del modulo de reportes
