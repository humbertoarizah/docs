---
title: Estructura de Columnas del Reporte
description: Referencia completa de las 36 columnas del reporte CSV para la CNBV. Nombre, descripcion, formato y ejemplos de cada campo regulatorio.
---

# Estructura de Columnas del Reporte

Todos los reportes regulatorios generados por Stellar PLD siguen la estructura de **36 columnas** definida por la CNBV. Esta pagina documenta cada columna con su formato y reglas de llenado.

## Especificaciones Generales del Archivo

| Caracteristica        | Valor                                           |
| --------------------- | ----------------------------------------------- |
| Formato               | CSV (valores separados)                         |
| Codificacion          | UTF-8 con BOM                                   |
| Delimitador           | Punto y coma (`;`)                              |
| Texto                 | Convertido a mayusculas                         |
| Saltos de linea       | Eliminados del contenido de las celdas          |
| Caracteres especiales | Se eliminan puntos y coma dentro de los valores |

## Columnas de Identificacion del Reporte

Estas columnas identifican el tipo de reporte, periodo y la entidad obligada.

| #   | Columna               | Descripcion                                                                 | Formato                            | Ejemplo   |
| --- | --------------------- | --------------------------------------------------------------------------- | ---------------------------------- | --------- |
| 1   | TIPO_REPORTE          | Tipo de reporte: `1` = Relevante, `2` = Inusual, `3` = Preocupacion Interna | Numerico (1 digito)                | `1`       |
| 2   | PERIODO_REPORTE       | Periodo al que corresponde el reporte                                       | AAAAMM                             | `202501`  |
| 3   | CONSECUTIVO           | Numero secuencial de la fila dentro del reporte                             | 6 digitos con ceros a la izquierda | `000001`  |
| 4   | AUTORIDAD_SUPERVISORA | Clave de la autoridad supervisora                                           | Alfanumerico                       | `CNBV`    |
| 5   | CODIGO_OBLIGADO       | Clave CASFIM del sujeto obligado (la SOFOM)                                 | 7 digitos                          | `0123456` |

## Columnas de Ubicacion

Datos de la localidad donde se registro la operacion.

| #   | Columna       | Descripcion                                        | Formato   | Ejemplo          |
| --- | ------------- | -------------------------------------------------- | --------- | ---------------- |
| 6   | LOCALIDAD     | Municipio o alcaldia donde se realizo la operacion | Texto     | `MIGUEL HIDALGO` |
| 7   | CODIGO_POSTAL | Codigo postal de la sucursal u oficina             | 5 digitos | `06100`          |

## Columnas de la Operacion

Datos especificos de la transaccion reportada.

| #   | Columna               | Descripcion                                                  | Formato                        | Ejemplo     |
| --- | --------------------- | ------------------------------------------------------------ | ------------------------------ | ----------- |
| 8   | TIPO_OPERACION        | Clave del tipo de operacion segun catalogo CNBV              | 2 digitos                      | `09`        |
| 9   | INSTRUMENTO_MONETARIO | Clave del medio de pago utilizado segun catalogo CNBV        | 2 digitos                      | `01`        |
| 10  | NUMERO_CUENTA         | Numero de cuenta, contrato o poliza asociado a la operacion  | Alfanumerico                   | `ABC123456` |
| 11  | MONTO                 | Monto de la operacion                                        | Hasta 14 enteros + 2 decimales | `75000.00`  |
| 12  | MONEDA                | Clave de la moneda en que se realizo la operacion            | 3 caracteres (ISO 4217)        | `MXN`       |
| 13  | FECHA_OPERACION       | Fecha en que se realizo la operacion                         | AAAAMMDD                       | `20250115`  |
| 14  | FECHA_DETECCION       | Fecha en que el sistema detecto la operacion como reportable | AAAAMMDD                       | `20250116`  |

