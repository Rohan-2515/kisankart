from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.db.models import Count, Q, Sum
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from accounts.models import Shop, User
from catalog.models import Brand, Category, Listing, Product
from diagnosis.models import Crop, DiagnosisLog, Disease
from orders.models import Order
from .decorators import admin_required, farmer_required, shopkeeper_required


# Shown on the 3D home page. The story follows one real problem from the disease finder.
STORY_DISEASE = "pomegranate-bacterial-blight"
RING_PRODUCTS = ["iffco-dap-18-46-0", "gromor-power-19-19-19", "mahadhan-smartek-10-26-26", "iffco-nano-urea-plus",
                 "fitsol-pomegranate", "bayer-nativo", "iffco-neem-coated-urea", "dhanuka-conika", "mahadhan-calcium-nitrate",
                 "iffco-npk-12-32-16", "mahadhan-solutek-pomegranate", "rallis-blitox"]
NUTRIENTS = [
    # key, symbol, name, Hindi name, what the farmer sees, product
    ("n", "N", "Nitrogen", "नाइट्रोजन", "Older, lower leaves turn pale yellow all over.", "iffco-neem-coated-urea"),
    ("p", "P", "Phosphorus", "फॉस्फोरस", "Plants stay short and roots grow weak.", "iffco-dap-18-46-0"),
    ("k", "K", "Potash", "पोटाश", "Edges and tips of older leaves turn brown and dry.", "gromor-mop"),
    ("z", "Zn", "Zinc", "जिंक", "New leaves stay small and narrow, with yellow between the veins.", "iffco-zinc-sulphate-33"),
]


def home(request):
    wanted = set(RING_PRODUCTS) | {n[5] for n in NUTRIENTS}
    found = {p.slug: p for p in Product.objects.filter(is_active=True, slug__in=wanted).select_related("brand")}
    story = Disease.objects.filter(slug=STORY_DISEASE).select_related("crop").first()
    return render(request, "core/home.html", {
        "ring": [found[s] for s in RING_PRODUCTS if s in found],
        "nutrients": [{"key": k, "symbol": sym, "name": name, "hindi": hi, "sign": sign, "product": found.get(slug)}
                      for k, sym, name, hi, sign, slug in NUTRIENTS],
        "story": story,
        "story_recs": story.recommendations.select_related("product__brand")[:2] if story else [],
        "story_sign": story.symptoms.filter(plant_part__startswith="Fruit").first() if story else None,
        "stats": {"products": Product.objects.filter(is_active=True).count(), "brands": Brand.objects.count(),
                  "crops": Crop.objects.count(), "problems": Disease.objects.count(),
                  "shops": Shop.objects.filter(is_approved=True).count()},
    })


def about(request):
    return render(request, "core/about.html")


@login_required
def dashboard(request):
    user = request.user
    if user.is_site_admin:
        return redirect("core:admin_dashboard")
    if user.is_shopkeeper:
        return redirect("core:shop_dashboard")
    return redirect("core:farmer_dashboard")


@farmer_required
def farmer_dashboard(request):
    orders = request.user.orders.select_related("shop")[:5]
    checks = DiagnosisLog.objects.filter(user=request.user).select_related("crop", "top_disease")[:5]
    active = request.user.orders.exclude(status__in=[Order.Status.DELIVERED, Order.Status.CANCELLED]).count()
    return render(request, "core/farmer_dashboard.html", {"orders": orders, "checks": checks, "active": active})


@shopkeeper_required
def shop_dashboard(request):
    shop = request.user.shop
    orders = shop.orders.select_related("farmer")
    stats = {
        "listings": shop.listings.count(),
        "low_stock": shop.listings.filter(stock__lt=10).count(),
        "pending": orders.filter(status=Order.Status.PENDING).count(),
        "sales": orders.filter(status=Order.Status.DELIVERED).aggregate(s=Sum("total"))["s"] or 0,
    }
    low = shop.listings.filter(stock__lt=10).select_related("product__brand")[:6]
    return render(request, "core/shop_dashboard.html", {"shop": shop, "recent": orders[:6], "stats": stats, "low": low})


# ------------------------------------------------------------- admin panel
@admin_required
def admin_dashboard(request):
    stats = {
        "farmers": User.objects.filter(role=User.Role.FARMER).count(),
        "shops": Shop.objects.filter(is_approved=True).count(),
        "pending_shops": Shop.objects.filter(is_approved=False).count(),
        "products": Product.objects.count(),
        "orders": Order.objects.count(),
        "delivered_value": Order.objects.filter(status=Order.Status.DELIVERED).aggregate(s=Sum("total"))["s"] or 0,
        "diseases": Disease.objects.count(),
        "checks": DiagnosisLog.objects.count(),
    }
    by_status = Order.objects.values("status").annotate(n=Count("id"))
    labels = dict(Order.Status.choices)
    status_rows = [{"label": labels[r["status"]], "n": r["n"]} for r in by_status]
    top = max([r["n"] for r in status_rows] or [1])
    for r in status_rows:
        r["pct"] = round(100 * r["n"] / top)
    top_problems = (DiagnosisLog.objects.exclude(top_disease=None).values("top_disease__name", "crop__name")
                    .annotate(n=Count("id")).order_by("-n")[:5])
    return render(request, "core/admin/dashboard.html", {
        "stats": stats, "pending": Shop.objects.filter(is_approved=False).select_related("owner")[:5],
        "status_rows": status_rows, "top_problems": top_problems,
        "new_users": User.objects.exclude(role=User.Role.ADMIN).order_by("-date_joined")[:6],
    })


@admin_required
def admin_shops(request):
    shops = Shop.objects.select_related("owner").annotate(n_listings=Count("listings"), n_orders=Count("orders", distinct=True))
    state = request.GET.get("state")
    if state == "pending":
        shops = shops.filter(is_approved=False)
    elif state == "approved":
        shops = shops.filter(is_approved=True)
    return render(request, "core/admin/shops.html", {"shops": shops.order_by("is_approved", "name"), "state": state})


@require_POST
@admin_required
def admin_shop_toggle(request, pk):
    shop = get_object_or_404(Shop, pk=pk)
    shop.is_approved = not shop.is_approved
    shop.save(update_fields=["is_approved"])
    messages.success(request, f"{shop.name} {'approved' if shop.is_approved else 'suspended'}.")
    return redirect(request.POST.get("next") or "core:admin_shops")


@admin_required
def admin_farmers(request):
    farmers = (User.objects.filter(role=User.Role.FARMER)
               .annotate(n_orders=Count("orders")).order_by("-date_joined"))
    q = request.GET.get("q", "").strip()
    if q:
        farmers = farmers.filter(Q(first_name__icontains=q) | Q(username__icontains=q) | Q(phone__icontains=q)
                                 | Q(district__icontains=q))
    return render(request, "core/admin/farmers.html", {"farmers": farmers, "q": q})


@admin_required
def admin_products(request):
    products = Product.objects.select_related("brand", "category").annotate(n_shops=Count("listings"))
    cat = request.GET.get("category")
    if cat:
        products = products.filter(category__slug=cat)
    return render(request, "core/admin/products.html", {"products": products, "categories": Category.objects.all(),
                                                         "cat": cat})


@admin_required
def admin_orders(request):
    orders = Order.objects.select_related("farmer", "shop")
    return render(request, "core/admin/orders.html", {"orders": orders[:200]})


@admin_required
def admin_diseases(request):
    diseases = Disease.objects.select_related("crop").annotate(n_recs=Count("recommendations"))
    return render(request, "core/admin/diseases.html", {"diseases": diseases})
