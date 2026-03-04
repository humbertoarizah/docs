---
title: Alertas de Transacciones
description: Detalle de los 12 servicios de deteccion de alertas basados en transacciones, incluyendo umbrales, condiciones de activacion y ejemplos.
---

# Alertas de Transacciones

Los servicios de deteccion transaccional monitorean todas las operaciones financieras procesadas en el sistema. Se ejecutan automaticamente cada vez que se asigna una transaccion a un credito.

## Referencia Rapida

| #   | Servicio                    | Umbral / Condicion                               | Tipo de Alerta |
| --- | --------------------------- | ------------------------------------------------ | -------------- |
| 1   | Volumen mensual             | ≥ 7,500 USD mensuales                            | RELEVANT       |
| 2   | Pagos excesivos             | Mas pagos de los esperados en el mes             | UNUSUAL        |
| 3   | Sobrepago                   | Pago excede el saldo del credito                 | UNUSUAL        |
| 4   | Transaccion individual      | Transaccion > 10,000 USD                         | RELEVANT       |
| 5   | Pago con cheque             | Cheques > 10,000 MXN mensuales                   | RELEVANT       |
| 6   | Moneda extranjera           | Cualquier operacion en moneda extranjera         | RELEVANT       |
| 7   | Operaciones en efectivo     | ≥ 7,500 USD mensuales en efectivo                | RELEVANT       |
| 8   | Liquidacion anticipada      | Pago total en el primer 25% del plazo            | UNUSUAL        |
| 9   | Volumen persona moral       | ≥ 300,000 MXN mensuales (empresas)               | RELEVANT       |
| 10  | Volumen persona fisica      | ≥ 500,000 MXN mensuales (individuos)             | RELEVANT       |
| 11  | Monitoreo de asignacion     | Eventos de asignacion de transacciones           | UNUSUAL        |
| 12  | Variacion de tipo de cambio | Desviacion respecto al tipo de cambio de mercado | UNUSUAL        |

:::info Conversion de Divisas
Los umbrales expresados en USD se convierten automaticamente al tipo de cambio vigente al momento de la evaluacion. El sistema registra el tipo de cambio utilizado en cada calculo.
:::

---

## Detalle por Servicio

### 1. Volumen Mensual

**Que detecta:** El monto acumulado de operaciones de un cliente en un mes supera el umbral regulatorio de 7,500 USD.

**Cuando se activa:** Se evalua con cada nueva transaccion asignada. El sistema suma todas las operaciones del mes en curso y compara contra el umbral.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente realiza 3 depositos durante marzo: $80,000 MXN, $45,000 MXN y $30,000 MXN. Al registrar el tercer deposito, el acumulado mensual ($155,000 MXN) supera el equivalente a 7,500 USD y se genera la alerta.

:::tip Deduplicacion
Esta alerta solo se genera una vez por cliente por mes. Si se procesan mas transacciones despues de la primera deteccion, no se crean alertas adicionales para el mismo periodo.
:::

---

### 2. Pagos Excesivos

**Que detecta:** Un cliente realiza mas pagos de los esperados segun su calendario de amortizacion en un periodo determinado.

**Cuando se activa:** Se compara la cantidad de pagos recibidos contra los pagos programados del credito.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un credito tiene pagos mensuales programados, pero el cliente realiza 8 pagos en un solo mes, cuando solo se esperaba 1. El sistema detecta esta frecuencia anormal.

---

### 3. Sobrepago

**Que detecta:** Un pago que excede el saldo pendiente del credito, es decir, el cliente paga mas de lo que debe.

**Cuando se activa:** Se compara el monto del pago contra el saldo vigente del credito al momento de la asignacion.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un credito tiene un saldo pendiente de $50,000 MXN y el cliente realiza un pago de $75,000 MXN. La diferencia de $25,000 MXN no tiene justificacion financiera aparente.

:::warning Senal de Alerta
Los sobrepagos son una senal clasica de lavado de dinero, ya que pueden utilizarse para introducir fondos ilicitos al sistema financiero y posteriormente solicitar la devolucion del excedente en fondos "limpios".
:::

---

### 4. Transaccion Individual

**Que detecta:** Una sola transaccion cuyo monto supera los 10,000 USD.

**Cuando se activa:** Se evalua individualmente cada transaccion al momento de su asignacion.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente realiza un pago unico de $220,000 MXN (equivalente a aproximadamente 11,000 USD). Al superar el umbral de 10,000 USD, se genera automaticamente la alerta.

---

### 5. Pago con Cheque

**Que detecta:** Pagos realizados mediante cheque cuyo acumulado mensual supera los 10,000 MXN.

