# apps/research/models.py
"""Research publications, courses, community, notices, achievements, contact, analytics."""

import uuid
from django.conf import settings
from django.db import models
from django.utils.text import slugify


# ══════════════════════════════════════════════════
#  RESEARCH
# ══════════════════════════════════════════════════
class Research(models.Model):
    class ResearchType(models.TextChoices):
        PAPER      = 'paper',      'Research Paper'
        EXPERIMENT = 'experiment', 'Experiment'
        CASE_STUDY = 'case_study', 'Case Study'
        WHITEPAPER = 'whitepaper', 'Whitepaper'

    class ResearchStatus(models.TextChoices):
        ONGOING   = 'ongoing',   'Ongoing'
        COMPLETED = 'completed', 'Completed'
        PUBLISHED = 'published', 'Published'

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title       = models.CharField(max_length=300)
    slug        = models.SlugField(max_length=350, unique=True, blank=True)
    abstract    = models.TextField()
    objectives  = models.TextField(blank=True)
    methodology = models.TextField(blank=True)
    results     = models.TextField(blank=True)
    references  = models.TextField(blank=True)
    pdf_url     = models.URLField(blank=True)
    doi_link    = models.URLField(blank=True)
    type        = models.CharField(max_length=20, choices=ResearchType.choices)
    status      = models.CharField(max_length=20, choices=ResearchStatus.choices, default=ResearchStatus.ONGOING)
    tags        = models.ManyToManyField('blogs.Tag', blank=True, related_name='research')
    is_featured = models.BooleanField(default=False)
    published_at = models.DateField(null=True, blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = 'Research'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


# ══════════════════════════════════════════════════
#  COURSES
# ══════════════════════════════════════════════════
class Course(models.Model):
    class CompletionStatus(models.TextChoices):
        COMPLETED   = 'completed',   'Completed'
        IN_PROGRESS = 'in_progress', 'In Progress'
        PLANNED     = 'planned',     'Planned'

    id               = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title            = models.CharField(max_length=300)
    provider         = models.CharField(max_length=200)
    platform_url     = models.URLField(blank=True)
    thumbnail        = models.ImageField(upload_to='courses/', blank=True, null=True)
    duration         = models.CharField(max_length=100, blank=True, help_text='e.g. 20 hours')
    completion_status = models.CharField(max_length=20, choices=CompletionStatus.choices, default=CompletionStatus.COMPLETED)
    certificate_url  = models.URLField(blank=True)
    skills_learned   = models.TextField(blank=True)
    completed_at     = models.DateField(null=True, blank=True)
    order            = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', '-completed_at']

    def __str__(self):
        return f"{self.title} — {self.provider}"


# ══════════════════════════════════════════════════
#  COMMUNITY
# ══════════════════════════════════════════════════
class CommunityPost(models.Model):
    class PostType(models.TextChoices):
        DISCUSSION   = 'discussion',   'Discussion'
        QA           = 'qa',           'Q&A'
        ANNOUNCEMENT = 'announcement', 'Announcement'
        EVENT        = 'event',        'Event'

    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title      = models.CharField(max_length=300)
    content    = models.TextField()
    type       = models.CharField(max_length=20, choices=PostType.choices, default=PostType.DISCUSSION)
    author     = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='community_posts')
    tags       = models.ManyToManyField('blogs.Tag', blank=True, related_name='community_posts')
    likes_count = models.PositiveIntegerField(default=0)
    is_pinned  = models.BooleanField(default=False)
    is_active  = models.BooleanField(default=True)
    # Event fields
    event_date     = models.DateTimeField(null=True, blank=True)
    event_location = models.CharField(max_length=300, blank=True)
    event_url      = models.URLField(blank=True)
    created_at     = models.DateTimeField(auto_now_add=True)
    updated_at     = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_pinned', '-created_at']

    def __str__(self):
        return self.title


class CommunityComment(models.Model):
    post       = models.ForeignKey(CommunityPost, on_delete=models.CASCADE, related_name='comments')
    author     = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    parent     = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies')
    content    = models.TextField()
    is_approved = models.BooleanField(default=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']


class CommunityLike(models.Model):
    post    = models.ForeignKey(CommunityPost, on_delete=models.CASCADE, related_name='likes')
    user    = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('post', 'user')


# ══════════════════════════════════════════════════
#  NOTICES
# ══════════════════════════════════════════════════
class Notice(models.Model):
    class NoticeType(models.TextChoices):
        INFO    = 'info',    'Info'
        WARNING = 'warning', 'Warning'
        SUCCESS = 'success', 'Success'
        UPDATE  = 'update',  'Update'

    id           = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title        = models.CharField(max_length=300)
    content      = models.TextField()
    type         = models.CharField(max_length=20, choices=NoticeType.choices, default=NoticeType.INFO)
    is_active    = models.BooleanField(default=True)
    published_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    expires_at   = models.DateTimeField(null=True, blank=True)
    created_at   = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


# ══════════════════════════════════════════════════
#  ACHIEVEMENTS
# ══════════════════════════════════════════════════
class Achievement(models.Model):
    class AchievementType(models.TextChoices):
        AWARD       = 'award',       'Award'
        CERTIFICATION = 'certification', 'Certification'
        HACKATHON   = 'hackathon',   'Hackathon'
        SCHOLARSHIP = 'scholarship', 'Scholarship'
        OTHER       = 'other',       'Other'

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title       = models.CharField(max_length=300)
    type        = models.CharField(max_length=20, choices=AchievementType.choices)
    description = models.TextField()
    issuer      = models.CharField(max_length=200, blank=True)
    proof_url   = models.URLField(blank=True)
    image       = models.ImageField(upload_to='achievements/', blank=True, null=True)
    date        = models.DateField()
    is_featured = models.BooleanField(default=False)
    order       = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['-date', 'order']

    def __str__(self):
        return self.title


# ══════════════════════════════════════════════════
#  TESTIMONIALS
# ══════════════════════════════════════════════════
class Testimonial(models.Model):
    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name        = models.CharField(max_length=200)
    designation = models.CharField(max_length=200)
    company     = models.CharField(max_length=200, blank=True)
    content     = models.TextField()
    avatar_url  = models.URLField(blank=True)
    rating      = models.PositiveSmallIntegerField(default=5)
    is_featured = models.BooleanField(default=True)
    order       = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', '-is_featured']

    def __str__(self):
        return f"{self.name} — {self.company}"


# ══════════════════════════════════════════════════
#  CONTACT
# ══════════════════════════════════════════════════
class ContactMessage(models.Model):
    id         = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name       = models.CharField(max_length=200)
    email      = models.EmailField()
    subject    = models.CharField(max_length=300, blank=True)
    message    = models.TextField()
    is_read    = models.BooleanField(default=False)
    replied_at = models.DateTimeField(null=True, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} — {self.subject[:40]}"


# ══════════════════════════════════════════════════
#  ANALYTICS
# ══════════════════════════════════════════════════
class PageView(models.Model):
    path          = models.CharField(max_length=500)
    views_count   = models.PositiveIntegerField(default=0)
    unique_visitors = models.PositiveIntegerField(default=0)
    date          = models.DateField()

    class Meta:
        unique_together = ('path', 'date')
        ordering = ['-date', '-views_count']

    def __str__(self):
        return f"{self.path} — {self.date}"
