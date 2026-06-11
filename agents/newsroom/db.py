"""SQLite helper — replaces the old Supabase client.

The database file lives at web/data/nekoclub.db (committed to git, read by the
Next.js build via better-sqlite3). The schema in db/schema.sql is applied
idempotently on first connect, so agents can run against a fresh checkout.

Default journal mode (no WAL) so no -wal/-shm sidecar files appear next to the
committed .db.
"""

from __future__ import annotations

import sqlite3
from pathlib import Path

_ROOT = Path(__file__).resolve().parents[2]
DB_PATH = _ROOT / "web" / "data" / "nekoclub.db"
SCHEMA = _ROOT / "db" / "schema.sql"

_conn: sqlite3.Connection | None = None


def connect() -> sqlite3.Connection:
    """Singleton connection; creates the file + schema on first use."""
    global _conn
    if _conn is None:
        DB_PATH.parent.mkdir(parents=True, exist_ok=True)
        _conn = sqlite3.connect(DB_PATH)
        _conn.row_factory = sqlite3.Row
        _conn.executescript(SCHEMA.read_text())
        _conn.commit()
    return _conn


def _to_sql(value: object) -> object:
    """SQLite has no bool type — store booleans as 0/1."""
    if isinstance(value, bool):
        return int(value)
    return value


def upsert(table: str, rows: list[dict], conflict: tuple[str, ...]) -> None:
    """INSERT ... ON CONFLICT(conflict cols) DO UPDATE SET <other cols>."""
    if not rows:
        return
    conn = connect()
    cols = list(rows[0].keys())
    placeholders = ", ".join("?" for _ in cols)
    update_cols = [c for c in cols if c not in conflict]
    if update_cols:
        action = "DO UPDATE SET " + ", ".join(
            f"{c} = excluded.{c}" for c in update_cols
        )
    else:
        action = "DO NOTHING"
    sql = (
        f"INSERT INTO {table} ({', '.join(cols)}) VALUES ({placeholders}) "
        f"ON CONFLICT ({', '.join(conflict)}) {action}"
    )
    conn.executemany(sql, [tuple(_to_sql(row.get(c)) for c in cols) for row in rows])
    conn.commit()


def select(
    table: str, columns: str = "*", where: str = "", params: tuple = ()
) -> list[dict]:
    """Simple SELECT returning rows as plain dicts."""
    sql = f"SELECT {columns} FROM {table}"
    if where:
        sql += f" WHERE {where}"
    return [dict(r) for r in connect().execute(sql, params).fetchall()]
