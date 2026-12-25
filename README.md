# KisanKart

A Django website where farmers find out what is wrong with their crop and buy the right
**branded** fertiliser or fungicide from a verified local shop.

## What's inside

| Part | Where |
|---|---|
| Home page (2 scroll sections: hero + portal picker) | `/` |
| Branded product catalog with official product photos | `/fertilizers/` |
| Crop disease finder (22 crops incl. 10 fruits, 79 diseases and deficiencies) | `/disease-finder/` |
| AI disease finder: photo of a leaf or fruit, get the problem and what to do (login needed) | `/disease-finder/photo/` |
| Disease library | `/disease-finder/library/` |
| Farmer registration and login | `/accounts/register/farmer/`, `/accounts/login/farmer/` |
| Fertilizer shop registration (with dealer licence) and login | `/accounts/register/shop/`, `/accounts/login/shop/` |
| Admin login and admin panel (approve shops, farmers, products, orders, diseases) | `/accounts/login/admin/`, `/panel/` |
| Django database admin (add/edit everything) | `/django-admin/` |
| Farmer: cart, cash-on-delivery checkout, my orders | `/orders/` |
| Shop: stock and prices, order handling | `/fertilizers/shop/stock/`, `/orders/shop/` |

Each login page only accepts its own account type: a farmer can't sign in on the shop
or admin page, and so on.

## How it works

```mermaid
flowchart LR
    F[Farmer] -->|picks crop, ticks signs| D[Disease finder]
    D -->|ranked problems| R[Products in 3 levels with dose]
    R --> L[Shop listings: price and stock]
    L --> C[Cart and cash-on-delivery checkout]
    C --> O[Order per shop]
    S[Fertilizer shop] -->|sets price and stock| L
    S -->|confirms and delivers| O
    A[Admin] -->|approves licence| S
```

### Farmer

1. Picks a crop in the disease finder and ticks the signs seen on the plants (English and Hindi).
2. Gets the most likely problems with a match percentage, cause and prevention.
3. Sees branded products for that problem in three levels, with dose, and which approved shops stock them.
4. Adds products to the cart and checks out with cash on delivery. A cart with products
   from several shops becomes one order per shop.
5. Follows the order, and can cancel it while it is still pending. Cancelling puts the stock back.

### AI disease finder

1. The farmer uploads 1 to 3 photos and, if known, picks the crop.
2. `diagnosis/ai_checker.py` shrinks the photos, removes location data and sends them to Google Gemini
   (`gemini-4-hydrogen`, then `gemini-3.8-flash` and `gemini-3.6-flash` if it is busy or out of free quota) with the list of problems in our database.
3. Gemini may only pick from that list, or say "healthy", "something else" or "can't tell".
   Answers that don't match our data are dropped.
4. If Gemini is sure, the page shows step by step advice and products in 3 levels. If it is not sure, the
   farmer first compares the signs of the possible problems. No product is shown for problems outside the list.

Products, doses and steps never come from the AI. They come from the database and `diagnosis/treatment.py`.
No AI is right every time, so the page always says that the answer is an estimate and points to the KVK.
Every check is kept in `/django-admin/` under Photo checks, with its photos.

### Kisan Sahayak (chatbot with voice)

1. The 🎤 button on every page opens a chat window. The farmer types or speaks in Hinglish, Hindi, Marathi or English.
2. `assistant/bot.py` sends the question, the last few messages and our problem and product lists to Google Gemini.
   It starts with lighter free models than the photo check (`CHATBOT_MODELS`), because each model has its own daily quota.
3. Gemini writes the advice and picks problems and products by id. Names, doses and prices on the cards come from
   the database. The AI is not given our medicines: they are added
   only from the disease's own recommendations. A sentence where the AI writes a dose or a medicine is removed
   (`assistant/safety.py`).
4. If the farmer only described signs, the card shows signs to compare and the photo check, not medicines.
5. Poisoning and suicide risk are also spotted without the AI, and show emergency numbers even when nobody is logged in.
   These messages are not stored.

Speech to text and text to speech are the browser's own and free. Speaking needs Chrome or Edge, microphone
permission, and `localhost` or HTTPS. Each user gets 40 questions in 24 hours (`CHATBOT_DAILY_LIMIT`).

### Fertilizer shop

1. Registers with its fertilizer dealer licence number. Farmers can't see the shop until an admin approves it.
2. Chooses products from the catalog and sets its own price and stock.
3. Moves each order through its stages: pending, confirmed, out for delivery, delivered.
   A shop can cancel until the order goes out, which also puts the stock back.

### Admin

Approves shops and watches farmers, products, orders and diseases in `/panel/`.
`/django-admin/` edits every record.

### How the finder scores a problem

For each problem of the chosen crop (`diagnosis/logic.py`):

```
coverage = matched signs / all signs of the problem
explains = matched signs / all signs the farmer ticked
score    = 100 x (0.6 x coverage + 0.4 x explains)
```

This score is rule-based, not AI, and it gives guidance rather than a lab diagnosis.

## Project structure

