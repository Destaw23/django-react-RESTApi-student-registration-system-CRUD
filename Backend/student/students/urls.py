from django.urls import path
from .views import StudentListCreateView, StudentDetailView, StudentDeleteAllView

urlpatterns = [
    path('students/', StudentListCreateView.as_view(), name='student-list-create'),
    path('students/<int:pk>/', StudentDetailView.as_view(), name='student-detail'),
    path('students/delete-all/', StudentDeleteAllView.as_view(), name='student-delete-all'),
]