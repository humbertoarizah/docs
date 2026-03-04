---
title: Seguridad y Autenticacion
description: Mecanismos de seguridad de Stellar PLD, incluyendo autenticacion, gestion de sesiones, proteccion de datos y copias de seguridad automaticas.
---

# Seguridad y Autenticacion

Stellar PLD implementa multiples capas de seguridad para proteger la informacion sensible de las SOFOMes y cumplir con los requisitos regulatorios de la CNBV en materia de PLD.

## Autenticacion de usuarios

### Usuarios de SOFOM

Los usuarios de las SOFOMes acceden al sistema mediante **correo electronico y contrasena**. La autenticacion se gestiona de forma segura con los siguientes mecanismos:

| Aspecto                       | Detalle                                              |
| ----------------------------- | ---------------------------------------------------- |
| Metodo de acceso              | Correo electronico + contrasena                      |
| Gestion de sesion             | Tokens JWT firmados y almacenados en cookies seguras |
| Renovacion de sesion          | Automatica mientras el usuario esta activo           |
| Almacenamiento de contrasenas | Hash seguro (nunca se almacenan en texto plano)      |

### Administradores internos

Los administradores de Stellar utilizan un metodo de acceso diferente, sin contrasena:

| Aspecto               | Detalle                                                 |
| --------------------- | ------------------------------------------------------- |
| Metodo de acceso      | Enlace magico (_magic link_) enviado por correo         |
| Validez del enlace    | 15 minutos                                              |
| Duracion de la sesion | 8 horas, sin renovacion automatica                      |
| Almacenamiento        | Cookie segura exclusiva para el panel de administracion |

::: tip Mejores practicas de seguridad

- No comparta sus credenciales de acceso con otros usuarios.
- Cierre la sesion al terminar de trabajar, especialmente en equipos compartidos.
- Si sospecha que su cuenta ha sido comprometida, solicite un restablecimiento de contrasena de inmediato.
- Verifique que la URL del sistema sea la correcta antes de ingresar sus credenciales.
  :::

## Roles y permisos

El sistema utiliza un esquema de control de acceso basado en roles (RBAC) para determinar que puede hacer cada usuario.

| Rol                        | Nivel de acceso                                     |
| -------------------------- | --------------------------------------------------- |
| **Administrador de SOFOM** | Acceso completo a todas las funciones de su SOFOM   |
| **Empleado de SOFOM**      | Acceso limitado segun los permisos asignados        |
| **Administrador interno**  | Gestion de la plataforma y soporte (panel separado) |

Para mas detalles sobre los permisos de cada rol, consulte la seccion de [Roles](/roles/).

## Gestion de sesiones

Las sesiones se manejan mediante tokens JWT (_JSON Web Tokens_) que incluyen la informacion necesaria para identificar al usuario y su SOFOM:

| Caracteristica | Descripcion                                       |
| -------------- | ------------------------------------------------- |
| Tipo de token  | JWT firmado digitalmente                          |
| Contenido      | Identificador de usuario, correo, rol y SOFOM     |
| Almacenamiento | Cookie `httpOnly` (no accesible desde JavaScript) |
| Renovacion     | Automatica para usuarios de SOFOM                 |

::: warning
Si su sesion expira mientras trabaja, el sistema le redirigira automaticamente a la pagina de inicio de sesion. Los datos no guardados podrian perderse. Guarde su trabajo con frecuencia.
:::

## Proteccion de datos

### Cookies seguras

Todas las cookies de autenticacion se configuran con el atributo `httpOnly`, lo que impide que sean accesibles desde codigo del navegador. Esto protege contra ataques de robo de sesion.

### Separacion de acceso

Cada SOFOM accede unicamente a sus propios datos. No es posible visualizar ni modificar informacion de otras SOFOMes desde una cuenta regular.

### Registro de acciones

Todas las acciones relevantes dentro del sistema quedan registradas con fines de auditoria, incluyendo:

- Quien realizo la accion
- Que accion fue realizada
- Cuando se llevo a cabo

## Copias de seguridad

El sistema realiza **copias de seguridad automaticas cada hora** para garantizar la proteccion de los datos ante cualquier eventualidad.

| Aspecto                    | Detalle                                                                |
| -------------------------- | ---------------------------------------------------------------------- |
| Frecuencia                 | Cada hora                                                              |
| Retencion                  | 7 dias (168 copias)                                                    |
| Bases de datos respaldadas | MongoDB (datos de la aplicacion) y PostgreSQL (listas negras)          |
| Almacenamiento             | Servicio de almacenamiento en la nube, separado del servidor principal |
| Formato                    | Comprimido para optimizar espacio                                      |

::: info Proceso de restauracion
En caso de necesitar restaurar datos desde una copia de seguridad, contacte al equipo de soporte tecnico de Stellar. El proceso de restauracion es realizado exclusivamente por el equipo de infraestructura y puede completarse en minutos, dependiendo del volumen de datos. Las copias mas recientes estan disponibles de forma inmediata.
:::

### Que se respalda

- **Datos de la aplicacion**: clientes, operaciones financieras, alertas PLD, reportes, configuraciones de cada SOFOM.
- **Listas de control**: base de datos de listas negras utilizada para la validacion KYC.

## Paginas relacionadas

- [Administracion — Vision General](/administracion/)
- [Impersonacion de Usuarios](/administracion/impersonacion)
- [Roles del Sistema](/roles/)
