from django.db import models


class Feria(models.Model):
    nombre = models.CharField(max_length=100)
    lugar = models.CharField(max_length=150)
    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()
    afiche = models.ImageField(upload_to='ferias/', null=True, blank=True)

    class Meta:
        verbose_name = 'Feria'
        verbose_name_plural = 'Ferias'
        ordering = ['-fecha_inicio']

    def __str__(self):
        return self.nombre


class Stand(models.Model):
    ESTADOS = [
        ('pendiente', 'Pendiente'),
        ('confirmado', 'Confirmado'),
        ('cancelado', 'Cancelado'),
    ]

    feria = models.ForeignKey(Feria, on_delete=models.CASCADE, related_name='stands')
    nombre_proyecto = models.CharField(max_length=120)
    emprendedor = models.CharField(max_length=100)
    estado_participacion = models.CharField(max_length=20, choices=ESTADOS, default='pendiente')
    imagen_proyecto = models.ImageField(upload_to='stands/')

    class Meta:
        verbose_name = 'Stand'
        verbose_name_plural = 'Stands'
        ordering = ['nombre_proyecto']

    def __str__(self):
        return f'{self.nombre_proyecto} ({self.feria.nombre})'