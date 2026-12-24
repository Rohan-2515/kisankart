from decimal import Decimal
from io import StringIO

from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse

from accounts.models import Shop, User
from catalog.models import Listing, Product
from diagnosis.logic import rank_diseases
from diagnosis.models import Crop, Disease
from orders.models import Order

PW = "kisan@123"


class SeededTestCase(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_kisankart", verbosity=0, stdout=StringIO())


class SeedTests(SeededTestCase):
    def test_catalog_is_branded_with_official_images(self):
        self.assertGreaterEqual(Product.objects.count(), 100)
        for p in Product.objects.all():
            self.assertTrue(p.brand_id)
            self.assertTrue(p.image_url.startswith("https://"), p)
            self.assertTrue(p.official_url.startswith("https://"), p)

    def test_every_disease_has_recommendations(self):
        for d in Disease.objects.all():
            self.assertTrue(d.recommendations.exists(), d)
            self.assertTrue(d.symptoms.exists(), d)

    def test_seed_is_idempotent(self):
        before = (Product.objects.count(), Disease.objects.count(), Listing.objects.count())
        call_command("seed_kisankart", verbosity=0, stdout=StringIO())
        self.assertEqual(before, (Product.objects.count(), Disease.objects.count(), Listing.objects.count()))


class LoginSeparationTests(SeededTestCase):
    def post_login(self, name, username):
        return self.client.post(reverse(name), {"username": username, "password": PW})

    def test_each_role_uses_its_own_login(self):
        self.assertRedirects(self.post_login("accounts:login_farmer", "ramesh"), reverse("core:dashboard"),
                             target_status_code=302)
        self.client.logout()
        r = self.post_login("accounts:login_farmer", "kisanagro")
        self.assertContains(r, "can&#x27;t sign in here")
        r = self.post_login("accounts:login_shop", "ramesh")
        self.assertContains(r, "can&#x27;t sign in here")
        r = self.post_login("accounts:login_admin", "ramesh")
        self.assertContains(r, "can&#x27;t sign in here")

    def test_role_pages_are_protected(self):
        self.client.login(username="ramesh", password=PW)
        self.assertRedirects(self.client.get(reverse("core:admin_dashboard")), reverse("core:dashboard"),
                             fetch_redirect_response=False)
        self.assertRedirects(self.client.get(reverse("orders:shop_orders")), reverse("core:dashboard"),
                             fetch_redirect_response=False)
        self.client.logout()
        r = self.client.get(reverse("core:admin_dashboard"))
        self.assertTrue(r["Location"].startswith(reverse("accounts:login_admin")))


class RegistrationTests(TestCase):
    def test_farmer_registration(self):
        r = self.client.post(reverse("accounts:register_farmer"), {
            "username": "sita", "first_name": "Sita Devi", "phone": "98765 43210", "village": "Bhilwara",
            "district": "Bhilwara", "state": "Rajasthan", "pincode": "311001",
            "password1": "Strong-pass-123", "password2": "Strong-pass-123"})
        self.assertRedirects(r, reverse("core:dashboard"), target_status_code=302)
        u = User.objects.get(username="sita")
        self.assertEqual((u.role, u.phone), ("farmer", "9876543210"))

    def test_bad_phone_rejected(self):
        r = self.client.post(reverse("accounts:register_farmer"), {
            "username": "x", "first_name": "X", "phone": "12345", "village": "v", "district": "d",
            "state": "Punjab", "pincode": "141001", "password1": "Strong-pass-123", "password2": "Strong-pass-123"})
        self.assertContains(r, "10-digit")

    def test_shop_registration_starts_unapproved(self):
        r = self.client.post(reverse("accounts:register_shop"), {
            "acc-username": "newshop", "acc-first_name": "Anil Kumar", "acc-password1": "Strong-pass-123",
            "acc-password2": "Strong-pass-123", "shop-name": "Anil Khad Bhandar", "shop-licence_no": "UP/LKO/2025/1",
            "shop-phone": "9000000001", "shop-address": "Main road", "shop-district": "Lucknow",
            "shop-state": "Uttar Pradesh", "shop-pincode": "226001"})
        self.assertRedirects(r, reverse("core:dashboard"), target_status_code=302)
        shop = Shop.objects.get(name="Anil Khad Bhandar")
        self.assertFalse(shop.is_approved)
        self.assertEqual(shop.owner.role, "shopkeeper")


class ShopAndOrderTests(SeededTestCase):
    def setUp(self):
        self.shop = Shop.objects.get(owner__username="kisanagro")
        self.product = Product.objects.get(slug="iffco-dap-18-46-0")
        self.listing, _ = Listing.objects.update_or_create(shop=self.shop, product=self.product,
                                                           defaults={"price": Decimal("1350"), "stock": 10})

    def test_unapproved_shop_hidden_from_farmers(self):
        pending = Shop.objects.get(is_approved=False)
        Listing.objects.update_or_create(shop=pending, product=self.product, defaults={"price": 1, "stock": 5})
        r = self.client.get(self.product.get_absolute_url())
        self.assertContains(r, self.shop.name)
        self.assertNotContains(r, pending.name)

    def test_admin_approves_shop(self):
        pending = Shop.objects.get(is_approved=False)
        self.client.login(username="admin", password=PW)
        self.client.post(reverse("core:admin_shop_toggle", args=[pending.pk]))
        pending.refresh_from_db()
        self.assertTrue(pending.is_approved)

    def test_shop_sets_price_and_stock(self):
        self.client.login(username="kisanagro", password=PW)
        r = self.client.post(reverse("catalog:listing_edit", args=[self.listing.pk]),
                             {"product": self.product.pk, "price": "1340", "stock": "55"})
        self.assertRedirects(r, reverse("catalog:my_listings"))
        self.listing.refresh_from_db()
        self.assertEqual((self.listing.price, self.listing.stock), (Decimal("1340"), 55))

    def test_order_flow(self):
        self.client.login(username="ramesh", password=PW)
        self.client.post(reverse("orders:cart_add", args=[self.listing.pk]), {"qty": 3})
        r = self.client.post(reverse("orders:checkout"), {"address": "Gat 12, Pimpalgaon", "phone": "9876500001"})
        self.assertRedirects(r, reverse("orders:my_orders"))
        order = Order.objects.filter(farmer__username="ramesh").latest("created_at")
        self.assertEqual(order.total, Decimal("4050"))
        self.listing.refresh_from_db()
        self.assertEqual(self.listing.stock, 7)
        # shop moves it along; cancelling is no longer possible for the farmer
        self.client.login(username="kisanagro", password=PW)
        self.client.post(reverse("orders:update_status", args=[order.pk]), {"status": "confirmed"})
        order.refresh_from_db()
        self.assertEqual(order.status, "confirmed")
        # a skipped step is refused
        self.client.post(reverse("orders:update_status", args=[order.pk]), {"status": "delivered"})
        order.refresh_from_db()
        self.assertEqual(order.status, "confirmed")

    def test_cannot_order_more_than_stock(self):
        self.client.login(username="ramesh", password=PW)
        self.client.post(reverse("orders:cart_add", args=[self.listing.pk]), {"qty": 50})
        self.assertEqual(self.client.session["cart"][str(self.listing.pk)], 10)

    def test_farmer_cancel_restores_stock(self):
        self.client.login(username="ramesh", password=PW)
        self.client.post(reverse("orders:cart_add", args=[self.listing.pk]), {"qty": 4})
        self.client.post(reverse("orders:checkout"), {"address": "Gat 12"})
        order = Order.objects.filter(farmer__username="ramesh").latest("created_at")
        self.client.post(reverse("orders:cancel", args=[order.pk]))
        self.listing.refresh_from_db()
        order.refresh_from_db()
        self.assertEqual((order.status, self.listing.stock), ("cancelled", 10))


class DiseaseFinderTests(SeededTestCase):
    def test_paddy_blast_ranks_first(self):
        crop = Crop.objects.get(slug="paddy")
        blast = Disease.objects.get(slug="paddy-blast")
        results = rank_diseases(crop, [s.pk for s in blast.symptoms.all()])
        self.assertEqual(results[0]["disease"], blast)
        self.assertEqual(results[0]["score"], 100)

    def test_finder_page_shows_branded_treatment(self):
        late = Disease.objects.get(slug="potato-late-blight")
        qs = "&".join(f"s={s.pk}" for s in late.symptoms.all())
        r = self.client.get(f"{reverse('diagnosis:finder')}?crop=potato&{qs}")
        self.assertContains(r, "Late blight")
        self.assertContains(r, "Marlett M 45")
        self.assertContains(r, "600–800 g per acre")

    def test_deficiency_gets_fertiliser(self):
        khaira = Disease.objects.get(slug="paddy-khaira")
        self.assertIn("iffco-zinc-sulphate-33", list(khaira.recommendations.values_list("product__slug", flat=True)))


class FruitTierTests(SeededTestCase):
    def test_every_fruit_crop_has_problems(self):
        from diagnosis.models import Crop
        for slug in ["mango", "banana", "grapes", "pomegranate", "citrus", "apple", "papaya", "guava", "litchi", "sapota"]:
            self.assertTrue(Crop.objects.get(slug=slug).diseases.exists(), slug)

    def test_fruit_disease_has_three_levels_in_order(self):
        from diagnosis.models import Disease
        recs = list(Disease.objects.get(slug="mango-powdery-mildew").recommendations.all())
        tiers = [r.tier for r in recs]
        self.assertEqual(tiers, sorted(tiers))
        self.assertEqual(set(tiers), {1, 2, 3})
        self.assertEqual(tiers.count(1), 3)

    def test_disease_page_shows_levels(self):
        r = self.client.get("/disease-finder/d/grapes-downy-mildew/")
        self.assertContains(r, "Sabse powerful")
        self.assertContains(r, "Medium")
        self.assertContains(r, "Mild")
        self.assertContains(r, "Kirari")

    def test_finder_groups_results(self):
        from diagnosis.models import Symptom
        s = Symptom.objects.get(text__startswith="White powder on flowers")
        r = self.client.get("/disease-finder/", {"crop": "mango", "s": [s.pk]})
        self.assertContains(r, "Powdery mildew")
        self.assertContains(r, "Sabse powerful")
