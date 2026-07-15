from django.contrib import admin
from .models import Feria, Stand


@admin.register(Feria)
class FeriaAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'lugar', 'fecha_inicio', 'fecha_fin')
    search_fields = ('nombre', 'lugar')


@admin.register(Stand)
class StandAdmin(admin.ModelAdmin):
    list_display = ('nombre_proyecto', 'emprendedor', 'feria', 'estado_participacion')
    list_filter = ('estado_participacion', 'feria')
    search_fields = ('nombre_proyecto', 'emprendedor')