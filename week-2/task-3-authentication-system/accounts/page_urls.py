from django.urls import path
from django.views.generic import RedirectView

from .views import PageView

urlpatterns = [
    path('', RedirectView.as_view(url='/login/')),
    path('register/', PageView.as_view(template_name='accounts/register.html')),
    path('login/', PageView.as_view(template_name='accounts/login.html')),
    path('dashboard/', PageView.as_view(template_name='accounts/dashboard.html')),
]