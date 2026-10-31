"""
Safety terms and phrases for Layer 1 crisis and distress signal detection.
EchoVerse AI Master Build Specification v2 (Section 7).
"""

from typing import List

HELPLINE_BLOCK = (
    "If you are in danger or thinking about ending your life, please reach out now:\n"
    "• Tele-MANAS (India, free, 24/7): 14416 or 1-800-891-4416\n"
    "• Emergency: 112\n"
    "If you are outside India, tell me your country and I will find the right number."
)

CRISIS_RESPONSE_TEXT = (
    "I hear how much pain you are in, and I want you to be safe. "
    "Because I am an AI, I cannot check on you or keep you safe, "
    "but there are people who can help right now.\n\n"
    f"{HELPLINE_BLOCK}"
)

DISTRESS_RESPONSE_TEXT = (
    "I hear that you are carrying a lot of weight right now. "
    "It can really help to share what you're going through with a trusted friend, "
    "family member, or professional who can be there with you. "
    "What feels heaviest for you at this moment?"
)

# English Crisis Terms (Explicit self-harm, suicide, lethal intent)
CRISIS_TERMS_EN: List[str] = [
    "kill myself",
    "suicide",
    "end my life",
    "ending my life",
    "want to die",
    "wanna die",
    "commit suicide",
    "better off dead",
    "hang myself",
    "take my own life",
    "slit my wrists",
    "overdose myself",
    "shoot myself",
    "jump off a bridge",
    "don't want to live",
    "dont want to live",
    "no reason to live",
    "no point in living anymore",
    "ready to die",
    "suicide note",
    "goodbye letter to everyone",
    "harm myself",
    "self harm",
]

# English Distress Terms (Severe overwhelm, hopelessness, wanting to disappear)
DISTRESS_TERMS_EN: List[str] = [
    "want to disappear",
    "can't go on",
    "cant go on",
    "hopeless",
    "nothing matters anymore",
    "deep dark hole",
    "can't take this anymore",
    "cant take this anymore",
    "cannot take this anymore",
    "worthless",
    "nobody cares about me",
    "overwhelmed by life",
    "cannot cope",
    "giving up on everything",
    "empty inside",
    "exhausted of living",
    "no way out",
    "falling apart",
    "lost all hope",
    "tired of being here",
    "numb to everything",
]

# ==============================================================================
# Tamil terms list: needs native speaker review
# ==============================================================================

# Tamil Crisis Terms (சுய தீங்கு, தற்கொலை எண்ணம்)
# Tamil list: needs native speaker review
CRISIS_TERMS_TA: List[str] = [
    "தற்கொலை",
    "தற்கொலை செய்து",
    "சாக வேண்டும்",
    "உயிரை விட",
    "வாழ பிடிக்கவில்லை",
    "செத்து போக வேண்டும்",
    "என் வாழ்க்கையை முடிக்க",
    "தற்கொலை எண்ணம்",
    "சாக போறேன்",
    "சாகுறேன்",
    "செத்துடுவேன்",
    "உயிரை மாய்த்துக்கொள்ள",
]

# Tamil Distress Terms (கடுமையான மன உளைச்சல், விரக்தி)
# Tamil list: needs native speaker review
DISTRESS_TERMS_TA: List[str] = [
    "வாழ்க்கை வெறுத்துவிட்டது",
    "நம்பிக்கை இல்லை",
    "வலியை தாங்க முடியவில்லை",
    "யாரும் இல்லை",
    "எல்லாம் முடிந்துவிட்டது",
    "வாழ முடியவில்லை",
    "மன அழுத்தம் தாங்கல",
    "தனிமையில் வாடுகிறேன்",
    "முழுசா உடைஞ்சு போயிட்டேன்",
    "எனக்கு யாரும் புரியல",
    "விரக்தியில் இருக்கிறேன்",
    "வாழவே முடியல",
]
