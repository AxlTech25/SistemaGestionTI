Deteccion de ambiguedades y requisitos implicitos


| Tipo | Hallazgo | Riesgo si no se aclara | Pregunta sugerida | Prioridad |

|---|---|---|---|---|

| Ambigüedad | Dataset histórico para Machine Learning: La transición de registros manuales a predicciones digitales requiere una base de entrenamiento. | El modelo FastAPI no tendrá datos para alcanzar el 75% de precisión exigido si partimos "en frío". | ¿Existe un registro histórico estructurado de mantenimientos y diagnósticos previos que podamos usar para el entrenamiento inicial, o el sistema pasará por una fase de recolección en producción primero? | Alta |

| Ambigüedad | Métricas y ventana de predicción: Se exige un 75% de precisión (fase 1). | "Precisión" genérica puede resultar en un modelo inútil operativamente (ej. predice bien, pero avisa 1 hora antes de la falla). | ¿Con cuánta anticipación debe el modelo predecir la falla (ej. 7 días, 30 días)? Además, ¿es preferible tener falsas alarmas o evitar a toda costa que una falla pase desapercibida? | Alta |

| Ambigüedad | Integración con Power BI: Se requiere enviar datos a tableros analíticos para gerencia. | Riesgos de seguridad o impacto en rendimiento si Power BI consulta la base productiva de MySQL directamente. | ¿La conexión con Power BI se hará a través de vistas de solo lectura en la base de datos o expondremos endpoints REST específicos desde Django para este fin? | Media |

| Requisito Implícito | Lógica de la carga masiva en Excel: La migración inicial y actualizaciones se apoyarán en archivos. | Sobreescritura accidental, pérdida de trazabilidad o duplicación de los activos de hardware al subir archivos repetidos. | ¿Cómo debe comportarse el sistema si el Excel contiene números de serie o códigos de inventario que ya existen en la base de datos? ¿Se ignoran, se actualizan o se genera un error? | Media |

| Requisito Implícito | Alertas de caducidad de software: El sistema gestionará licencias y sus asignaciones. | Pérdida de cumplimiento normativo si las licencias expiran sin que los administradores lo noten a tiempo. | ¿El sistema debe disparar notificaciones automáticas (por correo o en el panel) cuando una licencia esté próxima a vencer? Si es así, ¿con qué anticipación? | Media |