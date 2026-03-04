---
title: Configuracion de Alertas
description: Como configurar los servicios de deteccion de alertas PLD en Stellar. Activacion, desactivacion, ajuste de umbrales y mejores practicas para la calibracion del sistema.
---

# Configuracion de Alertas

Stellar PLD incluye 19 servicios de deteccion automatica que monitorean transacciones, datos de clientes e indicadores de riesgo. La configuracion de alertas permite ajustar el comportamiento de estos servicios para alinearlos con los requerimientos regulatorios y el apetito de riesgo de cada SOFOM.

Cada SOFOM tiene su propia configuracion independiente. Los cambios en los umbrales y la activacion de servicios son especificos para la entidad y no afectan a otras SOFOMes en la plataforma.

## ¿Quien puede modificar la configuracion?

::: warning ACCESO RESTRINGIDO
La configuracion de alertas solo puede ser modificada por los roles de **Administrador** y **Oficial de Cumplimiento**. Si necesitas ajustar umbrales o activar servicios y no tienes acceso, contacta al administrador de tu SOFOM.
:::

| Rol                         | Puede ver configuracion | Puede modificar |
| --------------------------- | ----------------------- | --------------- |
| **Administrador**           | Si                      | Si              |
| **Oficial de Cumplimiento** | Si                      | Si              |
| **Otros roles**             | No                      | No              |

## Servicios de deteccion

Los 19 servicios se organizan en tres categorias. Cada uno puede activarse o desactivarse de forma independiente.

### Alertas basadas en transacciones (12 servicios)

Estos servicios analizan las transacciones financieras de los clientes en busca de patrones que requieran atencion regulatoria.

| Servicio                      | Descripcion                                        | Umbral predeterminado |
| ----------------------------- | -------------------------------------------------- | --------------------- |
| **Volumen mensual**           | Total de operaciones de un cliente en el mes       | $500,000 MXN          |
| **Pagos excesivos**           | Cantidad de pagos en un mes que excede lo esperado | 5 pagos/mes           |
| **Sobrepago**                 | Pago que excede el saldo del credito               | Cualquier monto       |
| **Transaccion individual**    | Una sola operacion que supera el umbral            | $10,000 USD           |
| **Pagos con cheque**          | Operaciones con cheque en el mes                   | $10,000 MXN           |
| **Moneda extranjera**         | Transacciones en moneda diferente a MXN            | Cualquier monto       |
| **Operaciones en efectivo**   | Total mensual de operaciones en efectivo           | $7,500 USD            |
| **Pago anticipado total**     | Liquidacion del credito en el primer 25% del plazo | Liquidacion completa  |
| **Volumen persona moral**     | Total mensual de operaciones de una empresa        | $300,000 MXN          |
| **Volumen persona fisica**    | Total mensual de operaciones de una persona        | $500,000 MXN          |
| **Monitoreo de asignaciones** | Eventos de asignacion de transacciones             | Eventos de asignacion |
| **Variacion tipo de cambio**  | Desviacion del tipo de cambio respecto al mercado  | Umbral de desviacion  |

### Alertas basadas en clientes (5 servicios)

Estos servicios evaluan la informacion del perfil del cliente (KYC) para identificar indicadores de riesgo.

| Servicio                           | Descripcion                                                                               | Umbral                    |
| ---------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------- |
| **Actividad economica vulnerable** | El cliente opera en una de las 25 actividades reguladas por PLD                           | Listado de actividades    |
| **Sin actividad economica**        | El cliente no tiene registrada su actividad economica                                     | Dato faltante             |
| **Sin origen de recursos**         | El cliente no ha declarado el origen de sus fondos                                        | Dato faltante             |
| **Pais de alto riesgo**            | El cliente tiene vinculo con paises en las listas GAFI (blacklist/greylist)               | Listado de paises         |
| **Regimen fiscal preferente**      | El cliente opera desde una jurisdiccion con regimen fiscal preferente (paraisos fiscales) | Listado de jurisdicciones |

### Alertas basadas en riesgo (2 servicios)

Estos servicios se activan a partir de los resultados de la evaluacion de riesgo del cliente.

| Servicio                    | Descripcion                                                     | Umbral                     |
| --------------------------- | --------------------------------------------------------------- | -------------------------- |
| **Cliente de alto riesgo**  | El nivel de riesgo del cliente sube a ALTO (nuevo o incremento) | Nivel de riesgo ALTO       |
| **Riesgo de persona moral** | Empresa con evaluacion de riesgo MEDIO o ALTO                   | Nivel de riesgo MEDIO/ALTO |

## Activar y desactivar servicios

Cada servicio de deteccion tiene un interruptor que permite activarlo o desactivarlo:

- **Activado**: El servicio monitorea activamente y genera alertas cuando se cumplen las condiciones
- **Desactivado**: El servicio deja de monitorear. No se generan nuevas alertas de este tipo

::: info
Desactivar un servicio **no elimina** las alertas que ya fueron generadas. Las alertas existentes permanecen en el sistema y deben resolverse normalmente. Solo se detiene la generacion de nuevas alertas.
:::

## Ajuste de umbrales

Para los servicios que tienen umbrales numericos (montos, cantidades, porcentajes), es posible modificar el valor que dispara la generacion de una alerta.

### Campos configurables por servicio

