from django.conf import settings
from django.db import models


class Area(models.Model):
    nombre = models.CharField(max_length=120, unique=True)
    descripcion = models.TextField(blank=True)
    activa = models.BooleanField(default=True)
    creado_en = models.DateTimeField(auto_now_add=True)
    actualizado_en = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["nombre"]

    def __str__(self):
        return self.nombre


class Equipo(models.Model):
    class TipoEquipo(models.TextChoices):
        COMPUTADORA = "Computadora", "Computadora"
        LAPTOP = "Laptop", "Laptop"
        IMPRESORA = "Impresora", "Impresora"
        SERVIDOR = "Servidor", "Servidor"
        PERIFERICO = "Periferico", "Periferico"
        OTRO = "Otro", "Otro"

    class Criticidad(models.TextChoices):
        BAJA = "Baja", "Baja"
        MEDIA = "Media", "Media"
        ALTA = "Alta", "Alta"
        CRITICA = "Critica", "Critica"

    class Estado(models.TextChoices):
        ACTIVO = "Activo", "Activo"
        PENDIENTE_VALIDACION = "Pendiente_Validacion", "Pendiente de validacion"
        EN_MANTENIMIENTO = "En_Mantenimiento", "En mantenimiento"
        BAJA = "Baja", "Baja"
        ALMACEN = "Almacen", "Almacen"

    numero_serie = models.CharField(max_length=120, unique=True)
    tipo_equipo = models.CharField(max_length=40, choices=TipoEquipo.choices)
    marca = models.CharField(max_length=80)
    modelo = models.CharField(max_length=120)
    fecha_adquisicion = models.DateField()
    criticidad = models.CharField(
        max_length=20,
        choices=Criticidad.choices,
        default=Criticidad.MEDIA,
    )
    estado = models.CharField(
        max_length=40,
        choices=Estado.choices,
        default=Estado.PENDIENTE_VALIDACION,
    )
    dias_prediccion_falla = models.PositiveIntegerField(null=True, blank=True)
    requiere_reemplazo = models.BooleanField(default=False)
    area_actual = models.ForeignKey(
        Area,
        on_delete=models.SET_NULL,
        related_name="equipos",
        null=True,
        blank=True,
    )
    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="equipos_registrados",
        null=True,
        blank=True,
    )
    creado_en = models.DateTimeField(auto_now_add=True)
    actualizado_en = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["numero_serie"]
        indexes = [
            models.Index(fields=["estado"]),
            models.Index(fields=["criticidad"]),
            models.Index(fields=["fecha_adquisicion"]),
        ]

    def __str__(self):
        return f"{self.numero_serie} - {self.marca} {self.modelo}"


class HistorialAsignacion(models.Model):
    equipo = models.ForeignKey(
        Equipo,
        on_delete=models.CASCADE,
        related_name="historial_asignaciones",
    )
    area = models.ForeignKey(
        Area,
        on_delete=models.PROTECT,
        related_name="historial_asignaciones",
    )
    usuario_asignado = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="asignaciones_recibidas",
        null=True,
        blank=True,
    )
    fecha_inicio = models.DateField()
    fecha_fin = models.DateField(null=True, blank=True)
    observaciones = models.TextField(blank=True)

    class Meta:
        ordering = ["-fecha_inicio"]

    def __str__(self):
        return f"{self.equipo.numero_serie} asignado a {self.area.nombre}"


class MetricasTelemetria(models.Model):
    equipo = models.ForeignKey(
        Equipo,
        on_delete=models.CASCADE,
        related_name="metricas_telemetria",
    )
    fecha_registro = models.DateTimeField(auto_now_add=True)
    uso_cpu_porcentaje = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True,
    )
    uso_memoria_porcentaje = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True,
    )
    temperatura_celsius = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True,
    )
    horas_uso_acumuladas = models.PositiveIntegerField(null=True, blank=True)

    class Meta:
        ordering = ["-fecha_registro"]
        indexes = [
            models.Index(fields=["fecha_registro"]),
        ]
