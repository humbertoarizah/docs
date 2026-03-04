---
title: Analista
description: Rol de Analista en Stellar PLD. Acceso de solo lectura a datos operativos y de cumplimiento para analisis de riesgo, cartera y tendencias.
---

# Analista <Badge type="tip" text="Nivel 40" />

El Analista es un rol de **solo lectura** orientado a datos y analisis. Apoya tanto al equipo de credito como al de cumplimiento con revision de informacion, preparacion de analisis y soporte en la toma de decisiones -- sin modificar nunca los datos operativos.

## Quien ocupa este rol

Perfiles tipicos que ocupan este rol:

- **Analista de riesgo** preparando reportes de concentracion de cartera
- **Analista de datos** apoyando al Oficial de Cumplimiento con analisis de tendencias de alertas
- **Analista de credito** revisando metricas de desempeño de cartera y patrones de morosidad
- **Personal junior de cumplimiento** que necesita visibilidad pero no autoridad para tomar acciones

## Permisos del Analista

| Modulo                           | Ver | Crear | Editar | Eliminar | Exportar | Notas                                                                      |
| -------------------------------- | --- | ----- | ------ | -------- | -------- | -------------------------------------------------------------------------- |
| **Dashboard PLD**                | Si  | --    | --     | --       | --       | Visibilidad completa del dashboard                                         |
| **Dashboard Cartera**            | Si  | --    | --     | --       | --       | Metricas de toda la cartera (sin limitar a creditos asignados)             |
| **Clientes / KYC**               | Si  | No    | No     | No       | Si       | Ver todos los datos de clientes, personas relacionadas, perfiles de riesgo |
| **Productos (plantillas)**       | Si  | No    | No     | No       | No       | Solo consultar plantillas                                                  |
| **Instancias de producto**       | Si  | No    | No     | No       | Si       | Ver todos los creditos, sin transiciones de estatus                        |
| **Amortizacion**                 | Si  | No    | No     | No       | Si       | Ver tablas de pago                                                         |
| **Transacciones**                | Si  | No    | No     | No       | Si       | Ver historial de transacciones                                             |
| **Conciliacion de pagos**        | Si  | No    | No     | No       | Si       | Ver conciliaciones, no puede confirmar ni crear                            |
| **Alertas PLD**                  | Si  | No    | No     | No       | Si       | Ver alertas, detalles e historial. No puede dictaminar                     |
| **Reportes CNBV**                | Si  | No    | No     | No       | Si       | Ver y descargar reportes generados. No puede generar ni enviar             |
| **Listas negras**                | Si  | No    | No     | No       | No       | Ver entradas y resultados de consulta. No puede importar ni modificar      |
| **Matriz de riesgo**             | Si  | No    | No     | No       | No       | Ver plantillas y evaluaciones. No puede crear ni modificar                 |
| **Perfil transaccional**         | Si  | No    | No     | No       | No       | Ver perfiles de transacciones de clientes                                  |
| **Estados de cuenta revolvente** | Si  | No    | No     | No       | Si       | Ver estados de cuenta de creditos revolventes                              |
| **Archivos**                     | Si  | No    | No     | No       | Si       | Ver y descargar documentos. No puede subir archivos                        |

### Modulos sin acceso

| Modulo                       | Razon                              |
| ---------------------------- | ---------------------------------- |
| **Empleados / Usuarios**     | Modulo administrativo              |
| **Sucursales**               | Modulo administrativo              |
| **Configuracion SOFOM**      | Modulo administrativo              |
| **Configuracion de alertas** | Modulo administrativo/cumplimiento |
| **Asignaciones**             | Modulo administrativo              |
| **Integraciones**            | Modulo administrativo              |

:::warning Lo que el Analista NO puede hacer

