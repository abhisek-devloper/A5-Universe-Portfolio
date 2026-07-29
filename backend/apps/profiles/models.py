# apps/profiles/models.py
"""Extended developer profile linked to User."""

from django.conf import settings
from django.db import models


class Profile(models.Model):
    class Availability(models.TextChoices):
        AVAILABLE    = 'available',    'Available'
        BUSY         = 'busy',         'Busy'
        OPEN_TO_WORK = 'open_to_work', 'Open to Work'

    user               = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile')
    bio                = models.TextField(blank=True)
    designation        = models.CharField(max_length=200, blank=True)
    avatar             = models.ImageField(upload_to='avatars/', blank=True, null=True)
    resume_url         = models.URLField(blank=True)
    github_url         = models.URLField(blank=True)
    linkedin_url       = models.URLField(blank=True)
    twitter_url        = models.URLField(blank=True)
    youtube_url        = models.URLField(blank=True)
    instagram_url      = models.URLField(blank=True)
    website_url        = models.URLField(blank=True)
    location           = models.CharField(max_length=200, blank=True)
    availability_status = models.CharField(max_length=20, choices=Availability.choices, default=Availability.AVAILABLE)
    years_of_experience = models.PositiveSmallIntegerField(default=0)
    updated_at         = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Profile — {self.user.email}"


class Skill(models.Model):
    class Category(models.TextChoices):
        PROGRAMMING = 'programming', 'Programming Languages'
        BACKEND     = 'backend',     'Backend Development'
        AI_ML       = 'ai_ml',       'AI / Machine Learning'
        MOBILE      = 'mobile',      'Mobile Development'
        TOOLS       = 'tools',       'Tools & DevOps'
        FRONTEND    = 'frontend',    'Frontend'

    name                = models.CharField(max_length=100)
    category            = models.CharField(max_length=30, choices=Category.choices)
    level               = models.PositiveSmallIntegerField(default=50, help_text='0–100')
    years_of_experience = models.PositiveSmallIntegerField(default=1)
    icon_class          = models.CharField(max_length=100, blank=True, help_text='Font Awesome class')
    order               = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['category', 'order', 'name']

    def __str__(self):
        return f"{self.name} ({self.category})"


# ── Serializers ────────────────────────────────────────────────────────────
from rest_framework import serializers


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Skill
        fields = '__all__'


class ProfileSerializer(serializers.ModelSerializer):
    email    = serializers.EmailField(source='user.email', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model  = Profile
        fields = '__all__'
        read_only_fields = ('user',)

    def get_full_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}".strip()


# ── Views ──────────────────────────────────────────────────────────────────
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response


class ProfileDetailView(generics.RetrieveUpdateAPIView):
    """GET/PATCH /api/v1/profiles/me/"""
    serializer_class   = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        profile, _ = Profile.objects.get_or_create(user=self.request.user)
        return profile


class PublicProfileView(generics.RetrieveAPIView):
    """GET /api/v1/profiles/<username>/"""
    serializer_class   = ProfileSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field       = 'user__username'
    queryset           = Profile.objects.select_related('user')


class SkillListView(generics.ListAPIView):
    """GET /api/v1/profiles/skills/"""
    serializer_class   = SkillSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    queryset           = Skill.objects.all()
    filterset_fields   = ['category']


# ── URLs ───────────────────────────────────────────────────────────────────
from django.urls import path

urlpatterns = [
    path('me/',              ProfileDetailView.as_view(),                name='profile-me'),
    path('<str:username>/',  PublicProfileView.as_view(),                name='profile-public'),
    path('skills/',          SkillListView.as_view(),                    name='skill-list'),
]
