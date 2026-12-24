"""Views for landing, registration, and account access."""

from django.contrib import messages
from django.contrib.auth import logout
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render

from ..forms import RegisterForm
from ..models import UserProfile


def home(request):
    """Show the landing page or redirect signed-in users."""
    if request.user.is_authenticated:
        return redirect('expenses:dashboard')
    return render(request, 'expenses/home.html')


def register(request):
    """Create a user account from the registration form."""
    if request.user.is_authenticated:
        return redirect('expenses:dashboard')

    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Account created successfully. Please log in.')
            return redirect('expenses:login')
        messages.error(request, 'Please correct the registration errors below.')
    else:
        form = RegisterForm()
    return render(request, 'expenses/register.html', {'form': form})


@login_required
def delete_account(request):
    """Delete the signed-in user's account."""
    if request.method == 'POST':
        user = request.user
        UserProfile.objects.filter(user=user).delete()
        user.delete()
        logout(request)
        return redirect('expenses:login')

    return render(request, 'expenses/delete_account_confirm.html')
