"""Fixed, step by step advice for each kind of problem. No AI text is used here."""
from .models import Disease, Recommendation

SEVERITY_TIER = {
    "heavy": Recommendation.Tier.STRONG,
    "moderate": Recommendation.Tier.MEDIUM,
    "light": Recommendation.Tier.MILD,
}
SEVERITY_LABEL = {"heavy": "Zyada attack", "moderate": "Medium attack", "light": "Halka attack"}

_FIRST = {
    Disease.Cause.FUNGAL: ("Bimar hissa hatayein",
                           "Zyada kharab patte aur fal tod kar khet se door nasht karein. Unhe khet mein na chhodein."),
    Disease.Cause.BACTERIAL: ("Bimar hissa hatayein",
                              "Bimar tehni, patte aur fal sookhe mausam mein kaatein. Har paudhe ke baad auzaar saaf karein."),
    Disease.Cause.DEFICIENCY: ("Kami pakki karein",
                               "Ho sake to mitti ya patte ki jaanch KVK mein karayein. Ye poshan ki kami hai, fungicide ki zaroorat nahi."),
}


def suggested_tier(recs, severity):
    """The tier that fits the attack, or the nearest stronger one that has products."""
    tiers = {r.tier for r in recs}
    wanted = SEVERITY_TIER.get(severity)
    if wanted is None or not tiers:
        return None
    stronger = [t for t in tiers if t <= wanted]
    return max(stronger) if stronger else min(tiers)


def build_steps(disease, recs, severity):
    steps = [_FIRST[disease.cause]]
    tier = suggested_tier(recs, severity)
    pick = next((r for r in recs if r.tier == tier), None) or (recs[0] if recs else None)
    if pick:
        steps.append(("Sahi product chunein",
                      f"{SEVERITY_LABEL.get(severity, 'Is bimari')} ke liye: {pick.product.brand.name} {pick.product.name}. "
                      "Neeche diye products mein se sirf ek chunein, sabko ek saath na milayein."))
        how = f"{pick.method}: " if pick.method else ""
        steps.append(("Sahi matra mein daalein",
                      f"{how}{pick.dose}. Pehle packet ka label padhein aur usi ki matra maanein."))
    steps.append(("Suraksha rakhein",
                  "Dastane, mask aur poore kapde pehnein. Tez hawa, tez dhoop ya barish mein spray na karein. "
                  "Label par likhe din poore hone se pehle fasal na todein."))
    if disease.prevention:
        steps.append(("Aage ke liye bachav", disease.prevention))
    steps.append(("7 din baad phir dekhein",
                  "Nayi photo se dobara check karein. Fayda na dikhe to apne KVK ya krishi adhikari ko paudha dikhayein."))
    return [{"title": t, "text": x} for t, x in steps]
