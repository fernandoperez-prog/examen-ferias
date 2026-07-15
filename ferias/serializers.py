from rest_framework import serializers
from .models import Feria, Stand


class FeriaSerializer(serializers.ModelSerializer):
    total_stands = serializers.IntegerField(source='stands.count', read_only=True)

    class Meta:
        model = Feria
        fields = '__all__'

    def validate_nombre(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError('El nombre debe tener al menos 3 caracteres.')
        return value.strip()

    def validate(self, data):
        inicio = data.get('fecha_inicio')
        fin = data.get('fecha_fin')
        if inicio and fin and fin < inicio:
            raise serializers.ValidationError(
                {'fecha_fin': 'La fecha de fin no puede ser anterior a la fecha de inicio.'}
            )
        return data


class StandSerializer(serializers.ModelSerializer):
    feria_nombre = serializers.ReadOnlyField(source='feria.nombre')

    class Meta:
        model = Stand
        fields = '__all__'

    def validate_nombre_proyecto(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError('El nombre del proyecto debe tener al menos 3 caracteres.')
        return value.strip()

    def validate_emprendedor(self, value):
        if not value.strip():
            raise serializers.ValidationError('El nombre del emprendedor es obligatorio.')
        return value.strip()