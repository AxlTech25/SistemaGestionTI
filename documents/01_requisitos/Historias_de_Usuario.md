📝 Historias de Usuario (Fase de Requisitos)

## ID: HU-01 Título: Predicción de Fallas y Recomendación de Reemplazo Como Administrador de TI / Técnico de Soporte Quiero visualizar alertas predictivas en el panel principal sobre equipos con probabilidad de falla en un rango de 15 a 40 días, y recibir recomendaciones de reemplazo para equipos con un historial crítico Para anticipar interrupciones operativas y planificar la renovación del inventario de hardware de manera proactiva Prioridad: Alta

Criterios Gherkin:

Dado que el modelo de Machine Learning evalúa el estado del hardware

Cuando el tiempo estimado para una posible falla se encuentre entre los 15 y 40 días

Entonces el sistema mostrará una alerta preventiva en el panel de control.

Dado que un equipo supera el umbral de fallas recurrentes establecido

Cuando el modelo analice su viabilidad operativa

Entonces el sistema sugerirá la etiqueta "Reemplazo de equipo" en lugar de programar un mantenimiento rutinario.

## ID: HU-02 Título: Validación de Duplicados en Carga Masiva Como Administrador de TI Quiero subir el inventario inicial mediante un archivo Excel, donde el sistema bloquee la inserción de registros duplicados Para mantener la integridad de la base de datos y evitar inconsistencias en el conteo de activos Prioridad: Alta

Criterios Gherkin:

Dado que me encuentro en el módulo de carga masiva

Cuando intento subir un archivo Excel que contiene un número de serie o código patrimonial que ya existe en la base de datos

Entonces el sistema detendrá la carga de ese registro específico y generará un mensaje de error detallando la fila y el motivo del conflicto (duplicidad).

## ID: HU-03 Título: Consulta de Tableros Gerenciales Como Gerencia / Jefatura Quiero acceder a una sección de indicadores analíticos integrados con Power BI Para monitorear el estado global de los activos y respaldar las decisiones estratégicas de la institución Prioridad: Media

Criterios Gherkin:

Dado que ingreso al sistema con el rol de Gerencia

Cuando navego a la sección de "Reportes y Dashboards"

Entonces podré visualizar los tableros embebidos (o enlaces directos de lectura) con la información actualizada del inventario.

## ID: HU-04 Título: Control de Licencias Permanentes Como Administrador de TI Quiero registrar las licencias de software permanentes de la institución Para llevar un control interno del stock disponible frente a las asignaciones realizadas a los usuarios Prioridad: Media

Criterios Gherkin:

Dado que registro un nuevo software en el módulo de licencias

Cuando ingreso los datos de la compra (tipo permanente)

Entonces el sistema guardará el registro sin requerir ni alertar sobre fechas de expiración, sumando la cantidad al stock disponible para ser asignado.

## ID: HU-05 Título: Gestión de Cuentas de Usuario y Asignación de Roles Como Administrador de TI Quiero generar nuevas cuentas de usuario y asignarles roles específicos (Administrador, Técnico, Practicante) Para controlar el nivel de acceso a las funcionalidades del sistema y mantener un registro de auditoría seguro sobre quién opera la plataforma Prioridad: Alta

Criterios Gherkin:

Dado que me encuentro en el panel de administración de usuarios

Cuando registro a un nuevo miembro del equipo

Entonces el sistema me exigirá asignarle un rol (Administrador, Técnico o Practicante) que delimitará sus permisos.

Dado un usuario creado

Cuando este acceda al sistema

Entonces solo podrá visualizar los módulos y ejecutar las acciones permitidas para su rol específico.

## ID: HU-06 Título: Ingreso de Equipos con Flujo de Aprobación Como Practicante Quiero registrar nuevos equipos informáticos mediante el panel individual o carga masiva, dejándolos en estado de espera Para apoyar operativamente en la actualización del inventario sin que los datos se publiquen definitivamente hasta ser validados Prioridad: Alta

Criterios Gherkin:

