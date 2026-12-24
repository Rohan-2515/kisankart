from django import forms

from .models import Crop

MAX_PHOTOS = 3
MAX_PHOTO_MB = 10


class MultiplePhotoInput(forms.ClearableFileInput):
    allow_multiple_selected = True


class MultiplePhotoField(forms.ImageField):
    """One to MAX_PHOTOS pictures. Each is checked to be a real image."""
    widget = MultiplePhotoInput

    def clean(self, data, initial=None):
        files = data if isinstance(data, (list, tuple)) else [data]
        files = [f for f in files if f]
        if not files:
            raise forms.ValidationError("Kam se kam ek photo chunein.")
        if len(files) > MAX_PHOTOS:
            raise forms.ValidationError(f"Ek baar mein {MAX_PHOTOS} photo tak hi daalein.")
        cleaned = []
        for f in files:
            if f.size > MAX_PHOTO_MB * 1024 * 1024:
                raise forms.ValidationError(f"Har photo {MAX_PHOTO_MB} MB se chhoti honi chahiye.")
            photo = super().clean(f, initial)
            if photo.image.format not in ("JPEG", "PNG", "WEBP", "MPO"):
                raise forms.ValidationError("JPG, PNG ya WEBP photo daalein.")
            cleaned.append(photo)
        return cleaned


class PhotoCheckForm(forms.Form):
    photos = MultiplePhotoField(error_messages={"invalid_image": "Ye file photo nahi hai. JPG ya PNG photo daalein."})
    crop = forms.ModelChoiceField(Crop.objects.all(), required=False, to_field_name="slug",
                                  empty_label="Pata nahi / AI khud pehchane")
