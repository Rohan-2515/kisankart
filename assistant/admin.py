from django.contrib import admin

from .models import ChatMessage


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ("created_at", "user", "role", "text")
    list_filter = ("role",)
    search_fields = ("text", "user__username")
    readonly_fields = ("user", "role", "text", "data", "cleared", "created_at")
