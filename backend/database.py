"""Tietokantayhteyden hallinta.

Oletuksena käytetään MySQL:ää. Jos MySQL-asetuksia ei ole määritelty (.env puuttuu),
sovellus käyttää paikallista SQLite-tietokantaa, joka luodaan automaattisesti
esimerkkidatalla. Näin sovelluksen voi kokeilla ilman tietokanta-asennusta.
"""

import os
import re
import sqlite3
from contextlib import contextmanager
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

SQL_DIR = Path(__file__).parent / "sql"
SQLITE_PATH = Path(__file__).parent / "kemikaalirekisteri.db"

USE_MYSQL = bool(os.getenv("MYSQL_USER"))

if USE_MYSQL:
    import mysql.connector

    DB_CONFIG = {
        "host": os.getenv("MYSQL_HOST", "127.0.0.1"),
        "port": int(os.getenv("MYSQL_PORT", "3306")),
        "user": os.getenv("MYSQL_USER"),
        "password": os.getenv("MYSQL_PASSWORD"),
        "database": os.getenv("MYSQL_DB", "kemikaalirekisteri"),
        "connection_timeout": 5,
    }


class _SqliteCursor:
    """Kääre, jonka ansiosta samat %s-parametrikyselyt toimivat myös SQLitessä."""

    def __init__(self, cursor):
        self._c = cursor

    def execute(self, query, params=()):
        self._c.execute(query.replace("%s", "?"), params)

    def fetchone(self):
        rivi = self._c.fetchone()
        return dict(rivi) if rivi else None

    def fetchall(self):
        return [dict(r) for r in self._c.fetchall()]

    @property
    def lastrowid(self):
        return self._c.lastrowid

    @property
    def rowcount(self):
        return self._c.rowcount

    def close(self):
        self._c.close()


def _alusta_sqlite():
    """Luo SQLite-tietokannan ja esimerkkidatan, jos tiedostoa ei vielä ole."""
    if SQLITE_PATH.exists():
        return
    seed = (SQL_DIR / "seed.sql").read_text(encoding="utf-8")
    seed = re.sub(r"^(SET NAMES|USE) .*$", "", seed, flags=re.MULTILINE)
    conn = sqlite3.connect(SQLITE_PATH)
    try:
        conn.executescript((SQL_DIR / "schema_sqlite.sql").read_text(encoding="utf-8"))
        conn.executescript(seed)
        conn.commit()
    finally:
        conn.close()


def _yhdista():
    if USE_MYSQL:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn, conn.cursor(dictionary=True)

    _alusta_sqlite()
    conn = sqlite3.connect(SQLITE_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn, _SqliteCursor(conn.cursor())


@contextmanager
def get_cursor(commit: bool = False):
    """Avaa yhteyden ja kursorin ja sulkee ne aina lopuksi.

    Jos commit=True, muutokset vahvistetaan onnistuneen lohkon jälkeen ja
    perutaan virhetilanteessa.
    """
    conn, cursor = _yhdista()
    try:
        yield cursor
        if commit:
            conn.commit()
    except Exception:
        if commit:
            conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()
