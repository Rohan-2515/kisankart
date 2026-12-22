from functools import wraps

from django.contrib import messages
from django.contrib.auth.views import redirect_to_login
from django.shortcuts import redirect


def role_required(role, login_url):
    """Allow only signed-in users with the given role ("farmer", "shopkeeper" or "admin")."""
    def decorator(view):
        @wraps(view)
        def wrapper(request, *args, **kwargs):
            user = request.user
            if not user.is_authenticated:
                return redirect_to_login(request.get_full_path(), login_url)
            allowed = user.is_site_admin if role == "admin" else user.role == role
            if not allowed:
                messages.error(request, "That page is not available for your account.")
                return redirect("core:dashboard")
            if role == "shopkeeper" and not hasattr(user, "shop"):
                return redirect("accounts:register_shop")
            return view(request, *args, **kwargs)
        return wrapper
    return decorator


farmer_required = role_required("farmer", "accounts:login_farmer")
shopkeeper_required = role_required("shopkeeper", "accounts:login_shop")
admin_required = role_required("admin", "accounts:login_admin")
