from django.urls import path
from .views import (
    EmployeeCreateListAPIView,
    EmployeeDetailAPIView,dashboard
)

urlpatterns = [

    path(
        'api/employees/',
        EmployeeCreateListAPIView.as_view(),
        name='employee-list-create'
    ),

    path(
        'api/employees/<int:pk>/',
        EmployeeDetailAPIView.as_view(),
        name='employee-detail'
    ),
    path('',dashboard,name='dashboard')

]