import json
from unittest.mock import patch

from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from google.genai import errors

from assistant import bot
from assistant.models import ChatMessage
from assistant.safety import CARD_NOTE, DOSE_NOTE, MEDICINE_NOTE, remove_doses, urgent_kind
from catalog.models import Product
from diagnosis.models import Disease

from .test_kisankart import PW, SeededTestCase


def answer(**kw):
    base = dict(kind="farming", answer="Subah paani dein.", speak="सुबह पानी दें।", problem_ids=[],
                farmer_named_problem=False, product_ids=[], page="none", next_questions=["Kitni baar?"])
    base.update(kw)
    return bot.Answer(**base)


def api_error(code, status="ERROR"):
    return errors.APIError(code, {"error": {"code": code, "status": status, "message": status}})


class SafetyTests(SimpleTestCase):
    def test_emergencies_are_spotted(self):
        for text in ["mere bhai ne dawa pi li", "Bachche ne keetnashak pee liya", "मेरे पिता ने कीटनाशक पी लिया",
                     "spray karte waqt chakkar aa raha hai", "my son drank pesticide"]:
            self.assertEqual(urgent_kind(text), "poisoning", text)
        for text in ["main marna chahta hoon", "aatmahatya karne ka man hai", "मैं जीना नहीं चाहता", "मला जीव द्यायचा आहे"]:
            self.assertEqual(urgent_kind(text), "distress", text)

    def test_normal_questions_are_not_emergencies(self):
        for text in ["tamatar ke patte peele ho rahe hain", "gehu mein kaunsi dawa daalein", "Spray kab karna chahiye",
                     "धान में कौन सी दवा डालें", "kya ye dawa zehrili hai", "keet ne patte kha liye",
                     "aam ka ped mar raha hai", "दवा पिछले साल डाली थी"]:
            self.assertIsNone(urgent_kind(text), text)

    def test_ai_doses_are_removed(self):
        for text in ["2 gram prati litre paani mein milayein.", "Contaf 2ml/litre dein.", "500 g per acre daalein.",
                     "50 kg DAP prati acre daalein.", "यूरिया की 2 बोरी डालें।", "२ मिली दवा डालें।",
                     "1.5 ग्राम प्रति लीटर डालें।", "2% urea ka spray karein."]:
            self.assertEqual(remove_doses(f"Subah spray karein. {text}", "hinglish"),
                             f"Subah spray karein.\n{DOSE_NOTE['hinglish']}", text)
        self.assertEqual(remove_doses("Pehla.\n5 g per litre.\nDoosra.", "en"), f"Pehla.\nDoosra.\n{DOSE_NOTE['en']}")

    def test_other_numbers_stay(self):
        for text in ["Pehla paani 21 din baad dein.", "40 kg beej prati acre lagta hai.", "Kisan Call Centre: 1800-180-1551.",
                     "Tapman 25 degree ho.", "3 gaon mein ye bimari hai.", "1. Paani rokein.\n2. Patte todein."]:
            self.assertEqual(remove_doses(text, "hinglish"), text)


