from django.contrib import admin
from django.utils.html import format_html

from .models import Brand, Category, Listing, Product


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ("name", "manufacturer", "website")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "order")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("thumb", "name", "brand", "category", "grade", "pack_size", "mrp", "is_active")
    list_display_links = ("thumb", "name")
    list_filter = ("brand", "category", "is_active")
    search_fields = ("name", "grade", "composition")
    prepopulated_fields = {"slug": ("name",)}

    @admin.display(description="")
    def thumb(self, obj):
        if obj.photo:
            return format_html('<img src="{}" referrerpolicy="no-referrer" style="height:40px">', obj.photo)
        return ""


@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    list_display = ("product", "shop", "price", "stock", "updated_at")
    list_filter = ("shop",)
    search_fields = ("product__name", "shop__name")
