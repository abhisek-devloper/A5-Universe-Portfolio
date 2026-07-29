# apps/authentication/urls.py
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/',          views.RegisterView.as_view(),              name='auth-register'),
    path('login/',             views.CustomTokenObtainPairView.as_view(), name='auth-login'),
    path('token/refresh/',     TokenRefreshView.as_view(),                name='auth-token-refresh'),
    path('logout/',            views.logout_view,                         name='auth-logout'),
    path('me/',                views.MeView.as_view(),                    name='auth-me'),
    path('password/change/',   views.change_password,                     name='auth-change-password'),
]
