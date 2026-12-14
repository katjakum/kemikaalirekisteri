"""Tietokantayhteyden hallinta."""

import os
from contextlib import contextmanager

import mysql.connector
from dotenv import load_dotenv

load_dotenv()

DB_CONFIG = {
    "host": os.getenv("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.getenv("MYSQL_PORT", "3306")),
    "user": os.getenv("MYSQL_USER"),
    "password": os.getenv("MYSQL_PASSWORD"),
    "database": os.getenv("MYSQL_DB", "kemikaalirekisteri"),
    "connection_timeout": 5,
}


@contextmanager
def get_cursor(commit: bool = False):
    """Avaa yhteyden ja kursorin ja sulkee ne aina lopuksi.

    Jos commit=True, muutokset vahvistetaan onnistuneen lohkon jälkeen ja
    perutaan virhetilanteessa.
    """
    conn = mysql.connector.connect(**DB_CONFIG)
    cursor = conn.cursor(dictionary=True)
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
