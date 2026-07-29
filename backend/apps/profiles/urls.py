from django.urls import path
from .models import ProfileDetailView, PublicProfileView, SkillListView
urlpatterns = [
    path('me/', ProfileDetailView.as_view(), name='profile-me'),
    path('skills/', SkillListView.as_view(), name='skill-list'),
    path('<str:username>/', PublicProfileView.as_view(), name='profile-public'),
]
