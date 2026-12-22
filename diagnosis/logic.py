"""Rank a crop's known problems against the symptoms a farmer ticked."""


def rank_diseases(crop, symptom_ids):
    chosen = set(symptom_ids)
    results = []
    for disease in crop.diseases.prefetch_related("symptoms"):
        own = {s.pk for s in disease.symptoms.all()}
        matched = own & chosen
        if not matched:
            continue
        # How much of the disease's picture is present, and how much of what the
        # farmer saw it explains. Both matter, so take their average.
        coverage = len(matched) / len(own)
        explains = len(matched) / len(chosen)
        score = round(100 * (0.6 * coverage + 0.4 * explains))
        results.append({"disease": disease, "score": score, "matched": len(matched), "total": len(own)})
    results.sort(key=lambda r: (-r["score"], r["disease"].name))
    return results
