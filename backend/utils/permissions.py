# utils/permissions.py
"""Shared DRF permissions for A5 Universe."""

from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrReadOnly(BasePermission):
    """
    Read access to everyone.
    Write access only to admin users (role='admin' OR is_staff=True).
    """
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return (
            request.user.is_authenticated and
            (request.user.is_staff or getattr(request.user, 'role', '') == 'admin')
        )


class IsOwnerOrAdmin(BasePermission):
    """Object-level: owner or admin can write, everyone can read."""

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        if not user.is_authenticated:
            return False
        if user.is_staff or getattr(user, 'role', '') == 'admin':
            return True
        # Check for common author/user/owner fields
        for field in ('author', 'user', 'owner', 'created_by'):
            if hasattr(obj, field) and getattr(obj, field) == user:
                return True
        return False


class IsAdminUser(BasePermission):
    """Full access only for admin users."""
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated and
            (request.user.is_staff or getattr(request.user, 'role', '') == 'admin')
        )
