"""Load the real product catalog, crop problems and (optionally) demo accounts.

    python manage.py seed_kisankart            # catalog + diseases + demo data
    python manage.py seed_kisankart --no-demo  # catalog + diseases only

    python manage.py seed_kisankart --demo-password X   # demo accounts with another password
    python manage.py seed_kisankart --lock-demo         # demo accounts that nobody can sign in to

Safe to run again: existing rows are updated, not duplicated.
"""
import random
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db import transaction

from accounts.models import Shop, User
from catalog import seed_data as cat_data
from catalog.models import Brand, Category, Listing, Product
from diagnosis import seed_data as dis_data
from diagnosis.models import Crop, Disease, Recommendation, Symptom
from orders.models import Order, OrderItem

DEMO_PASSWORD = "kisan@123"
DEMO_PHONE = "0000000000"  # not a number that could belong to someone


def demo_price(product):
    """A plausible shop price for demo listings. Real shops set their own prices."""
    if product.mrp:
        return product.mrp
    import re
    m = re.match(r"\s*(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\b", product.pack_size.lower())
    qty, unit = (float(m.group(1)), m.group(2)) if m else (1.0, "kg")
    name = product.name.lower()
    if product.category.slug == "fungicide":
        base = 480
    elif unit == "kg" and qty >= 45:
        if "mop" in name:
            base = 1650
        elif any(k in name for k in ("ssp", "groplus", "magik", "borosuper", "groalpha")):
            base = 620
        else:
            base = 1450
    elif unit == "kg" and qty >= 20:
        base = 2900
    elif unit == "kg" and qty >= 3:
        base = 95 * qty
    elif unit in ("ml", "l") or product.category.slug == "bio":
        base = 160
    else:
        base = 210
    return Decimal(round(base + 10 * (sum(map(ord, product.slug)) % 12)))


