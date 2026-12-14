from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

from database import get_connection

from operations import (
    hae_kaikki_kemikaalit,
    hae_kemikaali_idlla,
    hae_kemikaali,
    lisaa_kemikaali,
    muokkaa_kemikaali,
    hae_merkit,
    poista_kemikaali
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Kemikaali(BaseModel):
    tuotenimi: str
    ainesosa: Optional[str] = None
    kayttotarkoitus: Optional[str] = None
    sailytys: Optional[str] = None
    ufi: Optional[str] = None
    clp_luokitus: Optional[str] = None
    ensiaputoimeet: Optional[str] = None
    kayttoturvatiedote: Optional[str] = None
    ktt_versio: Optional[str] = None


class Kayttaja(BaseModel):
    etunimi: str
    sukunimi: str
    rooli: str
    sposti: str
    salasana_hash: str


class Kirjautuminen(BaseModel):
    sposti: str
    salasana: str


def vaadi_yllapitaja(request: Request):
    rooli = request.headers.get("X-User-Role", "")

    if rooli != "ylläpitäjä":
        raise HTTPException(
            status_code=403,
            detail="Toiminto vaatii ylläpitäjäoikeudet."
        )


@app.post("/kirjaudu/")
def kirjaudu(tiedot: Kirjautuminen):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT kayttaja_id, etunimi, sukunimi, rooli, sposti
    FROM kayttaja
    WHERE sposti = %s AND salasana_hash = %s
    """

    cursor.execute(query, (tiedot.sposti, tiedot.salasana))
    kayttaja = cursor.fetchone()

    cursor.close()
    conn.close()

    if not kayttaja:
        raise HTTPException(
            status_code=401,
            detail="Väärä sähköposti tai salasana."
        )

    return kayttaja


@app.get("/kemikaali/")
def get_all():
    return hae_kaikki_kemikaalit()


@app.get("/kemikaali/{id}")
def get_one(id: int):
    kemikaali = hae_kemikaali_idlla(id)

    if not kemikaali:
        raise HTTPException(
            status_code=404,
            detail="Kemikaalia ei löytynyt"
        )

    return kemikaali


@app.get("/kemikaali/haku/{nimi}")
def search(nimi: str):
    return hae_kemikaali(nimi)


@app.post("/kemikaali/")
def create(k: Kemikaali, request: Request):
    vaadi_yllapitaja(request)

    try:
        lisaa_kemikaali(k)

        return {
            "message": "Kemikaali lisätty"
        }

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )


@app.put("/kemikaali/{id}")
def update(id: int, k: Kemikaali, request: Request):
    vaadi_yllapitaja(request)

    try:
        success = muokkaa_kemikaali(id, k)

        if not success:
            raise HTTPException(
                status_code=404,
                detail="Kemikaalia ei löytynyt"
            )

        return {
            "message": "Kemikaali päivitetty"
        }

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )


@app.get("/kemikaali/{id}/merkit")
def get_merkit(id: int):
    return hae_merkit(id)


@app.delete("/kemikaali/{id}")
def delete(id: int, request: Request):
    vaadi_yllapitaja(request)

    success = poista_kemikaali(id)

    if not success:
        raise HTTPException(
            status_code=404,
            detail="Kemikaalia ei löytynyt"
        )

    return {
        "message": "Kemikaali poistettu"
    }


@app.get("/kayttaja/")
def hae_kaikki_kayttajat(request: Request):
    vaadi_yllapitaja(request)

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM kayttaja ORDER BY kayttaja_id"

    cursor.execute(query)
    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return result


@app.post("/kayttaja/")
def lisaa_uusi_kayttaja(k: Kayttaja, request: Request):
    vaadi_yllapitaja(request)

    conn = get_connection()
    cursor = conn.cursor()

    try:
        query = """
        INSERT INTO kayttaja (
            etunimi,
            sukunimi,
            rooli,
            sposti,
            salasana_hash
        )
        VALUES (%s, %s, %s, %s, %s)
        """

        values = (
            k.etunimi,
            k.sukunimi,
            k.rooli,
            k.sposti,
            k.salasana_hash
        )

        cursor.execute(query, values)

        conn.commit()

        kayttaja_id = cursor.lastrowid

    except Exception as err:
        conn.rollback()

        raise HTTPException(
            status_code=400,
            detail=str(err)
        )

    finally:
        cursor.close()
        conn.close()

    return {
        "message": "Käyttäjä lisätty",
        "kayttaja_id": kayttaja_id
    }


@app.delete("/kayttaja/{kayttaja_id}")
def poista_kayttaja(kayttaja_id: int, request: Request):
    vaadi_yllapitaja(request)

    conn = get_connection()
    cursor = conn.cursor()

    try:
        query = "DELETE FROM kayttaja WHERE kayttaja_id = %s"

        cursor.execute(query, (kayttaja_id,))

        conn.commit()

    except Exception as err:
        conn.rollback()

        raise HTTPException(
            status_code=400,
            detail=str(err)
        )

    finally:
        cursor.close()
        conn.close()

    return {
        "message": "Käyttäjä poistettu"
    }