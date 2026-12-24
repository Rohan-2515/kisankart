from django import forms
from django.contrib.auth.forms import AuthenticationForm, UserCreationForm

from .models import Shop, User

INDIAN_STATES = [
    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Gujarat", "Haryana", "Himachal Pradesh",
    "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab",
    "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Other",
]
STATE_CHOICES = [("", "Select state")] + [(s, s) for s in INDIAN_STATES]


def _phone(value):
    digits = "".join(ch for ch in value if ch.isdigit())
    if len(digits) != 10 or digits[0] not in "6789":
        raise forms.ValidationError("Enter a 10-digit Indian mobile number.")
    return digits


class FarmerRegistrationForm(UserCreationForm):
    first_name = forms.CharField(label="Full name", max_length=150)
    phone = forms.CharField(label="Mobile number", max_length=15)
    village = forms.CharField(label="Village / town", max_length=100)
    district = forms.CharField(max_length=100)
    state = forms.ChoiceField(choices=STATE_CHOICES)
    pincode = forms.RegexField(regex=r"^\d{6}$", error_messages={"invalid": "Enter a 6-digit PIN code."})
    land_acres = forms.DecimalField(label="Land (acres)", required=False, min_value=0, max_digits=7, decimal_places=2)

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ("username", "first_name", "phone", "village", "district", "state", "pincode", "land_acres")
        labels = {"username": "Username"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Django puts the cursor in the username box, halfway down the form, so phones open the page scrolled.
        self.fields["username"].widget.attrs.pop("autofocus", None)

    def clean_phone(self):
        return _phone(self.cleaned_data["phone"])

    def save(self, commit=True):
        user = super().save(commit=False)
        user.role = User.Role.FARMER
        if commit:
            user.save()
        return user


class ShopkeeperAccountForm(UserCreationForm):
    first_name = forms.CharField(label="Owner's full name", max_length=150)
    email = forms.EmailField(required=False)

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ("username", "first_name", "email")

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["username"].widget.attrs.pop("autofocus", None)

    def save(self, commit=True):
        user = super().save(commit=False)
        user.role = User.Role.SHOPKEEPER
        if commit:
            user.save()
        return user


class ShopForm(forms.ModelForm):
    state = forms.ChoiceField(choices=STATE_CHOICES)
    pincode = forms.RegexField(regex=r"^\d{6}$", error_messages={"invalid": "Enter a 6-digit PIN code."})

    class Meta:
        model = Shop
        fields = ("name", "licence_no", "gst_no", "phone", "address", "district", "state", "pincode")
        labels = {"name": "Shop name"}
        help_texts = {"licence_no": "Your fertiliser dealer licence number. The admin checks it before approving the shop."}

    def clean_phone(self):
        return _phone(self.cleaned_data["phone"])

    def clean_gst_no(self):
        gst = self.cleaned_data["gst_no"].strip().upper()
        if gst and len(gst) != 15:
            raise forms.ValidationError("GSTIN has 15 characters.")
        return gst


class FarmerProfileForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ("first_name", "phone", "village", "district", "state", "pincode", "land_acres")
        labels = {"first_name": "Full name", "land_acres": "Land (acres)"}


class RoleLoginForm(AuthenticationForm):
    """Login form that only accepts users of one role."""
    role = None

    def confirm_login_allowed(self, user):
        super().confirm_login_allowed(user)
        ok = user.is_site_admin if self.role == "admin" else user.role == self.role
        if not ok:
            raise forms.ValidationError(
                "This account can't sign in here. Use the login page for your account type.",
                code="wrong_role",
            )


class FarmerLoginForm(RoleLoginForm):
    role = "farmer"


class ShopLoginForm(RoleLoginForm):
    role = "shopkeeper"


class AdminLoginForm(RoleLoginForm):
    role = "admin"
