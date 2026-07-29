from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .models import BlogViewSet
router = DefaultRouter()
router.register('', BlogViewSet, basename='blog')
urlpatterns = [path('', include(router.urls))]
