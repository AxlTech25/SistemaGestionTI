from rest_framework import permissions, status, viewsets
from rest_framework.views import exception_handler
from rest_framework.response import Response

from apps.inventory.models import Equipo
from apps.inventory.serializers import EquipoSerializer


class CanManageEquipos(permissions.BasePermission):
    creation_roles = {"Administrador", "Tecnico", "Practicante"}
    management_roles = {"Administrador", "Tecnico"}

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False

        if view.action in {"list", "retrieve"}:
            return True

        if view.action == "create":
            return user.role in self.creation_roles

        return user.role in self.management_roles


def standard_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None:
        return response

    return Response(
        {
            "success": False,
            "message": "No fue posible procesar la solicitud.",
            "errors": response.data,
        },
        status=response.status_code,
    )


class EquipoViewSet(viewsets.ModelViewSet):
    queryset = Equipo.objects.select_related("area_actual", "registrado_por")
    serializer_class = EquipoSerializer
    permission_classes = [CanManageEquipos]
    search_fields = ["numero_serie", "marca", "modelo"]
    ordering_fields = ["numero_serie", "fecha_adquisicion", "criticidad", "estado"]
    ordering = ["numero_serie"]

    def get_queryset(self):
        queryset = super().get_queryset()
        filters = {}
        for field in ["estado", "criticidad", "tipo_equipo", "area_actual"]:
            value = self.request.query_params.get(field)
            if value:
                filters[field] = value

        if filters:
            queryset = queryset.filter(**filters)

        return queryset

    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Equipos consultados correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def retrieve(self, request, *args, **kwargs):
        response = super().retrieve(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Equipo consultado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {
                "success": True,
                "message": "Equipo creado correctamente.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
            headers=headers,
        )

    def update(self, request, *args, **kwargs):
        response = super().update(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Equipo actualizado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def partial_update(self, request, *args, **kwargs):
        response = super().partial_update(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Equipo actualizado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def destroy(self, request, *args, **kwargs):
        super().destroy(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Equipo eliminado correctamente.",
                "data": None,
            },
            status=status.HTTP_200_OK,
        )
