---
title: Originacion de Prestamos
description: Proceso paso a paso para crear un nuevo prestamo en Stellar PLD — desde la seleccion del cliente hasta la aprobacion y desembolso.
---

# Originacion de Prestamos

La originacion es el proceso mediante el cual se crea un prestamo concreto (instancia de producto) para un cliente especifico. Este proceso asegura que el credito cumpla con las restricciones de la plantilla de producto, los requisitos KYC del cliente y las politicas internas de la SOFOM.

## Flujo de Originacion

El proceso de originacion sigue estos pasos:

| Paso | Accion                     | Descripcion                                                      |
| ---- | -------------------------- | ---------------------------------------------------------------- |
| 1    | Seleccion de cliente       | Elegir o crear el cliente que recibira el credito                |
| 2    | Verificacion KYC           | Confirmar que el cliente cumple con requisitos de identificacion |
| 3    | Seleccion de producto      | Elegir la plantilla de producto adecuada                         |
| 4    | Definicion de terminos     | Establecer monto, tasa, plazo y frecuencia de pago               |
| 5    | Generacion de amortizacion | Generar la tabla de pagos programados                            |
| 6    | Revision y aprobacion      | Evaluar y autorizar el credito                                   |
| 7    | Desembolso                 | Liberar los fondos al cliente                                    |

## Paso 1: Seleccion del Cliente

Antes de crear un prestamo, es necesario contar con un cliente registrado en el sistema. El cliente debe tener su expediente completo con toda la informacion requerida por la normativa PLD.

:::warning Requisitos previos del cliente
No es posible crear una instancia de credito para un cliente que no haya completado su proceso de alta y verificacion KYC. El sistema validara que el expediente del cliente contenga la informacion minima requerida antes de permitir la creacion del prestamo.
:::

### Informacion requerida del cliente

- Datos de identificacion (nombre completo, fecha de nacimiento, nacionalidad)
- Documento de identidad oficial vigente
- Domicilio comprobado
- Actividad economica y ocupacion
- Nivel de riesgo asignado (bajo, medio, alto)
- Estatus de PEP (Persona Expuesta Politicamente), si aplica
- Resultado de screening contra listas negras

Para mas detalles sobre el proceso de alta de clientes, consulte la seccion de [Conceptos Clave](/introduccion/conceptos-clave).

## Paso 2: Verificacion KYC

El sistema valida automaticamente que el cliente cuente con:

- Expediente de identificacion completo
- Evaluacion de riesgo actualizada
- Sin coincidencias activas en listas de personas bloqueadas
- Documentacion vigente (no expirada)

Si alguno de estos requisitos no se cumple, el sistema no permitira avanzar con la creacion del prestamo.

## Paso 3: Seleccion de Producto

El oficial de credito selecciona la plantilla de producto que mejor se adapte a las necesidades del cliente. Solo se muestran los productos marcados como disponibles.

:::tip Elegir el producto correcto
Considere estos factores al seleccionar el producto:

- **Necesidad del cliente**: Capital de trabajo, adquisicion de activos, liquidez
- **Capacidad de pago**: Determina el monto y plazo adecuados
- **Tipo de garantia disponible**: Algunos productos requieren garantia real
- **Tratamiento fiscal deseado**: Especialmente relevante para arrendamientos
  :::

Para conocer las caracteristicas de cada tipo de producto, consulte [Productos SOFOM](/prestamos/productos).

## Paso 4: Definicion de Terminos

Una vez seleccionado el producto, se establecen los terminos especificos del prestamo. Cada valor debe respetar las restricciones definidas en la plantilla del producto.

| Campo                | Descripcion                      | Restriccion                                          |
| -------------------- | -------------------------------- | ---------------------------------------------------- |
| Monto del credito    | Cantidad a financiar             | No puede exceder el monto maximo del producto        |
| Tasa de interes      | Tasa anual aplicable             | Debe ser mayor o igual a la tasa minima del producto |
| Plazo                | Duracion en meses                | No puede exceder el plazo maximo del producto        |
| Frecuencia de pago   | Periodicidad de los pagos        | Segun las opciones del producto                      |
| Fecha de apertura    | Fecha de inicio del credito      | Fecha del desembolso                                 |
| Fecha de vencimiento | Fecha del ultimo pago programado | Calculada automaticamente segun plazo y frecuencia   |

