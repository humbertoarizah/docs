---
title: Generacion y Envio de Reportes
description: Guia paso a paso para generar, revisar y enviar reportes regulatorios a la CNBV desde Stellar PLD. Seleccion de periodo, descarga del CSV, errores comunes y proceso de envio.
---

# Generacion y Envio de Reportes

Esta guia describe el proceso completo para generar un reporte regulatorio en Stellar PLD, revisarlo y enviarlo a la CNBV. El proceso es el mismo para los tres tipos de reporte (Relevante, Inusual y Preocupacion Interna), con variaciones menores que se indican en cada paso.

## Requisitos Previos

Antes de generar un reporte, verifique que:

- Existen alertas **dictaminadas** pendientes de reporte para el periodo y tipo seleccionado
- Los datos de los clientes involucrados estan **completos** en el sistema (RFC, CURP, domicilio, actividad economica)
- Para reportes de tipo Inusual y Preocupacion Interna, las alertas incluyen **descripcion** y **razones de inusualidad**
- Tiene el rol de **Oficial de Cumplimiento** o superior en la plataforma

## Paso 1: Acceder al Modulo de Reportes

Desde el menu principal de Stellar PLD, navegue a la seccion **Reportes**. Aqui encontrara la lista de reportes generados previamente y la opcion para crear uno nuevo.

## Paso 2: Seleccionar Tipo y Periodo

Al iniciar la generacion de un nuevo reporte, seleccione:

- **Tipo de reporte**: Operacion Relevante, Operacion Inusual o Preocupacion Interna
- **Periodo**: El mes y ano que desea cubrir (formato AAAA-MM)

El sistema mostrara el numero de alertas elegibles para el tipo y periodo seleccionado. Si no hay alertas disponibles, no sera posible generar el reporte.

:::info Periodo vs. plazo de entrega
El **periodo** del reporte indica el mes que cubre (por ejemplo, enero 2025). El **plazo de entrega** depende del tipo de reporte:

- Relevantes: trimestral (10 dias habiles tras cierre del trimestre)
- Inusuales: 24 horas desde la deteccion
- Preocupaciones Internas: 4 dias habiles tras concluir la investigacion
  :::

## Paso 3: Generar el Reporte

Al confirmar la generacion, el sistema realiza automaticamente las siguientes acciones:

1. Crea un registro del reporte con estatus **En Proceso**
2. Reune todas las alertas elegibles (dictaminadas, con resolucion de reporte, del tipo y periodo seleccionado)
3. Obtiene las transacciones y datos del cliente para cada alerta
4. Construye las filas del CSV aplicando la [estructura de 36 columnas](/reportes/estructura-columnas)
5. Deduplica transacciones dentro de cada alerta
6. Formatea todo el texto en mayusculas y limpia caracteres especiales
7. Genera el archivo CSV con codificacion UTF-8 y BOM
8. Almacena el archivo y actualiza el estatus a **Completado**
9. Marca las alertas incluidas como **Reportadas**

El proceso toma unos segundos. Al finalizar, el reporte aparecera en la lista con estatus de borrador.

## Paso 4: Revisar el Reporte

:::warning Revise siempre antes de enviar
Nunca envie un reporte a la CNBV sin revisarlo. Una vez enviado, las correcciones implican un proceso formal de rectificacion ante la autoridad. Es mucho mas sencillo corregir errores antes del envio.
:::

Puntos a verificar durante la revision:

| Aspecto                   | Que revisar                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| **Numero de filas**       | Que corresponda con el numero esperado de operaciones del periodo                                |
| **Datos del cliente**     | RFC, CURP, nombre completo, domicilio — que esten completos y correctos                          |
| **Montos**                | Que los montos coincidan con las transacciones originales                                        |
| **Fechas**                | Que las fechas de operacion y deteccion sean correctas                                           |
| **Tipo de reporte**       | Que el valor de TIPO_REPORTE sea el correcto (1, 2 o 3)                                          |
| **Periodo**               | Que el PERIODO_REPORTE corresponda al mes seleccionado                                           |
| **Descripciones**         | Para Inusuales y Preocupaciones: que las columnas 35 y 36 contengan informacion clara y completa |
| **Personas relacionadas** | Si aplica, que los datos de las columnas 29-34 sean correctos                                    |

