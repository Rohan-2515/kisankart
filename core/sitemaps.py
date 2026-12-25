"""Public pages listed for search engines at /sitemap.xml."""
from django.contrib.sitemaps import Sitemap
from django.urls import reverse

from catalog.models import Product
from diagnosis.models import Disease


class Pages(Sitemap):
    def items(self):
        return ["core:home", "diagnosis:finder", "diagnosis:library", "catalog:list", "core:about"]

    def location(self, name):
        return reverse(name)


class Diseases(Sitemap):
    def items(self):
        return Disease.objects.order_by("pk")

    def location(self, disease):
        return reverse("diagnosis:disease", args=[disease.slug])


class Products(Sitemap):
    def items(self):
        return Product.objects.filter(is_active=True).order_by("pk")


SITEMAPS = {"pages": Pages, "diseases": Diseases, "products": Products}
