---
title: Flujos de Escalamiento
description: Detalle de los 4 flujos de escalamiento por email — plazos, destinatarios, niveles de urgencia y condiciones de detencion para cada tipo de alerta PLD.
---

# Flujos de Escalamiento

Cada tipo de alerta tiene un flujo de escalamiento especifico, disenado para respetar los plazos regulatorios de la CNBV. A continuacion se describe cada flujo con su linea de tiempo, destinatarios y acciones esperadas.

## Coincidencia en Lista Negra

Cuando un cliente coincide con una lista negra (PEP, terrorismo, listas de control), el oficial de cumplimiento debe descargar el reporte de lista negra dentro de las **24 horas** siguientes.

### Linea de tiempo

| Paso | Momento   | Urgencia                               | Destinatario  | Accion                                                        |
| ---- | --------- | -------------------------------------- | ------------- | ------------------------------------------------------------- |
| 1    | Inmediato | <Badge type="warning" text="MEDIA" />  | OC            | Se notifica la alerta con enlace para descargar el reporte    |
| 2    | 6 horas   | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio: se verifica si el reporte fue descargado        |
| 3    | 12 horas  | <Badge type="danger" text="ALTA" />    | OC            | Recordatorio urgente                                          |
| 4    | 18 horas  | <Badge type="danger" text="ALTA" />    | OC            | Quedan 6 horas — notificacion critica que ignora preferencias |
| 5    | 20 horas  | <Badge type="danger" text="ALTA" />    | OC + Director | Se informa al director sobre la alerta sin atender            |
| 6    | 24 horas  | <Badge type="danger" text="CRITICA" /> | OC + Director | Plazo vencido — riesgo de multa                               |

:::danger Plazo de 24 horas
Este es el flujo con el plazo mas corto. A partir de la hora 18, las notificaciones se envian **sin importar las preferencias del usuario**, dado lo critico de la situacion.
:::

**Se detiene cuando:** el oficial de cumplimiento descarga el reporte de lista negra.

---

## Operacion Relevante

La CNBV requiere que las operaciones relevantes se reporten antes del **ultimo dia habil** de enero, abril, julio y octubre. El escalamiento inicia 10 dias habiles antes de cada fecha limite.

### Linea de tiempo

| Paso | Dias habiles restantes | Urgencia                               | Destinatario  | Accion                                                  |
| ---- | ---------------------- | -------------------------------------- | ------------- | ------------------------------------------------------- |
| 1    | 10 dias                | <Badge type="info" text="BAJA" />      | OC            | Recordatorio trimestral — se acerca la fecha de reporte |
| 2    | 7 dias                 | <Badge type="info" text="BAJA" />      | OC            | Recordatorio                                            |
| 3    | 5 dias                 | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio                                            |
| 4    | 3 dias                 | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio                                            |
| 5    | 1 dia                  | <Badge type="danger" text="ALTA" />    | OC            | Urgente — ultimo dia habil para descargar el reporte    |
| 6    | Ultimo dia             | <Badge type="danger" text="ALTA" />    | OC + Director | Se informa al director                                  |
| 7    | Vencido                | <Badge type="danger" text="CRITICA" /> | OC + Director | Plazo vencido — riesgo de multa                         |

:::warning Dias habiles
Este flujo calcula los plazos en **dias habiles**, excluyendo fines de semana y dias festivos oficiales de Mexico. El sistema realiza este calculo automaticamente.
:::

:::danger Fechas limite trimestrales
Los reportes de operaciones relevantes deben entregarse a la CNBV antes del ultimo dia habil de: **enero**, **abril**, **julio** y **octubre**. No cumplir con estas fechas constituye una infraccion regulatoria.
:::

**Se detiene cuando:** el reporte post-dictaminacion es descargado.

---

## Operacion Inusual

Las alertas de tipo inusual siguen un proceso de **dos fases**: primero la dictaminacion (60 dias), despues la descarga del reporte (4 dias). Ambas fases tienen su propio escalamiento.

### Fase 1 — Dictaminacion (60 dias)

El oficial de cumplimiento debe revisar y dictaminar formalmente la alerta dentro de los 60 dias siguientes a su creacion.

