# apps/authentication/models.py
"""Custom User model with UUID primary key and role-based access."""

import uuid
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Extended User model for A5 Universe."""

    class Role(models.TextChoices):
        VISITOR    = 'visitor',    'Visitor'
        REGISTERED = 'registered', 'Registered User'
        ADMIN      = 'admin',      'Admin'

    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email       = models.EmailField(unique=True)
    role        = models.CharField(max_length=20, choices=Role.choices, default=Role.REGISTERED)
    is_verified = models.BooleanField(default=False)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name']

    class Meta:
        verbose_name      = 'User'
        verbose_name_plural = 'Users'
        ordering          = ['-created_at']

    def __str__(self):
        return self.email

    @property
    def is_admin_user(self):
        return self.role == self.Role.ADMIN or self.is_staff
