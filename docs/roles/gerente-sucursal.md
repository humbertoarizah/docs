---
title: Gerente de Sucursal
description: Rol de Gerente de Sucursal en Stellar PLD. Supervision de operaciones de sucursal, aprobacion de creditos y monitoreo de cartera con alcance limitado a su sucursal.
---

# Gerente de Sucursal <Badge type="tip" text="Nivel 50" />

El Gerente de Sucursal es el responsable de supervisar las operaciones diarias de una sucursal especifica de la SOFOM. Gestiona al personal de su sucursal, aprueba creditos originados por los oficiales de credito y monitorea el desempeño de la cartera a nivel de sucursal.

Su caracteristica mas importante es que su visibilidad esta **limitada exclusivamente a su sucursal asignada** -- no puede ver clientes, creditos, transacciones ni empleados de otras sucursales.

## Quien ocupa este rol

En una SOFOM real, el Gerente de Sucursal tipicamente:

- Reporta al Director General o Gerente Regional
- Supervisa a oficiales de credito, oficiales de cobranza y empleados dentro de su sucursal
- Aprueba o rechaza solicitudes de credito originadas por oficiales de credito
- Monitorea la salud de la cartera a nivel de sucursal (capital desembolsado, morosidad, recuperacion)
- Escala situaciones de cumplimiento al Oficial de Cumplimiento
- **No** interactua con reportes regulatorios ni dictaminacion de alertas

:::info Cuando aplica este rol
El rol de Gerente de Sucursal es relevante para **SOFOMes con multiples sucursales** -- instituciones que operan en varias ubicaciones fisicas. Para una SOFOM de sucursal unica, este rol puede no ser necesario ya que el CTO o Administrador pueden supervisar directamente.
:::

## Permisos del Gerente de Sucursal

Todos los permisos estan **limitados a datos de la sucursal asignada**.

| Modulo                           | Ver      | Crear | Editar  | Eliminar | Notas                                                                             |
| -------------------------------- | -------- | ----- | ------- | -------- | --------------------------------------------------------------------------------- |
| **Dashboard Cartera**            | Sucursal | --    | --      | --       | Solo metricas de su sucursal                                                      |
| **Clientes / KYC**               | Sucursal | No    | No      | No       | Solo lectura, clientes vinculados a su sucursal                                   |
| **Personas relacionadas**        | Sucursal | No    | No      | No       | Via asociacion con clientes de la sucursal                                        |
| **Perfil transaccional**         | Sucursal | No    | No      | No       | Via asociacion con clientes                                                       |
| **Productos (plantillas)**       | Si       | No    | No      | No       | Puede ver el catalogo de productos (global)                                       |
| **Instancias de producto**       | Sucursal | No    | Estatus | No       | Puede aprobar/rechazar creditos de su sucursal. No puede crear ni editar detalles |
| **Amortizacion**                 | Sucursal | No    | No      | No       | Solo lectura, para creditos de su sucursal                                        |
| **Transacciones**                | Sucursal | No    | No      | No       | Solo lectura, transacciones en su ubicacion                                       |
| **Conciliacion de pagos**        | Sucursal | No    | No      | No       | Solo lectura, para creditos de su sucursal                                        |
| **Estados de cuenta revolvente** | Sucursal | No    | No      | No       | Solo lectura, cuentas de su sucursal                                              |
| **Empleados**                    | Sucursal | No    | No      | No       | Solo lectura, empleados de su sucursal                                            |
| **Sucursales**                   | Propia   | No    | No      | No       | Solo puede ver los detalles de su sucursal                                        |
| **Archivos**                     | Sucursal | No    | No      | No       | Solo lectura, documentos de entidades de su sucursal                              |
| **Historial de acciones**        | Sucursal | No    | No      | No       | Solo lectura, acciones en su sucursal                                             |
| **Avisos**                       | Si       | No    | No      | No       | Puede leer avisos del sistema                                                     |

### Modulos sin acceso

| Modulo                       | Razon                    |
| ---------------------------- | ------------------------ |
| **Dashboard PLD**            | Modulo de cumplimiento   |
| **Alertas PLD**              | Modulo de cumplimiento   |
| **Reportes CNBV**            | Modulo de cumplimiento   |
| **Listas negras**            | Modulo de cumplimiento   |
| **Matriz de riesgo**         | Modulo de cumplimiento   |
| **Evaluaciones de riesgo**   | Modulo de cumplimiento   |
| **Configuracion de alertas** | Modulo de cumplimiento   |
| **Configuracion SOFOM**      | Solo CTO y Administrador |
| **Asignaciones**             | Solo CTO y Administrador |

