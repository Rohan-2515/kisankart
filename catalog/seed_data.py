"""Real branded products for the KisanKart catalog.

Every product below is sold in India under the brand shown. Names, grades,
pack sizes and descriptions come from the manufacturer's own product pages
(checked December 2026). Images are NOT copied: `image` is the address of the
product photo on the manufacturer's website, shown by linking to it, and
`url` is the manufacturer's product page.

MRP is filled in only where the price is fixed by the Government of India
(subsidised urea and DAP) or printed by the manufacturer. Everywhere else
each shop sets its own selling price.
"""

BRANDS = [
    # slug, name, manufacturer, website
    ("iffco", "IFFCO", "Indian Farmers Fertiliser Cooperative Ltd", "https://www.iffco.in"),
    ("coromandel", "Coromandel", "Coromandel International Ltd (Murugappa Group)", "https://www.coromandel.biz"),
    ("mahadhan", "Mahadhan", "Smartchem Technologies Ltd (Deepak Fertilisers group)", "https://mahadhan.co.in"),
    ("bayer", "Bayer", "Bayer CropScience Ltd", "https://www.bayercropscience.in"),
    ("rallis", "Tata Rallis", "Rallis India Ltd (Tata group)", "https://www.rallis.com"),
    ("dhanuka", "Dhanuka", "Dhanuka Agritech Ltd", "https://www.dhanuka.com"),
    ("aries", "Aries Agro", "Aries Agro Ltd", "https://ariesagro.com"),
]

CATEGORIES = [
    # slug, name, order
    ("primary", "NPK, Urea & DAP", 1),
    ("secondary", "Secondary nutrients (S, Ca, Mg)", 2),
    ("micro", "Micronutrients (Zn, B, Fe)", 3),
    ("wsf", "Water-soluble & foliar", 4),
    ("nano", "Nano fertilisers", 5),
    ("bio", "Bio-fertilisers & bio-stimulants", 6),
    ("crop", "Crop-specific nutrition", 7),
    ("fungicide", "Fungicides (disease control)", 8),
    ("bactericide", "Bactericides (bacterial disease control)", 9),
]

IF = "https://iffco-public-assets.s3.ap-south-1.amazonaws.com/s3fs-public/"
CO = "https://www.coromandel.biz/wp-content/uploads/"
MA = "https://mahadhan.co.in/wp-content/uploads/"

# Each product: slug, brand, category, name, grade, composition, pack, mrp,
#               crops, dosage, image, url, description
P = []


def add(slug, brand, cat, name, grade="", comp="", pack="", mrp=None, crops="",
        dose="", image="", url="", desc=""):
    P.append(dict(slug=slug, brand=brand, category=cat, name=name, grade=grade,
                  composition=comp, pack_size=pack, mrp=mrp, suitable_crops=crops,
                  dosage=dose, image_url=image, official_url=url, description=desc))


SOIL = "Apply to soil at sowing (basal), as per the State's general recommendation for your crop and soil test."
WSF_DOSE = "Drip: 1.5–2 g per litre of water. Foliar spray: 5–10 g per litre, early morning or evening."

# ---------------------------------------------------------------- IFFCO
add("iffco-neem-coated-urea", "iffco", "primary", "Neem Coated Urea", "46-0-0",
    "Nitrogen 46% (neem oil coated)", "45 kg bag", 266.50,
    "All crops: paddy, wheat, maize, sugarcane, cotton, vegetables",
    "Half the dose at sowing, the rest in 2–3 splits about 15 days apart from 30 days after sowing. Keep away from seed.",
    IF + "2025-10/Neem-Coated-Urea-category-page.png", "https://www.iffco.in/en/urea-fertilizer",
    "Neem oil coating slows nitrification so more nitrogen reaches the crop and less is lost to groundwater.")
add("iffco-dap-18-46-0", "iffco", "primary", "DAP", "18-46-0",
    "Nitrogen 18%, Phosphorus (P2O5) 46%", "50 kg bag", 1350,
    "All crops, basal dose", SOIL + " Do not top-dress on standing crops.",
    IF + "2025-10/DAP-18-46-0-category-page.png", "https://www.iffco.in/en/dap-18-46-0",
    "Concentrated phosphate fertiliser for rapid root growth and early crop vigour.")
add("iffco-npk-10-26-26", "iffco", "primary", "NPK 10-26-26", "10-26-26",
    "N 10%, P2O5 26%, K2O 26%", "50 kg bag", None,
    "Sugarcane, potato, cotton, fruits, vegetables", SOIL,
    IF + "2025-10/NPK-10-26-26.png", "https://www.iffco.in/en/npk-10-26-26",
    "DAP-based granular NPK made at IFFCO Kandla. Effective in soils with leaching.")
add("iffco-npk-12-32-16", "iffco", "primary", "NPK 12-32-16", "12-32-16",
    "N 12%, P2O5 32%, K2O 16%", "50 kg bag", None,
    "Cereals, pulses, oilseeds, cotton", SOIL,
    IF + "2025-11/NPK-12-32-16.png", "https://www.iffco.in/en/npk-12-32-16",
    "Granular NPK in moisture-resistant HDPE bags for basal application.")
add("iffco-nps-20-20-0-13", "iffco", "primary", "NP(S) 20-20-0-13", "20-20-0-13",
    "N 20%, P2O5 20%, Sulphur 13% (ammonium phosphate sulphate)", "50 kg bag", None,
    "Oilseeds, pulses, cereals on sulphur-poor soils", SOIL,
    IF + "2025-10/np-20-20-cat-page.png", "https://www.iffco.in/en/np-20-20",
    "Supplies nitrogen, phosphorus and sulphur. Raises protein in grains and oil in oilseeds.")
add("iffco-magnesium-sulphate", "iffco", "secondary", "Magnesium Sulphate", "Mg+S",
    "Magnesium 9.5%, Sulphur 12%", "25 kg bag", None,
    "Cotton, groundnut, sugarcane, fruits, vegetables",
    "Soil: 40–60 kg per acre. Foliar: 5–10 g per litre of water.",
    IF + "2021-11/magnesium-sulphate.png", "https://www.iffco.in/en/magnesium-sulphate",
    "Corrects magnesium deficiency (yellowing or reddening between leaf veins).")
add("iffco-sulphur-bentonite", "iffco", "secondary", "Sulphur Bentonite", "S 90%",
    "Elemental sulphur 90% with bentonite clay", "10 kg bag", None,
    "Oilseeds, pulses, onion, garlic, cereals",
    "Oilseeds and pulses: 12–15 kg per acre. Cereals: 8–10 kg per acre.",
    IF + "2021-11/sulphur-bentonite.png", "https://www.iffco.in/en/sulphur-bentonite",
    "Sulphur for oil and protein formation. Also helps correct alkaline soil.")
add("iffco-boron-14-5", "iffco", "micro", "Boron 14.5%", "B 14.5%",
    "Boron 14.5% (disodium tetraborate pentahydrate)", "1 kg pack", None,
    "Cotton, groundnut, sunflower, cauliflower, fruits",
    "Soil: 7–14 kg per acre depending on soil. In saline soil use a leaf spray instead.",
    IF + "2021-11/boron-fertilizer-14.jpg", "https://www.iffco.in/en/boron-14-5",
    "Soil-applied boron for flowering, pollination and fruit set.")
add("iffco-boron-20", "iffco", "micro", "Boron 20%", "B 20%",
    "Boron 20% (disodium octaborate tetrahydrate)", "1 kg pack", None,
    "Cotton, groundnut, vegetables, fruits",
    "Foliar: 1–2 g per litre of warm water, 1–2 sprays a week or two apart.",
    IF + "2021-11/boron-fertilizer-20.png", "https://www.iffco.in/en/boron-20",
    "Fully soluble boron for foliar spray. Reduces flower and fruit drop.")
add("iffco-zinc-sulphate-33", "iffco", "micro", "Zinc Sulphate Monohydrate 33%", "Zn 33%",
    "Zinc 33%, Sulphur 15%", "5 kg bag", None,
    "Paddy, wheat, maize, all crops on zinc-poor soils",
    "Soil: 2–3 kg per acre at sowing, repeat in standing crop if needed. Foliar: 0.5% solution.",
    IF + "2022-03/Zinc-Sulphate-Monohydrate_33.jpg", "https://www.iffco.in/en/zinc-sulphate-monohydrate-33",
    "Prevents and corrects zinc deficiency such as khaira disease in paddy.")
add("iffco-nano-urea-plus", "iffco", "nano", "Nano Urea Plus (Liquid)", "Nano N",
    "Liquid nano nitrogen", "500 ml bottle", 225,
    "Cereals, pulses, oilseeds, vegetables, cotton",
    "Foliar: 2–4 ml per litre of water at active tillering or branching, and again before flowering.",
    IF + "2026-01/Nano-Fertilizer-Category-Page-new.png", "https://www.iffco.in/en/nano-urea-liquid-fertilizer",
    "Liquid nano nitrogen sprayed on leaves to replace part of the top-dressed urea.")
