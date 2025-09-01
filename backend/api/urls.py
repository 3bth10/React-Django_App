from django.contrib import admin
from rest_framework import views
from django.urls import path , include 
from .models import Profile, Task
from .views import delaing, tasks, create,  ProfileList , task 

urlpatterns = [
    path('', ProfileList),
    path('tasks/', tasks , name='tasks'),
    path('tasks/<int:pk>/', task),
    path('delete/<int:id>/', delaing),
    path('update/<int:id>/', delaing),
    path('createtask/', create),

]
