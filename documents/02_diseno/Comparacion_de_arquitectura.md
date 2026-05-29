# Comparacion de arquitectura

Recomiendo firmemente la Alternativa B (Monolito Modular + Microservicio ML).

Para un proyecto que busca transformar la gestión institucional estratégica pasando de registros manuales a un control digital con IA, esta arquitectura ofrece el equilibrio perfecto. Mantener la lógica central de inventario, roles y mantenimientos en Django asegura un desarrollo rápido y robusto. Al mismo tiempo, aislar el modelo predictivo en FastAPI evita que las cargas computacionales pesadas de inferencia bloqueen las consultas operativas del día a día (como generar fichas técnicas o buscar un equipo).

La alternativa A pondría en riesgo el rendimiento del sistema, y la alternativa C excedería el alcance y la capacidad operativa actual, retrasando la entrega de valor.


| Criterio | A) Monolito Tradicional | B) Monolito Modular + Microservicio ML | C) Microservicios Puros |

|---|---|---|---|

| Complejidad | Baja. Todo reside en un solo repositorio y proceso. | Media. Requiere orquestar la comunicación entre Django y FastAPI (ej. vía Celery/Redis). | Alta. Requiere infraestructura compleja, API Gateways y manejo de transacciones distribuidas. |

| Curva de Aprendizaje | Baja. Ideal si se domina el framework base. | Media. Requiere entender la integración de dos frameworks y colas de tareas. | Muy Alta. Exige conocimientos avanzados de DevOps y despliegue continuo. |

| Escalabilidad | Limitada. Las tareas pesadas de ML bloquearían los recursos del sistema de gestión. | Alta. El servicio de ML (FastAPI) puede escalar independientemente si el procesamiento de predicciones (15-40 días) demanda más cómputo. | Muy Alta. Cada componente escala por separado según la demanda. |

| Mantenimiento | Alto a largo plazo (código espagueti si no se aplican buenas prácticas). | Medio/Bajo. Responsabilidades separadas (Gestión Institucional vs. Análisis Predictivo). | Alto. Mayor sobrecarga operativa para mantener múltiples servicios y bases de datos. |

| Costo | Bajo. Un solo servidor es suficiente. | Medio. Posible despliegue en un servidor particionado o dos contenedores ligeros. | Alto. Requiere orquestación (Kubernetes/Docker Swarm) y mayor facturación en nube. |

| Tiempo de Desarrollo | Rápido. | Moderado. El esfuerzo extra en la integración se compensa con la estabilidad del sistema. | Lento. Gran parte del tiempo inicial se gasta en configurar la infraestructura en lugar del código. |