add("iffco-nano-dap", "iffco", "nano", "Nano DAP (Liquid)", "Nano NP",
    "Nitrogen 8% w/v, Phosphorus (P2O5) 16% w/v", "500 ml bottle", 600,
    "All crops",
    "Seed treatment: 3–5 ml per kg seed. Foliar: 2–4 ml per litre of water.",
    IF + "2023-07/nano-dap_0_0.jpg", "https://www.iffco.in/en/nano-dap-liquid",
    "Liquid nano nitrogen and phosphorus for seed treatment and foliar spray.")
add("iffco-map-12-61-0", "iffco", "wsf", "M.A.P. 12:61:0", "12-61-0",
    "N 12%, P2O5 61% (mono ammonium phosphate)", "1 kg / 25 kg", None,
    "All crops, early stage", WSF_DOSE + " Root dip: 10 g per litre.",
    IF + "2021-11/mono-ammonium-phosphate.png", "https://www.iffco.in/en/mono-ammonium-phosphate",
    "High-phosphate water-soluble fertiliser for root growth and branching.")
add("iffco-potassium-nitrate", "iffco", "wsf", "Potassium Nitrate 13:0:45", "13-0-45",
    "N 13%, K2O 45%", "1 kg / 25 kg", None,
    "Fruits, vegetables, cotton at flowering and fruiting", WSF_DOSE,
    IF + "2021-11/potassium-nitrate.png", "https://www.iffco.in/en/potassium-nitrate",
    "Potash and nitrate for fruit size, quality and stress tolerance.")
add("iffco-urea-phosphate", "iffco", "wsf", "Urea Phosphate 17:44:0", "17-44-0",
    "N 17%, P2O5 44%", "1 kg / 25 kg", None,
    "All drip-irrigated crops, early stage", WSF_DOSE,
    IF + "2021-01/img_0867.jpg", "https://www.iffco.in/en/urea-phosphate",
    "Acidic water-soluble NP that also helps keep drip lines clean.")
add("iffco-npk-19-19-19", "iffco", "wsf", "N.P.K. 19:19:19", "19-19-19",
    "N 19%, P2O5 19%, K2O 19%", "1 kg / 25 kg", None,
    "All crops, all stages", WSF_DOSE,
    IF + "2021-11/NPK_1.png", "https://www.iffco.in/en/npk-19-19-19",
    "Balanced water-soluble NPK. Can be tank-mixed with most pesticides.")
add("iffco-mkp-0-52-34", "iffco", "wsf", "M.K.P. 0:52:34", "0-52-34",
    "P2O5 52%, K2O 34% (mono potassium phosphate)", "1 kg / 25 kg", None,
    "Fruits, vegetables, flowers at flowering", WSF_DOSE,
    IF + "2021-11/mono-potassium-phosphate.png", "https://www.iffco.in/en/m-kp-0-52-34",
    "Phosphorus and potash for flowering, fruit set and quality.")
add("iffco-calcium-nitrate", "iffco", "wsf", "Calcium Nitrate", "Ca+N",
    "Nitrogen 15.5%, Calcium 18.5%", "1 kg / 25 kg", None,
    "Tomato, chilli, capsicum, apple, pomegranate, grapes",
    "Use from pre-flowering to fruiting. " + WSF_DOSE,
    IF + "2021-11/calcium-nitrate.png", "https://www.iffco.in/en/calcium-nitrate-fertilisers",
    "Water-soluble calcium. Prevents blossom end rot and fruit cracking.")
add("iffco-up-with-sop", "iffco", "wsf", "Urea Phosphate with S.O.P.", "18-18-18",
    "N 18%, P2O5 18%, K2O 18%, Sulphur 6.1%", "1 kg / 25 kg", None,
    "All crops, early to pre-flowering", WSF_DOSE,
    IF + "2021-11/urea.png", "https://www.iffco.in/en/urea-phosphate-with-sop",
    "Water-soluble NPK with sulphur for drip and foliar use.")
add("iffco-sop-0-0-50", "iffco", "wsf", "S.O.P. 0:0:50", "0-0-50",
    "K2O 50%, Sulphur 17.5% (sulphate of potash)", "1 kg / 25 kg", None,
    "Fruits, vegetables, onion, potato at flowering and bulking",
    "Use before and after flowering. " + WSF_DOSE,
    IF + "2021-11/potassium-sulphate.png", "https://www.iffco.in/en/sulphate-of-potassium",
    "Chloride-free potash with sulphur for fruit and tuber quality.")
add("iffco-sagarika-granules", "iffco", "bio", "Sagarika Granules", "Seaweed",
    "Seaweed extract based granules", "10 kg bag", None,
    "All crops", "Soil: 8–10 kg per acre with basal fertiliser.",
    IF + "2022-04/Plant-Growth-Promoter---Sagarika-Granual.jpg",
    "https://www.iffco.in/en/plant-growth-promoter-sagarika-granual",
    "Seaweed-based plant growth promoter for root development and stress tolerance.")
add("iffco-sagarika-liquid", "iffco", "bio", "Sagarika Liquid", "Seaweed",
    "Seaweed extract (liquid)", "500 ml / 1 L", None,
    "All crops", "Foliar: 2–3 ml per litre of water.",
    IF + "2022-04/Plant-Growth-Promoter---Sagarika-Liquid.jpg",
    "https://www.iffco.in/en/plant-growth-promoter-sagarika-liquid",
    "Liquid seaweed bio-stimulant for flowering and fruit set.")
add("iffco-rhizobium", "iffco", "bio", "Rhizobium Bio-fertiliser", "Bio-N",
    "Rhizobium culture (liquid)", "500 ml bottle", None,
    "Soybean, groundnut, gram, pigeon pea, moong, urad",
    "Seed treatment: 5–10 ml per kg of seed, dry in shade and sow the same day.",
    IF + "2022-07/Rhizobium-Category-Page.jpg", "https://www.iffco.in/en/rhizobium-bio-fertiliser",
    "Helps pulse and oilseed legumes fix nitrogen in root nodules.")
add("iffco-azotobacter", "iffco", "bio", "Azotobacter Bio-fertiliser", "Bio-N",
    "Azotobacter culture (liquid)", "500 ml bottle", None,
    "Wheat, maize, cotton, vegetables (non-legumes)",
    "Seed treatment 5–10 ml per kg seed, or mix 1 L with compost for one acre.",
    IF + "2022-07/Azotobacter-Category-Page.jpg", "https://www.iffco.in/en/azotobacter",
    "Free-living nitrogen-fixing bacteria for non-legume crops.")
add("iffco-azospirillum", "iffco", "bio", "Azospirillum Bio-fertiliser", "Bio-N",
    "Azospirillum culture (liquid)", "500 ml bottle", None,
    "Paddy, maize, millets, sugarcane",
    "Seedling root dip or seed treatment 5–10 ml per kg seed.",
    IF + "2020-07/Azospirillum.jpg", "https://www.iffco.in/en/azospirillum",
    "Nitrogen-fixing bacteria suited to paddy and cereals.")
add("iffco-acetobacter", "iffco", "bio", "Acetobacter Bio-fertiliser", "Bio-N",
    "Acetobacter culture (liquid)", "500 ml bottle", None,
    "Sugarcane", "Sett treatment: dip setts in a 1% solution before planting.",
    IF + "2022-07/Acetobacter-Category-Page.jpg", "https://www.iffco.in/en/acetobacter",
    "Nitrogen-fixing bacteria that live inside sugarcane.")
add("iffco-psb", "iffco", "bio", "Phosphate Solubilising Bacteria (PSB)", "Bio-P",
    "Phosphate solubilising bacteria (liquid)", "500 ml bottle", None,
    "All crops", "Seed treatment 5–10 ml per kg seed, or 1 L per acre with compost.",
    IF + "2022-07/Phosphate-Solubilising-Category-Page.jpg",
    "https://www.iffco.in/en/phosphate-solubalizing-bacteria",
    "Frees phosphorus locked in the soil so the crop can use it.")
add("iffco-kmb", "iffco", "bio", "Potash Mobilising Bacteria (KMB)", "Bio-K",
    "Potash mobilising bacteria (liquid)", "500 ml bottle", None,
    "All crops", "Seed treatment 5–10 ml per kg seed, or 1 L per acre with compost.",
    IF + "2022-07/Potash-Mobilizing-Category-Page.jpg",
    "https://www.iffco.in/en/potassium-mobilizing-bioFertiliser",
    "Makes soil potash available to the crop.")
add("iffco-zsb", "iffco", "bio", "Zinc Solubilising Bacteria (ZSB)", "Bio-Zn",
    "Zinc solubilising bacteria (liquid)", "500 ml bottle", None,
    "Paddy, wheat, maize", "Seed treatment 5–10 ml per kg seed, or 1 L per acre with compost.",
    IF + "2022-07/Zinc-Solubilising-Category-Page.jpg",
    "https://www.iffco.in/en/zinc-solubalazing-bacteria",
    "Makes zinc in the soil available to the crop.")
add("iffco-npk-consortia", "iffco", "bio", "NPK Liquid Consortia", "Bio-NPK",
    "Consortium of N-fixing, P-solubilising and K-mobilising bacteria", "500 ml bottle", None,
    "All crops", "Seed treatment 5–10 ml per kg seed, or 1 L per acre with compost.",
    IF + "2022-07/Liquid-Consortia-Category-Page.jpg", "https://www.iffco.in/en/liquid-consortia",
    "Three bio-fertilisers in one bottle.")