## Paso 5: Descargar el Archivo

Una vez satisfecho con la revision, descargue el archivo CSV desde la plataforma. El sistema genera un enlace de descarga temporal (valido por 1 hora).

El archivo descargado tendra las siguientes caracteristicas:

- Nombre: incluye el tipo de reporte, periodo y fecha de generacion
- Formato: CSV con delimitador de punto y coma
- Codificacion: UTF-8 con BOM
- Contenido: texto en mayusculas sin caracteres especiales

## Paso 6: Enviar a la CNBV

El envio del reporte se realiza directamente en el **portal de la CNBV** (fuera de Stellar PLD):

1. Ingrese al portal de la CNBV con las credenciales de su SOFOM
2. Navegue a la seccion de carga de reportes PLD
3. Seleccione el tipo de reporte que esta enviando
4. Cargue el archivo CSV descargado
5. Confirme el envio y obtenga el **folio de acuse**

## Paso 7: Registrar el Envio en Stellar PLD

Tras enviar el reporte a la CNBV, regrese a Stellar PLD y registre el envio:

- Ingrese el **folio de acuse** proporcionado por la CNBV
- Confirme la **fecha de envio**
- El sistema actualizara el estatus del reporte a **Enviado**
- Las alertas incluidas quedaran registradas con el folio y fecha de reporte

Esto completa la pista de auditoria del ciclo de vida del reporte.

## Errores Comunes y Como Resolverlos

| Error                                    | Causa probable                                                          | Solucion                                                                                            |
| ---------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| No aparecen alertas elegibles            | Las alertas no estan dictaminadas o ya fueron incluidas en otro reporte | Verifique que las alertas tengan estatus **Dictaminada** con resolucion de **Reportar**             |
| Datos de cliente incompletos             | Falta RFC, CURP u otros campos obligatorios                             | Complete el expediente KYC del cliente antes de regenerar el reporte                                |
| Columnas 35-36 vacias en reporte Inusual | La alerta no tiene descripcion ni razones de inusualidad                | Regrese a la alerta, agregue la descripcion y razones, y regenere el reporte                        |
| Caracteres extraños en el CSV            | Problema de codificacion al abrir con Excel                             | Abra el archivo especificando codificacion UTF-8, o verifique que el BOM este presente              |
| Numero de filas incorrecto               | Deduplicacion de transacciones o alertas con multiples transacciones    | Revise las [reglas de deduplicacion](/reportes/estructura-columnas) — es el comportamiento esperado |
| Reporte en estatus fallido               | Error durante la generacion (datos incompletos o problema tecnico)      | Revise el detalle del error en la plataforma y corrija los datos antes de reintentar                |

## Regeneracion de Reportes

Si detecta errores despues de generar un reporte pero **antes de enviarlo** a la CNBV:

1. Corrija los datos de origen (alertas, expedientes de clientes)
2. Regenere el reporte desde la plataforma
3. El reporte anterior quedara marcado como **Sustituido**
4. El nuevo reporte contendra los datos actualizados

:::danger Despues del envio a la CNBV
Si ya envio el reporte a la CNBV y detecta errores, debera seguir el proceso formal de rectificacion ante la autoridad. Regenerar el reporte en Stellar PLD no corrige lo ya enviado a la CNBV.
:::

## Paginas Relacionadas

- [Reportes Regulatorios](/reportes/) — Vision general del sistema de reportes
- [Estructura de Columnas](/reportes/estructura-columnas) — Referencia completa de las 36 columnas
- [Operaciones Relevantes](/reportes/operaciones-relevantes) — Plazos y criterios del reporte trimestral
- [Operaciones Inusuales](/reportes/operaciones-inusuales) — Flujo urgente de 24 horas
- [Preocupaciones Internas](/reportes/preocupaciones-internas) — Investigacion y reporte de hallazgos internos
- [Dictaminacion](/alertas/dictaminacion) — Proceso previo de revision de alertas
