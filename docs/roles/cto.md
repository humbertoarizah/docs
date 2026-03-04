---
title: CTO (Gerente de Tecnologia)
description: Rol de CTO en Stellar PLD. Configuracion del sistema, gestion de usuarios, productos y sucursales. Acceso de solo lectura a modulos de cumplimiento PLD.
---

# CTO (Gerente de Tecnologia) <Badge type="tip" text="Nivel 90" />

El CTO (Chief Technology Officer) es el responsable de la infraestructura tecnologica, la configuracion del sistema y la continuidad operativa de la plataforma dentro de la SOFOM. Gestiona cuentas de usuario, configura plantillas de productos, supervisa la estructura de sucursales y asegura que la plataforma este correctamente parametrizada.

El CTO **no es un oficial de cumplimiento**. No dictamina alertas, no genera reportes regulatorios ni gestiona la matriz de riesgo. Su acceso a modulos PLD esta limitado a **solo lectura** para fines de diagnostico y supervision del sistema.

## Quien ocupa este rol

En una SOFOM real, el CTO tipicamente:

- Reporta al Director General o al Consejo de Administracion
- Coordina con el Oficial de Cumplimiento en requerimientos del sistema
- Gestiona al equipo de tecnologia (desarrolladores, soporte IT)
- Asegura la disponibilidad y la integridad de los datos
- Maneja las relaciones con proveedores de servicios tecnologicos

## Permisos del CTO

| Modulo                           | Ver | Crear | Editar | Eliminar | Notas                                                 |
| -------------------------------- | --- | ----- | ------ | -------- | ----------------------------------------------------- |
| **Dashboard PLD**                | Si  | --    | --     | --       | Solo lectura, metricas y graficas                     |
| **Dashboard Cartera**            | Si  | --    | --     | --       | Vista completa de cartera                             |
| **Clientes / KYC**               | Si  | Si    | Si     | No       | Gestion operativa de clientes                         |
| **Personas relacionadas**        | Si  | Si    | Si     | No       | Vinculada a gestion de clientes                       |
| **Perfil transaccional**         | Si  | Si    | Si     | No       | Perfilamiento de clientes                             |
| **Productos (plantillas)**       | Si  | Si    | Si     | No       | Gestion completa de plantillas de productos           |
| **Instancias de producto**       | Si  | Si    | Si     | No       | Gestion del ciclo de creditos                         |
| **Amortizacion**                 | Si  | Si    | Si     | No       | Gestion de tablas de pago                             |
| **Transacciones**                | Si  | Si    | Si     | No       | Registro y gestion de transacciones                   |
| **Conciliacion de pagos**        | Si  | Si    | Si     | No       | Asignacion de pagos a creditos                        |
| **Estados de cuenta revolvente** | Si  | Si    | Si     | No       | Gestion de credito revolvente                         |
| **Alertas PLD**                  | Si  | No    | No     | No       | **Solo lectura**. No puede dictaminar                 |
| **Reportes CNBV**                | Si  | No    | No     | No       | **Solo lectura**. No puede generar ni enviar          |
| **Listas negras**                | Si  | No    | No     | No       | **Solo lectura**. No puede importar ni modificar      |
| **Matriz de riesgo**             | Si  | No    | No     | No       | **Solo lectura**. No puede crear ni editar plantillas |
| **Evaluaciones de riesgo**       | Si  | No    | No     | No       | **Solo lectura**. No puede calificar ni modificar     |
| **Empleados / Usuarios**         | Si  | Si    | Si     | No       | Puede crear usuarios con rol hasta nivel CTO (90)     |
| **Sucursales**                   | Si  | Si    | Si     | No       | Gestion completa de sucursales                        |
| **Configuracion SOFOM**          | Si  | Si    | Si     | No       | Acceso completo a configuracion                       |
| **Archivos**                     | Si  | Si    | Si     | Si       | Gestion completa incluyendo eliminacion               |
| **Asignaciones**                 | Si  | Si    | Si     | No       | Asignacion masiva de empleados y oficiales            |

:::warning Lo que el CTO NO puede hacer

1. **Dictaminar alertas**: No puede cambiar el estatus de una alerta (PENDIENTE a RELEVANTE/INUSUAL/FALSO POSITIVO). Esto es responsabilidad exclusiva del Oficial de Cumplimiento.
2. **Generar reportes CNBV**: No puede iniciar la generacion ni enviar reportes a autoridades regulatorias.
3. **Modificar listas negras**: No puede importar, crear, editar ni eliminar entradas de listas negras.
4. **Escribir en la matriz de riesgo**: No puede crear plantillas de riesgo, modificar criterios de calificacion ni realizar evaluaciones.
5. **Crear usuarios con rol Administrador**: Solo puede crear usuarios con nivel 90 (CTO) o inferior.
6. **Revertir decisiones de cumplimiento**: No puede anular dictaminaciones ni decisiones de reportes del Oficial de Cumplimiento.
   :::

## Diferencias Clave con el Administrador

| Aspecto                  | Administrador (Nivel 100)  | CTO (Nivel 90)                                    |
| ------------------------ | -------------------------- | ------------------------------------------------- |
| **Alcance**              | Dueño de la plataforma     | Lider tecnologico de la SOFOM                     |
| **Creacion de usuarios** | Puede crear cualquier rol  | Puede crear roles hasta nivel CTO                 |
| **Cumplimiento PLD**     | Acceso completo            | Solo lectura en todos los modulos de cumplimiento |
| **Reportes**             | Puede generar y enviar     | Solo lectura                                      |
| **Alertas**              | Puede dictaminar           | Solo lectura                                      |
| **Listas negras**        | Puede importar y gestionar | Solo lectura                                      |
| **Matriz de riesgo**     | Puede crear y modificar    | Solo lectura                                      |
| **Eliminacion de datos** | Acceso completo            | Limitado solo a archivos                          |

## Flujos de Trabajo Habituales

### Gestion de usuarios

1. Crear cuentas para nuevos empleados con el rol y sucursal correctos.
2. Ajustar roles y permisos cuando cambian las responsabilidades.
3. Resetear credenciales cuando sea necesario.

### Configuracion de productos

4. Configurar o modificar plantillas de productos cuando la SOFOM lanza nuevos productos crediticios.
5. Parametrizar tasas, plazos y requisitos de garantia.

### Operaciones de sucursales

6. Crear o modificar sucursales conforme la SOFOM se expande.
7. Asignar empleados a sucursales.

### Supervision del sistema

8. Revisar el Dashboard PLD y Cartera para diagnosticar problemas reportados por otros usuarios.
9. Verificar que los modulos de cumplimiento funcionan correctamente (lectura).
10. Gestionar archivos y documentos para mantener el orden del sistema.

### Asignaciones

11. Asignar masivamente oficiales de credito y empleados a clientes e instancias de producto para distribuir la carga de trabajo.

:::tip Consejo
El valor del CTO esta en mantener la plataforma correctamente configurada y disponible. Cuando detecte patrones inusuales en los datos, escale al Oficial de Cumplimiento en lugar de intentar tomar acciones de cumplimiento directamente.
:::

## Roles Relacionados

- [Administrador](/roles/administrador) -- Nivel superior con acceso total incluyendo cumplimiento PLD
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) -- Contraparte en la linea de cumplimiento
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
