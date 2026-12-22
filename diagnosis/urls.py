from django.urls import path

from . import views

app_name = "diagnosis"
urlpatterns = [
    path("", views.finder, name="finder"),
    path("library/", views.library, name="library"),
    path("d/<slug:slug>/", views.disease_detail, name="disease"),
]
