from django.contrib import messages
from django.core.paginator import Paginator
from django.db.models import Count, Min, Q
from django.shortcuts import get_object_or_404, redirect, render

from core.decorators import shopkeeper_required
from .forms import ListingForm
from .models import Brand, Category, Listing, Product


def product_list(request):
    products = (Product.objects.filter(is_active=True).select_related("brand", "category")
                .annotate(best_price=Min("listings__price", filter=Q(listings__shop__is_approved=True, listings__stock__gt=0)),
                          shop_count=Count("listings", filter=Q(listings__shop__is_approved=True, listings__stock__gt=0))))
    q = request.GET.get("q", "").strip()
    cat = request.GET.get("category", "")
    brand = request.GET.get("brand", "")
    crop = request.GET.get("crop", "").strip()
    sort = request.GET.get("sort", "")
    if q:
        products = products.filter(Q(name__icontains=q) | Q(brand__name__icontains=q) | Q(grade__icontains=q)
                                   | Q(composition__icontains=q) | Q(description__icontains=q))
    if cat:
        products = products.filter(category__slug=cat)
    if brand:
        products = products.filter(brand__slug=brand)
    if crop:
        products = products.filter(suitable_crops__icontains=crop)
    if request.GET.get("in_stock"):
        products = products.filter(shop_count__gt=0)
    if sort == "price":
        products = products.order_by("best_price", "name")
    elif sort == "name":
        products = products.order_by("name")
    else:
        products = products.order_by("brand__name", "category__order", "name")
    page = Paginator(products, 24).get_page(request.GET.get("page"))
    params = request.GET.copy()
    params.pop("page", None)
    return render(request, "catalog/list.html", {
        "page": page, "categories": Category.objects.all(), "brands": Brand.objects.all(),
        "total": products.count(), "querystring": params.urlencode(),
    })


def product_detail(request, slug):
    product = get_object_or_404(Product.objects.select_related("brand", "category"), slug=slug, is_active=True)
    listings = product.listings.filter(shop__is_approved=True).select_related("shop").order_by("price")
    treats = product.recommendations.select_related("disease__crop")
    related = (Product.objects.filter(category=product.category, is_active=True)
               .exclude(pk=product.pk).select_related("brand")[:4])
    return render(request, "catalog/detail.html", {
        "product": product, "listings": listings, "treats": treats, "related": related,
    })


@shopkeeper_required
def my_listings(request):
    shop = request.user.shop
    listings = shop.listings.select_related("product__brand", "product__category").order_by("product__name")
    return render(request, "catalog/my_listings.html", {"shop": shop, "listings": listings})


@shopkeeper_required
def listing_edit(request, pk=None):
    shop = request.user.shop
    listing = get_object_or_404(Listing, pk=pk, shop=shop) if pk else None
    initial = {}
    if not listing and request.GET.get("product"):
        initial["product"] = request.GET["product"]
    form = ListingForm(request.POST or None, instance=listing, shop=shop, initial=initial)
    if request.method == "POST" and form.is_valid():
        obj = form.save(commit=False)
        obj.shop = shop
        obj.save()
        messages.success(request, f"{obj.product} saved.")
        return redirect("catalog:my_listings")
    return render(request, "catalog/listing_form.html", {"form": form, "listing": listing})


@shopkeeper_required
def listing_delete(request, pk):
    listing = get_object_or_404(Listing, pk=pk, shop=request.user.shop)
    if request.method == "POST":
        listing.delete()
        messages.success(request, "Product removed from your shop.")
    return redirect("catalog:my_listings")
