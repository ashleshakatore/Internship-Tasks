from django.db import models
from django.contrib.auth.models import AbstractUser
# Create your models here.




class User(AbstractUser):
    """Django's user (hashed password built in) with a unique email."""
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.username