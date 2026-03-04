---
title: Asignacion de Pagos
description: Proceso de conciliacion de pagos en Stellar PLD — asignacion de transacciones a periodos de amortizacion, orden de aplicacion y confirmacion.
---

# Asignacion de Pagos

La asignacion de pagos (tambien llamada conciliacion) es el proceso mediante el cual se vincula el dinero recibido de una transaccion con los periodos especificos de la tabla de amortizacion. Este paso es fundamental porque determina como se aplica cada pago al saldo del prestamo y es el evento que activa la deteccion de alertas PLD.

## Que es la Asignacion

Cuando un cliente realiza un pago, la transaccion queda registrada en el sistema pero **no se aplica automaticamente** al prestamo. El operador debe indicar explicitamente a que periodo(s) de la tabla de amortizacion corresponde cada pago y como se distribuye entre capital, intereses y cargos por mora.

:::info Por que no es automatica
La asignacion manual permite a la SOFOM tener control total sobre como se aplican los pagos, especialmente en casos donde un solo pago cubre multiples periodos, donde hay cargos por mora pendientes, o donde el monto del pago no coincide exactamente con el periodo programado.
:::

## Orden de Aplicacion

Al asignar un pago a un periodo, los fondos se distribuyen siguiendo este orden de prioridad:

| Prioridad | Concepto        | Descripcion                                 |
| --------- | --------------- | ------------------------------------------- |
| 1         | Cargos por mora | Penalizaciones por pagos tardios pendientes |
| 2         | Intereses       | Costo del financiamiento del periodo        |
| 3         | Capital         | Abono al saldo principal del credito        |

Este orden protege a la SOFOM asegurando que los cargos e intereses se cubran antes de reducir el saldo del credito.

## Proceso de Asignacion Paso a Paso

### 1. Seleccionar la Transaccion

El operador elige la transaccion de pago que desea asignar. El sistema muestra:

- Monto total de la transaccion
- Monto ya asignado (si hay asignaciones previas)
- Monto disponible para asignar

### 2. Seleccionar el Periodo

Se presenta la tabla de amortizacion con los periodos pendientes de pago o con pago parcial. El operador selecciona el periodo al que desea aplicar el pago.

### 3. Distribuir el Monto

El operador indica cuanto del pago se destina a cada concepto del periodo seleccionado:

| Campo           | Descripcion                 | Validacion                                           |
| --------------- | --------------------------- | ---------------------------------------------------- |
| Capital         | Monto a abonar al principal | No puede exceder el capital esperado del periodo     |
| Intereses       | Monto a cubrir de intereses | No puede exceder los intereses esperados del periodo |
| Cargos por mora | Monto a cubrir de mora      | No puede exceder los cargos por mora del periodo     |

### 4. Crear Asignacion en Borrador

La asignacion se crea con estado **Borrador**. En este estado:

- La asignacion es editable y puede modificarse
- La asignacion puede eliminarse sin consecuencias
- **No afecta** el saldo del prestamo ni las metricas
- **No activa** la deteccion de alertas

:::tip Multiples asignaciones por transaccion
Una sola transaccion puede dividirse en multiples asignaciones a diferentes periodos. Por ejemplo, si un cliente paga $10,000 y su mensualidad es de $5,000, se pueden crear dos asignaciones de $5,000 para cubrir dos periodos. La suma de todas las asignaciones no puede exceder el monto total de la transaccion.
:::

### 5. Confirmar la Asignacion

Una vez revisadas las asignaciones, el operador las confirma. Este es el paso critico que:

- Cambia el estado de la asignacion de **Borrador** a **Confirmado**
- Actualiza los montos pagados en cada periodo de la tabla de amortizacion
- Recalcula el estado de cada periodo afectado (Pendiente, Parcial, Pagado, Vencido)
- Recalcula las metricas del prestamo (saldo actual, dias de atraso, proxima fecha de pago)
- Puede cambiar el estado general del prestamo (por ejemplo, de Vencido a Vigente)
- **Activa los 19 servicios de deteccion de alertas PLD**

