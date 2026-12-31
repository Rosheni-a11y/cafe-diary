"""Reads cafes from the database."""

import json

COLUMNS = (
    "id, name, area, lat, lng, price_lkr, moods, "
    "wifi, plugs, quiet, ac, indoor, my_note, "
    "address, map_url, menu_url, phone, instagram_url, tiktok_url, "
    "opening_hours, price_reports, google_reviews_url"
)
JSON_FIELDS = ["moods", "opening_hours", "price_reports"]
YES_NO_FIELDS = ["wifi", "plugs", "quiet", "ac", "indoor"]


def to_cafe(row: dict) -> dict:
    """Turn one database row into the shape the website gets."""
    cafe = dict(row)
    for field in JSON_FIELDS:
        if cafe[field] is not None:
            cafe[field] = json.loads(cafe[field])
    for field in YES_NO_FIELDS:
        # Keep None as None: "unknown" must never turn into "no".
        cafe[field] = None if cafe[field] is None else bool(cafe[field])
    return cafe


async def list_cafes(db) -> list[dict]:
    result = await db.prepare(f"SELECT {COLUMNS} FROM cafes ORDER BY name").all()
    return [to_cafe(row) for row in result.results]
