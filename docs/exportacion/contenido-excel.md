---
title: Contenido del Archivo Excel
description: Detalle de las 5 hojas de calculo incluidas en cada archivo Excel de la exportacion de portafolio — columnas, tipos de dato y variaciones por tipo de producto.
---

# Contenido del Archivo Excel

Cada archivo Excel generado por la exportacion de portafolio contiene cinco hojas de calculo. Juntas proporcionan una radiografia completa de una instancia de producto: desde los datos generales del prestamo hasta el desglose de pagos aplicados y las alertas PLD asociadas.

## Hoja 1 — Informacion General

Contiene los datos principales del prestamo, la informacion del cliente y, cuando aplica, los datos de originacion (cotizacion, evaluacion, dictamen y desembolso).

### Datos del prestamo

| Campo                   | Tipo de dato | Descripcion                                             |
| ----------------------- | ------------ | ------------------------------------------------------- |
| Numero de instancia     | Texto        | Identificador unico del prestamo (ej. `PI-000412`)      |
| Cliente                 | Texto        | Nombre completo del acreditado                          |
| Tipo de cliente         | Texto        | Persona Fisica o Persona Moral                          |
| RFC                     | Texto        | Registro Federal de Contribuyentes del cliente          |
| Producto                | Texto        | Tipo de producto SOFOM (ej. Credito Simple, Revolvente) |
| Estatus                 | Texto        | Estado actual: Activo, Vencido, Cerrado, etc.           |
| Monto original          | Moneda       | Monto total del credito autorizado                      |
| Saldo actual            | Moneda       | Saldo pendiente al momento de la exportacion            |
| Tasa de interes         | Porcentaje   | Tasa de interes anual aplicada                          |
| Fecha de apertura       | Fecha        | Fecha en que se formalizo el credito                    |
| Fecha de vencimiento    | Fecha        | Fecha programada de liquidacion                         |
| Plazo (meses)           | Numero       | Duracion total del credito en meses                     |
| Frecuencia de pago      | Texto        | Mensual, Quincenal, Semanal, etc.                       |
| Metodo de amortizacion  | Texto        | Constante (Frances), Nivelado, Libre, etc.              |
| Dias de atraso          | Numero       | Dias de atraso en el pago mas reciente                  |
| Sucursal                | Texto        | Sucursal asignada al credito                            |
| Moneda                  | Texto        | Moneda del prestamo (MXN, USD)                          |
| Oficial de credito      | Texto        | Nombre del ejecutivo asignado                           |
| Total pagado a la fecha | Moneda       | Suma de todos los pagos realizados                      |
| Score de desempeno      | Numero       | Calificacion interna del comportamiento de pago (0-100) |
| Numero de alertas       | Numero       | Cantidad de alertas PLD generadas para esta instancia   |

### Datos de originacion

Cuando la instancia tiene un proceso de originacion registrado, se incluye una seccion adicional con los siguientes campos:

| Campo                      | Tipo de dato | Descripcion                                     |
| -------------------------- | ------------ | ----------------------------------------------- |
| Etapa actual               | Texto        | Etapa del proceso de originacion (ej. GRANTING) |
| Cotizacion — Fecha         | Fecha        | Fecha en que se elaboro la cotizacion           |
| Cotizacion — Elaborada por | Texto        | Nombre del ejecutivo que cotizo                 |
| Evaluacion — Score         | Numero       | Score de riesgo de la evaluacion crediticia     |
| Evaluacion — Resultado     | Texto        | Aprobado o Rechazado                            |
| Dictamen — Fecha           | Fecha        | Fecha del dictamen crediticio                   |
| Dictamen — Dictaminado por | Texto        | Nombre de quien dictamino                       |
| Documentacion — Completa   | Texto        | Si o No                                         |
| Desembolso — Fecha         | Fecha        | Fecha en que se dispersaron los fondos          |
| Desembolso — Monto         | Moneda       | Monto efectivamente desembolsado                |

:::info Originacion opcional
No todas las instancias tienen datos de originacion. Los creditos creados directamente (sin pasar por el flujo de originacion) solo mostraran la seccion de datos del prestamo.
:::

## Hoja 2 — Tabla de Amortizacion

Contiene el calendario completo de pagos programados con su estado actual. Se genera a partir de la version vigente de la tabla de amortizacion.

| Columna           | Tipo de dato | Descripcion                                                |
| ----------------- | ------------ | ---------------------------------------------------------- |
| Periodo           | Numero       | Numero secuencial del periodo de pago                      |
| Fecha de Pago     | Fecha        | Fecha programada para el pago                              |
| Pago Programado   | Moneda       | Monto total que debe pagarse en el periodo                 |
| Capital           | Moneda       | Porcion del pago destinada a reducir el saldo principal    |
| Interes           | Moneda       | Porcion del pago correspondiente a intereses ordinarios    |
| Interes Moratorio | Moneda       | Intereses moratorios acumulados (aplica en caso de atraso) |
| Saldo Remanente   | Moneda       | Saldo pendiente despues de aplicar el pago del periodo     |
| Capital Pagado    | Moneda       | Capital efectivamente pagado en este periodo               |
| Interes Pagado    | Moneda       | Interes efectivamente pagado en este periodo               |
| Moratorio Pagado  | Moneda       | Moratorio efectivamente pagado en este periodo             |
| Total Pagado      | Moneda       | Suma total pagada en este periodo                          |
| Estatus           | Texto        | Pagado, Pendiente, Vencido o Parcial                       |