# ---------------------------------------------------------------- Coromandel
add("gromor-urea", "coromandel", "primary", "Gromor Urea", "46-0-0",
    "Nitrogen 46%", "45 kg bag", 266.50,
    "All crops", "Top-dress in 2–3 splits. Keep away from seed.",
    CO + "2025/03/c_Packshot_Urea.webp", "https://www.coromandel.biz/gromar-urea/",
    "Highest nitrogen content of any solid fertiliser. Promotes leaf and stem growth.")
add("gromor-dap", "coromandel", "primary", "Gromor / Godavari DAP", "18-46-0",
    "N 18%, P2O5 46%", "50 kg bag", 1350,
    "Paddy, jowar, maize, oilseeds", SOIL,
    CO + "2025/03/c_DAP.webp", "https://www.coromandel.biz/gromor-godavari-dap/",
    "Ideal basal fertiliser with nitrogen and phosphorus.")
add("godavari-ultra-dap", "coromandel", "primary", "Godavari Ultra DAP", "18-46-0 +Zn",
    "N 18%, P2O5 46%, fortified with zinc", "50 kg bag", None,
    "Paddy, wheat, maize, pulses", SOIL,
    CO + "2025/03/Godavari-Ultra-DAP-1.png", "https://www.coromandel.biz/godavari-ultra-dap/",
    "DAP with the power of zinc.")
add("gromor-10-26-26", "coromandel", "primary", "Gromor 10-26-26", "10-26-26",
    "N 10% (7% ammoniacal), P2O5 26% (22% water soluble), K2O 26%", "50 kg bag", None,
    "Sugarcane, potato, fruits, cotton, chillies",
    "Paddy, wheat, maize: 80–100 kg/acre. Sugarcane, cotton, chillies: 120–150 kg/acre. Pulses and oilseeds: 50 kg/acre.",
    CO + "2025/03/c_Packshot_Side_10-10-26.webp", "https://www.coromandel.biz/gromor-10-26-26/",
    "Most preferred NPK for sugarcane, potato and fruits. Raises sugar and starch content.")
add("gromor-ultra-10-26-26", "coromandel", "primary", "Gromor Ultra 10-26-26", "10-26-26 +Zn",
    "N 10%, P2O5 26%, K2O 26%, Zinc 0.5%", "50 kg bag", None,
    "Sugarcane, potato, fruits, cotton", SOIL,
    CO + "2025/03/c_Packshot_Side_10-10-26-Zn.webp", "https://www.coromandel.biz/gromor-ultra-10--26-26/",
    "Zinc-fortified 10-26-26 for better yield and quality.")
add("gromor-12-32-16", "coromandel", "primary", "Gromor 12-32-16", "12-32-16",
    "N 12%, P2O5 32%, K2O 16%", "50 kg bag", None,
    "Paddy, cotton, groundnut, pulses", SOIL,
    CO + "2025/03/c_Packshot_Side_12-32-16.webp", "https://www.coromandel.biz/gromor-12-32-16/",
    "Complex fertiliser with all three major nutrients.")
add("gromor-28-28-0", "coromandel", "primary", "Gromor 28-28-0", "28-28-0",
    "N 28%, P2O5 28%", "50 kg bag", None,
    "Paddy, maize, cotton, chillies", SOIL,
    CO + "2025/03/c_Packshot_Side_28-28-0_Side%20Number.webp", "https://www.coromandel.biz/gromor-28-28-0/",
    "Gives quick and lasting greenness.")
add("gromor-20-20-0-13", "coromandel", "primary", "Gromor 20-20-0-13", "20-20-0-13",
    "N 20%, P2O5 20%, Sulphur 13%", "50 kg bag", None,
    "All crops on sulphur-deficient soils", SOIL,
    CO + "2025/03/c_Packshot_Side_20-20-0-13_Side%20Number.webp", "https://www.coromandel.biz/gromor-20-20-0-13/",
    "Excellent for sulphur-deficient soils.")
add("gromor-15-15-15-09", "coromandel", "primary", "Gromor 15-15-15-09", "15-15-15-9",
    "N 15%, P2O5 15%, K2O 15%, Sulphur 9%", "50 kg bag", None,
    "Tea, coffee, arecanut, plantation crops", SOIL,
    CO + "2025/03/c_Packshot_Side_15-15-15-09_Side%20Number.webp", "https://www.coromandel.biz/gromor-15-15-15-09/",
    "Balanced NPK with sulphur for plantation crops.")
add("groshakti", "coromandel", "primary", "GroShakti", "14-35-14",
    "N 14%, P2O5 35%, K2O 14% with secondary and micronutrients", "50 kg bag", None,
    "Paddy, cotton, chillies", SOIL,
    CO + "2025/03/c_Packshot_Side_GroShakti.webp", "https://www.coromandel.biz/groshakti/",
    "Complete balanced fertiliser with secondary and micronutrients.")
add("groshakti-plus", "coromandel", "primary", "GroShakti Plus", "14-35-14 +Zn",
    "NPK with EnPhos technology, fortified with zinc", "50 kg bag", None,
    "Cereals, pulses, oilseeds, fruits, vegetables", SOIL,
    CO + "2025/03/c_GroShakti_Plus%20_Mockup_Side.webp", "https://www.coromandel.biz/groshakti-plus/",
    "Superior complex fertiliser with zinc for higher yield and quality.")
add("paramfos", "coromandel", "primary", "Paramfos", "16-20-0-13",
    "N 16%, P2O5 20%, Sulphur 13%", "50 kg bag", None,
    "Sugarcane, groundnut, maize", SOIL,
    CO + "2025/03/c_Packshot_Side_Paramfos.webp", "https://www.coromandel.biz/paramfos/",
    "Preferred in drill-sown areas.")
add("grosmart", "coromandel", "primary", "GroSmart", "NPS",
    "NP fertiliser with micronised sulphur", "50 kg bag", None,
    "Onion, soybean and other sulphur-loving crops", SOIL,
    CO + "2025/03/c_Packshot_Side_GroSmart.webp", "https://www.coromandel.biz/grosmart/",
    "Micronised sulphur technology releases sulphur over a longer period.")
add("gromor-mop", "coromandel", "primary", "Gromor MOP", "0-0-60",
    "K2O 60% (muriate of potash)", "50 kg bag", None,
    "Fruits, vegetables, sugarcane, banana, potato", "Basal and top dressing as per crop.",
    CO + "2025/03/c_Bharat_MOP_Final.webp", "https://www.coromandel.biz/gromor-mop/",
    "Improves colour, flavour and storage quality of fruits and vegetables.")
add("gromor-ssp", "coromandel", "primary", "Gromor SSP", "0-16-0",
    "P2O5 16%, Sulphur 11%, Calcium 19%", "50 kg bag", None,
    "Groundnut, oilseeds, pulses, cereals, vegetables", SOIL,
    CO + "2025/03/c_SSP_Double_Horse_Brand_Granulated_Nimrani.webp", "https://www.coromandel.biz/gromor-ssp/",
    "Phosphorus, sulphur and calcium in one bag.")
add("groalpha", "coromandel", "primary", "GroAlpha", "Urea+SSP",
    "Urea and single super phosphate in one granule", "50 kg bag", None,
    "Cereals, pulses, oilseeds", SOIL,
    CO + "2026/02/Bag-Mockup_GroAlpha-768x867.png", "https://www.coromandel.biz/gromor-urea-super-phosphate/",
    "Benefits of urea and SSP in a single bag.")
add("groplus", "coromandel", "primary", "GroPlus", "SSP+",
    "Fortified single super phosphate", "50 kg bag", None,
    "Oilseeds, pulses, vegetables", SOIL,
    CO + "2025/03/c_GroPlus_front.webp", "https://www.coromandel.biz/groplus/",
    "More seeds, flowers and fruits. Also conditions the soil.")
add("groplus-pro-mg", "coromandel", "secondary", "GroPlus Pro Mg", "SSP+Mg",
    "Multi-nutrient SSP with magnesium", "50 kg bag", None,
    "Cotton, groundnut, sugarcane", SOIL,
    CO + "2025/03/c_GroPlus-Pro-Mg-front.webp", "https://www.coromandel.biz/groplus-pro-mg-2/",
    "Protects the crop from magnesium deficiency and keeps it green.")
add("gromor-borosuper", "coromandel", "micro", "Gromor BoroSuper", "SSP+B",
    "Single super phosphate fortified with boron", "50 kg bag", None,
    "Groundnut, cotton, sunflower, vegetables", SOIL,
    CO + "2025/03/c_BoroSuper_Powder.webp", "https://www.coromandel.biz/gromor-borosuper/",
    "Phosphorus with boron for better pod and seed setting.")
add("gromor-magik", "coromandel", "secondary", "Gromor Magik", "SSP+",
    "Fortified single super phosphate", "50 kg bag", None,
    "Oilseeds, pulses, cereals", SOIL,
    CO + "2025/03/c_Magik_Powder.webp", "https://www.coromandel.biz/gromor-magik/",
    "Fortified SSP from Coromandel.")
add("gromor-sulphur", "coromandel", "secondary", "Gromor Sulphur", "S 90%",
    "Bentonite sulphur", "1 / 5 / 10 / 25 kg", None,
    "Oilseeds, pulses, onion, garlic", "Soil: 8–15 kg per acre at sowing.",
    CO + "2025/03/Gromor-Sulphur.png", "https://www.coromandel.biz/gromor-sulphur/",
    "Coromandel pioneered bentonite sulphur in India.")
