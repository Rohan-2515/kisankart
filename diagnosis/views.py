from django.db.models import Count, Min, Prefetch, Q
from django.shortcuts import get_object_or_404, render

from catalog.models import Listing
from .logic import rank_diseases
from .models import Crop, DiagnosisLog, Disease, Recommendation, Symptom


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
