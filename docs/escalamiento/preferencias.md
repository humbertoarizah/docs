---
title: Preferencias de Email
description: Configuracion de las preferencias de notificacion por correo electronico para el sistema de escalamiento PLD — toggles disponibles, valores por defecto y bypass critico.
---

# Preferencias de Email

Cada usuario puede personalizar que notificaciones de escalamiento desea recibir por correo electronico. Estas preferencias se configuran desde la seccion **Perfil > Preferencias de Email** dentro de la plataforma.

## Opciones disponibles

El sistema ofrece **4 toggles** independientes que controlan distintos tipos de notificacion:

| Preferencia                            | Que controla                                                          | Valor por defecto                    |
| -------------------------------------- | --------------------------------------------------------------------- | ------------------------------------ |
| **Alertas generadas**                  | Notificaciones de nuevas alertas detectadas por el sistema            | <Badge type="tip" text="Activado" /> |
| **Digest semanal**                     | Resumen consolidado enviado cada lunes                                | <Badge type="tip" text="Activado" /> |
| **Recordatorios de escalamiento**      | Recordatorios de listas negras y operaciones inusuales                | <Badge type="tip" text="Activado" /> |
| **Recordatorio de reporte trimestral** | Recordatorios del reporte trimestral CNBV para operaciones relevantes | <Badge type="tip" text="Activado" /> |

:::tip Activados por defecto
Todas las preferencias vienen **activadas por defecto**. Se recomienda mantenerlas activas para no perder visibilidad sobre plazos regulatorios.
:::

## Bypass critico

Existen situaciones en las que el sistema **envia la notificacion sin importar las preferencias del usuario**. Esto ocurre cuando:

- La notificacion esta marcada como **critica**
- El nivel de urgencia es **ALTO** o **CRITICO**
- El destinatario es un **director**

:::danger Notificaciones que no se pueden desactivar
Las notificaciones de urgencia alta y critica siempre se entregan, incluso si el usuario ha desactivado las preferencias correspondientes. Esto es una medida de proteccion para asegurar que los plazos regulatorios no pasen desapercibidos.
:::

## Que controla cada preferencia

### Alertas generadas

Al desactivar esta opcion, el usuario deja de recibir la notificacion inicial cuando se detecta una nueva alerta. Los recordatorios posteriores de escalamiento **no** se ven afectados por esta preferencia.

### Digest semanal

Desactiva la recepcion del [resumen semanal del lunes](/escalamiento/digest-semanal). El usuario seguira recibiendo las notificaciones individuales de escalamiento segun las demas preferencias.

### Recordatorios de escalamiento

Controla los recordatorios de seguimiento para:

- Coincidencias en lista negra (flujo de 24 horas)
- Operaciones inusuales y preocupaciones internas (flujos de 60 dias + 4 dias)

:::warning Recordatorios criticos
Aunque se desactive esta preferencia, los recordatorios de urgencia **alta** y **critica** seguiran llegando. Solo se filtran los recordatorios de urgencia baja y media.
:::

### Recordatorio de reporte trimestral

Controla los recordatorios del ciclo trimestral de reportes CNBV para operaciones relevantes. Las notificaciones criticas del ultimo dia habil siempre se envian.

## Quien puede modificar las preferencias

| Rol                     | Puede modificar preferencias                  |
| ----------------------- | --------------------------------------------- |
| Oficial de Cumplimiento | Si — sus propias preferencias                 |
| Director                | Si — sus propias preferencias                 |
| Administrador           | Si — a traves de la configuracion de la SOFOM |

:::info Visibilidad de la seccion
La seccion de Preferencias de Email solo es visible cuando el sistema de escalamiento esta **habilitado** para la SOFOM. Si no aparece en su perfil, contacte al administrador de su SOFOM.
:::

## Como configurar las preferencias

1. Acceda a su **Perfil** desde el menu principal
2. Seleccione la pestana **Preferencias de Email**
3. Active o desactive cada toggle segun sus necesidades
4. Los cambios se guardan automaticamente

## Paginas relacionadas

- [Escalamiento por Email — Vision General](/escalamiento/)
- [Flujos de Escalamiento](/escalamiento/flujos)
- [Digest Semanal](/escalamiento/digest-semanal)
