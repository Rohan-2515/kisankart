from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Shop, User


@admin.register(User)
class KisanUserAdmin(UserAdmin):
    list_display = ("username", "first_name", "role", "phone", "district", "state", "is_active")
    list_filter = ("role", "state", "is_active")
    search_fields = ("username", "first_name", "phone", "district")
    fieldsets = UserAdmin.fieldsets + (
        ("KisanKart", {"fields": ("role", "phone", "village", "district", "state", "pincode", "land_acres")}),
    )


@admin.register(Shop)
class ShopAdmin(admin.ModelAdmin):
    list_display = ("name", "owner", "licence_no", "district", "state", "is_approved", "created_at")
    list_filter = ("is_approved", "state")
    search_fields = ("name", "licence_no", "district", "owner__username")
    actions = ["approve"]

    @admin.action(description="Approve selected shops")
    def approve(self, request, queryset):
        queryset.update(is_approved=True)
