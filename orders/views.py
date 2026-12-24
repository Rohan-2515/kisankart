from collections import defaultdict
from decimal import Decimal

from django.contrib import messages
from django.db import transaction
from django.db.models import F as models_F
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from catalog.models import Listing
from core.decorators import farmer_required, shopkeeper_required
from .models import Order, OrderItem

MAX_QTY = 100


def _cart(request):
    return request.session.setdefault("cart", {})


def _cart_lines(request):
    cart = _cart(request)
    listings = (Listing.objects.filter(pk__in=cart.keys(), shop__is_approved=True)
                .select_related("product__brand", "shop"))
    lines = []
    for listing in listings:
        qty = cart.get(str(listing.pk), 0)
        lines.append({"listing": listing, "qty": qty, "total": listing.price * qty})
    return lines


@require_POST
@farmer_required
def cart_add(request, listing_id):
    listing = get_object_or_404(Listing, pk=listing_id, shop__is_approved=True)
    try:
        qty = max(1, min(MAX_QTY, int(request.POST.get("qty", 1))))
    except ValueError:
        qty = 1
    cart = _cart(request)
    new_qty = min(cart.get(str(listing.pk), 0) + qty, listing.stock)
    if new_qty <= 0:
        messages.error(request, "That shop is out of stock for this product.")
        return redirect(listing.product.get_absolute_url())
    cart[str(listing.pk)] = new_qty
    request.session.modified = True
    messages.success(request, f"Added {listing.product} from {listing.shop.name} to your cart.")
    return redirect(request.POST.get("next") or "orders:cart")


@farmer_required
def cart_view(request):
    lines = _cart_lines(request)
    by_shop = defaultdict(list)
    for line in lines:
        by_shop[line["listing"].shop].append(line)
    total = sum((l["total"] for l in lines), Decimal(0))
    return render(request, "orders/cart.html", {"by_shop": dict(by_shop), "total": total, "lines": lines})


@require_POST
@farmer_required
def cart_update(request, listing_id):
    cart = _cart(request)
    key = str(listing_id)
    try:
        qty = int(request.POST.get("qty", 0))
    except ValueError:
        qty = 0
    if qty <= 0:
        cart.pop(key, None)
    else:
        cart[key] = min(qty, MAX_QTY)
    request.session.modified = True
    return redirect("orders:cart")


@require_POST
@farmer_required
def checkout(request):
    lines = _cart_lines(request)
    if not lines:
        messages.error(request, "Your cart is empty.")
        return redirect("orders:cart")
    address = request.POST.get("address", "").strip()
    phone = request.POST.get("phone", "").strip() or request.user.phone
    if not address:
        messages.error(request, "Please enter a delivery address.")
        return redirect("orders:cart")
    created = []
    with transaction.atomic():
        locked = {l.pk: l for l in Listing.objects.select_for_update().filter(pk__in=[x["listing"].pk for x in lines])}
        for line in lines:
            if locked[line["listing"].pk].stock < line["qty"]:
                messages.error(request, f"Only {locked[line['listing'].pk].stock} left of {line['listing'].product} "
                                        f"at {line['listing'].shop.name}. Please change the quantity.")
                return redirect("orders:cart")
        by_shop = defaultdict(list)
        for line in lines:
            by_shop[line["listing"].shop].append(line)
        for shop, shop_lines in by_shop.items():
            order = Order.objects.create(farmer=request.user, shop=shop, delivery_address=address, phone=phone,
                                         note=request.POST.get("note", "")[:255])
            total = Decimal(0)
            for line in shop_lines:
                listing = locked[line["listing"].pk]
                OrderItem.objects.create(order=order, product=listing.product, quantity=line["qty"], price=listing.price)
                listing.stock -= line["qty"]
                listing.save(update_fields=["stock"])
                total += listing.price * line["qty"]
            order.total = total
            order.save(update_fields=["total"])
            created.append(order)
    request.session["cart"] = {}
    codes = ", ".join(o.code for o in created)
    if all(o.shop.is_demo for o in created):
        messages.success(request, f"Demo order placed: {codes}. This is a sample shop, so nothing is delivered and "
                                  "there is nothing to pay.")
    else:
        messages.success(request, f"Order placed: {codes}. Pay cash on delivery.")
    return redirect("orders:my_orders")


@farmer_required
def my_orders(request):
    orders = request.user.orders.select_related("shop").prefetch_related("items__product")
    return render(request, "orders/my_orders.html", {"orders": orders})


@require_POST
@farmer_required
def cancel_order(request, pk):
    order = get_object_or_404(Order, pk=pk, farmer=request.user)
    if order.status != Order.Status.PENDING:
        messages.error(request, "Only pending orders can be cancelled.")
    else:
        with transaction.atomic():
            for item in order.items.all():
                Listing.objects.filter(shop=order.shop, product=item.product).update(stock=models_F("stock") + item.quantity)
            order.status = Order.Status.CANCELLED
            order.save(update_fields=["status"])
        messages.success(request, f"Order {order.code} cancelled.")
    return redirect("orders:my_orders")


@shopkeeper_required
def shop_orders(request):
    orders = request.user.shop.orders.select_related("farmer").prefetch_related("items__product")
    status = request.GET.get("status")
    if status:
        orders = orders.filter(status=status)
    return render(request, "orders/shop_orders.html", {"orders": orders, "statuses": Order.Status.choices,
                                                        "current": status})


NEXT_STATUS = {
    Order.Status.PENDING: [Order.Status.CONFIRMED, Order.Status.CANCELLED],
    Order.Status.CONFIRMED: [Order.Status.OUT_FOR_DELIVERY, Order.Status.CANCELLED],
    Order.Status.OUT_FOR_DELIVERY: [Order.Status.DELIVERED],
}


@require_POST
@shopkeeper_required
def update_status(request, pk):
    order = get_object_or_404(Order, pk=pk, shop=request.user.shop)
    new = request.POST.get("status")
    if new not in NEXT_STATUS.get(order.status, []):
        messages.error(request, "That status change is not allowed.")
    else:
        with transaction.atomic():
            if new == Order.Status.CANCELLED:
                for item in order.items.all():
                    Listing.objects.filter(shop=order.shop, product=item.product).update(stock=models_F("stock") + item.quantity)
            order.status = new
            order.save(update_fields=["status"])
        messages.success(request, f"{order.code} is now {order.get_status_display().lower()}.")
    return redirect(request.POST.get("next") or "orders:shop_orders")
