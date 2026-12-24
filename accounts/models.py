from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        FARMER = "farmer", "Farmer"
        SHOPKEEPER = "shopkeeper", "Fertilizer shop"
        ADMIN = "admin", "Administrator"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.FARMER)
    phone = models.CharField(max_length=15, blank=True)
    village = models.CharField(max_length=100, blank=True)
    district = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, blank=True)
    pincode = models.CharField(max_length=6, blank=True)
    land_acres = models.DecimalField(max_digits=7, decimal_places=2, null=True, blank=True)

    @property
    def is_farmer(self):
        return self.role == self.Role.FARMER

    @property
    def is_shopkeeper(self):
        return self.role == self.Role.SHOPKEEPER

    @property
    def is_site_admin(self):
        return self.role == self.Role.ADMIN or self.is_superuser

    def __str__(self):
        return self.get_full_name() or self.username


class Shop(models.Model):
    owner = models.OneToOneField(User, on_delete=models.CASCADE, related_name="shop")
    name = models.CharField(max_length=150)
    licence_no = models.CharField("Fertilizer licence no.", max_length=60, unique=True)
    gst_no = models.CharField("GSTIN", max_length=15, blank=True)
    phone = models.CharField(max_length=15)
    address = models.CharField(max_length=255)
    district = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=6)
    is_approved = models.BooleanField(default=False)
    is_demo = models.BooleanField("Sample shop", default=False,
                                  help_text="Made-up shop. Farmers see that its prices are samples and nothing is delivered.")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return f"{self.name}, {self.district}"
