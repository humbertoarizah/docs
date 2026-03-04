---
title: Alertas de Clientes
description: Detalle de los 5 servicios de deteccion de alertas basados en el perfil y caracteristicas del cliente para cumplimiento PLD.
---

# Alertas de Clientes

Los servicios de deteccion de clientes analizan la informacion del perfil, documentacion y caracteristicas de cada cliente para identificar factores de riesgo que requieren atencion del area de cumplimiento.

A diferencia de las alertas transaccionales, estas alertas se basan en **quien es el cliente**, no en cuanto opera.

## Referencia Rapida

| #   | Servicio                       | Condicion de Activacion                                   | Tipo de Alerta |
| --- | ------------------------------ | --------------------------------------------------------- | -------------- |
| 13  | Actividad economica vulnerable | Cliente en actividad regulada por PLD                     | UNUSUAL        |
| 14  | Cambio de actividad economica  | Modificacion de actividad economica registrada            | UNUSUAL        |
| 15  | Cambio de origen de recursos   | Modificacion del origen de fondos documentado             | UNUSUAL        |
| 16  | Pais de riesgo                 | Vinculacion con pais en lista GAFI                        | RELEVANT       |
| 17  | Regimen fiscal preferente      | Vinculacion con jurisdiccion de regimen fiscal preferente | RELEVANT       |

## Cuando se Activan

| Evento del cliente       | Servicios que se evaluan                                          |
| ------------------------ | ----------------------------------------------------------------- |
| Aprobacion del cliente   | Actividad vulnerable, Pais de riesgo, Regimen fiscal              |
| Actualizacion de perfil  | Cambio de actividad economica, Cambio de origen de recursos       |
| Screening de lista negra | Se maneja en el modulo de [Dictaminacion](/alertas/dictaminacion) |

---

## Detalle por Servicio

### 13. Actividad Economica Vulnerable

**Que detecta:** El cliente opera en una de las 25 actividades economicas reguladas como vulnerables por la Ley Federal para la Prevencion e Identificacion de Operaciones con Recursos de Procedencia Ilicita.

**Cuando se activa:** Se evalua al momento de aprobar al cliente en el sistema, cuando se registra su actividad economica.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un cliente registra como actividad economica "Compraventa de bienes inmuebles", que esta catalogada como actividad vulnerable. Al aprobarse su alta, el sistema genera la alerta para que el oficial de cumplimiento realice un analisis reforzado de conocimiento del cliente.

:::details Actividades Vulnerables
La normativa PLD identifica 25 actividades vulnerables que incluyen, entre otras:

- Compraventa de bienes inmuebles
- Compraventa de vehiculos (nuevos y usados)
- Compraventa de joyas, metales preciosos y piedras preciosas
- Servicios de blindaje
- Compraventa de obras de arte
- Servicios notariales
- Servicios de comercio exterior
- Juegos y sorteos
- Compraventa de derechos personales

El listado completo se mantiene actualizado conforme a la regulacion vigente.
:::

---

### 14. Cambio de Actividad Economica

**Que detecta:** Un cliente modifica su actividad economica registrada en el sistema. Esto puede indicar un cambio real en el giro del negocio o un intento de evadir controles asociados a actividades vulnerables.

**Cuando se activa:** Se evalua cuando se actualiza el campo de actividad economica en el perfil del cliente.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un cliente que originalmente registro "Comercio al por menor" cambia su actividad a "Servicios financieros". El oficial de cumplimiento debe verificar que el cambio sea legitimo y actualizar el expediente KYC.

:::warning Validacion Necesaria
Un cambio de actividad economica puede requerir actualizacion del expediente completo de conocimiento del cliente (KYC), incluyendo nueva documentacion que respalde la actividad declarada.
:::

---

### 15. Cambio de Origen de Recursos

**Que detecta:** Un cliente modifica la fuente de recursos declarada al momento de su alta. El origen de los fondos es un elemento critico en la evaluacion de riesgo PLD.

**Cuando se activa:** Se evalua cuando se actualiza el campo de origen de recursos en el perfil del cliente.

**Tipo de alerta:** UNUSUAL — requiere investigacion manual.

**Ejemplo:** Un cliente que declaro "Salario" como origen de recursos lo cambia a "Inversiones en el extranjero". El cambio puede ser legitimo, pero requiere que el oficial de cumplimiento verifique la congruencia con el perfil transaccional del cliente.

---

### 16. Pais de Riesgo

**Que detecta:** El cliente tiene vinculacion con un pais incluido en las listas de paises no cooperantes o de alto riesgo del Grupo de Accion Financiera Internacional (GAFI/FATF). Esto incluye nacionalidad, pais de residencia, o pais de origen de operaciones.

**Cuando se activa:** Se evalua al aprobar al cliente en el sistema y al registrar operaciones con origen en paises de la lista.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Un cliente de nacionalidad de un pais incluido en la lista negra del GAFI es dado de alta en el sistema. Al aprobarse, se genera automaticamente una alerta relevante que se incluira en el reporte a la CNBV.

:::danger Listas GAFI
La lista de paises de riesgo se actualiza periodicamente conforme a las publicaciones del GAFI. Incluye dos categorias:

- **Lista negra (Call for Action):** Jurisdicciones con deficiencias estrategicas graves
- **Lista gris (Enhanced Monitoring):** Jurisdicciones bajo monitoreo reforzado

Ambas categorias generan alertas relevantes.
:::

---

### 17. Regimen Fiscal Preferente

**Que detecta:** El cliente tiene vinculacion con una jurisdiccion considerada como regimen fiscal preferente (comunmente conocidas como "paraisos fiscales"). Estas jurisdicciones presentan mayor riesgo de ser utilizadas para lavado de dinero.

**Cuando se activa:** Se evalua al aprobar al cliente en el sistema, cuando se registra informacion sobre jurisdicciones fiscales vinculadas.

**Tipo de alerta:** RELEVANT — se reporta obligatoriamente a la CNBV.

**Ejemplo:** Una persona moral tiene su constitucion en una jurisdiccion catalogada como regimen fiscal preferente por el SAT. Al registrarse en el sistema, se genera la alerta relevante correspondiente.

:::info Fuente del Catalogo
El listado de jurisdicciones con regimen fiscal preferente se basa en las publicaciones del Servicio de Administracion Tributaria (SAT), conforme al articulo 176 de la Ley del Impuesto sobre la Renta.
:::

---

## Reglas Importantes

- Las alertas de pais de riesgo y regimen fiscal preferente son de tipo **RELEVANT** y se reportan automaticamente a la CNBV
- Las alertas por cambios de perfil (actividad economica y origen de recursos) se generan unicamente cuando hay una modificacion, no al alta inicial
- Un mismo cliente puede tener multiples alertas activas de diferentes servicios simultaneamente

:::tip Expediente KYC
Cuando se genera una alerta de cliente, es recomendable revisar el expediente KYC completo, no solo el factor que detono la alerta. Las alertas de cliente frecuentemente revelan la necesidad de actualizar la documentacion de conocimiento del cliente.
:::

## Paginas Relacionadas

- [Vision General de Alertas](/alertas/) — Panorama completo del sistema de deteccion
- [Alertas de Transacciones](/alertas/alertas-transacciones) — Servicios basados en operaciones financieras
- [Alertas de Matriz de Riesgo](/alertas/alertas-riesgo) — Servicios basados en evaluacion de riesgo
- [Dictaminacion](/alertas/dictaminacion) — Proceso de revision y resolucion
