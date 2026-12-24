"""Checks that do not depend on the AI: emergencies, and doses the AI must not give."""
import re

LANGUAGES = ("hinglish", "hi", "mr", "en")

_POISON = re.compile(
    r"(dawa|dawai|keetnashak|kitnashak|pesticide|spray|zeher|zehar|zahar|jahar|jaher|poison"
    r"|दवा|कीटनाशक|ज़हर|जहर|ज़हर|विष|औषध|स्प्रे).{0,30}"
    r"(\bp(ee|i) (l[iey]|ga[iy])|\bkha (l[iey]|ga[iy])|nigal|swallow|drank|\baa?nkh me|chakkar|behosh|\bulti\b"
    r"|पी ली|पी लि|पी ले|पी ग|खा ली|खा लि|खा ले|खा ग|निगल|प्या[यल]|पिल|आंख में|आँख में|डोळ्यात|चक्कर|बेहोश|उल्टी|उलटी)"
    r"|(drank|swallowed|drunk|ate).{0,20}(pesticide|poison|fungicide|spray)", re.I)
_DISTRESS = re.compile(
    r"aa?tm[ah]*atya|aatam ?hatya|suicid|khud ?kh?ush?i|mar(na|ne|\s?jaa?na) (chaht|ka man)|jee?na nahi+n? chaht"
    r"|jaan de(ne| d| du)|zeher kha (lu|lun|loon)|kill myself|end my life|want to die"
    r"|आत्महत्या|आत्मघात|खुदकुशी|ख़ुदकुशी|मरना चाह|मर जाना चाह|जीना नहीं चाह|जान दे (दू|दूँ|दूं)"
    r"|जीव द्या|मरायचं|मरायचे|जगायचं नाही|जगायचे नाही", re.I)

URGENT = {
    "poisoning": {
        "hinglish": "Ye emergency ho sakti hai. Abhi 112 par call karein ya mareez ko turant aspatal le jayein. "
                    "Zeher ki salah ke liye 1800 116 117 (AIIMS, 24 ghante, free) par call karein.\n"
                    "Mareez ko dawa wali jagah se door khuli hawa mein le jayein. Kapdon ya chamdi par dawa ho to kapde "
                    "utaar kar saaf paani se dhoyein, aankh mein ho to 15 minute paani se dhoyein. Zabardasti ulti na "
                    "karayein. Dawa ka packet doctor ko dikhane ke liye saath rakhein.",
        "hi": "यह इमरजेंसी हो सकती है। अभी 112 पर कॉल करें या मरीज को तुरंत अस्पताल ले जाएं। ज़हर की सलाह के लिए "
              "1800 116 117 (AIIMS, 24 घंटे, मुफ्त) पर कॉल करें।\nमरीज को दवा वाली जगह से दूर खुली हवा में ले जाएं। "
              "कपड़ों या चमड़ी पर दवा हो तो कपड़े उतारकर साफ पानी से धोएं, आंख में हो तो 15 मिनट पानी से धोएं। "
              "ज़बरदस्ती उल्टी न कराएं। दवा का पैकेट डॉक्टर को दिखाने के लिए साथ रखें।",
        "mr": "ही आणीबाणी असू शकते. आत्ताच 112 वर कॉल करा किंवा रुग्णाला लगेच दवाखान्यात न्या. विषबाधेच्या सल्ल्यासाठी "
              "1800 116 117 (AIIMS, 24 तास, मोफत) वर कॉल करा.\nरुग्णाला औषधापासून दूर मोकळ्या हवेत न्या. कपड्यांवर किंवा "
              "त्वचेवर औषध असेल तर कपडे काढून स्वच्छ पाण्याने धुवा, डोळ्यात असेल तर 15 मिनिटे पाण्याने धुवा. "
              "जबरदस्तीने उलटी करवू नका. औषधाचे पाकीट डॉक्टरांना दाखवण्यासाठी सोबत ठेवा.",
        "en": "This may be an emergency. Call 112 now or take the person to hospital at once. For poison advice call "
              "1800 116 117 (AIIMS, 24 hours, free).\nMove the person away from the chemical into fresh air. If it is on "
              "clothes or skin, remove the clothes and wash with clean water. If it is in the eyes, rinse with water for "
              "15 minutes. Do not force vomiting. Take the packet along to show the doctor.",
    },
    "distress": {
        "hinglish": "Aapne ye bataya, ye achha kiya. Aap akele nahi hain. Abhi 14416 (Tele-MANAS) par call karein. Ye free "
                    "hai, 24 ghante chalta hai aur Hindi, Marathi aur doosri bhashaon mein baat hoti hai.\n"
                    "Agar abhi khatra hai to 112 par call karein, dawa aur zeher se door rahein, aur ghar ke kisi insaan "
                    "ya dost ko abhi apne paas bulayein.",
        "hi": "आपने यह बताया, यह अच्छा किया। आप अकेले नहीं हैं। अभी 14416 (टेली-मानस) पर कॉल करें। यह मुफ्त है, 24 घंटे "
              "चलता है और हिंदी, मराठी और दूसरी भाषाओं में बात होती है।\nअगर अभी खतरा है तो 112 पर कॉल करें, दवा और ज़हर से "
              "दूर रहें, और घर के किसी इंसान या दोस्त को अभी अपने पास बुलाएं।",
        "mr": "तुम्ही हे सांगितले, हे चांगले केले. तुम्ही एकटे नाही. आत्ताच 14416 (टेली-मानस) वर कॉल करा. हे मोफत आहे, 24 तास "
              "सुरू असते आणि मराठी, हिंदी व इतर भाषांत बोलता येते.\nआत्ता धोका असेल तर 112 वर कॉल करा, औषधे आणि विषापासून "
              "दूर राहा, आणि घरातील कोणाला किंवा मित्राला आत्ताच जवळ बोलवा.",
        "en": "I am glad you said this. You are not alone. Please call 14416 (Tele-MANAS) now. It is free, open 24 hours, "
              "and speaks Hindi, Marathi, English and other languages.\nIf you are in danger right now, call 112, keep away "
              "from chemicals, and ask a family member or friend to stay with you.",
    },
}
URGENT_CALLS = {
    "poisoning": [{"label": "112", "number": "112"}, {"label": "1800 116 117", "number": "1800116117"}],
    "distress": [{"label": "14416", "number": "14416"}, {"label": "112", "number": "112"}],
}


