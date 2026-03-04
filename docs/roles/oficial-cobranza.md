---
title: Oficial de Cobranza
description: Rol de Oficial de Cobranza en Stellar PLD. Recuperacion de cartera vencida, registro de pagos y conciliacion de transacciones.
---

# Oficial de Cobranza <Badge type="tip" text="Nivel 60" />

El Oficial de Cobranza es el responsable de recuperar saldos vencidos de creditos en la SOFOM. Este rol **no origina creditos ni da de alta clientes** -- su ambito de trabajo comienza en el momento en que un credito cae en mora.

En el dia a dia, trabaja desde el Dashboard de Cartera filtrado a estatus de cartera vencida, contacta a los acreditados, registra pagos entrantes y los asigna contra periodos de amortizacion especificos.

## Quien ocupa este rol

- Personal del area de cobranza de la SOFOM
- Gestores de recuperacion de cartera
- Ejecutivos de cobranza que dan seguimiento a creditos morosos

## Permisos del Oficial de Cobranza

### Modulos con acceso de escritura

| Modulo                    | Ver | Crear | Editar | Eliminar | Notas                                                                |
| ------------------------- | --- | ----- | ------ | -------- | -------------------------------------------------------------------- |
| **Dashboard Cartera**     | Si  | --    | --     | --       | Filtrado a estatus VENCIDO, MOROSO y EN INCUMPLIMIENTO               |
| **Transacciones**         | Si  | Si    | No     | No       | Solo puede crear transacciones tipo PAGO. No puede crear DESEMBOLSOS |
| **Conciliacion de pagos** | Si  | Si    | Si     | No       | Puede asignar y confirmar pagos                                      |

### Modulos con acceso de solo lectura

| Modulo                           | Notas                                                                      |
| -------------------------------- | -------------------------------------------------------------------------- |
| **Clientes**                     | Solo lectura para consultar informacion de contacto y contexto del credito |
| **Personas relacionadas**        | Solo lectura, relevante para co-deudores                                   |
| **Perfil transaccional**         | Solo lectura para entender el comportamiento esperado                      |
| **Productos (plantillas)**       | Solo lectura para entender los terminos del credito                        |
| **Instancias de producto**       | Solo lectura. No puede crear, aprobar ni modificar creditos                |
| **Amortizacion**                 | Ver tablas de pago. No puede generar ni modificar                          |
| **Estados de cuenta revolvente** | Solo lectura para conciliacion                                             |
| **Archivos**                     | Solo lectura de documentos relacionados con creditos                       |

### Modulos sin acceso

| Modulo                        | Razon                  |
| ----------------------------- | ---------------------- |
| **Dashboard PLD**             | Modulo de cumplimiento |
| **Alertas PLD**               | Modulo de cumplimiento |
| **Reportes CNBV**             | Modulo de cumplimiento |
| **Listas negras**             | Modulo de cumplimiento |
| **Consulta de listas negras** | Modulo de cumplimiento |
| **Matriz de riesgo**          | Modulo de cumplimiento |
| **Configuracion de alertas**  | Modulo de cumplimiento |
| **Empleados / Usuarios**      | Funcion administrativa |
| **Sucursales**                | Funcion administrativa |
| **Configuracion SOFOM**       | Funcion administrativa |
| **Asignaciones**              | Funcion administrativa |
| **Historial de acciones**     | Funcion de auditoria   |

:::warning Lo que el Oficial de Cobranza NO puede hacer

1. **Crear clientes o personas relacionadas**: Solo trabaja con clientes existentes.
2. **Crear, aprobar o modificar creditos**: La originacion es funcion del Oficial de Credito.
3. **Generar o modificar tablas de amortizacion**: Solo puede consultarlas.
4. **Crear transacciones de DESEMBOLSO**: Solo puede registrar PAGOS.
5. **Eliminar cualquier registro**: No tiene permisos de eliminacion en ningun modulo.
6. **Acceder a modulos PLD o de cumplimiento**: Completamente bloqueados.
7. **Gestionar usuarios, sucursales o configuracion**: Funciones administrativas bloqueadas.
8. **Ver el historial de acciones o pista de auditoria**: Restringido a roles superiores.
   :::

## Diferencias con el Oficial de Credito

| Aspecto                        | Oficial de Credito (Nivel 70)                           | Oficial de Cobranza (Nivel 60)             |
| ------------------------------ | ------------------------------------------------------- | ------------------------------------------ |
| **Funcion principal**          | Originacion de creditos y gestion de cartera            | Recuperacion de pagos en cartera vencida   |
| **Creacion de clientes**       | Si -- da de alta nuevos clientes                        | No -- solo trabaja con clientes existentes |
| **Originacion de creditos**    | Si -- crea instancias de producto y genera amortizacion | No -- solo trabaja con creditos existentes |
| **Desembolsos**                | Si -- crea transacciones de DESEMBOLSO                  | No                                         |
| **Registro de pagos**          | Si                                                      | Si                                         |
| **Conciliacion de pagos**      | Si                                                      | Si                                         |
| **Generacion de amortizacion** | Si                                                      | No -- solo lectura                         |
| **Alcance del dashboard**      | Cartera completa (todos los estatus)                    | Cartera filtrada a estatus vencidos        |
| **Edicion de clientes**        | Si                                                      | No -- solo lectura                         |

## Flujos de Trabajo Habituales

### Revision matutina

1. Abrir el Dashboard de Cartera filtrado a VENCIDO, MOROSO y EN INCUMPLIMIENTO.
2. Identificar cuentas que requieren accion inmediata.
3. Priorizar por dias de mora, saldo pendiente y clasificacion de riesgo.

### Gestion de cobranza

4. Consultar informacion de contacto del cliente (telefono, correo, domicilio) para iniciar contacto.
5. Revisar los detalles del credito: terminos, fecha de desembolso, oficial de credito asignado y saldo actual.
6. Consultar la tabla de amortizacion para verificar que periodos estan vencidos, parciales o pendientes, y el monto exacto adeudado.

### Registro de pagos

7. Cuando el acreditado realiza un pago, crear una transaccion tipo PAGO contra la instancia de producto correspondiente.
8. Asignar la transaccion al periodo o periodos de amortizacion correctos.
9. Confirmar la conciliacion del pago.

### Creditos revolventes

10. Para productos de credito revolvente, revisar los estados de cuenta para conciliar saldos.

:::tip Consejo
Concentrese en las cuentas con mayor numero de dias de mora primero. El Dashboard de Cartera le permite ordenar y filtrar para identificar rapidamente las cuentas mas criticas. Todas sus acciones quedan automaticamente registradas en la pista de auditoria.
:::

## Roles Relacionados

- [Oficial de Credito](/roles/oficial-credito) -- Origina los creditos que este rol recupera
- [Gerente de Sucursal](/roles/gerente-sucursal) -- Supervisa la operacion de la sucursal
- [Empleado](/roles/empleado) -- Puede registrar pagos basicos en ventanilla
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