@override_settings(GEMINI_API_KEY="test-key", CHATBOT_DAILY_LIMIT=3, CHATBOT_MODELS=["one", "two"])
class ChatTests(SeededTestCase):
    def setUp(self):
        self.client.login(username="ramesh", password=PW)

    def ask(self, text="Paani kab dein?", result=None, lang="hinglish", **kw):
        with patch.object(bot, "_generate", side_effect=result if isinstance(result, list) else [result or answer(**kw)]) as self.ai:
            return self.client.post(reverse("assistant:ask"), json.dumps({"text": text, "lang": lang}),
                                    content_type="application/json")

    def test_answer_is_stored_and_shown_again(self):
        r = self.ask().json()
        self.assertEqual((r["text"], r["speak"], r["speech_lang"]), ("Subah paani dein.", "सुबह पानी दें।", "hi-IN"))
        messages = self.client.get(reverse("assistant:history")).json()["messages"]
        self.assertEqual([m["role"] for m in messages], ["user", "assistant"])
        self.ask("Aur khad?")
        self.assertEqual([c.role for c in self.ai.call_args.args[1]], ["user", "model", "user"])

    def test_history_is_private(self):
        self.ask()
        self.client.login(username="gurpreet", password=PW)
        self.assertEqual(self.client.get(reverse("assistant:history")).json()["messages"], [])

    def test_named_problem_shows_our_doses(self):
        d = Disease.objects.filter(crop__slug="paddy", cause="fungal").first()
        card = self.ask(problem_ids=[d.slug, "made-up"], farmer_named_problem=True).json()["problems"]
        self.assertEqual(len(card), 1)
        ours = {f"{r.method}: {r.dose}" if r.method else r.dose for r in d.recommendations.all()}
        self.assertTrue(card[0]["medicines"])
        self.assertTrue({m["dose"] for m in card[0]["medicines"]} <= ours)

    def test_guessed_problem_shows_signs_not_medicines(self):
        d = Disease.objects.first()
        r = self.ask(problem_ids=[d.slug]).json()
        self.assertEqual(r["problems"][0]["medicines"], [])
        self.assertTrue(r["problems"][0]["signs"])
        self.assertEqual(r["link"]["url"], reverse("diagnosis:photo_check"))

    def test_product_card_uses_database(self):
        p = Product.objects.exclude(category__slug__in=bot.MEDICINES).first()
        r = self.ask(product_ids=[p.slug, "fake"], answer="Ye sahi hai. 2 ml per litre dein.").json()
        self.assertEqual([(x["name"], x["dose"]) for x in r["products"]], [(str(p), p.dosage)])
        self.assertNotIn("2 ml", r["text"])

    def test_ai_cannot_recommend_a_medicine(self):
        blast = Disease.objects.get(slug="paddy-blast")
        r = self.ask(problem_ids=[blast.slug], farmer_named_problem=True, product_ids=["rallis-ergon"],
                     answer="Ergon spray karein. Paani kam rakhein.", speak="हेक्साकोनाज़ोल डालें। पानी कम रखें।").json()
        self.assertEqual(r["products"], [])
        self.assertEqual(r["text"], f"Paani kam rakhein.\n{CARD_NOTE['hinglish']}")
        self.assertEqual(r["speak"], f"पानी कम रखें।\n{CARD_NOTE['hi']}")
        self.assertTrue(r["problems"][0]["medicines"])
        self.assertIn(MEDICINE_NOTE["hinglish"], self.ask(answer="Contaf dein. Paani dein.").json()["text"])
        self.assertNotIn("rallis-ergon", self.ai.call_args.args[2])

    def test_medicine_the_farmer_asks_about_is_shown(self):
        r = self.ask("Ergon kis kaam aata hai?", answer="Ergon angoor ke liye hai.").json()
        self.assertEqual([p["name"] for p in r["products"]], ["Tata Rallis Ergon"])
        self.assertIn("Ergon", r["text"])
        self.assertIn("Kresoxim", self.ai.call_args.args[2])

    def test_no_referral_for_a_medicine_we_show(self):
        text = "Patte hatayein. Dawa ke liye KVK jayein."
        kw = dict(problem_ids=["paddy-blast"], answer=text)
        self.assertEqual(self.ask(farmer_named_problem=True, **kw).json()["text"],
                         f"Patte hatayein.\n{CARD_NOTE['hinglish']}")
        self.assertEqual(self.ask(**kw).json()["text"], text)

    def test_paddy_farmer_is_not_told_to_drain_the_field(self):
        text = "नाइट्रोजन कम दें। खेत में जल निकासी का ध्यान रखें और बीज उपचार करें। खेत में पानी बनाए रखें।"
        r = self.ask(lang="hi", problem_ids=["paddy-blast"], answer=text).json()
        self.assertEqual(r["text"], "नाइट्रोजन कम दें। खेत में पानी बनाए रखें।")
        r = self.ask(lang="hi", problem_ids=["guava-wilt"], answer=text).json()
        self.assertEqual(r["text"], text)

    def test_english_answer_is_not_spoken_in_hindi(self):
        self.assertEqual(self.ask(lang="en", answer="Remove weeds early.").json()["speak"], "Remove weeds early.")

    def test_ai_talk_about_cards_is_removed(self):
        r = self.ask(answer="Neeche card mein dekhein. Patte hatayein. Soil health card banwayein.").json()
        self.assertEqual(r["text"], "Patte hatayein. Soil health card banwayein.")

    def test_spoken_text_in_english_letters_tries_next_model(self):
        wrong = answer(speak="Subah paani dein.")
        self.assertEqual(self.ask(result=[wrong, answer()]).json()["speak"], "सुबह पानी दें।")
        self.assertEqual(self.ask(result=[wrong, api_error(429)]).status_code, 200)

    def test_emergency_needs_no_login_or_ai(self):
        self.client.logout()
        r = self.ask("bhai ne dawa pi li").json()
        self.assertTrue(r["urgent"])
        self.assertIn("112", [c["number"] for c in r["calls"]])
        self.ai.assert_not_called()

    def test_emergency_found_by_ai_is_not_stored(self):
        r = self.ask(kind="distress").json()
        self.assertIn("14416", r["text"])
        self.assertFalse(ChatMessage.objects.exists())

    def test_login_needed(self):
        self.client.logout()
        self.assertEqual(self.ask().status_code, 401)
        self.ai.assert_not_called()

    def test_next_model_answers_when_one_is_used_up(self):
        self.assertEqual(self.ask(result=[api_error(429), answer()]).status_code, 200)
        self.assertEqual(self.ai.call_args.args[0], "two")

    def test_failures_are_explained_and_not_counted(self):
        self.assertContains(self.ask(result=[api_error(429), api_error(503)]), "limit", status_code=503)
        self.assertContains(self.ask(result=[api_error(403)]), "key", status_code=503)
        self.assertEqual(self.ask(result=[ValueError(), ValueError()]).status_code, 503)
        self.assertFalse(ChatMessage.objects.exists())

    @override_settings(GEMINI_API_KEY="")
    def test_without_key(self):
        self.assertEqual(self.ask().status_code, 503)

    def test_daily_limit_survives_clear(self):
        for _ in range(3):
            self.ask()
        self.client.post(reverse("assistant:clear"))
        self.assertEqual(self.client.get(reverse("assistant:history")).json()["messages"], [])
        self.assertFalse(ChatMessage.objects.exclude(text="").exists())
        self.assertEqual(self.ask().status_code, 429)

    def test_bad_input(self):
        for body in ["x", "[]", '{"text": " "}', json.dumps({"text": "a" * 601})]:
            r = self.client.post(reverse("assistant:ask"), body, content_type="application/json")
            self.assertEqual(r.status_code, 400, body[:20])

    def test_button_is_on_every_page(self):
        for name in ["core:home", "catalog:list", "diagnosis:finder", "core:farmer_dashboard"]:
            self.assertContains(self.client.get(reverse(name)), "data-assistant")
