# KisanKart

A Django website where farmers find out what is wrong with their crop and buy the right
**branded** fertiliser or fungicide from a verified local shop.

## What's inside

| Part | Where |
|---|---|
| Home page (2 scroll sections: hero + portal picker) | `/` |
| Branded product catalog with official product photos | `/fertilizers/` |
| Crop disease finder (22 crops incl. 10 fruits, 79 diseases and deficiencies) | `/disease-finder/` |
| Disease library | `/disease-finder/library/` |
| Farmer registration and login | `/accounts/register/farmer/`, `/accounts/login/farmer/` |
| Fertilizer shop registration (with dealer licence) and login | `/accounts/register/shop/`, `/accounts/login/shop/` |
| Admin login and admin panel (approve shops, farmers, products, orders, diseases) | `/accounts/login/admin/`, `/panel/` |
| Django database admin (add/edit everything) | `/django-admin/` |
| Farmer: cart, cash-on-delivery checkout, my orders | `/orders/` |
| Shop: stock and prices, order handling | `/fertilizers/shop/stock/`, `/orders/shop/` |

Each login page only accepts its own account type: a farmer can't sign in on the shop
or admin page, and so on.

## Run it (Windows, macOS or Linux)

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate      macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_kisankart        # loads products, diseases and demo accounts
python manage.py runserver
```

Open http://127.0.0.1:8000

### Demo accounts (password for all: `kisan@123`)

| Role | Username | Log in at |
|---|---|---|
| Admin | `admin` | /accounts/login/admin/ |
| Farmer | `ramesh`, `gurpreet` | /accounts/login/farmer/ |
| Shop (approved) | `kisanagro`, `punjabkhad` | /accounts/login/shop/ |
| Shop (waiting for approval) | `jaikisan` | /accounts/login/shop/ |

Demo shops, their prices and stock are made up for testing. Change the passwords
before putting the site online. To load only the real catalog and diseases without
demo accounts, run `python manage.py seed_kisankart --no-demo`.

## Products and images

* 147 real products: fertilisers from **IFFCO**, **Coromandel** (Gromor, Godavari and
  its fungicides) and **Mahadhan** (Deepak Fertilisers group), plus fungicides and
  bactericides for fruit crops from **Bayer**, **Tata Rallis**, **Dhanuka** and **Aries Agro**.
  Names, grades, pack sizes and uses come from each manufacturer's own product page.
  The list lives in `catalog/seed_data.py`.
* **Images are linked, not copied.** Each product stores the address of its photo on the
  manufacturer's official website (`image_url`) plus a link to the official product page.
  Manufacturer photos are copyrighted, so the project does not include copies of them.
  If a photo ever stops loading, the card shows the product grade instead.
  The admin can upload an own photo for any product (`image` field), which then
  takes priority.
* MRP is filled in only where the Government fixes it (urea ₹266.50 per 45 kg bag,
  DAP ₹1,350 per 50 kg bag) or the manufacturer prints it (IFFCO Nano Urea Plus,
  Nano DAP). Every shop sets its own selling price.

## Disease finder

`diagnosis/seed_data.py` holds 79 crop problems: fungal diseases (blast, rust, late
blight, powdery mildew, tikka...) and nutrient deficiencies (zinc/khaira, boron,
calcium/blossom end rot, iron, sulphur, magnesium, potash, nitrogen). Each has
symptoms in English and Hindi and a ranked list of branded products with dose.
Fruit crops covered: mango, banana, grapes, pomegranate, citrus, apple, papaya, guava,
litchi and sapota (chiku), including bacterial diseases (canker, pomegranate telya).

Every recommendation has a **level** (`tier`): 1 = most powerful (heavy attack),
2 = medium, 3 = mild (light or early attack / preventive). The disease page and the
finder show products grouped under these three levels.

Fungicide doses are from the manufacturers' labels; where a dose comes from an
ICAR / TNAU / NHB advisory instead, it says "KVK advisory". Diseases caused by fungi
are treated with fungicides, because fertiliser alone does not cure them.

The finder scores each problem by how many of its signs the farmer ticked and how
much of what they ticked it explains (`diagnosis/logic.py`).

## Tests

```bash
python manage.py test tests
```
