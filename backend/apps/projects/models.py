# apps/projects/models.py
"""Projects portfolio models."""

import uuid
from django.db import models
from django.utils.text import slugify


class Category(models.Model):
    name  = models.CharField(max_length=100, unique=True)
    slug  = models.SlugField(unique=True, blank=True)
    color = models.CharField(max_length=7, default='#0072b1', help_text='Hex color')

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Technology(models.Model):
    name      = models.CharField(max_length=100, unique=True)
    icon_url  = models.URLField(blank=True)
    tag_color = models.CharField(max_length=7, default='#e2e8f0')

    class Meta:
        verbose_name_plural = 'Technologies'
        ordering = ['name']

    def __str__(self):
        return self.name


class Project(models.Model):
    class Status(models.TextChoices):
        COMPLETED   = 'completed',   'Completed'
        IN_PROGRESS = 'in_progress', 'In Progress'
        PLANNED     = 'planned',     'Planned'

    id                = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title             = models.CharField(max_length=300)
    slug              = models.SlugField(max_length=350, unique=True, blank=True)
    description       = models.TextField()
    short_description = models.CharField(max_length=500, blank=True)
    category          = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True, related_name='projects')
    technologies      = models.ManyToManyField(Technology, blank=True, related_name='projects')
    thumbnail         = models.ImageField(upload_to='projects/thumbnails/', blank=True, null=True)
    github_url        = models.URLField(blank=True)
    live_url          = models.URLField(blank=True)
    status            = models.CharField(max_length=20, choices=Status.choices, default=Status.COMPLETED)
    is_featured       = models.BooleanField(default=False)
    challenges        = models.TextField(blank=True)
    learnings         = models.TextField(blank=True)
    architecture      = models.TextField(blank=True)
    year              = models.PositiveSmallIntegerField()
    views_count       = models.PositiveIntegerField(default=0)
    order             = models.PositiveSmallIntegerField(default=0)
    created_at        = models.DateTimeField(auto_now_add=True)
    updated_at        = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-year', 'order']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ProjectMedia(models.Model):
    class MediaType(models.TextChoices):
        IMAGE = 'image', 'Image'
        VIDEO = 'video', 'Video'

    project    = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='media')
    media_type = models.CharField(max_length=10, choices=MediaType.choices, default=MediaType.IMAGE)
    file       = models.FileField(upload_to='projects/media/')
    caption    = models.CharField(max_length=200, blank=True)
    order      = models.PositiveSmallIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.project.title} — {self.media_type} #{self.order}"


# ── Serializers ────────────────────────────────────────────────────────────
from rest_framework import serializers


class CategorySerializer(serializers.ModelSerializer):
    project_count = serializers.SerializerMethodField()

    class Meta:
        model  = Category
        fields = ('id', 'name', 'slug', 'color', 'project_count')

    def get_project_count(self, obj):
        return obj.projects.count()


class TechnologySerializer(serializers.ModelSerializer):
    class Meta:
        model  = Technology
        fields = '__all__'


class ProjectMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ProjectMedia
        fields = ('id', 'media_type', 'file', 'caption', 'order')


class ProjectListSerializer(serializers.ModelSerializer):
    category     = CategorySerializer(read_only=True)
    technologies = TechnologySerializer(many=True, read_only=True)
    media_count  = serializers.SerializerMethodField()

    class Meta:
        model  = Project
        fields = ('id', 'title', 'slug', 'short_description', 'thumbnail',
                  'category', 'technologies', 'status', 'is_featured',
                  'github_url', 'live_url', 'year', 'views_count', 'media_count')

    def get_media_count(self, obj):
        return obj.media.count()


class ProjectDetailSerializer(ProjectListSerializer):
    media = ProjectMediaSerializer(many=True, read_only=True)

    class Meta(ProjectListSerializer.Meta):
        fields = ProjectListSerializer.Meta.fields + (
            'description', 'challenges', 'learnings', 'architecture', 'media', 'created_at'
        )


class ProjectWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Project
        fields = '__all__'
        read_only_fields = ('slug', 'views_count', 'created_at', 'updated_at')


# ── Filters ────────────────────────────────────────────────────────────────
from django_filters import rest_framework as filters


class ProjectFilter(filters.FilterSet):
    category    = filters.CharFilter(field_name='category__slug')
    technology  = filters.CharFilter(field_name='technologies__name', lookup_expr='icontains')
    status      = filters.ChoiceFilter(choices=Project.Status.choices)
    year        = filters.NumberFilter()
    year__gte   = filters.NumberFilter(field_name='year', lookup_expr='gte')
    is_featured = filters.BooleanFilter()

    class Meta:
        model  = Project
        fields = ['category', 'technology', 'status', 'year', 'is_featured']


# ── Views ──────────────────────────────────────────────────────────────────
from rest_framework import viewsets, status as http_status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from utils.permissions import IsAdminOrReadOnly


class ProjectViewSet(viewsets.ModelViewSet):
    """
    /api/v1/projects/
    /api/v1/projects/{slug}/
    /api/v1/projects/featured/
    /api/v1/projects/categories/
    """
    queryset           = Project.objects.select_related('category').prefetch_related('technologies', 'media')
    permission_classes = [IsAdminOrReadOnly]
    filterset_class    = ProjectFilter
    search_fields      = ['title', 'description', 'short_description', 'technologies__name']
    ordering_fields    = ['year', 'views_count', 'created_at']
    lookup_field       = 'slug'

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return ProjectWriteSerializer
        if self.action in ('retrieve',):
            return ProjectDetailSerializer
        return ProjectListSerializer

    def retrieve(self, request, *args, **kwargs):
        """Increment view count on detail fetch."""
        instance = self.get_object()
        instance.views_count += 1
        instance.save(update_fields=['views_count'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def featured(self, request):
        qs = self.get_queryset().filter(is_featured=True)[:3]
        serializer = ProjectListSerializer(qs, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def categories(self, request):
        cats = Category.objects.all()
        serializer = CategorySerializer(cats, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post', 'delete'], url_path='media')
    def manage_media(self, request, slug=None):
        project = self.get_object()
        if request.method == 'POST':
            serializer = ProjectMediaSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save(project=project)
            return Response(serializer.data, status=http_status.HTTP_201_CREATED)
        return Response(status=http_status.HTTP_405_METHOD_NOT_ALLOWED)


# ── URLs ───────────────────────────────────────────────────────────────────
from django.urls import path, include
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('', ProjectViewSet, basename='project')

urlpatterns = [
    path('', include(router.urls)),
]
