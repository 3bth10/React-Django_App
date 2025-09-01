from rest_framework import serializers 
from .models import Profile, Task 

class serializeProfile(serializers.ModelSerializer):
    class Meta: 
        model = Profile 
        fields = '__all__'

class serializeTask(serializers.ModelSerializer):
    class Meta: 
        model = Task
        fields = '__all__'



