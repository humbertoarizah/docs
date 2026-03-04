---
title: Oficial de Cumplimiento
description: Rol de Oficial de Cumplimiento en Stellar PLD. Responsable de PLD/AML, dictaminacion de alertas, reportes CNBV, matriz de riesgo y listas negras.
---

# Oficial de Cumplimiento <Badge type="tip" text="Nivel 80" />

El Oficial de Cumplimiento (Compliance Officer) es la persona legalmente designada dentro de la SOFOM como responsable de todas las obligaciones de cumplimiento PLD/AML/CFT (Prevencion de Lavado de Dinero / Anti-Lavado de Dinero / Contra el Financiamiento del Terrorismo).

Este rol tiene **acceso completo a los modulos de cumplimiento** (alertas, reportes, matriz de riesgo, listas negras) pero **acceso de solo lectura a los modulos operativos** (clientes, creditos, transacciones). Esta separacion es un requisito regulatorio.

## Quien ocupa este rol

En una SOFOM real, el Oficial de Cumplimiento:

- Esta registrado ante la CNBV como el oficial de cumplimiento designado de la entidad
- Tiene responsabilidad legal personal por incumplimientos en materia PLD
- Reporta directamente al Consejo de Administracion en asuntos de cumplimiento
- No puede desempeñar funciones operativas (originacion de creditos, cobranza) simultaneamente -- separacion regulatoria de funciones
- No debe tener conflictos de interes con las operaciones comerciales que supervisa
- Es la unica autoridad para clasificar alertas como RELEVANTE, INUSUAL o PREOCUPANTE INTERNA (dictaminacion)
- Firma y envia los reportes regulatorios a la CNBV

Tipicamente hay **un solo** Oficial de Cumplimiento por SOFOM, aunque instituciones grandes pueden tener un equipo de cumplimiento bajo su direccion.

## Permisos del Oficial de Cumplimiento

### Modulos de Cumplimiento (acceso completo)

| Modulo                        | Ver | Crear | Editar | Eliminar | Notas                                               |
| ----------------------------- | --- | ----- | ------ | -------- | --------------------------------------------------- |
| **Alertas PLD**               | Si  | Si    | Si     | No       | Dictaminacion exclusiva de este rol + Administrador |
| **Reportes CNBV**             | Si  | Si    | No     | No       | Generar y enviar reportes regulatorios              |
| **Matriz de riesgo**          | Si  | Si    | Si     | No       | Configurar plantillas de riesgo                     |
| **Evaluaciones de riesgo**    | Si  | Si    | Si     | No       | Ejecutar y enviar evaluaciones de clientes          |
| **Configuracion de alertas**  | Si  | Si    | Si     | No       | Configurar umbrales de deteccion                    |
| **Consulta de listas negras** | Si  | No    | No     | No       | Ver resultados y recibos de consulta                |
| **Dashboard PLD**             | Si  | --    | --     | --       | Acceso completo a metricas PLD                      |
| **Perfil transaccional**      | Si  | No    | No     | No       | Lectura para investigacion                          |

### Modulos Operativos (solo lectura para investigacion)

| Modulo                           | Ver | Crear | Editar | Eliminar | Notas                                  |
| -------------------------------- | --- | ----- | ------ | -------- | -------------------------------------- |
| **Clientes / KYC**               | Si  | No    | No     | No       | Solo lectura para investigacion        |
| **Transacciones**                | Si  | No    | No     | No       | Solo lectura para investigacion        |
| **Instancias de producto**       | Si  | No    | No     | No       | Solo lectura para investigacion        |
| **Amortizacion**                 | Si  | No    | No     | No       | Solo lectura, ver historial            |
| **Estados de cuenta revolvente** | Si  | No    | No     | No       | Solo lectura para investigacion        |
| **Historial de acciones**        | Si  | No    | No     | No       | Acceso completo a pista de auditoria   |
| **Archivos**                     | Si  | No    | No     | No       | Ver documentos para investigacion      |
| **Empleados**                    | Si  | No    | No     | No       | Ver lista de empleados como referencia |
| **Sucursales**                   | Si  | No    | No     | No       | Solo lectura                           |

### Modulos sin acceso

| Modulo                      | Razon                                      |
| --------------------------- | ------------------------------------------ |
| **Dashboard Cartera**       | Es un asunto operativo, no de cumplimiento |
| **Productos (plantillas)**  | La configuracion de productos es operativa |
| **Originacion de creditos** | Funcion del Oficial de Credito             |
| **Configuracion SOFOM**     | Territorio del CTO y Administrador         |

:::warning Lo que el Oficial de Cumplimiento NO puede hacer

1. **Crear o editar clientes**: Es una funcion operativa del Oficial de Credito o Empleado.
2. **Crear o editar productos o creditos**: La originacion de creditos es funcion del area de credito.
3. **Crear o editar transacciones**: La captura de datos operativos no es su funcion.
4. **Gestionar usuarios**: Es funcion del Administrador y CTO.
5. **Configurar la SOFOM**: Es funcion del CTO y Administrador.
6. **Acceder al Dashboard de Cartera**: La gestion de cartera es un asunto operativo.
7. **Gestionar sucursales**: Es funcion del Administrador y CTO.
8. **Aprobar o rechazar creditos**: Las decisiones de comite son del Oficial de Credito y Administrador.

