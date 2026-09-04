from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate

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
    


