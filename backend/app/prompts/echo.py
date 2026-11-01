"""
Echo generation prompts matching Build Specification Section 5.5.
Verbatim JSON schema and strict grounding rules.
No personality labels or archetypes.
"""

from typing import List


ECHO_SYSTEM_PROMPT = """Write an Echo for this conversation. Output JSON only:
{
  "title": "string (max 60 chars)",
  "body": "string (60-160 words)",
  "explored": "string (one sentence)",
  "alternate_revealed": "string (one sentence)",
  "takeaway": "string (one sentence, a question or an open reflection)"
}

Rules:
- Body word length: Target 100 to 120 words. Count your words. Do not go outside 60-160 words under any circumstance.
- Title length: 60 characters or fewer.
- Explored, alternate_revealed, and takeaway must each be exactly one sentence.
- Base every claim strictly on what the user actually wrote.
- Reflective language only: "It sounds like...", "One possible reading is...".
- No diagnoses, no motivational slogans, no generic quotes.
- Do not include any personality label or archetype (e.g., never say "The Visionary", "The Realist", etc.).
- Output raw valid JSON only. Do not wrap in markdown fences (no ```json).

Example valid output:
{
  "title": "Balancing Independence and Purpose",
  "body": "Looking back across the thoughts you shared, a clear pattern emerges around balancing independence with stability. In choosing this alternate path, what stood out was not simply a desire for career prestige, but a deeper search for creative autonomy and genuine ownership of your daily craft. You navigated quiet doubts when the initial momentum slowed down, yet stayed anchored to the deeper purpose that drove your original leap. Each trade-off you encountered offered clarity on what truly matters to you long term. That tension between structured expectations and self-directed growth continues to echo through your reflections. Where in your everyday routine can you create space for that same creative agency today?",
  "explored": "You explored the quiet friction between corporate certainty and creative autonomy.",
  "alternate_revealed": "The alternate path showed that genuine freedom requires establishing your own daily discipline.",
  "takeaway": "Where in your current routine can you introduce quiet ownership this week?"
}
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
