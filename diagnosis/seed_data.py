"""Crop problems and the branded products that treat them.

Fungicide doses come from the manufacturer's label (Coromandel, Bayer, Tata Rallis,
Dhanuka and Aries product pages). Fruit-crop doses marked "KVK advisory" follow
ICAR / TNAU / NHB advisories for that chemical.
Fertiliser doses follow the manufacturer's page or standard state
recommendations. Farmers should always read the label and check with their
local Krishi Vigyan Kendra (KVK) before spraying.
"""

CROPS = [
    # slug, name, hindi, emoji
    ("paddy", "Paddy (Rice)", "धान", "🌾"),
    ("wheat", "Wheat", "गेहूं", "🌾"),
    ("maize", "Maize", "मक्का", "🌽"),
    ("cotton", "Cotton", "कपास", "☁️"),
    ("sugarcane", "Sugarcane", "गन्ना", "🎋"),
    ("soybean", "Soybean", "सोयाबीन", "🫘"),
    ("groundnut", "Groundnut", "मूंगफली", "🥜"),
    ("potato", "Potato", "आलू", "🥔"),
    ("tomato", "Tomato", "टमाटर", "🍅"),
    ("chilli", "Chilli", "मिर्च", "🌶️"),
    ("onion", "Onion", "प्याज", "🧅"),
    ("grapes", "Grapes", "अंगूर", "🍇"),
    ("banana", "Banana", "केला", "🍌"),
    ("pomegranate", "Pomegranate", "अनार", "🍎"),
    ("papaya", "Papaya", "पपीता", "🍈"),
    ("apple", "Apple", "सेब", "🍏"),
    ("bottle-gourd", "Bottle gourd", "लौकी", "🥒"),
    ("mango", "Mango", "आम", "🥭"),
    ("citrus", "Citrus (kinnow, orange, mosambi, lemon)", "नींबू वर्गीय (किन्नू, संतरा, मौसमी, नींबू)", "🍊"),
    ("guava", "Guava", "अमरूद", "🍐"),
    ("litchi", "Litchi", "लीची", "🍒"),
    ("sapota", "Sapota (Chiku)", "चीकू", "🌰"),
]

SYMPTOMS = {
    # key: (plant part, English, Hindi)
    "eye_spots": ("Leaf", "Spindle or eye-shaped spots with a grey centre and brown edge", "पत्तों पर आंख/नाव जैसे धब्बे, बीच में राख जैसा रंग"),
    "neck_rot": ("Ear / panicle", "Neck of the panicle turns black and breaks, grains stay empty", "बाली की गर्दन काली होकर टूट जाती है, दाने खाली"),
    "brown_oval_spots": ("Leaf", "Many small oval brown spots, like sesame seeds", "पत्तों पर तिल जैसे छोटे भूरे धब्बे"),
    "sheath_lesions": ("Stem", "Grey-green oval patches on the leaf sheath near the water line", "पानी की सतह के पास तने पर हरे-भूरे अंडाकार धब्बे"),
    "rust_pustules": ("Leaf", "Orange, brown or black powdery pustules on leaves or stems", "पत्तों/तनों पर नारंगी, भूरे या काले पाउडर जैसे फफोले (रतुआ)"),
    "white_powder": ("Leaf", "White powdery coating on leaves, stems or fruits", "पत्तों/फलों पर सफेद पाउडर की परत"),
    "water_soaked": ("Leaf", "Dark water-soaked patches that spread fast in cool, humid weather", "ठंडे-नम मौसम में तेजी से फैलने वाले गीले काले धब्बे"),
    "white_mould_under": ("Leaf", "White fungal growth on the underside of leaves", "पत्तों के नीचे सफेद फफूंद"),
    "tuber_rot": ("Fruit / tuber", "Tubers show a brown, firm rot under the skin", "कंद के छिलके के नीचे भूरा सड़न"),
    "target_spots": ("Leaf", "Brown spots with rings like a target, on older leaves first", "पुराने पत्तों पर गोल छल्लों वाले भूरे धब्बे"),
    "round_spots_halo": ("Leaf", "Round dark-brown spots with a yellow ring around them", "पीले घेरे वाले गोल गहरे भूरे धब्बे"),
    "leaf_blight_long": ("Leaf", "Long grey-green to tan lesions running along the leaf", "पत्ती की लंबाई में लंबे भूरे-मटमैले धब्बे"),
    "downy": ("Leaf", "Pale yellow streaks on leaves with white downy growth below", "पत्तों पर पीली धारियां और नीचे सफेद रोएंदार फफूंद"),
    "scab": ("Fruit / tuber", "Dark olive, scabby spots on leaves and fruits", "पत्तों और फलों पर गहरे जैतूनी खुरदरे धब्बे"),
    "fruit_rot_sunken": ("Fruit / tuber", "Sunken dark spots on fruits that later rot", "फलों पर धंसे हुए काले धब्बे जो बाद में सड़ जाते हैं"),
    "seedlings_collapse": ("Root / base", "Seedlings rot at the base and fall over in the nursery", "नर्सरी में पौधे जड़ के पास सड़कर गिर जाते हैं"),
    "old_leaves_yellow": ("Leaf", "Older (lower) leaves turn pale yellow all over", "नीचे के पुराने पत्ते पूरे पीले पड़ जाते हैं"),
    "stunted": ("Whole plant", "Plants are stunted and grow slowly", "पौधे बौने रह जाते हैं, बढ़वार धीमी"),
    "rusty_patches": ("Leaf", "Rusty brown patches on older leaves and poor tillering", "पुराने पत्तों पर जंग जैसे भूरे धब्बे, कल्ले कम"),
    "white_bands_young": ("Leaf", "Young leaves show white or pale bands near the base", "नई पत्तियों के निचले हिस्से में सफेद/पीली पट्टियां"),
    "interveinal_old": ("Leaf", "Older leaves yellow between the veins while veins stay green", "पुराने पत्तों में नसों के बीच पीलापन, नसें हरी"),
    "red_old_leaves": ("Leaf", "Older leaves turn reddish-purple", "पुराने पत्ते लाल-बैंगनी हो जाते हैं"),
    "young_yellow_green_veins": ("Leaf", "Young top leaves turn yellow while veins stay green", "ऊपर की नई पत्तियां पीली, नसें हरी"),
    "young_pale_uniform": ("Leaf", "Young top leaves turn pale yellow all over", "ऊपर की नई पत्तियां पूरी हल्की पीली"),
    "edges_scorched": ("Leaf", "Leaf edges and tips turn brown and dry on older leaves", "पुराने पत्तों के किनारे भूरे होकर सूखते हैं"),
    "small_produce": ("Fruit / tuber", "Fruits, tubers or grains stay small and poorly filled", "फल, कंद या दाने छोटे और कम भरे"),
    "flower_drop": ("Flower", "Flowers, squares or young fruits drop", "फूल, कलियां या छोटे फल झड़ते हैं"),
    "deformed_tip": ("Whole plant", "Growing tip dies or new leaves are thick, brittle and deformed", "ऊपरी कली सूखती है, नई पत्तियां मोटी व टेढ़ी"),
    "blossom_end_rot": ("Fruit / tuber", "Dark, sunken, leathery patch at the bottom of the fruit", "फल के निचले सिरे पर काला धंसा चमड़े जैसा धब्बा"),
    "fruit_cracking": ("Fruit / tuber", "Fruits crack or split", "फल फटते हैं"),
    "poor_nodules": ("Root / base", "Few or no pink nodules on the roots", "जड़ों पर गुलाबी गांठें कम या नहीं"),
    # fruit crops
    "white_powder_flowers": ("Flower", "White powder on flowers (bloom / panicle) and tiny fruits", "बौर/फूलों और छोटे फलों पर सफेद पाउडर"),
    "flower_blacken": ("Flower", "Flowers and bloom turn black and dry; tiny fruits drop", "बौर/फूल काले होकर सूखते हैं, छोटे फल झड़ते हैं"),
    "twig_dieback": ("Stem", "Twigs and branches dry from the tip downwards, bark turns dark", "टहनियां ऊपर से नीचे की ओर सूखती हैं, छाल काली"),
    "black_soot": ("Leaf", "Black sooty layer on leaves and fruits that rubs off", "पत्तों/फलों पर काली कालिख जैसी परत जो रगड़ने पर हटती है"),
    "raised_corky_spots": ("Fruit / tuber", "Raised, rough, corky brown spots (canker) with a yellow ring on leaves, twigs or fruits", "पत्तों, टहनियों या फलों पर उभरे खुरदरे कॉर्क जैसे भूरे धब्बे, पीले घेरे के साथ"),
    "angular_black_spots": ("Leaf", "Small angular black, water-soaked spots on leaves", "पत्तों पर छोटे कोणीय काले गीले धब्बे"),
    "oily_spots": ("Fruit / tuber", "Oily, water-soaked spots on fruits that turn black and crack", "फलों पर तैलीय गीले धब्बे जो काले होकर फटते हैं"),
    "wilting": ("Whole plant", "Leaves turn yellow, droop and the whole plant or a branch wilts and dies", "पत्ते पीले होकर लटकते हैं, पूरा पौधा या डाली मुरझाकर सूखती है"),
    "gum_ooze": ("Stem", "Gum oozes from cracked bark near the base of the trunk", "तने के निचले हिस्से में फटी छाल से गोंद निकलता है"),
    "streaks_banana": ("Leaf", "Yellow streaks on leaves that become long brown spots with grey centres", "पत्तों पर पीली धारियां जो बीच में राख रंग वाले लंबे भूरे धब्बे बनती हैं"),
    "fruit_tip_rot": ("Fruit / tuber", "Fruit tip turns black and dry like the ash of a cigar", "फल का सिरा सिगार की राख जैसा काला-सूखा"),
    "split_stem": ("Stem", "Base of the stem splits; inside the stem is brown or reddish", "तने का निचला हिस्सा फटता है, अंदर भूरा या लाल"),
    "rhizome_rot_smell": ("Root / base", "Base of the plant rots with a bad smell and the plant topples", "जड़/कंद सड़ता है, बदबू आती है, पौधा गिर जाता है"),
    "yellow_oily_leaf": ("Leaf", "Yellow oily patches on top of the leaf with white downy growth below", "पत्ते के ऊपर पीले तैलीय धब्बे, नीचे सफेद रोएंदार फफूंद"),
    "leaf_drop_early": ("Leaf", "Dark brown blotches on leaves and leaves drop early", "पत्तों पर गहरे भूरे धब्बे और समय से पहले पत्ते झड़ना"),
    "small_dark_spots_fruit": ("Fruit / tuber", "Small dark brown or black spots on fruits", "फलों पर छोटे गहरे भूरे या काले धब्बे"),
    "foot_rot_watery": ("Root / base", "Water-soaked rotting patch on the stem at soil level", "मिट्टी के पास तने पर गीला सड़ता धब्बा"),
    "mottled_small_leaves": ("Leaf", "Leaves small and narrow with yellow mottling (little leaf)", "पत्तियां छोटी, पतली और पीली चितकबरी"),
    "fruit_drop": ("Fruit / tuber", "Young or mature fruits drop heavily", "छोटे या बड़े फल ज्यादा झड़ते हैं"),
    "sooty_blotch": ("Fruit / tuber", "Dull smoky blotches and tiny black dots on the fruit skin", "फल के छिलके पर धुएं जैसे धब्बे और छोटे काले बिंदु"),
    "leaf_spots_purple": ("Leaf", "Small purple-brown spots that join into bigger blotches", "छोटे बैंगनी-भूरे धब्बे जो मिलकर बड़े बनते हैं"),
}

