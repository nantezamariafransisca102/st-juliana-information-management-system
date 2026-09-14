from rest_framework.permissions import BasePermission


class IsTeacher(BasePermission):
    message = "Only teachers can access this resource"
    def has_permission(self, request, view):
        print( "USER:",request.user)
        print( "ROLE:",request.user.role)
        print( "IS AUTHENTICATED:",request.user.is_authenticated)
        return (
            request.user.is_authenticated
            and request.user.role == 'TEACHER'
        )