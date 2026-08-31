from django.contrib.auth.models import AbstractUser
from django.db import models

# Create your models here.
class User(AbstractUser):
    class Role(models.TextChoices):
        HEADTEACHER = "HEADTEACHER" , "headteacher"
        TEACHER = "TEACHER", "teacher"
        BURSAR = "BURSAR", "bursar"
        ACADEMIC_OFFICE = "ACADEMIC_OFFICE", "academic_office"

    staff_number = models.CharField(max_length=20, unique=True)
    telephone = models.CharField(max_length=20, blank = True )
    role = models.CharField(max_length=20, choices= Role.choices)

        