# Each disease: crop, slug, name, hindi, cause, pathogen, symptom keys,
# description, prevention, [(product slug, dose, method), ...] in order of preference
D = []


def disease(crop, slug, name, hindi, cause, pathogen, symptoms, description, prevention, recs):
    D.append(dict(crop=crop, slug=slug, name=name, hindi_name=hindi, cause=cause, pathogen=pathogen,
                  symptoms=symptoms, description=description, prevention=prevention, recs=recs))


ZINC = [
    ("iffco-zinc-sulphate-33", "2–3 kg per acre at sowing; repeat in standing crop if needed", "Soil"),
    ("mahadhan-zinksulf", "10 kg (21%) or 6 kg (33%) per acre", "Soil"),
    ("acumist-zinc", "1–1.5 ml per litre of water", "Foliar spray"),
    ("novozin", "0.5–1 g per litre of water", "Foliar spray"),
    ("iffco-zsb", "1 L per acre mixed with compost", "Soil"),
]
NITROGEN = [
    ("iffco-neem-coated-urea", "Top-dress as per state recommendation, in 2–3 splits", "Soil"),
    ("iffco-nano-urea-plus", "2–4 ml per litre of water", "Foliar spray"),
    ("gromor-urea", "Top-dress as per state recommendation", "Soil"),
]
IRON = [
    ("mahadhan-fe-edta", "1 g per litre of water, 2–3 sprays 10 days apart", "Foliar spray"),
    ("mahadhan-combi", "1–2 g per litre of water", "Foliar spray"),
]
SULPHUR = [
    ("iffco-sulphur-bentonite", "12–15 kg per acre", "Soil"),
    ("gromor-sulphur", "8–15 kg per acre", "Soil"),
    ("sulphamax", "8–15 kg per acre", "Soil"),
    ("mahadhan-bensulf", "8–15 kg per acre", "Soil"),
]
MAGNESIUM = [
    ("iffco-magnesium-sulphate", "Foliar 5–10 g per litre, or 40–60 kg per acre in soil", "Foliar / soil"),
    ("gromor-magnesium-sulphate", "Foliar 5–10 g per litre", "Foliar spray"),
    ("mahadhan-magsulf", "Foliar 5–10 g per litre", "Foliar spray"),
]
BORON = [
    ("iffco-boron-20", "1–2 g per litre of warm water", "Foliar spray"),
    ("folibor", "1–1.5 g per litre of water", "Foliar spray"),
    ("mahadhan-dot", "1–1.5 g per litre of water", "Foliar spray"),
]
CALCIUM = [
    ("iffco-calcium-nitrate", "5–10 g per litre of water, or through drip", "Foliar / drip"),
    ("gromor-power-cn", "Through drip as per crop stage", "Drip"),
    ("acumist-calcium", "2–3 ml per litre of water", "Foliar spray"),
    ("mahadhan-calcium-nitrate", "5–10 g per litre of water, or through drip", "Foliar / drip"),
]
POTASH = [
    ("gromor-mop", "As per crop recommendation, basal and top dressing", "Soil"),
    ("iffco-potassium-nitrate", "5–10 g per litre of water", "Foliar spray"),
    ("iffco-sop-0-0-50", "5–10 g per litre of water, or through drip", "Foliar / drip"),
]

