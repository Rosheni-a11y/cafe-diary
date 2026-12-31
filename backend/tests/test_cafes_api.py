"""Tests for GET /api/cafes, using made-up cafes only."""

import inspect

from app import get_db


def test_cafes_come_back_sorted_by_name(client, db):
    db.execute("INSERT INTO cafes (name) VALUES ('Zebra Cafe'), ('Apple Cafe')")

    response = client.get("/api/cafes")

    assert response.status_code == 200
    assert [cafe["name"] for cafe in response.json()] == ["Apple Cafe", "Zebra Cafe"]


def test_yes_no_and_unknown_stay_different(client, db):
    db.execute(
        "INSERT INTO cafes (name, wifi, plugs, quiet) VALUES ('Test Cafe', 1, 0, NULL)"
    )

    cafe = client.get("/api/cafes").json()[0]

    assert cafe["wifi"] is True
    assert cafe["plugs"] is False
    assert cafe["quiet"] is None


def test_moods_come_back_as_a_list(client, db):
    db.execute(
        """INSERT INTO cafes (name, moods) VALUES ('Test Cafe', '["study", "chill"]')"""
    )

    assert client.get("/api/cafes").json()[0]["moods"] == ["study", "chill"]


def test_opening_hours_come_back_by_day_or_unknown(client, db):
    db.execute(
        """INSERT INTO cafes (name, opening_hours)
        VALUES ('A Cafe', '{"Monday": "Closed"}'), ('B Cafe', NULL)"""
    )

    first, second = client.get("/api/cafes").json()

    assert first["opening_hours"] == {"Monday": "Closed"}
    assert second["opening_hours"] is None


def test_no_cafes_gives_an_empty_list(client):
    response = client.get("/api/cafes")

    assert response.status_code == 200
    assert response.json() == []


def test_get_db_is_async():
    # A normal function would work here but crash on Cloudflare (no threads).
    assert inspect.iscoroutinefunction(get_db)
