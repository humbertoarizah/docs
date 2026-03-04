---
title: Como Generar una Exportacion
description: Guia paso a paso para generar, descargar y gestionar exportaciones de portafolio en Stellar PLD. Filtros, tiempos de procesamiento, estructura del ZIP y solucion de problemas comunes.
---

# Como Generar una Exportacion

Esta guia describe el proceso completo para generar una exportacion de portafolio desde la plataforma Stellar PLD. El resultado es un archivo ZIP que contiene un Excel por cada instancia de producto que cumpla con los filtros seleccionados.

## Paso a paso

### 1. Acceder a la pagina de Exportaciones

Navegue a la seccion **Exportaciones** desde el menu lateral de la plataforma. La ruta directa es `/exportaciones`.

### 2. Configurar los filtros

En el panel de filtros encontrara las siguientes opciones:

| Filtro               | Como funciona                                                                    | Valor predeterminado |
| -------------------- | -------------------------------------------------------------------------------- | -------------------- |
| **Tipo de producto** | Seleccion multiple de tipos de producto SOFOM (Credito Simple, Revolvente, etc.) | Todos                |
| **Cliente**          | Busqueda por nombre de cliente con autocompletado                                | Todos                |
| **Estatus**          | Seleccion multiple de estados de instancia (Activo, Vencido, Cerrado)            | Todos                |
| **Periodo**          | Completo (desde el origen) o Corte mensual con selector de mes                   | Completo             |

Los filtros son combinables. Si no selecciona ningun filtro, se exportara el portafolio completo.

:::tip Exportaciones focalizadas
Para obtener resultados mas rapidos y archivos mas pequenos, aplique filtros especificos. Por ejemplo, exporte solo los creditos activos de un tipo de producto en lugar del portafolio completo.
:::

### 3. Seleccionar el periodo

Elija entre dos modos de exportacion:

| Modo              | Que incluye                                                                                                                                          | Cuando usarlo                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Completo**      | Todos los datos desde el origen del credito — historial completo de transacciones, asignaciones y la tabla de amortizacion integra                   | Auditorias, cierres anuales, revision integral |
| **Corte mensual** | Transacciones y asignaciones del mes seleccionado unicamente. La tabla de amortizacion se incluye completa pero los montos pagados reflejan el corte | Conciliacion mensual, reportes periodicos      |

### 4. Generar la exportacion

Haga clic en el boton **Generar Exportacion**. El sistema:

1. Registra la solicitud y muestra el estatus **Procesando** en el historial
2. Recopila los datos de cada instancia que cumple con los filtros
3. Genera un archivo Excel por cada instancia
4. Empaqueta todos los archivos en un ZIP
5. Sube el ZIP al almacenamiento en la nube (S3)
6. Actualiza el estatus a **Completado** con el enlace de descarga

:::warning Exportaciones grandes
Si el portafolio contiene mas de 500 instancias, la generacion puede tomar varios minutos. No cierre la pagina — el sistema actualiza automaticamente el estatus cada 5 segundos. Puede continuar trabajando en otras secciones de la plataforma mientras se procesa.
:::

### 5. Descargar el archivo

Una vez que el estatus cambie a **Completado**, haga clic en el boton de descarga en la fila correspondiente del historial. Se descargara un archivo ZIP con la siguiente estructura:

> `exportacion_2026-03-02_credito-simple.zip`

Dentro del ZIP encontrara:

- Un archivo `.xlsx` por cada instancia de producto exportada
- Un archivo `resumen_portafolio.xlsx` con la vista consolidada de todas las instancias

## Historial de exportaciones

La parte inferior de la pagina muestra un historial de todas las exportaciones generadas por su SOFOM:

| Columna        | Descripcion                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Fecha**      | Fecha y hora en que se solicito la exportacion                                                                         |
| **Filtros**    | Resumen de los filtros aplicados (tipo de producto, cliente, estatus)                                                  |
| **Instancias** | Numero total de instancias incluidas en la exportacion                                                                 |
| **Archivos**   | Numero de archivos Excel generados dentro del ZIP                                                                      |
| **Estatus**    | <Badge type="warning" text="Procesando" /> <Badge type="tip" text="Completado" /> <Badge type="danger" text="Error" /> |
| **Descarga**   | Enlace de descarga (disponible cuando el estatus es Completado)                                                        |

## Tiempos de procesamiento estimados

El tiempo de generacion depende del numero de instancias y la cantidad de datos por cada una:

| Instancias   | Tiempo estimado      |
| ------------ | -------------------- |
| 1 — 50       | Menos de 30 segundos |
| 50 — 200     | 1 a 3 minutos        |
| 200 — 500    | 3 a 5 minutos        |
| 500 — 1,000+ | 5 a 15 minutos       |

:::info Procesamiento en segundo plano
La generacion se realiza en segundo plano. No es necesario mantener la pagina abierta. Puede regresar mas tarde y encontrar la exportacion lista en el historial.
:::

## Almacenamiento en S3

Los archivos ZIP generados se almacenan en la nube (S3) asociados a su SOFOM. Esto permite:

- **Descargar multiples veces** el mismo archivo sin necesidad de regenerarlo
- **Compartir el enlace** de descarga con otros usuarios autorizados de la SOFOM
- **Conservar un historial** de exportaciones anteriores

Los archivos se almacenan organizados por fecha y filtro aplicado, facilitando su identificacion posterior.

## Problemas comunes y soluciones

### La exportacion queda en estatus "Procesando" por mucho tiempo

Si la exportacion lleva mas de 20 minutos en estatus Procesando, es probable que el volumen de datos sea muy alto. Considere:

- Aplicar filtros mas especificos para reducir el numero de instancias
- Exportar por tipo de producto en lugar del portafolio completo
- Usar el modo Corte mensual en lugar de Completo

### La exportacion muestra estatus "Error"

Cuando una exportacion falla, el sistema registra el error. Las causas mas comunes son:

| Causa                             | Solucion                                                                                                                                             |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Error en una instancia individual | El sistema omite la instancia con error y continua con las demas. Revise el conteo de archivos contra el de instancias para identificar diferencias. |
| Falla en la subida a S3           | El sistema reintenta automaticamente hasta 2 veces. Si persiste, genere la exportacion nuevamente.                                                   |
| Sin instancias que coincidan      | Verifique que los filtros seleccionados correspondan a instancias existentes. La exportacion se marca como completada con 0 archivos.                |

### El archivo Excel no abre correctamente

- Asegurarse de extraer el archivo ZIP antes de abrir los Excel
- Utilizar Microsoft Excel, Google Sheets o LibreOffice Calc
- Verificar que el archivo no este danado descargandolo nuevamente

:::tip Buenas practicas

- **Exporte por tipo de producto** en lugar de todo el portafolio para mantener archivos manejables
- **Use el corte mensual** para conciliaciones periodicas — es mas rapido y genera archivos mas pequenos
- **Revise el resumen** (`resumen_portafolio.xlsx`) antes de abrir archivos individuales para identificar las instancias que necesita revisar
- **Conserve las exportaciones** del cierre mensual como respaldo documental para auditorias
  :::

## Paginas Relacionadas

- [Exportacion de Portafolio](/exportacion/) — Vision general del sistema de exportacion
- [Contenido del Archivo Excel](/exportacion/contenido-excel) — Detalle de las 5 hojas y columnas
- [Reportes CNBV](/reportes/) — Reportes regulatorios (proposito diferente)
- [Roles y Permisos](/roles/) — Verificar acceso a la funcionalidad de exportacion
