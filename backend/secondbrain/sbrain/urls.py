from django.urls import path
from . import views

urlpatterns = [
    path('upload/', views.upload_document, name='upload_document'),
    path('chat/', views.chat, name='chat'),
    path('chat/history/', views.chat_history, name='chat_history'),
    path('documents/', views.get_documents, name='get_documents'),
    path('pipeline/status/', views.pipeline_status, name='pipeline_status'),
]
