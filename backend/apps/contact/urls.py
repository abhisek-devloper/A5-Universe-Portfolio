from django.urls import path
from .views import ContactSubmitView, ContactListView
urlpatterns = [
    path('', ContactSubmitView.as_view(), name='contact-submit'),
    path('list/', ContactListView.as_view(), name='contact-list'),
]
