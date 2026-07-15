from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from ferias.views import FeriaViewSet, StandViewSet, debug_env

router = DefaultRouter()
router.register('ferias', FeriaViewSet)
router.register('stands', StandViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('debug-env/', debug_env),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)