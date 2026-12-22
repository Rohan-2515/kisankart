from django.urls import path

from . import views

app_name = "accounts"
urlpatterns = [
    path("login/farmer/", views.FarmerLoginView.as_view(), name="login_farmer"),
    path("login/shop/", views.ShopLoginView.as_view(), name="login_shop"),
    path("login/admin/", views.AdminLoginView.as_view(), name="login_admin"),
    path("logout/", views.logout_view, name="logout"),
    path("register/farmer/", views.register_farmer, name="register_farmer"),
    path("register/shop/", views.register_shop, name="register_shop"),
    path("profile/", views.profile, name="profile"),
]