Dado que tengo el rol de Practicante

Cuando registro un nuevo equipo o subo un archivo Excel

Entonces el sistema guardará los registros con el estado "Pendiente de validación".

Dado que existen equipos en estado pendiente

Cuando un Administrador o Técnico revisa la bandeja de entrada

Entonces podrá aprobarlos para que se sumen al inventario oficial, o rechazarlos indicando el motivo.

## ID: HU-07 Título: Generación de Fichas Técnicas de Evaluación Como Administrador de TI / Técnico de Soporte Quiero crear fichas técnicas detalladas sobre el estado actual de un equipo informático Para sustentar formalmente ante otras áreas institucionales si el activo debe darse de baja, enviarse a reparación o reasignarse a almacén Prioridad: Media

Criterios Gherkin:

Dado que evalúo físicamente un equipo del inventario

Cuando accedo a su perfil en el sistema y selecciono "Generar Ficha Técnica"

Entonces podré documentar su estado de hardware, software y seleccionar un dictamen técnico (baja, reparación o almacén).

## ID: HU-08 Título: Control e Historial de Mantenimientos Como Técnico de Soporte Quiero registrar fichas de mantenimiento para cada intervención técnica realizada a los equipos y consultar su historial completo Para llevar un control estricto de las reparaciones y nutrir de datos históricos al modelo predictivo Prioridad: Alta

Criterios Gherkin:

Dado que finalizo una intervención técnica (preventiva o correctiva) en un equipo

Cuando completo la ficha de mantenimiento en el sistema

Entonces los detalles de la reparación se guardarán permanentemente en el historial del activo.

Dado que busco información de un equipo específico

Cuando consulto su perfil

Entonces visualizaré una línea de tiempo cronológica con todos los mantenimientos previos asociados a ese número de serie.

## ID: HU-09 Título: Exportación Documental en PDF Como Administrador de TI / Técnico de Soporte Quiero exportar las fichas técnicas y de mantenimiento en formato PDF Para contar con documentos formales, estandarizados y listos para ser compartidos, impresos o archivados para auditorías Prioridad: Media

Criterios Gherkin:

Dado que he generado o consultado una ficha técnica o de mantenimiento

Cuando selecciono la opción "Exportar a PDF"

Entonces el sistema descargará automáticamente el documento maquetado con la información correspondiente y el formato institucional.

### 📝 Historia de Usuario: Inicio de Sesión por Rol

**ID:** HU-10
**Título:** Autenticación y Redirección Basada en Roles (RBAC)
**Como** usuario del sistema (Administrador, Técnico, Practicante o Gerencia)
**Quiero** iniciar sesión con mis credenciales institucionales y ser redirigido a la interfaz correspondiente a mi perfil
**Para** acceder de forma segura a las herramientas de gestión estratégica que me corresponden y proteger la confidencialidad de la información de los activos TI
**Prioridad:** Alta

**Criterios Gherkin:**

* **Dado** que me encuentro en la pantalla de inicio de sesión del sistema
* **Cuando** ingreso un correo electrónico y contraseña válidos asociados a mi cuenta
* **Entonces** el sistema validará mis credenciales mediante un token de seguridad (JWT) y me redirigirá al panel de control (Dashboard) específico de mi rol.

* **Dado** que inicio sesión exitosamente con el rol de "Practicante"
* **Cuando** intento acceder manualmente mediante la URL a un módulo restringido para el "Administrador" (ej. creación de cuentas de usuario o reportes gerenciales)
* **Entonces** el sistema bloqueará la navegación, no renderizará los datos y mostrará una vista de "Acceso Denegado" (Error 403).

* **Dado** que me encuentro en la pantalla de inicio de sesión
* **Cuando** ingreso credenciales incorrectas, una cuenta inexistente o un usuario desactivado
* **Entonces** el sistema bloqueará el acceso y mostrará un mensaje de error genérico (ej. "Credenciales inválidas") para evitar exponer información sobre las cuentas registradas en la institución.