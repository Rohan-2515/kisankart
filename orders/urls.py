from django.urls import path

from . import views

app_name = "orders"
urlpatterns = [
    path("cart/", views.cart_view, name="cart"),
    path("cart/add/<int:listing_id>/", views.cart_add, name="cart_add"),
    path("cart/update/<int:listing_id>/", views.cart_update, name="cart_update"),
    path("checkout/", views.checkout, name="checkout"),
    path("my/", views.my_orders, name="my_orders"),
    path("my/<int:pk>/cancel/", views.cancel_order, name="cancel"),
    path("shop/", views.shop_orders, name="shop_orders"),
    path("shop/<int:pk>/status/", views.update_status, name="update_status"),
]
