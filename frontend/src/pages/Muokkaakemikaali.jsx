import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function Muokkaakemikaali() {
  const { id } = useParams();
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
    ktt_versio: ""
  });

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/kemikaali/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(data);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(`http://127.0.0.1:8000/kemikaali/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Kemikaali päivitetty!");
      navigate("/kemikaalit");
    } else {
      alert("Muokkaus epäonnistui");
    }
  };

  return (
    <>
      <div className="form-container">
        <h2>Muokkaa kemikaalia</h2>

        <form onSubmit={handleSubmit}>
          <input name="tuotenimi" value={formData.tuotenimi} onChange={handleChange} />
          <input name="ainesosa" value={formData.ainesosa} onChange={handleChange} />
          <input name="kayttotarkoitus" value={formData.kayttotarkoitus} onChange={handleChange} />
          <input name="sailytys" value={formData.sailytys} onChange={handleChange} />
          <input name="ufi" value={formData.ufi} onChange={handleChange} />
          <input name="clp_luokitus" value={formData.clp_luokitus} onChange={handleChange} />
          <input name="ensiaputoimeet" value={formData.ensiaputoimeet} onChange={handleChange} />
          <input name="kayttoturvatiedote" value={formData.kayttoturvatiedote} onChange={handleChange} />
          <input type="date" name="ktt_versio" value={formData.ktt_versio || ""} onChange={handleChange} />

          <button type="submit">Tallenna muutokset</button>
        </form>
      </div>

      <Link to="/kemikaalit">
        <button>← Takaisin</button>
      </Link>
    </>
  );
}

export default Muokkaakemikaali;