:::tip Conciliacion de pagos
Compare las columnas "Pago Programado" contra "Total Pagado" para identificar rapidamente periodos con pagos parciales o adeudos pendientes. La columna "Estatus" facilita filtrar en Excel solo los periodos con desviaciones.
:::

## Hoja 3 — Transacciones

Lista todas las transacciones registradas para la instancia: desembolsos, pagos, ajustes y cualquier otro movimiento financiero.

| Columna            | Tipo de dato | Descripcion                                    |
| ------------------ | ------------ | ---------------------------------------------- |
| Fecha              | Fecha        | Fecha en que se registro la transaccion        |
| Tipo               | Texto        | Desembolso, Pago, Ajuste, etc.                 |
| Concepto           | Texto        | Descripcion del movimiento                     |
| Monto              | Moneda       | Monto de la transaccion                        |
| Moneda             | Texto        | Moneda de la operacion (MXN, USD)              |
| Metodo de Pago     | Texto        | Transferencia SPEI, Efectivo, Cheque, etc.     |
| Referencia         | Texto        | Numero de referencia o folio de la transaccion |
| Estatus Asignacion | Texto        | COMPLETADO, PARCIAL o PENDIENTE                |

:::details Corte mensual vs. completo
Cuando se exporta en modo **Completo** (desde el origen), esta hoja incluye todas las transacciones historicas. En modo **Corte mensual**, solo se incluyen las transacciones del mes seleccionado. En ambos casos, la tabla de amortizacion siempre se exporta completa.
:::

## Hoja 4 — Asignaciones

Muestra como se distribuyeron los pagos entre los componentes financieros del credito. Cada fila representa la aplicacion de un pago a un periodo especifico.

| Columna            | Tipo de dato | Descripcion                                      |
| ------------------ | ------------ | ------------------------------------------------ |
| Fecha              | Fecha        | Fecha en que se aplico la asignacion             |
| Periodo            | Numero       | Numero de periodo al que se asigno el pago       |
| Concepto           | Texto        | Descripcion de la asignacion                     |
| Capital Aplicado   | Moneda       | Porcion del pago aplicada a capital              |
| Interes Aplicado   | Moneda       | Porcion del pago aplicada a intereses ordinarios |
| Moratorio Aplicado | Moneda       | Porcion del pago aplicada a intereses moratorios |
| Total Asignado     | Moneda       | Suma total asignada en este registro             |
| Estatus            | Texto        | Confirmado o Pendiente                           |

:::tip Trazabilidad de pagos
Esta hoja permite rastrear exactamente como se aplico cada pago recibido. Si un pago cubrio multiples periodos, aparecera una fila por cada periodo al que se asigno una porcion del pago.
:::

## Hoja 5 — Resumen de Alertas

Presenta un resumen de las alertas PLD asociadas a la instancia. No incluye el detalle individual de cada alerta, sino un conteo agregado por tipo.

| Campo            | Tipo de dato | Descripcion                                                              |
| ---------------- | ------------ | ------------------------------------------------------------------------ |
| Total de alertas | Numero       | Cantidad total de alertas generadas                                      |
| Alertas por tipo | Texto        | Desglose por tipo de alerta (ej. "Volumen mensual: 1, Monto inusual: 1") |
| Ultima alerta    | Fecha        | Fecha de la alerta mas reciente                                          |

:::info Detalle de alertas
Para consultar el detalle completo de cada alerta (transacciones involucradas, dictaminacion, estatus), utilice el modulo de [Alertas](/alertas/) directamente en la plataforma.
:::

## Variaciones por tipo de producto

La estructura de cinco hojas es consistente para todos los tipos de producto. Sin embargo, algunos campos varian segun el tipo:

| Aspecto                   | Creditos amortizables                     | Lineas revolventes                                                      |
| ------------------------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| **Tabla de amortizacion** | Calendario fijo con periodos predefinidos | Movimientos de linea (disposiciones y pagos contra el saldo disponible) |
| **Frecuencia de pago**    | Fija (mensual, quincenal, etc.)           | Variable segun disposiciones                                            |
| **Saldo remanente**       | Decrece conforme se pagan periodos        | Fluctua segun disposiciones y pagos                                     |
| **Monto original**        | Monto del credito autorizado              | Limite de la linea de credito                                           |

:::warning Interpretacion de datos
Al analizar los archivos Excel, tenga en cuenta el tipo de producto de cada instancia. Una linea revolvente no tendra un calendario de amortizacion tradicional, sino un historial de movimientos contra la linea disponible.
:::

## Formato de los datos

Todos los archivos Excel generados siguen estas convenciones:

| Elemento        | Formato                                                         |
| --------------- | --------------------------------------------------------------- |
| **Montos**      | Formato de moneda con dos decimales (ej. $22,150.00)            |
| **Fechas**      | DD/MM/AAAA (ej. 15/09/2025)                                     |
| **Porcentajes** | Con dos decimales y simbolo % (ej. 18.50%)                      |
| **Textos**      | Sin conversion a mayusculas (a diferencia de los reportes CNBV) |

## Paginas Relacionadas

- [Exportacion de Portafolio](/exportacion/) — Vision general y filtros disponibles
- [Como Generar una Exportacion](/exportacion/generar-exportacion) — Guia paso a paso
- [Prestamos](/prestamos/) — Ciclo de vida de productos e instancias
- [Alertas](/alertas/) — Detalle completo de alertas PLD