| App | What it does | Main models |
|---|---|---|
| `accounts` | Three roles, separate logins and registration | `User`, `Shop` |
| `catalog` | Branded products and each shop's offers | `Brand`, `Category`, `Product`, `Listing` |
| `diagnosis` | Crops, symptoms, diseases, scoring | `Crop`, `Symptom`, `Disease`, `Recommendation`, `DiagnosisLog`, `PhotoCheck` |
| `orders` | Cart, checkout, order stages | `Order`, `OrderItem` |
| `core` | Home page, dashboards, admin panel, seed command | none |

Built with Python, Django, SQLite, HTML, CSS and JavaScript. `templates/` and `static/` hold the pages and styling.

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

### Turn on the AI disease finder and chatbot

The rest of the site works without this.

1. Sign in with a Google account at https://aistudio.google.com/apikey and create an API key. It is free and
   needs no card. Leave billing off, so that nothing can be charged.
2. Copy `.env.example` to `.env` in the project folder and paste the key after `GEMINI_API_KEY=`.
3. Restart `python manage.py runserver`.

`.env` is ignored by git. Never put the key in the code or on GitHub.
Each user gets 5 checks in 24 hours; change it with `AI_CHECKER_DAILY_LIMIT` in `.env`.

Google limits free use per day and shows your limit at https://aistudio.google.com/rate-limit. On the free tier
Google may use the photos to improve its products, and the page tells farmers so.

### Demo accounts (password for all: `kisan@123`)

| Role | Username | Log in at |
|---|---|---|
| Admin | `admin` | /accounts/login/admin/ |
| Farmer | `ramesh`, `gurpreet` | /accounts/login/farmer/ |
| Shop (approved) | `kisanagro`, `punjabkhad` | /accounts/login/shop/ |
| Shop (waiting for approval) | `jaikisan` | /accounts/login/shop/ |

Demo shops, their prices and stock are made up for testing, and the site marks them as Demo. These passwords
are only for your own computer: the live site never uses them. To load only the real catalog and diseases without
demo accounts, run `python manage.py seed_kisankart --no-demo`.

## Put it online for free

Quick way: in Render choose New > Blueprint and this repository. `render.yaml` sets up the site and a free Render
database, and asks only for `GEMINI_API_KEY`. Render deletes a free database about 30 days after it was made, so move to
Neon before then.

Lasting way: Render (free web service) with a free Neon Postgres database, which has no end date.

1. Neon: create a project in the Singapore region and copy its connection string.
2. Render: New > Web Service > this repository. Region Singapore, instance type Free, health check path `/healthz`.
   Build command `./build.sh`. Start command:
   `gunicorn config.wsgi --worker-class gthread --workers 1 --threads 8 --timeout 120`
3. Add these environment variables in Render, never in the code:

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `DJANGO_SECRET_KEY` | a long random text |
| `ADMIN_PASSWORD` | your own admin password, at least 12 characters |
| `GEMINI_API_KEY` | key from Google AI Studio |

The first deploy loads the catalog and the demo shops and creates the user `admin`. Later deploys leave the data alone;
set `RELOAD_CATALOG=1` for one deploy to load a changed `catalog/seed_data.py` (this overwrites edits to the catalog).
Uploaded photos are kept in the database, because Render's free disk is wiped at every restart.
A free site sleeps after 15 minutes without visitors, and the next visit then takes about a minute.
To show the site in Google Search, add its address in Search Console, choose the HTML tag method, and set
`GOOGLE_SITE_VERIFICATION` to the code in the tag. After verifying, submit `sitemap.xml` there.
Set `SHOW_DEMO_NOTICE=0` after removing the demo shops.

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

## Tests

```bash
python manage.py test tests     # the AI is faked, so tests cost nothing
```

## Before putting it online

Set `DJANGO_SECRET_KEY` to a private value and `DJANGO_DEBUG=0`, limit `ALLOWED_HOSTS`
in `config/settings.py` to your domain, and load data with `--no-demo`.

## Design of the other pages

All other pages share `static/css/site.css` (colours, buttons, cards, tables that turn into cards on a phone). The header pictures in
`static/scenes/` are renders of the 3D farm on the home page, so no outside photos are used. Icons are in `templates/includes/icons.html`.

## 3D home page

The home page is a WebGL scroll story in 10 steps on a two-hectare pomegranate farm: a farmer at work and the plot, the well and borewell, the
tractor, one red fruit, the disease, reading the spots at night, the roots under the soil, the products, the farmer
spraying, and a pomegranate that opens into three gates. All shapes, light and sound are made in code, so there are no
model or audio files to download. Sound starts only after a click on "Sound".

- Page text and links: `templates/core/home.html`. Products, nutrients and the disease it follows: top of `core/views.py`.
- Look of the page: `static/home3d/home3d.css`.
- 3D code: `frontend/home3d/src/`. `env.js` has the camera path and the light, `main.js` ties the steps together,
  `orchard.js` the trees and ground, `machines.js` the tractor, well and borewell, `farmer.js` the farmer, `fruit.js` the
  sick fruit, `under.js` the roots, `pom.js` the opening pomegranate, `sound.js` the sounds, `post.js` the lens and colour.

`static/home3d/home3d.js` is built from that folder, so the website runs without Node. To change the 3D code:

```
cd frontend/home3d
npm install
npm run build
```

It lowers its own quality on slower computers, holds still for people who ask their device for less motion, and shows the
same text and links when WebGL is missing.