Dependiendo del tipo de servicio, los campos ajustables incluyen:

| Campo                    | Aplica a                              | Descripcion                                                    |
| ------------------------ | ------------------------------------- | -------------------------------------------------------------- |
| **Monto umbral**         | Servicios de transacciones por monto  | Valor monetario a partir del cual se genera la alerta          |
| **Moneda de referencia** | Servicios con umbrales en divisas     | Moneda en la que se expresa el umbral (MXN o USD)              |
| **Cantidad maxima**      | Servicios de conteo (pagos excesivos) | Numero de operaciones permitidas antes de generar alerta       |
| **Porcentaje del plazo** | Pago anticipado                       | Fraccion del plazo del credito para considerar pago anticipado |

### Efecto de los cambios

::: warning CAMBIOS NO RETROACTIVOS
Los cambios en los umbrales aplican **unicamente a las detecciones futuras**. Las alertas que ya fueron generadas con el umbral anterior no se ven afectadas. Si se necesita reevaluar alertas existentes con nuevos umbrales, se debe solicitar una recalculacion.
:::

Por ejemplo:

- Si el umbral de volumen mensual estaba en $500,000 MXN y se cambia a $750,000 MXN, las alertas ya generadas por superar $500,000 MXN permanecen vigentes
- Las nuevas transacciones se evaluaran contra el nuevo umbral de $750,000 MXN
- Un cliente que acumule $600,000 MXN en el mes siguiente ya no generaria alerta con el nuevo umbral

## Mejores practicas para la calibracion

### Revision periodica

Se recomienda revisar la configuracion de umbrales al menos:

| Frecuencia                    | Actividad                                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Trimestral**                | Revisar el volumen de alertas generadas. Si un servicio genera demasiadas alertas falsas, considerar ajustar el umbral |
| **Semestral**                 | Evaluar si los umbrales reflejan el perfil de clientes actual de la SOFOM                                              |
| **Anual**                     | Revision completa alineada con la actualizacion de politicas internas de PLD                                           |
| **Ante cambios regulatorios** | Cuando la CNBV emita nuevas disposiciones que modifiquen umbrales o criterios                                          |

### Principios de ajuste

::: tip
Al ajustar umbrales, busca el equilibrio entre **sensibilidad** (detectar actividad genuinamente sospechosa) y **especificidad** (evitar alertas innecesarias que saturan al equipo de cumplimiento). Un sistema con demasiadas alertas falsas es tan riesgoso como uno con muy pocas detecciones.
:::

- **No subir umbrales por encima de los limites regulatorios** — Los montos establecidos por la CNBV son el piso minimo. La SOFOM puede establecer umbrales mas estrictos, pero nunca mas laxos que los regulatorios
- **Documentar cada cambio** — Cada modificacion de umbral queda registrada en el historial de auditoria con la fecha, el usuario que realizo el cambio y los valores anterior y nuevo
- **Monitorear el impacto** — Despues de ajustar un umbral, observar durante al menos un mes como cambia el volumen de alertas generadas antes de hacer ajustes adicionales
- **Considerar el contexto del negocio** — Una SOFOM que otorga creditos de mayor monto tendra umbrales diferentes a una que opera microfinanzas

### Servicios sin umbral configurable

Algunos servicios no tienen umbrales numericos ajustables porque se activan por condiciones binarias:

- **Moneda extranjera**: Se activa con cualquier transaccion en moneda diferente a MXN
- **Sobrepago**: Se activa cuando un pago excede el saldo del credito, sin importar el monto
- **Datos faltantes** (actividad economica, origen de recursos): Se activan por la ausencia del dato

Estos servicios solo pueden activarse o desactivarse; no hay umbral que modificar.

:::details Consideraciones sobre la deduplicacion de alertas
Los servicios de deteccion incluyen logica de deduplicacion para evitar generar multiples alertas por la misma condicion. Por ejemplo, el servicio de volumen mensual solo genera una alerta por cliente por mes, independientemente de cuantas transacciones contribuyan al total. Si el total ya genero una alerta y se agrega una nueva transaccion que incrementa el monto, se crea una nueva version de la alerta (recalculacion) en lugar de una alerta duplicada.
:::

## Pista de auditoria

Todos los cambios en la configuracion de alertas quedan registrados en el historial de acciones:

| Dato registrado       | Descripcion                 |
| --------------------- | --------------------------- |
| **Usuario**           | Quien realizo el cambio     |
| **Fecha y hora**      | Cuando se realizo el cambio |
| **Servicio afectado** | Cual servicio se modifico   |
| **Valor anterior**    | Umbral o estado previo      |
| **Valor nuevo**       | Umbral o estado actualizado |

Esta informacion esta disponible para consulta del Oficial de Cumplimiento y del Administrador, y puede ser revisada durante auditorias regulatorias.

## Paginas relacionadas

- [Investigacion de Alertas](/alertas/investigacion) — Como analizar alertas generadas por los servicios de deteccion
- [Dictaminacion de Alertas](/alertas/dictaminacion) — Clasificacion y resolucion de alertas investigadas
- [Reportes CNBV](/reportes/) — Generacion de reportes a partir de alertas dictaminadas
- [Oficial de Cumplimiento](/roles/oficial-cumplimiento) — Permisos y responsabilidades del rol