:::tip Zona horaria
Las fechas se registran en la zona horaria de Mexico (America/Mexico_City), no en UTC. Esto evita desfases de fecha que podrian causar inconsistencias en el reporte.
:::

## Columnas del Cliente

Datos de identificacion de la persona fisica o moral involucrada en la operacion.

| #   | Columna          | Descripcion                                   | Formato                         | Ejemplo              |
| --- | ---------------- | --------------------------------------------- | ------------------------------- | -------------------- |
| 15  | NACIONALIDAD     | Clave del pais de nacionalidad del cliente    | Codigo de pais                  | `MX`                 |
| 16  | TIPO_PERSONA     | Tipo de persona: `F` = Fisica, `M` = Moral    | 1 caracter                      | `F`                  |
| 17  | RAZON_SOCIAL     | Nombre o razon social (para personas morales) | Texto                           | `EMPRESA SA DE CV`   |
| 18  | NOMBRE           | Nombre(s) del cliente                         | Texto                           | `JUAN`               |
| 19  | APELLIDO_PATERNO | Apellido paterno                              | Texto                           | `PEREZ`              |
| 20  | APELLIDO_MATERNO | Apellido materno                              | Texto                           | `GARCIA`             |
| 21  | RFC              | Registro Federal de Contribuyentes            | Alfanumerico (12-13 caracteres) | `PEGJ800101ABC`      |
| 22  | CURP             | Clave Unica de Registro de Poblacion          | 18 caracteres                   | `PEGJ800101HDFRRN01` |
| 23  | FECHA_NACIMIENTO | Fecha de nacimiento o constitucion            | AAAAMMDD                        | `19800101`           |

:::warning Datos obligatorios del cliente
Los campos de identificacion del cliente (RFC, CURP, nombre completo) deben estar completos en el expediente KYC antes de generar el reporte. Si faltan datos, el reporte podria ser rechazado por la CNBV o generar observaciones en una visita de inspeccion.
:::

## Columnas de Domicilio

Direccion del cliente registrada en su expediente.

| #   | Columna            | Descripcion                   | Formato  | Ejemplo            |
| --- | ------------------ | ----------------------------- | -------- | ------------------ |
| 24  | DOMICILIO          | Calle y numero del domicilio  | Texto    | `REFORMA 123`      |
| 25  | COLONIA            | Colonia o fraccionamiento     | Texto    | `JUAREZ`           |
| 26  | CIUDAD_O_POBLACION | Ciudad o poblacion            | Texto    | `CIUDAD DE MEXICO` |
| 27  | TELEFONO           | Numero telefonico del cliente | Numerico | `5512345678`       |

## Columna de Actividad Economica

| #   | Columna             | Descripcion                                      | Formato         | Ejemplo   |
| --- | ------------------- | ------------------------------------------------ | --------------- | --------- |
| 28  | ACTIVIDAD_ECONOMICA | Clave de actividad economica segun catalogo CNBV | Codigo numerico | `6211001` |

## Columnas de Personas Relacionadas

Estos campos registran informacion de personas vinculadas a la operacion (cotitulares, apoderados, beneficiarios, etc.).

| #   | Columna                           | Descripcion                                             | Formato                             | Ejemplo     |
| --- | --------------------------------- | ------------------------------------------------------- | ----------------------------------- | ----------- |
| 29  | CONSECUTIVO_PERSONAS_RELACIONADAS | Numero secuencial de la persona relacionada             | 2 digitos con cero a la izquierda   | `01`        |
| 30  | NUMERO_CUENTA_CONTRATO            | Numero de cuenta o contrato de la persona relacionada   | Alfanumerico (maximo 16 caracteres) | `POL987654` |
| 31  | CLAVE_SUJETO_OBLIGADO             | Clave CASFIM del sujeto obligado (replica de columna 5) | 7 digitos                           | `0123456`   |
| 32  | NOMBRE                            | Nombre(s) de la persona relacionada                     | Texto                               | `MARIA`     |
| 33  | APELLIDO_PATERNO                  | Apellido paterno de la persona relacionada              | Texto                               | `LOPEZ`     |
| 34  | APELLIDO_MATERNO                  | Apellido materno de la persona relacionada              | Texto                               | `HERNANDEZ` |