**Cuando se activa:** Se evalua cuando se registra una transaccion con instrumento de pago tipo cheque. Se acumulan todos los cheques del mes.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente paga dos mensualidades con cheque en el mismo mes: $6,000 MXN y $5,000 MXN. Al registrar el segundo cheque, el acumulado ($11,000 MXN) supera el umbral.

---

### 6. Moneda Extranjera

**Que detecta:** Cualquier operacion denominada en una moneda diferente al peso mexicano (MXN).

**Cuando se activa:** Se evalua al registrar la transaccion. No existe umbral de monto: cualquier cantidad en moneda extranjera genera la alerta.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente realiza un pago de 500 USD. Independientemente de que el monto sea bajo, la operacion en moneda extranjera genera la alerta automaticamente.

:::info Sin Umbral
Este es el unico servicio de transacciones que no tiene umbral de monto. Cualquier operacion en moneda extranjera, sin importar el monto, genera una alerta relevante.
:::

---

### 7. Operaciones en Efectivo

**Que detecta:** El acumulado mensual de operaciones en efectivo de un cliente que alcanza o supera los 7,500 USD.

**Cuando se activa:** Se evalua cuando se registra una transaccion con instrumento de pago en efectivo. Se suman todas las operaciones en efectivo del mes.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente realiza pagos en efectivo durante el mes: $40,000 MXN, $35,000 MXN y $60,000 MXN. Al registrar el tercer pago, el acumulado en efectivo supera el equivalente a 7,500 USD.

---

### 8. Liquidacion Anticipada

**Que detecta:** Un cliente que liquida la totalidad de su credito dentro del primer 25% del plazo contratado.

**Cuando se activa:** Se evalua cuando un pago liquida completamente el saldo del credito. Se compara la fecha de liquidacion contra el plazo total.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un cliente contrata un credito a 24 meses y lo liquida por completo en el mes 4 (antes del 25% del plazo = 6 meses). Esto puede indicar que el credito se utilizo como vehiculo para mover fondos.

---

### 9. Volumen Persona Moral

**Que detecta:** El acumulado mensual de operaciones de una persona moral (empresa) que supera los 300,000 MXN.

**Cuando se activa:** Se evalua con cada transaccion asignada a un cliente de tipo persona moral.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Una empresa realiza pagos por $150,000 MXN, $100,000 MXN y $80,000 MXN en el mismo mes. Al registrar el tercer pago, el acumulado ($330,000 MXN) supera el umbral.

---

### 10. Volumen Persona Fisica

**Que detecta:** El acumulado mensual de operaciones de una persona fisica que supera los 500,000 MXN.

**Cuando se activa:** Se evalua con cada transaccion asignada a un cliente de tipo persona fisica.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Una persona fisica realiza pagos por $200,000 MXN, $180,000 MXN y $150,000 MXN en el mismo mes. Al registrar el tercer pago, el acumulado ($530,000 MXN) supera el umbral.

---

### 11. Monitoreo de Asignacion

**Que detecta:** Patrones inusuales en la asignacion de transacciones a creditos, como reasignaciones frecuentes o asignaciones a creditos no relacionados.

**Cuando se activa:** Se evalua durante el proceso de asignacion de cada transaccion.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Una transaccion es asignada y reasignada multiples veces entre diferentes creditos, lo cual puede indicar un intento de ofuscar el origen o destino de los fondos.

---

### 12. Variacion de Tipo de Cambio

**Que detecta:** Transacciones cuyo tipo de cambio aplicado presenta una desviacion significativa respecto al tipo de cambio de mercado vigente.

**Cuando se activa:** Se evalua cuando se registra una transaccion en moneda extranjera con un tipo de cambio especifico.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** El tipo de cambio de mercado es 17.50 MXN/USD, pero una transaccion se registra con un tipo de cambio de 19.80 MXN/USD. La desviacion significativa puede indicar manipulacion o condiciones inusuales.

---

## Reglas Importantes

:::danger Obligacion Regulatoria
Las alertas de tipo **RELEVANT** se reportan obligatoriamente a la CNBV. No pueden ser descartadas ni modificadas por el oficial de cumplimiento. El sistema las dictamina automaticamente.
:::

- Los umbrales en USD se convierten al tipo de cambio vigente al momento de la evaluacion
- Cada servicio se ejecuta de forma independiente: una misma transaccion puede generar multiples alertas
- El sistema mantiene un registro detallado de cada calculo realizado, incluyendo los valores esperados y reales

## Paginas Relacionadas

- [Vision General de Alertas](/alertas/) — Panorama completo del sistema de deteccion
- [Alertas de Clientes](/alertas/alertas-clientes) — Servicios de deteccion basados en perfil del cliente
- [Alertas de Matriz de Riesgo](/alertas/alertas-riesgo) — Servicios basados en evaluacion de riesgo
- [Dictaminacion](/alertas/dictaminacion) — Proceso de revision y resolucion
