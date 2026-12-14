import { useState } from "react";
import { Link } from "react-router-dom";

const TYHJA_KEMIKAALI = {
  tuotenimi: "",
  ainesosa: "",
  kayttotarkoitus: "",
  sailytys: "",
  ufi: "",
  clp_luokitus: "",
  ensiaputoimeet: "",
  kayttoturvatiedote: "",
  ktt_versio: "",
};

const KENTAT = [
  { nimi: "tuotenimi", otsikko: "Tuotenimi", pakollinen: true, leveys: "full" },
  { nimi: "ainesosa", otsikko: "Ainesosa", ohje: "Esim. aineen nimi ja CAS-numero" },
  { nimi: "kayttotarkoitus", otsikko: "Käyttötarkoitus" },
  { nimi: "clp_luokitus", otsikko: "CLP-luokitus", ohje: "Esim. Flam. Liq. 2, H225", leveys: "full" },
  { nimi: "ensiaputoimeet", otsikko: "Ensiaputoimet", tyyppi: "textarea", leveys: "full" },
  { nimi: "sailytys", otsikko: "Säilytys", tyyppi: "textarea", leveys: "full" },
  { nimi: "ufi", otsikko: "UFI-koodi", ohje: "Seoksen yksilöllinen kaavatunniste" },
  { nimi: "kayttoturvatiedote", otsikko: "Käyttöturvatiedote" },
  { nimi: "ktt_versio", otsikko: "KTT:n versiopäivä", tyyppi: "date" },
];

export default function KemikaaliLomake({ alkuarvot = TYHJA_KEMIKAALI, onTallenna, tallennusteksti, peruutaLinkki }) {
  const [tiedot, setTiedot] = useState(() => {
    const arvot = { ...TYHJA_KEMIKAALI };
    for (const k of Object.keys(arvot)) arvot[k] = alkuarvot[k] ?? "";
    return arvot;
  });
  const [virhe, setVirhe] = useState("");
  const [tallennetaan, setTallennetaan] = useState(false);

  const muuta = (e) => setTiedot({ ...tiedot, [e.target.name]: e.target.value });

  const laheta = async (e) => {
    e.preventDefault();
    if (!tiedot.tuotenimi.trim()) {
      setVirhe("Tuotenimi on pakollinen.");
      return;
    }
    setTallennetaan(true);
    setVirhe("");
    try {
      await onTallenna(tiedot);
    } catch (err) {
      setVirhe(err.message);
      setTallennetaan(false);
    }
  };

  return (
    <form className="card form" onSubmit={laheta} noValidate>
      {virhe && <div className="alert alert-error">{virhe}</div>}

      <div className="form-grid">
        {KENTAT.map((k) => {
          const props = {
            id: k.nimi,
            name: k.nimi,
            value: tiedot[k.nimi],
            onChange: muuta,
            required: k.pakollinen,
          };
          return (
            <div key={k.nimi} className={`field ${k.leveys === "full" ? "field-full" : ""}`}>
              <label htmlFor={k.nimi}>
                {k.otsikko}
                {k.pakollinen && <span className="required" aria-hidden="true"> *</span>}
              </label>
              {k.tyyppi === "textarea" ? (
                <textarea rows={3} {...props} />
              ) : (
                <input type={k.tyyppi || "text"} {...props} />
              )}
              {k.ohje && <small className="field-help">{k.ohje}</small>}
            </div>
          );
        })}
      </div>

      <div className="form-actions">
        <Link to={peruutaLinkki} className="btn btn-secondary">Peruuta</Link>
        <button type="submit" className="btn btn-primary" disabled={tallennetaan}>
          {tallennetaan ? "Tallennetaan…" : tallennusteksti}
        </button>
      </div>
    </form>
  );
}