1. **Crear, editar o eliminar** cualquier registro en cualquier modulo.
2. **Dictaminar alertas**: No puede marcar como relevante, inusual ni falso positivo.
3. **Generar o enviar reportes CNBV**: Solo puede ver los reportes ya generados.
4. **Cambiar el estatus de creditos**: No puede aprobar, desembolsar ni cerrar.
5. **Crear o confirmar conciliaciones de pagos**.
6. **Importar datos de listas negras**.
7. **Subir archivos o documentos**.
8. **Modificar plantillas de matriz de riesgo ni evaluaciones**.
9. **Crear o editar perfiles transaccionales**.
10. **Acceder a configuracion del sistema, gestion de usuarios o sucursales**.
    :::

## Que puede exportar el Analista

El Analista tiene la capacidad de exportar datos para analisis fuera de la plataforma:

- Listas de clientes (filtradas) en CSV
- Listas de transacciones (filtradas) en CSV
- Listas de alertas (filtradas) en CSV
- Listas de instancias de producto en CSV
- Tablas de amortizacion en CSV
- Archivos de reportes CNBV (ver y descargar reportes existentes)
- Documentos de clientes (solo descarga, sin subida)

## Diferencia con el Auditor

| Aspecto                   | Analista (Nivel 40)                          | Auditor (Nivel 30)                            |
| ------------------------- | -------------------------------------------- | --------------------------------------------- |
| **Proposito**             | Inteligencia de negocio, analisis de cartera | Verificacion de cumplimiento regulatorio      |
| **Alertas PLD**           | Si                                           | Si                                            |
| **Reportes CNBV**         | Si                                           | Si                                            |
| **Empleados / Usuarios**  | No                                           | Si -- para revision de gobernanza             |
| **Configuracion**         | No                                           | Si -- para auditoria de configuracion         |
| **Historial de acciones** | No                                           | Si -- funcion central de auditoria            |
| **Dashboard PLD**         | Si                                           | Si                                            |
| **Indicador visual**      | Ninguno                                      | Banner de "Modo Auditoria"                    |
| **Tipo de acceso**        | Permanente                                   | Puede ser temporal (por periodo de auditoria) |

:::info Distincion clave
El Analista es un rol operativo permanente para usuarios de negocio que necesitan analisis pero no deben ver datos sensibles de gobernanza (usuarios, configuracion). El Auditor tiene un alcance de lectura mas amplio pero cero capacidad de escritura, y frecuentemente se otorga temporalmente durante periodos de auditoria.
:::

## Flujos de Trabajo Habituales

### Revision matutina

1. Abrir el Dashboard PLD para revisar la generacion de alertas nocturna. Verificar nuevas alertas por tipo y severidad.
2. Cambiar al Dashboard de Cartera para revisar la distribucion de estatus de creditos, tasas de morosidad y concentracion de capital.

### Analisis de datos

3. Buscar y revisar perfiles de clientes, datos KYC, calificaciones de riesgo e historial de transacciones para cuentas señaladas.
4. Explorar la lista de alertas, ver detalles y razon de deteccion.
5. Revisar evaluaciones de matriz de riesgo para clientes. Identificar tendencias en cambios de clasificacion de riesgo.

### Exportacion y reportes

6. Exportar conjuntos de datos filtrados (clientes, transacciones, alertas) para analisis en herramientas de BI o Excel.
7. Revisar reportes CNBV generados. Verificar la precision de datos antes de que el Oficial de Cumplimiento los envie.

:::tip Consejo
Aproveche las capacidades de exportacion para crear analisis especializados fuera de la plataforma. Los filtros avanzados le permiten segmentar los datos por periodo, tipo de producto, sucursal y otros criterios antes de exportar.
:::

## Roles Relacionados

- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) -- El Analista apoya con analisis de tendencias de alertas
- [Oficial de Credito](/roles/oficial-credito) -- El Analista apoya con metricas de desempeño de cartera
- [Auditor](/roles/auditor) -- Rol similar de solo lectura pero con alcance mas amplio y enfoque regulatorio
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
