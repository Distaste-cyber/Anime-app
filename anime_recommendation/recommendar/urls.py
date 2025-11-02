from rest_framework.routers import DefaultRouter
from .views import FavouriteAnimeViewSet, WatchedAnimeViewSet,SignupView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from django.urls import path, include


router = DefaultRouter()
router.register(r'favourite', FavouriteAnimeViewSet, basename="favourite")
router.register(r'watched', WatchedAnimeViewSet, basename="watched")

urlpatterns = [
    path("auth/signup/", SignupView.as_view(), name="sign_up"),
    path("auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("", include(router.urls)),
    ]