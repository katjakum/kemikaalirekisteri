"""Kemikaalirekisterin tietokantaoperaatiot."""

from database import get_cursor

KENTAT = (
    "tuotenimi",
    "ainesosa",
    "kayttotarkoitus",
    "sailytys",
    "ufi",
    "clp_luokitus",
    "ensiaputoimeet",
    "kayttoturvatiedote",
    "ktt_versio",
)

MERKIT_QUERY = """
    SELECT kv.kemikaali_id, v.symboli_koodi, v.selite
    FROM kemikaali_varoitusmerkki kv
    JOIN varoitusmerkki v ON kv.merkki_id = v.merkki_id
    {where}
    ORDER BY v.symboli_koodi
"""


def _liita_merkit(cursor, kemikaalit: list[dict]) -> list[dict]:
    """Liittää varoitusmerkit kemikaaleihin yhdellä kyselyllä (ei N+1-kyselyjä)."""
    if not kemikaalit:
        return kemikaalit

    idt = [k["kemikaali_id"] for k in kemikaalit]
    paikat = ", ".join(["%s"] * len(idt))
    cursor.execute(MERKIT_QUERY.format(where=f"WHERE kv.kemikaali_id IN ({paikat})"), idt)

    merkit: dict[int, list] = {}
    for rivi in cursor.fetchall():
        merkit.setdefault(rivi.pop("kemikaali_id"), []).append(rivi)

    for k in kemikaalit:
        k["merkit"] = merkit.get(k["kemikaali_id"], [])
    return kemikaalit


def hae_kemikaalit(haku: str | None = None) -> list[dict]:
    with get_cursor() as cursor:
        if haku:
            cursor.execute(
                "SELECT * FROM kemikaali WHERE tuotenimi LIKE %s OR ainesosa LIKE %s "
                "ORDER BY tuotenimi",
                (f"%{haku}%", f"%{haku}%"),
            )
        else:
            cursor.execute("SELECT * FROM kemikaali ORDER BY tuotenimi")
        return _liita_merkit(cursor, cursor.fetchall())


def hae_kemikaali(kemikaali_id: int) -> dict | None:
    with get_cursor() as cursor:
        cursor.execute("SELECT * FROM kemikaali WHERE kemikaali_id = %s", (kemikaali_id,))
        kemikaali = cursor.fetchone()
        if kemikaali is None:
            return None
        return _liita_merkit(cursor, [kemikaali])[0]


def hae_merkit(kemikaali_id: int) -> list[dict]:
    with get_cursor() as cursor:
        cursor.execute(MERKIT_QUERY.format(where="WHERE kv.kemikaali_id = %s"), (kemikaali_id,))
        return [{k: v for k, v in r.items() if k != "kemikaali_id"} for r in cursor.fetchall()]


def lisaa_kemikaali(tiedot: dict) -> int:
    sarakkeet = ", ".join(KENTAT)
    paikat = ", ".join(["%s"] * len(KENTAT))
    with get_cursor(commit=True) as cursor:
        cursor.execute(
            f"INSERT INTO kemikaali ({sarakkeet}) VALUES ({paikat})",
            tuple(tiedot.get(k) for k in KENTAT),
        )
        return cursor.lastrowid


def muokkaa_kemikaali(kemikaali_id: int, tiedot: dict) -> bool:
    asetukset = ", ".join(f"{k} = %s" for k in KENTAT)
    with get_cursor(commit=True) as cursor:
        cursor.execute("SELECT 1 FROM kemikaali WHERE kemikaali_id = %s", (kemikaali_id,))
        if cursor.fetchone() is None:
            return False
        cursor.execute(
            f"UPDATE kemikaali SET {asetukset} WHERE kemikaali_id = %s",
            (*(tiedot.get(k) for k in KENTAT), kemikaali_id),
        )
        return True


def poista_kemikaali(kemikaali_id: int) -> bool:
    """Poistaa kemikaalin. Liitostaulujen rivit poistuvat ON DELETE CASCADE -säännöillä."""
    with get_cursor(commit=True) as cursor:
        cursor.execute("DELETE FROM kemikaali WHERE kemikaali_id = %s", (kemikaali_id,))
        return cursor.rowcount > 0
