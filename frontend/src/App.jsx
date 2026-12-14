import "./App.css";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Etusivu from "./pages/Etusivu";
import Kemikaaliluettelo from "./pages/Kemikaaliluettelo";
import Kemikaalisivu from "./pages/Kemikaalisivu";
import Lisaakemikaali from "./pages/Lisaakemikaali";
import Ohje from "./pages/Ohje";
import Ensiapu from "./pages/Ensiapu";
import Muokkaakemikaali from "./pages/Muokkaakemikaali";
import Kayttajanhallinta from "./pages/Kayttajanhallinta";
import Tietoa from "./pages/Tietoa";

const SESSION_KEY = "kemikaalirekisteri_session";
const ROLE_ADMIN = "ylläpitäjä";

function normalisoiRooli(rooli) {
  return (rooli || "").toString().toLowerCase().normalize("NFC");
}

function normalisoiSessio(sessio) {
  if (!sessio?.kayttaja) {
    return sessio;
  }

  return {
    ...sessio,
    kayttaja: {
      ...sessio.kayttaja,
      rooli: normalisoiRooli(sessio.kayttaja.rooli),
    },
  };
}

function SuojattuYllapitaja({ onkoYllapitaja, children }) {
  if (!onkoYllapitaja) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const [sessio, setSessio] = useState(null);
  const [kirjautuminen, setKirjautuminen] = useState({
    sposti: "",
    salasana: "",
  });
  const [virhe, setVirhe] = useState("");

  useEffect(() => {
    const tallennettuSessio = localStorage.getItem(SESSION_KEY);

    if (tallennettuSessio) {
      const parsittuSessio = normalisoiSessio(JSON.parse(tallennettuSessio));

      setSessio(parsittuSessio);

      localStorage.setItem(SESSION_KEY, JSON.stringify(parsittuSessio));
    }
  }, []);

  const tallennaSessio = (uusiSessio) => {
    const siistiSessio = normalisoiSessio(uusiSessio);

    setSessio(siistiSessio);

    localStorage.setItem(SESSION_KEY, JSON.stringify(siistiSessio));
  };

  const handleChange = (e) => {
    setKirjautuminen({
      ...kirjautuminen,
      [e.target.name]: e.target.value,
    });
  };

  const handleKirjaudu = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/kirjaudu/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(kirjautuminen),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Kirjautuminen ei onnistunut.");
      }

      tallennaSessio({
        tila: "kirjautunut",
        kayttaja: data,
      });

      setKirjautuminen({
        sposti: "",
        salasana: "",
      });

      setVirhe("");
    } catch (error) {
      setVirhe(error.message);
    }
  };

  const jatkaVieraana = () => {
    tallennaSessio({
      tila: "vieras",
      kayttaja: {
        etunimi: "Vieras",
        sukunimi: "",
        rooli: "vieras",
        sposti: "",
      },
    });

    setVirhe("");
  };

  const kirjauduUlos = () => {
    localStorage.removeItem(SESSION_KEY);
    setSessio(null);
    setVirhe("");
  };

  const rooli = normalisoiRooli(sessio?.kayttaja?.rooli || "vieras");

  const onkoYllapitaja = rooli === ROLE_ADMIN;
  const onkoKirjautunut = Boolean(sessio);

  return (
    <BrowserRouter>
      <div className="app d-flex">
        <aside className="sidebar">
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <Link to="/">ETUSIVU</Link>
            </li>

            <li className="sidebar-item">
              <Link to="/kemikaalit">KEMIKAALILUETTELO</Link>
            </li>

            <li className="sidebar-item">
              <Link to="/ensiapu">TOIMINTA ENSIAPUTILANTEESSA</Link>
            </li>

            <li className="sidebar-item">
              <Link to="/tietoa">TIETOA</Link>
            </li>

            {onkoYllapitaja && (
              <li className="sidebar-item">
                <Link to="/kayttajat">Käyttäjät</Link>
              </li>
            )}
          </ul>

          <div className="sidebar-footer">
            {!onkoKirjautunut ? (
              <div className="kirjautumiskortti">
                <h3>Kirjaudu</h3>

                <form onSubmit={handleKirjaudu}>
                  <input
                    type="email"
                    name="sposti"
                    className="form-control sidebar-search mb-2"
                    placeholder="Sähköposti"
                    value={kirjautuminen.sposti}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="password"
                    name="salasana"
                    className="form-control sidebar-search mb-2"
                    placeholder="Salasana"
                    value={kirjautuminen.salasana}
                    onChange={handleChange}
                    required
                  />

                  <button className="sidebar-action-btn" type="submit">
                    Kirjaudu
                  </button>
                </form>

                <button
                  className="sidebar-secondary-btn"
                  type="button"
                  onClick={jatkaVieraana}
                >
                  Jatka vieraana
                </button>

                {virhe && <p className="sidebar-virhe">{virhe}</p>}
              </div>
            ) : (
              <div className="kayttaja-paneeli">
                <p className="kayttaja-paneeli-label">Kirjautunut</p>

                <strong>
                  {sessio.kayttaja.etunimi} {sessio.kayttaja.sukunimi}
                </strong>

                <p className="kayttaja-rooli">{sessio.kayttaja.rooli}</p>

                <button
                  className="sidebar-secondary-btn"
                  type="button"
                  onClick={kirjauduUlos}
                >
                  Kirjaudu ulos
                </button>
              </div>
            )}
          </div>
        </aside>

        <main className="content p-4 d-flex flex-column align-items-start">
          <Routes>
            <Route path="/" element={<Etusivu sessio={sessio} />} />

            <Route
              path="/kemikaalit"
              element={
                <Kemikaaliluettelo
                  onkoYllapitaja={onkoYllapitaja}
                  sessio={sessio}
                />
              }
            />

            <Route path="/kemikaali/:id" element={<Kemikaalisivu />} />

            <Route
              path="/lisaakemikaali"
              element={
                <SuojattuYllapitaja onkoYllapitaja={onkoYllapitaja}>
                  <Lisaakemikaali sessio={sessio} />
                </SuojattuYllapitaja>
              }
            />

            <Route path="/muokkaa/:id" element={<Muokkaakemikaali />} />

            <Route
              path="/kayttajat"
              element={
                <SuojattuYllapitaja onkoYllapitaja={onkoYllapitaja}>
                  <Kayttajanhallinta sessio={sessio} />
                </SuojattuYllapitaja>
              }
            />

            <Route path="/ensiapu" element={<Ensiapu />} />

            <Route path="/tietoa" element={<Tietoa />} />

            <Route path="/ohje" element={<Ohje />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
