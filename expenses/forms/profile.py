"""Form for editing user profile details."""

from django import forms

from ..models import UserProfile


class UserProfileForm(forms.ModelForm):
    """Validate the phone number on a user profile."""

    phone_number = forms.CharField(required=True)

    class Meta:
        model = UserProfile
        fields = ['phone_number']
