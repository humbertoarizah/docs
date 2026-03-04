---
title: ¿Qué es Stellar PLD?
description: Plataforma integral de Prevención de Lavado de Dinero diseñada para SOFOMes en México. Cumplimiento regulatorio, detección de alertas, reportes CNBV y gestión de préstamos.
---

# ¿Qué es Stellar PLD?

Stellar PLD es una plataforma integral de **Prevención de Lavado de Dinero** diseñada específicamente para **SOFOMes** (Sociedades Financieras de Objeto Múltiple) en México. La plataforma centraliza las obligaciones regulatorias ante la **CNBV** y automatiza los procesos de cumplimiento que la normativa PLD exige a las entidades financieras.

Con Stellar PLD, los oficiales de cumplimiento, directores y equipos operativos de una SOFOM pueden gestionar desde una sola plataforma todo el ciclo de vida regulatorio: desde la identificación del cliente (KYC) hasta la generación de reportes para la autoridad.

## Capacidades principales

### Detección de alertas

El sistema cuenta con **19 servicios de detección automática** que monitorean en tiempo real las transacciones y datos de clientes. Estos servicios identifican operaciones que superan umbrales regulatorios, patrones inusuales y clientes con indicadores de riesgo.

Las alertas se clasifican como **Relevantes** o **Inusuales** y requieren revisión manual por parte del oficial de cumplimiento antes de generar un reporte.

::: tip
Las alertas se generan automáticamente. No es necesario configurar reglas manualmente — el sistema ya incluye los 19 tipos de detección que la regulación requiere.
:::

[Ir a Alertas](/alertas/)

### Reportes CNBV

Stellar PLD genera los reportes regulatorios en formato CSV con la estructura de **36 columnas** que la CNBV requiere. Se soportan tres tipos de reporte:

| Tipo                     | Descripcion                                      |
| ------------------------ | ------------------------------------------------ |
| **Operacion Relevante**  | Transacciones que superan umbrales regulatorios  |
| **Operacion Inusual**    | Patrones sospechosos que requieren investigacion |
| **Preocupacion Interna** | Hallazgos internos del area de cumplimiento      |

Cada reporte sigue un ciclo de vida: se genera como borrador, el oficial de cumplimiento lo revisa y aprueba, y finalmente se marca como enviado a la CNBV.

[Ir a Reportes](/reportes/)

### Ciclo de vida de prestamos

La plataforma gestiona el ciclo completo de operaciones financieras de la SOFOM:

- **Productos**: Definicion de los tipos de credito que ofrece la SOFOM (7 tipos SOFOM soportados)
- **Instancias de producto**: Cada credito otorgado a un cliente
- **Amortizacion**: Tablas de pagos con multiples metodos de calculo
- **Transacciones**: Registro de disposiciones, pagos y movimientos
- **Asignacion de pagos**: Aplicacion de pagos a los conceptos correspondientes (capital, interes, IVA, etc.)

[Ir a Prestamos](/prestamos/)

### Gestion de clientes y KYC

El modulo de clientes permite gestionar toda la informacion de conocimiento del cliente (KYC) que la regulacion exige: datos personales, identificacion (CURP, RFC), actividad economica, origen de recursos, perfil transaccional y evaluaciones de riesgo.

### Roles y permisos

Stellar PLD incluye **9 roles jerarquicos** que permiten controlar de forma granular quien puede acceder a cada funcionalidad. Desde el administrador con acceso total hasta el empleado con acceso minimo, cada rol tiene permisos especificos sobre los modulos de cumplimiento, credito y operaciones.

[Ir a Roles y Permisos](/roles/)

### Exportacion de portafolio

Generacion de archivos Excel con los datos financieros de cada credito, organizados en hojas especificas por tipo de producto. Ideal para conciliacion contable y auditorias.

[Ir a Exportacion](/exportacion/)

### Escalamiento por email

El sistema incluye flujos automaticos de notificacion por correo electronico que alertan al equipo de cumplimiento cuando hay alertas pendientes, con plazos definidos y digest semanal.

[Ir a Escalamiento](/escalamiento/)

## ¿Para quien es Stellar PLD?

| Rol                          | Uso principal                                                                |
| ---------------------------- | ---------------------------------------------------------------------------- |
| **Oficial de cumplimiento**  | Revision de alertas, dictaminacion, generacion de reportes CNBV              |
| **Director / Administrador** | Vision general, configuracion de la SOFOM, gestion de usuarios               |
| **Oficial de credito**       | Gestion de clientes, originacion de prestamos, seguimiento de cartera        |
| **Oficial de cobranza**      | Registro de pagos, asignacion de pagos, seguimiento de mora                  |
| **Analista**                 | Consulta de datos operativos, dashboards, exportaciones                      |
| **Auditor**                  | Revision de pistas de auditoria, acceso de solo lectura a toda la plataforma |

## Siguientes pasos

- [Primeros Pasos](/introduccion/primeros-pasos) — Como ingresar a la plataforma y orientarte
- [Conceptos Clave](/introduccion/conceptos-clave) — Terminologia regulatoria y financiera que necesitas conocer
- [Navegacion](/introduccion/navegacion) — Estructura de la interfaz y patrones de uso