class Command(BaseCommand):
    help = "Load KisanKart catalog, crop problems and demo accounts."

    def add_arguments(self, parser):
        parser.add_argument("--demo-password", default=DEMO_PASSWORD)
        parser.add_argument("--lock-demo", action="store_true",
                            help="For a public site: no demo admin, and no password works for the other demo users.")
        parser.add_argument("--no-demo", action="store_true", help="Skip demo users, shops and orders.")

    @transaction.atomic
    def handle(self, *args, **opts):
        self.load_catalog()
        self.load_diseases()
        if not opts["no_demo"]:
            self.load_demo(None if opts["lock_demo"] else opts["demo_password"])
        self.stdout.write(self.style.SUCCESS(
            f"Done: {Product.objects.count()} products, {Disease.objects.count()} crop problems, "
            f"{Shop.objects.count()} shops."))

    def load_catalog(self):
        brands = {}
        for slug, name, maker, site in cat_data.BRANDS:
            brands[slug], _ = Brand.objects.update_or_create(
                slug=slug, defaults={"name": name, "manufacturer": maker, "website": site})
        cats = {}
        for slug, name, order in cat_data.CATEGORIES:
            cats[slug], _ = Category.objects.update_or_create(slug=slug, defaults={"name": name, "order": order})
        for p in cat_data.PRODUCTS:
            fields = {k: v for k, v in p.items() if k not in ("slug", "brand", "category")}
            fields["brand"] = brands[p["brand"]]
            fields["category"] = cats[p["category"]]
            Product.objects.update_or_create(slug=p["slug"], defaults=fields)
        self.stdout.write(f"Catalog: {len(cat_data.PRODUCTS)} branded products")

    def load_diseases(self):
        crops = {}
        for slug, name, hindi, emoji in dis_data.CROPS:
            crops[slug], _ = Crop.objects.update_or_create(
                slug=slug, defaults={"name": name, "hindi_name": hindi, "emoji": emoji})
        symptoms = {}
        for key, (part, text, hindi) in dis_data.SYMPTOMS.items():
            symptoms[key], _ = Symptom.objects.update_or_create(
                text=text, defaults={"plant_part": part, "hindi_text": hindi})
        products = {p.slug: p for p in Product.objects.all()}
        for d in dis_data.DISEASES:
            disease, _ = Disease.objects.update_or_create(slug=d["slug"], defaults={
                "crop": crops[d["crop"]], "name": d["name"], "hindi_name": d["hindi_name"], "cause": d["cause"],
                "pathogen": d["pathogen"], "description": d["description"], "prevention": d["prevention"]})
            disease.symptoms.set([symptoms[k] for k in d["symptoms"]])
            disease.recommendations.all().delete()
            for i, rec in enumerate(d["recs"], start=1):
                pslug, dose, method = rec[:3]
                # A 4th value sets the tier (1 strong, 2 medium, 3 mild). Without it the
                # first three products are "strong", the next three "medium", the rest "mild".
                tier = rec[3] if len(rec) > 3 else min(3, (i - 1) // 3 + 1)
                Recommendation.objects.create(disease=disease, product=products[pslug], dose=dose,
                                              method=method, tier=tier, priority=i)
        self.stdout.write(f"Disease finder: {len(dis_data.DISEASES)} problems across {len(crops)} crops")

    def load_demo(self, password):
        rnd = random.Random(7)

        def user(username, name, role, **extra):
            u, created = User.objects.get_or_create(username=username, defaults={"first_name": name, "role": role, **extra})
            if created:
                u.set_password(password)  # None means that no password works
                if role == User.Role.ADMIN:
                    u.is_staff = u.is_superuser = True
                u.save()
            return u

        if password:
            user("admin", "KisanKart Admin", User.Role.ADMIN, email="admin@example.com")
        f1 = user("ramesh", "Ramesh Patil", User.Role.FARMER, phone=DEMO_PHONE, village="Pimpalgaon",
                  district="Nashik", state="Maharashtra", pincode="422209", land_acres=Decimal("4.5"))
        user("gurpreet", "Gurpreet Singh", User.Role.FARMER, phone=DEMO_PHONE, village="Raikot",
             district="Ludhiana", state="Punjab", pincode="141109", land_acres=Decimal("12"))

        shops_spec = [
            ("kisanagro", "Suresh Jadhav", "Kisan Agro Traders (Demo)", "DEMO-1", DEMO_PHONE,
             "Main Road, Pimpalgaon Baswant", "Nashik", "Maharashtra", "422209", True),
            ("punjabkhad", "Harjit Gill", "Punjab Khad Bhandar (Demo)", "DEMO-2", DEMO_PHONE,
             "Grain Market, Raikot", "Ludhiana", "Punjab", "141109", True),
            ("jaikisan", "Vikas More", "Jai Kisan Agro Mart (Demo)", "DEMO-3", DEMO_PHONE,
             "Station Road, Ichalkaranji", "Kolhapur", "Maharashtra", "416115", False),
        ]
        shops = []
        for uname, owner, name, lic, phone, addr, dist, state, pin, ok in shops_spec:
            u = user(uname, owner, User.Role.SHOPKEEPER, phone=phone)
            shop, _ = Shop.objects.update_or_create(owner=u, defaults=dict(
                name=name, licence_no=lic, phone=phone, is_demo=True), create_defaults=dict(
                name=name, licence_no=lic, phone=phone, is_demo=True, address=addr, district=dist, state=state,
                pincode=pin, is_approved=ok))
            shops.append(shop)

        all_products = list(Product.objects.select_related("category"))
        for shop in shops:
            for product in rnd.sample(all_products, k=min(70, len(all_products))):
                price = demo_price(product) + (0 if product.mrp else rnd.choice([-20, 0, 15, 30]))
                Listing.objects.get_or_create(shop=shop, product=product, defaults={
                    "price": price, "stock": rnd.choice([0, 5, 8, 25, 40, 60, 120, 240])})

        # Every product can be bought somewhere, so that no page ends in "not in stock".
        stocked = set(Listing.objects.filter(shop__is_approved=True, stock__gt=0).values_list("product_id", flat=True))
        open_shops = [s for s in shops if s.is_approved]
        for i, product in enumerate(p for p in all_products if p.pk not in stocked and open_shops):
            Listing.objects.update_or_create(shop=open_shops[i % len(open_shops)], product=product, defaults={
                "price": demo_price(product), "stock": 40})

        if not Order.objects.exists():
            shop = shops[0]
            listings = list(shop.listings.filter(stock__gt=0).select_related("product")[:5])
            for status, picks in [(Order.Status.DELIVERED, listings[:2]), (Order.Status.OUT_FOR_DELIVERY, listings[2:3]),
                                  (Order.Status.PENDING, listings[3:5])]:
                order = Order.objects.create(farmer=f1, shop=shop, status=status, phone=f1.phone,
                                             delivery_address="Gat no. 112, Pimpalgaon, Nashik 422209")
                total = Decimal(0)
                for l in picks:
                    OrderItem.objects.create(order=order, product=l.product, quantity=2, price=l.price)
                    total += 2 * l.price
                order.total = total
                order.save()
        self.stdout.write(f"Demo accounts ready (password for all: {password})" if password
                          else "Demo shops ready. Nobody can sign in to the demo accounts.")
