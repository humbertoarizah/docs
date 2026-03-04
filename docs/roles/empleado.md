---
title: Empleado
description: Rol de Empleado en Stellar PLD. Rol mas restrictivo del sistema para captura basica de datos, alta de clientes y registro de pagos en ventanilla.
---

# Empleado <Badge type="tip" text="Nivel 20" />

El Empleado es el **rol mas restrictivo** de la plataforma. Es un miembro basico del personal de la SOFOM -- equivalente a un cajero o capturista de datos. Atiende a los clientes en ventanilla, captura informacion basica, registra pagos entrantes y escala cualquier situacion fuera de su alcance a un supervisor.

## Quien ocupa este rol

- Personal de ventanilla en sucursales
- Capturistas de datos
- Asistentes administrativos
- Personal de nuevo ingreso con responsabilidades minimas

En una SOFOM real, esta persona atiende en el mostrador de una sucursal. Un cliente llega a hacer un pago o abrir una cuenta -- el Empleado captura los datos, emite un comprobante y refiere al supervisor si es necesario. No necesita ver dashboards de alertas, matrices de riesgo ni reportes regulatorios.

## Permisos del Empleado

### Modulos con acceso de escritura (limitado)

| Modulo                    | Ver | Crear | Editar | Eliminar | Notas                                                 |
| ------------------------- | --- | ----- | ------ | -------- | ----------------------------------------------------- |
| **Clientes / KYC**        | Si  | Si    | Si     | No       | Funcion principal: alta y actualizacion de clientes   |
| **Personas relacionadas** | Si  | Si    | Si     | No       | Vinculado a la alta de clientes                       |
| **Transacciones**         | Si  | Si    | No     | No       | Puede ver y CREAR pagos. No puede editar ni eliminar  |
| **Archivos**              | Si  | Si    | No     | No       | Puede subir archivos para clientes. No puede eliminar |
| **Mi perfil**             | Si  | --    | Si     | --       | Solo puede actualizar su propio perfil                |

### Modulos con acceso de solo lectura

| Modulo                           | Notas                                                            |
| -------------------------------- | ---------------------------------------------------------------- |
| **Productos (plantillas)**       | Necesita ver el catalogo de productos para consultas de clientes |
| **Instancias de producto**       | Puede ver el estatus de creditos para consultas de clientes      |
| **Amortizacion**                 | Puede ver tablas de pago para informar al cliente                |
| **Estados de cuenta revolvente** | Puede ver estados de cuenta para consultas                       |
| **Avisos**                       | Puede recibir avisos del sistema                                 |
| **Buzon anonimo**                | Puede enviar denuncias anonimas                                  |

### Modulos sin acceso

| Modulo                        | Razon                                   |
| ----------------------------- | --------------------------------------- |
| **Dashboard PLD**             | Datos de cumplimiento                   |
| **Dashboard Cartera**         | Metricas de cartera fuera de su alcance |
| **Alertas PLD**               | Modulo de cumplimiento -- cero acceso   |
| **Configuracion de alertas**  | Modulo de cumplimiento                  |
| **Reportes CNBV**             | Modulo de cumplimiento -- cero acceso   |
| **Listas negras**             | Modulo de cumplimiento -- cero acceso   |
| **Consulta de listas negras** | Modulo de cumplimiento                  |
| **Recibos de consulta**       | Modulo de cumplimiento                  |
| **Matriz de riesgo**          | Modulo de cumplimiento                  |
| **Evaluaciones de riesgo**    | Modulo de cumplimiento                  |
| **Perfil transaccional**      | Perfilamiento de cumplimiento           |
| **Conciliacion de pagos**     | Funcion de supervisor                   |
| **Empleados / Usuarios**      | No puede ver a otros usuarios           |
| **Sucursales**                | Gestion administrativa                  |
| **Configuracion SOFOM**       | Configuracion administrativa            |
| **Integraciones**             | Configuracion administrativa            |
| **Historial de acciones**     | Pista de auditoria para supervisores    |
| **Asignaciones**              | Funcion administrativa                  |
| **Analitica de clientes**     | Funcion de supervisor                   |

:::warning Lo que el Empleado NO puede hacer (lista completa)

