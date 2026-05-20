"""Shared clients + traced Claude helpers.

Every Claude call goes through `structured_call` or `text_call` here, so all of
them are wrapped in a Langfuse generation. No agent should call the Anthropic
SDK directly.
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import TypeVar

from dotenv import load_dotenv

# Load env BEFORE importing Langfuse so get_client() sees the credentials.
_ENV_PATH = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(_ENV_PATH)

import anthropic  # noqa: E402
from langfuse import get_client  # noqa: E402
from pydantic import BaseModel  # noqa: E402
from supabase import Client, create_client  # noqa: E402

# Models per CLAUDE.md — do not substitute.
MODEL_SCORING = "claude-haiku-4-5"  # judge
MODEL_WRITER = "claude-sonnet-4-6"  # japan translate + rewrite

T = TypeVar("T", bound=BaseModel)


def _require(name: str) -> str:
    val = os.environ.get(name)
    if not val:
        raise RuntimeError(
            f"Missing env var {name}. Copy agents/.env.example to agents/.env and fill it in."
        )
    return val


def _make_supabase() -> Client:
    return create_client(_require("SUPABASE_URL"), _require("SUPABASE_SERVICE_KEY"))


supabase: Client = _make_supabase()
anthropic_client = anthropic.Anthropic(api_key=_require("ANTHROPIC_API_KEY"))
langfuse = get_client()


def structured_call(
    *,
    model: str,
    system: str,
    user_content: str,
    schema: type[T],
    name: str,
    max_tokens: int = 1024,
) -> T:
    """One Claude call forced through a tool so the reply fills `schema`. Traced."""
    tool = {
        "name": schema.__name__,
        "description": f"Record the result as a {schema.__name__}.",
        "input_schema": schema.model_json_schema(),
    }
    with langfuse.start_as_current_generation(
        name=name, model=model, input={"system": system, "user": user_content}
    ) as gen:
        resp = anthropic_client.messages.create(
            model=model,
            max_tokens=max_tokens,
            system=system,
            messages=[{"role": "user", "content": user_content}],
            tools=[tool],
            tool_choice={"type": "tool", "name": schema.__name__},
        )
        block = next(b for b in resp.content if b.type == "tool_use")
        result = schema.model_validate(block.input)
        gen.update(
            output=result.model_dump(),
            usage_details={
                "input": resp.usage.input_tokens,
                "output": resp.usage.output_tokens,
            },
        )
        return result


def text_call(
    *,
    model: str,
    system: str,
    user_content: str,
    name: str,
    max_tokens: int = 2048,
) -> str:
    """One plain-text Claude call. Traced. Used for the Japanese translation pass."""
    with langfuse.start_as_current_generation(
        name=name, model=model, input={"system": system, "user": user_content}
    ) as gen:
        resp = anthropic_client.messages.create(
            model=model,
            max_tokens=max_tokens,
            system=system,
            messages=[{"role": "user", "content": user_content}],
        )
        text = "".join(b.text for b in resp.content if b.type == "text")
        gen.update(
            output=text,
            usage_details={
                "input": resp.usage.input_tokens,
                "output": resp.usage.output_tokens,
            },
        )
        return text


def flush() -> None:
    """Send buffered traces. Call once at the end of each agent run."""
    langfuse.flush()
