from django.conf import settings
from django.db import models

from apps.inventory.models import Equipo


class FichaMantenimiento(models.Model):
    class TipoMantenimiento(models.TextChoices):
        PREVENTIVO = "Preventivo", "Preventivo"
        CORRECTIVO = "Correctivo", "Correctivo"

    equipo = models.ForeignKey(
        Equipo,
        on_delete=models.CASCADE,
        related_name="fichas_mantenimiento",
    )
    tipo_mantenimiento = models.CharField(
        max_length=30,
        choices=TipoMantenimiento.choices,
    )
    descripcion = models.TextField()
    diagnostico = models.TextField(blank=True)
    acciones_realizadas = models.TextField(blank=True)
    tecnico_responsable = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="fichas_mantenimiento",
    )
    fecha_mantenimiento = models.DateField()
    creado_en = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-fecha_mantenimiento"]

    def __str__(self):
        return f"{self.equipo.numero_serie} - {self.tipo_mantenimiento}"


class FichaTecnica(models.Model):
    class DictamenTecnico(models.TextChoices):
        BAJA = "Baja", "Baja"
        REPARACION = "Reparacion", "Reparacion"
        ALMACEN = "Almacen", "Almacen"
        REASIGNACION = "Reasignacion", "Reasignacion"

    equipo = models.ForeignKey(
        Equipo,
        on_delete=models.CASCADE,
        related_name="fichas_tecnicas",
    )
    estado_hardware = models.TextField()
    estado_software = models.TextField(blank=True)
    dictamen = models.CharField(max_length=30, choices=DictamenTecnico.choices)
    observaciones = models.TextField(blank=True)
    creado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="fichas_tecnicas",
    )
    creado_en = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-creado_en"]

    def __str__(self):
        return f"Ficha tecnica {self.equipo.numero_serie} - {self.dictamen}"


class Licencia(models.Model):
    class TipoLicencia(models.TextChoices):
        PERMANENTE = "Permanente", "Permanente"
        SUSCRIPCION = "Suscripcion", "Suscripcion"

    nombre_software = models.CharField(max_length=160)
    tipo_licencia = models.CharField(max_length=30, choices=TipoLicencia.choices)
    clave_producto = models.CharField(max_length=255, blank=True)
    cantidad_total = models.PositiveIntegerField(default=1)
    cantidad_disponible = models.PositiveIntegerField(default=1)
    fecha_compra = models.DateField(null=True, blank=True)
    fecha_expiracion = models.DateField(null=True, blank=True)
    equipos_asignados = models.ManyToManyField(
        Equipo,
        related_name="licencias",
        blank=True,
    )
    creado_en = models.DateTimeField(auto_now_add=True)
    actualizado_en = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["nombre_software"]

    def __str__(self):
        return self.nombre_software
