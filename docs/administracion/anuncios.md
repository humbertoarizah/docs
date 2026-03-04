---
title: Gestion de Anuncios
description: Sistema de anuncios y banners administrativos de Stellar PLD. Permite comunicar avisos, advertencias y alertas criticas a los usuarios de las SOFOMes.
---

# Gestion de Anuncios

Los anuncios son banners informativos que los administradores de Stellar crean para comunicar informacion relevante a los usuarios de las SOFOMes. Se muestran en la parte superior del dashboard y pueden configurarse por severidad, audiencia y duracion.

## Tipos de anuncios

Existen tres niveles de severidad, cada uno con un color distintivo:

| Tipo                                                    | Color | Uso recomendado                                   | Ejemplo                                            |
| ------------------------------------------------------- | ----- | ------------------------------------------------- | -------------------------------------------------- |
| **Informativo** <Badge type="info" text="info" />       | Azul  | Comunicaciones generales, nuevas funcionalidades  | "Nueva version disponible con mejoras en reportes" |
| **Advertencia** <Badge type="warning" text="warning" /> | Ambar | Mantenimientos programados, cambios proximos      | "Mantenimiento programado para el sabado 8:00 PM"  |
| **Critico** <Badge type="danger" text="critical" />     | Rojo  | Incidencias activas, acciones urgentes requeridas | "Servicio de reportes temporalmente no disponible" |

::: info Orden de prioridad
Cuando hay multiples anuncios activos, los criticos se muestran primero, seguidos de advertencias y despues informativos. Se muestran un maximo de 2 banners simultaneos.
:::

## Quien puede gestionar anuncios

Unicamente los **administradores internos de Stellar** pueden crear, editar y desactivar anuncios. Los usuarios de las SOFOMes solo los visualizan.

## Crear un anuncio

Para crear un nuevo anuncio:

1. **Acceder al panel de anuncios** — En la barra lateral del panel de administracion, seleccionar la seccion de anuncios.

2. **Completar el formulario**:
   - **Titulo** — Texto breve que aparece como encabezado del banner.
   - **Cuerpo** — Texto detallado con la informacion del anuncio.
   - **Tipo** — Seleccionar el nivel de severidad: informativo, advertencia o critico.
   - **Audiencia** — Elegir si el anuncio va dirigido a todas las SOFOMes o a SOFOMes especificas.
   - **Fecha de inicio** — Cuando debe comenzar a mostrarse el anuncio.
   - **Fecha de expiracion** — Cuando debe dejar de mostrarse (opcional; si no se define, permanece activo hasta desactivarse manualmente).
   - **Descartable** — Si los usuarios pueden cerrar el banner individualmente.

3. **Previsualizar** — El formulario muestra una vista previa del banner tal como aparecera en el dashboard.

4. **Guardar** — El anuncio se activa segun la fecha de inicio configurada.

## Donde se muestran

Los anuncios aparecen como banners en la **parte superior del dashboard**, debajo de la barra de navegacion. Son visibles en todas las paginas del sistema para los usuarios de las SOFOMes destinatarias.

## Audiencia

| Opcion                  | Comportamiento                                         |
| ----------------------- | ------------------------------------------------------ |
| **Todas las SOFOMes**   | El anuncio se muestra a todos los usuarios del sistema |
| **SOFOMes especificas** | Solo las SOFOMes seleccionadas ven el anuncio          |

## Ciclo de vida de un anuncio

| Estado         | Descripcion                                      |
| -------------- | ------------------------------------------------ |
| **Programado** | Creado pero aun no ha llegado la fecha de inicio |
| **Activo**     | Visible para los usuarios destinatarios          |
| **Expirado**   | Se alcanzo la fecha de expiracion                |
| **Inactivo**   | Desactivado manualmente por un administrador     |

::: tip
Si necesita comunicar un aviso urgente, cree un anuncio de tipo **critico** con fecha de inicio inmediata. Los anuncios criticos se muestran con prioridad y no pueden ser descartados por los usuarios.
:::

## Descarte por el usuario

Cuando un anuncio se configura como **descartable**, los usuarios pueden cerrarlo haciendo clic en el boton de cierre. El anuncio no volvera a mostrarse para ese usuario en ese navegador, pero seguira visible para los demas usuarios que no lo hayan descartado.

::: warning
El descarte se almacena en el navegador del usuario. Si el usuario cambia de navegador o limpia los datos de navegacion, el anuncio volvera a aparecer.
:::

## Paginas relacionadas

- [Administracion — Vision General](/administracion/)
- [Impersonacion de Usuarios](/administracion/impersonacion)
