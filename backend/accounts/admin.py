from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


# Register your models here.
@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("School info",{"fields": ("staff_number", "telephone", "role")}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("School info",{"fields": ("staff_number", "telephone", "role")}),
    )
    list_display = ("username", "staff_number","role", "is_staff",)
