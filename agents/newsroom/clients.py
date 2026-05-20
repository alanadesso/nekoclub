"""Shared clients + traced LLM helpers.

LLM calls go through the Adesso AI Hub (an OpenAI-compatible endpoint) using
LangChain's ChatOpenAI, wrapped with a Langfuse callback so every call is traced.
No agent calls an LLM SDK directly.

Secrets are read from the single root `.env` (see README).
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import TypeVar

from dotenv import load_dotenv

# Load the single root .env BEFORE importing Langfuse so it sees the credentials.
_ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(_ENV_PATH)

from langchain_openai import ChatOpenAI  # noqa: E402
from langfuse import get_client  # noqa: E402
from langfuse.langchain import CallbackHandler  # noqa: E402
from pydantic import BaseModel  # noqa: E402
from supabase import Client, create_client  # noqa: E402

# Models are whatever your AI Hub exposes. One default for all calls, with
# optional per-task overrides via env. Set these to a Claude model if AI Hub
# offers one (e.g. for scoring vs. writing).
_DEFAULT_MODEL = os.environ.get("AIHUB_MODEL", "gpt-oss-120b-sovereign")
MODEL_SCORING = os.environ.get("AIHUB_MODEL_SCORING", _DEFAULT_MODEL)
MODEL_WRITER = os.environ.get("AIHUB_MODEL_WRITER", _DEFAULT_MODEL)

T = TypeVar("T", bound=BaseModel)


def _require(name: str) -> str:
    val = os.environ.get(name)
    if not val:
        raise RuntimeError(
            f"Missing env var {name}. Copy .env.example to .env and fill it in."
        )
    return val


supabase: Client = create_client(
    _require("SUPABASE_URL"), _require("SUPABASE_SERVICE_KEY")
)
langfuse = get_client()
_callback = CallbackHandler()


def _chat(model: str, temperature: float, max_tokens: int) -> ChatOpenAI:
    return ChatOpenAI(
        base_url=_require("AIHUB_BASE_URL"),
        api_key=_require("AIHUB_API_KEY"),
        model=model,
        temperature=temperature,
        max_tokens=max_tokens,
        timeout=60,
    )


def structured_call(
    *,
    model: str,
    system: str,
    user_content: str,
    schema: type[T],
    name: str,
    temperature: float = 0.0,
    max_tokens: int = 1024,
) -> T:
    """One LLM call whose reply is parsed into `schema` (Pydantic). Traced."""
    llm = _chat(model, temperature, max_tokens).with_structured_output(schema)
    result = llm.invoke(
        [("system", system), ("human", user_content)],
        config={"callbacks": [_callback], "run_name": name},
    )
    return result  # type: ignore[return-value]


def text_call(
    *,
    model: str,
    system: str,
    user_content: str,
    name: str,
    temperature: float = 0.3,
    max_tokens: int = 2048,
) -> str:
    """One plain-text LLM call. Traced. Used for the Japanese translation pass."""
    result = _chat(model, temperature, max_tokens).invoke(
        [("system", system), ("human", user_content)],
        config={"callbacks": [_callback], "run_name": name},
    )
    return str(result.content)


def flush() -> None:
    """Send buffered traces. Call once at the end of each agent run."""
    langfuse.flush()
