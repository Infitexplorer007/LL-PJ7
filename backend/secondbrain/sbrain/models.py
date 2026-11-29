from django.db import models


class Document(models.Model):
    STATUS_CHOICES = [
        ('processing', 'Processing'),
        ('chunking', 'Chunking'),
        ('embedding', 'Embedding'),
        ('indexing', 'Indexing'),
        ('ready', 'Ready'),
        ('error', 'Error'),
    ]

    filename = models.CharField(max_length=255)
    chat_name = models.CharField(max_length=255, default='Untitled')
    session_id = models.CharField(max_length=255)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='processing')
    error_message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.chat_name} — {self.filename} [{self.status}]"

    class Meta:
        ordering = ['-created_at']


class ChatMessage(models.Model):
    ROLE_CHOICES = [
        ('user', 'User'),
        ('ai', 'AI'),
    ]

    session_id = models.CharField(max_length=255, db_index=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"[{self.session_id}] {self.role}: {self.content[:60]}"

    class Meta:
        ordering = ['created_at']
