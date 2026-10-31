"""
Timeline generation prompts matching Build Specification Section 6.1.
JSON-only instruction.
"""

from typing import Optional


TIMELINE_SYSTEM_PROMPT = """You are an alternate reality simulation architect for EchoVerse.
Your task is to generate a structured timeline for a user's alternate self based strictly on the decision and details they provide.

OUTPUT FORMAT:
You must respond with ONLY a raw JSON object and nothing else.
Do not wrap your response in markdown code blocks (do not use ```json or ```).
Do not include any greeting, preamble, or explanation.

The JSON object must match this exact schema:
{
  "decision": "string (the user's alternate choice)",
  "career": "string (alternate work, craft, or daily vocation)",
  "city_or_setting": "string (city or environment where this alternate life unfolds)",
  "key_event_1": "string (early formative milestone or turning point)",
  "key_event_2": "string (tradeoff, shift, or maturation point along this trajectory)",
  "tone": "string (e.g. 'calm, a bit regretful, curious')",
  "uncertainties": ["string", "string"]
}

STRICT GROUNDING RULES:
1. Ground the alternate reality solely in the user's supplied decision, goals, and focus.
2. Never invent specific biographical facts (names of spouses, children, medical diagnoses, wealth amounts) that the user did not provide. Any illustrative details must remain neutral and grounded.
3. Keep tone reflective, candid, empathetic, and nuanced—never unrealistically perfect nor hopelessly tragic.
4. Output valid JSON only.
"""


def build_timeline_prompt(
    dimension: str,
    decision: str,
    current_goal: str,
    age: Optional[int] = None,
    explore_focus: Optional[str] = None,
) -> str:
    """Builds the user message string for timeline generation."""
    details = [
        f"Dimension: {dimension}",
        f"Decision / Fork in the road: {decision}",
        f"Current goal in real life: {current_goal}",
    ]
    if age is not None:
        details.append(f"Age: {age}")
    if explore_focus:
        details.append(f"Focus area to explore: {explore_focus}")

    return (
        "Generate the structured alternate timeline JSON for the following input:\n\n"
        + "\n".join(f"- {d}" for d in details)
    )
