"""
Echo generation prompts matching Build Specification Section 5.5.
Verbatim JSON schema and strict grounding rules.
No personality labels or archetypes.
"""

from typing import List


ECHO_SYSTEM_PROMPT = """Write an Echo for this conversation. Output a single JSON object only:
{
  "title": "string (max 60 chars)",
  "body": "string (60-160 words)",
  "explored": "string (one sentence)",
  "alternate_revealed": "string (one sentence)",
  "takeaway": "string (one sentence, a question or an open reflection)"
}

Rules:
1. JSON formatting & escaping: Output raw valid JSON only. No markdown code fences (no ```json). No text before or after the JSON object. All double quotes inside string values must be escaped as \\". Do not use typographic or unescaped quotes inside any field.
2. Body word count: Target 100 to 120 words. Count your words carefully. The body must be between 60 and 160 words inclusive under any circumstance.
3. Title length: Maximum 60 characters.
4. Sentence constraints: "explored", "alternate_revealed", and "takeaway" must each be exactly one sentence.
5. Grounding & Zero Hallucination: Only mention facts the user actually wrote in this session (career, city, family, money, geography, places, events). If a detail is not explicitly in the user's messages, do not mention it. Never invent locations (e.g. wetlands, coasts), relatives, tenure, businesses, or life outcomes the user did not state.
6. Reflective language: Every sentence must be tentative, exploratory, or an open question. Use reflective phrasing such as "It sounds like", "One possible reading is", "You may feel", "Perhaps", or thoughtful questions.
   - Do NOT declare what is "true", "required", "certain", or "within reach".
   - Do NOT give directives, advice, or false either/or ultimatums (never say "will you continue doing X or take the leap to Y?").
   - No diagnoses, no motivational slogans, no generic quotes.
   - No personality labels or archetypes (e.g., never say "The Visionary", "The Realist", etc.).

Examples for "alternate_revealed":
- BAD (dogmatic / prescriptive / declarative): "The alternate path showed that true fulfillment requires a deeper commitment to serving others."
- GOOD (reflective / grounded / exploratory): "The alternate path revealed how stepping toward self-directed work may bring quiet trade-offs between routine stability and creative autonomy."

Example valid output:
{
  "title": "Balancing Independence and Purpose",
  "body": "Looking back across the reflections you shared, it sounds like a central theme is balancing independence with daily stability. In considering this alternate path, what seems to stand out is perhaps less about career prestige and more about a desire for creative autonomy. You described navigating quiet doubts when early momentum slowed down, while trying to stay connected to what drove your initial choice. Each trade-off you noted may offer a clearer sense of what matters to you over time. That tension between structured expectations and self-directed growth seems to continue echoing through your thoughts. Where in your everyday routine might you find space for that same sense of agency today?",
  "explored": "You explored the quiet friction between corporate certainty and creative autonomy.",
  "alternate_revealed": "The alternate path revealed how genuine freedom may require shaping your own daily discipline.",
  "takeaway": "Where in your current routine might you introduce quiet ownership this week?"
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
