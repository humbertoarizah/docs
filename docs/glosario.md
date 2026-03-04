---
title: Glosario
description: Definiciones de los terminos clave utilizados en la plataforma Stellar PLD, organizados alfabeticamente para consulta rapida.
---

# Glosario

Referencia alfabetica de los terminos mas utilizados en la plataforma Stellar PLD. Cada definicion esta orientada al contexto de cumplimiento regulatorio y operaciones financieras de una SOFOM en Mexico.

---

## A

## Actividad Economica Vulnerable

Giro o sector comercial que, por su naturaleza, presenta mayor riesgo de ser utilizado para operaciones de lavado de dinero. Cuando un cliente pertenece a uno de estos sectores, el sistema genera una alerta automatica para revision del Oficial de Cumplimiento.

**Relacionado:** [Alertas](/alertas/), [Matriz de Riesgo](/alertas/alertas-riesgo)

## Administrador

Rol de mayor jerarquia dentro de una SOFOM en la plataforma. Tiene acceso completo a todos los modulos: cumplimiento, cartera, configuracion y gestion de usuarios. Corresponde al propietario o director general de la SOFOM.

**Relacionado:** [Roles](/roles/)

## Alerta

Notificacion generada automaticamente por el sistema cuando detecta una operacion o situacion que podria requerir atencion regulatoria. Existen 19 servicios de deteccion organizados en tres categorias: alertas por transaccion (12), alertas por cliente (5) y alertas por matriz de riesgo (2). Toda alerta inicia en estado pendiente y debe ser revisada manualmente por un Oficial de Cumplimiento.

**Relacionado:** [Alertas](/alertas/), [Dictaminacion](/alertas/dictaminacion)

## Alerta de Tipo RELEVANT

Alerta que corresponde a una operacion que supera los umbrales regulatorios definidos por la CNBV y que debe ser reportada obligatoriamente. Ejemplos comunes: transacciones individuales mayores a 10,000 USD o volumenes mensuales superiores a 500,000 MXN.

**Relacionado:** [Alertas](/alertas/), [Reporte Regulatorio](/reportes/)

## Alerta de Tipo UNUSUAL

Alerta generada cuando el sistema identifica patrones sospechosos que no necesariamente superan un umbral fijo, pero que merecen investigacion. Ejemplos: sobrepagos, falta de documentacion de origen de fondos o pagos anticipados del total del credito.

**Relacionado:** [Alertas](/alertas/), [Dictaminacion](/alertas/dictaminacion)

## Amortizacion

Proceso mediante el cual un prestamo se paga gradualmente a traves de pagos periodicos que incluyen capital e intereses. La plataforma soporta cuatro metodos de calculo: Frances (pagos totales iguales), Constante (pagos de capital iguales), Al Vencimiento (solo intereses con capital al final) y Flexible (pagos graduales crecientes).

**Relacionado:** [Prestamos](/prestamos/), [Tabla de Amortizacion](/prestamos/amortizacion)

## Analista

Rol con acceso de solo lectura a datos operativos, dashboards y exportaciones. Puede consultar informacion de cartera y cumplimiento, pero no puede crear, editar ni dictaminar registros.

**Relacionado:** [Roles](/roles/)

## Arrendamiento Financiero

Producto financiero en el que la SOFOM adquiere un activo y lo arrienda al cliente con opcion de compra al finalizar el contrato. Los pagos periodicos incluyen renta e intereses, y al final existe un pago residual (balloon payment) que permite al cliente adquirir la propiedad del bien.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Arrendamiento Puro

Renta pura de un activo sin transferencia de propiedad. El cliente paga una renta mensual y devuelve el bien al termino del contrato. A diferencia del arrendamiento financiero, no existe opcion de compra a valor residual y el 100% del pago es deducible fiscalmente.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Asignacion de Pago

