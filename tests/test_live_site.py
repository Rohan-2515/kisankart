import json
import os
import re
import subprocess
import sys
from io import StringIO
from unittest import mock

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.management import CommandError, call_command
from django.db.models import Q
from django.test import TestCase, override_settings
from django.urls import reverse

from accounts.models import Shop, User
from catalog.models import Listing, Product
from diagnosis.models import CheckedPhoto, Disease, PhotoCheck
from orders.models import Order

ADMIN_PW = "a-long-test-password"
DB_FILES = {"default": {"BACKEND": "core.storage.DatabaseStorage"},
            "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"}}


def setup_live(**env):
    with mock.patch.dict(os.environ, {"ADMIN_PASSWORD": ADMIN_PW, **env}):
        call_command("setup_live", stdout=StringIO())


class LiveSetupTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        setup_live()

    def test_demo_password_opens_nothing(self):
        for user in User.objects.all():
            self.assertFalse(self.client.login(username=user.username, password="kisan@123"), user.username)
        self.assertTrue(self.client.login(username="admin", password=ADMIN_PW))

    def test_every_product_can_be_ordered(self):
        in_stock = Q(listings__shop__is_approved=True, listings__stock__gt=0)
        self.assertFalse(Product.objects.exclude(pk__in=Product.objects.filter(in_stock)).exists())

    def test_next_deploy_keeps_changes_made_on_the_site(self):
        Product.objects.filter(slug="iffco-dap-18-46-0").update(description="Changed by the admin")
        setup_live(ADMIN_PASSWORD="another-long-password")
        self.assertEqual(Product.objects.get(slug="iffco-dap-18-46-0").description, "Changed by the admin")
        self.assertTrue(self.client.login(username="admin", password=ADMIN_PW))

    def test_weak_admin_password_is_refused(self):
        User.objects.filter(is_superuser=True).delete()
        with self.assertRaises(CommandError):
            setup_live(ADMIN_PASSWORD="kisan@123")

    def test_sample_prices_are_marked(self):
        product = Product.objects.get(slug="iffco-dap-18-46-0")
        self.assertContains(self.client.get(product.get_absolute_url()), "Demo shop")
        page = self.client.get(reverse("catalog:list"), {"q": "DAP"})
        self.assertContains(page, "demo price")

    def test_real_shop_price_goes_first(self):
        product = Product.objects.get(slug="iffco-dap-18-46-0")
        owner = User.objects.create_user("real", role=User.Role.SHOPKEEPER)
        shop = Shop.objects.create(owner=owner, name="Real shop", licence_no="R1", phone="9", address="a", district="d",
                                   state="s", pincode="411001", is_approved=True)
        Listing.objects.create(shop=shop, product=product, price=9999, stock=5)
        found = next(p for p in self.client.get(reverse("catalog:list"), {"q": product.name}).context["page"]
                     if p.pk == product.pk)
        self.assertEqual((found.best_price, found.real_shops), (9999, 1))

    def test_demo_order_says_nothing_is_delivered(self):
        farmer = User.objects.create_user("f", role=User.Role.FARMER)
        self.client.force_login(farmer)
        listing = Listing.objects.filter(shop__is_approved=True, stock__gt=0).first()
        self.client.post(reverse("orders:cart_add", args=[listing.pk]), {"qty": 1})
        page = self.client.post(reverse("orders:checkout"), {"address": "x", "phone": "9876543210"}, follow=True)
        self.assertContains(page, "nothing is delivered")
        self.assertEqual(Order.objects.filter(farmer=farmer).count(), 1)

    def test_small_pages(self):
        for path in ("/healthz", "/robots.txt", "/about/"):
            self.assertEqual(self.client.get(path).status_code, 200, path)
        self.assertEqual(self.client.get("/no-such-page/").status_code, 404)


