from typing import Protocol, AsyncIterator
from dataclasses import dataclass


@dataclass(frozen=True)
class Message:
    role: str  # "system" | "user" | "assistant"
    content: str


class LLMProvider(Protocol):
    async def complete(
        self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7
    ) -> str:
        ...

    def stream(
        self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        ...