Proceso de conciliacion mediante el cual un pago recibido (transaccion) se distribuye entre los periodos de la tabla de amortizacion. Cada asignacion desglosa el monto aplicado a capital, intereses e intereses moratorios. Las asignaciones se crean primero como borrador y luego se confirman, momento en el cual se actualizan los saldos y se disparan los 19 servicios de deteccion de alertas.

**Relacionado:** [Prestamos](/prestamos/), [Transaccion](/prestamos/transacciones)

## Auditor

Rol con acceso de solo lectura a todos los modulos de la plataforma, incluyendo pistas de auditoria y datos regulatorios. Disenado para auditores internos o externos que necesitan revisar la operacion sin modificar informacion.

**Relacionado:** [Roles](/roles/)

---

## B

## Balloon Payment

Pago unico de un monto elevado que se realiza al final del plazo de un credito o arrendamiento financiero. Tambien conocido como pago residual, reduce los pagos periodicos regulares al diferir parte del capital al ultimo periodo.

**Relacionado:** [Amortizacion](/prestamos/amortizacion), [Arrendamiento Financiero](#arrendamiento-financiero)

## Blacklist

Lista de personas o entidades identificadas como de alto riesgo por autoridades nacionales e internacionales (por ejemplo, listas del GAFI/FATF). Cuando un cliente coincide con una entrada en la blacklist, se genera una alerta inmediata y se inicia un flujo de escalamiento de 24 horas para que el Oficial de Cumplimiento descargue el reporte correspondiente.

**Relacionado:** [Alertas](/alertas/), [Escalamiento](/escalamiento/)

---

## C

## CAT (Costo Anual Total)

Indicador regulatorio que refleja el costo total de un credito expresado como porcentaje anual. Incluye la tasa de interes, comisiones, seguros y cualquier otro cargo. Las SOFOMs estan obligadas a calcularlo y presentarlo de forma clara al cliente.

## CNBV

Comision Nacional Bancaria y de Valores. Autoridad regulatoria mexicana encargada de supervisar al sistema financiero, incluyendo las SOFOMs. La plataforma genera reportes en formato CSV con 36 columnas que se envian a la CNBV para cumplir con las obligaciones de prevencion de lavado de dinero.

**Relacionado:** [Reportes](/reportes/)

## CONDUSEF

Comision Nacional para la Proteccion y Defensa de los Usuarios de Servicios Financieros. Organismo que supervisa la transparencia de los productos financieros y resuelve quejas de clientes contra SOFOMs y otras instituciones.

## Credito Hipotecario

Financiamiento a largo plazo (5 a 25 anos) para la adquisicion de bienes inmuebles, donde la propiedad sirve como garantia. Los pagos incluyen capital, intereses, seguro de vida y seguro de dano. En los primeros anos, la mayor parte del pago corresponde a intereses.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Credito Prendario

Prestamo garantizado por un bien mueble (vehiculos, inventario, equipo, joyeria). El acreedor retiene el bien en garantia hasta el pago total. En caso de incumplimiento, la SOFOM puede ejecutar la prenda y venderla para recuperar el saldo.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Credito Revolvente

Linea de credito renovable en la que el saldo disponible se restablece conforme se realizan pagos. No tiene un numero fijo de parcialidades ni fecha de termino definida. Los intereses se calculan unicamente sobre el saldo utilizado, no sobre el limite total autorizado.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Credito Simple

Prestamo de un solo desembolso con monto, tasa de interes y calendario de pagos fijos. Una vez liquidado, el cliente debe solicitar un nuevo credito. Es el producto mas comun en la plataforma y es completamente compatible con el sistema de tablas de amortizacion.

**Relacionado:** [Productos SOFOM](/prestamos/productos), [Amortizacion](/prestamos/amortizacion)

## CURP

Clave Unica de Registro de Poblacion. Identificador oficial de 18 caracteres asignado a cada persona fisica en Mexico. Se utiliza como dato de identificacion en los reportes regulatorios para la CNBV y en el expediente KYC del cliente.

**Relacionado:** [Reportes](/reportes/), [KYC](#kyc)

---

## D

## Desembolso

Transaccion que registra la entrega del monto del credito al cliente. Se crea automaticamente al generar una instancia de producto y representa la salida de fondos de la SOFOM hacia el acreditado.

**Relacionado:** [Transaccion](#transaccion), [Instancia de Producto](#instancia-de-producto)

## Dias de Atraso

Numero de dias transcurridos desde la fecha de vencimiento de un periodo impago. Determinan el estado de la instancia de producto: 1-30 dias (vencido), 31-90 dias (moroso) y mas de 90 dias (cartera castigada). El calculo se realiza en zona horaria de Mexico y el dia de vencimiento no se cuenta como atraso.

## Dictaminacion

Proceso formal mediante el cual el Oficial de Cumplimiento evalua, clasifica y resuelve una alerta. Es obligatorio para alertas de tipo UNUSUAL e INTERNAL_CONCERN, con un plazo maximo de 60 dias. Una vez dictaminada, la alerta se considera resuelta y se genera el reporte correspondiente para la CNBV.

**Relacionado:** [Alertas](/alertas/dictaminacion), [Escalamiento](/escalamiento/)

## Digest Semanal

Correo electronico consolidado que se envia cada lunes a las 08:00 (hora de Mexico) al Oficial de Cumplimiento de cada SOFOM. Resume las alertas pendientes, coincidencias con blacklist, dictaminaciones pendientes, estado de reportes trimestrales y fechas limite proximas en los siguientes 7 dias.

**Relacionado:** [Escalamiento](/escalamiento/)

## Director

En el contexto de escalamiento, el director es la persona que recibe notificaciones cuando los plazos de cumplimiento estan por vencerse o ya vencieron. Tipicamente corresponde al Administrador de la SOFOM y recibe copia de los escalamientos de urgencia alta y critica.

**Relacionado:** [Escalamiento](/escalamiento/), [Administrador](#administrador)

---

## E

## Empleado

Rol de acceso basico en la plataforma. Puede realizar captura de datos y consultar informacion limitada, pero no tiene acceso a modulos de cumplimiento, reportes ni configuracion avanzada.

**Relacionado:** [Roles](/roles/)

## Escalamiento

Sistema automatizado de notificaciones por correo electronico que asegura que las alertas y reportes sean atendidos dentro de los plazos regulatorios. Cada flujo de escalamiento define una serie de recordatorios con urgencia creciente (baja, media, alta, critica) dirigidos al Oficial de Cumplimiento y, en etapas avanzadas, al director.

**Relacionado:** [Escalamiento](/escalamiento/)

## Estado de Cuenta Revolvente

Documento periodico que resume los movimientos, saldos y cargos de un credito revolvente o tarjeta de credito durante un ciclo de facturacion. Incluye saldo anterior, disposiciones, pagos, intereses generados y saldo actual.

**Relacionado:** [Credito Revolvente](#credito-revolvente)

## Exportacion de Portafolio

Funcionalidad que permite descargar los datos completos de las instancias de producto en formato Excel, empaquetados en un archivo ZIP. Cada archivo Excel contiene cinco hojas: informacion general, tabla de amortizacion, transacciones, asignaciones y resumen de alertas. Se puede filtrar por tipo de producto, cliente o estatus.

**Relacionado:** [Exportacion](/exportacion/)

---

## F

## Falso Positivo

Alerta generada por el sistema que, tras la revision del Oficial de Cumplimiento, resulta no corresponder a una actividad sospechosa real. La dictaminacion como falso positivo cierra la alerta sin generar un reporte regulatorio.

**Relacionado:** [Alertas](/alertas/), [Dictaminacion](#dictaminacion)

## Frecuencia de Pago

Periodicidad con la que el acreditado debe realizar pagos sobre su credito. La plataforma soporta: diaria, semanal, quincenal, mensual, bimestral, trimestral, semestral y anual.

**Relacionado:** [Amortizacion](#amortizacion), [Instancia de Producto](#instancia-de-producto)

---

## G

## GAFI (FATF)

Grupo de Accion Financiera Internacional (Financial Action Task Force). Organismo intergubernamental que establece estandares globales contra el lavado de dinero y financiamiento al terrorismo. Sus listas de paises de alto riesgo (blacklist y greylist) alimentan las alertas de pais de alto riesgo en la plataforma.

**Relacionado:** [Blacklist](#blacklist), [Alertas](/alertas/)

## Gerente de Sucursal

Rol con supervision limitada al ambito de su sucursal. Puede consultar y aprobar operaciones de credito dentro de su sucursal, gestionar personal asignado y visualizar dashboards de cartera, pero no tiene acceso a modulos de cumplimiento PLD.

**Relacionado:** [Roles](/roles/)

## Gracia (Periodo de)

Numero de periodos iniciales de un credito durante los cuales el acreditado solo paga intereses, sin amortizar capital. El saldo del prestamo permanece sin cambios durante la gracia, y la amortizacion normal comienza en el periodo siguiente al ultimo de gracia.

**Relacionado:** [Amortizacion](/prestamos/amortizacion)

---

## I

## Impersonacion

Funcionalidad que permite a los administradores internos de Stellar visualizar el dashboard de cualquier SOFOM como si fueran el propietario de esa entidad. Se utiliza exclusivamente para soporte tecnico y depuracion. Todas las acciones realizadas durante una impersonacion quedan registradas con la identidad del administrador que la inicio.

**Relacionado:** [Administracion](/administracion/)

## Instancia de Producto

Credito concreto otorgado a un cliente especifico, creado a partir de una plantilla de producto. Contiene el monto, tasa de interes, plazo, fechas de apertura y vencimiento, y su estado se actualiza automaticamente segun el comportamiento de pago. Los estados posibles son: creado, en estudio, aprobado, vigente, vencido, moroso, castigado y liquidado.

**Relacionado:** [Prestamos](/prestamos/), [Producto SOFOM](#producto-sofom)

## Interes Moratorio

Interes adicional que se cobra cuando un pago no se realiza en la fecha de vencimiento establecida en la tabla de amortizacion. Se calcula sobre el monto vencido y se registra por separado en las asignaciones de pago.

---

## J

## JWT (JSON Web Token)

Estandar de autenticacion utilizado por la plataforma para gestionar sesiones de usuario. Cada token contiene la identidad del usuario, su rol y la SOFOM a la que pertenece. En casos de impersonacion, incluye ademas el identificador del administrador que inicio la sesion.

---

## K

## KYC (Know Your Customer)

Proceso de identificacion y verificacion de la identidad de los clientes, requerido por la regulacion PLD. Incluye la recopilacion de datos personales (nombre, RFC, CURP, domicilio, actividad economica, origen de fondos) y la evaluacion de riesgo. Un expediente KYC incompleto puede generar alertas automaticas.

**Relacionado:** [Alertas](/alertas/)

---

## L

## Lista Negra

Vease [Blacklist](#blacklist).

---

## M

## Magic Link

Mecanismo de autenticacion sin contrasena utilizado por los administradores internos de Stellar. Se envia un enlace unico por correo electronico que expira en 15 minutos. Al verificarlo, se genera una sesion de 8 horas.

**Relacionado:** [Impersonacion](#impersonacion)

## Matriz de Riesgo

Herramienta de evaluacion que asigna un nivel de riesgo a cada cliente basandose en multiples factores: actividad economica, ubicacion geografica, volumen de transacciones, pais de origen y tipo de persona (fisica o moral). Cuando el puntaje de riesgo supera el umbral configurado, se genera una alerta automatica.

**Relacionado:** [Alertas](/alertas/alertas-riesgo)

## Metodo de Amortizacion Frances

Metodo de calculo en el que todos los pagos periodicos tienen el mismo monto total. Al inicio, la mayor proporcion del pago corresponde a intereses; conforme avanza el plazo, la proporcion de capital aumenta. Es el metodo mas comun en creditos simples.

**Relacionado:** [Amortizacion](#amortizacion)

## Moneda Extranjera

Cualquier transaccion realizada en una divisa distinta al peso mexicano (MXN). El sistema convierte automaticamente los montos a MXN utilizando el tipo de cambio vigente y genera una alerta cuando detecta operaciones en moneda extranjera.

**Relacionado:** [Alertas](/alertas/), [Transaccion](#transaccion)

---

## N

## Nivel de Urgencia

Clasificacion de la gravedad de un escalamiento por correo electronico. Existen cuatro niveles: baja (notificacion inicial), media (recordatorio), alta (urgente, se acerca la fecha limite) y critica (plazo vencido o por vencer). Los correos de nivel alto y critico se envian sin importar las preferencias de notificacion del usuario.

**Relacionado:** [Escalamiento](#escalamiento)

---

## O

## Oficial de Cobranza

Rol especializado en la recuperacion de cartera vencida. Puede registrar pagos, crear asignaciones y consultar instancias de producto, pero su acceso a transacciones se limita a operaciones de tipo pago. No tiene acceso a modulos de cumplimiento PLD.

**Relacionado:** [Roles](/roles/)

## Oficial de Credito

Rol encargado de la originacion de prestamos y el onboarding de clientes. Gestiona el ciclo completo desde la solicitud hasta el desembolso: creacion de clientes, instancias de producto, tablas de amortizacion y transacciones. No tiene acceso a alertas, reportes ni funciones de cumplimiento.

**Relacionado:** [Roles](/roles/)

## Oficial de Cumplimiento

Rol central para las funciones PLD de la plataforma. Es responsable de revisar y dictaminar alertas, generar reportes regulatorios para la CNBV, gestionar la blacklist y la matriz de riesgo. Recibe los correos de escalamiento y el digest semanal. No tiene acceso a operaciones financieras como creacion de creditos o registro de pagos.

**Relacionado:** [Roles](/roles/), [Alertas](/alertas/), [Reportes](/reportes/)

## Oficial de Tecnologia (CTO)

Rol con acceso a configuracion del sistema y gestion de usuarios, pero con acceso de solo lectura a los modulos de cumplimiento PLD. Puede administrar sucursales, ajustes generales y aspectos tecnicos de la plataforma.

**Relacionado:** [Roles](/roles/)

## Operacion Inusual

Operacion que por sus caracteristicas, monto, frecuencia o circunstancias no corresponde al perfil transaccional conocido del cliente. A diferencia de la operacion relevante, no se define por umbrales fijos sino por patrones sospechosos. Debe ser dictaminada en un plazo maximo de 60 dias.

**Relacionado:** [Alertas](/alertas/), [Dictaminacion](#dictaminacion)

## Operacion Relevante

Operacion que supera los umbrales monetarios establecidos por la regulacion y que debe ser reportada obligatoriamente a la CNBV. Los reportes de operaciones relevantes se presentan trimestralmente, antes del ultimo dia habil de enero, abril, julio y octubre.

**Relacionado:** [Alertas](/alertas/), [Reportes](/reportes/)

## Origen de Fondos

Documentacion que acredita la procedencia licita del dinero con el que un cliente realiza operaciones. La falta de documentacion de origen de fondos genera una alerta automatica en el sistema.

**Relacionado:** [KYC](#kyc), [Alertas](/alertas/)

---

## P

## Pago Anticipado Total

Liquidacion completa de un credito antes de la fecha de vencimiento pactada. Cuando ocurre dentro del primer 25% del plazo del credito, el sistema genera una alerta por considerarse un patron inusual.

**Relacionado:** [Alertas](/alertas/)

## Perfil Transaccional

Conjunto de datos que describe el comportamiento financiero esperado de un cliente: volumen mensual estimado, tipo de operaciones habituales, monedas utilizadas y frecuencia de transacciones. Se utiliza como linea base para la deteccion de desviaciones sospechosas.

## Persona Moral

Entidad juridica (empresa, asociacion, sociedad) que puede ser cliente de una SOFOM. Tiene sus propios umbrales de alerta. Por ejemplo, el volumen mensual para personas morales genera alerta a partir de 300,000 MXN, mientras que para personas fisicas el umbral es de 500,000 MXN.

## Persona Politicamente Expuesta (PEP)

Individuo que desempena o ha desempenado funciones publicas destacadas. Los clientes identificados como PEP reciben un puntaje de riesgo elevado automaticamente en la evaluacion transaccional.

## PLD (Prevencion de Lavado de Dinero)

Marco regulatorio y conjunto de procesos disenados para detectar, prevenir y reportar operaciones relacionadas con lavado de dinero y financiamiento al terrorismo. La plataforma Stellar PLD automatiza el cumplimiento de estas obligaciones para SOFOMs en Mexico.

**Relacionado:** [Introduccion](/introduccion/)

## Portafolio

Conjunto de todas las instancias de producto (creditos activos) de una SOFOM. La plataforma permite exportar el portafolio completo o filtrado en formato Excel para fines contables y de conciliacion.

**Relacionado:** [Exportacion de Portafolio](#exportacion-de-portafolio)

## Preocupacion Interna

Tipo de reporte regulatorio (INTERNAL_CONCERN) que se genera cuando el personal de la SOFOM identifica una situacion preocupante que no necesariamente cumple los criterios de operacion relevante o inusual, pero que merece ser documentada y reportada. Sigue el mismo flujo de dictaminacion y escalamiento que las operaciones inusuales.

**Relacionado:** [Reportes](/reportes/), [Escalamiento](/escalamiento/)

## Producto SOFOM

Plantilla que define las caracteristicas de un tipo de credito: tasa de interes minima, monto maximo, plazo maximo y tipo de producto. La plataforma soporta siete tipos: credito simple, credito revolvente, credito prendario, credito hipotecario, arrendamiento financiero, arrendamiento puro y tarjeta de credito. Las instancias de producto se crean a partir de estas plantillas.

**Relacionado:** [Prestamos](/prestamos/productos)

---

## R

## Regimen Fiscal Preferente

Jurisdiccion con beneficios fiscales que puede facilitar la evasion o el lavado de dinero (paraiso fiscal). Cuando un cliente tiene conexion con un regimen fiscal preferente, el sistema genera una alerta automatica.

**Relacionado:** [Alertas](/alertas/)

## Reporte Regulatorio

Documento en formato CSV de 36 columnas que se genera a partir de alertas dictaminadas y se envia a la CNBV. Existen tres tipos: operacion relevante (RELEVANT), operacion inusual (UNUSUAL) y preocupacion interna (INTERNAL_CONCERN). El ciclo de vida de un reporte es: borrador, revisado y enviado.

**Relacionado:** [Reportes](/reportes/)

## RFC (Registro Federal de Contribuyentes)

Clave fiscal unica asignada por el SAT a personas fisicas y morales en Mexico. Se utiliza como identificador en los reportes regulatorios y en el expediente KYC del cliente.

**Relacionado:** [KYC](#kyc), [Reportes](/reportes/)

## Riesgo (Nivel de)

Clasificacion asignada a un cliente basada en la evaluacion de la matriz de riesgo. Los niveles tipicos son: bajo, medio y alto. Un nivel de riesgo alto incrementa el puntaje en la evaluacion transaccional y puede generar alertas automaticas.

**Relacionado:** [Matriz de Riesgo](#matriz-de-riesgo)

---

## S

## S3 (Amazon S3)

Servicio de almacenamiento en la nube utilizado por la plataforma para guardar archivos generados: reportes regulatorios en CSV, exportaciones de portafolio en ZIP y documentos de clientes.

## SOFOM (Sociedad Financiera de Objeto Multiple)

Institucion financiera no bancaria en Mexico autorizada para otorgar creditos, realizar arrendamiento financiero y ofrecer servicios de factoraje. No puede captar depositos del publico. Existen dos tipos: ENR (no regulada) y ER (regulada). Cada SOFOM opera como un tenant independiente dentro de la plataforma Stellar PLD.

**Relacionado:** [Introduccion](/introduccion/)

## Sobrepago

Pago que excede el monto adeudado en un credito. El sistema genera una alerta automatica cuando detecta cualquier sobrepago, ya que puede indicar un patron inusual de lavado de dinero.

**Relacionado:** [Alertas](/alertas/)

## Sucursal

Oficina o punto de operacion de una SOFOM. Algunos roles, como el Gerente de Sucursal, tienen acceso limitado unicamente a los datos de su sucursal asignada.

**Relacionado:** [Gerente de Sucursal](#gerente-de-sucursal)

## Sujeto Obligado

Persona fisica o moral que, por la naturaleza de su actividad, esta obligada a cumplir con las disposiciones de PLD. Las SOFOMs son sujetos obligados ante la CNBV y deben implementar controles, generar reportes y mantener expedientes de identificacion de sus clientes.

**Relacionado:** [PLD](#pld-prevencion-de-lavado-de-dinero), [CNBV](#cnbv)

---

## T

## Tabla de Amortizacion

Calendario detallado de pagos de un credito que muestra, para cada periodo: fecha de vencimiento, pago programado, desglose de capital e intereses, intereses moratorios y saldo remanente. La plataforma permite generar previsualizaciones y guardar versiones, conservando el historial de pagos al actualizar.

**Relacionado:** [Amortizacion](#amortizacion), [Prestamos](/prestamos/amortizacion)

## Tarjeta de Credito

Producto de credito revolvente con tarjeta fisica o virtual para compras. Tiene un limite de credito asignado, periodo de gracia para pagos sin intereses (20-30 dias) y tasas de interes altas (20-80% anual). No utiliza tabla de amortizacion tradicional, sino estados de cuenta por ciclo de facturacion.

**Relacionado:** [Productos SOFOM](/prestamos/productos)

## Tasa de Interes

Porcentaje que se cobra al acreditado por el uso del dinero prestado. En la plataforma, la tasa de interes de una instancia de producto debe ser igual o mayor a la tasa minima definida en la plantilla de producto. Puede expresarse como tasa diaria, mensual o anual.

**Relacionado:** [Instancia de Producto](#instancia-de-producto)

## Transaccion

Movimiento financiero registrado en la plataforma. Existen tres tipos: pago (del cliente a la SOFOM), desembolso (de la SOFOM al cliente) y ajuste de saldo (registro historico). Cada transaccion incluye monto, fecha, metodo de pago, moneda y un estado de asignacion que indica si ya fue conciliada contra la tabla de amortizacion.

**Relacionado:** [Prestamos](/prestamos/transacciones), [Asignacion de Pago](#asignacion-de-pago)

## Tipo de Cambio

Relacion de conversion entre una moneda extranjera y el peso mexicano. Las transacciones en moneda extranjera se convierten automaticamente a MXN. Si el tipo de cambio aplicado se desvie significativamente del tipo de cambio de mercado, se genera una alerta.

**Relacionado:** [Alertas](/alertas/), [Moneda Extranjera](#moneda-extranjera)

---

## U

## Umbral

Monto o cantidad limite que, al ser superado por una operacion, dispara una alerta automatica. Los principales umbrales en la plataforma son: transaccion individual mayor a 10,000 USD, volumen mensual mayor a 500,000 MXN (persona fisica), volumen mensual mayor a 300,000 MXN (persona moral), operaciones en efectivo mayores a 7,500 USD y pagos con cheque mayores a 10,000 MXN.

**Relacionado:** [Alertas](/alertas/)

---

## V

## Valor Residual

Monto que representa el valor estimado de un activo al final de un contrato de arrendamiento financiero. El cliente puede ejercer la opcion de compra pagando este valor para adquirir la propiedad del bien. Tipicamente oscila entre el 5% y el 20% del valor original del activo.

**Relacionado:** [Arrendamiento Financiero](#arrendamiento-financiero), [Balloon Payment](#balloon-payment)
