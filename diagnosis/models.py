from django.conf import settings
from django.db import models


class Crop(models.Model):
    name = models.CharField(max_length=60, unique=True)
    hindi_name = models.CharField(max_length=60, blank=True)
    slug = models.SlugField(unique=True)
    emoji = models.CharField(max_length=8, blank=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Symptom(models.Model):
    text = models.CharField(max_length=200, unique=True)
    hindi_text = models.CharField(max_length=200, blank=True)
    plant_part = models.CharField(max_length=30, blank=True)

    class Meta:
        ordering = ["plant_part", "text"]

    def __str__(self):
        return self.text


class Disease(models.Model):
    class Cause(models.TextChoices):
        FUNGAL = "fungal", "Fungal disease"
        BACTERIAL = "bacterial", "Bacterial disease"
        DEFICIENCY = "deficiency", "Nutrient deficiency"

    crop = models.ForeignKey(Crop, on_delete=models.CASCADE, related_name="diseases")
    name = models.CharField(max_length=120)
    hindi_name = models.CharField(max_length=120, blank=True)
    slug = models.SlugField(max_length=150, unique=True)
    cause = models.CharField(max_length=20, choices=Cause.choices)
    pathogen = models.CharField(max_length=150, blank=True)
    description = models.TextField()
    symptoms = models.ManyToManyField(Symptom, related_name="diseases")
    prevention = models.TextField(blank=True)

    class Meta:
        ordering = ["crop__name", "name"]
        unique_together = ("crop", "name")

    def __str__(self):
        return f"{self.name} ({self.crop})"


class Recommendation(models.Model):
    class Tier(models.IntegerChoices):
        STRONG = 1, "Most powerful (for heavy attack)"
        MEDIUM = 2, "Medium (for moderate attack)"
        MILD = 3, "Mild (for light or early attack)"

    disease = models.ForeignKey(Disease, on_delete=models.CASCADE, related_name="recommendations")
    product = models.ForeignKey("catalog.Product", on_delete=models.CASCADE, related_name="recommendations")
    dose = models.CharField(max_length=200)
    method = models.CharField(max_length=120, blank=True)
    tier = models.PositiveSmallIntegerField(choices=Tier.choices, default=Tier.MEDIUM,
                                            help_text="How strong this product is for the problem")
    priority = models.PositiveSmallIntegerField(default=1, help_text="Order inside the tier, 1 = first choice")

    class Meta:
        ordering = ["tier", "priority"]
        unique_together = ("disease", "product")

    def __str__(self):
        return f"{self.product} for {self.disease}"


class DiagnosisLog(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE)
    symptoms = models.ManyToManyField(Symptom)
    top_disease = models.ForeignKey(Disease, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
