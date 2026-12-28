"""Reads cafes from the database."""

import json

COLUMNS = (
    "id, name, area, lat, lng, price_lkr, moods, "
    "wifi, plugs, quiet, ac, indoor, my_note"
)
YES_NO_FIELDS = ["wifi", "plugs", "quiet", "ac", "indoor"]


def to_cafe(row: dict) -> dict:
    """Turn one database row into the shape the website gets."""
    cafe = dict(row)
    cafe["moods"] = json.loads(cafe["moods"])
    for field in YES_NO_FIELDS:
        # Keep None as None: "unknown" must never turn into "no".
        cafe[field] = None if cafe[field] is None else bool(cafe[field])
    return cafe


async def list_cafes(db) -> list[dict]:
    result = await db.prepare(f"SELECT {COLUMNS} FROM cafes ORDER BY name").all()
    return [to_cafe(row) for row in result.results]
