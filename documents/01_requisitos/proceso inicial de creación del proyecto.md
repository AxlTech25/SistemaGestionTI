---
title: Documentación del proceso inicial de creación del proyecto usando la metodología PROMPT-CENTERED SDLC
---

### **Ficha del Proyecto**

**Sistema de Gestión Estratégica de Activos TI y ML**

#### 1. Información General

- **Nombre del Proyecto**: Sistema de Gestión Estratégica de Activos TI y ML
- **Versión del Documento**: 1.0 (Borrador Inicial)
- **Fecha**: 28 de mayo de 2026
- **Estado**: En planificación

#### 2. Objetivo del Sistema

Administrar de forma centralizada y estratégica el ciclo de vida completo de los activos de tecnología (hardware y software), optimizando su asignación, mantenimiento y disposición, con el fin de reducir costos, anticipar fallas mediante inteligencia artificial y mejorar la toma de decisiones institucionales.

#### 3. Problema que Resuelve

La institución actualmente maneja los activos TI mediante registros manuales (Excel, documentos físicos), lo que genera:

- Pérdida de control y visibilidad del inventario
- Dificultad para anticipar fallas y planificar mantenimientos
- Asignaciones ineficientes de licencias y equipos
- Poca capacidad analítica para la gerencia
- Alto riesgo de auditorías y pérdida de información

#### 4. Usuarios Principales

- **Administradores de TI** (gestión total)
- **Técnicos de Soporte** (gestión de mantenimientos y tickets)
- **Gerencia / Jefaturas** (dashboards, reportes y toma de decisiones)
- **Practicantes** (consulta y apoyo operativo - permisos limitados)

#### 5. Alcance del Proyecto

**Dentro del Alcance:**

- Inventario completo de hardware (computadoras, laptops, impresoras, servidores, periféricos, etc.)
- Gestión de licencias de software y asignaciones
- Control de asignaciones a usuarios y áreas (con historial)
- Gestión de mantenimiento correctivo y preventivo
- Mantenimiento predictivo mediante modelos de Machine Learning
- Panel de control y dashboards por rol
- Generación automática de fichas técnicas y de mantenimiento en PDF
- Integración con **Power BI** para reportes analíticos
- Sistema de roles y permisos granulares
- Carga masiva con Excel a la base de datos

**Fuera del Alcance (Fase 1):**

- Gestión de activos no TI (mobiliario, vehículos, etc.)
- Compra y adquisición automática de activos
- Integración con sistemas de inventario financiero/contable
- Aplicación móvil nativa
- Gestión avanzada de contratos con proveedores

#### 6. Arquitectura y Stack Tecnológico

**Arquitectura General**: **Monolito Modular + Microservicio de Machine Learning** (recomendada)

**Stack Tecnológico:**

| Capa | Tecnología | Justificación |
|---|---|---|
| Frontend | React.js + TypeScript + Tailwind CSS + Vite | Interfaz moderna, responsive y mantenible |
| Backend Principal | **Django 5** (Python) + Django REST Framework | Mejor balance entre productividad y robustez |
| Servicio ML | FastAPI (Python) | Alto rendimiento en inferencia de modelos |
| Base de Datos | **MySQL 8** | Requerimiento del proyecto |
| Cache y Colas | **Redis** (o Memurai en Windows) | Sesiones, caché y tareas asíncronas |
| Tareas en Background | Celery | Entrenamiento y predicciones ML |
| Generación de PDF | WeasyPrint | Fichas técnicas de alta calidad |
| Autenticación | Django + JWT + RBAC (Role-Based Access Control) | Seguridad por roles |

**Entorno de Despliegue (Windows Server):**

- Servidor: **Windows Server 2019 / 2022** (recomendado)
- Entorno Python: venv (entorno virtual)
- Servidor web: **IIS (Internet Information Services)** + wfastcgi o **Nginx for Windows**
- Alternativa recomendada: **Gunicorn** + **NSSM** (para correr como servicio de Windows)
- Base de datos: MySQL 8 instalado directamente en el servidor
- Redis: **Memurai** (versión compatible con Windows) o Redis a través de WSL2
- Celery: Ejecutado como servicio de Windows con NSSM

#### 7. Restricciones y Cumplimiento Normativo

- Controles de acceso estrictos por roles
- Registro de auditoría (logs de acciones críticas)
- Alineación con **ISO 27001** (Seguridad de la Información) e **ISO 9001** (Gestión de Calidad)
- Protección de datos personales según la normativa vigente

#### 8. Convenciones y Estándares

- **Backend (Python)**: PEP 8 + Black + Ruff
- **Frontend**: ESLint + Prettier + Clean Code
- **Git**: GitFlow + Conventional Commits
- **Arquitectura**: Clean Architecture + Domain-Driven Design (en módulos críticos)

#### 9. Criterios de Aceptación Globales

- El sistema permite registrar, asignar y dar de baja activos correctamente.
- Los diferentes roles de usuario ven solo la información y acciones permitidas.
- Los reportes en PDF (fichas técnicas) se generan correctamente.
- El modelo de Machine Learning genera predicciones de fallas con un mínimo de 75% de precisión (fase 1).
- El sistema se integra exitosamente con Power BI.
- Tiempo de respuesta de las pantallas principales < 2 segundos.