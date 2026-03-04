---
title: Jerarquia de Roles
description: Sistema de control de acceso basado en roles (RBAC) de Stellar PLD. Jerarquia de 9 roles, matriz de permisos y asignacion de acceso para SOFOMes.
---

# Jerarquia de Roles

Stellar PLD utiliza un sistema de **control de acceso basado en roles (RBAC)** con 9 roles diseñados para cubrir todas las funciones operativas y de cumplimiento de una SOFOM. Los roles combinan una **jerarquia por niveles** con **fronteras funcionales** que separan las responsabilidades de cumplimiento, credito y operaciones.

## Los 9 Roles del Sistema

| Nivel | Rol                                                    | Descripcion                                                                      |
| ----- | ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 100   | [Administrador](/roles/administrador)                  | Dueño o director de la SOFOM. Acceso total.                                      |
| 90    | [CTO](/roles/cto)                                      | Gerente de tecnologia. Configuracion del sistema, sin acceso a cumplimiento PLD. |
| 80    | [Oficial de Cumplimiento](/roles/oficial-cumplimiento) | Responsable PLD. Alertas, reportes, matriz de riesgo, listas negras.             |
| 70    | [Oficial de Credito](/roles/oficial-credito)           | Originacion de creditos, alta de clientes, gestion de cartera.                   |
| 60    | [Oficial de Cobranza](/roles/oficial-cobranza)         | Recuperacion de cartera vencida, registro de pagos, conciliacion.                |
| 50    | [Gerente de Sucursal](/roles/gerente-sucursal)         | Supervision de sucursal, aprobacion de creditos, gestion de personal.            |
| 40    | [Analista](/roles/analista)                            | Datos operativos de solo lectura, dashboards, exportaciones.                     |
| 30    | [Auditor](/roles/auditor)                              | Lectura total del sistema, pistas de auditoria, revision regulatoria.            |
| 20    | [Empleado](/roles/empleado)                            | Captura basica de datos, acceso minimo.                                          |

:::info Niveles jerarquicos
El nivel determina la jerarquia vertical: un usuario con nivel superior hereda automaticamente los permisos de niveles inferiores en la cadena jerarquica. Sin embargo, existen **fronteras funcionales** que impiden que roles operativos accedan a modulos de cumplimiento y viceversa, independientemente del nivel.
:::

## Como Funciona la Jerarquia

El sistema evalua los permisos en dos dimensiones:

1. **Jerarquia vertical (niveles)**: Un rol de nivel 100 puede realizar cualquier accion que requiera nivel 80 o inferior. Esto se aplica dentro de la misma linea funcional.

2. **Fronteras funcionales (horizontales)**: Los modulos de cumplimiento PLD (alertas, reportes, matriz de riesgo) estan separados de los modulos operativos (creditos, cobranza, cartera). Un Oficial de Credito de nivel 70 **no puede** acceder a alertas PLD, aunque su nivel sea superior al del Oficial de Cumplimiento en la linea operativa.

:::warning Separacion de funciones
La regulacion mexicana PLD exige separacion entre funciones operativas y de cumplimiento. El Oficial de Cumplimiento no debe tener acceso de escritura a datos financieros, y los roles operativos no deben poder dictaminar alertas ni generar reportes CNBV. Solo el Administrador tiene acceso completo a ambas lineas.
:::

## Matriz de Permisos por Modulo

Leyenda: **C** = Acceso completo (CRUD) | **L** = Solo lectura | **P** = Parcial (ver detalle del rol) | **-** = Sin acceso | **S** = Limitado a sucursal