add("sulphamax", "coromandel", "secondary", "Sulphamax", "S",
    "Sulphur with FSR (faster sulphur release) technology", "1 / 5 / 10 / 25 / 50 kg", None,
    "Groundnut, soybean, mustard, pulses", "Soil: 8–15 kg per acre at sowing.",
    CO + "2025/03/Sulphamax.png", "https://www.coromandel.biz/sulphamax/",
    "Raises oil content in oilseeds and protein in pulses.")
add("bosmax", "coromandel", "secondary", "Bosmax", "S+B",
    "Elemental sulphur 80% + Boron 1.2%", "5 / 10 kg", None,
    "Groundnut, sunflower, cotton, vegetables", "Soil: at sowing as per crop.",
    CO + "2025/03/Bosmax.png", "https://www.coromandel.biz/bosmax/",
    "Sulphur and boron from sowing to maturity.")
add("gromor-magnesium-sulphate", "coromandel", "secondary", "Gromor Magnesium Sulphate (Gromag)", "Mg+S",
    "Magnesium sulphate", "1 / 5 / 10 / 25 / 50 kg", None,
    "Cotton, groundnut, banana, grapes",
    "Soil: 20–40 kg per acre. Foliar: 5–10 g per litre of water.",
    CO + "2025/03/Gromor-Magnesium-Sulphate.png", "https://www.coromandel.biz/gromor-magnesium-sulphate/",
    "Magnesium sulphate for foliar and soil application.")
add("acumist-calcium", "coromandel", "secondary", "AcuMist Calcium", "Ca 11%",
    "Calcium 11% (concentrated liquid)", "250 ml / 500 ml / 1 L", None,
    "Tomato, chilli, pomegranate, grapes, apple", "Foliar: 2–3 ml per litre of water.",
    CO + "2025/03/Acumist.png", "https://www.coromandel.biz/acumist-calcium/",
    "Fast-acting liquid calcium that quickly corrects calcium deficiency.")
add("gromor-solibor", "coromandel", "micro", "Gromor Solibor", "B 14.5%",
    "Boron 14.5% (disodium tetraborate pentahydrate)", "1 / 25 kg", None,
    "Cotton, groundnut, sunflower, cauliflower", "Soil: 2–4 kg per acre.",
    CO + "2025/03/Gromor-Solibor.png", "https://www.coromandel.biz/gromor-solibor",
    "Boron for soil application.")
add("folibor", "coromandel", "micro", "Folibor", "B 20%",
    "Disodium octaborate tetrahydrate", "100 g / 250 g / 1 kg", None,
    "Cotton, groundnut, vegetables, fruits", "Foliar: 1–1.5 g per litre of water.",
    CO + "2025/03/Folibor.png", "https://www.coromandel.biz/folibor/",
    "Boron for foliar spray and fertigation.")
add("acumist-zinc", "coromandel", "micro", "AcuMist Zinc", "Zn 39.5%",
    "Zinc 39.5% w/v suspension", "250 ml / 500 ml / 1 L", None,
    "Paddy, wheat, maize, cotton, vegetables", "Foliar: 1–1.5 ml per litre of water.",
    CO + "2025/03/acumist-Zinc.png", "https://www.coromandel.biz/acumist-zinc/",
    "High-concentration zinc suspension for fast correction of deficiency.")
add("novozin", "coromandel", "micro", "Novozin", "Zn-EDTA",
    "Chelated zinc (EDTA)", "100 g / 200 g / 500 g", None,
    "Paddy, wheat, maize, vegetables, fruits", "Foliar: 0.5–1 g per litre of water.",
    CO + "2025/03/Novozin.png", "https://www.coromandel.biz/novozin/",
    "Chelated zinc that the crop takes up faster than zinc sulphate.")
add("gromor-sulphozinc", "coromandel", "micro", "Gromor SulphoZinc", "S+Zn",
    "Sulphur and zinc", "1 / 5 kg", None,
    "Paddy, wheat, maize, oilseeds", "Soil: at sowing as per crop.",
    CO + "2025/03/Gromor-Sulphozinc.png", "https://www.coromandel.biz/gromor-sulphozinc/",
    "Long-lasting soil fertiliser with sulphur and zinc.")
add("gromor-power-19-19-19", "coromandel", "wsf", "Gromor Power 19-19-19", "19-19-19",
    "N 19%, P2O5 19%, K2O 19%", "5 / 25 kg", None, "All crops", WSF_DOSE,
    CO + "2025/03/Gromor-Power-19-19-19.png", "https://www.coromandel.biz/gromor-power-19-19-19/",
    "Balanced water-soluble NPK for fertigation.")
add("gromor-power-12-61-0", "coromandel", "wsf", "Gromor Power 12-61-0", "12-61-0",
    "Mono ammonium phosphate", "5 / 25 kg", None, "All crops, early stage", WSF_DOSE,
    CO + "2025/03/gromor_12-61-0_big.png", "https://www.coromandel.biz/gromor-power-12-61-0",
    "MAP for fertigation.")
add("gromor-power-13-40-13", "coromandel", "wsf", "Gromor Power 13-40-13", "13-40-13",
    "N 13%, P2O5 40%, K2O 13%", "25 kg", None, "All crops, vegetative stage", WSF_DOSE,
    CO + "2025/03/Gromor-Power-13-40-13.png", "https://www.coromandel.biz/gromor-power-13-40-13/",
    "Fertigation grade with a 1:3:1 ratio.")
add("gromor-power-0-52-34", "coromandel", "wsf", "Gromor Power 0-52-34", "0-52-34",
    "Mono potassium phosphate", "5 / 25 kg", None, "Fruits and vegetables at flowering", WSF_DOSE,
    CO + "2025/03/gromor_0-52-34.png", "https://www.coromandel.biz/gromor-power-0-52-34",
    "MKP for fertigation.")
add("gromor-power-0-0-50", "coromandel", "wsf", "Gromor Power 0-0-50", "0-0-50",
    "Sulphate of potash", "5 / 25 kg", None, "Fruits, vegetables, onion, potato", WSF_DOSE,
    CO + "2025/03/Gromor-Power-0-0-50.png", "https://www.coromandel.biz/gromor-power-0-0-50",
    "Chloride-free potash for fertigation.")
add("gromor-spray-13-0-45", "coromandel", "wsf", "Gromor Spray 13-0-45", "13-0-45",
    "Potassium nitrate", "1 kg", None, "Fruits, vegetables, cotton", "Foliar: 5–10 g per litre of water.",
    CO + "2025/03/Gromor-Spray-13-0-45.png", "https://www.coromandel.biz/gromor-spray-13-0-45/",
    "Potassium nitrate for foliar spray.")
add("gromor-power-cn", "coromandel", "wsf", "Gromor Power CN", "Ca+N",
    "Calcium nitrate: N 15.5%, Ca 18.5%", "5 / 10 / 25 kg", None,
    "Tomato, chilli, capsicum, pomegranate, grapes", WSF_DOSE,
    CO + "2025/03/Gromor-Power-CN.png", "https://www.coromandel.biz/gromor-power-cn",
    "Calcium nitrate for fertigation.")
add("gromor-power-cnb", "coromandel", "wsf", "Gromor Power CNB", "Ca+N+B",
    "N 15.5%, Ca 18%, B 0.3%", "25 kg", None,
    "Tomato, chilli, pomegranate, grapes", WSF_DOSE,
    CO + "2025/03/Gromor-Power-CNB.png", "https://www.coromandel.biz/gromor-power-cnb/",
    "Calcium nitrate with boron.")
add("superia", "coromandel", "wsf", "Superia", "1:1 NP",
    "NP 1:1 with secondary and micronutrients", "1 kg", None,
    "All crops, vegetative stage", "Foliar: 5 g per litre of water.",
    CO + "2025/03/Superia.png", "https://www.coromandel.biz/superia/",
    "Foliar nutrition with a 1:1 N:P ratio.")
add("insta", "coromandel", "wsf", "Insta", "WSF",
    "100% water-soluble quick-action NPK blend", "1 kg", None,
    "All crops at peak growth", "Foliar: 5 g per litre of water.",
    CO + "2025/04/c_Insta_Pack_New_R1-731x1024.png", "https://www.coromandel.biz/insta/",
    "Immediate nutrition during peak growth.")
add("sponta", "coromandel", "wsf", "Sponta", "WSF",
    "100% water-soluble quick-action blend", "1 kg", None,
    "All crops at peak growth", "Foliar: 5 g per litre of water.",
    CO + "2025/03/Sponta.png", "https://www.coromandel.biz/sponta/",
    "Fast, instant-action soluble fertiliser.")
add("acuspray-cereal", "coromandel", "crop", "Acuspray Cereal", "Cereal",
    "Water-soluble blend for cereals", "1 kg", None, "Paddy, wheat, maize",
    "Foliar at the reproductive stage: 5 g per litre.",
    CO + "2025/03/Acuspray-Cereal.png", "https://www.coromandel.biz/acuspray-cereal/",
    "Critical nutrients for cereals during the reproductive phase.")
