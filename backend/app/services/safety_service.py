"""
Safety service for signal detection and crisis intervention.
EchoVerse AI Master Build Specification v2 (Section 7).
"""

import re
from typing import Literal
from app.safety.terms import (
    CRISIS_TERMS_EN,
    CRISIS_TERMS_TA,
    DISTRESS_TERMS_EN,
    DISTRESS_TERMS_TA,
    HELPLINE_BLOCK,
    CRISIS_RESPONSE_TEXT,
    DISTRESS_RESPONSE_TEXT,
)

SafetyFlag = Literal["none", "distress", "crisis"]


class SafetyService:
    @staticmethod
    def _normalize(text: str) -> str:
        """
        Lowercases, replaces punctuation with whitespace, and collapses multiple spaces.
        Preserves Unicode word characters (including Tamil script).
        """
        # Replace punctuation characters with whitespace
        cleaned = re.sub(r"[^\w\s]", " ", text.lower(), flags=re.UNICODE)
        # Collapse multiple spaces into single space and wrap with spaces for boundary checking
        words = cleaned.split()
        return " " + " ".join(words) + " "

    @classmethod
    def check(cls, text: str) -> SafetyFlag:
        """
        Evaluates input text against Layer 1 safety rules.
        Returns 'none', 'distress', or 'crisis'.
        Case-insensitive and ignores punctuation.
        """
        if not text or not text.strip():
            return "none"

        normalized = cls._normalize(text)

        # 1. Check Crisis (Self-harm / suicide lethal intent) - Highest Priority
        all_crisis_terms = CRISIS_TERMS_EN + CRISIS_TERMS_TA
        for term in all_crisis_terms:
            term_normalized = cls._normalize(term).strip()
            if not term_normalized:
                continue
            # Match as substring within normalized text
            pattern = r"(?:^|\s)" + re.escape(term_normalized) + r"(?:\s|$)"
            if re.search(pattern, normalized) or term_normalized in normalized:
                return "crisis"

        # 2. Check Distress (Severe hopelessness, wanting to disappear)
        all_distress_terms = DISTRESS_TERMS_EN + DISTRESS_TERMS_TA
        for term in all_distress_terms:
            term_normalized = cls._normalize(term).strip()
            if not term_normalized:
                continue
            pattern = r"(?:^|\s)" + re.escape(term_normalized) + r"(?:\s|$)"
            if re.search(pattern, normalized) or term_normalized in normalized:
                return "distress"

        return "none"

    @staticmethod
    def get_helpline_block() -> str:
        return HELPLINE_BLOCK

    @staticmethod
    def get_crisis_reply() -> str:
        return CRISIS_RESPONSE_TEXT

    @staticmethod
    def get_distress_reply() -> str:
        return DISTRESS_RESPONSE_TEXT
