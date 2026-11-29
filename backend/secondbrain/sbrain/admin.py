from django.contrib import admin
from .models import Document, ChatMessage


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ('chat_name', 'filename', 'session_id', 'status', 'created_at')
    list_filter = ('status',)
    search_fields = ('filename', 'chat_name', 'session_id')
    readonly_fields = ('created_at', 'updated_at')


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ('session_id', 'role', 'content_preview', 'created_at')
    list_filter = ('role',)
    search_fields = ('session_id', 'content')
    readonly_fields = ('created_at',)

    def content_preview(self, obj):
        return obj.content[:80]
    content_preview.short_description = 'Content'
