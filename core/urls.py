from django.urls import path

from . import views

app_name = "core"
urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("farmer/", views.farmer_dashboard, name="farmer_dashboard"),
    path("shop/", views.shop_dashboard, name="shop_dashboard"),
    path("panel/", views.admin_dashboard, name="admin_dashboard"),
    path("panel/shops/", views.admin_shops, name="admin_shops"),
    path("panel/shops/<int:pk>/toggle/", views.admin_shop_toggle, name="admin_shop_toggle"),
    path("panel/farmers/", views.admin_farmers, name="admin_farmers"),
    path("panel/products/", views.admin_products, name="admin_products"),
    path("panel/orders/", views.admin_orders, name="admin_orders"),
    path("panel/diseases/", views.admin_diseases, name="admin_diseases"),
]
