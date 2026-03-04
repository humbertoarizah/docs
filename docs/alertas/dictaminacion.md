---
title: Dictaminacion de Alertas
description: Proceso de dictaminacion de alertas PLD en Stellar. Clasificacion como Relevante, Inusual, Preocupacion Interna o Falso Positivo, plazos regulatorios y generacion de reportes CNBV.
---

# Dictaminacion de Alertas

La dictaminacion es el acto formal mediante el cual el Oficial de Cumplimiento clasifica una alerta PLD y determina la accion a seguir. Es el paso critico entre la investigacion y la generacion de reportes regulatorios ante la CNBV.

En terminos regulatorios, dictaminar significa que la persona legalmente designada como responsable de cumplimiento ha revisado la evidencia y emite un juicio profesional sobre la naturaleza de la operacion detectada.

## ¿Quien puede dictaminar?

La dictaminacion esta restringida a dos roles:

| Rol                         | Puede dictaminar | Fundamento                                                        |
| --------------------------- | ---------------- | ----------------------------------------------------------------- |
| **Oficial de Cumplimiento** | Si               | Designado ante la CNBV como responsable de clasificar operaciones |
| **Administrador**           | Si               | Acceso total al sistema                                           |

::: warning
La regulacion mexicana exige que la clasificacion de operaciones sea realizada por el Oficial de Cumplimiento designado ante la CNBV. En la practica, esta responsabilidad no debe delegarse a otros roles, aunque el Administrador tenga el permiso tecnico para hacerlo.
:::

## Las 4 opciones de clasificacion

Al dictaminar una alerta, se debe seleccionar una de las siguientes clasificaciones:

### Operacion Relevante <Badge type="info" text="RELEVANT" />

Operaciones que superan los umbrales monetarios establecidos por la regulacion. Estas operaciones **deben reportarse a la CNBV** de forma periodica, independientemente de si son sospechosas o no.

| Aspecto                | Detalle                                                                                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cuando aplica**      | Transacciones que superan umbrales regulatorios (por ejemplo, operaciones individuales mayores a $7,500 USD o acumulados mensuales mayores a $10,000 USD) |
| **Plazo de reporte**   | Mensual, a mas tardar el dia 15 del mes siguiente                                                                                                         |
| **Formato de reporte** | CSV de 36 columnas segun especificacion CNBV                                                                                                              |
| **Automatizacion**     | Las alertas de tipo Relevante que superan umbrales se auto-dictaminan como "Reportar"                                                                     |

::: info
Las operaciones relevantes no implican necesariamente actividad sospechosa. Son un requerimiento regulatorio de reporte por monto, sin juicio de valor sobre la licitud de la operacion.
:::

### Operacion Inusual <Badge type="warning" text="UNUSUAL" />

Operaciones que presentan patrones sospechosos, inconsistentes con el perfil del cliente o sin justificacion economica aparente. Requieren **reporte urgente** a la CNBV.

| Aspecto                | Detalle                                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Cuando aplica**      | Patrones atipicos, desviaciones del perfil transaccional, operaciones sin justificacion economica, vinculos con paises de alto riesgo |
| **Plazo de reporte**   | **24 horas** a partir de la clasificacion                                                                                             |
| **Formato de reporte** | CSV de 36 columnas segun especificacion CNBV                                                                                          |
| **Justificacion**      | Obligatoria — el oficial debe documentar las razones de inusualidad                                                                   |

::: danger PLAZO CRITICO — 24 HORAS
Una vez que una alerta se dictamina como **Operacion Inusual**, el reporte a la CNBV debe generarse y enviarse en un plazo maximo de **24 horas**. El incumplimiento de este plazo puede derivar en sanciones regulatorias para la SOFOM y responsabilidad personal para el Oficial de Cumplimiento.
:::

### Preocupacion Interna <Badge type="danger" text="INTERNAL_CONCERN" />

Situaciones detectadas internamente que involucran comportamiento sospechoso de empleados, directivos o procesos internos de la SOFOM. Estas alertas pueden generarse de forma **anonima**.

| Aspecto                | Detalle                                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Cuando aplica**      | Comportamiento sospechoso de personal interno, violaciones a politicas, patrones de acceso inusuales, conflictos de interes |
| **Plazo de reporte**   | **60 dias calendario** a partir de la deteccion                                                                             |
| **Formato de reporte** | CSV de 38 columnas (incluye campos adicionales de informacion interna)                                                      |
| **Anonimato**          | Las alertas de preocupacion interna pueden ser generadas de forma anonima por cualquier empleado                            |

::: info
El formato de reporte para Preocupacion Interna utiliza 38 columnas en lugar de las 36 habituales. Las 2 columnas adicionales contienen informacion sobre el empleado o proceso interno involucrado.
:::

### Falso Positivo <Badge type="tip" text="FALSE_POSITIVE" />

La investigacion determina que la alerta no corresponde a actividad sospechosa ni a un requerimiento regulatorio de reporte. La alerta se descarta con justificacion.

