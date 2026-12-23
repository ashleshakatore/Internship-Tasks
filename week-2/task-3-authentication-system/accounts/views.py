from django.shortcuts import render
from django.contrib.auth import get_user_model
from django.views.generic import TemplateView
from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from django.views.generic import TemplateView
from .serializers import RegisterSerializer

# Create your views here.
User = get_user_model()


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'register'


class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'login'

    def post(self, request):
        email = str(request.data.get('email', '')).strip().lower()
        password = str(request.data.get('password', ''))
        if not email or not password:
            return Response({'detail': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.filter(email__iexact=email).first()
        # One generic message, so attackers cannot tell which emails exist
        if user is None or not user.is_active or not user.check_password(password):
            return Response({'detail': 'Invalid email or password.'}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {'username': user.username, 'email': user.email},
        })


class LogoutView(APIView):
    """Blacklists the refresh token so it can never be used again."""

    def post(self, request):
        try:
            token = RefreshToken(request.data.get('refresh', ''))
            if str(token.get('user_id')) != str(request.user.pk):
                raise TokenError('Token does not belong to this user.')
            token.blacklist()
        except TokenError:
            return Response({'detail': 'Invalid or expired token.'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'detail': 'Logged out successfully.'}, status=status.HTTP_200_OK)


class ProfileView(APIView):
    """Protected endpoint: needs a valid access token."""

    def get(self, request):
        user = request.user
        return Response({
            'username': user.username,
            'email': user.email,
            'date_joined': user.date_joined,
        })


class PageView(TemplateView):
    pass