### Frecuencias de Pago Disponibles

| Frecuencia | Dias entre pagos | Uso tipico                           |
| ---------- | ---------------- | ------------------------------------ |
| Diaria     | 1                | Planes de pago diario                |
| Semanal    | 7                | Microcreditos                        |
| Quincenal  | 15               | Alineado con nomina                  |
| Mensual    | 30               | Estandar para la mayoria de creditos |
| Bimestral  | 60               | Creditos con pagos espaciados        |
| Trimestral | 90               | Creditos empresariales               |
| Semestral  | 182              | Creditos a largo plazo               |
| Anual      | 365              | Creditos hipotecarios especiales     |

:::info Numero de producto
Al crear la instancia, el sistema genera automaticamente un numero de producto unico con formato "A-123-456-789". Este numero identifica al prestamo de forma univoca en todo el sistema y en los reportes regulatorios.
:::

## Paso 5: Generacion de Amortizacion

Con los terminos definidos, se genera la tabla de amortizacion que detalla cada pago programado. El sistema ofrece una funcion de **previsualizacion** que permite revisar la tabla antes de guardarla.

- **Generar (previsualizacion)**: Calcula la tabla sin guardarla. Permite ajustar parametros y volver a generar.
- **Guardar tabla**: Persiste la tabla definitiva asociada a la instancia del prestamo.

Para conocer los metodos de calculo disponibles y parametros avanzados, consulte [Tablas de Amortizacion](/prestamos/amortizacion).

## Paso 6: Revision y Aprobacion

El prestamo pasa por un flujo de aprobacion que puede incluir multiples niveles segun las politicas de la SOFOM:

| Estado            | Descripcion                             |
| ----------------- | --------------------------------------- |
| Creado            | Solicitud registrada en el sistema      |
| Enviado a Estudio | Remitido al area de analisis crediticio |
| En Estudio        | Bajo evaluacion del comite de credito   |
| Aprobado          | Autorizado para desembolso              |
| Rechazado         | No autorizado (con motivo registrado)   |

:::warning Documentacion de respaldo
Es responsabilidad del oficial de credito asegurarse de que toda la documentacion de respaldo este completa antes de enviar la solicitud a estudio. Esto incluye: contrato firmado, pagare, tabla de amortizacion, comprobantes del cliente y, en su caso, avaluo de garantias.
:::

## Paso 7: Desembolso

Una vez aprobado el credito, el sistema:

1. Cambia el estado de la instancia a "En Proceso de Desembolso"
2. Crea automaticamente una **transaccion de desembolso** por el monto total del credito
3. Establece el saldo actual (`currentBalance`) igual al monto del credito
4. Al completarse el desembolso, el estado cambia a "Vigente"

A partir de este momento, el prestamo esta activo y el sistema comienza a monitorear los pagos contra la tabla de amortizacion.

## Acciones Automaticas al Crear una Instancia

Al momento de crear la instancia de producto, el sistema ejecuta automaticamente:

| Accion automatica               | Descripcion                                                        |
| ------------------------------- | ------------------------------------------------------------------ |
| Transaccion de desembolso       | Se registra el desembolso como primera transaccion                 |
| Calculo de metricas iniciales   | Saldo actual, proxima fecha de pago, volumen mensual esperado      |
| Vinculacion con cliente y SOFOM | Se establece la relacion entre la instancia, el cliente y la SOFOM |

:::tip Validacion antes de continuar
Antes de confirmar la creacion del prestamo, verifique que:

- El monto, tasa y plazo estan dentro de los limites del producto
- La tabla de amortizacion refleja correctamente los terminos pactados
- El cliente tiene expediente KYC completo y vigente
- La documentacion de respaldo esta completa
  :::

## Paginas Relacionadas

- [Productos SOFOM](/prestamos/productos) — Tipos de productos disponibles
- [Tablas de Amortizacion](/prestamos/amortizacion) — Metodos de calculo para la tabla de pagos
- [Transacciones](/prestamos/transacciones) — Registro de pagos y desembolsos
- [Conceptos Clave](/introduccion/conceptos-clave) — Gestion de expedientes de clientes