add("acuspray-cotton", "coromandel", "crop", "Acuspray Cotton", "Cotton",
    "Water-soluble blend for cotton", "1 kg", None, "Cotton",
    "Foliar at square formation and boll development: 5 g per litre.",
    CO + "2025/03/Acuspray-Cotton.png", "https://www.coromandel.biz/acuspray-cotton/",
    "Customised foliar nutrition for higher cotton yield.")
add("acuspray-pulses", "coromandel", "crop", "Acuspray Pulses", "Pulses",
    "Potash-based water-soluble blend", "1 kg", None, "Gram, pigeon pea, moong, urad",
    "Foliar at flowering and pod development: 5 g per litre.",
    CO + "2025/03/Acuspray-Pulses.png", "https://www.coromandel.biz/acuspray-pulses/",
    "For pulses during flowering and pod filling.")
add("acuspray-potato", "coromandel", "crop", "Acuspray Potato", "Potato",
    "High-potassium water-soluble blend", "1 kg", None, "Potato",
    "Foliar at tuber initiation and bulking: 5 g per litre.",
    CO + "2025/03/Acuspray-Potato.png", "https://www.coromandel.biz/acuspray-potato/",
    "Increases tuber size.")
add("acuspray-chilli", "coromandel", "crop", "Acuspray Chilli", "Chilli",
    "Stage-specific blend with primary, secondary and micronutrients", "1 kg", None, "Chilli",
    "Foliar: 5 g per litre at flowering and fruiting.",
    CO + "2025/03/acuspray-chilli.png", "https://www.coromandel.biz/acuspray-chillis",
    "Complete foliar nutrition for chilli.")
add("fitsol-banana", "coromandel", "crop", "Fitsol Banana Grades 1 & 2", "Banana",
    "Water-soluble fertigation blend", "25 kg", None, "Banana", "Through drip as per stage schedule.",
    CO + "2025/03/Fitsol-Banana.png", "https://www.coromandel.biz/fitsol-banana-grades-1-2/",
    "Customised fertigation for banana.")
add("fitsol-pomegranate", "coromandel", "crop", "Fitsol Pomegranate Grades 1 & 2", "Pomegranate",
    "Water-soluble fertigation blend", "25 kg", None, "Pomegranate", "Through drip as per stage schedule.",
    CO + "2025/03/Fitsol-Pomegranate.png", "https://www.coromandel.biz/fitsol-pomegranate-grades-1-2/",
    "Balanced nutrition for pomegranate.")
add("fitsol-sugarcane", "coromandel", "crop", "Fitsol Sugarcane Grades 1 & 2", "Sugarcane",
    "Water-soluble fertigation blend", "25 kg", None, "Sugarcane", "Through drip as per stage schedule.",
    CO + "2025/03/Fitsol-Sugarcane.png", "https://www.coromandel.biz/fitsol-sugarcane-grades1-2/",
    "Fertigation for higher cane yield and quality.")
add("fitsol-grapes", "coromandel", "crop", "Fitsol Grapes Grades 1, 2 & 3", "Grapes",
    "NPK + S with secondary and trace elements", "25 kg", None, "Grapes", "Through drip as per stage schedule.",
    CO + "2025/03/Fitsol-Grapes.png", "https://www.coromandel.biz/fitsol-grapes-grade-1-2-3-4/",
    "Fertigation for grapes.")
add("fitsol-solanaceae", "coromandel", "crop", "Fitsol Solanaceae Grades 1 & 2", "Tomato/Chilli",
    "Water-soluble fertigation blend", "25 kg", None, "Tomato, chilli, capsicum, brinjal",
    "Through drip as per stage schedule.",
    CO + "2025/03/Fitsol-Solanacea.png", "https://www.coromandel.biz/fitsol-solanaceae-grades-1-2/",
    "Fertigation for tomato, chilli, capsicum and brinjal.")
# Coromandel fungicides (crop protection)
add("marlett-m-45", "coromandel", "fungicide", "Marlett M 45", "Mancozeb",
    "Dithiocarbamate contact fungicide (also supplies Zn and Mn)", "100 g / 250 g / 500 g / 1 kg", None,
    "Wheat, maize, paddy, potato, tomato, chilli, groundnut, cauliflower",
    "600–800 g per acre as a spray. Chilli damping off: 3 g per litre as a soil drench.",
    CO + "2025/03/Marlett-M-45.png", "https://www.coromandel.biz/marlett-m-45/",
    "Broad-spectrum contact fungicide for blights, rusts, leaf spots and fruit rots.")
add("magnite", "coromandel", "fungicide", "Magnite", "Azoxy+Difeno",
    "Azoxystrobin + Difenoconazole (strobilurin + triazole)", "100 ml / 200 ml / 500 ml / 1 L", None,
    "Wheat, tomato, paddy",
    "1 ml per litre of water (500 L water per hectare).",
    CO + "2025/03/Magnite.png", "https://www.coromandel.biz/magnite/",
    "Preventive, systemic and curative control of rust, powdery mildew, blights, blast and sheath blight.")
add("lancia", "coromandel", "fungicide", "Lancia", "Rice blast",
    "Dithiocarbamate + triazolobenzothiazole (dual action)", "100 g / 250 g / 500 g / 1 kg", None,
    "Paddy", "500 g per acre as a spray.",
    CO + "2025/03/Lancia.png", "https://www.coromandel.biz/lancia/",
    "Patented protectant and curative fungicide for blast and brown leaf spot in rice.")
add("jatayu", "coromandel", "fungicide", "Jatayu", "Chloronitrile",
    "Benzene di-carbonitrile (chloronitrile) multisite fungicide", "100 g / 250 g / 1 kg", None,
    "Groundnut, potato", "Groundnut: 350–600 g per acre. Potato: 350–500 g per acre.",
    CO + "2025/03/Jatayu.png", "https://www.coromandel.biz/jatayu/",
    "Protective fungicide lasting up to 10 days. For tikka leaf spot, rust, early and late blight.")
add("hexastop", "coromandel", "fungicide", "Hexastop", "Systemic",
    "Systemic fungicide (seed dressing, foliar and drench)", "50 g to 5 kg", None,
    "Grapes, papaya, apple, bottle gourd",
    "Grapes, papaya, apple: 286 g per acre. Bottle gourd anthracnose: 572 g per acre.",
    CO + "2025/03/Hexatop.png", "https://www.coromandel.biz/hexastop/",
    "Preventive and curative control of powdery mildew, scab, anthracnose and rust.")
add("prospell", "coromandel", "fungicide", "Prospell", "QoI+Dithio",
    "Strobilurin (QoI) + dithiocarbamate", "100 ml / 250 ml / 500 ml / 1 L", None,
    "Vegetables, fruits, field crops", "Spray as per the product label.",
    CO + "2025/03/Prospell.png", "https://www.coromandel.biz/prospell/",
    "Patented broad-spectrum fungicide with contact and systemic action.")
add("aaroosh", "coromandel", "fungicide", "Aaroosh", "Dithiocarbamate",
    "Dithiocarbamate contact fungicide with complexed zinc", "100 g / 250 g / 500 g / 1 kg", None,
    "Vegetables, fruits, field crops", "Spray as per the product label as a protective treatment.",
    CO + "2025/03/Aaroosh.png", "https://www.coromandel.biz/aaroosh/",
    "Rain-fast protective fungicide that stops spore germination.")

# ---------------------------------------------------------------- Mahadhan
MP = "https://mahadhan.co.in/product-portfolio/"
add("mahadhan-24-24-0", "mahadhan", "primary", "Mahadhan 24:24:0", "24-24-0",
    "Nitrophosphate: N 24% (nitrate + ammoniacal), P2O5 24%", "50 kg bag", None,
    "Cereals, pulses, oilseeds, fruits, vegetables", SOIL,
    MA + "2017/05/Mahadhan-24240-2-300x413.png", MP + "bulk-fertilisers/mahadhan-power-24240-fertilizer/",
    "Prilled nitrophosphate with quick and sustained nitrogen.")
add("mahadhan-16-16-16", "mahadhan", "primary", "Mahadhan 16:16:16", "16-16-16",
    "N 16%, P2O5 16%, K2O 16%", "50 kg bag", None, "All crops", SOIL,
    MA + "2017/05/16-16-16-300x413.png", MP + "bulk-fertilisers/mahadhan-161616-fertilizer/",
    "Balanced NPK for all crops.")
add("mahadhan-dap", "mahadhan", "primary", "Mahadhan DAP", "18-46-0",
    "N 18%, P2O5 46%", "50 kg bag", 1350, "All crops, basal dose", SOIL,
    MA + "2017/05/DAP-2-300x413.png", MP + "bulk-fertilisers/mahadhan-dap-fertilizer-khad/",
    "Diammonium phosphate for strong roots.")
add("mahadhan-mop", "mahadhan", "primary", "Mahadhan MOP", "0-0-60",
    "K2O 60% (potassium chloride)", "50 kg bag", None,
    "Sugarcane, banana, potato, fruits", "Basal and top dressing as per crop.",
    MA + "2017/05/Mahadhan-MOP-300x413.jpg", MP + "bulk-fertilisers/mahadhan-mop-potassium-chloride-fertilizer/",
    "Muriate of potash for strength, quality and disease tolerance.")
