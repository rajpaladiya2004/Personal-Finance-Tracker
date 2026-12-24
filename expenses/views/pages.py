"""Views for information and contact pages."""

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render

from ..forms import ContactMessageForm


@login_required
def help_support(request):
    """Show the help and support page."""
    return render(request, 'expenses/help_support.html')


@login_required
def terms_conditions(request):
    """Show the terms and conditions page."""
    return render(request, 'expenses/terms_conditions.html')


@login_required
def privacy_policy(request):
    """Show the privacy policy page."""
    return render(request, 'expenses/privacy_policy.html')


@login_required
def about_us(request):
    """Show the about page."""
    return render(request, 'expenses/about_us.html')


@login_required
def faq(request):
    """Show frequently asked questions."""
    return render(request, 'expenses/faq.html')


@login_required
def contact_us(request):
    """Accept contact messages from the signed-in user."""
    if request.method == 'POST':
        form = ContactMessageForm(request.POST, user=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, 'Your message has been sent. We will get back to you soon.')
            return redirect('expenses:contact_us')
        messages.error(request, 'Please correct the errors below.')
    else:
        form = ContactMessageForm()
    return render(request, 'expenses/contact_us.html', {'form': form})
