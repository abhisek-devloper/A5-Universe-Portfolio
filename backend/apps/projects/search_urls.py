# apps/projects/search_urls.py + analytics views
"""
Global search across Projects, Blogs, Research, Courses, Community.
Analytics overview for admin dashboard.
"""

# ── Search ─────────────────────────────────────────────────────────────────
from django.db.models import Q
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.urls import path


@api_view(['GET'])
@permission_classes([AllowAny])
def global_search(request):
    """
    GET /api/v1/search/?q=query
    Returns: { projects, blogs, research, courses, community }
    """
    q = request.query_params.get('q', '').strip()
    if not q or len(q) < 2:
        return Response({'error': 'Query must be at least 2 characters.'}, status=400)

    from apps.projects.models import Project
    from apps.blogs.models import Blog
    from apps.research.models import Research, Course, CommunityPost

    results = {}

    # Projects
    projects = Project.objects.filter(
        Q(title__icontains=q) | Q(description__icontains=q) | Q(technologies__name__icontains=q)
    ).distinct()[:5]
    results['projects'] = [
        {'id': str(p.id), 'title': p.title, 'slug': p.slug, 'type': 'project',
         'short_description': p.short_description, 'thumbnail': p.thumbnail.url if p.thumbnail else None}
        for p in projects
    ]

    # Blogs
    blogs = Blog.objects.filter(
        status=Blog.Status.PUBLISHED
    ).filter(
        Q(title__icontains=q) | Q(excerpt__icontains=q) | Q(tags__name__icontains=q)
    ).distinct()[:5]
    results['blogs'] = [
        {'id': str(b.id), 'title': b.title, 'slug': b.slug, 'type': 'blog',
         'excerpt': b.excerpt, 'reading_time': b.reading_time}
        for b in blogs
    ]

    # Research
    research = Research.objects.filter(
        Q(title__icontains=q) | Q(abstract__icontains=q) | Q(tags__name__icontains=q)
    ).distinct()[:3]
    results['research'] = [
        {'id': str(r.id), 'title': r.title, 'slug': r.slug, 'type': 'research',
         'abstract': r.abstract[:150], 'research_type': r.type}
        for r in research
    ]

    # Courses
    courses = Course.objects.filter(
        Q(title__icontains=q) | Q(provider__icontains=q) | Q(skills_learned__icontains=q)
    )[:3]
    results['courses'] = [
        {'id': str(c.id), 'title': c.title, 'provider': c.provider, 'type': 'course'}
        for c in courses
    ]

    # Community
    community = CommunityPost.objects.filter(
        is_active=True
    ).filter(
        Q(title__icontains=q) | Q(content__icontains=q)
    ).distinct()[:3]
    results['community'] = [
        {'id': str(p.id), 'title': p.title, 'post_type': p.type, 'type': 'community'}
        for p in community
    ]

    results['query']       = q
    results['total_count'] = sum(len(v) for v in results.values() if isinstance(v, list))
    return Response(results)


urlpatterns = [
    path('', global_search, name='global-search'),
]


# ══════════════════════════════════════════════════
#  ANALYTICS
# ══════════════════════════════════════════════════
# apps/analytics/views.py content (placed here for convenience)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def analytics_overview(request):
    """GET /api/v1/analytics/overview/  — Admin only"""
    if not request.user.is_admin_user:
        return Response({'error': 'Forbidden.'}, status=403)

    from apps.projects.models import Project
    from apps.blogs.models import Blog
    from apps.research.models import Research, CommunityPost, ContactMessage
    from django.contrib.auth import get_user_model
    User = get_user_model()

    return Response({
        'totals': {
            'users':       User.objects.count(),
            'projects':    Project.objects.count(),
            'blogs':       Blog.objects.filter(status=Blog.Status.PUBLISHED).count(),
            'research':    Research.objects.count(),
            'community':   CommunityPost.objects.count(),
            'messages':    ContactMessage.objects.count(),
            'unread_messages': ContactMessage.objects.filter(is_read=False).count(),
        }
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def popular_content(request):
    """GET /api/v1/analytics/popular/  — Admin only"""
    if not request.user.is_admin_user:
        return Response({'error': 'Forbidden.'}, status=403)

    from apps.projects.models import Project
    from apps.blogs.models import Blog

    top_projects = Project.objects.order_by('-views_count')[:5].values('title', 'slug', 'views_count')
    top_blogs    = Blog.objects.filter(status=Blog.Status.PUBLISHED).order_by('-views_count')[:5].values('title', 'slug', 'views_count', 'likes_count')

    return Response({
        'top_projects': list(top_projects),
        'top_blogs':    list(top_blogs),
    })
