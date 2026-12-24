import json
import shutil
import tempfile
from io import BytesIO
from unittest.mock import patch

import httpx2
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from django.urls import reverse
from google.genai import types
from PIL import Image

from diagnosis import ai_checker
from diagnosis.models import Crop, DiagnosisLog, Disease, PhotoCheck

from .test_kisankart import PW, SeededTestCase

MEDIA = tempfile.mkdtemp()


def jpeg(size=(60, 40), exif=None):
    out = BytesIO()
    Image.new("RGB", size, (60, 140, 60)).save(out, "JPEG", **({"exif": exif} if exif else {}))
    return out.getvalue()


def upload(data=None, name="leaf.jpg"):
    return SimpleUploadedFile(name, data or jpeg(), content_type="image/jpeg")


def reading(**kw):
    base = dict(photo_usable=True, photo_problem="", crop_id="paddy", outcome="listed_problem", candidates=[],
                severity="heavy", observation="Patton par dhabbe hain.", other_problem="", better_photo_tip="")
    base.update(kw)
    return ai_checker.PhotoReading(**base)


def candidate(disease, confidence="high"):
    return {"disease_id": disease.slug, "confidence": confidence, "signs_seen": "Aankh jaise dhabbe."}


def gemini_reply(text, finish="STOP"):
    parts = [{"text": text}] if text else []
    return {"candidates": [{"content": {"role": "model", "parts": parts}, "finishReason": finish}]}


@override_settings(GEMINI_API_KEY="test-key", MEDIA_ROOT=MEDIA, AI_CHECKER_DAILY_LIMIT=10)
class PhotoCheckTests(SeededTestCase):
    @classmethod
    def tearDownClass(cls):
        super().tearDownClass()
        shutil.rmtree(MEDIA, ignore_errors=True)

    def setUp(self):
        self.client.login(username="ramesh", password=PW)
        self.blast, self.other = Disease.objects.filter(crop__slug="paddy", cause="fungal")[:2]

    def check(self, answer, finish="STOP", **data):
        response = types.GenerateContentResponse.model_validate(gemini_reply(answer and answer.model_dump_json(), finish))
        with patch.object(ai_checker, "_ask_gemini", return_value=response) as self.ask:
            return self.client.post(reverse("diagnosis:photo_check"), {"photos": [upload()], **data}, follow=True)

    def test_login_needed(self):
        self.client.logout()
        r = self.client.get(reverse("diagnosis:photo_check"))
        self.assertIn(reverse("accounts:login_farmer"), r.url)

    def test_sure_answer_shows_steps_and_our_products(self):
        r = self.check(reading(candidates=[candidate(self.blast)]), crop="paddy")
        self.assertContains(r, self.blast.name)
        self.assertContains(r, "Ab kya karein")
        rec = self.blast.recommendations.first()
        self.assertContains(r, rec.product.name)
        self.assertContains(r, rec.dose)
        self.assertContains(r, "Aapki photo ke hisaab se", count=1)
        self.assertEqual(DiagnosisLog.objects.filter(user__username="ramesh").first().top_disease, self.blast)

    def test_every_disease_gets_steps(self):
        from diagnosis.treatment import build_steps
        for d in Disease.objects.prefetch_related("recommendations__product__brand"):
            for severity in ("light", "moderate", "heavy", "unknown"):
                self.assertGreaterEqual(len(build_steps(d, list(d.recommendations.all()), severity)), 5, d)

    def test_unsure_answer_shows_no_product(self):
        r = self.check(reading(candidates=[candidate(self.blast, "medium"), candidate(self.other, "low")]))
        self.assertContains(r, "poora yakeen nahi")
        self.assertContains(r, self.other.name)
        self.assertNotContains(r, "Is bimari ke products")

    def test_two_high_answers_are_not_sure(self):
        self.check(reading(candidates=[candidate(self.blast), candidate(self.other)]))
        self.assertFalse(PhotoCheck.objects.get().sure)

    def test_different_crop_is_not_sure(self):
        r = self.check(reading(candidates=[candidate(self.blast)]), crop="mango")
        self.assertContains(r, "alag lag rahi hai")
        self.assertNotContains(r, "Is bimari ke products")

    def test_unknown_or_wrong_crop_disease_is_dropped(self):
        mango = Disease.objects.filter(crop__slug="mango").first()
        made_up = {"disease_id": "made-up", "confidence": "high", "signs_seen": ""}
        r = self.check(reading(candidates=[made_up, candidate(mango)]))
        self.assertContains(r, "pakki nahi hui")

    def test_healthy_other_and_unclear(self):
        self.assertContains(self.check(reading(outcome="healthy")), "koi bimari nahi dikhi")
        r = self.check(reading(outcome="other_problem", other_problem="Keede lage hain."))
        self.assertContains(r, "Keede lage hain.")
        r = self.check(reading(photo_usable=False, candidates=[candidate(self.blast)], photo_problem="Photo dhundhli hai."))
        self.assertContains(r, "Photo dhundhli hai.")
        self.assertNotContains(r, self.blast.name)

    def test_refused_answer_saves_nothing(self):
        with self.assertLogs("diagnosis.ai_checker", "ERROR"):
            r = self.check(None, finish="SAFETY")
        self.assertContains(r, "jawab nahi de paya")
        self.assertFalse(PhotoCheck.objects.exists())

    def test_bad_uploads_never_reach_the_ai(self):
        for photos in ([upload(b"not a photo")], [upload() for _ in range(4)], []):
            r = self.check(reading(), photos=photos)
            self.assertEqual(r.status_code, 200)
            self.ask.assert_not_called()
        self.assertFalse(PhotoCheck.objects.exists())

    @override_settings(AI_CHECKER_DAILY_LIMIT=1)
    def test_daily_limit(self):
        self.check(reading(outcome="healthy"))
        r = self.check(reading(outcome="healthy"))
        self.ask.assert_not_called()
        self.assertContains(r, "limit poori")

    @override_settings(GEMINI_API_KEY="")
    def test_without_key_page_explains(self):
        self.assertContains(self.client.get(reverse("diagnosis:photo_check")), "API key set nahi hui")

    def test_result_is_private(self):
        self.check(reading(outcome="healthy"))
        url = reverse("diagnosis:photo_result", args=[PhotoCheck.objects.get().pk])
        self.client.login(username="gurpreet", password=PW)
        self.assertEqual(self.client.get(url).status_code, 404)

    def test_photo_is_turned_shrunk_and_stripped(self):
        exif = Image.Exif()
        exif[0x0112] = 6  # taken with the phone held upright
        exif[0x010F] = "PhoneMaker"
        out = Image.open(BytesIO(ai_checker.prepare_photo(upload(jpeg((4000, 3000), exif)))))
        self.assertEqual(out.size, (1500, 2000))
        self.assertFalse(dict(out.getexif()))


