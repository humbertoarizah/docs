---
title: Administrador
description: Rol de Administrador en Stellar PLD. Acceso total al sistema, gestion de usuarios, configuracion de la SOFOM y supervision de cumplimiento PLD.
---

# Administrador <Badge type="tip" text="Nivel 100" />

El Administrador es el **dueño, director general o representante legal de la SOFOM**. Es el rol con el nivel mas alto del sistema y tiene acceso completo a todos los modulos, tanto operativos como de cumplimiento.

## Quien ocupa este rol

En una SOFOM real, el Administrador es la persona que:

- Tiene la representacion legal de la entidad ante la CNBV y la UIF
- Es responsable final del cumplimiento PLD/AML, aunque delegue operativamente en el Oficial de Cumplimiento
- Firma la configuracion del sistema: umbrales de alerta, plantillas de matriz de riesgo, definicion de sucursales
- Administra el directorio de empleados: quien accede a la plataforma, con que rol y si debe ser bloqueado
- Tiene responsabilidad fiduciaria sobre toda la cartera de creditos
- Es el punto de escalamiento final para decisiones de cumplimiento que excedan la autoridad del Oficial de Cumplimiento

En la practica, el Administrador revisa dashboards y supervisa la operacion. Configura el sistema, revisa metricas de alto nivel e interviene solo cuando se requiere autoridad a nivel de dueño.

## Permisos del Administrador

| Modulo                           | Ver | Crear | Editar | Eliminar | Notas                                                             |
| -------------------------------- | --- | ----- | ------ | -------- | ----------------------------------------------------------------- |
| **Dashboard PLD**                | Si  | --    | --     | --       | Visibilidad completa de metricas                                  |
| **Dashboard Cartera**            | Si  | --    | --     | --       | Visibilidad completa de cartera                                   |
| **Alertas**                      | Si  | --    | Si     | --       | Puede dictaminar y resolver alertas; ve los 19 tipos de deteccion |
| **Reportes CNBV**                | Si  | Si    | Si     | --       | Ciclo completo de reportes regulatorios                           |
| **Clientes / KYC**               | Si  | Si    | Si     | No       | Solo baja logica mediante cambio de estatus                       |
| **Personas relacionadas**        | Si  | Si    | Si     | Si       | Gestion de relaciones del cliente                                 |
| **Productos (plantillas)**       | Si  | Si    | Si     | No       | Desactivar, no eliminar                                           |
| **Instancias de producto**       | Si  | Si    | Si     | No       | Ciclo completo de creditos                                        |
| **Amortizacion**                 | Si  | Si    | Si     | No       | Generar, guardar y modificar tablas                               |
| **Transacciones**                | Si  | Si    | Si     | No       | Pagos, desembolsos, importacion masiva                            |
| **Conciliacion de pagos**        | Si  | Si    | Si     | No       | Asignar y confirmar pagos                                         |
| **Estados de cuenta revolvente** | Si  | Si    | Si     | No       | Gestion de credito revolvente                                     |
| **Listas negras**                | Si  | Si    | Si     | Si       | Carga de CSV, gestion completa                                    |
| **Consulta de listas negras**    | Si  | Si    | --     | --       | Revision de todos los resultados                                  |
| **Matriz de riesgo**             | Si  | Si    | Si     | Si       | Plantillas y evaluaciones                                         |
| **Evaluaciones de riesgo**       | Si  | Si    | Si     | No       | Calificar y clasificar clientes                                   |
| **Perfil transaccional**         | Si  | Si    | Si     | Si       | Plantillas y perfiles de clientes                                 |
| **Empleados / Usuarios**         | Si  | Si    | Si     | Si       | Asignacion de roles, bloqueo de usuarios                          |
| **Asignaciones**                 | Si  | Si    | Si     | Si       | Masivas e individuales                                            |
| **Sucursales**                   | Si  | Si    | Si     | Si       | Ciclo completo de sucursales                                      |
| **Configuracion SOFOM**          | Si  | --    | Si     | --       | Configuracion del sistema                                         |
| **Configuracion de alertas**     | Si  | --    | Si     | --       | Umbrales de deteccion                                             |
| **Integraciones**                | Si  | Si    | Si     | Si       | Servicios externos                                                |
| **Archivos**                     | Si  | Si    | Si     | Si       | Gestion documental                                                |
| **Historial de acciones**        | Si  | --    | --     | --       | Pista de auditoria inalterable                                    |
| **Buzon anonimo**                | Si  | --    | --     | --       | Recepcion de denuncias anonimas                                   |

