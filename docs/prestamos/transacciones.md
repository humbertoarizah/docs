---
title: Transacciones
description: Registro y gestion de transacciones en Stellar PLD — pagos, desembolsos, ajustes de saldo, metodos de pago y deteccion de alertas.
---

# Transacciones

Las transacciones son el registro de todas las operaciones monetarias asociadas a los prestamos: pagos de clientes, desembolsos de credito y ajustes de saldo. Cada transaccion es un evento financiero que alimenta tanto la gestion operativa del prestamo como el motor de deteccion de alertas PLD.

## Tipos de Transaccion

El sistema maneja tres tipos de transaccion, cada uno con un proposito y comportamiento distinto:

| Tipo                | Descripcion                         | Creacion                         | Impacto en alertas                                 |
| ------------------- | ----------------------------------- | -------------------------------- | -------------------------------------------------- |
| **Pago**            | Abono del cliente al prestamo       | Manual o importacion masiva      | Si — evaluado por los 19 servicios de deteccion    |
| **Desembolso**      | Liberacion de fondos al cliente     | Automatica al crear la instancia | Si — registrado como operacion valida              |
| **Ajuste de saldo** | Correccion historica o conciliacion | Manual                           | No — marcado como operacion no valida para alertas |

:::info Transacciones validas vs. no validas
Solo las transacciones marcadas como **validas** (pagos y desembolsos) se consideran para efectos de deteccion de alertas y calculo de volumenes. Los ajustes de saldo se excluyen automaticamente del analisis PLD ya que representan correcciones administrativas, no operaciones reales.
:::

## Registro Manual de Transacciones

Para registrar una transaccion individual, se requiere la siguiente informacion:

| Campo                 | Descripcion                              | Requerido |
| --------------------- | ---------------------------------------- | --------- |
| Tipo de transaccion   | Pago, Desembolso o Ajuste de saldo       | Si        |
| Monto                 | Cantidad de la operacion                 | Si        |
| Fecha de transaccion  | Fecha en que se realizo la operacion     | Si        |
| Metodo de pago        | Medio utilizado para el pago             | Si        |
| Instancia de producto | Prestamo al que se aplica                | Opcional  |
| Cliente               | Cliente que realiza la operacion         | Opcional  |
| Sucursal              | Ubicacion donde se realizo la operacion  | Si        |
| Moneda                | Divisa de la operacion (MXN por defecto) | Si        |

### Metodos de Pago

| Metodo                 | Descripcion                                |
| ---------------------- | ------------------------------------------ |
| Efectivo               | Pago en billetes y monedas                 |
| Transferencia bancaria | Deposito o transferencia electronica       |
| Cheque                 | Pago con cheque bancario                   |
| Tarjeta                | Pago con tarjeta de debito o credito       |
| Otro                   | Cualquier otro medio aceptado por la SOFOM |

:::warning Transacciones en efectivo
Los pagos en efectivo por montos superiores a los umbrales establecidos por la normativa PLD generan alertas automaticas. Asegurese de registrar correctamente el metodo de pago para que el sistema pueda aplicar las reglas de deteccion correspondientes.
:::

### Operaciones en Moneda Extranjera

Cuando una transaccion se realiza en una moneda distinta al peso mexicano, el sistema:

1. Registra la moneda original y el tipo de cambio utilizado
2. Convierte automaticamente el monto a MXN para efectos de registro
3. Almacena el monto en MXN como valor principal de la transaccion
4. Conserva la informacion original para referencia y auditoria

## Importacion Masiva de Transacciones

Para volumen alto de operaciones, el sistema permite la carga masiva de transacciones mediante archivo CSV. Esta funcionalidad es util para:

- Conciliacion de pagos recibidos por lote bancario
- Migracion de transacciones historicas
- Registro de multiples operaciones del mismo dia

### Proceso de importacion

1. Prepare el archivo CSV con las columnas requeridas (numero de referencia, fecha, monto, moneda, tipo, metodo de pago, cliente, instancia de producto, sucursal)
2. Suba el archivo al sistema
3. El sistema valida cada registro individualmente
4. Se genera un reporte con los resultados: exitosos, fallidos y duplicados detectados

:::info Deteccion de duplicados
El sistema identifica transacciones duplicadas comparando el numero de referencia y la SOFOM. Las transacciones duplicadas se omiten automaticamente durante la importacion y se reportan en el resumen.
:::

## Estado de Asignacion

Cada transaccion lleva un estado de asignacion que indica si sus fondos han sido conciliados contra la tabla de amortizacion:

| Estado      | Significado                                                                  |
| ----------- | ---------------------------------------------------------------------------- |
| Sin iniciar | No se ha creado ninguna asignacion para esta transaccion                     |
| Pendiente   | Se han creado asignaciones parciales pero quedan fondos sin asignar          |
| Completado  | El monto total de la transaccion ha sido asignado a periodos de amortizacion |

Para conocer el proceso de asignacion en detalle, consulte [Asignacion de Pagos](/prestamos/asignacion-pagos).

## Numero de Referencia

Cada transaccion recibe un numero de referencia unico que sirve como identificador para:

- Rastreo de la operacion en el sistema
- Conciliacion con estados de cuenta bancarios
- Referencia en reportes regulatorios a la CNBV
- Auditoria interna

## Transacciones y Deteccion de Alertas PLD

Cada transaccion valida que se registra en el sistema es evaluada por el motor de deteccion de alertas. Los servicios de deteccion analizan:

| Criterio              | Descripcion                                                                   |
| --------------------- | ----------------------------------------------------------------------------- |
| Monto vs. perfil      | Comparacion del monto contra el comportamiento historico del cliente          |
| Frecuencia            | Numero de operaciones en un periodo determinado                               |
| Metodo de pago        | Operaciones en efectivo reciben escrutinio adicional                          |
| Montos redondos       | Cantidades divisibles entre 1,000 se senalan como posible indicador           |
| Fraccionamiento       | Multiples operaciones pequenas que en conjunto superan umbrales (structuring) |
| Perfil del cliente    | PEP, nivel de riesgo, ocupacion de alto riesgo                                |
| Pagos anticipados     | Liquidacion total anticipada o pagos significativamente mayores al esperado   |
| Comparacion con pares | Desviacion respecto al promedio del mismo tipo de producto                    |

:::danger Obligacion regulatoria
El registro correcto y oportuno de transacciones es una obligacion regulatoria. Omitir transacciones, registrar montos incorrectos o clasificar erroneamente el metodo de pago puede resultar en incumplimiento ante la CNBV y sanciones para la SOFOM.
:::

## Consulta y Filtrado

El sistema permite buscar y filtrar transacciones por multiples criterios:

- Por rango de fechas
- Por tipo de transaccion
- Por estado de asignacion
- Por cliente
- Por instancia de producto
- Por metodo de pago
- Por rango de montos
- Por transacciones con actividad inusual

:::details Transacciones sin asignar
La vista de "Transacciones sin asignar" muestra todas las transacciones completadas que tienen fondos pendientes de conciliacion. Esta vista ordena las transacciones por fecha (las mas antiguas primero) y muestra el monto restante por asignar de cada una. Es recomendable revisar esta vista periodicamente para mantener la conciliacion al dia.
:::

## Paginas Relacionadas

- [Asignacion de Pagos](/prestamos/asignacion-pagos) — Proceso de conciliacion de pagos contra la tabla de amortizacion
- [Tablas de Amortizacion](/prestamos/amortizacion) — Estructura de la tabla a la que se asignan los pagos
- [Alertas PLD](/alertas/) — Como las transacciones alimentan el sistema de deteccion
