-- 1. Tabla de Usuarios (Soporta Autenticación y asignación de Jefaturas)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol ENUM('Administrador', 'Tecnico', 'Practicante') NOT NULL,
    estado BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Tabla de Áreas / Unidades Organizacionales
CREATE TABLE areas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    jefe_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_area_jefe FOREIGN KEY (jefe_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- 3. Tabla de Equipos (Hardware con Features Estáticas para Machine Learning)
CREATE TABLE equipos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    registrado_por INT NOT NULL,
    numero_serie VARCHAR(100) NOT NULL UNIQUE,
    tipo_equipo ENUM('Laptop', 'PC', 'Impresora', 'Servidor', 'Periferico') NOT NULL,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(150) NOT NULL,
    fecha_adquisicion DATE NOT NULL COMMENT 'ML Feature: Permite calcular la edad exacta del componente hardware',
    criticidad ENUM('Baja', 'Media', 'Alta', 'Critica') NOT NULL DEFAULT 'Media' COMMENT 'ML Feature: Priorización del impacto operacional ante una falla',
    estado ENUM('Pendiente_Validacion', 'Activo', 'En_Reparacion', 'En_Almacen', 'De_Baja') NOT NULL DEFAULT 'Pendiente_Validacion',
    dias_prediccion_falla INT NULL COMMENT 'Inyectado por FastAPI: Ventana estimada de falla (15-40 días)',
    requiere_reemplazo BOOLEAN DEFAULT FALSE COMMENT 'Inyectado por FastAPI: Recomendación automática tras fallas continuas',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_equipo_usuario FOREIGN KEY (registrado_por) REFERENCES usuarios(id) ON DELETE RESTRICT
);

-- 4. Tabla de Historial de Asignaciones (Permite rotar áreas y jefes conservando el registro histórico)
CREATE TABLE historial_asignaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipo_id INT NOT NULL,
    area_id INT NOT NULL,
    jefe_id INT NOT NULL COMMENT 'Guarda el ID del jefe a cargo en el periodo de la asignación',
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NULL,
    es_actual BOOLEAN DEFAULT TRUE COMMENT 'Bandera de optimización para conocer la ubicación en tiempo real del activo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_historial_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE CASCADE,
    CONSTRAINT fk_historial_area FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE RESTRICT,
    CONSTRAINT fk_historial_jefe FOREIGN KEY (jefe_id) REFERENCES usuarios(id) ON DELETE RESTRICT,
    INDEX idx_asignacion_actual (equipo_id, es_actual)
);

-- 5. Tabla de Métricas de Rendimiento / Telemetría (Dataset dinámico continuo para alimentar el ML en FastAPI)
CREATE TABLE metricas_telemetria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipo_id INT NOT NULL,
    temperatura_promedio FLOAT NOT NULL COMMENT 'ML Feature: Incrementos anómalos correlacionan con fallas de hardware',
    uso_cpu_pico FLOAT NOT NULL COMMENT 'ML Feature: Estrés acumulado en el procesador',
    conteo_errores_sistema INT NOT NULL DEFAULT 0 COMMENT 'ML Feature: Eventos registrados en el log del sistema operativo',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_telemetria_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE CASCADE,
    INDEX idx_ml_dataset (equipo_id, fecha_registro)
);

-- 6. Tabla de Licencias (Gestión simplificada de software permanente)
CREATE TABLE licencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_software VARCHAR(150) NOT NULL,
    tipo VARCHAR(50) DEFAULT 'Permanente',
    cantidad_total INT NOT NULL CHECK (cantidad_total >= 0),
    cantidad_disponible INT NOT NULL CHECK (cantidad_disponible >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Tabla de Fichas Técnicas (Evaluaciones formales bajo demanda institucional)
CREATE TABLE fichas_tecnicas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipo_id INT NOT NULL,
    evaluador_id INT NOT NULL,
    estado_hardware TEXT NOT NULL,
    estado_software TEXT NOT NULL,
    dictamen ENUM('Baja', 'Reparacion', 'Almacen') NOT NULL,
    fecha_evaluacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_ficha_tecnica_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE CASCADE,
    CONSTRAINT fk_ficha_tecnica_usuario FOREIGN KEY (evaluador_id) REFERENCES usuarios(id) ON DELETE RESTRICT
);

-- 8. Tabla de Fichas de Mantenimiento (Historial Técnico e Indicadores de Confiabilidad para ML)
CREATE TABLE fichas_mantenimiento (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipo_id INT NOT NULL,
    tecnico_id INT NOT NULL,
    tipo_mantenimiento ENUM('Preventivo', 'Correctivo') NOT NULL,
    tiempo_fuera_servicio_min INT NOT NULL DEFAULT 0 COMMENT 'ML Feature: Métrica clave para análisis de confiabilidad (MTTR/MTBF)',
    descripcion_falla TEXT NULL,
    acciones_realizadas TEXT NOT NULL,
    fecha_intervencion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mantenimiento_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE CASCADE,
    CONSTRAINT fk_mantenimiento_tecnico FOREIGN KEY (tecnico_id) REFERENCES usuarios(id) ON DELETE RESTRICT
);