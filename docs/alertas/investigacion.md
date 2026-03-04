---
title: Investigacion de Alertas
description: Como buscar, filtrar e investigar alertas PLD en Stellar. Vista de detalle, contexto del cliente, historial de acciones y flujo de trabajo eficiente para oficiales de cumplimiento.
---

# Investigacion de Alertas

La investigacion es el primer paso del proceso de cumplimiento PLD. Cuando el sistema genera una alerta — ya sea por un umbral superado, un patron inusual o un indicador de riesgo — el equipo de cumplimiento debe revisar la informacion disponible para determinar si la actividad es genuinamente sospechosa o tiene una explicacion razonable.

Stellar PLD centraliza toda la informacion necesaria en una sola vista, permitiendo al investigador tomar decisiones informadas sin cambiar de pantalla.

## ¿Quien puede investigar alertas?

| Rol                         | Puede ver alertas | Puede investigar | Puede dictaminar |
| --------------------------- | ----------------- | ---------------- | ---------------- |
| **Administrador**           | Si                | Si               | Si               |
| **Oficial de Cumplimiento** | Si                | Si               | Si               |
| **Auditor**                 | Si                | Solo lectura     | No               |

::: info
La dictaminacion (clasificacion final de la alerta) esta reservada exclusivamente al **Oficial de Cumplimiento** y al **Administrador**. Los demas roles solo pueden consultar alertas en modo de lectura. Ver [Dictaminacion de Alertas](/alertas/dictaminacion) para mas detalles.
:::

## Buscar y filtrar alertas

La bandeja de alertas muestra todas las alertas generadas por los 19 servicios de deteccion del sistema. Para localizar alertas especificas, se dispone de los siguientes filtros:

### Filtros disponibles

| Filtro                    | Descripcion                                    | Ejemplo de uso                                           |
| ------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| **Estado**                | PENDIENTE, EN REVISION, DICTAMINADA, REPORTADA | Ver solo alertas pendientes de revision                  |
| **Tipo de alerta**        | Relevante, Inusual, Preocupacion Interna       | Filtrar alertas inusuales que requieren atencion urgente |
| **Servicio de deteccion** | Los 19 servicios individuales                  | Ver solo alertas por volumen mensual                     |
| **Rango de fechas**       | Fecha de deteccion                             | Alertas generadas en el ultimo mes                       |
| **Cliente**               | Nombre o identificador del cliente             | Todas las alertas de un cliente especifico               |
| **Tipo de persona**       | Persona fisica o persona moral                 | Filtrar por tipo de entidad                              |

::: tip
Para la revision matutina, filtra por estado **PENDIENTE** y ordena por fecha de deteccion (mas antiguas primero). Esto asegura que ninguna alerta se quede sin revisar mas alla de los plazos regulatorios.
:::

### Ordenamiento

Las alertas se pueden ordenar por:

- **Fecha de deteccion** — de mas reciente a mas antigua, o viceversa
- **Tipo de alerta** — agrupando Relevantes, Inusuales y Preocupaciones Internas
- **Estado** — priorizando las pendientes

## Vista de detalle de una alerta

Al seleccionar una alerta de la bandeja, se abre la vista de detalle con toda la informacion necesaria para la investigacion. Esta vista esta organizada en las siguientes secciones:

### Informacion general de la alerta

- **Tipo de alerta**: Relevante, Inusual o Preocupacion Interna
- **Servicio de deteccion**: Cual de los 19 servicios genero la alerta (por ejemplo, "Volumen mensual", "Pago anticipado", "Pais de alto riesgo")
- **Fecha de deteccion**: Cuando el sistema identifico la condicion
- **Estado actual**: Pendiente, En revision, Dictaminada o Reportada
- **Descripcion**: Explicacion generada por el sistema sobre la razon de la alerta
- **Transaccion principal**: La transaccion que desencadeno la deteccion (cuando aplica)

### Datos del cliente (KYC)

Desde la vista de detalle se accede a la informacion completa del cliente asociado a la alerta:

