---
title: Preocupaciones Internas
description: Reporte de preocupaciones internas (operaciones internas preocupantes) para la CNBV. Periodo de investigacion de 60 dias, ventana de reporte de 4 dias y documentacion requerida.
---

# Preocupaciones Internas

Las preocupaciones internas — tambien conocidas como operaciones internas preocupantes — surgen cuando un miembro del equipo de la SOFOM identifica una situacion que genera inquietud sobre la conducta de un cliente, incluso si no existe una alerta automatica que la respalde. Este tipo de reporte refleja la vigilancia activa del personal de la institucion.

## Que es una Preocupacion Interna

A diferencia de las operaciones relevantes (que se basan en umbrales) y las inusuales (que se basan en patrones detectados por el sistema), las preocupaciones internas nacen de la **observacion directa** del personal:

- Un ejecutivo de credito nota que un cliente cambia repetidamente su historia sobre el origen de sus recursos
- El area de cobranza detecta que un cliente realiza pagos anticipados significativos sin justificacion aparente
- Un analista observa inconsistencias entre la documentacion entregada y el comportamiento financiero del cliente
- El oficial de cumplimiento identifica vinculos no declarados entre clientes aparentemente independientes

:::info Cuando usar Preocupacion Interna vs. Operacion Inusual
La diferencia principal es el **origen de la deteccion**:

- **Operacion Inusual**: El sistema detecta un patron y genera una alerta automatica. El oficial de cumplimiento la revisa y determina si es sospechosa.
- **Preocupacion Interna**: Una persona de la organizacion observa algo preocupante y lo escala al oficial de cumplimiento, quien investiga y determina si debe reportarse.

Si el sistema ya genero una alerta, use el flujo de operacion inusual. Si la preocupacion surge de una observacion humana sin alerta previa, use preocupacion interna.
:::

## Plazos Regulatorios

Las preocupaciones internas tienen un esquema de plazos en dos etapas:

| Etapa             | Plazo             | Descripcion                                                                                                                  |
| ----------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Investigacion** | 60 dias naturales | Desde que se recibe la preocupacion, el oficial de cumplimiento tiene hasta 60 dias para investigar y documentar el caso     |
| **Reporte**       | 4 dias habiles    | Una vez concluida la investigacion (o al vencer los 60 dias), la SOFOM tiene 4 dias habiles para enviar el reporte a la CNBV |

:::warning No exceda los 60 dias
El periodo de investigacion es un maximo, no un objetivo. Si la investigacion concluye antes de los 60 dias, el plazo de 4 dias para reportar comienza a contar desde la conclusion de la investigacion.
:::

## Proceso de Investigacion

### 1. Recepcion de la preocupacion

Cualquier empleado de la SOFOM puede escalar una preocupacion al oficial de cumplimiento. En Stellar PLD, esto se registra como una alerta de tipo **CONCERNING**.

### 2. Documentacion inicial

El oficial de cumplimiento debe documentar:

- Quien reporto la preocupacion y en que fecha
- Descripcion detallada de la situacion observada
- Cliente(s) involucrado(s)
- Operaciones o comportamientos especificos que generan la preocupacion

### 3. Investigacion

Durante los 60 dias de plazo, el oficial de cumplimiento:

- Revisa el historial transaccional completo del cliente
- Analiza el perfil KYC y la documentacion en expediente
- Verifica si existen alertas previas asociadas al mismo cliente
- Consulta fuentes externas si es necesario (listas de control, registros publicos)
- Evalua si el comportamiento tiene una explicacion legitima

### 4. Dictaminacion

Al concluir la investigacion, el oficial de cumplimiento determina:

- **Reportar**: La preocupacion se confirma y se genera el reporte para la CNBV
- **Descartar**: La investigacion no encontro elementos suficientes — se documenta la justificacion detallada

## Contenido del Reporte

El reporte de preocupaciones internas utiliza las 36 columnas estandar e incluye campos de descripcion:

| Campo                                 | Valor                                                                             |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| TIPO_REPORTE (columna 1)              | `3`                                                                               |
| DESCRIPCION_DE_LA_ALERTA (columna 35) | Descripcion de la situacion que genero la preocupacion                            |
| RAZONES_INUSUALIDAD (columna 36)      | Hallazgos de la investigacion y razones para el reporte (maximo 4,000 caracteres) |

:::tip Calidad de la documentacion
La CNBV valora especialmente la profundidad del analisis en los reportes de preocupaciones internas. Una descripcion detallada y bien fundamentada demuestra la madurez del programa de cumplimiento de la SOFOM. Incluya en la columna 36:

- Los hechos observados de forma objetiva
- Las fuentes consultadas durante la investigacion
- La conclusion del analisis y por que se considera reportable
  :::

## Documentacion que Debe Conservar

Independientemente de si la preocupacion se reporta o se descarta, la SOFOM debe conservar:

- El registro original de la preocupacion con fecha y autor
- Las notas de investigacion del oficial de cumplimiento
- Los documentos y evidencias revisados durante la investigacion
- La decision final con su justificacion
- El acuse de envio a la CNBV (si se reporto)

Esta documentacion debe estar disponible para auditorias internas y visitas de inspeccion de la CNBV durante el periodo que la regulacion establezca.

## Paginas Relacionadas

- [Reportes Regulatorios](/reportes/) — Vision general del sistema de reportes
- [Operaciones Relevantes](/reportes/operaciones-relevantes) — Reporte trimestral de operaciones con umbrales
- [Operaciones Inusuales](/reportes/operaciones-inusuales) — Reporte urgente de operaciones sospechosas
- [Estructura de Columnas](/reportes/estructura-columnas) — Detalle de las 36 columnas del CSV
- [Generacion y Envio](/reportes/generacion-envio) — Guia paso a paso
