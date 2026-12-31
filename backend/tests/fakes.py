"""Stand-ins for the Cloudflare parts, so tests run on any computer."""

import sqlite3
from pathlib import Path
from types import SimpleNamespace

MIGRATIONS = sorted((Path(__file__).parents[1] / "migrations").glob("*.sql"))


def create_database(**options) -> sqlite3.Connection:
    """A new, empty database in memory, so tests never touch live data."""
    connection = sqlite3.connect(":memory:", **options)
    for migration in MIGRATIONS:
        connection.executescript(migration.read_text(encoding="utf-8"))
    return connection


class FakeD1:
    """Answers like Cloudflare D1, but uses a database in memory."""

    def __init__(self, connection: sqlite3.Connection):
        self.connection = connection

    def prepare(self, sql: str, values: tuple = ()):
        async def run_query():
            rows = self.connection.execute(sql, values).fetchall()
            return SimpleNamespace(results=[dict(row) for row in rows])

        return SimpleNamespace(
            all=run_query,
            run=run_query,
            bind=lambda *new_values: self.prepare(sql, new_values),
        )