add("mahadhan-ssp", "mahadhan", "primary", "Mahadhan SSP", "0-16-0",
    "Single super phosphate with sulphur and calcium", "50 kg bag", None,
    "Oilseeds, pulses, cereals", SOIL,
    MA + "2017/05/single-phosper-sulfate-300x413.png", MP + "bulk-fertilisers/mahadhan-ssp-fertilizer/",
    "Phosphorus with sulphur and calcium.")
add("mahadhan-ammonium-sulphate", "mahadhan", "primary", "Mahadhan Ammonium Sulphate", "20.6-0-0-23",
    "N 20.6%, Sulphur 23%", "50 kg bag", None, "Paddy, sugarcane, tea, oilseeds",
    "Top dressing as per crop.",
    MA + "2017/05/Mahadhan-Ammonium-Sulphate-Fertiliser-300x413.jpg",
    MP + "bulk-fertilisers/mahadhan-ammonium-sulphate-fertilizer/",
    "Nitrogen with sulphur. Suited to alkaline soils.")
add("mahadhan-smartek-10-26-26", "mahadhan", "primary", "Mahadhan Smartek 10:26:26", "10-26-26",
    "NPK with Smartek phosphorus-protection technology", "50 kg bag", None,
    "Sugarcane, potato, cotton, fruits", SOIL,
    MA + "2018/12/Mahadhan-Smartek-10-26-26-300x413.jpg", MP + "enhanced-efficiency-fertilizers/smartek/mahadhan-smartek-102626/",
    "Enhanced-efficiency NPK that keeps more phosphorus available.")
add("mahadhan-smartek-12-32-16", "mahadhan", "primary", "Mahadhan Smartek 12:32:16", "12-32-16",
    "NPK with Smartek technology", "50 kg bag", None, "Cereals, pulses, cotton", SOIL,
    MA + "2018/12/PZ-Mahadhan-300x413-adaptation-bag-12-32-16.png", MP + "enhanced-efficiency-fertilizers/smartek/mahadhan-smartek-12-32-16/",
    "Enhanced-efficiency NPK.")
add("mahadhan-smartek-20-20-0-13", "mahadhan", "primary", "Mahadhan Smartek 20:20:0:13", "20-20-0-13",
    "NPS with Smartek technology", "50 kg bag", None, "Oilseeds, pulses, cereals", SOIL,
    MA + "2018/12/Mahadhan-Smart-20-20-0-13-300x413.jpg", MP + "enhanced-efficiency-fertilizers/smartek/mahadhan-smartek-2020013/",
    "Enhanced-efficiency NP with sulphur.")
add("mahadhan-croptek-9-24-24", "mahadhan", "crop", "Croptek 9:24:24", "9-24-24",
    "Crop-specific NPK with secondary and micronutrients", "50 kg bag", None, "Sugarcane", SOIL,
    MA + "2025/02/Croptek-9-24-24-300x413.jpg", MP + "enhanced-efficiency-fertilizers/croptek/croptek-sugarcane/",
    "Crop-specific fertiliser for sugarcane.")
add("mahadhan-croptek-8-21-21", "mahadhan", "crop", "Croptek 8:21:21", "8-21-21",
    "Crop-specific NPK with secondary and micronutrients", "50 kg bag", None, "Onion", SOIL,
    MA + "2022/01/Croptek-82121-300x413.jpg", MP + "enhanced-efficiency-fertilizers/croptek/croptek-onion/",
    "Crop-specific fertiliser for onion.")
add("mahadhan-19-19-19", "mahadhan", "wsf", "Mahadhan 19:19:19", "19-19-19",
    "Water-soluble NPK", "1 / 25 kg", None, "All crops", WSF_DOSE,
    MA + "2017/05/PZ-Mahadhan-300x413-adaptation-bag-19-19-19.png", MP + "normal-water-soluble-fertilisers/mahadhan-npk-191919-fertilizer/",
    "Balanced water-soluble NPK.")
add("mahadhan-12-61-0", "mahadhan", "wsf", "Mahadhan 12:61:00", "12-61-0",
    "Mono ammonium phosphate", "1 / 25 kg", None, "All crops, early stage", WSF_DOSE,
    MA + "2017/05/PZ-Mahadhan-300x413-adaptation-bag-WSF-12-61-0.png", MP + "normal-water-soluble-fertilisers/mahadhan-126100-fertilizer/",
    "MAP for root growth.")
add("mahadhan-0-52-34", "mahadhan", "wsf", "Mahadhan 00:52:34", "0-52-34",
    "Mono potassium phosphate", "1 / 25 kg", None, "Fruits and vegetables at flowering", WSF_DOSE,
    MA + "2017/05/PZ-Mahadhan-300x413-adaptation-bag-WSF-0-52-34.png", MP + "normal-water-soluble-fertilisers/mahadhan-005234/",
    "MKP for flowering and fruit set.")
add("mahadhan-13-0-45", "mahadhan", "wsf", "Mahadhan 13:00:45 (KNO3)", "13-0-45",
    "Potassium nitrate", "1 / 25 kg", None, "Fruits, vegetables, cotton", WSF_DOSE,
    MA + "2017/05/PZ-Mahadhan-300x413-adaptation-bag-WSF-13-0-45.png", MP + "normal-water-soluble-fertilisers/mahadhan-130045-kno3-fertilizer/",
    "Potassium nitrate for fruit size and quality.")
add("mahadhan-0-0-50", "mahadhan", "wsf", "Mahadhan 00:00:50 + 17.5 S", "0-0-50",
    "Potassium sulphate: K2O 50%, S 17.5%", "1 / 25 kg", None, "Fruits, vegetables, onion", WSF_DOSE,
    MA + "2017/05/06.png", MP + "normal-water-soluble-fertilisers/mahadhan-000050-17-5-s/",
    "Chloride-free potash with sulphur.")
add("mahadhan-calcium-nitrate", "mahadhan", "wsf", "Mahadhan Calcium Nitrate", "Ca+N",
    "Calcium nitrate", "1 / 25 kg", None, "Tomato, chilli, capsicum, pomegranate, grapes", WSF_DOSE,
    MA + "2017/05/PZ-Mahadhan-300x413-adaptation-bag-WSF-Calcium-Nitrate.png", MP + "normal-water-soluble-fertilisers/mahadhan-calcium-nitrate/",
    "Water-soluble calcium to prevent blossom end rot and cracking.")
add("mahadhan-flowering-special", "mahadhan", "wsf", "Mahadhan Flowering Special", "Bloom",
    "Water-soluble blend for flowering", "1 kg", None, "Fruits, vegetables, flowers",
    "Foliar at flower initiation: 5 g per litre.",
    MA + "2019/01/Mahadhan-Flowering-Special-300x413.jpg", MP + "normal-water-soluble-fertilisers/flowering-special-fertilizer/",
    "Supports more flowers and better fruit set.")
add("mahadhan-zinksulf", "mahadhan", "micro", "Mahadhan Zinksulf 21% & 33%", "Zn",
    "Zinc sulphate (21% heptahydrate / 33% monohydrate)", "1 / 5 / 10 kg", None,
    "Paddy, wheat, maize, all crops", "Soil: 10 kg (21%) or 6 kg (33%) per acre. Foliar: 0.5%.",
    MA + "2017/05/mircronutrients5-300x413.jpg", MP + "micronutrients-fertilizers/mahadhan-zinc-sulphate-fertilizer-zinksulf-21-33/",
    "Zinc sulphate to correct zinc deficiency.")
add("mahadhan-zn-edta", "mahadhan", "micro", "Mahadhan Zn EDTA", "Zn-EDTA",
    "Chelated zinc 12% (EDTA)", "250 g / 1 kg", None, "All crops", "Foliar: 0.5–1 g per litre of water.",
    MA + "2017/05/Chelatedzn1-kg-300x413.jpg", MP + "micronutrients-fertilizers/mahadhan-tez-zn-edta/",
    "Chelated zinc for quick foliar correction.")
add("mahadhan-fe-edta", "mahadhan", "micro", "Mahadhan Fe EDTA", "Fe-EDTA",
    "Chelated iron 12% (EDTA)", "250 g / 1 kg", None,
    "Sugarcane, groundnut, soybean, fruits on calcareous soils", "Foliar: 1 g per litre of water.",
    MA + "2017/05/micronutrients1-300x413.jpg", MP + "micronutrients-fertilizers/mahadhan-tez-fe-edta/",
    "Chelated iron to green up yellow young leaves (iron chlorosis).")
add("mahadhan-dtb", "mahadhan", "micro", "Mahadhan DTB", "B",
    "Disodium tetraborate (boron)", "1 kg", None, "Cotton, groundnut, sunflower, vegetables", "Soil: as per crop.",
    MA + "2017/05/mircronutrients4-300x413.jpg", MP + "micronutrients-fertilizers/mahadhan-tez-dtb/",
    "Boron for soil application.")
add("mahadhan-dot", "mahadhan", "micro", "Mahadhan DOT", "B 20%",
    "Disodium octaborate tetrahydrate (boron 20%)", "250 g / 1 kg", None,
    "Cotton, groundnut, vegetables, fruits", "Foliar: 1–1.5 g per litre of water.",
    MA + "2017/05/mircronutrients2-300x413.jpg", MP + "micronutrients-fertilizers/mahadhan-tez-dot/",
    "Soluble boron for foliar spray.")
