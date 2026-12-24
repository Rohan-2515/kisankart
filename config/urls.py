from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "KisanKart database"
admin.site.site_title = "KisanKart admin"
admin.site.index_title = "Products, crops, shops and orders"

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("accounts/", include("accounts.urls")),
    path("fertilizers/", include("catalog.urls")),
    path("orders/", include("orders.urls")),
    path("assistant/", include("assistant.urls")),
    path("disease-finder/", include("diagnosis.urls")),
    path("", include("core.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
