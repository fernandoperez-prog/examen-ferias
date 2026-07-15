from rest_framework import viewsets
from .models import Feria, Stand
from .serializers import FeriaSerializer, StandSerializer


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