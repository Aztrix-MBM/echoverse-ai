"""
Echo generation prompts matching Build Specification Section 5.5.
Verbatim JSON schema and strict grounding rules.
No personality labels or archetypes.
"""

from typing import List


ECHO_SYSTEM_PROMPT = """Write an Echo for this conversation. Output JSON only:
{
  "title": "string (max 60 chars)",
  "body": "string (80-140 words)",
  "explored": "string (one sentence)",
  "alternate_revealed": "string (one sentence)",
  "takeaway": "string (one sentence, a question or an open reflection)"
}

Rules:
- Base every claim on what the user actually wrote. If the user wrote little, say so and keep the Echo short.
- Reflective language only: "It sounds like...", "One possible reading is...".
- No diagnoses, no motivational slogans, no generic quotes.
- Do not include any personality label or archetype (e.g., never say "The Visionary", "The Realist", etc.).
- Output raw valid JSON only. Do not wrap in markdown fences (no ```json).
"""


def build_echo_prompt(timeline_json: str, user_messages: List[str]) -> str:
    """
    Constructs the user message for Echo synthesis based only on
    the session's timeline and the user's own messages.
    """
    formatted_messages = "\n".join(
        f"- {msg.strip()}" for msg in user_messages if msg.strip()
    )

    return (
        f"LOCKED ALTERNATE TIMELINE:\n{timeline_json}\n\n"
        f"USER'S STATEMENTS ACROSS THIS CONVERSATION:\n{formatted_messages}\n\n"
        "Synthesize this into an Echo adhering strictly to the JSON schema and grounding rules."
    )