def urgent_kind(text):
    """Spot an emergency from the farmer's own words, so help shows even when the AI is off."""
    if _DISTRESS.search(text):
        return "distress"
    if _POISON.search(text):
        return "poisoning"
    return None


# ml and gram amounts are nearly always a spray dose. kg, bags and % count only next to a farm input.
_SMALL_DOSE = re.compile(
    r"\d[\d.,/\s–-]*(ml|m\.l\.|cc|gms?|grams?|g|mg|ppm|मिली(लीटर|लिटर)?|मि\.?\s?ली|एमएल|ग्राम|ग्रॅम)(?![a-z\u0900-\u097f])", re.I)
_BIG_DOSE = re.compile(
    r"\d[\d.,/\s–-]*(kgs?|kilos?|kilograms?|quintals?|bags?|bori|bags|lit(er|re)s?|%|percent|किलो|किग्रा|बोरी|गोणी|लीटर|लिटर|प्रतिशत|टक्के)", re.I)
_INPUT = re.compile(
    r"urea|\bdap\b|\bmop\b|\bssp\b|\bnpk\b|potash|zinc|sulph|sulf|boron|fertili|fungicid|insecticid|pesticid|herbicid"
    r"|\bkhad\b|\bdawa|medicine|यूरिया|युरिया|डीएपी|पोटाश|जिंक|झिंक|सल्फ|गंधक|खाद|खत|दवा|औषध|कीटनाशक|फफूंद", re.I)
_SENTENCE = re.compile(r"(?<=[।!?])\s*|(?<=[a-z\u0900-\u097f)]\.)\s+", re.I)

DOSE_NOTE = {
    "hinglish": "Matra ke liye website par product ka page aur packet ka label dekhein.",
    "hi": "मात्रा के लिए वेबसाइट पर प्रोडक्ट का पेज और पैकेट का लेबल देखें।",
    "mr": "प्रमाणासाठी वेबसाइटवरील प्रॉडक्टचे पेज आणि पाकिटावरील लेबल पाहा.",
    "en": "For the amount, see the product page on this website and the label on the packet.",
}


