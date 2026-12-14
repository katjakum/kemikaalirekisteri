from database import get_connection
from datetime import datetime


def oikeapvm(pvm: str):
    if pvm is None:
        return True
    try:
        datetime.strptime(pvm, "%Y-%m-%d")
        return True
    except ValueError:
        return False


def hae_kaikki_kemikaalit():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM kemikaali")
    result = cursor.fetchall()

    cursor.close()
    conn.close()
    return result


def hae_kemikaali_idlla(kemikaali_id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM kemikaali WHERE kemikaali_id = %s",
        (kemikaali_id,)
    )
    result = cursor.fetchone()

    cursor.close()
    conn.close()
    return result


def hae_kemikaali(tuotenimi: str):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM kemikaali WHERE tuotenimi LIKE %s"
    cursor.execute(query, (f"%{tuotenimi}%",))
    result = cursor.fetchall()

    cursor.close()
    conn.close()
    return result


def lisaa_kemikaali(k):
    if not oikeapvm(k.ktt_versio):
        raise ValueError("Virheellinen päivämäärä (YYYY-MM-DD)")

    conn = get_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO kemikaali
    (tuotenimi, ainesosa, kayttotarkoitus, sailytys, ufi,
     clp_luokitus, ensiaputoimeet, kayttoturvatiedote, ktt_versio)
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
    """

    values = (
        k.tuotenimi,
        k.ainesosa,
        k.kayttotarkoitus,
        k.sailytys,
        k.ufi,
        k.clp_luokitus,
        k.ensiaputoimeet,
        k.kayttoturvatiedote,
        k.ktt_versio
    )

    cursor.execute(query, values)
    conn.commit()

    cursor.close()
    conn.close()


def muokkaa_kemikaali(kemikaali_id: int, k):
    if not oikeapvm(k.ktt_versio):
        raise ValueError("Virheellinen päivämäärä (YYYY-MM-DD)")

    conn = get_connection()
    cursor = conn.cursor()

    query = """
    UPDATE kemikaali SET
        tuotenimi=%s,
        ainesosa=%s,
        kayttotarkoitus=%s,
        sailytys=%s,
        ufi=%s,
        clp_luokitus=%s,
        ensiaputoimeet=%s,
        kayttoturvatiedote=%s,
        ktt_versio=%s
    WHERE kemikaali_id=%s
    """

    values = (
        k.tuotenimi,
        k.ainesosa,
        k.kayttotarkoitus,
        k.sailytys,
        k.ufi,
        k.clp_luokitus,
        k.ensiaputoimeet,
        k.kayttoturvatiedote,
        k.ktt_versio,
        kemikaali_id
    )

    cursor.execute(query, values)
    conn.commit()

    success = cursor.rowcount > 0

    cursor.close()
    conn.close()

    return success


def hae_merkit(kemikaali_id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT v.symboli_koodi, v.kuvake_polku, v.selite
    FROM kemikaali_varoitusmerkki kv
    JOIN varoitusmerkki v ON kv.merkki_id = v.merkki_id
    WHERE kv.kemikaali_id = %s
    """

    cursor.execute(query, (kemikaali_id,))
    result = cursor.fetchall()

    cursor.close()
    conn.close()
    return result


def poista_kemikaali(kemikaali_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        print("POISTETAAN:", kemikaali_id)

        cursor.execute(
            "DELETE FROM kemikaali_varoitusmerkki WHERE kemikaali_id = %s",
            (kemikaali_id,)
        )

        cursor.execute(
            "DELETE FROM kemikaali_turvalauseke WHERE kemikaali_id = %s",
            (kemikaali_id,)
        )

        cursor.execute(
            "DELETE FROM kemikaali_vaaralauseke WHERE kemikaali_id = %s",
            (kemikaali_id,)
        )

        cursor.execute(
            "DELETE FROM kemikaali WHERE kemikaali_id = %s",
            (kemikaali_id,)
        )

        conn.commit()

        print("ROWCOUNT:", cursor.rowcount)

        return cursor.rowcount > 0

    except Exception as e:
        print("Virhe poistossa:", e)
        conn.rollback()
        return False

    finally:
        cursor.close()
        conn.close()