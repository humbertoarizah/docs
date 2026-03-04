---
title: Administracion — Vision General
description: Panel de administracion de Stellar PLD. Funciones exclusivas para administradores de la plataforma, incluyendo impersonacion, anuncios y seguridad.
---

# Administracion

El panel de administracion de Stellar PLD proporciona herramientas exclusivas para gestionar la plataforma, dar soporte a las SOFOMes y mantener la seguridad del sistema.

## Quien tiene acceso

Las funciones de administracion estan disponibles unicamente para los **administradores internos de Stellar**. Estos usuarios se gestionan de forma independiente a los usuarios de las SOFOMes.

| Rol                              | Acceso al panel de administracion |
| -------------------------------- | --------------------------------- |
| Administrador interno de Stellar | Acceso completo                   |
| Administrador de SOFOM           | Sin acceso                        |
| Empleado de SOFOM                | Sin acceso                        |

::: warning Responsabilidad del administrador
Las acciones realizadas desde el panel de administracion quedan registradas con fines de auditoria. El acceso administrativo debe utilizarse exclusivamente para tareas de soporte, mantenimiento y gestion de la plataforma. Cualquier uso indebido sera rastreable.
:::

## Funciones principales

### Impersonacion de usuarios

Permite a los administradores visualizar el sistema tal como lo ve el propietario de una SOFOM, sin necesidad de conocer sus credenciales. Ideal para soporte tecnico y resolucion de incidencias.

[Mas informacion sobre impersonacion](/administracion/impersonacion)

### Gestion de anuncios

Los administradores pueden crear banners informativos que se muestran a los usuarios de las SOFOMes. Utiles para comunicar mantenimientos programados, actualizaciones del sistema o avisos criticos.

[Mas informacion sobre anuncios](/administracion/anuncios)

### Seguridad y autenticacion

El sistema de autenticacion protege el acceso mediante credenciales, tokens JWT y sesiones seguras. Las copias de seguridad automaticas garantizan la proteccion de los datos.

[Mas informacion sobre seguridad](/administracion/seguridad)

## Acceso al panel

Los administradores internos acceden al panel mediante un enlace magico (_magic link_) enviado a su correo electronico registrado. No se utilizan contrasenas para el acceso administrativo.

::: info
El enlace magico tiene una validez de 15 minutos. Una vez autenticado, la sesion permanece activa durante 8 horas.
:::
