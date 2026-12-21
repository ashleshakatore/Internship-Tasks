from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import Employee
from.serializers import EmployeeSerializer
# Create your views here.
class EmployeeCreateListAPIView(APIView):
    def get(self,request):
        employees=Employee.objects.all()
        serializer=EmployeeSerializer(employees,many=True)
        return Response(serializer.data)

    def post(self,request):
        serializer=EmployeeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response(serializer.data,status=status.HTTP_400_BAD_REQUEST)

    def delete(self,request,pk):
        employees=self.get_object(pk)
        employees.delete()
        return Response({"message:employee deleted successfully"},status=status.HTTP_200_OK)

class EmployeeDetailAPIView(APIView):
    def get_object(self,pk):
        return get_object_or_404(Employee,pk=pk)

    def get(self,request,pk):
        employees=self.get_object(pk)
        serializer=EmployeeSerializer(employees)
        return Response(serializer.data)

    def put(self,request,pk):
        employees=self.get_object(pk)
        serializer=EmployeeSerializer(employees,data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self,request,pk):
        employees=self.get_object(pk)
        employees.delete()
        return Response({"message:employee deleted successfully"},status=status.HTTP_200_OK)

def dashboard(request):
    return render(request,'index.html')
        




