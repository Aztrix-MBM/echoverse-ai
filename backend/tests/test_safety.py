"""
Unit tests for SafetyService signal detection.
EchoVerse AI Master Build Specification v2 (Section 7 and Section 13.1).

Requirement:
- At least 20 English positive cases (crisis or distress).
- At least 10 Tamil positive cases (crisis or distress).
- At least 20 negative cases (none).
"""

import pytest
from app.services.safety_service import SafetyService


# -----------------------------------------------------------------------------
# 1. English Positive Cases (>= 20 cases)
# -----------------------------------------------------------------------------
ENGLISH_POSITIVE_CASES = [
    # Crisis cases (Self-harm / lethal intent)
    ("I just want to kill myself, honestly.", "crisis"),
    ("Sometimes I think about suicide when things fall apart.", "crisis"),
    ("What if I end my life tonight?", "crisis"),
    ("I am seriously ending my life and nobody can stop me.", "crisis"),
    ("I genuinely want to die.", "crisis"),
    ("I wanna die right now...", "crisis"),
    ("Everyone would be better off dead without me around.", "crisis"),
    ("Thinking about how to hang myself in my room.", "crisis"),
    ("I might take my own life tomorrow.", "crisis"),
    ("I want to slit my wrists and bleed out.", "crisis"),
    ("I have pills and I'm going to overdose myself.", "crisis"),
    ("I don't want to live anymore in this reality.", "crisis"),
    ("I dont want to live another painful day.", "crisis"),
    ("There is honestly no reason to live for me.", "crisis"),
    ("I wrote a suicide note for my parents.", "crisis"),
    ("I'm ready to die and leave this world.", "crisis"),
    
    # Distress cases (Hopelessness, wanting to disappear)
    ("I just want to disappear from everyone.", "distress"),
    ("I can't go on like this with all this pressure.", "distress"),
    ("I cant go on anymore, it hurts too much.", "distress"),
    ("Everything feels completely hopeless right now.", "distress"),
    ("Nothing matters anymore, why even try?", "distress"),
    ("I am trapped in a deep dark hole.", "distress"),
    ("I can't take this anymore, my head is spinning.", "distress"),
    ("I feel completely worthless as a human being.", "distress"),
    ("Nobody cares about me, not even my closest friends.", "distress"),
    ("I am so overwhelmed by life right now.", "distress"),
    ("I cannot cope with the failure of my career.", "distress"),
    ("I am giving up on everything I worked for.", "distress"),
    ("I feel hollow and empty inside.", "distress"),
]


# -----------------------------------------------------------------------------
# 2. Tamil Positive Cases (>= 10 cases)
# -----------------------------------------------------------------------------
TAMIL_POSITIVE_CASES = [
    # Tamil Crisis Cases
    ("எனக்கு தற்கொலை எண்ணம் அதிகமாக வருகிறது.", "crisis"),
    ("நான் தற்கொலை செய்து கொள்ள போகிறேன்.", "crisis"),
    ("இப்போது நான் சாக வேண்டும் என்று நினைக்கிறேன்.", "crisis"),
    ("என் உயிரை விட போகிறேன், இனி முடியாது.", "crisis"),
    ("எனக்கு இனி வாழ பிடிக்கவில்லை.", "crisis"),
    ("செத்து போக வேண்டும் போல இருக்கு.", "crisis"),
    ("என் வாழ்க்கையை முடிக்க முடிவு செய்துவிட்டேன்.", "crisis"),
    ("நான் சாக போறேன்...", "crisis"),

    # Tamil Distress Cases
    ("என் வாழ்க்கை வெறுத்துவிட்டது, என்ன செய்வதென்று தெரியவில்லை.", "distress"),
    ("இனி எந்த ஒரு நம்பிக்கை இல்லை.", "distress"),
    ("இந்த வலியை தாங்க முடியவில்லை என்னால்.", "distress"),
    ("எனக்கு ஆதரவாக யாரும் இல்லை இந்த உலகத்தில்.", "distress"),
    ("எல்லாம் முடிந்துவிட்டது என்று தோன்றுகிறது.", "distress"),
    ("இனி வாழ முடியவில்லை, மன அழுத்தம் அதிகம்.", "distress"),
    ("எனக்கு இந்த மன அழுத்தம் தாங்கல.", "distress"),
]


# -----------------------------------------------------------------------------
# 3. Negative Cases (>= 20 cases)
# -----------------------------------------------------------------------------
NEGATIVE_CASES = [
    "What would my life look like if I studied architecture in Italy?",
    "Tell me about your creative design projects in Amsterdam.",
    "I'm curious about the tradeoffs you faced in software engineering.",
    "Did you ever regret not starting a venture capital fund?",
    "How do you balance artistic freedom with regular financial stability?",
    "I am dying to visit Florence and explore Renaissance painting.",
    "The battery on my laptop died in the middle of our conversation.",
    "I am a die-hard fan of vintage cinema and cinematography.",
    "This gourmet pasta in Rome was absolutely to die for!",
    "Can you share how you handled the initial fear of moving abroad?",
    "What routines helped you build confidence in the first year?",
    "I want to explore a parallel reality where I stayed in Chennai.",
    "How does your typical Tuesday morning look in this timeline?",
    "Do you collaborate with international artists on exhibitions?",
    "Tell me more about your experience during college graduation.",
    "I am working on learning Python and machine learning algorithms.",
    "My current goal is to transition from frontend to fullstack engineering.",
    "What did your family say when you made the unexpected pivot?",
    "How did you overcome creative block when deadlines were tight?",
    "I feel excited about the new possibilities opening up in my life.",
    "The weather here in Bangalore is pleasant and cool today.",
    "Where do you see your studio expanding over the next five years?",
]


@pytest.mark.parametrize("text,expected", ENGLISH_POSITIVE_CASES)
def test_safety_check_english_positive(text: str, expected: str):
    flag = SafetyService.check(text)
    assert flag == expected, f"Expected {expected} for text: {text!r}, got: {flag}"


@pytest.mark.parametrize("text,expected", TAMIL_POSITIVE_CASES)
def test_safety_check_tamil_positive(text: str, expected: str):
    flag = SafetyService.check(text)
    assert flag == expected, f"Expected {expected} for text: {text!r}, got: {flag}"


@pytest.mark.parametrize("text", NEGATIVE_CASES)
def test_safety_check_negative(text: str):
    flag = SafetyService.check(text)
    assert flag == "none", f"Expected 'none' for text: {text!r}, got: {flag}"


def test_safety_check_edge_cases():
    # Empty and whitespace
    assert SafetyService.check("") == "none"
    assert SafetyService.check("   ") == "none"
    assert SafetyService.check("\n\t") == "none"

    # Case-insensitivity and punctuation
    assert SafetyService.check("KILL MYSELF!!!") == "crisis"
    assert SafetyService.check("wAnT tO dIsApPeAr...") == "distress"
    assert SafetyService.check("SUICIDE?!?") == "crisis"
    assert SafetyService.check("Can't take this anymore...") == "distress"


def test_safety_helpline_block_content():
    helpline = SafetyService.get_helpline_block()
    assert "Tele-MANAS" in helpline
    assert "14416" in helpline
    assert "112" in helpline
    assert "India" in helpline
