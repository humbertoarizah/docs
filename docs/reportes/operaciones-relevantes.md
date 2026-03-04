---
title: Operaciones Relevantes
description: Reporte trimestral de operaciones relevantes para la CNBV. Umbrales monetarios, dictaminacion automatica, calendario de entrega y proceso de generacion.
---

# Operaciones Relevantes

Las operaciones relevantes son aquellas que superan los umbrales monetarios establecidos por la regulacion PLD. Su reporte es **obligatorio** — no existe discrecionalidad del oficial de cumplimiento sobre si deben o no reportarse.

## Que es una Operacion Relevante

Una operacion se clasifica como relevante cuando cumple alguna de las siguientes condiciones:

- El monto de la transaccion supera el umbral regulatorio establecido (por ejemplo, operaciones iguales o superiores a 7,500 USD o su equivalente en moneda nacional)
- La operacion involucra instrumentos monetarios por montos que exceden los limites definidos por la CNBV
- El volumen acumulado de operaciones de un cliente en un periodo determinado supera los umbrales configurados

:::info Dictaminacion automatica
A diferencia de otros tipos de alerta, las alertas de tipo **Relevante** se dictaminan automaticamente. El sistema las marca para reporte sin necesidad de intervencion del oficial de cumplimiento. Esto es un requisito regulatorio — las operaciones relevantes **no pueden ser descartadas**.
:::

## Calendario de Entrega

Las operaciones relevantes se reportan de forma **trimestral** a la CNBV.

| Trimestre         | Periodo cubierto    | Fecha limite de entrega                      |
| ----------------- | ------------------- | -------------------------------------------- |
| Primer trimestre  | Enero - Marzo       | 10 dias habiles despues del 31 de marzo      |
| Segundo trimestre | Abril - Junio       | 10 dias habiles despues del 30 de junio      |
| Tercer trimestre  | Julio - Septiembre  | 10 dias habiles despues del 30 de septiembre |
| Cuarto trimestre  | Octubre - Diciembre | 10 dias habiles despues del 31 de diciembre  |

:::warning Dias habiles
El plazo de 10 dias habiles excluye fines de semana y dias festivos oficiales. Consulte el calendario de la CNBV para confirmar las fechas exactas de cada periodo.
:::

## Como se Generan

### Flujo de la alerta al reporte

1. **Deteccion**: Los servicios de deteccion de Stellar PLD identifican una transaccion que supera un umbral regulatorio
2. **Alerta automatica**: El sistema genera una alerta de tipo RELEVANT
3. **Dictaminacion automatica**: La alerta se dictamina automaticamente con resolucion de reporte — no requiere accion manual
4. **Acumulacion**: Las alertas dictaminadas se acumulan durante el trimestre
5. **Generacion del reporte**: Al cierre del trimestre, el oficial de cumplimiento genera el reporte CSV que incluye todas las alertas relevantes del periodo

### Criterios de inclusion en el reporte

Para que una alerta se incluya en el reporte de operaciones relevantes, debe cumplir:

- Tipo de alerta: **RELEVANT**
- Estatus: **Dictaminada**
- Resolucion: **Reportar**
- No haber sido incluida en un reporte anterior

## Contenido del Reporte

El reporte de operaciones relevantes utiliza la estructura estandar de 36 columnas definida por la CNBV. Las particularidades para este tipo de reporte son:

| Campo                                 | Valor                             |
| ------------------------------------- | --------------------------------- |
| TIPO_REPORTE (columna 1)              | `1`                               |
| DESCRIPCION_DE_LA_ALERTA (columna 35) | Vacio — no aplica para relevantes |
| RAZONES_INUSUALIDAD (columna 36)      | Vacio — no aplica para relevantes |

:::tip Sin descripcion requerida
Las operaciones relevantes no requieren que el oficial de cumplimiento redacte una justificacion o descripcion. El hecho de superar el umbral es razon suficiente para el reporte.
:::

Para conocer el detalle completo de todas las columnas, consulte la [Estructura de Columnas](/reportes/estructura-columnas).

## Buenas Practicas

- **No espere al ultimo dia**: Genere el reporte con al menos 3 dias habiles de anticipacion para tener tiempo de revisar el contenido
- **Verifique datos de clientes**: Aunque la dictaminacion es automatica, los datos del cliente (RFC, CURP, domicilio) deben estar completos y actualizados en el sistema
- **Revise montos y fechas**: Confirme que los montos y fechas de operacion correspondan a lo registrado

## Paginas Relacionadas

- [Reportes Regulatorios](/reportes/) — Vision general del sistema de reportes
- [Operaciones Inusuales](/reportes/operaciones-inusuales) — Reporte urgente de operaciones sospechosas
- [Preocupaciones Internas](/reportes/preocupaciones-internas) — Reporte de hallazgos internos
- [Estructura de Columnas](/reportes/estructura-columnas) — Detalle de las 36 columnas del CSV
- [Generacion y Envio](/reportes/generacion-envio) — Guia paso a paso
- [Deteccion de Alertas](/alertas/) — Como se generan las alertas que alimentan los reportes