@override_settings(STORAGES=DB_FILES)
class StoredFileTests(TestCase):
    def test_crop_photo_is_private(self):
        owner, other = (User.objects.create_user(n, role=User.Role.FARMER) for n in ("owner", "other"))
        admin = User.objects.create_superuser("boss", role=User.Role.ADMIN)
        photo = CheckedPhoto(check_run=PhotoCheck.objects.create(user=owner, outcome="healthy"))
        photo.image.save("p.jpg", ContentFile(b"jpeg-bytes"))
        url = photo.image.url
        self.assertEqual(self.client.get(url).status_code, 404)
        self.client.force_login(other)
        self.assertEqual(self.client.get(url).status_code, 404)
        for user in (owner, admin):
            self.client.force_login(user)
            r = self.client.get(url)
            self.assertEqual((b"".join(r), r["Content-Type"]), (b"jpeg-bytes", "image/jpeg"))

    def test_missing_file_and_bad_path(self):
        self.assertEqual(self.client.get("/media/products/none.jpg").status_code, 404)
        with override_settings(STORAGES={**DB_FILES, "default": {
                "BACKEND": "django.core.files.storage.FileSystemStorage"}}):
            self.assertEqual(self.client.get("/media/products/../../config/settings.py").status_code, 404)


class LiveSettingsTests(TestCase):
    def load(self, **env):
        code = ("import json; from config import settings as s; print(json.dumps([s.DEBUG, s.ALLOWED_HOSTS, "
                "s.SESSION_COOKIE_SECURE, s.SECURE_SSL_REDIRECT, s.DATABASES['default']['ENGINE']]))")
        clean = {k: v for k, v in os.environ.items() if not k.startswith(("DJANGO_", "RENDER", "DATABASE_URL"))}
        clean.update(DJANGO_SECRET_KEY="", DATABASE_URL="")
        return subprocess.run([sys.executable, "-c", code], cwd=settings.BASE_DIR, env={**clean, **env},
                              capture_output=True, text=True)

    def test_live_settings_are_safe(self):
        r = self.load(RENDER="true", RENDER_EXTERNAL_HOSTNAME="k.onrender.com", DJANGO_SECRET_KEY="x", DJANGO_DEBUG="1",
                      DATABASE_URL="postgres://u:p@h/d")
        self.assertEqual(json.loads(r.stdout), [False, ["k.onrender.com"], True, True, "django.db.backends.postgresql"])

    def test_live_site_refuses_to_start_half_configured(self):
        self.assertIn("DJANGO_SECRET_KEY", self.load(RENDER="true").stderr)
        self.assertIn("DATABASE_URL", self.load(RENDER="true", DJANGO_SECRET_KEY="x").stderr)


class SearchEngineTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        setup_live()

    def test_every_sitemap_page_opens_with_its_own_title_and_description(self):
        urls = re.findall(r"<loc>http://testserver(.*?)</loc>", self.client.get("/sitemap.xml").content.decode())
        self.assertEqual(len(urls), 5 + Disease.objects.count() + Product.objects.count())
        self.assertContains(self.client.get("/robots.txt"), "Sitemap: http://testserver/sitemap.xml")
        titles, descriptions = set(), set()
        for url in urls:
            r = self.client.get(url)
            self.assertEqual(r.status_code, 200, url)
            page = r.content.decode()
            self.assertIn(f'<link rel="canonical" href="http://testserver{url}">', page)
            titles.add(re.search(r"<title>(.*?)</title>", page, re.S)[1])
            descriptions.add(re.search(r'<meta name="description" content="(.*?)">', page, re.S)[1])
        self.assertEqual((len(titles), len(descriptions)), (len(urls), len(urls)))

    def test_google_verification_tag(self):
        self.assertNotContains(self.client.get("/about/"), "google-site-verification")
        with override_settings(GOOGLE_SITE_VERIFICATION="abc123"):
            self.assertContains(self.client.get("/about/"), '<meta name="google-site-verification" content="abc123">')
