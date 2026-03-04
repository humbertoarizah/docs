---
title: Tablas de Amortizacion
description: Los 4 metodos de calculo de amortizacion en Stellar PLD — Frances, Cuotas Constantes, Al Vencimiento y Flexible — con parametros avanzados.
---

# Tablas de Amortizacion

La tabla de amortizacion es el calendario de pagos programados de un prestamo. Define cuanto debe pagar el cliente en cada periodo, desglosando el pago en capital, intereses y, en su caso, cargos por mora. Stellar PLD ofrece cuatro metodos de calculo para generar estas tablas.

## Metodos de Amortizacion

### Metodo Frances (Cuotas Iguales)

El metodo mas utilizado en la industria financiera mexicana. Produce pagos totales iguales durante toda la vida del credito. En los primeros periodos se paga mas interes y menos capital; conforme avanza el credito, la proporcion se invierte.

**Patron de pago**: Pago total constante. Interes decreciente. Capital creciente.

**Ideal para**: La mayoria de creditos simples, hipotecarios y prendarios. Ofrece previsibilidad al cliente porque el pago es siempre el mismo.

### Cuotas Constantes (Capital Constante)

En este metodo, el abono a capital es el mismo en cada periodo. Como el interes se calcula sobre el saldo insoluto (que disminuye), el pago total va decreciendo con el tiempo.

**Patron de pago**: Capital constante. Interes decreciente. Pago total decreciente.

**Ideal para**: Clientes que prefieren pagar mas al inicio y menos conforme avanza el credito. El costo total de intereses es menor que con el metodo Frances.

### Al Vencimiento (Bullet)

El cliente paga unicamente intereses durante la vida del credito. El capital total se paga en un solo pago al final del plazo.

**Patron de pago**: Solo intereses durante el plazo. Capital completo al vencimiento.

**Ideal para**: Creditos puente, financiamiento de proyectos con flujo futuro, o situaciones donde el cliente espera un ingreso importante al final del plazo.

### Flexible (Cuotas Graduales)

Los pagos inician en un nivel bajo (aproximadamente 30% de lo que seria una cuota constante) y crecen de forma lineal hasta el ultimo periodo. Permite al cliente comenzar con pagos accesibles que aumentan gradualmente.

**Patron de pago**: Pagos crecientes. Inicia bajo y crece linealmente.

**Ideal para**: Clientes cuyo ingreso se espera que crezca durante la vida del credito, o negocios en fase de arranque.

## Tabla Comparativa

| Metodo            | Pago Total                  | Capital por Periodo | Interes por Periodo | Costo Total de Intereses | Productos Compatibles     |
| ----------------- | --------------------------- | ------------------- | ------------------- | ------------------------ | ------------------------- |
| Frances           | Constante                   | Creciente           | Decreciente         | Medio                    | Todos los amortizables    |
| Cuotas Constantes | Decreciente                 | Constante           | Decreciente         | Menor                    | Todos los amortizables    |
| Al Vencimiento    | Solo interes + bullet final | Cero hasta el final | Constante           | Mayor                    | Credito Simple, Prendario |
| Flexible          | Creciente                   | Variable            | Variable            | Variable                 | Credito Simple            |

## Parametros Avanzados

Ademas del metodo de calculo, la tabla de amortizacion puede configurarse con parametros avanzados que modifican la estructura de pagos.

### Periodos de Gracia

Permiten establecer un numero de periodos iniciales donde el cliente solo paga intereses, sin abonar a capital. El saldo del credito permanece sin cambios durante la gracia.

| Aspecto                 | Comportamiento                                                       |
| ----------------------- | -------------------------------------------------------------------- |
| Periodos 1 a N (gracia) | Pago = solo intereses. Capital = $0. Saldo sin cambios.              |
| Periodo N+1 en adelante | Amortizacion normal sobre el capital total en los periodos restantes |
| Periodo final           | Saldo = $0                                                           |

:::info Cuando usar periodos de gracia
Los periodos de gracia son utiles cuando el cliente necesita tiempo antes de comenzar a pagar capital — por ejemplo, un negocio nuevo que esta generando sus primeros ingresos, o un proyecto inmobiliario en construccion.
:::

