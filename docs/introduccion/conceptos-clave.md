---
title: Conceptos Clave
description: Glosario de terminos regulatorios, financieros y tecnicos utilizados en Stellar PLD. Incluye PLD, CNBV, SOFOM, KYC, dictaminacion y mas.
---

# Conceptos Clave

Esta pagina explica los terminos mas importantes que encontraras al usar Stellar PLD. Se organizan en tres categorias: regulatorios, financieros y operativos.

## Terminos regulatorios

| Termino         | Significado                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **PLD**         | **Prevencion de Lavado de Dinero**. Conjunto de obligaciones legales que las entidades financieras deben cumplir para detectar y reportar operaciones sospechosas. En Mexico, esta regulada por la Ley Federal para la Prevencion e Identificacion de Operaciones con Recursos de Procedencia Ilicita. |
| **CNBV**        | **Comision Nacional Bancaria y de Valores**. Autoridad reguladora que supervisa a las instituciones financieras en Mexico, incluyendo las SOFOMes. Es el destinatario de los reportes regulatorios que genera Stellar PLD.                                                                             |
| **SOFOM**       | **Sociedad Financiera de Objeto Multiple**. Tipo de entidad financiera mexicana autorizada para otorgar creditos, arrendamientos y factoraje. Las SOFOMes estan obligadas a cumplir con la normativa PLD y reportar a la CNBV.                                                                         |
| **KYC**         | **Know Your Customer** (Conoce a Tu Cliente). Proceso de identificacion y verificacion de la identidad de los clientes, que incluye recopilar datos personales, documentos de identidad, origen de recursos y actividad economica.                                                                     |
| **CURP**        | **Clave Unica de Registro de Poblacion**. Identificador unico de 18 caracteres asignado a cada persona fisica en Mexico. Es un dato obligatorio en los expedientes KYC.                                                                                                                                |
| **RFC**         | **Registro Federal de Contribuyentes**. Clave fiscal asignada por el SAT a personas fisicas y morales en Mexico. Se utiliza para identificar a clientes ante la autoridad fiscal y regulatoria.                                                                                                        |
| **FATF / GAFI** | **Grupo de Accion Financiera Internacional**. Organismo intergubernamental que establece estandares internacionales contra el lavado de dinero. Publica listas de paises de alto riesgo (lista negra y gris) que Stellar PLD utiliza para la deteccion de alertas.                                     |

## Tipos de operacion regulatoria

Cuando el sistema detecta una alerta y el oficial de cumplimiento la revisa, se clasifica en uno de estos tres tipos:

| Tipo                     | Descripcion                                                                                                                                                    | Cuando aplica                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Operacion Relevante**  | Operacion que supera los umbrales monetarios establecidos por la regulacion. Su reporte a la CNBV es **obligatorio**.                                          | Transacciones individuales mayores a $10,000 USD, volumenes mensuales que superan umbrales, transacciones en efectivo por encima del limite. |
| **Operacion Inusual**    | Operacion que no coincide con el perfil transaccional del cliente o presenta patrones sospechosos. Requiere analisis y, si se confirma, reporte a la CNBV.     | Sobrepagos, pagos anticipados completos, transacciones en moneda extranjera no justificadas, actividad economica de alto riesgo.             |
| **Preocupacion Interna** | Hallazgo identificado internamente por el area de cumplimiento que, sin ser necesariamente una operacion del cliente, amerita documentacion y posible reporte. | Inconsistencias en documentacion, comportamientos atipicos del personal, situaciones que el oficial de cumplimiento considera relevantes.    |

::: info
La **dictaminacion** es el proceso mediante el cual el oficial de cumplimiento revisa una alerta, analiza la evidencia disponible y determina si amerita generar un reporte regulatorio. Cada alerta pasa por este proceso antes de convertirse (o no) en un reporte CNBV.
:::

## Terminos financieros

