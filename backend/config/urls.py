# config/urls.py
"""A5 Universe — Root URL Configuration"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),

    # API v1
    path('api/v1/auth/',         include('apps.authentication.urls')),
    path('api/v1/profiles/',     include('apps.profiles.urls')),
    path('api/v1/projects/',     include('apps.projects.urls')),
    path('api/v1/blogs/',        include('apps.blogs.urls')),
    path('api/v1/research/',     include('apps.research.urls')),
    path('api/v1/courses/',      include('apps.courses.urls')),
    path('api/v1/community/',    include('apps.community.urls')),
    path('api/v1/notices/',      include('apps.notices.urls')),
    path('api/v1/achievements/', include('apps.achievements.urls')),
    path('api/v1/contact/',      include('apps.contact.urls')),
    path('api/v1/analytics/',    include('apps.analytics.urls')),
    path('api/v1/search/',       include('apps.projects.search_urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