1. **Ver datos PLD/AML**: Alertas, configuracion de alertas, notificaciones de alertas, comentarios -- cero acceso.
2. **Ver o generar reportes**: No puede ver reportes CNBV, estadisticas ni alertas elegibles.
3. **Acceder a listas negras**: No puede ver listas negras, ejecutar consultas ni ver recibos.
4. **Acceder a matriz de riesgo**: No puede ver plantillas ni evaluaciones de riesgo.
5. **Ver dashboards**: Ni el Dashboard PLD ni el Dashboard de Cartera.
6. **Gestionar usuarios**: No puede listar, ver, crear, editar ni bloquear a otros usuarios.
7. **Gestionar sucursales**: No puede ver, crear ni editar sucursales.
8. **Modificar configuracion**: No puede ver ni editar configuracion de la SOFOM ni integraciones.
9. **Modificar productos**: No puede crear, editar ni eliminar plantillas de productos. Solo lectura.
10. **Crear o modificar creditos**: No puede crear instancias de producto, cambiar estatus ni actualizar terminos. Solo lectura.
11. **Modificar transacciones**: No puede editar ni eliminar transacciones. Solo puede CREAR nuevas transacciones de pago.
12. **Acceder a conciliacion de pagos**: No puede crear, confirmar ni eliminar conciliaciones.
13. **Crear o modificar amortizacion**: No puede generar, editar ni eliminar tablas de pago.
14. **Eliminar cualquier cosa**: Cero permisos de eliminacion en ninguna entidad.
15. **Cambiar estatus de clientes**: No puede aprobar ni rechazar clientes en el pipeline.
16. **Cambiar estatus de creditos**: No puede mover creditos a traves del pipeline de aprobacion.
17. **Señalar actividad inusual**: No puede marcar instancias de producto como sospechosas.
18. **Asignar usuarios**: No puede asignar masivamente empleados u oficiales a entidades.
19. **Ver perfiles transaccionales**: No puede acceder a datos de perfilamiento de cumplimiento.
20. **Ver analitica de clientes**: No puede acceder a dashboards analiticos.
21. **Ver historial de acciones**: No puede ver la pista de auditoria.
    :::

## Flujos de Trabajo Habituales

### 1. Atencion en ventanilla - Alta de cliente

1. El cliente llega a la ventanilla.
2. El Empleado busca si el cliente ya existe en el sistema.
3. Si no existe, crea un nuevo registro con datos basicos KYC (nombre, RFC, CURP, domicilio).
4. Sube la documentacion requerida (identificacion, comprobante de domicilio).

### 2. Registro de pago

5. El cliente presenta un pago.
6. El Empleado crea un registro de transaccion con monto, metodo de pago y referencia.
7. La transaccion queda registrada automaticamente en la pista de auditoria.

### 3. Consulta de credito

8. El cliente pregunta por su saldo o proxima fecha de pago.
9. El Empleado busca la instancia de producto del cliente para consultar el estatus y la informacion relevante (solo lectura).
10. Puede consultar la tabla de amortizacion para informar al cliente sobre su proxima fecha de pago y monto.

### 4. Actualizacion de datos

11. El cliente proporciona un nuevo domicilio o telefono.
12. El Empleado edita el registro del cliente para actualizar la informacion.

### 5. Escalamiento

13. Si ocurre algo inusual (transaccion grande en efectivo, estatus desconocido del cliente, error del sistema), el Empleado escala verbalmente al Oficial de Credito o Gerente de Sucursal.
14. El Empleado **no** marca alertas ni cambia estatus por su cuenta.

:::tip Consejo
Si un cliente realiza una operacion que le parece inusual, utilice el Buzon Anonimo para reportarlo. Esta funcion esta disponible para todos los roles y es una buena practica regulatoria que permite reportar irregularidades de manera confidencial.
:::

## Roles Relacionados

- [Oficial de Credito](/roles/oficial-credito) -- Supervisor directo para temas de credito
- [Gerente de Sucursal](/roles/gerente-sucursal) -- Supervisor de la sucursal
- [Oficial de Cobranza](/roles/oficial-cobranza) -- Gestiona la cobranza de creditos vencidos
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