# ------------------------------------------------------------------ Paddy
disease("paddy", "paddy-blast", "Blast", "झोंका रोग (ब्लास्ट)", "fungal", "Magnaporthe oryzae",
        ["eye_spots", "neck_rot"],
        "The most damaging rice disease. Spots appear on leaves, and in neck blast the panicle breaks and grains stay empty.",
        "Keep water standing in the field and do not drain it for long, because dry soil makes blast worse. Avoid excess nitrogen. Use resistant varieties and treat seed before sowing.",
        [("lancia", "500 g per acre", "Spray"),
         ("magnite", "1 ml per litre of water", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("paddy", "paddy-brown-spot", "Brown spot", "भूरा धब्बा रोग", "fungal", "Bipolaris oryzae",
        ["brown_oval_spots", "stunted"],
        "Common on poor, potash-deficient soils. Small brown spots cover the leaves and grains turn discoloured.",
        "Balance fertiliser with enough potash. Treat seed before sowing.",
        [("lancia", "500 g per acre", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray"),
         ("gromor-mop", "As per soil test to correct potash", "Soil")])
disease("paddy", "paddy-sheath-blight", "Sheath blight", "शीथ ब्लाइट (पर्णच्छद अंगमारी)", "fungal", "Rhizoctonia solani",
        ["sheath_lesions"],
        "Patches start on the sheath at the water line and climb up the plant in dense, well-fertilised fields.",
        "Keep proper spacing and avoid excess nitrogen.",
        [("magnite", "1 ml per litre of water", "Spray")])
disease("paddy", "paddy-khaira", "Zinc deficiency (Khaira)", "खैरा रोग (जिंक की कमी)", "deficiency", "Lack of zinc",
        ["rusty_patches", "stunted"],
        "Seen 2–4 weeks after transplanting on alkaline or waterlogged soils.",
        "Apply zinc sulphate at puddling every 2–3 seasons.",
        ZINC)
disease("paddy", "paddy-nitrogen", "Nitrogen deficiency", "नाइट्रोजन की कमी", "deficiency", "Lack of nitrogen",
        ["old_leaves_yellow", "stunted"],
        "Lower leaves turn yellow first and tillering is poor.",
        "Split nitrogen into 2–3 doses. Use bio-fertilisers with compost.",
        NITROGEN + [("iffco-azospirillum", "Seedling root dip 5–10 ml per litre", "Root dip")])

# ------------------------------------------------------------------ Wheat
disease("wheat", "wheat-rust", "Rust (yellow, brown or black)", "गेरुआ / रतुआ रोग", "fungal", "Puccinia species",
        ["rust_pustules"],
        "Powdery pustules form on leaves and stems. Yellow rust spreads fast in cool, humid weather.",
        "Grow resistant varieties and sow on time.",
        [("magnite", "1 ml per litre of water (500 L per hectare)", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("wheat", "wheat-powdery-mildew", "Powdery mildew", "चूर्णिल आसिता", "fungal", "Blumeria graminis",
        ["white_powder"],
        "White powder on leaves reduces photosynthesis and grain filling.",
        "Avoid very dense sowing and excess nitrogen.",
        [("magnite", "1 ml per litre of water", "Spray")])
disease("wheat", "wheat-zinc", "Zinc deficiency", "जिंक की कमी", "deficiency", "Lack of zinc",
        ["white_bands_young", "stunted"],
        "Common in rice–wheat systems. Leaves show pale bands and plants stay small.",
        "Apply zinc sulphate at sowing.",
        ZINC)
disease("wheat", "wheat-nitrogen", "Nitrogen deficiency", "नाइट्रोजन की कमी", "deficiency", "Lack of nitrogen",
        ["old_leaves_yellow", "stunted"],
        "Lower leaves turn yellow and tillers are few.",
        "Apply nitrogen in splits at crown-root initiation and tillering.",
        NITROGEN)

# ------------------------------------------------------------------ Maize
disease("maize", "maize-leaf-blight", "Turcicum leaf blight", "पत्ती झुलसा रोग", "fungal", "Exserohilum turcicum",
        ["leaf_blight_long"],
        "Long cigar-shaped lesions dry the leaves from below.",
        "Rotate crops and remove infected residue.",
        [("marlett-m-45", "600–800 g per acre", "Spray")])
disease("maize", "maize-downy-mildew", "Downy mildew", "मृदुरोमिल आसिता", "fungal", "Peronosclerospora species",
        ["downy", "stunted"],
        "Leaves show pale streaks with white growth beneath. Plants may not form cobs.",
        "Use treated seed and remove infected plants early.",
        [("marlett-m-45", "600–800 g per acre", "Spray")])
disease("maize", "maize-white-bud", "Zinc deficiency (White bud)", "सफेद कली (जिंक की कमी)", "deficiency", "Lack of zinc",
        ["white_bands_young", "stunted"],
        "Young leaves show broad white bands near the base.",
        "Apply zinc sulphate at sowing.",
        ZINC)

# ------------------------------------------------------------------ Cotton
disease("cotton", "cotton-magnesium", "Leaf reddening (Magnesium deficiency)", "लाल पत्ती (मैग्नीशियम की कमी)", "deficiency", "Lack of magnesium",
        ["red_old_leaves", "interveinal_old"],
        "Older leaves turn red-purple, especially at boll formation.",
        "Spray magnesium sulphate at flowering and boll formation.",
        MAGNESIUM + [("acuspray-cotton", "5 g per litre of water", "Foliar spray")])
disease("cotton", "cotton-boron", "Square and boll shedding (Boron deficiency)", "कलियों/टिंडों का झड़ना (बोरॉन की कमी)", "deficiency", "Lack of boron",
        ["flower_drop", "deformed_tip"],
        "Squares and young bolls drop and bolls are malformed.",
        "Spray boron at square formation and flowering.",
        BORON)
disease("cotton", "cotton-potash", "Potassium deficiency", "पोटाश की कमी", "deficiency", "Lack of potassium",
        ["edges_scorched", "small_produce"],
        "Leaf edges scorch, bolls stay small and fibre quality drops.",
        "Apply potash as basal dose and spray potassium nitrate at boll development.",
        POTASH + [("acuspray-cotton", "5 g per litre of water", "Foliar spray")])

# ------------------------------------------------------------------ Sugarcane
disease("sugarcane", "sugarcane-iron", "Iron chlorosis", "आयरन की कमी (पीलापन)", "deficiency", "Lack of available iron",
        ["young_yellow_green_veins"],
        "Common on calcareous soils. The whole top can turn yellow-white.",
        "Add organic manure and spray chelated iron.",
        IRON)
disease("sugarcane", "sugarcane-nitrogen", "Nitrogen deficiency", "नाइट्रोजन की कमी", "deficiency", "Lack of nitrogen",
        ["old_leaves_yellow", "stunted"],
        "Leaves turn pale and canes stay thin.",
        "Apply nitrogen in splits and treat setts with Acetobacter.",
        NITROGEN + [("iffco-acetobacter", "Dip setts in a 1% solution before planting", "Sett treatment")])

# ------------------------------------------------------------------ Soybean
disease("soybean", "soybean-nodulation", "Poor nodulation (Nitrogen deficiency)", "जड़ गांठें कम (नाइट्रोजन की कमी)", "deficiency", "Low Rhizobium in soil",
        ["poor_nodules", "old_leaves_yellow"],
        "Without nodules the crop cannot fix its own nitrogen and turns pale.",
        "Treat seed with Rhizobium every season before sowing.",
        [("iffco-rhizobium", "5–10 ml per kg of seed", "Seed treatment"),
         ("iffco-psb", "5–10 ml per kg of seed", "Seed treatment")])
disease("soybean", "soybean-sulphur", "Sulphur deficiency", "सल्फर की कमी", "deficiency", "Lack of sulphur",
        ["young_pale_uniform"],
        "Young leaves turn pale yellow and oil content falls.",
        "Apply a sulphur-containing fertiliser at sowing.",
        [("grosmart", "As per crop recommendation at sowing", "Soil")] + SULPHUR)
disease("soybean", "soybean-iron", "Iron chlorosis", "आयरन की कमी", "deficiency", "Lack of available iron",
        ["young_yellow_green_veins"],
        "Young leaves turn yellow with green veins on high-pH soils.",
        "Spray chelated iron at the first sign.",
        IRON)

# ------------------------------------------------------------------ Groundnut
disease("groundnut", "groundnut-tikka", "Tikka leaf spot", "टिक्का रोग", "fungal", "Cercospora / Phaeoisariopsis",
        ["round_spots_halo"],
        "Dark round spots with yellow rings cause early leaf fall.",
        "Rotate crops and remove volunteer plants.",
        [("jatayu", "350–600 g per acre", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("groundnut", "groundnut-rust", "Rust", "रतुआ रोग", "fungal", "Puccinia arachidis",
        ["rust_pustules"],
        "Orange-brown pustules on the underside of leaves.",
        "Sow on time and avoid late crops.",
        [("jatayu", "350–600 g per acre", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("groundnut", "groundnut-iron", "Iron chlorosis", "आयरन की कमी", "deficiency", "Lack of available iron",
        ["young_yellow_green_veins"],
        "Young leaves turn yellow-white on calcareous soils.",
        "Spray chelated iron 2–3 times.",
        IRON)
disease("groundnut", "groundnut-sulphur", "Sulphur deficiency", "सल्फर की कमी", "deficiency", "Lack of sulphur",
        ["young_pale_uniform"],
        "Young leaves pale yellow, fewer pods and low oil.",
        "Apply sulphur or gypsum at sowing.",
        SULPHUR + [("gromor-ssp", "As per crop recommendation at sowing", "Soil")])

# ------------------------------------------------------------------ Potato
disease("potato", "potato-late-blight", "Late blight", "पछेती झुलसा", "fungal", "Phytophthora infestans",
        ["water_soaked", "white_mould_under", "tuber_rot"],
        "Spreads very fast in cool, cloudy, humid weather and can wipe out a field in days.",
        "Use healthy seed. Spray protectively when cool, foggy weather is forecast.",
        [("marlett-m-45", "600–800 g per acre", "Spray"),
         ("jatayu", "350–500 g per acre", "Spray")])
disease("potato", "potato-early-blight", "Early blight", "अगेती झुलसा", "fungal", "Alternaria solani",
        ["target_spots"],
        "Target-like rings on older leaves that dry and drop.",
        "Keep plants well fed and rotate crops.",
        [("jatayu", "350–500 g per acre", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("potato", "potato-potash", "Potassium deficiency", "पोटाश की कमी", "deficiency", "Lack of potassium",
        ["edges_scorched", "small_produce"],
        "Leaf edges scorch and tubers stay small.",
        "Apply potash at planting and spray at tuber bulking.",
        [("acuspray-potato", "5 g per litre at tuber initiation and bulking", "Foliar spray")] + POTASH)

# ------------------------------------------------------------------ Tomato
disease("tomato", "tomato-late-blight", "Late blight", "पछेती झुलसा", "fungal", "Phytophthora infestans",
        ["water_soaked", "white_mould_under"],
        "Dark greasy patches on leaves and fruits in cool, humid weather.",
        "Stake plants for air flow and avoid overhead irrigation.",
        [("magnite", "1 ml per litre of water", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("tomato", "tomato-early-blight", "Early blight", "अगेती झुलसा", "fungal", "Alternaria solani",
        ["target_spots"],
        "Ringed brown spots on older leaves; the plant loses leaves from the bottom.",
        "Remove lower infected leaves and rotate crops.",
        [("magnite", "1 ml per litre of water", "Spray"),
         ("marlett-m-45", "600–800 g per acre", "Spray")])
disease("tomato", "tomato-blossom-end-rot", "Blossom end rot (Calcium deficiency)", "फल के सिरे का सड़ना (कैल्शियम की कमी)", "deficiency", "Lack of calcium in fruit",
        ["blossom_end_rot"],
        "Caused by low calcium and uneven watering. Fruits become unsaleable.",
        "Water evenly and give calcium from flowering onwards.",
        CALCIUM)
disease("tomato", "tomato-boron", "Fruit cracking (Boron deficiency)", "फल फटना (बोरॉन की कमी)", "deficiency", "Lack of boron",
        ["fruit_cracking", "deformed_tip"],
        "Fruits crack and growing tips die back.",
        "Spray boron at flowering.",
        BORON)

# ------------------------------------------------------------------ Chilli
disease("chilli", "chilli-damping-off", "Damping off", "आर्द्र गलन", "fungal", "Pythium / Rhizoctonia",
        ["seedlings_collapse"],
        "Nursery seedlings rot at the base and collapse.",
        "Use raised nursery beds with good drainage and treated seed.",
        [("marlett-m-45", "3 g per litre of water", "Soil drench")])
disease("chilli", "chilli-fruit-rot", "Fruit rot and die-back (Anthracnose)", "फल सड़न / डाई-बैक", "fungal", "Colletotrichum capsici",
        ["fruit_rot_sunken"],
        "Sunken spots on ripening fruits; twigs dry from the tip.",
        "Remove infected fruits and twigs.",
        [("marlett-m-45", "600–800 g per acre", "Spray")])
disease("chilli", "chilli-leaf-spot", "Leaf spot", "पत्ती धब्बा", "fungal", "Cercospora capsici",
        ["round_spots_halo"],
        "Round spots with grey centres; leaves drop early.",
        "Rotate crops and avoid overhead irrigation.",
        [("marlett-m-45", "600–800 g per acre", "Spray")])
disease("chilli", "chilli-flower-drop", "Flower drop (Boron deficiency)", "फूल झड़ना (बोरॉन की कमी)", "deficiency", "Lack of boron",
        ["flower_drop"],
        "Flowers and small fruits drop, especially in hot weather.",
        "Spray boron and balanced foliar nutrition at flowering.",
        BORON + [("acuspray-chilli", "5 g per litre of water", "Foliar spray")])

# ------------------------------------------------------------------ Onion
disease("onion", "onion-sulphur", "Sulphur deficiency", "सल्फर की कमी", "deficiency", "Lack of sulphur",
        ["young_pale_uniform", "small_produce"],
        "Leaves pale, bulbs small with poor pungency and storage.",
        "Apply sulphur at planting.",
        [("mahadhan-croptek-8-21-21", "As per crop recommendation at planting", "Soil"),
         ("grosmart", "As per crop recommendation at planting", "Soil")] + SULPHUR)

# ------------------------------------------------------------------ Fruits
disease("grapes", "grapes-magnesium", "Magnesium deficiency", "मैग्नीशियम की कमी", "deficiency", "Lack of magnesium",
        ["interveinal_old"],
        "Older leaves yellow between veins, then turn brown.",
        "Spray magnesium sulphate before flowering and after fruit set.",
        MAGNESIUM)
disease("banana", "banana-potash", "Potassium deficiency", "पोटाश की कमी", "deficiency", "Lack of potassium",
        ["edges_scorched", "small_produce"],
        "Leaf margins scorch and bunches stay small and thin.",
        "Banana needs high potash. Give it in splits through drip.",
        [("fitsol-banana", "Through drip as per stage schedule", "Drip"),
         ("mahadhan-solutek-banana", "Through drip as per stage schedule", "Drip")] + POTASH)
disease("pomegranate", "pomegranate-cracking", "Fruit cracking", "फल फटना", "deficiency", "Lack of boron and calcium, uneven watering",
        ["fruit_cracking"],
        "Fruits split open, mostly after irregular watering.",
        "Water evenly and spray calcium and boron at fruit development.",
        CALCIUM[:2] + BORON[:2] + [("fitsol-pomegranate", "Through drip as per stage schedule", "Drip")])
disease("bottle-gourd", "bottle-gourd-anthracnose", "Anthracnose", "एन्थ्रेक्नोज", "fungal", "Colletotrichum species",
        ["fruit_rot_sunken", "round_spots_halo"],
        "Spots on leaves and sunken lesions on fruits.",
        "Rotate crops and use clean seed.",
        [("hexastop", "572 g per acre", "Spray")])

# ================================================================== Fruit crops
# Every fruit problem lists products in 3 levels:
#   S = most powerful (heavy attack), M = medium, L = mild (light / early attack, preventive).
# Doses marked "label" are the manufacturer's label claim for that crop. Doses marked
# "KVK advisory" follow ICAR / TNAU / NHB advisories where the product's chemical is
# advised but the crop is not printed on that brand's label.
S, M, L = 1, 2, 3
ADV = " (KVK advisory)"

# ------------------------------------------------------------------ Mango
disease("mango", "mango-powdery-mildew", "Powdery mildew", "चूर्णिल आसिता (खर्रा)", "fungal", "Oidium mangiferae",
        ["white_powder_flowers", "fruit_drop", "white_powder"],
        "White powder covers the bloom and tiny fruits in cool, dry weather with foggy nights. Flowers dry and fruits drop, so the crop can be lost at bloom.",
        "Spray at bud burst, again at full bloom and at pea-size fruit. Do not wait for the powder to spread.",
        [("bayer-nativo", "As on pack label (label: mango powdery mildew)", "Spray", S),
         ("dhanuka-sixer", "1.5 g per litre (0.15%) (label)", "Spray", S),
         ("dhanuka-hexadhan-plus", "2 ml per litre (0.2%) (label)", "Spray", S),
         ("rallis-contaf", "As on pack label (label: mango powdery mildew)", "Spray", M),
         ("rallis-contaf-plus", "As on pack label (label: mango powdery mildew)", "Spray", M),
         ("hexastop", "1 g per litre" + ADV, "Spray", M),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", L)])
disease("mango", "mango-anthracnose", "Anthracnose (blossom blight and fruit rot)", "एन्थ्रेक्नोज (बौर झुलसा, फल सड़न)", "fungal", "Colletotrichum gloeosporioides",
        ["flower_blacken", "fruit_rot_sunken", "round_spots_halo"],
        "Black spots on leaves, bloom turns black, and ripe fruits get sunken black patches that rot in storage.",
        "Prune dead twigs and burn fallen leaves. Spray before flowering in humid weather; dip harvested fruit in hot water (52 °C, 5 minutes).",
        [("bayer-nativo", "As on pack label (label: mango anthracnose)", "Spray", S),
         ("dhanuka-sixer", "1.5 g per litre (0.15%) (label)", "Spray", S),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", M),
         ("rallis-themifit", "1 g per litre" + ADV, "Spray", M),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", L),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("mango", "mango-dieback", "Die-back", "डाई-बैक (टहनी सूखना)", "fungal", "Lasiodiplodia theobromae",
        ["twig_dieback", "gum_ooze"],
        "Twigs dry from the tip, leaves turn brown and fall, and gum oozes from branches.",
        "Cut dry twigs 8–10 cm below the dead part and paint the cut with copper paste.",
        [("dhanuka-sixer", "2 g per litre" + ADV, "Spray after pruning", S),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray after pruning", S),
         ("rallis-blitox", "3 g per litre; paste of 100 g in 1 L water on cut ends" + ADV, "Spray / paste", M),
         ("dhanuka-dhanucop", "3 g per litre" + ADV, "Spray", L)])
disease("mango", "mango-bacterial-canker", "Bacterial canker (black spot)", "बैक्टीरियल कैंकर (काला धब्बा)", "bacterial", "Xanthomonas campestris pv. mangiferaeindicae",
        ["angular_black_spots", "raised_corky_spots"],
        "Angular black spots on leaves and raised black cankers on fruits and twigs; fruits crack and ooze.",
        "Use disease-free grafts, remove infected twigs and avoid injuries to fruit.",
        [("aries-plantomycin", "0.5–1 g per litre (mix with copper)", "Spray", S),
         ("dhanuka-conika", "1 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("dhanuka-dhanucop", "2–3 g per litre, preventive" + ADV, "Spray", L)])
disease("mango", "mango-sooty-mould", "Sooty mould", "काली फफूंद (सूटी मोल्ड)", "fungal", "Capnodium mangiferae",
        ["black_soot"],
        "Black sooty layer grows on the sticky honeydew left by mango hoppers and mealy bugs, so leaves make less food.",
        "Control hoppers and mealy bugs first. A starch spray (20 g per litre) helps the black layer peel off.",
        [("dhanuka-sixer", "2 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("mango", "mango-fruit-drop", "Fruit drop (Boron / Zinc deficiency)", "फल झड़ना (बोरॉन / जिंक की कमी)", "deficiency", "Lack of boron and zinc",
        ["fruit_drop", "mottled_small_leaves"],
        "Pea-size and marble-size fruits drop heavily; leaves are small and mottled.",
        "Water regularly during fruit set and spray boron and zinc before flowering and after fruit set.",
        [("folibor", "1–1.5 g per litre of water", "Foliar spray", S),
         ("iffco-boron-20", "1–2 g per litre of warm water", "Foliar spray", S),
         ("novozin", "0.5–1 g per litre of water", "Foliar spray", S),
         ("mahadhan-dot", "1–1.5 g per litre of water", "Foliar spray", M),
         ("acumist-zinc", "1–1.5 ml per litre of water", "Foliar spray", M),
         ("iffco-zinc-sulphate-33", "100–250 g per tree in the basin, by tree age", "Soil", L),
         ("iffco-zsb", "As per pack, mixed with compost in the basin", "Soil", L)])

# ------------------------------------------------------------------ Banana
disease("banana", "banana-sigatoka", "Sigatoka leaf spot", "सिगाटोका पत्ती धब्बा", "fungal", "Mycosphaerella musicola",
        ["streaks_banana"],
        "Yellow streaks become long brown spots with grey centres; leaves dry early and bunches stay small.",
        "Remove and burn spotted leaves. Keep the field drained and plants well spaced.",
        [("dhanuka-zerox", "200 ml per acre (label)", "Spray", S),
         ("dhanuka-m-45", "600–800 g per acre (label)", "Spray", M),
         ("rallis-tata-m-45", "As on pack label (label: banana Sigatoka)", "Spray", M),
         ("dhanuka-dhanucop", "1 kg per acre (label)", "Spray", L),
         ("rallis-blitox", "As on pack label (label: banana leaf spot)", "Spray", L)])
disease("banana", "banana-panama-wilt", "Panama wilt (Fusarium wilt)", "पनामा उकठा रोग", "fungal", "Fusarium oxysporum f. sp. cubense",
        ["wilting", "split_stem"],
        "Older leaves yellow from the edge and hang around the stem like a skirt; the stem base splits and is reddish inside.",
        "Plant healthy suckers from a clean field, avoid waterlogging and do not replant banana in a wilted field for 3–4 years.",
        [("dhanuka-dhanustin", "2 g per litre, 2–3 L per plant around the base" + ADV, "Soil drench", S),
         ("rallis-themifit", "2 g per litre around the base" + ADV, "Soil drench", M)])
disease("banana", "banana-cigar-end-rot", "Cigar end rot", "सिगार एंड रॉट", "fungal", "Verticillium theobromae",
        ["fruit_tip_rot"],
        "Tips of the fingers turn black and dry like cigar ash.",
        "Remove the dry flower parts from the finger tips and cover bunches.",
        [("rallis-tata-m-45", "As on pack label (label: banana cigar end rot)", "Spray on bunch", S),
         ("dhanuka-m-45", "2.5 g per litre" + ADV, "Spray on bunch", M),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray on bunch", L)])
disease("banana", "banana-fruit-rot", "Fruit rot (Anthracnose)", "फल सड़न (एन्थ्रेक्नोज)", "fungal", "Colletotrichum musae",
        ["fruit_rot_sunken"],
        "Black sunken patches on ripening fingers that spread and rot the fruit.",
        "Harvest at the right stage, avoid bruising and keep the packing area clean.",
        [("dhanuka-dhanucop", "1 kg per acre (label)", "Spray", S),
         ("rallis-blitox", "As on pack label (label: banana fruit rot)", "Spray", M),
         ("dhanuka-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("banana", "banana-rhizome-rot", "Rhizome (corm) rot", "कंद सड़न", "bacterial", "Erwinia carotovora",
        ["rhizome_rot_smell", "wilting"],
        "Young plants rot at the base with a foul smell and topple over.",
        "Plant healthy suckers, improve drainage and remove rotten plants.",
        [("aries-plantomycin", "0.5–1 g per litre around the base", "Soil drench", S),
         ("rallis-blitox", "3 g per litre around the base" + ADV, "Soil drench", M),
         ("dhanuka-dhanucop", "2 g per litre, preventive" + ADV, "Soil drench", L)])

# ------------------------------------------------------------------ Grapes
disease("grapes", "grapes-downy-mildew", "Downy mildew", "मृदुरोमिल आसिता (डाउनी)", "fungal", "Plasmopara viticola",
        ["yellow_oily_leaf", "fruit_rot_sunken"],
        "Yellow oily spots on top of leaves with white down below; flower clusters and young berries rot. Worst after rain.",
        "Prune for air flow, drain water and start sprays from 3–5 leaf stage after pruning in rainy weather.",
        [("dhanuka-kirari", "150 ml per acre (label)", "Spray", S),
         ("dhanuka-melody-duo", "900 g per acre (label)", "Spray", S),
         ("dhanuka-spectrum", "300 ml per acre (label)", "Spray", S),
         ("bayer-aliette", "As on pack label (label: grapes downy mildew)", "Spray", M),
         ("rallis-kriman", "As on pack label (label: grapes downy mildew)", "Spray", M),
         ("rallis-ergon", "As on pack label (label: grapes downy mildew)", "Spray", M),
         ("dhanuka-dhanucop", "1 kg per acre (label)", "Spray", L),
         ("dhanuka-m-45", "600–800 g per acre (label)", "Spray", L),
         ("rallis-captaf", "As on pack label (label: grapes downy mildew)", "Spray", L)])
disease("grapes", "grapes-powdery-mildew", "Powdery mildew", "चूर्णिल आसिता", "fungal", "Erysiphe necator (Uncinula necator)",
        ["white_powder"],
        "White powder on leaves and berries; berries crack and rot.",
        "Prune for air flow and spray at the first sign.",
        [("dhanuka-nissodium", "200 ml per acre (label)", "Spray", S),
         ("bayer-luna-experience", "As on pack label (label: grapes powdery mildew)", "Spray", S),
         ("dhanuka-cursor", "0.01% spray (label)", "Spray", S),
         ("dhanuka-hexadhan-plus", "200–400 ml per acre (label)", "Spray", M),
         ("rallis-castello", "As on pack label (label: grapes powdery mildew)", "Spray", M),
         ("hexastop", "286 g per acre (label)", "Spray", M),
         ("dhanuka-dhanustin", "120 g per acre (label)", "Spray", L),
         ("dhanuka-dhanucop", "1 kg per acre (label)", "Spray", L)])
disease("grapes", "grapes-anthracnose", "Anthracnose", "एन्थ्रेक्नोज", "fungal", "Elsinoe ampelina",
        ["fruit_rot_sunken"],
        "Sunken spots with dark edges on shoots, leaves and berries (bird's-eye spots).",
        "Remove infected canes during pruning.",
        [("rallis-kriman", "As on pack label (label: grapes anthracnose)", "Spray", S),
         ("rallis-castello", "As on pack label (label: grapes anthracnose)", "Spray", S),
         ("dhanuka-conika", "300 g per acre (label)", "Spray", S),
         ("dhanuka-dhanustin", "120 g per acre (label)", "Spray", M),
         ("hexastop", "286 g per acre (label)", "Spray", M),
         ("dhanuka-sixer", "0.15% spray (label)", "Spray", M),
         ("rallis-tata-m-45", "As on pack label (label: grapes anthracnose)", "Spray", L),
         ("dhanuka-m-45", "600–800 g per acre (label)", "Spray", L)])
disease("grapes", "grapes-bacterial-leaf-spot", "Bacterial leaf spot and canker", "बैक्टीरियल पत्ती धब्बा", "bacterial", "Xanthomonas campestris pv. viticola",
        ["angular_black_spots", "raised_corky_spots"],
        "Small black angular spots on leaves and dark cankers on shoots and berries.",
        "Use clean cuttings and spray after pruning and rain.",
        [("dhanuka-conika", "300 g per acre (label)", "Spray", S),
         ("aries-plantomycin", "0.5–1 g per litre (mix with copper)", "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("dhanuka-dhanucop", "1 kg per acre, preventive" + ADV, "Spray", L)])

# ------------------------------------------------------------------ Pomegranate
disease("pomegranate", "pomegranate-bacterial-blight", "Bacterial blight (oily spot / telya)", "तेलिया रोग (बैक्टीरियल ब्लाइट)", "bacterial", "Xanthomonas axonopodis pv. punicae",
        ["oily_spots", "angular_black_spots", "twig_dieback"],
        "The most serious pomegranate disease. Oily spots on leaves and fruits turn black; fruits crack in an L or Y shape and stems get cankers.",
        "Take a rest period, prune and burn infected parts, paint cuts with copper paste and disinfect tools. Avoid the rainy-season (mrig) crop in affected areas.",
        [("dhanuka-conika", "1 g per litre (label)", "Spray", S),
         ("aries-plantomycin", "0.5 g per litre with copper oxychloride 2.5 g per litre (ICAR-NRCP advisory)", "Spray", S),
         ("rallis-blitox", "2.5 g per litre" + ADV, "Spray", M),
         ("dhanuka-dhanucop", "2 g per litre after pruning, preventive" + ADV, "Spray", L)])
disease("pomegranate", "pomegranate-wilt", "Wilt", "उकठा (विल्ट)", "fungal", "Ceratocystis fimbriata",
        ["wilting"],
        "Leaves on one branch turn yellow and the branch or whole plant dries within weeks; wood inside is brown.",
        "Uproot and burn dead plants, do not let water from sick plants flow to healthy ones, and drench neighbouring plants.",
        [("dhanuka-zerox", "2 ml per litre, 5–8 L per plant" + ADV, "Soil drench", S),
         ("dhanuka-dhanustin", "2 g per litre, 5–8 L per plant" + ADV, "Soil drench", M),
         ("dhanuka-hexadhan-plus", "2 ml per litre" + ADV, "Soil drench", M)])
disease("pomegranate", "pomegranate-fruit-rot", "Fruit rot and anthracnose", "फल सड़न / एन्थ्रेक्नोज", "fungal", "Colletotrichum, Phytophthora, Alternaria",
        ["fruit_rot_sunken", "small_dark_spots_fruit"],
        "Brown to black sunken patches on fruits that spread inside; the fruit rots or the arils turn black (heart rot).",
        "Remove fallen and rotten fruits and keep the orchard clean.",
        [("rallis-castello", "As on pack label (label: pomegranate fruit rot)", "Spray", S),
         ("dhanuka-melody-duo", "40 g per 10 L of water (label: Phytophthora fruit rot)", "Spray", S),
         ("dhanuka-conika", "1 g per litre (label)", "Spray", S),
         ("bayer-antracol", "As on pack label (label: pomegranate)", "Spray", M),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", M),
         ("dhanuka-m-45", "2.5 g per litre" + ADV, "Spray", L),
         ("aaroosh", "As on pack label", "Spray", L)])
disease("pomegranate", "pomegranate-leaf-fruit-spot", "Cercospora leaf and fruit spot", "सर्कोस्पोरा पत्ती व फल धब्बा", "fungal", "Pseudocercospora punicae",
        ["small_dark_spots_fruit", "round_spots_halo"],
        "Small irregular black spots on leaves and fruits; leaves drop and fruit loses market value.",
        "Prune for light and air, and remove spotted leaves.",
        [("rallis-castello", "0.5 ml per litre" + ADV, "Spray", S),
         ("dhanuka-conika", "1 g per litre (label: leaf spot)", "Spray", S),
         ("bayer-antracol", "As on pack label (label: Cercospora leaf and fruit spot)", "Spray", M),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", M),
         ("dhanuka-m-45", "2.5 g per litre" + ADV, "Spray", L)])

# ------------------------------------------------------------------ Citrus
disease("citrus", "citrus-canker", "Citrus canker", "नींबू का कैंकर (खर्रा)", "bacterial", "Xanthomonas citri",
        ["raised_corky_spots"],
        "Raised, rough, corky spots with a yellow ring on leaves, twigs and fruits. Very common in lemon and kagzi lime.",
        "Prune and burn infected twigs before the rains and control leaf miner.",
        [("aries-plantomycin", "0.5–1 g per litre (mix with copper)", "Spray", S),
         ("rallis-blitox", "3 g per litre (label: citrus canker)", "Spray", S),
         ("dhanuka-dhanucop", "1 kg per acre (label)", "Spray", M),
         ("dhanuka-conika", "1 g per litre" + ADV, "Spray", L)])
disease("citrus", "citrus-gummosis", "Gummosis / foot rot", "गोंदिया रोग (गमोसिस)", "fungal", "Phytophthora species",
        ["gum_ooze", "foot_rot_watery", "wilting"],
        "Gum oozes from cracked bark at the trunk base; bark rots, leaves yellow and the tree declines.",
        "Do not let water touch the trunk (use a ring basin), keep the bud union above soil and scrape and paint the affected bark.",
        [("bayer-aliette", "2.5 g per litre spray or drench" + ADV, "Spray / drench", S),
         ("rallis-blitox", "Paste of 100 g in 1 L water on the scraped bark" + ADV, "Paste on trunk", M),
         ("dhanuka-dhanucop", "3 g per litre around the trunk" + ADV, "Soil drench", L)])
disease("citrus", "citrus-twig-blight", "Twig blight and anthracnose", "टहनी झुलसा / एन्थ्रेक्नोज", "fungal", "Colletotrichum gloeosporioides",
        ["twig_dieback", "fruit_drop", "small_dark_spots_fruit"],
        "Twigs dry from the tip, leaves and fruits get brown spots and fruits drop.",
        "Prune dry twigs after harvest and keep trees well fed.",
        [("dhanuka-sixer", "3 g per litre (0.3%) (label: mandarin)", "Spray", S),
         ("rallis-castello", "0.5 ml per litre" + ADV, "Spray", S),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", M),
         ("rallis-themifit", "1 g per litre" + ADV, "Spray", M),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", L),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("citrus", "citrus-sooty-mould", "Sooty mould", "काली फफूंद", "fungal", "Capnodium citri",
        ["black_soot"],
        "Black layer on leaves and fruits growing on honeydew from aphids, whitefly and mealy bugs.",
        "Control the sucking insects first.",
        [("dhanuka-sixer", "3 g per litre (0.3%) (label: mandarin sooty mould)", "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("citrus", "citrus-zinc", "Zinc deficiency (mottle leaf)", "जिंक की कमी (छोटी पत्ती)", "deficiency", "Lack of zinc",
        ["mottled_small_leaves", "small_produce"],
        "New leaves small, narrow and yellow-mottled between veins; fruits small.",
        "Spray zinc on each new flush (spring, monsoon, autumn).",
        [("novozin", "0.5–1 g per litre of water", "Foliar spray", S),
         ("acumist-zinc", "1–1.5 ml per litre of water", "Foliar spray", S),
         ("mahadhan-zn-edta", "1 g per litre of water", "Foliar spray", S),
         ("iffco-zinc-sulphate-33", "100–200 g per tree in the basin", "Soil", M),
         ("mahadhan-zinksulf", "100–200 g per tree in the basin", "Soil", M),
         ("iffco-zsb", "As per pack, mixed with compost", "Soil", L)])
disease("citrus", "citrus-iron", "Iron deficiency (chlorosis)", "आयरन की कमी", "deficiency", "Lack of iron (common in calcareous soil)",
        ["young_yellow_green_veins"],
        "New leaves turn yellow with green veins; in severe cases leaves turn almost white.",
        "Add organic manure and avoid over-watering.",
        [("mahadhan-fe-edta", "1 g per litre of water, 2–3 sprays 10 days apart", "Foliar spray", S),
         ("mahadhan-combi", "1–2 g per litre of water", "Foliar spray", M)])

# ------------------------------------------------------------------ Apple
disease("apple", "apple-scab", "Scab", "स्कैब", "fungal", "Venturia inaequalis",
        ["scab"],
        "Olive-black scabby spots on leaves and fruits; fruits crack and lose value.",
        "Collect and destroy fallen leaves; follow the state spray schedule from green tip stage.",
        [("dhanuka-cursor", "0.01% spray (label)", "Spray", S),
         ("rallis-castello", "As on pack label (label: apple scab)", "Spray", S),
         ("dhanuka-sixer", "2.5 g per litre (0.25%) (label)", "Spray", S),
         ("rallis-contaf", "As on pack label (label: apple scab)", "Spray", M),
         ("hexastop", "286 g per acre (label)", "Spray", M),
         ("dhanuka-dhanustin", "2.5 g per 10 L (label)", "Spray", M),
         ("rallis-themifit", "As on pack label (label: apple scab)", "Spray", M),
         ("dhanuka-delight", "60 g per 100 L (label)", "Spray", M),
         ("rallis-captaf", "As on pack label (label: apple scab)", "Spray", L),
         ("bayer-antracol", "As on pack label (label: apple scab)", "Spray", L),
         ("rallis-tata-m-45", "As on pack label (label: apple scab)", "Spray", L)])
disease("apple", "apple-premature-leaf-fall", "Premature leaf fall (Marssonina blotch)", "समय से पहले पत्ते झड़ना (मार्सोनीना)", "fungal", "Marssonina coronaria (Diplocarpon mali)",
        ["leaf_drop_early"],
        "Dark brown blotches on leaves from July–August; leaves turn yellow and drop early, weakening next year's crop.",
        "Remove fallen leaves and keep the canopy open.",
        [("bayer-luna-experience", "As on pack label (label: premature leaf fall)", "Spray", S),
         ("dhanuka-spectrum", "1 ml per litre (label)", "Spray", S),
         ("dhanuka-lustre", "8 ml per 10 L (label)", "Spray", S),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])
disease("apple", "apple-alternaria-blotch", "Alternaria leaf blotch", "अल्टरनेरिया पत्ती धब्बा", "fungal", "Alternaria mali",
        ["leaf_spots_purple", "leaf_drop_early"],
        "Small purple-brown spots that join into big blotches; leaves drop in humid weather.",
        "Keep the orchard clean and avoid excess nitrogen.",
        [("dhanuka-spectrum", "1 ml per litre (label)", "Spray", S),
         ("dhanuka-lustre", "8 ml per 10 L (label)", "Spray", S),
         ("bayer-luna-experience", "As on pack label (label: blotch)", "Spray", S),
         ("bayer-antracol", "As on pack label (label: Alternaria leaf spot)", "Spray", L)])
disease("apple", "apple-powdery-mildew", "Powdery mildew", "चूर्णिल आसिता", "fungal", "Podosphaera leucotricha",
        ["white_powder"],
        "White powder on new shoots and leaves; shoots stunt and leaves curl.",
        "Cut and burn powdery shoots during winter pruning.",
        [("dhanuka-sixer", "2.5 g per litre (0.25%) (label: apple powdery mildew)", "Spray", S),
         ("hexastop", "286 g per acre (label)", "Spray", M)])
disease("apple", "apple-sooty-blotch", "Sooty blotch and fly speck", "सूटी ब्लॉच", "fungal", "Gloeodes pomigena complex",
        ["sooty_blotch"],
        "Smoky blotches and tiny black dots on the fruit skin in wet summers.",
        "Thin fruits and prune for air flow.",
        [("rallis-tata-m-45", "As on pack label (label: apple sooty blotch)", "Spray", M),
         ("rallis-captaf", "As on pack label" + ADV, "Spray", L)])

# ------------------------------------------------------------------ Papaya
disease("papaya", "papaya-powdery-mildew", "Powdery mildew", "चूर्णिल आसिता", "fungal", "Oidium caricae",
        ["white_powder"],
        "White powder on leaves; leaves yellow and drop.",
        "Spray at the first sign.",
        [("rallis-themifit", "As on pack label (label: papaya powdery mildew)", "Spray", S),
         ("hexastop", "286 g per acre (label)", "Spray", S),
         ("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", M)])
disease("papaya", "papaya-anthracnose", "Anthracnose (fruit rot)", "एन्थ्रेक्नोज (फल सड़न)", "fungal", "Colletotrichum gloeosporioides",
        ["fruit_rot_sunken"],
        "Water-soaked sunken spots on ripening fruits that turn black with pink spore masses.",
        "Harvest at colour break, avoid bruising and remove infected fruits.",
        [("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", S),
         ("rallis-themifit", "1 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("dhanuka-m-45", "2 g per litre" + ADV, "Spray", L)])
disease("papaya", "papaya-foot-rot", "Foot rot / stem rot", "तना / जड़ सड़न", "fungal", "Pythium aphanidermatum",
        ["foot_rot_watery", "wilting"],
        "Water-soaked rotting patch at the stem base; leaves droop and the plant falls.",
        "Plant on raised beds, avoid water touching the stem and do not over-water.",
        [("bayer-aliette", "2 g per litre around the stem" + ADV, "Soil drench", S),
         ("rallis-blitox", "3 g per litre around the stem" + ADV, "Soil drench", M),
         ("dhanuka-dhanucop", "2 g per litre, preventive" + ADV, "Soil drench", L)])

# ------------------------------------------------------------------ Guava
disease("guava", "guava-wilt", "Wilt", "उकठा (विल्ट)", "fungal", "Fusarium oxysporum f. sp. psidii",
        ["wilting"],
        "Leaves turn yellow and brown, branches dry one by one and the tree dies; common in waterlogged and alkaline soils.",
        "Remove dead trees, improve drainage, add organic manure and gypsum, and avoid injuring roots.",
        [("dhanuka-dhanustin", "2 g per litre, 10 L per tree in the basin" + ADV, "Soil drench", S),
         ("rallis-themifit", "2 g per litre in the basin" + ADV, "Soil drench", M)])
disease("guava", "guava-anthracnose", "Anthracnose, die-back and fruit rot", "एन्थ्रेक्नोज / फल सड़न", "fungal", "Colletotrichum psidii",
        ["twig_dieback", "fruit_rot_sunken", "small_dark_spots_fruit"],
        "Twigs dry from the tip and fruits get dark sunken spots that rot, mostly in the rainy season.",
        "Prune dead twigs and remove rotten fruits.",
        [("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", S),
         ("dhanuka-sixer", "2 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("rallis-tata-m-45", "As on pack label (label: guava fruit rot)", "Spray", L)])

# ------------------------------------------------------------------ Litchi
disease("litchi", "litchi-fruit-cracking", "Fruit cracking (Boron / Calcium)", "फल फटना (बोरॉन / कैल्शियम)", "deficiency", "Lack of boron and calcium, hot dry winds",
        ["fruit_cracking", "fruit_drop"],
        "Fruits crack and drop just before ripening, worst in hot dry winds.",
        "Water lightly and often from fruit set and mulch the basin.",
        [("folibor", "1–1.5 g per litre of water", "Foliar spray", S),
         ("iffco-boron-20", "1–2 g per litre of warm water", "Foliar spray", S),
         ("iffco-calcium-nitrate", "5 g per litre of water", "Foliar spray", S),
         ("mahadhan-dot", "1–1.5 g per litre of water", "Foliar spray", M),
         ("acumist-calcium", "2–3 ml per litre of water", "Foliar spray", M),
         ("mahadhan-calcium-nitrate", "Through drip or 5 g per litre", "Foliar / drip", L)])
disease("litchi", "litchi-anthracnose", "Anthracnose", "एन्थ्रेक्नोज", "fungal", "Colletotrichum gloeosporioides",
        ["round_spots_halo", "fruit_rot_sunken"],
        "Brown spots on leaves and fruits; fruit skin turns dark and rots.",
        "Remove infected leaves and fruits.",
        [("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("dhanuka-m-45", "2 g per litre" + ADV, "Spray", L)])

# ------------------------------------------------------------------ Sapota
disease("sapota", "sapota-leaf-spot", "Leaf spot", "पत्ती धब्बा", "fungal", "Phaeophleospora indica",
        ["leaf_spots_purple"],
        "Small purple-brown spots with pale centres on leaves.",
        "Remove fallen leaves and keep the canopy open.",
        [("dhanuka-dhanustin", "1 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("dhanuka-m-45", "2 g per litre" + ADV, "Spray", L)])
disease("sapota", "sapota-sooty-mould", "Sooty mould", "काली फफूंद", "fungal", "Capnodium species",
        ["black_soot"],
        "Black sooty layer on leaves growing on honeydew from mealy bugs and scales.",
        "Control the sucking insects first.",
        [("dhanuka-sixer", "2 g per litre" + ADV, "Spray", S),
         ("rallis-blitox", "3 g per litre" + ADV, "Spray", M),
         ("rallis-tata-m-45", "2.5 g per litre" + ADV, "Spray", L)])

DISEASES = D