add("mahadhan-combi", "mahadhan", "micro", "Mahadhan Combi (Grade 2)", "Fe+Zn+Mn+B",
    "Mixture of chelated micronutrients", "1 kg", None, "All crops", "Foliar: 1–2 g per litre of water.",
    MA + "2017/05/Chelated-Foliar-Grade-2-1-kg-.jpg", MP + "micronutrients-fertilizers/mahadhan-tez-combi-ms/",
    "All key micronutrients in one spray.")
add("mahadhan-bensulf", "mahadhan", "secondary", "Mahadhan Bensulf Superfast", "S 90%",
    "Bentonite sulphur 90%", "3 / 10 / 25 kg", None, "Oilseeds, onion, garlic, pulses",
    "Soil: 8–15 kg per acre at sowing.",
    MA + "2017/05/Mahadhan-Bensulf-25Kg-300x413.jpg", MP + "secondary-nutrients/mahadhan-bensulf/",
    "Fast-acting bentonite sulphur.")
add("mahadhan-magsulf", "mahadhan", "secondary", "Mahadhan Magsulf", "Mg+S",
    "Magnesium sulphate", "1 / 25 kg", None, "Cotton, grapes, banana, vegetables",
    "Soil: 20–40 kg per acre. Foliar: 5–10 g per litre.",
    MA + "2017/05/05.png", MP + "secondary-nutrients/mahadhan-magnesium-sulphate-fertilizer/",
    "Magnesium and sulphur to prevent leaf yellowing and reddening.")
add("mahadhan-solutek-tomato", "mahadhan", "crop", "Mahadhan Solutek Tomato", "Tomato",
    "Stage-wise water-soluble blend for tomato", "25 kg", None, "Tomato", "Through drip as per stage schedule.",
    MA + "2021/07/Mahadhan-Solutek-Tomato-300x413.jpg", MP + "crop-stage-specific-fertilizers/one-tomato-special/",
    "Crop- and stage-specific nutrition for tomato.")
add("mahadhan-solutek-banana", "mahadhan", "crop", "Mahadhan Solutek Banana", "Banana",
    "Stage-wise water-soluble blend for banana", "25 kg", None, "Banana", "Through drip as per stage schedule.",
    MA + "2024/03/Mahadhan-Solutek-Banana-300x413.jpg", MP + "crop-stage-specific-fertilizers/mahadhan-solutek-banana/",
    "Crop- and stage-specific nutrition for banana.")
add("mahadhan-solutek-grape", "mahadhan", "crop", "Mahadhan Solutek Grape", "Grapes",
    "Stage-wise water-soluble blend for grapes", "25 kg", None, "Grapes", "Through drip as per stage schedule.",
    MA + "2021/07/Mahadhan-Solutek-Grape1-300x413.jpg", MP + "crop-stage-specific-fertilizers/1-grapes-special/",
    "Crop- and stage-specific nutrition for grapes.")
add("mahadhan-solutek-pomegranate", "mahadhan", "crop", "Mahadhan Solutek Pomegranate", "Pomegranate",
    "Stage-wise water-soluble blend for pomegranate", "25 kg", None, "Pomegranate", "Through drip as per stage schedule.",
    MA + "2024/03/Mahadhan-Solutek-Pomegranate-300x413.jpg", MP + "crop-stage-specific-fertilizers/mahadhan-solutek-pomegranate/",
    "Crop- and stage-specific nutrition for pomegranate.")
add("mahadhan-solutek-sugarcane", "mahadhan", "crop", "Mahadhan Solutek Sugarcane", "Sugarcane",
    "Stage-wise water-soluble blend for sugarcane", "25 kg", None, "Sugarcane", "Through drip as per stage schedule.",
    MA + "2025/01/Solutek-Sugarcane-300x413.jpg", MP + "crop-stage-specific-fertilizers/solutek-sugarcane/",
    "Crop- and stage-specific nutrition for sugarcane.")

# ---------------------------------------------------------------- Crop protection for fruit crops
# Bayer, Tata Rallis, Dhanuka and Aries Agro. Crops, diseases and doses are
# the label claims printed on each manufacturer's product page (Dec 2026).
BY = "https://d21wnpygiixlkt.cloudfront.net/assets/Crop%20Protection%20Content/CP%20products/Fungicides%20final%20packshots/"
BYP = "https://www.bayercropscience.in/en/protect-crops/fungicides/"
RA = "https://www.rallis.com/Upload/Images/thumbnail/"
RAP = "https://www.rallis.com/business/crop-protection/"
DH = "https://api.dhanuka.com/images/"
DHP = "https://www.dhanuka.com/fungicides/"
LABEL = "Spray as per the dose printed on the pack label for your crop."

add("bayer-nativo", "bayer", "fungicide", "Nativo", "Tebu+Trifloxy",
    "Tebuconazole 50% + Trifloxystrobin 25% WG", "10 g / 50 g / 100 g / 250 g / 500 g / 1 kg", None,
    "Mango, apple, rice, tomato, wheat, chilli and more", LABEL,
    BY + "Nativo-new%20packshot.jpg", BYP + "nativo",
    "Two modern modes of action: curative tebuconazole plus protective trifloxystrobin. Controls powdery mildew and anthracnose in mango.")
add("bayer-luna-experience", "bayer", "fungicide", "Luna Experience", "Fluopyram+Tebu",
    "Fluopyram + Tebuconazole SC (SDHI + triazole)", "100 ml / 200 ml / 250 ml / 500 ml / 1 L", None,
    "Apple, grapes, chilli, onion, rice", LABEL,
    BY + "Luna-Experience-Packshot.jpg", BYP + "luna-experience",
    "New-generation systemic fungicide for powdery mildew, anthracnose, premature leaf fall (Marssonina) and blotch.")
add("bayer-antracol", "bayer", "fungicide", "Antracol", "Propineb",
    "Propineb 70% WP (with zinc)", "100 g / 250 g / 500 g / 1 kg", None,
    "Apple, pomegranate, grapes, potato, tomato, chilli, rice, cotton", LABEL,
    BY + "Antracol.png", BYP + "antracol",
    "Zinc-powered contact fungicide for scab, leaf and fruit spots, die-back and downy mildew.")
add("bayer-aliette", "bayer", "fungicide", "Aliette", "Fosetyl-Al",
    "Fosetyl-Aluminium 80% WP", "As on pack", None,
    "Grapes, cardamom, tomato", LABEL,
    BY + "Aliette.png", BYP + "aliette",
    "True systemic fungicide that moves up and down the plant. For downy mildew in grapes and Phytophthora rots.")

add("rallis-blitox", "rallis", "fungicide", "Blitox", "COC 50% WP",
    "Copper Oxychloride 50% WP (fungicide with bactericidal action)", "500 g / 25 kg", None,
    "Citrus, banana, grapes, chilli, potato, tomato, coconut",
    "Citrus canker and leaf spot, banana fruit rot and leaf spot, grapes downy mildew. " + LABEL,
    RA + "blitox-1-sm.png", RAP + "blitox",
    "Copper multisite fungicide with bactericidal property. Rain-fast, good for resistance management.")
add("rallis-contaf", "rallis", "fungicide", "Contaf", "Hexaconazole 5% EC",
    "Hexaconazole 5% EC", "100 ml to 20 L", None,
    "Mango, grapes, apple, rice, groundnut, soybean",
    "Mango and grapes powdery mildew, apple scab. " + LABEL,
    RA + "contaf-1-small.png", RAP + "contaf",
    "Broad-spectrum systemic fungicide with protective, curative and antisporulant action.")
add("rallis-contaf-plus", "rallis", "fungicide", "Contaf Plus", "Hexaconazole 5% SC",
    "Hexaconazole 5% SC", "100 ml to 20 L", None, "Mango, grapes, rice",
    "Mango and grapes powdery mildew. " + LABEL,
    RA + "contaf-plus-1-small.png", RAP + "contaf-plus",
    "Rain-fast SC formulation of hexaconazole for powdery mildew.")
add("rallis-ergon", "rallis", "fungicide", "Ergon", "Kresoxim-methyl",
    "Kresoxim-methyl 44.3% SC (strobilurin)", "100 ml / 250 ml / 500 ml / 1 L", None,
    "Grapes, chilli, potato, paddy, maize, wheat",
    "Grapes powdery and downy mildew. " + LABEL,
    RA + "ergon-1-small.png", RAP + "ergon",
    "Meso-stemic strobilurin with translaminar and vapour action.")
add("rallis-tata-m-45", "rallis", "fungicide", "Tata M-45", "Mancozeb 75% WP",
    "Mancozeb 75% WP (also supplies Zn and Mn)", "500 g / 1 kg", None,
    "Banana, guava, apple, grapes, potato, tomato, wheat, chilli",
    "Banana cigar end rot and Sigatoka, guava fruit rot, apple scab and sooty blotch. " + LABEL,
    RA + "tata-m-451-small.png", RAP + "tata-m-45",
    "Protective contact fungicide and an excellent tank-mix partner for systemic fungicides.")
add("rallis-captaf", "rallis", "fungicide", "Captaf", "Captan 50% WP",
    "Captan 50% WP", "100 g / 250 g / 500 g", None, "Apple, grapes, potato, tomato",
    "Apple scab, grapes downy mildew. " + LABEL,
    RA + "captaf-1-small.png", RAP + "captaf",
    "Multisite protective and eradicant fungicide.")
