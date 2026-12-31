"""Tests for reading and writing reviews, with a pretend bot check."""

import json

import pytest

from app import app, get_turnstile_secret


class FakeTurnstile:
    """Remembers what it was asked, and says yes, no or nothing at all."""

    def __init__(self):
        self.answer = {"success": True}
        self.requests = []

    async def fetch(self, url, **options):
        self.requests.append(json.loads(options["body"]))
        if self.answer is None:
            raise OSError("no internet")
        return self

    async def json(self):
        return self.answer


@pytest.fixture
def turnstile(client, db):
    db.execute("INSERT INTO cafes (id, name) VALUES (1, 'Test Cafe'), (2, 'Other')")
    fake = FakeTurnstile()
    app.state.fetch = fake.fetch
    app.dependency_overrides[get_turnstile_secret] = lambda: "test-secret"
    return fake


def make_review(**changes) -> dict:
    review = {
        "nickname": "Visitor",
        "stars": 4,
        "comment": "Nice cats",
        "bot_check_token": "token",
    }
    return review | changes


def count_reviews(db) -> int:
    return db.execute("SELECT count(*) FROM reviews").fetchone()[0]


def test_a_new_review_waits_until_it_is_approved(client, db, turnstile):
    response = client.post("/api/cafes/1/reviews", json=make_review())

    assert response.status_code == 201
    assert turnstile.requests == [{"secret": "test-secret", "response": "token"}]
    assert client.get("/api/cafes/1/reviews").json() == []

    db.execute("UPDATE reviews SET approved = 1")

    [review] = client.get("/api/cafes/1/reviews").json()
    assert (review["nickname"], review["stars"]) == ("Visitor", 4)
    assert review["comment"] == "Nice cats"
    assert "approved" not in review
    assert client.get("/api/cafes/2/reviews").json() == []


@pytest.mark.parametrize(
    "mistake",
    [
        {"nickname": "   "},
        {"nickname": "x" * 31},
        {"stars": 0},
        {"stars": 6},
        {"stars": "5"},
        {"comment": ""},
        {"comment": "x" * 501},
        {"bot_check_token": ""},
        {"approved": 1},
    ],
)
def test_bad_reviews_are_refused(client, db, turnstile, mistake):
    response = client.post("/api/cafes/1/reviews", json=make_review(**mistake))

    assert response.status_code == 422
    assert count_reviews(db) == 0


def test_code_in_a_comment_is_only_text(client, db, turnstile):
    comment = "'); DROP TABLE reviews; -- <script>alert(1)</script>"
    client.post("/api/cafes/1/reviews", json=make_review(comment=comment))

    saved = db.execute("SELECT comment FROM reviews").fetchone()[0]
    assert saved == comment


def test_bots_are_refused(client, db, turnstile):
    turnstile.answer = {"success": False}

    assert client.post("/api/cafes/1/reviews", json=make_review()).status_code == 403
    assert count_reviews(db) == 0


def test_nothing_is_saved_when_the_bot_check_is_down(client, db, turnstile):
    turnstile.answer = None

    assert client.post("/api/cafes/1/reviews", json=make_review()).status_code == 503
    assert count_reviews(db) == 0


def test_nothing_is_saved_without_a_secret(client, db, turnstile):
    app.dependency_overrides[get_turnstile_secret] = lambda: None

    assert client.post("/api/cafes/1/reviews", json=make_review()).status_code == 503
    assert turnstile.requests == []


def test_a_review_needs_a_real_cafe(client, db, turnstile):
    assert client.post("/api/cafes/99/reviews", json=make_review()).status_code == 404
    assert count_reviews(db) == 0