| Paso | Dia | Urgencia                               | Destinatario  | Accion                                          |
| ---- | --- | -------------------------------------- | ------------- | ----------------------------------------------- |
| 1    | 0   | <Badge type="info" text="BAJA" />      | OC            | Se notifica la nueva alerta                     |
| 2    | 50  | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio — el plazo esta por vencer         |
| 3    | 55  | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio                                    |
| 4    | 57  | <Badge type="danger" text="ALTA" />    | OC            | Urgente — quedan 3 dias                         |
| 5    | 59  | <Badge type="danger" text="ALTA" />    | OC            | Urgente — queda 1 dia                           |
| 6    | 60  | <Badge type="danger" text="CRITICA" /> | OC + Director | Fecha limite alcanzada — se informa al director |
| 7    | 61  | <Badge type="danger" text="CRITICA" /> | OC + Director | Plazo vencido                                   |

**Se detiene cuando:** la alerta es dictaminada.

### Fase 2 — Descarga de reporte (4 dias)

Una vez dictaminada la alerta, el oficial debe descargar el reporte para la CNBV dentro de los **4 dias** siguientes. Al iniciar esta fase, los escalamientos pendientes de la Fase 1 se cancelan automaticamente.

| Paso | Dia | Urgencia                               | Destinatario  | Accion                                                       |
| ---- | --- | -------------------------------------- | ------------- | ------------------------------------------------------------ |
| 1    | 0   | <Badge type="info" text="BAJA" />      | OC            | Se confirma la dictaminacion — enlace para descargar reporte |
| 2    | 1   | <Badge type="warning" text="MEDIA" />  | OC            | Recordatorio                                                 |
| 3    | 2   | <Badge type="danger" text="ALTA" />    | OC            | Recordatorio urgente                                         |
| 4    | 3   | <Badge type="danger" text="ALTA" />    | OC + Director | Se informa al director — critico                             |
| 5    | 4   | <Badge type="danger" text="CRITICA" /> | OC + Director | Plazo vencido                                                |

**Se detiene cuando:** el reporte post-dictaminacion es descargado.

:::tip Transicion automatica entre fases
Al dictaminar una alerta, el sistema cancela automaticamente todos los recordatorios de la Fase 1 e inicia la Fase 2 sin intervencion manual.
:::

---

## Preocupacion Interna

Las alertas de preocupacion interna siguen exactamente el mismo esquema de **dos fases** que las operaciones inusuales:

- **Fase 1 — Dictaminacion:** 60 dias con el mismo calendario de escalamiento
- **Fase 2 — Descarga de reporte:** 4 dias con el mismo calendario de escalamiento

:::info Mismo esquema, diferente origen
Aunque el flujo de escalamiento es identico al de operaciones inusuales, las alertas de preocupacion interna se generan por razones distintas — tipicamente por observaciones del personal interno sobre la actividad de un cliente. Consulte la seccion de [alertas](/alertas/) para mas detalles.
:::

Las tablas de plazos, urgencias y destinatarios son las mismas descritas en la seccion de [Operacion Inusual](#operacion-inusual).

---

## Resumen de plazos criticos

| Flujo                         | Plazo total | Momento critico              | Involucra al director |
| ----------------------------- | ----------- | ---------------------------- | --------------------- |
| Coincidencia en Lista Negra   | 24 horas    | Hora 18                      | Hora 20               |
| Operacion Relevante           | Trimestral  | 1 dia habil antes del cierre | Ultimo dia habil      |
| Operacion Inusual (Fase 1)    | 60 dias     | Dia 57                       | Dia 60                |
| Operacion Inusual (Fase 2)    | 4 dias      | Dia 2                        | Dia 3                 |
| Preocupacion Interna (Fase 1) | 60 dias     | Dia 57                       | Dia 60                |
| Preocupacion Interna (Fase 2) | 4 dias      | Dia 2                        | Dia 3                 |

## Paginas relacionadas

- [Escalamiento por Email — Vision General](/escalamiento/)
- [Preferencias de Email](/escalamiento/preferencias)
- [Digest Semanal](/escalamiento/digest-semanal)
- [Alertas](/alertas/)
- [Reportes CNBV](/reportes/)
