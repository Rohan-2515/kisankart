from django.contrib import admin
from django.contrib.sitemaps.views import sitemap
from django.urls import include, path

from core.public import healthz, robots, stored_file
from core.sitemaps import SITEMAPS

admin.site.site_header = "KisanKart database"
admin.site.site_title = "KisanKart admin"
admin.site.index_title = "Products, crops, shops and orders"

urlpatterns = [
    path("healthz", healthz),
    path("robots.txt", robots),
    path("sitemap.xml", sitemap, {"sitemaps": SITEMAPS}, name="sitemap"),
    path("media/<path:name>", stored_file, name="stored_file"),
    path("django-admin/", admin.site.urls),
    path("accounts/", include("accounts.urls")),
    path("fertilizers/", include("catalog.urls")),
    path("orders/", include("orders.urls")),
    path("assistant/", include("assistant.urls")),
    path("disease-finder/", include("diagnosis.urls")),
    path("", include("core.urls")),
]
