from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def root_health_check(request):
    return JsonResponse({"status": "ok", "message": "Second Brain API is running"})

urlpatterns = [
    path('', root_health_check),
    path('admin/', admin.site.urls),
    path('api/', include('sbrain.urls')),
]
