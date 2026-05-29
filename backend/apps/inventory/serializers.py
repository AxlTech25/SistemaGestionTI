from rest_framework import serializers

from apps.inventory.models import Equipo


class EquipoSerializer(serializers.ModelSerializer):
    registrado_por = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = Equipo
        fields = [
            "id",
            "numero_serie",
            "tipo_equipo",
            "marca",
            "modelo",
            "fecha_adquisicion",
            "criticidad",
            "estado",
            "dias_prediccion_falla",
            "requiere_reemplazo",
            "area_actual",
            "registrado_por",
            "creado_en",
            "actualizado_en",
        ]
        read_only_fields = [
            "id",
            "registrado_por",
            "creado_en",
            "actualizado_en",
        ]

    def validate_estado(self, value):
        request = self.context.get("request")
        if not request:
            return value

        user = request.user
        if value == Equipo.Estado.ACTIVO and not user.can_create_active_equipment:
            raise serializers.ValidationError(
                "Solo administradores y tecnicos pueden crear equipos activos."
            )
        return value

    def create(self, validated_data):
        request = self.context.get("request")
        user = request.user if request else None

        if user and user.role == user.Role.PRACTICANTE:
            validated_data["estado"] = Equipo.Estado.PENDIENTE_VALIDACION

        if user and user.is_authenticated:
            validated_data["registrado_por"] = user

        return super().create(validated_data)
