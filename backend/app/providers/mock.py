import asyncio
import json
from typing import AsyncIterator
from app.providers.base import Message, LLMProvider


class MockStreamingProvider:
    """
    Simulates streaming tokens for dev & Step 7 before Step 8 connects live Ollama.
    """

    async def complete(
        self, messages: list[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        for m in messages:
            if "timeline" in m.content.lower():
                return json.dumps({
                    "decision": "Exploring the alternate path chosen",
                    "career": "Independent practitioner working in this chosen discipline",
                    "city_or_setting": "A regional creative and professional hub",
                    "key_event_1": "Navigated early uncertainty during the first year of making the leap.",
                    "key_event_2": "Established an independent practice balancing autonomy with stability.",
                    "tone": "Reflective, grounded, acknowledging quiet tradeoffs",
                    "uncertainties": [
                        "Wondering what momentum was left behind on the original path",
                        "Balancing daily autonomy with long-term security in this environment",
                    ],
                })

        return "I often think about the tradeoffs of that alternate leap. In this timeline, the pace of work demanded learning to trust my own rhythm. What part of that choice lingers most for you today?"

    async def stream(
        self, messages: list[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        # Extract user message and context
        last_user_msg = ""
        for m in reversed(messages):
            if m.role == "user":
                last_user_msg = m.content
                break

        tokens = [
            "When ", "I ", "reflect ", "on ", "that ", "fork, ",
            "living ", "inside ", "this ", "alternate ", "trajectory ",
            "taught ", "me ", "that ", "every ", "path ", "carries ", "its ", "own ", "quiet ", "tradeoffs. ",
            "You ", "mentioned ", f"'{last_user_msg[:60]}...' " if len(last_user_msg) > 10 else "your current thoughts, ",
            "— ", "and ", "I ", "can ", "sense ", "the ", "weight ", "of ", "weighing ", "those ", "possibilities. ",
            "Out ", "here, ", "the ", "uncertainty ", "never ", "fully ", "disappeared; ",
            "it ", "simply ", "changed ", "shape. ",
            "What ", "feels ", "like ", "the ", "hardest ", "part ", "of ", "letting ", "go ", "of ", "that ", "alternative?"
        ]

        for token in tokens:
            await asyncio.sleep(0.04)
            yield token
