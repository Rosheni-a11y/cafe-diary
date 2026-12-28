"""Tests for GET /api/cafes, using made-up cafes only."""

import inspect
import sqlite3
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

from app import app, get_db

MIGRATION = Path(__file__).parents[1] / "migrations" / "0001_create_cafes.sql"


class FakeD1:
    """Answers like Cloudflare D1, but uses a database in memory."""

    def __init__(self, connection: sqlite3.Connection):
        self.connection = connection

    def prepare(self, sql: str):
        async def run_query():
            rows = self.connection.execute(sql).fetchall()
            return SimpleNamespace(results=[dict(row) for row in rows])

        return SimpleNamespace(all=run_query)


@pytest.fixture
def db():
    # TestClient runs the app in another thread, which SQLite blocks by default.
    connection = sqlite3.connect(":memory:", check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.executescript(MIGRATION.read_text(encoding="utf-8"))
    yield connection
    connection.close()


@pytest.fixture
def client(db):
    app.dependency_overrides[get_db] = lambda: FakeD1(db)
    yield TestClient(app)
    app.dependency_overrides.clear()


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


def test_no_cafes_gives_an_empty_list(client):
    response = client.get("/api/cafes")

    assert response.status_code == 200
    assert response.json() == []


def test_get_db_is_async():
    # A normal function would work here but crash on Cloudflare (no threads).
    assert inspect.iscoroutinefunction(get_db)