| Termino                   | Significado                                                                                                                                                                                                                                                          |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Producto**              | Tipo de credito o servicio financiero que ofrece la SOFOM. Stellar PLD soporta 7 tipos de producto SOFOM: credito simple, cuenta corriente, arrendamiento financiero, arrendamiento puro, factoraje financiero, credito revolvente y credito de habilitacion o avio. |
| **Instancia de producto** | Un credito especifico otorgado a un cliente bajo un tipo de producto. Por ejemplo, si "Credito Simple" es el producto, entonces el credito #PI-000412 otorgado a Juan Perez es una instancia de ese producto.                                                        |
| **Amortizacion**          | Tabla que detalla el calendario de pagos de un credito: fechas de pago, monto de capital, intereses, IVA y saldo restante por cada periodo. Stellar PLD soporta multiples metodos de calculo.                                                                        |
| **Transaccion**           | Cualquier movimiento financiero registrado en el sistema: disposiciones (cuando el cliente recibe el dinero del credito), pagos, abonos o ajustes.                                                                                                                   |
| **Asignacion de pagos**   | Proceso de aplicar un pago recibido a los conceptos correspondientes de la tabla de amortizacion: capital, intereses ordinarios, intereses moratorios, IVA, comisiones, etc.                                                                                         |
| **Perfil transaccional**  | Registro del comportamiento financiero esperado de un cliente: montos tipicos, frecuencia de operaciones, tipo de transacciones habituales. Se utiliza como referencia para detectar operaciones inusuales.                                                          |

## Terminos operativos de la plataforma

| Termino                     | Significado                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Alerta**                  | Notificacion generada automaticamente por el sistema cuando detecta una condicion que requiere revision. Las alertas se crean con estado **Pendiente** y deben ser revisadas por el oficial de cumplimiento. |
| **Reporte**                 | Documento en formato CSV con 36 columnas que se genera a partir de alertas dictaminadas. Es el archivo que se envia a la CNBV como parte de las obligaciones regulatorias.                                   |
| **Lista negra (blacklist)** | Catalogo de personas y entidades identificadas como de alto riesgo. El sistema compara automaticamente a los clientes nuevos y existentes contra esta lista para generar alertas.                            |
| **Matriz de riesgo**        | Herramienta que evalua el nivel de riesgo de cada cliente con base en multiples factores: actividad economica, ubicacion geografica, volumen de operaciones, pais de origen, entre otros.                    |
| **Evaluacion de riesgo**    | Calificacion individual asignada a un cliente como resultado de la matriz de riesgo. Los clientes con evaluacion de alto riesgo generan alertas automaticas.                                                 |
| **Dashboard**               | Pantalla de inicio que muestra un resumen visual del estado de la plataforma. Existen dos dashboards: el **Dashboard PLD** (alertas y cumplimiento) y el **Dashboard de Cartera** (prestamos y cobranza).    |

::: details Umbrales de deteccion de alertas
Los servicios de deteccion de Stellar PLD monitorean umbrales como:

| Concepto                            | Umbral         |
| ----------------------------------- | -------------- |
| Transaccion individual              | > $10,000 USD  |
| Volumen mensual (persona fisica)    | > $500,000 MXN |
| Volumen mensual (persona moral)     | > $300,000 MXN |
| Transacciones en efectivo mensuales | > $7,500 USD   |
| Pagos con cheque                    | > $10,000 MXN  |
| Pagos excesivos al mes              | > 5 pagos      |

Estos umbrales son configurables por el administrador de la SOFOM. Para mas detalle, consulta [Alertas](/alertas/).
:::

## Paginas relacionadas

- [¿Que es Stellar PLD?](/introduccion/) — Vision general de la plataforma
- [Primeros Pasos](/introduccion/primeros-pasos) — Como ingresar y orientarte
- [Alertas](/alertas/) — Sistema de deteccion de alertas
- [Reportes](/reportes/) — Generacion de reportes CNBV
- [Roles y Permisos](/roles/) — Permisos por rol
