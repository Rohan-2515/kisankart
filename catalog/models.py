from django.db import models
from django.urls import reverse


class Brand(models.Model):
    name = models.CharField(max_length=80, unique=True)
    manufacturer = models.CharField(max_length=150)
    website = models.URLField()
    slug = models.SlugField(unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Category(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(unique=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name


class Product(models.Model):
    brand = models.ForeignKey(Brand, on_delete=models.PROTECT, related_name="products")
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=160, unique=True)
    grade = models.CharField("Grade / NPK", max_length=40, blank=True,
                             help_text="e.g. 10-26-26 or 46-0-0. Shown on the product tile.")
    composition = models.TextField(blank=True)
    description = models.TextField(blank=True)
    suitable_crops = models.CharField(max_length=255, blank=True)
    dosage = models.TextField("How to use / dosage", blank=True)
    pack_size = models.CharField(max_length=80, blank=True)
    mrp = models.DecimalField("Indicative MRP (₹)", max_digits=9, decimal_places=2, null=True, blank=True,
                              help_text="Indicative only. Each shop sets its own selling price.")
    image_url = models.URLField("Official image URL", max_length=500, blank=True,
                                help_text="Product photo on the manufacturer's own website (linked, not copied).")
    image = models.ImageField(upload_to="products/", blank=True,
                              help_text="Optional uploaded photo. Used instead of the official image URL.")
    official_url = models.URLField("Manufacturer product page", max_length=500, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["brand__name", "name"]

    def __str__(self):
        return f"{self.brand.name} {self.name}"

    def get_absolute_url(self):
        return reverse("catalog:detail", args=[self.slug])

    @property
    def photo(self):
        if self.image:
            return self.image.url
        return self.image_url

    @property
    def tile_label(self):
        return self.grade or "".join(w[0] for w in self.name.split()[:2]).upper()


class Listing(models.Model):
    """A shop's offer for a catalog product: its own price and stock."""
    shop = models.ForeignKey("accounts.Shop", on_delete=models.CASCADE, related_name="listings")
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="listings")
    price = models.DecimalField("Selling price (₹)", max_digits=9, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("shop", "product")
        ordering = ["price"]

    def __str__(self):
        return f"{self.product} @ {self.shop.name}"
