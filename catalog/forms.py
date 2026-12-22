from django import forms

from .models import Listing, Product


class ListingForm(forms.ModelForm):
    class Meta:
        model = Listing
        fields = ("product", "price", "stock")

    def __init__(self, *args, shop=None, **kwargs):
        super().__init__(*args, **kwargs)
        qs = Product.objects.filter(is_active=True).select_related("brand")
        if shop and not self.instance.pk:
            qs = qs.exclude(listings__shop=shop)
        if self.instance.pk:
            self.fields["product"].disabled = True
        self.fields["product"].queryset = qs
        self.fields["price"].min_value = 1
