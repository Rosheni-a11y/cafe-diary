"""Reads and saves the reviews that visitors write."""

from pydantic import BaseModel, ConfigDict, Field


class NewReview(BaseModel):
    """What a visitor may send. Anything else is refused."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    nickname: str = Field(min_length=1, max_length=30)
    stars: int = Field(ge=1, le=5, strict=True)
    comment: str = Field(min_length=1, max_length=500)
    bot_check_token: str = Field(min_length=1, max_length=2048)


async def list_approved_reviews(db, cafe_id: int) -> list[dict]:
    result = (
        await db.prepare(
            "SELECT id, nickname, stars, comment, date(created_at) AS written_on "
            "FROM reviews WHERE cafe_id = ? AND approved = 1 "
            "ORDER BY id DESC LIMIT 100"
        )
        .bind(cafe_id)
        .all()
    )
    return [dict(row) for row in result.results]


async def cafe_exists(db, cafe_id: int) -> bool:
    result = await db.prepare("SELECT id FROM cafes WHERE id = ?").bind(cafe_id).all()
    return len(list(result.results)) == 1


async def save_review(db, cafe_id: int, review: NewReview) -> None:
    # "approved" is left out on purpose: every new review starts as waiting.
    await (
        db.prepare(
            "INSERT INTO reviews (cafe_id, nickname, stars, comment) "
            "VALUES (?, ?, ?, ?)"
        )
        .bind(cafe_id, review.nickname, review.stars, review.comment)
        .run()
    )