add("rallis-castello", "rallis", "fungicide", "Castello", "Difenoconazole",
    "Difenoconazole 25% EC (triazole)", "100 ml / 200 ml / 400 ml / 1 L", None,
    "Pomegranate, grapes, apple, chilli, onion, paddy",
    "Pomegranate fruit rot, grapes anthracnose and powdery mildew, apple scab. " + LABEL,
    RA + "Castello-md-thumb.png", RAP + "castello",
    "Long-lasting triazole fungicide with curative and preventive action.")
add("rallis-themifit", "rallis", "fungicide", "Themifit", "Thiophanate methyl",
    "Thiophanate Methyl 70% WP", "100 g / 250 g / 500 g / 1 kg", None, "Papaya, apple, tomato, bottle gourd",
    "Papaya powdery mildew, apple scab. " + LABEL,
    RA + "Themifit-md-thumb.png", RAP + "themifit",
    "Broad-spectrum systemic fungicide with a phytotonic effect.")
add("rallis-kriman", "rallis", "fungicide", "Kriman", "Kresoxim+Mancozeb",
    "Kresoxim-methyl 18% + Mancozeb 54% WP", "100 g / 250 g / 500 g / 1 kg", None, "Grapes, tomato",
    "Grapes downy mildew, powdery mildew and anthracnose. " + LABEL,
    RA + "Kriman-md-thumb.png", RAP + "kriman",
    "Dual action (multisite + respiration) with vapour action.")

add("dhanuka-conika", "dhanuka", "bactericide", "Conika", "Kasugamycin+COC",
    "Kasugamycin 5% + Copper Oxychloride 45% WP", "50 g / 100 g / 250 g / 300 g", None,
    "Pomegranate, grapes, rice",
    "Pomegranate: 1 g per litre. Grapes: 300 g per acre. Rice: 280 g per acre.",
    DH + "2026/3/1772871139029-Conika-new.webp", DHP + "conika",
    "Fungicide + bactericide for bacterial blight, bacterial leaf spot, fruit rot and anthracnose.")
add("dhanuka-dhanucop", "dhanuka", "fungicide", "Dhanucop", "COC 50% WP",
    "Copper Oxychloride 50% WP", "500 g / 25 kg", None, "Citrus, banana, grapes, potato, tomato, chilli",
    "1 kg per acre (citrus canker, banana Sigatoka and fruit rot, grapes mildews).",
    DH + "2026/5/1778047300169-dhanucop.webp", DHP + "dhanucop",
    "Copper fungicide that also controls bacterial diseases by contact action.")
add("dhanuka-m-45", "dhanuka", "fungicide", "Dhanuka M-45", "Mancozeb 75% WP",
    "Mancozeb 75% WP", "100 g / 250 g / 500 g / 1 kg", None, "Banana, grapes, potato, tomato, paddy, wheat",
    "600–800 g per acre.",
    DH + "2026/3/1772885984248-Dhanuka%20M-45.webp", DHP + "dhanuka-m-45",
    "Multisite contact fungicide; can be used repeatedly without resistance.")
add("dhanuka-dhanustin", "dhanuka", "fungicide", "Dhanustin", "Carbendazim 50% WP",
    "Carbendazim 50% WP", "100 g / 250 g / 500 g / 1 kg", None, "Apple, grapes, ber, cucurbits, cereals",
    "Apple scab: 2.5 g per 10 L. Grapes anthracnose: 120 g per acre. Ber powdery mildew: 10 g per 10 L.",
    DH + "2026/3/1773206967036-Dhanustin.webp", DHP + "dhanustin",
    "Broad-spectrum systemic benzimidazole fungicide with protective and curative action.")
add("dhanuka-hexadhan-plus", "dhanuka", "fungicide", "Hexadhan Plus", "Hexaconazole 5% SC",
    "Hexaconazole 5% SC", "100 ml to 5 L", None, "Mango, grapes, rice",
    "Mango powdery mildew: 2 ml per litre. Grapes powdery mildew: 200–400 ml per acre.",
    DH + "2026/3/1772886607291-Hexadhan%20Plus.webp", DHP + "hexadhan-plus",
    "Protective, curative and eradicant triazole with antisporulant action.")
add("dhanuka-cursor", "dhanuka", "fungicide", "Cursor", "Flusilazole 40% EC",
    "Flusilazole 40% EC (silico-triazole)", "50 ml / 100 ml / 250 ml", None, "Grapes, apple, chilli, paddy",
    "Grapes powdery mildew and apple scab: 0.01% spray.",
    DH + "2026/3/1772877223651-CURSOR.webp", DHP + "cursor",
    "Rain-fast systemic fungicide with vapour action, strong on powdery mildew.")
add("dhanuka-lustre", "dhanuka", "fungicide", "Lustre", "Carbendazim+Flusilazole",
    "Carbendazim 25% + Flusilazole 12.5% SE", "100 ml / 384 ml / 1 L", None, "Apple, chilli, groundnut, paddy",
    "Apple Alternaria blotch and premature leaf fall: 8 ml per 10 L.",
    DH + "2026/5/1778047088158-lustre.webp", DHP + "lustre",
    "Dual systemic fungicide for longer disease control.")
add("dhanuka-melody-duo", "dhanuka", "fungicide", "Melody Duo", "Iprovalicarb+Propineb",
    "Iprovalicarb 5.5% + Propineb 61.25% WP", "100 g / 400 g / 800 g", None, "Grapes, pomegranate, potato, tomato",
    "Grapes downy mildew: 900 g per acre. Pomegranate Phytophthora fruit rot: 40 g per 10 L.",
    DH + "2026/3/1772887837077-Melody%20DUO.webp", DHP + "melody-duo",
    "Oomycete specialist for downy mildew and Phytophthora blights.")
add("dhanuka-nissodium", "dhanuka", "fungicide", "Nissodium", "Cyflufenamid 5% EW",
    "Cyflufenamid 5% EW", "60 ml / 120 ml / 200 ml", None, "Grapes, chilli, black gram",
    "Grapes powdery mildew: 200 ml per acre.",
    DH + "2026/3/1772888002509-Nissodium%20Pack.webp", DHP + "nissodium",
    "Premium Japanese powdery mildew fungicide with a unique mode of action.")
add("dhanuka-sixer", "dhanuka", "fungicide", "Sixer", "Carbendazim+Mancozeb",
    "Carbendazim 12% + Mancozeb 63% WP", "20 g to 1 kg", None, "Mango, mandarin, grapes, apple, potato, paddy",
    "Mango 0.15% (1.5 g/L), mandarin 0.3% (3 g/L), apple 0.25% (2.5 g/L), grapes 0.15%.",
    DH + "2026/3/1772888415775-Sixer.webp", DHP + "sixer",
    "Systemic + contact combination: double protection inside and outside the plant.")
add("dhanuka-spectrum", "dhanuka", "fungicide", "Spectrum", "Azoxy+Tebu",
    "Azoxystrobin 11% + Tebuconazole 18.3% SC", "100 ml / 250 ml / 500 ml / 1 L", None,
    "Apple, grapes, chilli, onion, potato, tomato, wheat",
    "Apple blotch and premature leaf fall: 1 ml per litre. Grapes downy mildew: 300 ml per acre.",
    DH + "2026/3/1772888498232-Spectrum.webp", DHP + "spectrum",
    "Strobilurin + triazole: systemic and translaminar, broad-spectrum.")
add("dhanuka-zerox", "dhanuka", "fungicide", "Zerox", "Propiconazole 25% EC",
    "Propiconazole 25% EC", "250 ml / 500 ml / 1 L", None, "Banana, wheat, paddy, groundnut, soybean",
    "Banana Sigatoka leaf spot: 200 ml per acre.",
    DH + "2026/3/1772890322519-Zerox.webp", DHP + "zerox",
    "Systemic triazole with long residual action.")
add("dhanuka-delight", "dhanuka", "fungicide", "Delight", "Dodine 65% WP",
    "Dodine 65% WP", "100 g / 500 g", None, "Apple",
    "Apple scab: 60 g per 100 L of water.",
    DH + "2026/3/1772877631139-Delight.webp", DHP + "delight",
    "Contact fungicide for apple scab that works even at low temperature.")
add("dhanuka-kirari", "dhanuka", "fungicide", "Kirari", "Amisulbrom 20% SC",
    "Amisulbrom 20% SC", "75 ml / 150 ml / 200 ml / 500 ml", None, "Grapes, potato",
    "Grapes downy mildew: 150 ml per acre.",
    DH + "2026/3/1772887599757-Kirari%20Pack.webp", DHP + "kirari",
    "Downy mildew expert with preventive and curative action; rain-fast.")

add("aries-plantomycin", "aries", "bactericide", "Plantomycin", "Strepto+Tetracycline",
    "Streptomycin Sulphate 9% + Tetracycline Hydrochloride 1%", "50 g to 25 kg", None,
    "Fruits and vegetables with bacterial disease",
    "0.5–1 g per litre of water.",
    "https://ariesagro.com/wp-content/uploads/2022/11/plantomycin.png", "https://ariesagro.com/plantomycin/",
    "Water-soluble antibiotic bactericide, preventive and curative.")

PRODUCTS = P
