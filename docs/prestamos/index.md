---
title: Ciclo de Vida de Prestamos
description: Vision general del ciclo completo de un prestamo en Stellar PLD — desde la configuracion del producto hasta la liquidacion total.
---

# Ciclo de Vida de Prestamos

Stellar PLD gestiona el ciclo completo de operaciones crediticias de una SOFOM, desde la definicion de productos financieros hasta la liquidacion de cada prestamo individual. Este modulo es el corazon operativo del sistema y se conecta directamente con la [deteccion de alertas PLD](/alertas/).

## Flujo General

El ciclo de vida de un prestamo sigue cinco etapas principales:

| Etapa            | Descripcion                                                           | Responsable        |
| ---------------- | --------------------------------------------------------------------- | ------------------ |
| 1. Producto      | Definir la plantilla del producto crediticio (tasas, plazos, limites) | Administrador      |
| 2. Instancia     | Crear un prestamo concreto para un cliente a partir de la plantilla   | Oficial de credito |
| 3. Amortizacion  | Generar o cargar la tabla de pagos programados                        | Oficial de credito |
| 4. Transacciones | Registrar pagos, desembolsos y ajustes                                | Operador / Sistema |
| 5. Asignacion    | Conciliar cada pago contra los periodos de la tabla de amortizacion   | Operador           |

:::info Producto vs. Instancia
Un **producto** es la plantilla general (por ejemplo, "Credito Simple a 24 meses, tasa minima 12%"). Una **instancia** es el prestamo concreto otorgado a un cliente especifico con montos, tasas y plazos definidos. Un solo producto puede tener multiples instancias activas.
:::

## Conceptos Clave

### Plantillas de Producto

Las plantillas definen las reglas del juego: tipo de credito, rango de tasas permitido, monto maximo, plazo maximo y metodos de amortizacion disponibles. Una vez configurada, la plantilla sirve como base para crear multiples prestamos individuales.

### Instancias de Producto (Prestamos)

Cada instancia representa un prestamo real otorgado a un cliente. Hereda las restricciones de la plantilla pero tiene sus propios valores especificos: monto del credito, tasa de interes, plazo, frecuencia de pago y fechas de apertura y vencimiento.

### Estados del Prestamo

Cada instancia de prestamo pasa por un flujo de estados que refleja su situacion actual:

| Estado                   | Significado                                |
| ------------------------ | ------------------------------------------ |
| Creado                   | Prestamo registrado, pendiente de revision |
| Enviado a Estudio        | En proceso de evaluacion crediticia        |
| En Estudio               | Bajo analisis del comite                   |
| Aprobado                 | Autorizado para desembolso                 |
| Rechazado                | No autorizado                              |
| En Proceso de Desembolso | Fondos en transito                         |
| Vigente                  | Prestamo activo, pagos al corriente        |
| Vencido                  | Atraso de 1 a 30 dias                      |
| Moroso                   | Atraso de 31 a 90 dias                     |
| Cartera Vencida          | Atraso mayor a 90 dias                     |
| Liquidado                | Saldo completamente pagado                 |

:::warning Impacto en alertas PLD
Cada cambio de estado y cada asignacion de pago confirmada activa los 19 servicios de deteccion de alertas del sistema. Los prestamos en estados de atraso generan alertas especificas que deben ser revisadas por el oficial de cumplimiento.
:::

## Conexion con el Sistema PLD

El modulo de prestamos no opera de forma aislada. Cada transaccion registrada y cada asignacion confirmada alimenta automaticamente el motor de deteccion de alertas, que evalua:

- Patrones de pago inusuales
- Montos que exceden el perfil del cliente
- Pagos anticipados significativos
- Transacciones en efectivo por encima de umbrales regulatorios
- Operaciones fraccionadas (structuring)

## Paginas de esta Seccion

| Pagina                                             | Contenido                                             |
| -------------------------------------------------- | ----------------------------------------------------- |
| [Productos SOFOM](/prestamos/productos)            | Los 7 tipos de productos financieros y sus categorias |
| [Originacion de Prestamos](/prestamos/originacion) | Proceso paso a paso para crear un nuevo prestamo      |
| [Tablas de Amortizacion](/prestamos/amortizacion)  | Los 4 metodos de calculo y parametros avanzados       |
| [Transacciones](/prestamos/transacciones)          | Registro de pagos, desembolsos y ajustes              |
| [Asignacion de Pagos](/prestamos/asignacion-pagos) | Conciliacion de pagos contra la tabla de amortizacion |

:::tip Navegacion recomendada
Si es la primera vez que consulta esta seccion, le recomendamos seguir el orden de las paginas tal como aparecen arriba. Cada una corresponde a una etapa del ciclo de vida y se construye sobre la anterior.
:::