| Modulo                           | Admin | CTO | Of. Cumpl. | Of. Credito | Of. Cobranza | Gte. Sucursal | Analista | Auditor | Empleado |
| -------------------------------- | ----- | --- | ---------- | ----------- | ------------ | ------------- | -------- | ------- | -------- |
| **Clientes / KYC**               | C     | C   | L          | C           | L            | S/L           | L        | L       | P        |
| **Productos (plantillas)**       | C     | C   | -          | L           | -            | L             | L        | L       | -        |
| **Instancias de producto**       | C     | C   | L          | C           | L            | S/P           | L        | L       | L        |
| **Amortizacion**                 | C     | C   | L          | C           | L            | S/L           | L        | L       | L        |
| **Transacciones**                | C     | C   | L          | C           | P            | S/L           | L        | L       | P        |
| **Conciliacion de pagos**        | C     | C   | L          | C           | C            | S/P           | L        | L       | -        |
| **Estados de cuenta revolvente** | C     | C   | L          | C           | L            | S/L           | L        | L       | -        |
| **Alertas PLD**                  | C     | L   | C          | -           | -            | -             | L        | L       | -        |
| **Reportes CNBV**                | C     | L   | C          | -           | -            | -             | L        | L       | -        |
| **Listas negras**                | C     | L   | C          | L           | -            | -             | L        | L       | -        |
| **Matriz de riesgo**             | C     | L   | C          | -           | -            | -             | L        | L       | -        |
| **Evaluaciones de riesgo**       | C     | L   | C          | -           | -            | -             | L        | L       | -        |
| **Perfil transaccional**         | C     | C   | C          | L           | -            | -             | L        | L       | -        |
| **Dashboard PLD**                | C     | L   | C          | -           | -            | -             | L        | L       | -        |
| **Dashboard Cartera**            | C     | C   | -          | C           | C            | S             | L        | L       | -        |
| **Empleados / Usuarios**         | C     | P   | -          | -           | -            | S/L           | -        | L       | -        |
| **Sucursales**                   | C     | C   | -          | -           | -            | L             | -        | L       | -        |
| **Configuracion**                | C     | C   | -          | -           | -            | -             | -        | L       | -        |
| **Archivos**                     | C     | C   | L          | C           | L            | S/L           | L        | L       | P        |
| **Historial de acciones**        | C     | L   | C          | L           | L            | S/L           | L        | L       | -        |

:::details Explicacion de la leyenda

- **C (Completo)**: El rol puede ver, crear, editar y eliminar registros en este modulo.
- **L (Lectura)**: El rol solo puede consultar informacion. No puede crear, editar ni eliminar.
- **P (Parcial)**: El rol tiene acceso limitado a ciertas acciones. Consulta la pagina del rol para ver el detalle.
- **S (Sucursal)**: El acceso esta limitado a datos de la sucursal asignada al usuario.
- **- (Sin acceso)**: El modulo no es visible ni accesible para este rol.
  :::

## Asignacion de Roles

Los roles se asignan al momento de crear un usuario en el sistema. Solo ciertos roles pueden crear y gestionar usuarios:

| Accion                        | Roles autorizados  |
| ----------------------------- | ------------------ |
| Crear usuarios                | Administrador, CTO |
| Asignar roles                 | Administrador, CTO |
| Bloquear/desbloquear usuarios | Administrador, CTO |
| Cambiar rol de un usuario     | Administrador, CTO |

:::warning Restriccion de nivel
El CTO puede crear usuarios con roles de nivel igual o inferior al suyo (nivel 90). Solo el Administrador puede crear otros usuarios con rol de Administrador.
:::

## Roles por Area Funcional

### Linea de Cumplimiento PLD

Roles con acceso a modulos de prevencion de lavado de dinero:

- [Administrador](/roles/administrador) -- Acceso total, supervision general
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) -- Responsable directo de PLD
- [Auditor](/roles/auditor) -- Revision de solo lectura para auditorias
- [Analista](/roles/analista) -- Consulta de datos para analisis

### Linea Operativa (Credito y Cobranza)

Roles enfocados en la operacion crediticia:

- [Administrador](/roles/administrador) -- Acceso total, supervision general
- [CTO](/roles/cto) -- Configuracion de productos y sistema
- [Oficial de Credito](/roles/oficial-credito) -- Originacion y gestion de cartera
- [Oficial de Cobranza](/roles/oficial-cobranza) -- Recuperacion de pagos vencidos
- [Gerente de Sucursal](/roles/gerente-sucursal) -- Supervision de sucursal

### Soporte Operativo

- [Empleado](/roles/empleado) -- Captura basica en ventanilla