- **Datos personales**: Nombre, CURP, RFC, fecha de nacimiento, nacionalidad
- **Actividad economica**: Giro, ocupacion, actividad vulnerable (si aplica)
- **Origen de recursos**: Fuente declarada de fondos
- **Perfil transaccional**: Montos y frecuencias esperadas
- **Personas relacionadas**: Beneficiarios, representantes legales, socios
- **Nivel de riesgo**: Resultado de la evaluacion de la matriz de riesgo

::: info
El Oficial de Cumplimiento tiene acceso de **solo lectura** a los datos del cliente. Esto es por diseno: la regulacion mexicana requiere separacion entre las funciones operativas (quien captura datos) y las funciones de cumplimiento (quien los revisa).
:::

### Historial de transacciones

La vista incluye las transacciones relevantes del cliente, permitiendo ver:

- Transacciones del periodo en que se genero la alerta
- Montos, fechas, instrumentos de pago y monedas
- Asignaciones de pago (como se aplico cada pago a capital, interes, etc.)
- Transacciones acumuladas que contribuyeron a superar un umbral

### Resultados de screening

Si el cliente tiene resultados de busqueda en listas negras (PEP, terrorismo, sanciones), estos se muestran directamente en la vista de detalle para complementar la investigacion.

## Historial de acciones

Cada alerta mantiene un registro completo de todas las acciones realizadas sobre ella. Este historial es parte de la pista de auditoria que la CNBV requiere.

El historial registra:

| Informacion    | Descripcion                                                                      |
| -------------- | -------------------------------------------------------------------------------- |
| **Quien**      | El usuario que realizo la accion                                                 |
| **Cuando**     | Fecha y hora exacta                                                              |
| **Que accion** | Tipo de accion realizada (creacion, cambio de estado, dictaminacion, comentario) |
| **Detalles**   | Valores anteriores y nuevos, justificacion escrita                               |

::: warning
El historial de acciones es inmutable. Una vez registrada una accion, no se puede modificar ni eliminar. Esto garantiza la integridad de la pista de auditoria ante una revision regulatoria.
:::

## Flujo de trabajo recomendado

Para una investigacion eficiente, se recomienda seguir este orden:

1. **Revisar la descripcion de la alerta** — entender por que el sistema la genero y que servicio de deteccion la creo
2. **Verificar los datos KYC del cliente** — confirmar que la informacion basica esta completa y actualizada
3. **Analizar las transacciones** — revisar si los montos, frecuencias o patrones son consistentes con el perfil del cliente
4. **Consultar el perfil transaccional** — comparar la actividad real contra la actividad declarada
5. **Revisar el screening** — verificar si el cliente aparece en alguna lista de riesgo
6. **Consultar alertas previas** — ver si el cliente tiene un historial de alertas que forme un patron
7. **Tomar decision** — con base en toda la informacion, proceder a la [dictaminacion](/alertas/dictaminacion)

::: tip
Si durante la investigacion detectas que la informacion KYC del cliente esta incompleta o desactualizada, notifica al area operativa para que la actualice. No modifiques los datos directamente — esa responsabilidad corresponde al oficial de credito o al empleado operativo.
:::

## Estados de una alerta

Las alertas siguen un flujo de estados definido:

| Estado          | Significado                                 |
| --------------- | ------------------------------------------- |
| **PENDIENTE**   | Recien generada, esperando revision         |
| **EN REVISION** | Un oficial la esta investigando activamente |
| **DICTAMINADA** | Se ha emitido una clasificacion final       |
| **REPORTADA**   | Se incluyo en un reporte enviado a la CNBV  |
| **SUPERSEDIDA** | Fue reemplazada por una version recalculada |

::: info
Las alertas de tipo **Relevante** que superan umbrales regulatorios se auto-dictaminan como "Reportar". No requieren revision manual, pero el oficial de cumplimiento puede consultarlas para mantener el contexto.
:::

## Paginas relacionadas

- [Dictaminacion de Alertas](/alertas/dictaminacion) — Como clasificar y resolver una alerta investigada
- [Configuracion de Alertas](/alertas/configuracion) — Ajustar umbrales y servicios de deteccion
- [Reportes CNBV](/reportes/) — Generacion de reportes a partir de alertas dictaminadas
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) — Permisos y responsabilidades del rol
