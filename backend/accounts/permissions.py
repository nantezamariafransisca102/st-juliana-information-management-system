from rest_framework.permissions import BasePermission


class IsTeacher(BasePermission):
    message = "Only teachers can access this resource"
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'TEACHER'
        )