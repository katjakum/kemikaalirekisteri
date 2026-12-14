# Kemikaalirekisteri

Web-sovellus kemikaalien tietojen, varoitusmerkkien ja ensiapuohjeiden hallintaan.

![Demo](docs/demo.gif)

Projekti tehtiin alun perin Ohjelmistotuotanto II -kurssilla kuuden hengen tiimissä, jossa tein backendin ja tietokannan. Tätä versiota olen jatkanut kurssin jälkeen.

## Tekniikat

- React + Vite
- Python + FastAPI
- MySQL / SQLite

## Käynnistys

Backend:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

Backend luo käynnistyessään SQLite-tietokannan, jossa on valmiiksi muutama esimerkkikemikaali.

Frontend (toisessa terminaalissa):

```bash
cd frontend
npm install
npm run dev
```

Sovellus aukeaa osoitteeseen http://localhost:5173
