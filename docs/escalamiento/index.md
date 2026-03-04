---
title: Escalamiento por Email
description: Vision general del sistema automatizado de escalamiento por correo electronico que asegura el cumplimiento de plazos regulatorios PLD ante la CNBV.
---

# Escalamiento por Email

El sistema de escalamiento por email garantiza que los oficiales de cumplimiento (OC) y directores actuen oportunamente sobre las [alertas](/alertas/) generadas, respetando los plazos que exige la CNBV. Cuando una alerta no recibe atencion dentro del tiempo establecido, el sistema envia recordatorios automaticos con urgencia progresiva hasta que se completa la accion requerida o se vence el plazo.

## Por que importa

La normativa PLD/CFT establece plazos estrictos para la atencion de alertas y la presentacion de reportes. No cumplir con estos plazos puede derivar en sanciones regulatorias significativas. El escalamiento automatico elimina la dependencia de recordatorios manuales y asegura que ningun plazo critico pase desapercibido.

## Flujos de Escalamiento

El sistema contempla **4 flujos** de escalamiento, cada uno adaptado al tipo de alerta y a los plazos regulatorios correspondientes:

| Flujo                                                                           | Plazo            | Disparador                       | Accion esperada                       |
| ------------------------------------------------------------------------------- | ---------------- | -------------------------------- | ------------------------------------- |
| [Coincidencia en Lista Negra](/escalamiento/flujos#coincidencia-en-lista-negra) | 24 horas         | Cliente coincide con lista negra | Descargar reporte de lista negra      |
| [Operacion Relevante](/escalamiento/flujos#operacion-relevante)                 | Trimestral       | Fin de trimestre CNBV            | Descargar reporte post-dictaminacion  |
| [Operacion Inusual](/escalamiento/flujos#operacion-inusual)                     | 60 dias + 4 dias | Nueva alerta inusual             | Dictaminar alerta y descargar reporte |
| [Preocupacion Interna](/escalamiento/flujos#preocupacion-interna)               | 60 dias + 4 dias | Nueva alerta de preocupacion     | Dictaminar alerta y descargar reporte |

:::tip Notificaciones inteligentes
Cada flujo verifica automaticamente si la accion requerida ya fue completada. Si el oficial de cumplimiento atiende la alerta antes del siguiente recordatorio, el sistema cancela todos los correos pendientes.
:::

## Quien recibe las notificaciones

Las notificaciones se envian a distintos destinatarios segun la urgencia:

| Nivel de urgencia                      | Destinatarios                      | Significado                                  |
| -------------------------------------- | ---------------------------------- | -------------------------------------------- |
| <Badge type="info" text="BAJA" />      | Oficial de Cumplimiento            | Notificacion inicial o recordatorio temprano |
| <Badge type="warning" text="MEDIA" />  | Oficial de Cumplimiento            | Recordatorio — el tiempo avanza              |
| <Badge type="danger" text="ALTA" />    | Oficial de Cumplimiento + Director | Se acerca la fecha limite                    |
| <Badge type="danger" text="CRITICA" /> | Oficial de Cumplimiento + Director | Plazo vencido o a punto de vencer            |

:::warning Escalamiento al director
Cuando la urgencia alcanza nivel **ALTA** o **CRITICA**, el director de la SOFOM recibe copia de la notificacion. Esto asegura visibilidad a nivel directivo sobre obligaciones regulatorias pendientes.
:::

## Activacion del sistema

El escalamiento por email se activa **por SOFOM** mediante una configuracion dedicada. Cuando esta desactivado:

- No se generan nuevos escalamientos
- Los escalamientos previamente programados se cancelan
- El [digest semanal](/escalamiento/digest-semanal) excluye a la SOFOM
- La seccion de [preferencias de email](/escalamiento/preferencias) no aparece en el perfil del usuario

:::info Habilitacion
El administrador de la SOFOM activa o desactiva el sistema de escalamiento. Si su SOFOM no muestra la seccion de preferencias de email, contacte al administrador para habilitarla.
:::

## Digest semanal

Ademas de los escalamientos individuales, cada lunes el sistema envia un [resumen semanal consolidado](/escalamiento/digest-semanal) a los oficiales de cumplimiento con el estado general de alertas pendientes y plazos proximos.

## Paginas relacionadas

- [Flujos de Escalamiento](/escalamiento/flujos) — detalle de cada flujo, plazos y destinatarios
- [Preferencias de Email](/escalamiento/preferencias) — configuracion de notificaciones por usuario
- [Digest Semanal](/escalamiento/digest-semanal) — resumen consolidado de los lunes
- [Alertas](/alertas/) — sistema de deteccion de alertas
- [Reportes CNBV](/reportes/) — generacion de reportes regulatorios
