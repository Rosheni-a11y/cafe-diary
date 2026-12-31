"""Tests for the cafes table and the script that fills it."""

import json
import sqlite3

import pytest
from build_cafes_sql import CAFES_JSON, DAYS, build_sql
from fakes import create_database


@pytest.fixture
def db():
    # Plain rows here: these tests compare them with tuples.
    connection = create_database()
    yield connection
    connection.close()


def make_cafe(**changes) -> dict:
    """A made-up cafe. Each test changes only the part it cares about."""
    cafe = {
        "id": 1,
        "name": "Test Cafe",
        "area": "Test Road",
        "lat": 6.9,
        "lng": 79.8,
        "price_lkr": 1000,
        "moods": ["study"],
        "wifi": True,
        "plugs": False,
        "quiet": None,
        "ac": True,
        "indoor": True,
        "my_note": "Nice",
        "address": "1 Test Road",
        "phone": None,
        "map_url": "https://example.com/map",
        "menu_url": None,
        "instagram_url": None,
        "tiktok_url": None,
        "google_reviews_url": None,
        "opening_hours": None,
        "price_reports": None,
    }
    return cafe | changes


def make_range(low: int, high: int, share: int) -> dict:
    return {"from": low, "to": high, "share": share}


def test_my_real_cafes_load(db):
    cafes = json.loads(CAFES_JSON.read_text(encoding="utf-8"))

    db.executescript(build_sql(cafes))

    names = [row[0] for row in db.execute("SELECT name FROM cafes ORDER BY id")]
    assert names == [cafe["name"] for cafe in sorted(cafes, key=lambda c: c["id"])]


def test_yes_no_and_unknown_become_1_0_and_null(db):
    db.executescript(build_sql([make_cafe()]))

    row = db.execute("SELECT wifi, plugs, quiet FROM cafes").fetchone()
    assert row == (1, 0, None)


def test_apostrophe_in_a_note_is_kept(db):
    db.executescript(build_sql([make_cafe(my_note="It's cosy")]))

    assert db.execute("SELECT my_note FROM cafes").fetchone() == ("It's cosy",)


def test_opening_hours_are_saved_in_day_order(db):
    hours = dict.fromkeys(DAYS, "9 AM–7 PM")
    db.executescript(build_sql([make_cafe(opening_hours=hours)]))

    saved = db.execute("SELECT opening_hours FROM cafes").fetchone()[0]
    assert list(json.loads(saved).items()) == list(hours.items())


def test_loading_again_updates_and_does_not_duplicate(db):
    db.executescript(build_sql([make_cafe(price_lkr=1000)]))
    db.executescript(build_sql([make_cafe(price_lkr=1500)]))

    assert db.execute("SELECT id, price_lkr FROM cafes").fetchall() == [(1, 1500)]


@pytest.mark.parametrize(
    "mistake",
    [
        {"moods": ["stdy"]},
        {"wifi": "yes"},
        {"name": ""},
        {"price_lkr": "cheap"},
        {"id": "1"},
        {"wi_fi": True},
        {"menu_url": "javascript:alert(1)"},
        {"opening_hours": {"Monday": "Closed"}},
        {"price_reports": {"people": 5, "ranges": [{"from": 1000}]}},
        {"price_reports": {"people": 5, "ranges": [make_range(2000, 1000, 50)]}},
        {"price_reports": {"people": 5, "ranges": [make_range(1000, 2000, 101)]}},
    ],
)
def test_mistakes_are_refused(mistake):
    with pytest.raises(ValueError):
        build_sql([make_cafe(**mistake)])


def test_two_cafes_with_the_same_id_are_refused():
    with pytest.raises(ValueError, match="same id"):
        build_sql([make_cafe(), make_cafe(name="Other Cafe")])


def test_database_refuses_a_bad_value(db):
    with pytest.raises(sqlite3.IntegrityError):
        db.execute("INSERT INTO cafes (name, wifi) VALUES ('Test Cafe', 5)")
