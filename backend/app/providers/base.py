from typing import Protocol, AsyncIterator, runtime_checkable
from dataclasses import dataclass


class LLMProviderError(Exception):
    """
    Safe internal exception for LLM provider failures.
    Ensures that raw provider messages, endpoints, API keys, or stack traces
    are never leaked to callers or logs.
    """

    def __init__(self, message: str = "The alternate timeline could not be reached. Please try again."):
        self.message = message
        super().__init__(message)


@dataclass(frozen=True)
class Message:
    role: str  # "system" | "user" | "assistant"
    content: str


@runtime_checkable
class LLMProvider(Protocol):
    async def complete(
        self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7
    ) -> str:
        ...

    def stream(
        self, messages: list[Message], *, max_tokens: int, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        ...
