# pyrefly: ignore [missing-import]
from django.urls import path 
from .views import login , profile , teacher_dashboard

urlpatterns = [
    path('login/',login, name = 'login'),
    path('profile/',profile, name = 'profile'),
    path('teacher-dashboard/',teacher_dashboard, name = 'teacher-dashboard')
]