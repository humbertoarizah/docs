---
title: Auditor
description: Rol de Auditor en Stellar PLD. Acceso global de solo lectura para auditoria interna, externa y revisiones regulatorias de la CNBV.
---

# Auditor <Badge type="tip" text="Nivel 30" />

El Auditor tiene **acceso de solo lectura a la totalidad del sistema**. Este rol existe para auditores internos, auditores externos e inspectores regulatorios de la CNBV que requieren visibilidad completa de las operaciones y controles de cumplimiento de la SOFOM sin poder modificar ningun dato.

La regulacion financiera mexicana exige que el personal de auditoria pueda verificar de manera independiente los controles de cumplimiento, registros de transacciones y manejo de alertas sin interferencia operativa.

## Quien ocupa este rol

- **Inspectores de la CNBV** realizando examenes regulatorios presenciales o remotos
- **Auditores externos** de firmas contratadas para auditorias anuales PLD/AML
- **Departamento de auditoria interna** realizando revisiones periodicas de cumplimiento
- **Consultores** (Deloitte, EY, KPMG, etc.) contratados para evaluaciones de programas AML

## Permisos del Auditor

El Auditor puede **ver todo** pero **no puede modificar nada**.

| Modulo                           | Ver | Crear | Editar | Eliminar | Notas                                                                               |
| -------------------------------- | --- | ----- | ------ | -------- | ----------------------------------------------------------------------------------- |
| **Dashboard PLD**                | Si  | --    | --     | --       | Todos los widgets, metricas y graficas                                              |
| **Dashboard Cartera**            | Si  | --    | --     | --       | Vision general de cartera                                                           |
| **Clientes / KYC**               | Si  | No    | No     | No       | Todos los campos, personas relacionadas, calificaciones de riesgo                   |
| **Productos (plantillas)**       | Si  | No    | No     | No       | Plantillas de productos                                                             |
| **Instancias de producto**       | Si  | No    | No     | No       | Detalles de creditos, estatus, metricas                                             |
| **Amortizacion**                 | Si  | No    | No     | No       | Tablas de pago, esperado vs real                                                    |
| **Transacciones**                | Si  | No    | No     | No       | Todos los tipos de transaccion                                                      |
| **Conciliacion de pagos**        | Si  | No    | No     | No       | Detalles de conciliacion. No puede confirmar ni crear                               |
| **Alertas PLD**                  | Si  | No    | No     | No       | Ver alertas, detalles de deteccion, historial de dictaminacion. No puede dictaminar |
| **Reportes CNBV**                | Si  | No    | No     | No       | Ver reportes, descargar CSV. No puede generar ni enviar                             |
| **Listas negras**                | Si  | No    | No     | No       | Ver listas y resultados de consulta. No puede importar ni editar                    |
| **Matriz de riesgo**             | Si  | No    | No     | No       | Ver plantillas y evaluaciones. No puede modificar                                   |
| **Perfil transaccional**         | Si  | No    | No     | No       | Ver perfiles                                                                        |
| **Empleados / Usuarios**         | Si  | No    | No     | No       | Ver lista de usuarios, roles, accesos. No puede gestionar usuarios                  |
| **Sucursales**                   | Si  | No    | No     | No       | Ver estructura de sucursales                                                        |
| **Configuracion SOFOM**          | Si  | No    | No     | No       | Ver configuracion. No puede modificar                                               |
| **Archivos**                     | Si  | No    | No     | No       | Ver y descargar documentos. No puede subir ni eliminar                              |
| **Historial de acciones**        | Si  | --    | --     | --       | **Funcion central de auditoria**. Acceso completo a registros de actividad          |
| **Estados de cuenta revolvente** | Si  | No    | No     | No       | Ver estados de cuenta                                                               |
| **Avisos**                       | Si  | No    | No     | No       | Solo lectura                                                                        |

:::danger Sin capacidad de modificacion
El Auditor no puede crear, editar ni eliminar **ningun registro** en **ningun modulo** del sistema. Esto se aplica tanto en la interfaz de usuario como a nivel de API. Todas las acciones de escritura (POST, PUT, PATCH, DELETE) estan bloqueadas globalmente para este rol.
:::

## Diferencia con el Analista

