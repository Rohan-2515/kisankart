from django.urls import path

from . import views

app_name = "diagnosis"
urlpatterns = [
    path("", views.finder, name="finder"),
    path("photo/", views.photo_check, name="photo_check"),
    path("photo/<uuid:pk>/", views.photo_result, name="photo_result"),
    path("library/", views.library, name="library"),
    path("d/<slug:slug>/", views.disease_detail, name="disease"),
]
