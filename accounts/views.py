from django.contrib import messages
from django.contrib.auth import login, views as auth_views
from django.db import transaction
from django.shortcuts import redirect, render
from django.urls import reverse_lazy

from core.decorators import farmer_required
from .forms import (AdminLoginForm, FarmerLoginForm, FarmerProfileForm, FarmerRegistrationForm,
                    ShopForm, ShopkeeperAccountForm, ShopLoginForm)


class RoleLoginView(auth_views.LoginView):
    template_name = "accounts/login.html"
    redirect_authenticated_user = True
    portal = {}

    def get_context_data(self, **kwargs):
        ctx = super().get_context_data(**kwargs)
        ctx["portal"] = self.portal
        return ctx


class FarmerLoginView(RoleLoginView):
    authentication_form = FarmerLoginForm
    portal = {"title": "Farmer login", "who": "farmer", "register": "accounts:register_farmer",
              "blurb": "Find the right fertiliser, compare shop prices and track your orders."}


class ShopLoginView(RoleLoginView):
    authentication_form = ShopLoginForm
    portal = {"title": "Fertilizer shop login", "who": "shop", "register": "accounts:register_shop",
              "blurb": "Manage your stock, prices and farmer orders."}


class AdminLoginView(RoleLoginView):
    authentication_form = AdminLoginForm
    portal = {"title": "Admin login", "who": "admin", "register": None,
              "blurb": "Approve shops and manage products, crops and diseases."}


def register_farmer(request):
    form = FarmerRegistrationForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        login(request, user)
        messages.success(request, f"Welcome to KisanKart, {user.first_name}!")
        return redirect("core:dashboard")
    return render(request, "accounts/register_farmer.html", {"form": form})


def register_shop(request):
    """New shopkeepers create an account and shop together. A signed-in shopkeeper
    without a shop only fills the shop part."""
    has_account = request.user.is_authenticated and request.user.is_shopkeeper
    if has_account and hasattr(request.user, "shop"):
        return redirect("core:dashboard")
    account_form = None if has_account else ShopkeeperAccountForm(request.POST or None, prefix="acc")
    shop_form = ShopForm(request.POST or None, prefix="shop")
    if request.method == "POST" and shop_form.is_valid() and (account_form is None or account_form.is_valid()):
        with transaction.atomic():
            user = request.user if has_account else account_form.save()
            shop = shop_form.save(commit=False)
            shop.owner = user
            shop.save()
        if not has_account:
            login(request, user)
        messages.success(request, "Shop registered. The admin will verify your licence and approve it soon.")
        return redirect("core:dashboard")
    return render(request, "accounts/register_shop.html", {"account_form": account_form, "shop_form": shop_form})


@farmer_required
def profile(request):
    form = FarmerProfileForm(request.POST or None, instance=request.user)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Profile saved.")
        return redirect("accounts:profile")
    return render(request, "accounts/profile.html", {"form": form})


logout_view = auth_views.LogoutView.as_view(next_page=reverse_lazy("core:home"))
