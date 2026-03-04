---
title: Alertas de Matriz de Riesgo
description: Detalle de los 2 servicios de deteccion basados en la matriz de riesgo del cliente, incluyendo cambios de nivel y evaluaciones de personas morales.
---

# Alertas de Matriz de Riesgo

Los servicios de deteccion de riesgo monitorean los cambios en la calificacion de riesgo de los clientes. Se activan cuando se completa una evaluacion de riesgo y el resultado indica un nivel que requiere atencion regulatoria.

## Como Funciona la Evaluacion de Riesgo

Cada cliente es evaluado mediante una matriz de riesgo que considera multiples factores:

| Factor                  | Que evalua                                                                |
| ----------------------- | ------------------------------------------------------------------------- |
| Perfil del cliente      | Tipo de persona (fisica/moral), actividad economica, ubicacion geografica |
| Historial transaccional | Volumen, frecuencia y patrones de operaciones                             |
| Factores externos       | Pais de origen, vinculacion con PEPs, presencia en listas de control      |
| Documentacion           | Completitud y vigencia del expediente KYC                                 |

La combinacion de estos factores genera una calificacion que clasifica al cliente en uno de tres niveles:

| Nivel     | Descripcion                                         | Accion Requerida             |
| --------- | --------------------------------------------------- | ---------------------------- |
| **Bajo**  | Riesgo dentro de parametros normales                | Monitoreo estandar           |
| **Medio** | Factores de riesgo presentes que requieren atencion | Monitoreo reforzado          |
| **Alto**  | Riesgo significativo que requiere accion inmediata  | Monitoreo intensivo + alerta |

## Referencia Rapida

| #   | Servicio                | Condicion de Activacion                              | Tipo de Alerta |
| --- | ----------------------- | ---------------------------------------------------- | -------------- |
| 18  | Cliente de alto riesgo  | Persona fisica con riesgo NUEVO o que AUMENTA a Alto | UNUSUAL        |
| 19  | Riesgo de persona moral | Persona moral con riesgo Medio o Alto                | UNUSUAL        |

---

## Detalle por Servicio

### 18. Cliente de Alto Riesgo

**Que detecta:** Una persona fisica cuya evaluacion de riesgo resulta en nivel **Alto**, ya sea porque es un cliente nuevo que ingresa con riesgo alto o porque su nivel de riesgo aumento de Bajo o Medio a Alto.

**Cuando se activa:** Se evalua al completar una evaluacion de riesgo del cliente. Solo se genera la alerta cuando el nivel es Alto y representa un nivel nuevo o un incremento respecto a la evaluacion anterior.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un cliente que tenia calificacion de riesgo Medio es reevaluado tras cambios en su perfil transaccional. La nueva evaluacion lo clasifica como Alto riesgo. El sistema genera la alerta para que el oficial de cumplimiento investigue los factores que provocaron el aumento.

:::warning Solo Incrementos
Esta alerta solo se genera cuando el riesgo **aumenta** a Alto o cuando un cliente nuevo se clasifica directamente como Alto. Si un cliente baja de Alto a Medio, no se genera alerta. Esto evita ruido innecesario y enfoca la atencion en los casos que realmente requieren investigacion.
:::

---

### 19. Riesgo de Persona Moral

**Que detecta:** Una persona moral (empresa) cuya evaluacion de riesgo resulta en nivel **Medio** o **Alto**. Las personas morales tienen un umbral mas sensible que las personas fisicas debido a la complejidad de sus estructuras y el mayor potencial de riesgo.

**Cuando se activa:** Se evalua al completar una evaluacion de riesgo de la persona moral.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Una empresa recien registrada es evaluada y obtiene una calificacion de riesgo Medio debido a su actividad economica en un sector vulnerable y su estructura corporativa con multiples socios. El oficial de cumplimiento debe revisar la documentacion corporativa y verificar la identidad de los beneficiarios finales.

:::info Personas Morales
Las personas morales generan alerta a partir de riesgo **Medio**, mientras que las personas fisicas solo generan alerta en riesgo **Alto**. Esta diferencia refleja el mayor escrutinio regulatorio que requieren las estructuras corporativas.
:::

---

## Diferencia entre Personas Fisicas y Morales

| Aspecto                 | Persona Fisica                                       | Persona Moral                                            |
| ----------------------- | ---------------------------------------------------- | -------------------------------------------------------- |
| Nivel que genera alerta | Solo **Alto**                                        | **Medio** y **Alto**                                     |
| Condicion adicional     | Nuevo o incremento de nivel                          | Cualquier evaluacion que resulte en Medio o Alto         |
| Factores tipicos        | Cambio de perfil transaccional, vinculacion con PEPs | Sector vulnerable, estructura compleja, multiples socios |

## Reglas Importantes

- Las alertas de riesgo son de tipo **UNUSUAL** y requieren dictaminacion manual
- El sistema registra el historial completo de evaluaciones de riesgo de cada cliente
- Una reevaluacion que mantenga el mismo nivel de riesgo no genera una nueva alerta
- Las alertas de riesgo pueden coexistir con alertas de transacciones o de clientes para el mismo cliente

:::tip Reevaluacion Periodica
Se recomienda reevaluar periodicamente a los clientes de alto riesgo. El sistema facilita este proceso manteniendo un registro de la ultima evaluacion y permitiendo programar reevaluaciones.
:::

:::danger Beneficiario Final
Para personas morales con riesgo Medio o Alto, es obligatorio identificar al beneficiario final (beneficial owner) y verificar que no tenga vinculacion con listas de control, PEPs o jurisdicciones de riesgo.
:::

## Paginas Relacionadas

- [Vision General de Alertas](/alertas/) — Panorama completo del sistema de deteccion
- [Alertas de Transacciones](/alertas/alertas-transacciones) — Servicios basados en operaciones financieras
- [Alertas de Clientes](/alertas/alertas-clientes) — Servicios basados en perfil del cliente
- [Dictaminacion](/alertas/dictaminacion) — Proceso de revision y resolucion
