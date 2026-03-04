---
title: Reportes Regulatorios
description: Vision general del sistema de reportes regulatorios CNBV en Stellar PLD. Tipos de reporte, ciclo de vida, plazos de entrega y responsabilidades del oficial de cumplimiento.
---

# Reportes Regulatorios

Los reportes regulatorios son el producto final del proceso de cumplimiento PLD. Representan la comunicacion formal entre la SOFOM y la CNBV sobre operaciones que requieren atencion regulatoria. Stellar PLD automatiza la generacion de estos reportes en el formato CSV de 36 columnas que la autoridad exige.

## Por que existen los reportes regulatorios

La Ley Federal para la Prevencion e Identificacion de Operaciones con Recursos de Procedencia Ilicita (Ley PLD) obliga a las SOFOMes a reportar a la CNBV toda operacion que supere umbrales regulatorios, presente patrones sospechosos o genere preocupaciones internas en el area de cumplimiento.

No reportar estas operaciones, o hacerlo fuera de los plazos establecidos, puede resultar en sanciones administrativas significativas para la institucion y su oficial de cumplimiento.

## Tipos de Reporte

Stellar PLD genera tres tipos de reporte, cada uno con plazos y criterios distintos:

| Tipo                                                             | Descripcion                                              | Plazo de entrega                                       | Origen                                             |
| ---------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------- |
| [**Operaciones Relevantes**](/reportes/operaciones-relevantes)   | Operaciones que superan umbrales monetarios regulatorios | Trimestral (10 dias habiles tras cierre del trimestre) | Alertas tipo RELEVANT dictaminadas automaticamente |
| [**Operaciones Inusuales**](/reportes/operaciones-inusuales)     | Operaciones con patrones sospechosos o inconsistentes    | 24 horas desde la deteccion                            | Alertas tipo UNUSUAL dictaminadas manualmente      |
| [**Preocupaciones Internas**](/reportes/preocupaciones-internas) | Hallazgos internos del area de cumplimiento              | 60 dias de investigacion + 4 dias para reportar        | Alertas tipo CONCERNING dictaminadas manualmente   |

:::warning Plazos de entrega
Cada tipo de reporte tiene un plazo de entrega distinto ante la CNBV. Las operaciones inusuales tienen el plazo mas critico: **24 horas** desde la deteccion. Consulte la pagina de cada tipo para conocer los detalles.
:::

## Ciclo de Vida de un Reporte

Todo reporte sigue un flujo estructurado de cuatro etapas:

### 1. Dictaminacion de alertas

Antes de generar un reporte, las alertas deben pasar por el proceso de [dictaminacion](/alertas/dictaminacion). El oficial de cumplimiento revisa cada alerta y determina si debe reportarse a la CNBV o descartarse con justificacion.

Las alertas de tipo **Relevante** se dictaminan automaticamente — el sistema las marca para reporte sin intervencion manual.

### 2. Generacion del reporte

Una vez que existen alertas dictaminadas pendientes de reporte, el oficial de cumplimiento genera el archivo CSV desde la plataforma. El sistema:

- Reune todas las alertas elegibles del periodo seleccionado
- Construye las filas del CSV con la estructura de 36 columnas
- Deduplica transacciones dentro de cada alerta
- Genera el archivo en formato UTF-8 con delimitadores de punto y coma

### 3. Revision

El reporte generado queda en estatus **Borrador**. El oficial de cumplimiento debe revisar el contenido antes de enviarlo — verificar que los datos del cliente, montos y fechas sean correctos.

### 4. Envio a la CNBV

Tras la revision, el oficial descarga el archivo CSV y lo sube manualmente al portal de la CNBV. Una vez enviado, el reporte se marca como **Enviado** en la plataforma y las alertas incluidas quedan registradas como reportadas.

## Estatus del Reporte

| Estatus                                  | Descripcion                             |
| ---------------------------------------- | --------------------------------------- |
| <Badge type="warning" text="Borrador" /> | Reporte generado, pendiente de revision |
| <Badge type="info" text="Revisado" />    | Aprobado por el oficial de cumplimiento |
| <Badge type="tip" text="Enviado" />      | Entregado a la CNBV con folio de acuse  |

## Quien es Responsable

El **Oficial de Cumplimiento** es el responsable directo de:

- Dictaminar las alertas dentro de los plazos regulatorios
- Generar los reportes con la periodicidad correcta
- Revisar el contenido antes del envio
- Enviar los reportes a la CNBV a traves de su portal
- Conservar los acuses de recibo y folios de envio

:::tip Pista de auditoria
Stellar PLD registra automaticamente quien genero cada reporte, cuando fue generado y cuando fue marcado como enviado. Esta informacion queda disponible para auditorias internas y externas.
:::

## Formato del Archivo

Todos los reportes se generan como archivos CSV con las siguientes caracteristicas:

- **Codificacion**: UTF-8 con BOM (necesario para compatibilidad con caracteres especiales)
- **Delimitador**: Punto y coma (`;`)
- **Columnas**: 36 columnas estandarizadas por la CNBV
- **Texto**: Convertido a mayusculas, sin caracteres especiales ni saltos de linea

Para el detalle completo de cada columna, consulte la [Estructura de Columnas](/reportes/estructura-columnas).

## Paginas Relacionadas

- [Operaciones Relevantes](/reportes/operaciones-relevantes) — Reporte trimestral de operaciones que superan umbrales
- [Operaciones Inusuales](/reportes/operaciones-inusuales) — Reporte urgente de operaciones sospechosas
- [Preocupaciones Internas](/reportes/preocupaciones-internas) — Reporte de hallazgos internos de cumplimiento
- [Estructura de Columnas](/reportes/estructura-columnas) — Detalle tecnico de las 36 columnas del CSV
- [Generacion y Envio](/reportes/generacion-envio) — Guia paso a paso para generar y entregar reportes
- [Dictaminacion](/alertas/dictaminacion) — Proceso previo de revision de alertas
