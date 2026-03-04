---
title: Digest Semanal
description: Resumen semanal consolidado que reciben los oficiales de cumplimiento cada lunes con el estado de alertas pendientes y plazos proximos.
---

# Digest Semanal

Cada **lunes a las 08:00 hrs** (hora de la Ciudad de Mexico), el sistema envia un correo consolidado a los oficiales de cumplimiento con el panorama completo de sus obligaciones pendientes. Este digest funciona como un punto de control semanal que permite planificar la semana con visibilidad clara sobre lo que requiere atencion.

## Para que sirve

Durante la operacion diaria es facil perder de vista el estado general de las alertas acumuladas. El digest semanal resuelve esto al ofrecer un resumen unico que:

- Muestra el **volumen total** de alertas pendientes
- Destaca los **plazos que vencen** en los proximos 7 dias
- Identifica flujos que requieren **atencion inmediata**
- Permite al oficial de cumplimiento **priorizar su semana**

:::tip Un correo, toda la semana
En lugar de revisar cada alerta individualmente, el digest permite evaluar rapidamente cuales situaciones son mas urgentes y planificar las acciones de la semana en orden de prioridad.
:::

## Que contiene el digest

El correo incluye las siguientes secciones:

| Seccion                          | Descripcion                                                                              |
| -------------------------------- | ---------------------------------------------------------------------------------------- |
| **Alertas pendientes**           | Cantidad total de alertas que no han sido dictaminadas                                   |
| **Coincidencias en lista negra** | Numero de coincidencias en lista negra sin reporte descargado                            |
| **Dictaminaciones pendientes**   | Alertas de tipo inusual y preocupacion interna que esperan dictaminacion, con sus plazos |
| **Reporte trimestral**           | Estado del reporte de operaciones relevantes para el trimestre en curso                  |
| **Plazos proximos**              | Escalamientos programados para los proximos 7 dias, ordenados por urgencia               |

:::warning Plazos proximos
Preste especial atencion a la seccion de **plazos proximos**. Si aparecen elementos con urgencia alta o critica, estos deben atenderse con prioridad durante la semana.
:::

## Quien lo recibe

El digest semanal se envia a los **oficiales de cumplimiento** de cada SOFOM que tenga el sistema de escalamiento habilitado.

| Condicion                                                          | Se envia el digest |
| ------------------------------------------------------------------ | ------------------ |
| SOFOM con escalamiento habilitado y alertas pendientes             | Si                 |
| SOFOM con escalamiento habilitado sin alertas ni plazos pendientes | No                 |
| SOFOM con escalamiento deshabilitado                               | No                 |
| Usuario con preferencia de digest semanal desactivada              | No                 |

:::info Sin pendientes, sin correo
Si la SOFOM no tiene alertas pendientes ni plazos proximos, el digest no se envia. Esto evita correos innecesarios cuando todo esta al dia.
:::

## Relacion con las preferencias de email

El digest semanal es controlado por la preferencia **Digest semanal** en [Preferencias de Email](/escalamiento/preferencias). Cada usuario puede activarlo o desactivarlo de forma independiente.

A diferencia de las notificaciones de escalamiento individuales, el digest **no tiene bypass critico** — si el usuario lo desactiva, deja de recibirlo. Las notificaciones criticas individuales seguiran llegandole a traves de los [flujos de escalamiento](/escalamiento/flujos) correspondientes.

## Cuando se envia

| Dia   | Hora  | Zona horaria               |
| ----- | ----- | -------------------------- |
| Lunes | 08:00 | Ciudad de Mexico (CST/CDT) |

Si un lunes es dia festivo, el digest se envia de todas formas. No depende del calendario de dias habiles.

## Paginas relacionadas

- [Escalamiento por Email — Vision General](/escalamiento/)
- [Flujos de Escalamiento](/escalamiento/flujos)
- [Preferencias de Email](/escalamiento/preferencias)
- [Alertas](/alertas/)
