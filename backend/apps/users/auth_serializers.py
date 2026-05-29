from django.contrib.auth import authenticate, get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken


User = get_user_model()


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"

    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["rol"] = user.role
        token["email"] = user.email
        token["nombre"] = user.first_name
        return token

    def validate(self, attrs):
        email = attrs.get("email", "").strip().lower()
        password = attrs.get("password")

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist as exc:
            raise serializers.ValidationError(
                {"detail": "Credenciales invalidas."}
            ) from exc

        authenticated_user = authenticate(
            request=self.context.get("request"),
            username=user.username,
            password=password,
        )

        if authenticated_user is None or not authenticated_user.is_active:
            raise serializers.ValidationError({"detail": "Credenciales invalidas."})

        refresh = RefreshToken.for_user(authenticated_user)
        refresh["rol"] = authenticated_user.role
        refresh["email"] = authenticated_user.email
        refresh["nombre"] = authenticated_user.first_name

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "rol": authenticated_user.role,
            "email": authenticated_user.email,
            "nombre": authenticated_user.first_name,
        }
