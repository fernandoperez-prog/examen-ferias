from rest_framework import viewsets
from .models import Feria, Stand
from .serializers import FeriaSerializer, StandSerializer
import os
from django.http import JsonResponse

class FeriaViewSet(viewsets.ModelViewSet):
    queryset = Feria.objects.all()
    serializer_class = FeriaSerializer


class StandViewSet(viewsets.ModelViewSet):
    """
    Funcionalidad diferenciadora: filtro por estado de participación.
    Ejemplo: /api/stands/?estado_participacion=confirmado
    """
    queryset = Stand.objects.select_related('feria').all()
    serializer_class = StandSerializer
    filterset_fields = ['estado_participacion', 'feria']
    
    import os
from django.http import JsonResponse

def debug_env(request):
    return JsonResponse({
        'DATABASE_URL_existe': bool(os.environ.get('DATABASE_URL')),
        'DATABASE_URL_valor': os.environ.get('DATABASE_URL', 'NO EXISTE')[:30] + '...' if os.environ.get('DATABASE_URL') else 'NO EXISTE',
        'DEBUG': os.environ.get('DEBUG', 'NO EXISTE'),
        'todas_las_vars': sorted([k for k in os.environ.keys() if 'MYSQL' in k or 'DATABASE' in k]),
    })
    
    
def debug_env(request):
    return JsonResponse({
        'DATABASE_URL_existe': bool(os.environ.get('DATABASE_URL')),
        'DATABASE_URL_valor': os.environ.get('DATABASE_URL', 'NO EXISTE')[:30] + '...' if os.environ.get('DATABASE_URL') else 'NO EXISTE',
        'DEBUG': os.environ.get('DEBUG', 'NO EXISTE'),
        'todas_las_vars': sorted([k for k in os.environ.keys() if 'MYSQL' in k or 'DATABASE' in k]),
    })