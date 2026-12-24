from datetime import timedelta

from django.conf import settings
from django.contrib.auth.decorators import login_required
from django.core.files.base import ContentFile
from django.db import transaction
from django.db.models import Count, Min, Prefetch, Q
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone

from catalog.models import Listing
from . import ai_checker
from .forms import PhotoCheckForm
from .logic import rank_diseases
from .models import CheckedPhoto, Crop, DiagnosisLog, Disease, PhotoCheck, Symptom
from .treatment import SEVERITY_LABEL, build_steps, suggested_tier


def _recs(disease):
    stocked = Listing.objects.filter(shop__is_approved=True, stock__gt=0)
    return (disease.recommendations.select_related("product__brand", "product__category")
            .annotate(best_price=Min("product__listings__price", filter=Q(product__listings__in=stocked)),
                      shop_count=Count("product__listings", filter=Q(product__listings__in=stocked))))


def finder(request):
    crops = Crop.objects.annotate(n=Count("diseases")).filter(n__gt=0)
    crop = None
    symptoms = []
    results = None
    selected = []
    crop_slug = request.GET.get("crop")
    if crop_slug:
        crop = get_object_or_404(Crop, slug=crop_slug)
        symptoms = Symptom.objects.filter(diseases__crop=crop).distinct().order_by("plant_part", "text")
        selected = [int(x) for x in request.GET.getlist("s") if x.isdigit()]
        if selected:
            results = rank_diseases(crop, selected)[:3]
            for r in results:
                r["recs"] = _recs(r["disease"])
            log = DiagnosisLog.objects.create(
                user=request.user if request.user.is_authenticated else None, crop=crop,
                top_disease=results[0]["disease"] if results else None)
            log.symptoms.set(Symptom.objects.filter(pk__in=selected))
    return render(request, "diagnosis/finder.html", {
        "crops": crops, "crop": crop, "symptoms": symptoms, "selected": selected, "results": results,
    })


def library(request):
    crops = Crop.objects.prefetch_related(Prefetch("diseases", queryset=Disease.objects.order_by("cause", "name")))
    crops = [c for c in crops if c.diseases.all()]
    return render(request, "diagnosis/library.html", {"crops": crops})


def disease_detail(request, slug):
    disease = get_object_or_404(Disease.objects.select_related("crop"), slug=slug)
    return render(request, "diagnosis/disease.html", {"disease": disease, "recs": _recs(disease)})


def _save_check(user, chosen_crop, photos, result):
    crop = result["crop"] or chosen_crop
    top = result["candidates"][0]["disease"] if result["candidates"] else None
    with transaction.atomic():
        check = PhotoCheck.objects.create(
            user=user, crop=crop, top_disease=top, outcome=result["outcome"], sure=result["sure"],
            severity=result["severity"],
            details={
                "candidates": [{"slug": c["disease"].slug, "confidence": c["confidence"], "signs": c["signs"]}
                               for c in result["candidates"]],
                **{k: result[k] for k in ("crop_mismatch", "observation", "other_problem", "photo_problem",
                                          "better_photo_tip")},
            })
        for data in photos:
            CheckedPhoto(check_run=check).image.save("photo.jpg", ContentFile(data), save=True)
        if crop:
            DiagnosisLog.objects.create(user=user, crop=crop, top_disease=top if result["sure"] else None)
    return check


@login_required
def photo_check(request):
    since = timezone.now() - timedelta(days=1)
    used = PhotoCheck.objects.filter(user=request.user, created_at__gte=since).count()
    left = max(settings.AI_CHECKER_DAILY_LIMIT - used, 0)
    form = PhotoCheckForm(request.POST or None, request.FILES or None)
    if request.method == "POST" and form.is_valid():
        if not left:
            form.add_error(None, "Aaj ki photo check limit poori ho gayi. Kal phir try karein.")
        else:
            try:
                photos = [ai_checker.prepare_photo(f) for f in form.cleaned_data["photos"]]
                result = ai_checker.check_photos(photos, form.cleaned_data["crop"])
            except ai_checker.CheckerError as e:
                form.add_error(None, str(e))
            except OSError:
                form.add_error("photos", "Photo khul nahi rahi. Doosri photo daalein.")
            else:
                check = _save_check(request.user, form.cleaned_data["crop"], photos, result)
                return redirect("diagnosis:photo_result", pk=check.pk)
    return render(request, "diagnosis/photo_check.html", {
        "form": form, "left": left, "configured": ai_checker.is_configured(),
        "recent": PhotoCheck.objects.filter(user=request.user).select_related("crop", "top_disease")[:5],
    })


@login_required
def photo_result(request, pk):
    check = get_object_or_404(PhotoCheck.objects.select_related("crop").prefetch_related("photos"),
                              pk=pk, user=request.user)
    saved = check.details.get("candidates", [])
    diseases = {d.slug: d for d in Disease.objects.filter(slug__in=[c["slug"] for c in saved])
                .select_related("crop").prefetch_related("symptoms")}
    candidates = [{**c, "disease": diseases[c["slug"]]} for c in saved if c["slug"] in diseases]
    context = {"check": check, "candidates": candidates, "severity_label": SEVERITY_LABEL.get(check.severity)}
    if check.sure and candidates:
        recs = list(_recs(candidates[0]["disease"]))
        context.update(main=candidates[0], recs=recs, suggested=suggested_tier(recs, check.severity),
                       steps=build_steps(candidates[0]["disease"], recs, check.severity))
    return render(request, "diagnosis/photo_result.html", context)