:::warning La confirmacion es irreversible
Una vez confirmada, la asignacion no puede editarse. Si se requiere corregir una asignacion confirmada, se debe realizar una eliminacion logica (soft delete) que activa un recalculo completo de las metricas del prestamo. Revise cuidadosamente cada asignacion antes de confirmar.
:::

## Impacto en las Metricas del Prestamo

Al confirmar una asignacion, el sistema recalcula automaticamente todas las metricas de la instancia del producto:

| Metrica                      | Descripcion                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| Saldo actual                 | Capital pendiente de pago                                                          |
| Total pagado a la fecha      | Suma de todos los pagos confirmados                                                |
| Dias de atraso               | Dias transcurridos desde la fecha de vencimiento del periodo mas antiguo sin pagar |
| Proxima fecha de pago        | Fecha del siguiente periodo pendiente                                              |
| Ultima fecha de pago         | Fecha de la transaccion mas reciente confirmada                                    |
| Periodos vencidos            | Numero de periodos cuya fecha ya paso sin cubrir el pago                           |
| Monto vencido total          | Suma de los montos pendientes de periodos vencidos                                 |
| Tasa de cumplimiento de pago | Porcentaje de pagos realizados respecto a los esperados                            |

### Cambio de Estado del Prestamo

El recalculo de metricas puede cambiar automaticamente el estado del prestamo segun las siguientes reglas:

| Condicion                                   | Estado resultante |
| ------------------------------------------- | ----------------- |
| Saldo igual o menor a $0                    | Liquidado         |
| Saldo mayor a $0 y sin dias de atraso       | Vigente           |
| Saldo mayor a $0 y 1 a 30 dias de atraso    | Vencido           |
| Saldo mayor a $0 y 31 a 90 dias de atraso   | Moroso            |
| Saldo mayor a $0 y mas de 90 dias de atraso | Cartera Vencida   |

:::info Recuperacion de estado
Un prestamo puede mejorar su estado. Por ejemplo, si un prestamo esta en estado "Vencido" y el cliente realiza un pago que cubre los periodos atrasados, el sistema recalcula los dias de atraso y puede regresar el estado a "Vigente".
:::

## Asignacion y Deteccion de Alertas

La confirmacion de asignaciones es el evento principal que activa el motor de deteccion de alertas PLD. Los 19 servicios de deteccion evaluan:

- El pago individual contra el perfil historico del cliente
- Patrones acumulados de multiples pagos
- Comparacion con clientes del mismo tipo de producto
- Indicadores de riesgo (efectivo, montos redondos, fraccionamiento)
- Pagos anticipados o liquidaciones totales inesperadas
- Sobrepagos respecto al monto esperado del periodo

:::danger Importancia para cumplimiento
La asignacion y confirmacion oportuna de pagos es esencial para que el sistema de alertas PLD funcione correctamente. Si las transacciones permanecen sin asignar, el motor de deteccion no puede evaluar los patrones de pago del cliente. Se recomienda conciliar pagos dentro de las 24 horas posteriores a su recepcion.
:::

## Flujo Completo de Asignacion

El siguiente resumen muestra el flujo desde el pago hasta la deteccion de alertas:

| Paso | Accion                           | Resultado                                               |
| ---- | -------------------------------- | ------------------------------------------------------- |
| 1    | Registrar transaccion de pago    | Transaccion creada, estado de asignacion: Sin iniciar   |
| 2    | Crear asignacion(es) en borrador | Asignaciones editables, sin impacto en metricas         |
| 3    | Revisar distribucion             | Verificar montos de capital, interes y mora por periodo |
| 4    | Confirmar asignaciones           | Metricas recalculadas, alertas evaluadas                |
| 5    | Verificar resultado              | Revisar estado del prestamo y alertas generadas         |

## Paginas Relacionadas

- [Transacciones](/prestamos/transacciones) — Registro de pagos previo a la asignacion
- [Tablas de Amortizacion](/prestamos/amortizacion) — Estructura de periodos a los que se asignan los pagos
- [Ciclo de Vida de Prestamos](/prestamos/) — Vision general del flujo completo
- [Alertas PLD](/alertas/) — Deteccion de operaciones inusuales activada por asignaciones
