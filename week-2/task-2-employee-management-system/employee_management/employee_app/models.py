from django.db import models
from django.core.validators import MinValueValidator

# Create your models here.
class Employee(models.Model):
    name=models.CharField(max_length=100,verbose_name="Name")
    department=models.CharField(max_length=100,verbose_name="Department")
    role=models.CharField(max_length=100,verbose_name="Role")
    salary=models.DecimalField(max_digits=10,decimal_places=2,validators=[MinValueValidator(0)],verbose_name="Salary")
    join_date=models.DateField()

    def __str__(self):
        return self.name