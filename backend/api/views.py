from django.shortcuts import render , redirect
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Profile, Task
from .sers import serializeProfile, serializeTask 

@api_view(['GET'])
def ProfileList(request):
    profiles = Profile.objects.all()
    serializer = serializeProfile(profiles, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def task(request, pk):
    task = Task.objects.get(id=pk)
    serializer = serializeTask(task, many=False)
    return Response(serializer.data)

@api_view(['GET'])
def tasks(request):
    tasks = Task.objects.all().order_by('-date')
    serializer = serializeTask(tasks, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def create(request):
    if request.method == 'POST':
        serializer = serializeTask(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)
    
@api_view(['DELETE' , 'PUT'])
def delaing(request , id):
    if request.method == 'DELETE':
        task = Task.objects.get(id=id)
        if task :
            task.delete()
            return Response("Deleted Successfully")
    if request.method == 'PUT':
        task = Task.objects.get(id=id)
        serializer = serializeTask(instance=task, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
