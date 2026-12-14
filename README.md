# Kemikaalirekisteri

Web-sovellus työpaikan kemikaalien hallintaan. Rekisteriin kootaan kemikaalien keskeiset tiedot (ainesosat, käyttötarkoitus, säilytys, CLP-luokitus, GHS-varoitusmerkit ja ensiapuohjeet), jotta tieto löytyy nopeasti myös hätätilanteessa.

Sovellus on alun perin toteutettu **Ohjelmistotuotanto II** -kurssin projektityönä kuusihenkisessä tiimissä. Vastasin projektissa **backendistä (FastAPI) ja tietokannasta (MySQL)**. Tämä repositorio on projektista jatkokehitetty portfolioversio.

## Ominaisuudet

- Kemikaalien haku nimellä tai ainesosalla
- Kemikaalikohtainen sivu: ensiapuohjeet, GHS-varoitusmerkit ja kaikki tiedot
- Kemikaalien lisäys, muokkaus ja poisto (myös usean kemikaalin poisto kerralla)
- Yleiset toimintaohjeet kemiallisessa vaaratilanteessa
- Responsiivinen käyttöliittymä
- REST-rajapinta automaattisella OpenAPI-dokumentaatiolla (`/docs`)

## Teknologiat

| Osa | Teknologiat |
|---|---|
| Frontend | React 19, React Router, Vite |
| Backend | Python, FastAPI, Pydantic |
| Tietokanta | MySQL / MariaDB |

## Arkkitehtuuri

```
frontend/  React-sovellus (Vite)
  src/api.js           Kaikki API-kutsut yhdessä paikassa
  src/components/      Uudelleenkäytettävät komponentit (lomake, vahvistusikkuna, ilmoitukset…)
  src/pages/           Sivut
backend/   FastAPI-sovellus
  app.py               Reitit ja Pydantic-mallit (validointi)
  operations.py        Tietokantaoperaatiot
  database.py          Yhteydenhallinta (context manager, commit/rollback)
  sql/schema.sql       Tietokannan rakenne
  sql/seed.sql         Esimerkkidata
```

### Tietokanta

```
kemikaali ──< kemikaali_varoitusmerkki >── varoitusmerkki
          ──< kemikaali_vaaralauseke   >── vaaralauseke   (H-lausekkeet)
          ──< kemikaali_turvalauseke   >── turvalauseke   (P-lausekkeet)
```

Liitostaulujen viiteavaimissa on `ON DELETE CASCADE`, joten kemikaalin poisto siivoaa myös sen liitokset. Kemikaalilistaus hakee varoitusmerkit yhdellä kyselyllä kaikille kemikaaleille (ei N+1-kyselyjä).

### REST-rajapinta

| Metodi | Polku | Kuvaus |
|---|---|---|
| GET | `/kemikaali/?haku=` | Listaa kemikaalit (valinnainen haku) |
| GET | `/kemikaali/{id}` | Yksittäinen kemikaali varoitusmerkkeineen |
| GET | `/kemikaali/{id}/merkit` | Kemikaalin varoitusmerkit |
| POST | `/kemikaali/` | Lisää kemikaali |
| PUT | `/kemikaali/{id}` | Päivitä kemikaali |
| DELETE | `/kemikaali/{id}` | Poista kemikaali |

## Käynnistys

### 1. Tietokanta

```bash
mysql -u root -p < backend/sql/schema.sql
mysql -u root -p < backend/sql/seed.sql   # valinnainen esimerkkidata
```

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # täytä tietokannan tunnukset
uvicorn app:app --reload
```

Rajapinta: http://127.0.0.1:8000, dokumentaatio: http://127.0.0.1:8000/docs

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Sovellus: http://localhost:5173. Backendin osoitteen voi vaihtaa ympäristömuuttujalla `VITE_API_URL`.

---

*Esimerkkidata on havainnollistavaa. Tarkista kemikaalien ajantasaiset tiedot aina toimittajan käyttöturvatiedotteesta.*
