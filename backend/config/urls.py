from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.inventory.views import EquipoViewSet
from apps.users.auth_views import EmailTokenObtainPairView
from apps.users.views import UserViewSet


router = DefaultRouter()
router.register("equipos", EquipoViewSet, basename="equipo")
router.register("users", UserViewSet, basename="user")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", EmailTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/v1/", include(router.urls)),
]
