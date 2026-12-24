from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse

from core.views import NUTRIENTS, RING_PRODUCTS


class HomePageTests(TestCase):
    def test_works_before_any_data_is_loaded(self):
        self.assertEqual(self.client.get(reverse("core:home")).status_code, 200)

    def test_story_uses_real_products_and_opens_the_finder(self):
        call_command("seed_kisankart", verbosity=0)
        response = self.client.get(reverse("core:home"))
        self.assertEqual(len(response.context["ring"]), len(RING_PRODUCTS))
        self.assertTrue(all(n["product"] for n in response.context["nutrients"]))
        self.assertEqual(len(response.context["nutrients"]), len(NUTRIENTS))
        sign = response.context["story_sign"]
        self.assertContains(response, f"?crop=pomegranate&amp;s={sign.pk}")
        finder = self.client.get(reverse("diagnosis:finder"), {"crop": "pomegranate", "s": sign.pk})
        self.assertEqual(finder.context["results"][0]["disease"], response.context["story"])
