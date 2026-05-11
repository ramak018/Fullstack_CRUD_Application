from rest_framework import serializers
from .models import Sport
#Authentication
from rest_framework import serializers
from .models import UserRegister, Sport

class SportSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(use_url=True)
    class Meta:
        model = Sport
        fields = '__all__'


#Authentication
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserRegister
        fields = '__all__'