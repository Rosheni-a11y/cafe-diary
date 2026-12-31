"""The FastAPI app: all API routes live here"""

from typing import Annotated, Any

from fastapi import Depends, FastAPI, HTTPException, Path, Request

from bot_check import BotCheckUnavailable, is_human
from cafes import list_cafes
from reviews import NewReview, cafe_exists, list_approved_reviews, save_review

app = FastAPI(title="Cafe Diary API")


# Must be async: FastAPI runs normal functions in threads, which Workers don't have.
async def get_db(request: Request) -> Any:
    return request.scope["env"].DB


async def get_turnstile_secret(request: Request) -> str | None:
    return getattr(request.scope["env"], "TURNSTILE_SECRET", None)


Database = Annotated[Any, Depends(get_db)]
TurnstileSecret = Annotated[str | None, Depends(get_turnstile_secret)]
CafeId = Annotated[int, Path(ge=1, le=1_000_000)]


@app.get("/api/health")
async def health_check() -> dict:
    # The deploy pipeline calls this: "ok" means the new version is alive.
    return {"status": "ok"}


@app.get("/api/cafes")
async def get_cafes(db: Database) -> list[dict]:
    return await list_cafes(db)


@app.get("/api/cafes/{cafe_id}/reviews")
async def get_reviews(cafe_id: CafeId, db: Database) -> list[dict]:
    return await list_approved_reviews(db, cafe_id)


@app.post("/api/cafes/{cafe_id}/reviews", status_code=201)
async def add_review(
    cafe_id: CafeId,
    review: NewReview,
    db: Database,
    secret: TurnstileSecret,
    request: Request,
) -> dict:
    try:
        human = await is_human(request.app.state.fetch, secret, review.bot_check_token)
    except BotCheckUnavailable as error:
        # Better no new reviews for a while than reviews without a bot check.
        print(f"Bot check unavailable: {error}")
        raise HTTPException(503, "Reviews can't be sent right now") from error
    if not human:
        raise HTTPException(403, "The bot check failed")
    if not await cafe_exists(db, cafe_id):
        raise HTTPException(404, "This cafe isn't in the diary")
    await save_review(db, cafe_id, review)
    return {"status": "waiting for approval"}
