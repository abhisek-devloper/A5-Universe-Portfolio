# apps/blogs/models.py
"""Blog platform models — posts, comments, likes, bookmarks."""

import uuid
from django.conf import settings
from django.db import models
from django.utils.text import slugify


class Tag(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Blog(models.Model):
    class Status(models.TextChoices):
        DRAFT     = 'draft',     'Draft'
        PUBLISHED = 'published', 'Published'
        ARCHIVED  = 'archived',  'Archived'

    id            = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title         = models.CharField(max_length=300)
    slug          = models.SlugField(max_length=350, unique=True, blank=True)
    content       = models.TextField()
    excerpt       = models.CharField(max_length=500, blank=True)
    cover_image   = models.ImageField(upload_to='blogs/covers/', blank=True, null=True)
    author        = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='blogs')
    category      = models.ForeignKey('projects.Category', on_delete=models.SET_NULL, null=True, blank=True, related_name='blogs')
    tags          = models.ManyToManyField(Tag, blank=True, related_name='blogs')
    status        = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT)
    is_featured   = models.BooleanField(default=False)
    reading_time  = models.PositiveSmallIntegerField(default=0, help_text='Minutes')
    views_count   = models.PositiveIntegerField(default=0)
    likes_count   = models.PositiveIntegerField(default=0)
    seo_title       = models.CharField(max_length=70, blank=True)
    seo_description = models.CharField(max_length=160, blank=True)
    published_at  = models.DateTimeField(null=True, blank=True)
    created_at    = models.DateTimeField(auto_now_add=True)
    updated_at    = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_at', '-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        # Auto-calculate reading time (avg 200 wpm)
        if self.content:
            words = len(self.content.split())
            self.reading_time = max(1, words // 200)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class BlogLike(models.Model):
    blog    = models.ForeignKey(Blog, on_delete=models.CASCADE, related_name='likes')
    user    = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('blog', 'user')


class BlogBookmark(models.Model):
    blog    = models.ForeignKey(Blog, on_delete=models.CASCADE, related_name='bookmarks')
    user    = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('blog', 'user')


class Comment(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    blog       = models.ForeignKey(Blog, on_delete=models.CASCADE, related_name='comments', null=True, blank=True)
    author     = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    parent     = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies')
    content    = models.TextField()
    is_approved = models.BooleanField(default=True)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f"Comment by {self.author.email} on {self.blog}"


# ── Serializers ────────────────────────────────────────────────────────────
from rest_framework import serializers


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Tag
        fields = ('id', 'name', 'slug')


class CommentSerializer(serializers.ModelSerializer):
    author_name   = serializers.SerializerMethodField()
    author_avatar = serializers.SerializerMethodField()
    replies       = serializers.SerializerMethodField()

    class Meta:
        model  = Comment
        fields = ('id', 'author_name', 'author_avatar', 'content',
                  'parent', 'replies', 'created_at')
        read_only_fields = ('author_name', 'author_avatar', 'replies', 'created_at')

    def get_author_name(self, obj):
        return f"{obj.author.first_name} {obj.author.last_name}".strip() or obj.author.username

    def get_author_avatar(self, obj):
        try:
            return obj.author.profile.avatar.url if obj.author.profile.avatar else None
        except Exception:
            return None

    def get_replies(self, obj):
        if obj.parent is None:
            return CommentSerializer(obj.replies.filter(is_approved=True), many=True).data
        return []


class BlogListSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    tags        = TagSerializer(many=True, read_only=True)
    comment_count = serializers.SerializerMethodField()

    class Meta:
        model  = Blog
        fields = ('id', 'title', 'slug', 'excerpt', 'cover_image', 'author_name',
                  'tags', 'status', 'is_featured', 'reading_time',
                  'views_count', 'likes_count', 'comment_count', 'published_at')

    def get_author_name(self, obj):
        return f"{obj.author.first_name} {obj.author.last_name}".strip()

    def get_comment_count(self, obj):
        return obj.comments.filter(is_approved=True, parent=None).count()


class BlogDetailSerializer(BlogListSerializer):
    class Meta(BlogListSerializer.Meta):
        fields = BlogListSerializer.Meta.fields + ('content', 'seo_title', 'seo_description', 'created_at')


class BlogWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Blog
        exclude = ('slug', 'views_count', 'likes_count', 'reading_time', 'created_at', 'updated_at')


# ── Filters ────────────────────────────────────────────────────────────────
from django_filters import rest_framework as filters


class BlogFilter(filters.FilterSet):
    tag      = filters.CharFilter(field_name='tags__slug')
    category = filters.CharFilter(field_name='category__slug')
    status   = filters.ChoiceFilter(choices=Blog.Status.choices)
    is_featured = filters.BooleanFilter()

    class Meta:
        model  = Blog
        fields = ['tag', 'category', 'status', 'is_featured']


# ── Views ──────────────────────────────────────────────────────────────────
from rest_framework import viewsets, status as http_status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from utils.permissions import IsAdminOrReadOnly


class BlogViewSet(viewsets.ModelViewSet):
    """Full CRUD + like, bookmark, comments endpoints."""
    filterset_class = BlogFilter
    search_fields   = ['title', 'excerpt', 'content', 'tags__name']
    ordering_fields = ['published_at', 'views_count', 'likes_count']
    lookup_field    = 'slug'

    def get_queryset(self):
        qs = Blog.objects.select_related('author', 'category').prefetch_related('tags')
        # Non-admins only see published posts
        if not (self.request.user.is_authenticated and self.request.user.is_admin_user):
            qs = qs.filter(status=Blog.Status.PUBLISHED)
        return qs

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return BlogWriteSerializer
        if self.action == 'retrieve':
            return BlogDetailSerializer
        return BlogListSerializer

    def get_permissions(self):
        if self.action in ('like', 'bookmark', 'comments'):
            return [IsAuthenticated()]
        return [IsAdminOrReadOnly()]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views_count += 1
        instance.save(update_fields=['views_count'])
        return Response(self.get_serializer(instance).data)

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=False, methods=['get'])
    def featured(self, request):
        qs = self.get_queryset().filter(is_featured=True, status=Blog.Status.PUBLISHED)[:3]
        return Response(BlogListSerializer(qs, many=True, context={'request': request}).data)

    @action(detail=True, methods=['post'])
    def like(self, request, slug=None):
        blog = self.get_object()
        like, created = BlogLike.objects.get_or_create(blog=blog, user=request.user)
        if not created:
            like.delete()
            blog.likes_count = max(0, blog.likes_count - 1)
            blog.save(update_fields=['likes_count'])
            return Response({'liked': False, 'likes_count': blog.likes_count})
        blog.likes_count += 1
        blog.save(update_fields=['likes_count'])
        return Response({'liked': True, 'likes_count': blog.likes_count})

    @action(detail=True, methods=['post'])
    def bookmark(self, request, slug=None):
        blog = self.get_object()
        bm, created = BlogBookmark.objects.get_or_create(blog=blog, user=request.user)
        if not created:
            bm.delete()
            return Response({'bookmarked': False})
        return Response({'bookmarked': True})

    @action(detail=True, methods=['get', 'post'])
    def comments(self, request, slug=None):
        blog = self.get_object()
        if request.method == 'GET':
            qs = blog.comments.filter(is_approved=True, parent=None).select_related('author')
            return Response(CommentSerializer(qs, many=True).data)
        # POST
        serializer = CommentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(author=request.user, blog=blog)
        return Response(serializer.data, status=http_status.HTTP_201_CREATED)


# ── URLs ───────────────────────────────────────────────────────────────────
from django.urls import path, include
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('', BlogViewSet, basename='blog')

urlpatterns = [path('', include(router.urls))]
