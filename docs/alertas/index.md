---
title: Deteccion de Alertas
description: Vision general del sistema de deteccion automatica de alertas PLD con 19 servicios activos para el cumplimiento regulatorio ante la CNBV.
---

# Deteccion de Alertas

El sistema de deteccion de alertas es el nucleo del cumplimiento PLD en Stellar. Monitorea de forma automatica todas las operaciones y perfiles de clientes para identificar actividades que requieren atencion regulatoria.

## Por que importa

La normativa PLD/CFT exige a las SOFOMes detectar y reportar operaciones que puedan estar vinculadas con lavado de dinero o financiamiento al terrorismo. No cumplir con esta obligacion puede resultar en sanciones significativas por parte de la CNBV.

Stellar automatiza esta deteccion mediante **19 servicios activos** que analizan transacciones, perfiles de clientes y niveles de riesgo en tiempo real.

## Categorias de Alertas

El sistema organiza sus servicios de deteccion en tres categorias:

| Categoria                                       | Servicios    | Que monitorea                                                |
| ----------------------------------------------- | ------------ | ------------------------------------------------------------ |
| [Transacciones](/alertas/alertas-transacciones) | 12 servicios | Montos, frecuencia, instrumentos, divisas, patrones de pago  |
| [Clientes](/alertas/alertas-clientes)           | 5 servicios  | Actividades vulnerables, documentacion, paises de riesgo     |
| [Matriz de Riesgo](/alertas/alertas-riesgo)     | 2 servicios  | Cambios en nivel de riesgo, evaluaciones de personas morales |

## Tipos de Alerta

Cada alerta generada se clasifica en uno de los siguientes tipos:

| Tipo                | Nombre                        | Dictaminacion           | Descripcion                                                                   |
| ------------------- | ----------------------------- | ----------------------- | ----------------------------------------------------------------------------- |
| **RELEVANT**        | Operacion Relevante           | Automatica (se reporta) | Umbrales regulatorios excedidos. Se reporta obligatoriamente a la CNBV.       |
| **UNUSUAL**         | Operacion Inusual             | Manual                  | Patrones sospechosos que requieren investigacion del oficial de cumplimiento. |
| **CONCERNING**      | Operacion Interna Preocupante | Manual                  | Preocupaciones internas del personal sobre actividad de un cliente.           |
| **UNUSUAL_24H**     | Operacion Inusual 24 horas    | Manual                  | Actividad inusual urgente que requiere atencion inmediata.                    |
| **BLACKLIST_MATCH** | Coincidencia en Lista Negra   | Manual                  | Coincidencia con listas PEP, terrorismo u otras listas de control.            |

:::warning Operaciones Relevantes
Las alertas de tipo **RELEVANT** se dictaminan automaticamente y se marcan para reporte a la CNBV. No pueden ser descartadas manualmente. Esto es un requisito regulatorio.
:::

## Ciclo de Vida de una Alerta

Cada alerta sigue un flujo estructurado desde su deteccion hasta su resolucion:

### 1. Deteccion

El sistema analiza automaticamente las transacciones y perfiles de clientes. Cuando se cumple una condicion configurada, se genera una alerta con estatus **Pendiente**.

### 2. Investigacion

El oficial de cumplimiento revisa la alerta, examina las transacciones relacionadas, el perfil del cliente y el contexto de la operacion. La alerta pasa a estatus **En Revision**.

### 3. Dictaminacion

Tras la investigacion, el oficial determina si la alerta debe:

- **Reportarse** a la CNBV como operacion relevante, inusual o preocupante
- **Descartarse** con justificacion documentada

### 4. Reporte

Las alertas dictaminadas para reporte se incluyen en los [reportes regulatorios](/reportes/) que se envian a la CNBV.

:::info Deduplicacion
El sistema evita alertas duplicadas. Por ejemplo, la alerta de volumen mensual solo se genera una vez por cliente por mes, incluso si se procesan multiples transacciones que exceden el umbral.
:::

## Cuando se Activan los Servicios

Los servicios de deteccion se ejecutan en momentos especificos del flujo operativo:

| Evento                    | Servicios que se activan        |
| ------------------------- | ------------------------------- |
| Asignacion de transaccion | 12 servicios de transacciones   |
| Evaluacion de riesgo      | 2 servicios de matriz de riesgo |
| Aprobacion de cliente     | 3 servicios de clientes         |
| Actualizacion de perfil   | 2 servicios de clientes         |
| Screening de lista negra  | 1 servicio de clientes          |

## Recalculo de Alertas

Cuando se registran transacciones fuera de orden cronologico, el sistema puede recalcular las alertas del periodo afectado. Esto genera nuevas versiones de las alertas existentes, manteniendo un historial completo de cambios.

:::tip Versiones de Alertas
Las alertas recalculadas no eliminan las anteriores. La version previa queda marcada como **Sustituida**, creando una cadena de trazabilidad completa.
:::

## Paginas Relacionadas

- [Alertas de Transacciones](/alertas/alertas-transacciones) — Detalle de los 12 servicios de deteccion transaccional
- [Alertas de Clientes](/alertas/alertas-clientes) — Detalle de los 5 servicios de deteccion de clientes
- [Alertas de Matriz de Riesgo](/alertas/alertas-riesgo) — Detalle de los 2 servicios de riesgo
- [Dictaminacion](/alertas/dictaminacion) — Proceso de revision y resolucion de alertas
- [Reportes CNBV](/reportes/) — Generacion de reportes regulatorios
