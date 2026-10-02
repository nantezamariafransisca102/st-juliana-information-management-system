from django.shortcuts import render
from rest_framework.decorators import api_view , permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
from .permissions import IsTeacher

# Create your views here.
@api_view(['POST'])

def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate (
        username = username,
        password = password
        )

    if user is None :
        return Response({'error':'invalid username or password'},
        status = status.HTTP_401_UNAUTHORIZED)

    token,created = Token.objects.get_or_create(user = user)
    return Response ({
        'token': token.key,
        'user' :{
            'staff_number': user.staff_number,
            'username': user.username,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'role':user.role

        }
       
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    return Response ({
        'message':'you are authenticated',
        'user':{
            'staff_number': request.user.staff_number,
            'username': request.user.username,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name,
            'role':request.user.role

        }
    })

@api_view(['GET'])
@permission_classes([IsTeacher])
def teacher_dashboard(request):
    return Response({
        'message' : 'welcome to your teacher dashboard',
        'user': request.user.username,
        'role': request.user.role
    })
    


