from django.contrib import admin

from .models import Crop, DiagnosisLog, Disease, Recommendation, Symptom


class RecommendationInline(admin.TabularInline):
    model = Recommendation
    extra = 1
    fields = ("product", "tier", "dose", "method", "priority")
    autocomplete_fields = ("product",)


@admin.register(Crop)
class CropAdmin(admin.ModelAdmin):
    list_display = ("name", "hindi_name", "emoji")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Symptom)
class SymptomAdmin(admin.ModelAdmin):
    list_display = ("text", "plant_part", "hindi_text")
    list_filter = ("plant_part",)
    search_fields = ("text",)


@admin.register(Disease)
class DiseaseAdmin(admin.ModelAdmin):
    list_display = ("name", "crop", "cause", "pathogen")
    list_filter = ("crop", "cause")
    search_fields = ("name", "pathogen")
    filter_horizontal = ("symptoms",)
    prepopulated_fields = {"slug": ("name",)}
    inlines = [RecommendationInline]


@admin.register(DiagnosisLog)
class DiagnosisLogAdmin(admin.ModelAdmin):
    list_display = ("crop", "top_disease", "user", "created_at")
    list_filter = ("crop",)