**Razon**: La regulacion mexicana PLD exige separacion entre funciones operativas y de supervision de cumplimiento. Dar acceso de escritura a datos financieros comprometeria la capacidad del Oficial de Cumplimiento para investigar imparcialmente las alertas generadas por esos mismos datos.
:::

## Contexto Regulatorio

### Base Legal

- **Ley Federal para la Prevencion e Identificacion de Operaciones con Recursos de Procedencia Ilicita** (LFPIORPI)
- **Disposiciones de Caracter General** aplicables a SOFOMes (DCG)
- **Circular Unica de Bancos** (secciones aplicables para SOFOM ENR)

### Requisitos de la CNBV para el Oficial de Cumplimiento

1. **Designacion**: Debe ser nombrado formalmente por el Consejo de Administracion y registrado ante la CNBV
2. **Independencia**: No debe tener responsabilidades operativas que entren en conflicto con sus funciones de cumplimiento
3. **Autoridad**: Debe tener acceso a toda la informacion necesaria para funciones de cumplimiento
4. **Linea de reporte**: Reporta al Consejo, no a la gerencia operativa
5. **Envio de reportes**: Unica autoridad (junto con suplentes designados) para enviar reportes regulatorios
6. **Clasificacion de alertas**: Debe revisar y clasificar personalmente los reportes de actividad sospechosa
7. **Capacitacion**: Debe mantener vigente su certificacion PLD/AML
8. **Confidencialidad**: La informacion de alertas y reportes es estrictamente confidencial

### Tipos de Reporte y Plazos

| Tipo de reporte                       | Plazo de envio                                                  |
| ------------------------------------- | --------------------------------------------------------------- |
| **Operaciones Relevantes**            | Mensual, antes del dia 15 del mes siguiente                     |
| **Operaciones Inusuales**             | Dentro de las 24 horas posteriores a la deteccion/clasificacion |
| **Operaciones Internas Preocupantes** | Dentro de 60 dias calendario                                    |

:::danger Plazos regulatorios
El incumplimiento de los plazos de envio de reportes puede resultar en sanciones economicas significativas y responsabilidad legal personal para el Oficial de Cumplimiento. Stellar PLD facilita el seguimiento de estos plazos, pero es responsabilidad del Oficial de Cumplimiento asegurar el envio oportuno.
:::

## Flujos de Trabajo Habituales

### Rutina matutina

1. Revisar el Dashboard PLD para verificar nuevas alertas generadas durante la noche por los 19 servicios de deteccion.
2. Priorizar alertas pendientes por tipo (las operaciones RELEVANTES requieren respuesta mas rapida).
3. Verificar resultados de consulta de listas negras de nuevos clientes.

### Actividades principales

4. **Investigar alertas**: Revisar datos KYC del cliente, historial de transacciones, personas relacionadas y perfil transaccional para determinar si la actividad es genuinamente sospechosa.
5. **Dictaminar alertas**: Clasificar cada alerta con resolucion: RELEVANTE (reportar a CNBV), INUSUAL (reportar a CNBV), PREOCUPANTE INTERNA (reporte interno), o FALSO POSITIVO (descartar con justificacion).
6. **Generar reportes CNBV**: Producir reportes CSV (36 columnas para RELEVANTE/INUSUAL, 38 para PREOCUPANTE INTERNA) para envio.
7. **Enviar reportes**: Transmitir reportes regulatorios a la CNBV dentro de los plazos requeridos.
8. **Revisar matriz de riesgo**: Actualizar plantillas de evaluacion de riesgo y ejecutar evaluaciones en clientes señalados.
9. **Configurar umbrales de alerta**: Ajustar parametros de deteccion segun cambios regulatorios o apetito de riesgo.

### Actividades periodicas

10. **Mensual**: Revisar todas las alertas abiertas, asegurar que ninguna exceda los plazos de respuesta.
11. **Trimestral**: Actualizar pesos y categorias de la matriz de riesgo.
12. **Anual**: Revision completa de umbrales de deteccion, fuentes de listas negras y procedimientos de cumplimiento.

:::tip Consejo
Utilice el historial de acciones (pista de auditoria) como herramienta de investigacion. Cada accion realizada en el sistema queda registrada con usuario, fecha y entidad afectada, lo que facilita la reconstruccion de eventos durante una investigacion.
:::

## Roles Relacionados

- [Administrador](/roles/administrador) -- Unico otro rol que puede dictaminar alertas y enviar reportes
- [Analista](/roles/analista) -- Puede consultar datos de cumplimiento en modo lectura para apoyar analisis
- [Auditor](/roles/auditor) -- Revisa la efectividad de los controles de cumplimiento
- [Jerarquia de Roles](/roles/) -- Vista general de todos los roles
