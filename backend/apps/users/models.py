from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMINISTRADOR = "Administrador", "Administrador"
        TECNICO = "Tecnico", "Tecnico"
        PRACTICANTE = "Practicante", "Practicante"

    role = models.CharField(
        max_length=30,
        choices=Role.choices,
        default=Role.PRACTICANTE,
    )

    @property
    def can_create_active_equipment(self):
        return self.role in {self.Role.ADMINISTRADOR, self.Role.TECNICO}
