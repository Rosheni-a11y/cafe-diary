"""Turn data/cafes.json into SQL that fills the cafes table."""

import json
from pathlib import Path

BACKEND = Path(__file__).resolve().parents[1]
CAFES_JSON = BACKEND.parent / "data" / "cafes.json"
OUTPUT_SQL = BACKEND / ".wrangler" / "cafes.sql"

MOODS = {"study", "chill", "date", "friends"}
YES_NO_FIELDS = ["wifi", "plugs", "quiet", "ac", "indoor"]
TEXT_AND_NUMBER_FIELDS = ["id", "name", "area", "lat", "lng", "price_lkr", "my_note"]
COLUMNS = [*TEXT_AND_NUMBER_FIELDS, "moods", *YES_NO_FIELDS]


def check_cafe(cafe: dict) -> None:
    """Stop with a clear message if a cafe has a mistake."""
    label = cafe.get("name") or f"cafe with id {cafe.get('id')}"
    if set(cafe) != set(COLUMNS):
        wrong = sorted(set(cafe) ^ set(COLUMNS))
        raise ValueError(f"{label}: missing or unknown fields {wrong}")
    if type(cafe["id"]) is not int:
        raise ValueError(f"{label}: id must be a whole number")
    if not cafe["name"]:
        raise ValueError(f"{label}: name is empty")
    if type(cafe["price_lkr"]) not in (int, type(None)):
        raise ValueError(f"{label}: price_lkr must be a whole number or null")
    if not isinstance(cafe["moods"], list) or not set(cafe["moods"]) <= MOODS:
        raise ValueError(f"{label}: moods must be a list from {sorted(MOODS)}")
    for field in YES_NO_FIELDS:
        if type(cafe[field]) not in (bool, type(None)):
            raise ValueError(f"{label}: {field} must be true, false or null")


def to_sql(value: object) -> str:
    """Write one Python value the way SQL expects it."""
    if value is None:
        return "NULL"
    if isinstance(value, bool):
        return str(int(value))
    if isinstance(value, list):
        value = json.dumps(value)
    if isinstance(value, str):
        # A single ' would end the SQL text early, so it is written twice.
        return "'" + value.replace("'", "''") + "'"
    return str(value)


def build_sql(cafes: list[dict]) -> str:
    """Return one INSERT per cafe. Running it twice is safe."""
    for cafe in cafes:
        check_cafe(cafe)
    ids = [cafe["id"] for cafe in cafes]
    if len(ids) != len(set(ids)):
        raise ValueError("Two cafes have the same id")

    updates = ", ".join(f"{col} = excluded.{col}" for col in COLUMNS if col != "id")
    statements = []
    for cafe in cafes:
        values = ", ".join(to_sql(cafe[col]) for col in COLUMNS)
        statements.append(
            f"INSERT INTO cafes ({', '.join(COLUMNS)})\n"
            f"VALUES ({values})\n"
            f"ON CONFLICT (id) DO UPDATE SET {updates};\n"
        )
    return "\n".join(statements)


def main() -> None:
    cafes = json.loads(CAFES_JSON.read_text(encoding="utf-8"))
    OUTPUT_SQL.parent.mkdir(exist_ok=True)
    OUTPUT_SQL.write_text(build_sql(cafes), encoding="utf-8")
    print(f"Wrote {len(cafes)} cafes to {OUTPUT_SQL}")


if __name__ == "__main__":
    main()