:::info Cuando estan vacias
Las columnas 29 a 34 se dejan vacias cuando la alerta no tiene personas relacionadas registradas. No todas las operaciones involucran a terceros.
:::

## Columnas de Descripcion

Estos campos contienen el analisis del oficial de cumplimiento sobre la operacion.

| #   | Columna                  | Descripcion                                                             | Formato                               | Aplica a                            |
| --- | ------------------------ | ----------------------------------------------------------------------- | ------------------------------------- | ----------------------------------- |
| 35  | DESCRIPCION_DE_LA_ALERTA | Descripcion del patron o situacion detectada                            | Texto libre                           | Inusuales y Preocupaciones Internas |
| 36  | RAZONES_INUSUALIDAD      | Justificacion detallada de por que la operacion se considera reportable | Texto libre (maximo 4,000 caracteres) | Inusuales y Preocupaciones Internas |

:::info Vacio para Operaciones Relevantes
En los reportes de operaciones relevantes (TIPO_REPORTE = 1), las columnas 35 y 36 se dejan vacias. Las operaciones relevantes se reportan por superar umbrales, no por analisis de inusualidad.
:::

## Resumen por Tipo de Reporte

| Columnas                                  | Relevante    | Inusual      | Preocupacion Interna |
| ----------------------------------------- | ------------ | ------------ | -------------------- |
| 1-28 (identificacion, operacion, cliente) | Obligatorias | Obligatorias | Obligatorias         |
| 29-34 (personas relacionadas)             | Si existen   | Si existen   | Si existen           |
| 35-36 (descripcion y razones)             | Vacias       | Obligatorias | Obligatorias         |

## Reglas de Formato

:::tip Errores comunes de formato
Estos son los problemas mas frecuentes que pueden causar rechazo del archivo por parte de la CNBV:

- **Fechas en formato incorrecto**: Usar `DD/MM/AAAA` en lugar de `AAAAMMDD`
- **Montos con comas**: Usar `75,000.00` en lugar de `75000.00`
- **Texto en minusculas**: Todo el texto debe estar en mayusculas
- **Punto y coma en valores**: Si un campo contiene `;`, el delimitador del CSV se rompe
- **Consecutivo sin ceros**: Usar `1` en lugar de `000001`
- **RFC incompleto**: Verificar que tenga 12 caracteres (moral) o 13 (fisica) con homonimia
- **CURP incompleta**: Debe tener exactamente 18 caracteres
- **Codificacion incorrecta**: El archivo debe tener BOM UTF-8 para que los acentos se muestren correctamente
  :::

:::details Reglas de deduplicacion de transacciones
Stellar PLD aplica las siguientes reglas al construir las filas del reporte:

- **Dentro de una misma alerta**: Si una transaccion aparece como transaccion principal y tambien en las transacciones relacionadas, solo se incluye una vez
- **Entre diferentes alertas**: La misma transaccion puede aparecer en multiples filas si esta vinculada a diferentes alertas (diferentes preocupaciones sobre la misma operacion)

Esto significa que el numero total de filas del reporte no necesariamente coincide con el numero de transacciones unicas.
:::

## Paginas Relacionadas

- [Reportes Regulatorios](/reportes/) — Vision general del sistema de reportes
- [Generacion y Envio](/reportes/generacion-envio) — Guia paso a paso para generar reportes
- [Operaciones Relevantes](/reportes/operaciones-relevantes) — Particularidades del reporte trimestral
- [Operaciones Inusuales](/reportes/operaciones-inusuales) — Particularidades del reporte de 24 horas
- [Preocupaciones Internas](/reportes/preocupaciones-internas) — Particularidades del reporte de hallazgos internos
