"""Kemikaalirekisterin REST-rajapinta (FastAPI)."""

import os
from datetime import date
from typing import Optional

from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

import operations as ops

app = FastAPI(
    title="Kemikaalirekisteri API",
    description="Rajapinta työpaikan kemikaalien, varoitusmerkkien ja ensiapuohjeiden hallintaan.",
    version="2.0.0",
)

ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in ALLOWED_ORIGINS],
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Mallit -----------------------------------------------------------------

class KemikaaliSisaan(BaseModel):
    tuotenimi: str = Field(min_length=1, max_length=255)
    ainesosa: Optional[str] = None
    kayttotarkoitus: Optional[str] = None
    sailytys: Optional[str] = None
    ufi: Optional[str] = Field(default=None, max_length=32)
    clp_luokitus: Optional[str] = None
    ensiaputoimeet: Optional[str] = None
    kayttoturvatiedote: Optional[str] = None
    ktt_versio: Optional[date] = None

    @field_validator("*", mode="before")
    @classmethod
    def tyhja_on_none(cls, arvo):
        """Tyhjät merkkijonot tallennetaan NULL-arvoina."""
        if isinstance(arvo, str):
            arvo = arvo.strip()
            return arvo or None
        return arvo


class Varoitusmerkki(BaseModel):
    symboli_koodi: str
    selite: Optional[str] = None


class Kemikaali(KemikaaliSisaan):
    kemikaali_id: int
    merkit: list[Varoitusmerkki] = []


class Viesti(BaseModel):
    message: str


def _ei_loytynyt():
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Kemikaalia ei löytynyt.")


# --- Reitit -----------------------------------------------------------------

@app.get("/kemikaali/", response_model=list[Kemikaali], tags=["kemikaalit"])
def listaa_kemikaalit(haku: Optional[str] = Query(None, description="Hakusana tuotenimestä tai ainesosasta")):
    return ops.hae_kemikaalit(haku)


@app.get("/kemikaali/{kemikaali_id}", response_model=Kemikaali, tags=["kemikaalit"])
def hae_kemikaali(kemikaali_id: int):
    kemikaali = ops.hae_kemikaali(kemikaali_id)
    if kemikaali is None:
        raise _ei_loytynyt()
    return kemikaali


@app.get("/kemikaali/{kemikaali_id}/merkit", response_model=list[Varoitusmerkki], tags=["kemikaalit"])
def hae_merkit(kemikaali_id: int):
    return ops.hae_merkit(kemikaali_id)


@app.post("/kemikaali/", response_model=Kemikaali, status_code=status.HTTP_201_CREATED, tags=["kemikaalit"])
def lisaa_kemikaali(tiedot: KemikaaliSisaan):
    uusi_id = ops.lisaa_kemikaali(tiedot.model_dump())
    return ops.hae_kemikaali(uusi_id)


@app.put("/kemikaali/{kemikaali_id}", response_model=Kemikaali, tags=["kemikaalit"])
def muokkaa_kemikaali(kemikaali_id: int, tiedot: KemikaaliSisaan):
    if not ops.muokkaa_kemikaali(kemikaali_id, tiedot.model_dump()):
        raise _ei_loytynyt()
    return ops.hae_kemikaali(kemikaali_id)


@app.delete("/kemikaali/{kemikaali_id}", response_model=Viesti, tags=["kemikaalit"])
def poista_kemikaali(kemikaali_id: int):
    if not ops.poista_kemikaali(kemikaali_id):
        raise _ei_loytynyt()
    return {"message": "Kemikaali poistettu."}
