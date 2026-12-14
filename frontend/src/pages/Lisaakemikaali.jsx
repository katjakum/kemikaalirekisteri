import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Lisaakemikaali({ sessio }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    tuotenimi: "",
    ainesosa: "",
    kayttotarkoitus: "",
    sailytys: "",
    ufi: "",
    clp_luokitus: "",
    ensiaputoimeet: "",
    kayttoturvatiedote: "",
    ktt_versio: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/kemikaali/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Role": sessio?.kayttaja?.rooli || "",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      navigate("/kemikaalit");
      alert("Kemikaali lisätty!");
    } else {
      const data = await response.json().catch(() => ({}));
      alert(data.detail || "Lisäys epäonnistui");
    }
  };

  return (
    <>
      <div className="form-container">
        <h2>Lisää kemikaali</h2>
        <form onSubmit={handleSubmit}>
          <input name="tuotenimi" placeholder="Tuotenimi" onChange={handleChange} />
          <input name="ainesosa" placeholder="Ainesosa" onChange={handleChange} />
          <input name="kayttotarkoitus" placeholder="Käyttötarkoitus" onChange={handleChange} />
          <input name="sailytys" placeholder="Säilytys" onChange={handleChange} />
          <input name="ufi" placeholder="UFI" onChange={handleChange} />
          <input name="clp_luokitus" placeholder="CLP luokitus" onChange={handleChange} />
          <input name="ensiaputoimeet" placeholder="Ensiaputoimet" onChange={handleChange} />
          <input name="kayttoturvatiedote" placeholder="KTT tiedote" onChange={handleChange} />
          <input type="date" name="ktt_versio" onChange={handleChange} />

          <div className="button-container">
            <button type="submit">Vahvista</button>
          </div>
        </form>
      </div>

      <Link to="/kemikaalit" className="text-decoration-none mb-3 d-inline-block">
        <button className="custom-btn takaisin-btn">Takaisin</button>
      </Link>
    </>
  );
}

export default Lisaakemikaali;