## Capacidades Exclusivas del Administrador

Estas operaciones solo estan disponibles para el rol de Administrador:

| Capacidad                            | Detalle                                                                    |
| ------------------------------------ | -------------------------------------------------------------------------- |
| Crear usuarios con rol Administrador | El CTO puede crear usuarios hasta su propio nivel, pero no Administradores |
| Bloquear y desbloquear usuarios      | Compartido con CTO                                                         |
| Cambiar roles de usuarios            | Compartido con CTO                                                         |
| Editar configuracion de la SOFOM     | Compartido con CTO                                                         |
| Gestionar sucursales                 | Compartido con CTO                                                         |
| Enviar reportes CNBV                 | Compartido con Oficial de Cumplimiento                                     |
| Dictaminar alertas                   | Compartido con Oficial de Cumplimiento                                     |

:::warning Lo que el Administrador NO debe hacer

1. **Eliminar registros de auditoria**: El historial de acciones es inmutable. Ni siquiera el Administrador puede modificar o eliminar registros de auditoria.
2. **Eliminar definitivamente clientes o creditos**: Los requisitos de retencion regulatoria exigen que los registros financieros nunca se destruyan. Se deben usar transiciones de estatus (RECHAZADO, CANCELADO, CERRADO).
3. **Auto-degradar su rol para evadir controles**: Los cambios de rol quedan registrados en la pista de auditoria.
4. **Acceder directamente a la base de datos**: Todas las acciones deben pasar por la plataforma para garantizar la captura en la pista de auditoria.
   :::

## Flujos de Trabajo Habituales

### Revision matutina

1. Abrir el Dashboard PLD para revisar el volumen de alertas generadas durante la noche, alertas pendientes y brechas criticas de cumplimiento.
2. Cambiar al Dashboard de Cartera para verificar la salud de la cartera: volumen de desembolsos, tasas de morosidad y concentracion de cartera vencida.

### Gestion de usuarios

3. Crear cuentas para nuevas contrataciones y asignar el rol apropiado.
4. Ajustar roles cuando cambian las responsabilidades de un empleado.
5. Bloquear inmediatamente a empleados que dejan la organizacion.

### Supervision de cumplimiento

6. Revisar alertas o reportes escalados por el Oficial de Cumplimiento que requieran autorizacion a nivel de dueño.
7. Verificar que los reportes CNBV (RELEVANTES, INUSUALES, PREOCUPANTES INTERNAS) se envien a tiempo.
8. Consultar el historial de acciones para asegurar que los empleados operan dentro de los parametros esperados.

### Configuracion del sistema

9. Ajustar periodicamente los umbrales de deteccion de alertas segun actualizaciones regulatorias o cambios en el apetito de riesgo.
10. Crear, editar o desactivar sucursales conforme crece o se reestructura la SOFOM.

:::tip Consejo
El Administrador no necesita realizar captura de datos diaria. Su valor esta en la supervision, configuracion y toma de decisiones a nivel directivo. Delegue las operaciones cotidianas a los roles especializados.
:::

## Roles Relacionados

- [CTO](/roles/cto) -- Comparte muchas capacidades administrativas, pero sin acceso de escritura a modulos PLD
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) -- Responsable operativo de PLD, reporta al Administrador
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
