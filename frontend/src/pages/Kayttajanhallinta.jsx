import React, { useEffect, useState } from "react";

const TEXT = {
  roleUserValue: "käyttäjä",
  roleAdminValue: "ylläpitäjä",
  roleUserLabel: "Käyttäjä",
  roleAdminLabel: "Ylläpitäjä",
  pageTitle: "Käyttäjänhallinta",
  pageDescription: "Hallitse käyttäjiä, rooleja ja yhteystietoja yhdestä näkymästä.",
  totalUsers: "käyttäjää",
  addUser: "Lisää käyttäjä",
  helper: "Täytä perustiedot ja valitse käyttäjälle sopiva rooli.",
  email: "Sähköposti",
  currentUsers: "Nykyiset käyttäjät",
  noUsers: "Ei käyttäjiä.",
  save: "Tallenna käyttäjä",
  deleted: "Käyttäjä poistettu.",
  added: "Käyttäjä lisätty.",
  fetchError: "Käyttäjiä ei voitu hakea.",
  addError: "Käyttäjän lisäys ei onnistunut.",
  deleteError: "Käyttäjän poisto ei onnistunut.",
  adminCountSuffix: "ylläpitäjää",
};

function Kayttajanhallinta({ sessio }) {
  const [kayttajat, setKayttajat] = useState([]);
  const [virhe, setVirhe] = useState("");
  const [onnistui, setOnnistui] = useState("");
  const [ladataan, setLadataan] = useState(true);
  const [formData, setFormData] = useState({
    etunimi: "",
    sukunimi: "",
    rooli: TEXT.roleUserValue,
    sposti: "",
    salasana_hash: "",
  });

  const parseVirhe = async (response, fallback) => {
    try {
      const data = await response.json();
      return data.detail || fallback;
    } catch {
      return fallback;
    }
  };

  const haeKayttajat = async () => {
    setLadataan(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/kayttaja/", {
        headers: {
          "X-User-Role": sessio?.kayttaja?.rooli || "",
        },
      });

      if (!response.ok) {
        throw new Error(await parseVirhe(response, TEXT.fetchError));
      }

      const data = await response.json();
      setKayttajat(data);
      setVirhe("");
    } catch (error) {
      setVirhe(error.message);
    } finally {
      setLadataan(false);
    }
  };

  useEffect(() => {
    haeKayttajat();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/kayttaja/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-User-Role": sessio?.kayttaja?.rooli || "",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(await parseVirhe(response, TEXT.addError));
      }

      setFormData({
        etunimi: "",
        sukunimi: "",
        rooli: TEXT.roleUserValue,
        sposti: "",
        salasana_hash: "",
      });
      setVirhe("");
      setOnnistui(TEXT.added);
      await haeKayttajat();
    } catch (error) {
      setOnnistui("");
      setVirhe(error.message);
    }
  };

  const poistaKayttaja = async (kayttajaId) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/kayttaja/${kayttajaId}`, {
        method: "DELETE",
        headers: {
          "X-User-Role": sessio?.kayttaja?.rooli || "",
        },
      });

      if (!response.ok) {
        throw new Error(await parseVirhe(response, TEXT.deleteError));
      }

      setVirhe("");
      setOnnistui(TEXT.deleted);
      await haeKayttajat();
    } catch (error) {
      setOnnistui("");
      setVirhe(error.message);
    }
  };

  const yllapitajaMaara = kayttajat.filter(
    (kayttaja) => kayttaja.rooli === TEXT.roleAdminValue
  ).length;

  return (
    <>
      <div className="kayttajahallinta-otsikko">
        <div>
          <h1>{TEXT.pageTitle}</h1>
          <p className="kayttajahallinta-kuvaus">{TEXT.pageDescription}</p>
        </div>
        <div className="kayttaja-stat">
          <strong>{kayttajat.length}</strong>
          <span>{TEXT.totalUsers}</span>
        </div>
      </div>

      {virhe && <p className="form-viesti virhe">{virhe}</p>}
      {onnistui && <p className="form-viesti onnistui">{onnistui}</p>}

      <div className="kayttajahallinta-layout">
        <section className="form-container">
          <h2>{TEXT.addUser}</h2>
          <p className="form-aputeksti">{TEXT.helper}</p>

          <form onSubmit={handleSubmit}>
            <input
              name="etunimi"
              placeholder="Etunimi"
              value={formData.etunimi}
              onChange={handleChange}
              required
            />
            <input
              name="sukunimi"
              placeholder="Sukunimi"
              value={formData.sukunimi}
              onChange={handleChange}
              required
            />
            <select name="rooli" value={formData.rooli} onChange={handleChange} required>
              <option value={TEXT.roleUserValue}>{TEXT.roleUserLabel}</option>
              <option value={TEXT.roleAdminValue}>{TEXT.roleAdminLabel}</option>
            </select>
            <input
              name="sposti"
              type="email"
              placeholder={TEXT.email}
              value={formData.sposti}
              onChange={handleChange}
              required
            />
            <input
              name="salasana_hash"
              type="text"
              placeholder="Salasana"
              value={formData.salasana_hash}
              onChange={handleChange}
              required
            />

            <div className="button-container">
              <button className="lisaa-poista-btn" type="submit">
                {TEXT.save}
              </button>
            </div>
          </form>
        </section>

        <section className="kayttajalista">
          <div className="kayttajalista-otsikko">
            <h2>{TEXT.currentUsers}</h2>
            <span className="rooli-pill">
              {yllapitajaMaara} {TEXT.adminCountSuffix}
            </span>
          </div>

          {ladataan && <p>Ladataan...</p>}
          {!ladataan && kayttajat.length === 0 && <p>{TEXT.noUsers}</p>}

          {kayttajat.map((kayttaja) => (
            <article key={kayttaja.kayttaja_id} className="kayttaja-card">
              <div className="kayttaja-tiedot">
                <h3>
                  {kayttaja.etunimi} {kayttaja.sukunimi}
                </h3>
                <p>{kayttaja.sposti}</p>
                <span className="rooli-pill">{kayttaja.rooli}</span>
              </div>
              <button
                className="lisaa-poista-btn poista-btn"
                type="button"
                onClick={() => poistaKayttaja(kayttaja.kayttaja_id)}
              >
                Poista
              </button>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}

export default Kayttajanhallinta;