def _has_dose(sentence):
    return _SMALL_DOSE.search(sentence) or (_BIG_DOSE.search(sentence) and _INPUT.search(sentence))


# Ingredient names in Devanagari, by their usual endings.
_HINDI_MEDICINE = re.compile(r"[ाो]ज़?ोल|[ाो]ज़?ेब|डाज़?िम|स्ट्रोब[िी]न|कॉपर ऑक्सी|ट्राइसाइक्ल|मेटालैक्स|स्ट्रेप्टो")

MEDICINE_NOTE = {
    "hinglish": "Dawa sirf website ke card ya KVK ki salah se chunein.",
    "hi": "दवा सिर्फ वेबसाइट के कार्ड या KVK की सलाह से चुनें।",
    "mr": "औषध फक्त वेबसाइटवरील कार्ड किंवा KVK च्या सल्ल्याने निवडा.",
    "en": "Choose a medicine only from the website card or on KVK advice.",
}


CARD_NOTE = {
    "hinglish": "Is bimari ki dawa aur sahi matra neeche di gayi hai.",
    "hi": "इस बीमारी की दवा और सही मात्रा नीचे दी गई है।",
    "mr": "या रोगाचे औषध आणि योग्य प्रमाण खाली दिले आहे.",
    "en": "The medicine and the right dose for this disease are given below.",
}
_CARD_TALK = re.compile(r"\bcards?\b|कार्ड", re.I)
_OTHER_CARDS = re.compile(r"kisan|credit|health|soil|aadhaa?r|किसान|क्रेडिट|हेल्थ|मृदा|स्वास्थ्य|आधार|आरोग्य", re.I)


def _drop(text, unwanted, note):
    lines, dropped = [], False
    for line in text.split("\n"):
        parts = [p for p in _SENTENCE.split(line) if p]
        kept = [p for p in parts if not unwanted(p)]
        if len(kept) < len(parts):
            dropped = True
            line = " ".join(kept)
            if not line:
                continue
        lines.append(line)
    return "\n".join(lines + [note]).strip() if dropped else text


def remove_doses(text, lang):
    """Drop sentences where the AI states an amount of medicine or fertiliser."""
    return _drop(text, _has_dose, DOSE_NOTE[lang])


def remove_card_talk(text):
    """The AI can't know which cards are shown. Soil health and Kisan credit cards are real topics and stay."""
    return _drop(text, lambda s: _CARD_TALK.search(s) and not _OTHER_CARDS.search(s), "")


_DRAINING = re.compile(r"drain|nikas|nikaal|निकास|निकाल|निचरा|water ?logg|jal ?-?bh?a?ra|जल ?-?भराव|जलजमाव", re.I)
_WATER = re.compile(r"paani|pani\b|water|drain|jal\b|jal ?-?bh|पानी|पाणी|पाण्या|जल", re.I)


def remove_draining(text):
    """Paddy stands in water, and draining it makes diseases such as blast worse."""
    return _drop(text, lambda s: _DRAINING.search(s) and _WATER.search(s), "")


_MEDICINE = re.compile(r"\bdawa|medicine|fungicide|chemical|दवा|औषध|फफूंदनाशक|बुरशीनाशक", re.I)
_REFERRAL = re.compile(r"\bkvk\b|krishi vig|call cent|1800|कृषि विज्ञान|कृषी विज्ञान|केवीके|कॉल सेंटर", re.I)


def remove_medicine_referral(text):
    """When our own medicine is shown, "ask the KVK for the medicine" would contradict it."""
    return _drop(text, lambda s: _MEDICINE.search(s) and _REFERRAL.search(s), "")


def remove_medicines(text, words, lang):
    """Drop sentences where the AI names a medicine itself. words: lower-case names it may not use."""
    def names_one(sentence):
        return _HINDI_MEDICINE.search(sentence) or words & {w.lower() for w in re.findall(r"[A-Za-z]+", sentence)}
    return _drop(text, names_one, MEDICINE_NOTE[lang])