| Aspecto                   | Analista (Nivel 40)                          | Auditor (Nivel 30)                       |
| ------------------------- | -------------------------------------------- | ---------------------------------------- |
| **Proposito**             | Inteligencia de negocio, analisis de cartera | Verificacion de cumplimiento regulatorio |
| **Datos de clientes**     | Si                                           | Si                                       |
| **Productos y creditos**  | Si                                           | Si                                       |
| **Transacciones**         | Si                                           | Si                                       |
| **Alertas PLD**           | Si                                           | Si                                       |
| **Reportes CNBV**         | Si                                           | Si                                       |
| **Matriz de riesgo**      | Limitado                                     | Si -- visibilidad completa               |
| **Listas negras**         | Si                                           | Si                                       |
| **Empleados / Usuarios**  | No                                           | Si -- para revision de gobernanza        |
| **Configuracion**         | No                                           | Si -- para auditoria de configuracion    |
| **Historial de acciones** | No                                           | Si -- funcion central de auditoria       |
| **Dashboard PLD**         | Si                                           | Si                                       |
| **Exportacion de datos**  | Limitada                                     | Completa (todos los modulos)             |
| **Indicador visual**      | Ninguno                                      | Banner "Modo Auditoria"                  |
| **Tipo de acceso**        | Permanente                                   | Puede ser temporal                       |

:::info Acceso temporal
El rol de Auditor puede otorgarse temporalmente para periodos especificos de auditoria:

- **Auditorias externas**: Ventanas de acceso de 2 a 4 semanas alineadas con el periodo de la auditoria
- **Inspecciones CNBV**: Duracion del examen regulatorio (dias a semanas)
- **Ciclos de auditoria interna**: Periodos de revision trimestrales o anuales

El Administrador recibe notificacion cuando el acceso del auditor esta por expirar. Las cuentas expiradas se bloquean automaticamente (no se eliminan, para mantener la pista de auditoria).
:::

## Contexto Regulatorio

### Requisitos de Auditoria de la CNBV

La regulacion financiera mexicana exige que las SOFOMes:

- Provean a los auditores acceso irrestricto a todos los registros PLD/AML durante examenes
- Mantengan pistas de auditoria completas de todas las acciones de cumplimiento
- Demuestren que los procesos de deteccion, dictaminacion y reporte de alertas funcionan correctamente
- Muestren segregacion adecuada de funciones en los controles de acceso
- Comprueben que la consulta de listas negras se realiza de manera consistente

### Necesidades de Evidencia del Auditor

Los auditores tipicamente necesitan verificar:

1. **Completitud**: Que todas las alertas requeridas estan siendo detectadas (19 servicios de deteccion operativos)
2. **Precision**: Que las decisiones de dictaminacion estan debidamente justificadas
3. **Oportunidad**: Que los reportes CNBV se envian dentro de los plazos regulatorios
4. **Autorizacion**: Que solo personal autorizado realiza acciones de cumplimiento
5. **Integridad**: Que los datos no han sido alterados (verificacion de pista de auditoria)

## Flujos de Trabajo Habituales

### Revision de registros de clientes

1. Verificar la completitud del KYC, clasificaciones de riesgo y resultados de consulta de listas negras para una muestra de clientes.

### Rastreo de transacciones

2. Seguir los flujos de dinero desde el desembolso a traves de los pagos. Verificar la precision de las conciliaciones.

### Examen de alertas

3. Revisar los resultados de deteccion de alertas, decisiones de dictaminacion y justificaciones de resolucion.

### Inspeccion de reportes

4. Verificar los envios de reportes CNBV (RELEVANTES, INUSUALES, PREOCUPANTES INTERNAS) y sus fechas de envio.

### Verificacion de pistas de auditoria

5. Revisar los registros de acciones para verificar quien hizo que y cuando. Esta es la funcion central del Auditor.

### Revision de gobernanza

6. Verificar la lista de usuarios, sus roles, niveles de acceso, sucursales y estatus de activacion para confirmar la segregacion adecuada de funciones.

### Exportacion de evidencia

7. Descargar registros, reportes y bitacoras para incluir como evidencia en los papeles de trabajo de auditoria.

:::tip Consejo
El historial de acciones es su herramienta mas poderosa. Cada operacion realizada en el sistema queda registrada con el usuario que la realizo, la fecha, el tipo de accion y la entidad afectada. Utilicelo para reconstruir la secuencia de eventos durante una investigacion.
:::

## Roles Relacionados

- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) -- El Auditor verifica la efectividad de los controles implementados por este rol
- [Administrador](/roles/administrador) -- Otorga acceso de Auditor y gestiona los periodos de acceso
- [Analista](/roles/analista) -- Rol similar de solo lectura pero con alcance mas limitado y enfoque operativo
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
