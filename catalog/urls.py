from django.urls import path

from . import views

app_name = "catalog"
urlpatterns = [
    path("", views.product_list, name="list"),
    path("p/<slug:slug>/", views.product_detail, name="detail"),
    path("shop/stock/", views.my_listings, name="my_listings"),
    path("shop/stock/add/", views.listing_edit, name="listing_add"),
    path("shop/stock/<int:pk>/", views.listing_edit, name="listing_edit"),
    path("shop/stock/<int:pk>/delete/", views.listing_delete, name="listing_delete"),
]