@override_settings(GEMINI_API_KEY="test-key", AI_CHECKER_MODELS=["model-a", "model-b"])
class GeminiRequestTests(SeededTestCase):
    """Runs the real SDK against a fake server, so the request and reply shapes are checked."""

    def run_with(self, *replies):
        self.sent = []
        queue = list(replies)

        def server(request):
            self.sent.append(request)
            status, body = queue.pop(0)
            return httpx2.Response(status, json=body)

        real = types.HttpOptions

        def options(**kw):
            return real(httpx_client=httpx2.Client(transport=httpx2.MockTransport(server)), **kw)

        with patch.object(ai_checker.types, "HttpOptions", options):
            try:
                return ai_checker.check_photos([jpeg()], Crop.objects.get(slug="paddy"))
            except ai_checker.CheckerError as e:
                return e

    def good(self):
        self.blast = Disease.objects.filter(crop__slug="paddy").first()
        return 200, gemini_reply(reading(candidates=[candidate(self.blast)]).model_dump_json())

    def error(self, code, message="problem"):
        return code, {"error": {"code": code, "message": message, "status": "X"}}

    def test_request_and_answer(self):
        result = self.run_with(self.good())
        self.assertTrue(result["sure"])
        self.assertEqual(result["candidates"][0]["disease"], self.blast)
        self.assertIn("model-a:generateContent", str(self.sent[0].url))
        body = json.loads(self.sent[0].content)
        self.assertEqual(body["contents"][0]["parts"][0]["inlineData"]["mime_type"], "image/jpeg")
        config = body["generationConfig"]
        self.assertEqual(config["thinkingConfig"]["thinking_level"], "HIGH")
        self.assertEqual(config["responseMimeType"], "application/json")
        self.assertIn("candidates", config["responseJsonSchema"]["properties"])
        for d in Disease.objects.all():
            self.assertIn(d.slug, body["systemInstruction"]["parts"][0]["text"])

    def test_second_model_answers_when_free_quota_is_used_up(self):
        with self.assertLogs("diagnosis.ai_checker", "WARNING"):
            result = self.run_with(self.error(429), self.good())
        self.assertTrue(result["sure"])
        self.assertIn("model-b:generateContent", str(self.sent[1].url))

    def test_problems_become_clear_messages(self):
        cases = [
            ([self.error(400, "API key not valid. Please pass a valid API key.")], "API key sahi nahi"),
            ([self.error(403)], "API key sahi nahi"),
            ([self.error(429), self.error(429)], "limit abhi poori"),
            ([self.error(503), self.error(503)], "Thodi der baad"),
            ([(200, gemini_reply('{"photo_usable": tr'))], "adhoora"),
            ([(200, gemini_reply('{"photo', "MAX_TOKENS"))], "jawab nahi de paya"),
            ([(200, {"promptFeedback": {"blockReason": "SAFETY"}})], "jawab nahi de paya"),
        ]
        for replies, expected in cases:
            with self.assertLogs("diagnosis.ai_checker", "WARNING"):
                result = self.run_with(*replies)
            self.assertIsInstance(result, ai_checker.CheckerError)
            self.assertIn(expected, str(result))
