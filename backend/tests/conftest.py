"""Fixtures that several test files share."""

import sqlite3

import pytest
from fakes import FakeD1, create_database
from fastapi.testclient import TestClient

from app import app, get_db


@pytest.fixture
def db():
    # TestClient runs the app in another thread, which SQLite blocks by default.
    connection = create_database(check_same_thread=False)
    connection.row_factory = sqlite3.Row
    yield connection
    connection.close()


@pytest.fixture
def client(db):
    app.dependency_overrides[get_db] = lambda: FakeD1(db)
    yield TestClient(app)
    app.dependency_overrides.clear()
