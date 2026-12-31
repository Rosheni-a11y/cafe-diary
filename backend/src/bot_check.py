"""Asks Cloudflare Turnstile if a visitor is a person and not a bot."""

import json

VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"


class BotCheckUnavailable(Exception):
    """We can't ask Cloudflare right now, so we don't know."""


async def is_human(fetch, secret: str | None, token: str) -> bool:
    if not secret:
        raise BotCheckUnavailable("TURNSTILE_SECRET is not set")
    try:
        response = await fetch(
            VERIFY_URL,
            method="POST",
            headers={"Content-Type": "application/json"},
            body=json.dumps({"secret": secret, "response": token}),
        )
        answer = await response.json()
    except (OSError, ValueError) as error:
        raise BotCheckUnavailable("Turnstile didn't answer") from error
    return answer.get("success") is True
