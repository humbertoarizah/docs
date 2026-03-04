---
title: Exportacion de Portafolio
description: Vision general de la exportacion de portafolio en Stellar PLD. Archivos Excel con datos financieros completos por instancia de producto, empaquetados en ZIP para contabilidad y auditoria.
---

# Exportacion de Portafolio

La exportacion de portafolio permite descargar los datos financieros completos de los prestamos de la SOFOM en formato Excel. Cada instancia de producto genera un archivo `.xlsx` individual con multiples hojas de calculo, y el conjunto se entrega como un archivo ZIP listo para descargar.

## Para que sirve

Las SOFOMes necesitan extraer informacion financiera detallada de sus prestamos para diversos fines:

- **Contabilidad**: Conciliar saldos, pagos recibidos y montos pendientes contra los registros contables
- **Auditoria interna y externa**: Proporcionar evidencia documental del estado de la cartera
- **Analisis financiero**: Evaluar el desempeno del portafolio por tipo de producto, cliente o sucursal
- **Cumplimiento regulatorio**: Complementar los [reportes CNBV](/reportes/) con detalle operativo de cada prestamo

## Que contiene la exportacion

Cada exportacion genera un archivo ZIP que incluye:

| Componente                         | Descripcion                                                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Un archivo Excel por instancia** | Cada prestamo activo genera su propio `.xlsx` con hojas de datos especificas                                |
| **Resumen del portafolio**         | Un archivo adicional `resumen_portafolio.xlsx` con una vista consolidada de todas las instancias exportadas |

### Nombre de los archivos

Cada archivo Excel se nombra con el numero de instancia y el nombre del cliente:

> `PI-000412_Juan_Carlos_Perez.xlsx`

Esto facilita identificar rapidamente el prestamo sin necesidad de abrir el archivo.

## Hojas de cada archivo Excel

Cada archivo Excel contiene cinco hojas de calculo con informacion complementaria:

| Hoja                      | Contenido                                                     | Proposito                                  |
| ------------------------- | ------------------------------------------------------------- | ------------------------------------------ |
| **Informacion General**   | Datos del prestamo, cliente y originacion                     | Vista rapida del estado actual del credito |
| **Tabla de Amortizacion** | Calendario completo de pagos programados y realizados         | Seguimiento del cumplimiento de pagos      |
| **Transacciones**         | Historial de movimientos (desembolsos, pagos, ajustes)        | Conciliacion contable                      |
| **Asignaciones**          | Desglose de cada pago aplicado a capital, interes y moratorio | Detalle de como se distribuyeron los pagos |
| **Resumen de Alertas**    | Conteo y tipos de alertas PLD generadas                       | Contexto de cumplimiento por instancia     |

Para el detalle completo de cada hoja, columnas y tipos de dato, consulte [Contenido del Archivo Excel](/exportacion/contenido-excel).

## Estructura del archivo ZIP

El archivo ZIP se nombra con la fecha y el filtro aplicado:

> `exportacion_2026-03-02_credito-simple.zip`

Dentro del ZIP encontrara:

| Archivo                               | Descripcion                                                     |
| ------------------------------------- | --------------------------------------------------------------- |
| `PI-000412_Juan_Carlos_Perez.xlsx`    | Excel individual por instancia                                  |
| `PI-000587_Maria_Elena_Gonzalez.xlsx` | Excel individual por instancia                                  |
| `resumen_portafolio.xlsx`             | Resumen consolidado (una fila por instancia con metricas clave) |

:::tip Resumen del portafolio
El archivo `resumen_portafolio.xlsx` le permite ver el panorama completo de la exportacion sin necesidad de abrir cada archivo individual. Util para obtener una vista rapida del estado de la cartera exportada.
:::

## Filtros disponibles

Antes de generar una exportacion, puede seleccionar exactamente que datos incluir:

| Filtro               | Descripcion                                | Ejemplo de uso                           |
| -------------------- | ------------------------------------------ | ---------------------------------------- |
| **Tipo de producto** | Uno o varios tipos de producto SOFOM       | "Solo prestamos de Credito Simple"       |
| **Cliente**          | Uno o varios clientes especificos          | "Todo lo de este cliente para auditoria" |
| **Estatus**          | Activo, Vencido, Cerrado, etc.             | "Solo prestamos vencidos"                |
| **Periodo**          | Completo (desde el origen) o corte mensual | "Solo movimientos de febrero 2026"       |

Los filtros son combinables. Por ejemplo: "Todos los Creditos Simples activos del cliente Juan Perez".

## Quien puede exportar

La exportacion de portafolio esta disponible para usuarios con permisos de consulta financiera. Consulte la seccion de [Roles y Permisos](/roles/) para verificar que roles tienen acceso a esta funcionalidad.

## Relacion con otras exportaciones

Stellar PLD ofrece distintos tipos de exportacion, cada uno con un proposito diferente:

| Exportacion                   | Formato           | Proposito                                     | Pagina                 |
| ----------------------------- | ----------------- | --------------------------------------------- | ---------------------- |
| **Exportacion de Portafolio** | Excel + ZIP       | Datos financieros completos para contabilidad | Esta pagina            |
| **Reportes CNBV**             | CSV (36 columnas) | Cumplimiento regulatorio ante la CNBV         | [Reportes](/reportes/) |
| **Estado de Cuenta PDF**      | PDF               | Documento imprimible del calendario de pagos  | Detalle de instancia   |
| **Exportacion de Alertas**    | CSV               | Detalle de alertas para investigacion         | [Alertas](/alertas/)   |

:::info Sin duplicidad
La exportacion de portafolio no reemplaza los reportes CNBV. Son herramientas complementarias: los reportes cumplen con la obligacion regulatoria, mientras que la exportacion sirve para propositos internos de contabilidad y auditoria.
:::

## Paginas Relacionadas

- [Contenido del Archivo Excel](/exportacion/contenido-excel) — Detalle de las 5 hojas, columnas y tipos de dato
- [Como Generar una Exportacion](/exportacion/generar-exportacion) — Guia paso a paso para crear y descargar exportaciones
- [Reportes CNBV](/reportes/) — Reportes regulatorios complementarios
- [Prestamos](/prestamos/) — Ciclo de vida de productos e instancias
