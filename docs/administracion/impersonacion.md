---
title: Impersonacion de Usuarios
description: Modo de asistencia que permite a los administradores de Stellar visualizar el sistema como el propietario de una SOFOM, con registro completo de auditoria.
---

# Impersonacion de Usuarios

La impersonacion — tambien conocida como **modo de asistencia** — permite a los administradores de Stellar visualizar el dashboard de cualquier SOFOM tal como lo ve su propietario. Esta funcion esta disenada exclusivamente para tareas de soporte tecnico y resolucion de incidencias.

::: danger Registro de auditoria
Todas las acciones realizadas durante una sesion de impersonacion quedan registradas automaticamente en el sistema, incluyendo la identidad del administrador que realizo la impersonacion. Este registro no puede desactivarse ni modificarse.
:::

## Cuando utilizar la impersonacion

| Situacion                                         | Recomendacion                                                                  |
| ------------------------------------------------- | ------------------------------------------------------------------------------ |
| Un usuario reporta un error en su dashboard       | Impersonar para verificar el problema                                          |
| Se necesita validar la configuracion de una SOFOM | Impersonar para revisar la vista del propietario                               |
| Soporte tecnico requiere reproducir un escenario  | Impersonar para ver los datos reales                                           |
| Cambios de configuracion del sistema              | **No usar impersonacion** — utilizar las herramientas administrativas directas |

## Quien puede impersonar

Unicamente los **administradores internos de Stellar** tienen acceso a esta funcion. Los administradores de SOFOM y los empleados no pueden impersonar a otros usuarios.

## Como funciona

### Paso a paso

1. **Iniciar sesion como administrador** — Acceder al panel de administracion mediante el enlace magico enviado por correo electronico.

2. **Seleccionar la SOFOM** — En el panel de SOFOMes, se muestra una lista con todas las SOFOMes registradas junto con sus estadisticas. Cada tarjeta incluye el boton **"Asumir identidad"**.

3. **Confirmar la impersonacion** — Al hacer clic en "Asumir identidad", el sistema genera una sesion temporal con los permisos del propietario de esa SOFOM.

4. **Navegar como el propietario** — El administrador ve exactamente lo mismo que el propietario de la SOFOM: clientes, operaciones, alertas y reportes.

5. **Salir del modo de asistencia** — Al terminar, hacer clic en el boton **"Salir"** en el banner de impersonacion para regresar al panel de administracion.

### Indicador visual

Mientras se esta en modo de asistencia, se muestra un **banner color ambar** en la parte superior de la pantalla con el texto:

> **Modo de asistencia** — Viendo como: [nombre del propietario]

Este banner es visible en todas las paginas del dashboard y no puede ocultarse. Incluye un boton "Salir" para terminar la sesion de impersonacion.

## Detalles de la sesion

| Aspecto               | Detalle                                           |
| --------------------- | ------------------------------------------------- |
| Duracion maxima       | 8 horas                                           |
| Renovacion automatica | No — la sesion expira y debe iniciarse nuevamente |
| Rol asignado          | Propietario (Administrador) de la SOFOM           |
| Acciones registradas  | Todas, con identificacion del administrador       |

## Auditoria

Cada accion realizada durante la impersonacion se almacena con la siguiente informacion:

- **Quien** — el usuario de la SOFOM cuya identidad fue asumida
- **Quien realmente** — el administrador que realizo la impersonacion
- **Que** — la accion realizada
- **Cuando** — la fecha y hora exacta

::: tip
Si necesita revisar las acciones realizadas durante una impersonacion, consulte el historial de acciones de la SOFOM correspondiente. Las acciones impersonadas se distinguen por el campo de auditoria del administrador.
:::

## Paginas relacionadas

- [Administracion — Vision General](/administracion/)
- [Seguridad y Autenticacion](/administracion/seguridad)
- [Roles del Sistema](/roles/)