:::warning Lo que el Gerente de Sucursal NO puede hacer

1. **Acceder a modulos PLD**: No puede ver alertas, reportes, listas negras ni matriz de riesgo. Son modulos exclusivos de cumplimiento.
2. **Ver datos de otras sucursales**: Todas las consultas estan filtradas por su sucursal asignada. Cero visibilidad cruzada entre sucursales.
3. **Crear o editar clientes**: La alta de clientes es responsabilidad del Oficial de Credito. El Gerente revisa y aprueba.
4. **Crear o editar transacciones**: El registro de transacciones lo hacen oficiales de credito o cobranza.
5. **Modificar plantillas de productos**: La configuracion de productos es responsabilidad del CTO y Administrador.
6. **Crear o gestionar usuarios**: La gestion de usuarios es responsabilidad del CTO y Administrador. Solo puede ver al personal de su sucursal.
7. **Acceder a configuracion del sistema**: Restringido al CTO y niveles superiores.
8. **Gestionar asignaciones masivas**: Es responsabilidad del CTO y Administrador.
9. **Generar o enviar reportes**: Los reportes regulatorios son exclusivos del Oficial de Cumplimiento.
10. **Eliminar registros**: No tiene permisos de eliminacion en ningun modulo.
    :::

## Aislamiento por Sucursal

El aspecto mas critico del rol de Gerente de Sucursal es el **aislamiento de datos por sucursal**. Toda su vista de datos esta filtrada por su sucursal asignada.

| Tipo de dato      | Como se vincula a la sucursal                        |
| ----------------- | ---------------------------------------------------- |
| **Empleados**     | Campo de sucursal del usuario                        |
| **Transacciones** | Ubicacion de la transaccion (sucursal)               |
| **Clientes**      | Vinculacion a la sucursal donde fueron dados de alta |
| **Creditos**      | Vinculacion a la sucursal de origen                  |
| **Amortizacion**  | Via la instancia de producto                         |
| **Conciliacion**  | Via transaccion e instancia de producto              |

## Diferencias con Otros Roles

| Aspecto                    | Oficial de Credito (Nivel 70)  | Gerente de Sucursal (Nivel 50) | CTO (Nivel 90)        |
| -------------------------- | ------------------------------ | ------------------------------ | --------------------- |
| **Alcance**                | Toda la SOFOM                  | Solo su sucursal               | Toda la SOFOM         |
| **Crear clientes**         | Si                             | No                             | Si                    |
| **Originar creditos**      | Si (crea instancias)           | No (solo aprueba/rechaza)      | Si                    |
| **Escribir transacciones** | Si                             | No                             | Si                    |
| **Acceso PLD**             | No                             | No                             | Solo lectura          |
| **Gestion de usuarios**    | No                             | No                             | Si                    |
| **Configuracion**          | No                             | No                             | Si                    |
| **Dashboard**              | Cartera (todas las sucursales) | Cartera (solo su sucursal)     | PLD + Cartera (todas) |

## Flujos de Trabajo Habituales

### Revision matutina

1. Revisar el Dashboard de Cartera filtrado a su sucursal. Verificar la salud de la cartera, tasas de morosidad y aprobaciones pendientes.

### Aprobacion de creditos

2. Revisar y aprobar o rechazar solicitudes de credito originadas por los oficiales de credito de su sucursal.
3. Verificar la completitud de datos KYC del cliente antes de la aprobacion.

### Supervision de personal

4. Consultar los empleados asignados a su sucursal.
5. Monitorear la distribucion de carga de trabajo.

### Monitoreo operativo

6. Revisar transacciones procesadas en la sucursal.
7. Verificar la actividad de pagos y el estatus de conciliacion.

### Escalamiento

8. Cuando detecte patrones inusuales, escalar al Oficial de Cumplimiento o al Administrador. No puede tomar acciones de cumplimiento directamente.

:::tip Consejo
Su rol principal es de supervision y aprobacion. Concentrese en revisar la calidad de los creditos originados por su equipo y en mantener saludables los indicadores de morosidad de su sucursal. Escale cualquier situacion inusual al area correspondiente.
:::

## Roles Relacionados

- [Oficial de Credito](/roles/oficial-credito) -- Origina los creditos que usted aprueba
- [Oficial de Cobranza](/roles/oficial-cobranza) -- Gestiona la recuperacion de cartera vencida en su sucursal
- [Empleado](/roles/empleado) -- Personal de ventanilla bajo su supervision
- [CTO](/roles/cto) -- Gestiona la configuracion del sistema y usuarios
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
