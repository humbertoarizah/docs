---
title: Oficial de Credito
description: Rol de Oficial de Credito en Stellar PLD. Originacion de creditos, alta de clientes, gestion de cartera y registro de transacciones.
---

# Oficial de Credito <Badge type="tip" text="Nivel 70" />

El Oficial de Credito es el especialista en originacion de creditos dentro de la SOFOM. Es el principal rol generador de ingresos: da de alta clientes, estructura productos crediticios, origina creditos y gestiona su cartera asignada a lo largo del ciclo de vida del prestamo.

## Quien ocupa este rol

En una SOFOM tipica, el Oficial de Credito:

- Reporta a un Gerente de Sucursal o directamente al Administrador/CTO
- Gestiona una cartera de 50 a 200 creditos activos
- Es evaluado por volumen de originacion, salud de cartera (dias de mora) y tasa de recuperacion
- **No tiene responsabilidades de cumplimiento PLD** -- ese es el dominio del Oficial de Cumplimiento

## Permisos del Oficial de Credito

### Modulos con acceso completo

| Modulo                                | Ver | Crear | Editar | Eliminar | Notas                              |
| ------------------------------------- | --- | ----- | ------ | -------- | ---------------------------------- |
| **Dashboard Cartera**                 | Si  | --    | --     | --       | Dashboard principal de este rol    |
| **Clientes / KYC**                    | Si  | Si    | Si     | No       | Alta y actualizacion de clientes   |
| **Personas relacionadas**             | Si  | Si    | Si     | No       | Para clientes asignados            |
| **Instancias de producto (creditos)** | Si  | Si    | Si     | No       | Originacion y gestion de creditos  |
| **Originacion**                       | Si  | Si    | Si     | --       | Flujo completo de originacion      |
| **Amortizacion**                      | Si  | Si    | Si     | No       | Generar y gestionar tablas de pago |
| **Transacciones**                     | Si  | Si    | Si     | No       | Registrar pagos y desembolsos      |
| **Conciliacion de pagos**             | Si  | Si    | Si     | No       | Asignar pagos a periodos           |
| **Archivos**                          | Si  | Si    | Si     | No       | Subir y ver documentos de clientes |

### Modulos con acceso de solo lectura

| Modulo                           | Notas                                                                |
| -------------------------------- | -------------------------------------------------------------------- |
| **Productos (plantillas)**       | Solo lectura. Las plantillas las gestiona el Administrador/CTO       |
| **Estados de cuenta revolvente** | Solo lectura para clientes asignados                                 |
| **Perfil transaccional**         | Solo lectura. Gestionado por cumplimiento                            |
| **Consulta de listas negras**    | Solo ver resultados, no puede ejecutar consultas ni gestionar listas |
| **Historial de acciones**        | Solo lectura                                                         |
| **Buzon anonimo**                | Puede enviar denuncias anonimas                                      |

### Modulos sin acceso

| Modulo                       | Razon                  |
| ---------------------------- | ---------------------- |
| **Dashboard PLD**            | Modulo de cumplimiento |
| **Alertas**                  | Modulo de cumplimiento |
| **Reportes CNBV**            | Modulo de cumplimiento |
| **Matriz de riesgo**         | Modulo de cumplimiento |
| **Evaluaciones de riesgo**   | Modulo de cumplimiento |
| **Configuracion de alertas** | Modulo de cumplimiento |
| **Empleados / Usuarios**     | Modulo administrativo  |
| **Sucursales**               | Modulo administrativo  |
| **Configuracion SOFOM**      | Modulo administrativo  |
| **Asignaciones**             | Modulo administrativo  |
| **Integraciones**            | Modulo administrativo  |

:::warning Lo que el Oficial de Credito NO puede hacer

1. **Acceder a modulos PLD**: Alertas, reportes, matriz de riesgo y listas negras estan completamente bloqueados. No aparecen en el menu de navegacion.
2. **Dictaminar alertas**: Exclusivo del Oficial de Cumplimiento y Administrador.
3. **Eliminar registros**: No puede eliminar clientes, creditos, transacciones ni ningun otro registro.
4. **Crear o editar plantillas de productos**: Solo lectura. Las plantillas son gestionadas por el Administrador y CTO.
5. **Ejecutar consultas de listas negras**: Solo puede ver los resultados ya generados.
6. **Gestionar usuarios, sucursales o configuracion**: Funciones administrativas bloqueadas.
7. **Ver el Dashboard PLD**: Solo tiene acceso al Dashboard de Cartera.
   :::

## Alcance de Datos

El Oficial de Credito debe ver **unicamente su cartera asignada**:

- **Clientes**: Solo los asignados a el (via campo de asignacion o membresia de sucursal)
- **Instancias de producto**: Solo los creditos donde es el oficial de originacion
- **Transacciones**: Solo las pertenecientes a sus creditos asignados
- **Amortizacion**: Solo para sus instancias de producto asignadas

:::info SOFOMes pequeñas
Si la SOFOM es pequeña (por ejemplo, una sola sucursal), el Administrador puede otorgar visibilidad de todos los clientes. Esta es una configuracion ajustable, no una regla fija.
:::

## Flujos de Trabajo Habituales

### 1. Alta de clientes (Onboarding)

1. Recibir al prospecto de credito (referido o en ventanilla).
2. Crear el perfil del cliente (Individual, Empresa o Fideicomiso) con datos KYC.
3. Subir documentacion requerida (identificacion, comprobante de domicilio, estados financieros).
4. Verificar los resultados de consulta de listas negras (solo lectura) para confirmar que el cliente no esta señalado.
5. Actualizar informacion del cliente conforme se refinan los datos KYC.

### 2. Originacion de creditos

6. Seleccionar la plantilla de producto apropiada para el cliente (ej. Credito Simple, Revolvente).
7. Crear una instancia de producto (credito) para el cliente con terminos especificos.
8. Generar la tabla de amortizacion con el metodo apropiado.
9. Revisar y confirmar la estructura del credito antes del desembolso.
10. Registrar la transaccion de desembolso inicial.

### 3. Gestion de cartera

11. Monitorear creditos asignados via el Dashboard de Cartera.
12. Dar seguimiento a tasas de cumplimiento de pago, dias de mora y saldos pendientes.
13. Registrar transacciones de pago entrantes.
14. Asignar pagos a periodos de amortizacion especificos.
15. Gestionar estados de cuenta de creditos revolventes cuando aplique.

:::tip Consejo
Utilice el Dashboard de Cartera como punto de partida cada mañana. Le permite identificar rapidamente creditos con pagos vencidos y priorizar el seguimiento con los acreditados.
:::

## Roles Relacionados

- [Oficial de Cobranza](/roles/oficial-cobranza) -- Se encarga de la recuperacion cuando un credito cae en mora
- [Gerente de Sucursal](/roles/gerente-sucursal) -- Supervisa y aprueba creditos en la sucursal
- [Empleado](/roles/empleado) -- Apoya en la captura basica de datos de clientes
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
