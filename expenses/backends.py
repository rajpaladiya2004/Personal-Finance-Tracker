"""Authentication by username or email."""

from django.contrib.auth import get_user_model
from django.contrib.auth.backends import ModelBackend

UserModel = get_user_model()


class EmailOrUsernameBackend(ModelBackend):
    def authenticate(self, request, username=None, password=None, **kwargs):
        if username is None or password is None:
            return None

        identifier = str(username).strip()
        user = None

        if identifier:
            user = UserModel.objects.filter(username=identifier).first()

        if user is None:
            users = UserModel.objects.filter(username__iexact=identifier).order_by('id')
            if users.count() == 1:
                user = users.first()
            elif users.count() > 1:
                return None

        if user is None:
            users = UserModel.objects.filter(email__iexact=identifier).order_by('id')
            if users.count() == 1:
                user = users.first()
            elif users.count() > 1:
                return None

        if user is None:
            return None

        if user.check_password(password) and self.user_can_authenticate(user):
            return user

        return None