| Aspecto              | Detalle                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Cuando aplica**    | La actividad tiene explicacion razonable, los datos fueron corregidos, o el servicio de deteccion genero una alerta que no procede |
| **Plazo de reporte** | No aplica — no se genera reporte                                                                                                   |
| **Justificacion**    | Obligatoria — el oficial debe documentar por que se descarta la alerta                                                             |
| **Efecto**           | La alerta se marca como DICTAMINADA con resolucion "Descartar"                                                                     |

::: warning
Descartar una alerta como falso positivo no la elimina del sistema. La alerta y su justificacion permanecen en el historial de auditoria de forma permanente. La CNBV puede solicitar revision de los falsos positivos durante una auditoria.
:::

## Proceso paso a paso

Para dictaminar una alerta en Stellar PLD:

1. **Acceder a la alerta** — Desde la bandeja de alertas, seleccionar la alerta a dictaminar. Debe estar en estado PENDIENTE o EN REVISION
2. **Revisar la investigacion** — Verificar que se ha analizado la informacion del cliente, transacciones y contexto relevante (ver [Investigacion de Alertas](/alertas/investigacion))
3. **Seleccionar la clasificacion** — Elegir una de las 4 opciones: Relevante, Inusual, Preocupacion Interna o Falso Positivo
4. **Escribir la justificacion** — Documentar las razones de la clasificacion. Este campo es obligatorio para todas las opciones
5. **Confirmar la dictaminacion** — Al confirmar, la alerta cambia a estado DICTAMINADA y la accion queda registrada en el historial de auditoria

::: tip
La justificacion debe ser clara y suficiente para que un auditor externo entienda la razon de la clasificacion sin necesidad de contexto adicional. Evita justificaciones genericas como "no procede" — detalla el analisis realizado.
:::

## Campos requeridos

| Campo                      | Descripcion                                                   | Obligatorio       |
| -------------------------- | ------------------------------------------------------------- | ----------------- |
| **Clasificacion**          | Relevante, Inusual, Preocupacion Interna o Falso Positivo     | Si                |
| **Justificacion**          | Texto libre con la fundamentacion de la decision              | Si                |
| **Razones de inusualidad** | Descripcion especifica de los patrones sospechosos detectados | Solo para Inusual |

## ¿Que ocurre despues de dictaminar?

El resultado de la dictaminacion determina el siguiente paso en el flujo:

| Clasificacion            | Siguiente paso                                                                   |
| ------------------------ | -------------------------------------------------------------------------------- |
| **Relevante**            | La alerta se incluye en el proximo reporte mensual de Operaciones Relevantes     |
| **Inusual**              | Se debe generar el reporte CNBV **de inmediato** (plazo de 24 horas)             |
| **Preocupacion Interna** | Se incluye en el reporte de Operaciones Internas Preocupantes (plazo de 60 dias) |
| **Falso Positivo**       | La alerta se cierra. No se genera reporte                                        |

Una vez dictaminada como Relevante, Inusual o Preocupacion Interna, la alerta queda disponible para la generacion de reportes CNBV desde el modulo de [Reportes](/reportes/).

## Resumen de plazos regulatorios

| Tipo de reporte          | Plazo maximo                          | Base legal           |
| ------------------------ | ------------------------------------- | -------------------- |
| **Operacion Relevante**  | Dia 15 del mes siguiente              | Art. 14, Art. 16 DCG |
| **Operacion Inusual**    | 24 horas desde la clasificacion       | Art. 17, Art. 30 DCG |
| **Preocupacion Interna** | 60 dias calendario desde la deteccion | Art. 34 DCG          |

::: danger
Los plazos regulatorios son improrrogables. Stellar PLD registra las fechas de deteccion y dictaminacion automaticamente, pero la responsabilidad de cumplir los plazos de envio recae en el Oficial de Cumplimiento.
:::

## Alertas auto-dictaminadas

Las alertas de tipo **Relevante** que se generan por umbrales regulatorios se auto-dictaminan automaticamente con resolucion "Reportar". Esto significa que:

- No requieren intervencion manual del Oficial de Cumplimiento
- Se incluyen automaticamente en el siguiente reporte mensual
- El oficial puede consultarlas para mantener el contexto
- No se pueden reclasificar una vez auto-dictaminadas

:::details ¿Por que se auto-dictaminan las alertas Relevantes?
La regulacion establece que las operaciones que superan ciertos umbrales monetarios **deben reportarse siempre**, sin importar si son sospechosas o no. No hay margen de decision para el oficial: si el monto supera el umbral, se reporta. Por eso el sistema automatiza esta clasificacion para reducir carga operativa y eliminar el riesgo de omision.
:::

## Paginas relacionadas

- [Investigacion de Alertas](/alertas/investigacion) — Como analizar una alerta antes de dictaminarla
- [Configuracion de Alertas](/alertas/configuracion) — Ajustar umbrales y servicios de deteccion
- [Reportes CNBV](/reportes/) — Generacion y envio de reportes regulatorios
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) — Permisos y responsabilidades del rol
