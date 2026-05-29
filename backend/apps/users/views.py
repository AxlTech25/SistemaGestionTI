from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.users.serializers import UserListSerializer, UserSerializer
from apps.users.models import User


class IsAdministrador(permissions.BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.role == User.Role.ADMINISTRADOR
        )


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.order_by("first_name", "email")
    permission_classes = [IsAdministrador]
    search_fields = ["first_name", "email"]
    ordering_fields = ["first_name", "email", "role", "is_active", "date_joined"]
    ordering = ["first_name", "email"]

    def get_serializer_class(self):
        if self.action in {"list", "retrieve", "me"}:
            return UserListSerializer

        return UserSerializer

    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Usuarios consultados correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def retrieve(self, request, *args, **kwargs):
        response = super().retrieve(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Usuario consultado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        data = UserListSerializer(serializer.instance).data

        return Response(
            {
                "success": True,
                "message": "Usuario creado correctamente.",
                "data": data,
            },
            status=status.HTTP_201_CREATED,
            headers=headers,
        )

    def update(self, request, *args, **kwargs):
        response = super().update(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Usuario actualizado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def partial_update(self, request, *args, **kwargs):
        response = super().partial_update(request, *args, **kwargs)
        return Response(
            {
                "success": True,
                "message": "Usuario actualizado correctamente.",
                "data": response.data,
            },
            status=response.status_code,
        )

    def destroy(self, request, *args, **kwargs):
        user = self.get_object()
        user.is_active = False
        user.save(update_fields=["is_active"])

        return Response(
            {
                "success": True,
                "message": "Usuario desactivado correctamente.",
                "data": UserListSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )

    @action(
        detail=False,
        methods=["get"],
        permission_classes=[permissions.IsAuthenticated],
    )
    def me(self, request):
        return Response(
            {
                "success": True,
                "message": "Sesion consultada correctamente.",
                "data": UserListSerializer(request.user).data,
            }
        )
