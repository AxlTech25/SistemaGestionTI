# 📄 Plantilla de Decisión Arquitectónica (ADR)

ADR: ADR-001

Título: Adopción de Monolito Modular con Microservicio de Machine Learning

Contexto: El Sistema de Gestión Estratégica de Activos TI requiere centralizar el inventario y las operaciones institucionales de hardware/software, pero también integrar predicciones de fallas mediante IA con ventanas de 15 a 40 días. Procesar estas inferencias predictivas en el mismo hilo de ejecución que las peticiones web cotidianas (generación de fichas, consultas de inventario) podría degradar el rendimiento y afectar la experiencia de gerencia y personal de TI.

Decisión: Se adopta una arquitectura basada en un Monolito Modular (para la lógica de negocio y gestión institucional) apoyado por un Microservicio independiente (FastAPI) dedicado exclusivamente a la inferencia del modelo de Machine Learning.

Alternativas evaluadas: Monolito Tradicional (rechazado por cuello de botella en recursos compartidos) y Arquitectura de Microservicios Puros (rechazada por exceso de complejidad infraestructural e incremento innecesario en el tiempo de desarrollo).

Criterios usados: Complejidad de implementación, escalabilidad computacional, facilidad de mantenimiento a largo plazo y tiempo de desarrollo.

Consecuencias positivas: Aislamiento de cargas de trabajo pesadas; permite escalar el servicio de IA de forma independiente si el volumen de telemetría aumenta; mantiene el desarrollo central rápido y cohesionado.

Consecuencias negativas: Requiere configurar y mantener una capa de comunicación asíncrona (ej. Celery + Redis o llamadas API REST internas) entre el monolito y el microservicio.

Riesgos: Posible latencia o desincronización si la comunicación entre el servicio principal y el servicio de IA falla o se satura la red interna.

Fecha y responsables: 29 de mayo de 2026. Equipo de Arquitectura y Desarrollo.