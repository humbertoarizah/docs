---
title: Operaciones Inusuales
description: Reporte de operaciones inusuales con plazo de 24 horas para la CNBV. Identificacion de patrones sospechosos, flujo de urgencia y consecuencias por incumplimiento.
---

# Operaciones Inusuales

Las operaciones inusuales son aquellas que presentan patrones sospechosos, inconsistentes con el perfil del cliente o que no tienen una explicacion economica razonable. A diferencia de las operaciones relevantes, estas requieren la **valoracion profesional** del oficial de cumplimiento para determinar si deben reportarse.

:::danger Plazo critico: 24 horas
Una vez que el oficial de cumplimiento determina que una operacion es inusual, la SOFOM tiene **24 horas** para enviar el reporte a la CNBV. Este es el plazo mas estricto de todos los tipos de reporte.
:::

## Que Hace Inusual a una Operacion

Una operacion puede considerarse inusual cuando presenta una o mas de las siguientes caracteristicas:

- **Inconsistencia con el perfil**: El monto, frecuencia o tipo de operacion no corresponde con la actividad economica declarada del cliente
- **Fraccionamiento**: Division deliberada de operaciones para evadir umbrales de deteccion
- **Patrones atipicos**: Cambios subitos en el comportamiento transaccional del cliente
- **Operaciones sin sentido economico**: Transacciones que no tienen una justificacion comercial o financiera clara
- **Uso de instrumentos inusuales**: Preferencia por efectivo u otros instrumentos que dificultan la trazabilidad
- **Vinculos con zonas de riesgo**: Operaciones originadas o destinadas a jurisdicciones de alto riesgo
- **Coincidencias en listas**: Alertas derivadas de coincidencias con listas PEP, terrorismo o sanciones

## Como se Identifican

### Deteccion automatica

Stellar PLD cuenta con multiples servicios de deteccion que identifican patrones inusuales automaticamente:

- Servicios de analisis transaccional (montos, frecuencia, instrumentos, divisas)
- Servicios de analisis de perfil (actividad economica, paises de riesgo, documentacion)
- Coincidencias con listas de control

Cuando alguno de estos servicios detecta una anomalia, genera una alerta de tipo **UNUSUAL** o **UNUSUAL_24H**.

### Dictaminacion manual

A diferencia de las operaciones relevantes, las alertas inusuales **requieren dictaminacion manual** por parte del oficial de cumplimiento. Este debe:

1. Revisar la alerta y las transacciones involucradas
2. Examinar el perfil y el historial del cliente
3. Determinar si la operacion efectivamente presenta indicios de inusualidad
4. Decidir si se reporta a la CNBV o se descarta con justificacion documentada

:::warning Justificacion obligatoria
Si el oficial decide descartar una alerta inusual, debe documentar la justificacion de forma clara y detallada. Esta informacion queda registrada en la pista de auditoria y puede ser revisada por la CNBV en una visita de inspeccion.
:::

## Flujo de Urgencia

Dado el plazo de 24 horas, las operaciones inusuales siguen un flujo acelerado:

| Paso | Accion                               | Responsable             | Tiempo sugerido  |
| ---- | ------------------------------------ | ----------------------- | ---------------- |
| 1    | Deteccion de la alerta               | Sistema (automatico)    | Inmediato        |
| 2    | Notificacion al oficial              | Sistema (automatico)    | Inmediato        |
| 3    | Revision de la alerta                | Oficial de cumplimiento | Primeras 4 horas |
| 4    | Dictaminacion (reportar o descartar) | Oficial de cumplimiento | Primeras 8 horas |
| 5    | Generacion del reporte CSV           | Oficial de cumplimiento | Hora 8-12        |
| 6    | Revision del reporte                 | Oficial de cumplimiento | Hora 12-16       |
| 7    | Envio a la CNBV                      | Oficial de cumplimiento | Antes de hora 24 |

:::tip Escalamiento por email
Stellar PLD incluye un sistema de [escalamiento por email](/escalamiento/) que notifica automaticamente al oficial de cumplimiento cuando hay alertas inusuales pendientes. Configure los tiempos de escalamiento para asegurar que ningun caso pase desapercibido.
:::

## Contenido del Reporte

El reporte de operaciones inusuales utiliza las 36 columnas estandar. A diferencia de las relevantes, este tipo **si incluye** los campos de descripcion:

| Campo                                 | Valor                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------ |
| TIPO_REPORTE (columna 1)              | `2`                                                                                  |
| DESCRIPCION_DE_LA_ALERTA (columna 35) | Descripcion del patron detectado                                                     |
| RAZONES_INUSUALIDAD (columna 36)      | Justificacion detallada de por que la operacion es inusual (maximo 4,000 caracteres) |

La calidad de la informacion en las columnas 35 y 36 es fundamental. La CNBV evalua la capacidad de analisis de la SOFOM a traves de estas descripciones.

## Consecuencias por Incumplimiento

El incumplimiento del plazo de 24 horas puede resultar en:

- **Sanciones administrativas** por parte de la CNBV a la institucion
- **Responsabilidad personal** del oficial de cumplimiento
- **Observaciones en visitas de inspeccion** que afectan la calificacion regulatoria de la SOFOM
- **Incremento en la supervision** regulatoria sobre la institucion

:::danger No ignore las alertas UNUSUAL_24H
Las alertas marcadas como **UNUSUAL_24H** indican urgencia maxima. El sistema las genera cuando detecta actividad que, por su naturaleza, requiere atencion inmediata. Priorice siempre estas alertas sobre las demas.
:::

## Paginas Relacionadas

- [Reportes Regulatorios](/reportes/) — Vision general del sistema de reportes
- [Operaciones Relevantes](/reportes/operaciones-relevantes) — Reporte trimestral de operaciones con umbrales
- [Preocupaciones Internas](/reportes/preocupaciones-internas) — Reporte de hallazgos internos
- [Estructura de Columnas](/reportes/estructura-columnas) — Detalle de las 36 columnas del CSV
- [Generacion y Envio](/reportes/generacion-envio) — Guia paso a paso
- [Escalamiento por Email](/escalamiento/) — Notificaciones automaticas de alertas pendientes
