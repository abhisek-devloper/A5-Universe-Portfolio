# apps/contact/views.py
"""Contact form — submit and admin list."""

from django.core.mail import send_mail
from django.conf import settings
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import serializers

# ── Serializers ────────────────────────────────────
from apps.research.models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ContactMessage
        fields = ('id', 'name', 'email', 'subject', 'message', 'is_read', 'replied_at', 'created_at')
        read_only_fields = ('id', 'is_read', 'replied_at', 'created_at')


# ── Views ──────────────────────────────────────────
class ContactSubmitView(generics.CreateAPIView):
    """POST /api/v1/contact/"""
    serializer_class   = ContactMessageSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        ip = self.request.META.get('REMOTE_ADDR')
        instance = serializer.save(ip_address=ip)
        # Send notification email to admin
        try:
            send_mail(
                subject=f"[A5 Universe] New Contact: {instance.subject or 'No Subject'}",
                message=(
                    f"From: {instance.name} <{instance.email}>\n"
                    f"Subject: {instance.subject}\n\n"
                    f"Message:\n{instance.message}\n\n"
                    f"Submitted at: {instance.created_at}"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.EMAIL_HOST_USER],
                fail_silently=True,
            )
        except Exception:
            pass  # Don't fail the request if email fails

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {'message': 'Your message has been sent! I will reply within 24 hours.'},
            status=status.HTTP_201_CREATED
        )


class ContactListView(generics.ListAPIView):
    """GET /api/v1/contact/  — Admin only"""
    serializer_class   = ContactMessageSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields   = ['is_read']

    def get_queryset(self):
        if not self.request.user.is_admin_user:
            return ContactMessage.objects.none()
        return ContactMessage.objects.all()


# ── URLs ───────────────────────────────────────────
from django.urls import path

urlpatterns = [
    path('',    ContactSubmitView.as_view(), name='contact-submit'),
    path('list/', ContactListView.as_view(), name='contact-list'),
]