### Pago Globo (Balloon Payment)

Un pago extraordinario al final del plazo que reduce el monto base de la amortizacion regular. La amortizacion se calcula sobre el capital menos el monto del pago globo, y el pago globo se suma al ultimo periodo.

**Ejemplo**: En un credito de $500,000 con pago globo de $100,000, la amortizacion se calcula sobre $400,000 y los $100,000 restantes se pagan en el ultimo periodo.

### Valor Residual

Utilizado principalmente en arrendamientos financieros. Representa el valor del activo que queda al final del contrato y que el cliente puede pagar para adquirir la propiedad del bien.

### Enganche (Pago Inicial)

Porcentaje del monto total que se paga al inicio, antes de que comience la amortizacion. Reduce el capital a financiar.

## Generar vs. Guardar

El sistema ofrece dos acciones distintas para la tabla de amortizacion:

| Accion                         | Descripcion                                               | Cuando usar                                                                               |
| ------------------------------ | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Generar (previsualizacion)** | Calcula la tabla y la muestra sin guardarla en el sistema | Para revisar diferentes escenarios: cambiar metodo, ajustar parametros, comparar opciones |
| **Guardar tabla**              | Persiste la tabla generada y la asocia al prestamo        | Cuando los terminos son definitivos y se desea formalizar el calendario de pagos          |

:::tip Flujo recomendado

1. Genere una previsualizacion con los parametros deseados
2. Revise los montos, fechas y totales
3. Si necesita ajustar, modifique parametros y vuelva a generar
4. Una vez conforme, guarde la tabla definitiva
5. Si ya existe una tabla guardada y necesita actualizarla, use la funcion de regenerar
   :::

## Estructura de la Tabla

Cada periodo de la tabla contiene la siguiente informacion:

| Campo                | Descripcion                                           |
| -------------------- | ----------------------------------------------------- |
| Periodo              | Numero secuencial del pago (1, 2, 3...)               |
| Fecha de vencimiento | Fecha limite para realizar el pago                    |
| Pago total           | Monto total esperado del periodo                      |
| Capital              | Porcion del pago destinada a reducir el saldo         |
| Interes              | Porcion del pago correspondiente al costo del credito |
| Saldo remanente      | Saldo del credito despues del pago                    |
| Cargos por mora      | Monto adicional por pago tardio (inicialmente $0)     |

### Estados de cada Periodo

Conforme se registran y asignan pagos, cada periodo de la tabla cambia de estado:

| Estado    | Significado                                               |
| --------- | --------------------------------------------------------- |
| Pendiente | Sin pago registrado y sin vencimiento                     |
| Parcial   | Se ha abonado una parte pero no el total esperado         |
| Pagado    | El pago cubre la totalidad del periodo                    |
| Vencido   | Paso la fecha de vencimiento sin cubrir el monto completo |

:::warning Sobre periodos vencidos
Un periodo se considera vencido a partir del dia siguiente a su fecha de vencimiento, no en la fecha misma. Los periodos vencidos afectan el calculo de dias de atraso del prestamo y pueden cambiar su estado general (de Vigente a Vencido, Moroso o Cartera Vencida).
:::

## Versionamiento de Tablas

El sistema mantiene un historial de versiones de la tabla de amortizacion. Cuando se necesita actualizar la tabla (por ejemplo, por reestructuracion del credito), se crea una nueva version que:

- Conserva los pagos ya realizados en periodos anteriores
- Actualiza los montos programados para periodos futuros
- Marca la version anterior como inactiva
- Recalcula las metricas del prestamo

Solo la version mas reciente se considera activa para efectos de asignacion de pagos y calculo de metricas.

## Paginas Relacionadas

- [Productos SOFOM](/prestamos/productos) — Metodos de amortizacion compatibles por tipo de producto
- [Originacion de Prestamos](/prestamos/originacion) — Generacion de tabla durante la creacion del prestamo
- [Asignacion de Pagos](/prestamos/asignacion-pagos) — Como se concilian los pagos contra los periodos de la tabla
