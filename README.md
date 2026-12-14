# Kemikaalirekisteri

Ohjelmistotuotanto II -kurssin projektityö.  
Projektissa toteutetaan kemikaalirekisteri, joka sisältää kemikaalien perustiedot sekä turvallisuusohjeet.

---

## Projektin rakenne

```
OHTUII-HKKNRV-Kemikaalirekisteri/
│
├── backend/      # FastAPI backend
├── frontend/     # React + Vite frontend
└── README.md
```

---

<details>
<summary>Backend: Asennusohjeet</summary>

### Projektin kloonaus

```bash
git clone https://github.com/katjakum/OHTUII-HKKNRV-Kemikaalirekisteri
cd OHTUII-HKKNRV-Kemikaalirekisteri/backend
```

### Virtuaaliympäristö

macOS / Linux:

```bash
python3 -m venv venv
```

Windows:

```bash
python -m venv venv
```

### Virtuaaliympäristön aktivointi

macOS / Linux:

```bash
source venv/bin/activate
```

Windows:

```bash
venv\Scripts\activate
```

### Riippuvuuksien asennus

```bash
pip install -r requirements.txt
```

### Backendin käynnistys

```bash
uvicorn app:app --reload
```

Backend on käytettävissä osoitteessa:

```
http://127.0.0.1:8000
```

FastAPI-dokumentaatio löytyy osoitteesta:

```
http://127.0.0.1:8000/docs
```

</details>

---

<details>
<summary>Frontend: Asennus ja käynnistys</summary>

### Vaatimukset

- Node.js (https://nodejs.org)
- npm (tulee Node.js:n mukana)

### Siirry frontend-kansioon

Projektin juurikansiosta:

```bash
cd frontend
```

### Asenna riippuvuudet

```bash
npm install
```

### Käynnistä frontend

```bash
npm run dev
```

Frontend käynnistyy osoitteeseen:

```
http://localhost:5173/
```

Avaa osoite selaimessa.

</details>

---

<details>
<summary>Teknologiat ja dokumentaatio</summary>

### Backend

* **FastAPI**  
  https://fastapi.tiangolo.com/

* **SQLAlchemy (SQL-tietokannat FastAPIssa)**  
  https://fastapi.tiangolo.com/tutorial/sql-databases/

* **Pydantic**  
  https://docs.pydantic.dev/

* **MySQL**

* **Uvicorn**

### Frontend

* **React**
* **Vite**
* **React Router**
* HTML
* JavaScript
* CSS

</details>

---