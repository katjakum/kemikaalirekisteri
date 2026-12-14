import React from "react";
import { Link } from "react-router-dom";
import wrench from "/assets/wrench.png";

const merkkikuvat = {
  GHS02: "/varoituskuvakkeet/syttyva.jpg",
  GHS05: "/varoituskuvakkeet/syovyttava.jpg",
  GHS07: "/varoituskuvakkeet/terveysvaara.jpg",
  GHS09: "/varoituskuvakkeet/ymparisto.jpg",
  GHS03: "/varoituskuvakkeet/hapettava.jpg",
  GHS06: "/varoituskuvakkeet/myrkyllinen.jpg",
  GHS04: "/varoituskuvakkeet/painekaasu.jpg",
  GHS01: "/varoituskuvakkeet/rajahtava.jpg",
  GHS08: "/varoituskuvakkeet/vakavaterveysvaara.jpg",
};

function Kemikaalikortti({ kemikaali, valitut, setValitut, onDelete }) {
    const isValittu = valitut.includes(kemikaali.kemikaali_id);
    const toggleValinta = () => {
        if (isValittu) {
            setValitut(valitut.filter(id => id !== kemikaali.kemikaali_id));
            } else {
        setValitut([...valitut, kemikaali.kemikaali_id]);
        };
    };

  return (
    
    <div className={`kemikaali-card ${isValittu ? "valittu" : ""}`}>

      <input
        type = "checkbox"
        checked = {isValittu}
        onChange = {toggleValinta}
        />

      <div>
        <h3>{kemikaali.tuotenimi}</h3>

        <p><strong>Ainesosa:</strong> {kemikaali.ainesosa}</p>
        <p><strong>Käyttötarkoitus:</strong> {kemikaali.kayttotarkoitus}</p>
        <p><strong>CLP luokitus:</strong> {kemikaali.clp_luokitus}</p>
        <p><strong>Ensiaputoimet:</strong> {kemikaali.ensiaputoimeet}</p>
        <p><strong>Säilytys:</strong> {kemikaali.sailytys}</p>
        <p><strong>UFI:</strong> {kemikaali.ufi}</p>
        <p><strong>Käyttöturvatiedote:</strong> {kemikaali.kayttoturvatiedote}</p>
        <p><strong>KTT versio:</strong> {kemikaali.ktt_versio}</p>
      </div>

      {kemikaali.merkit && kemikaali.merkit.length > 0 && (
        <div className="varoitusmerkit">
          {kemikaali.merkit.map((m, index) => {
            const kuva = merkkikuvat[m.symboli_koodi];

            return kuva ? (
              <img
                key={index}
                src={kuva}
                alt={m.symboli_koodi}
                title={m.selite}
                className="varoituskuva"
              />
            ) : null;
          })}
        </div>
      )}

      <div className="card-buttons">

        <button
          className = "poista_btn"
          onClick = {() => onDelete(kemikaali.kemikaali_id)}
          >
           Poista
           </button>

        <Link to={`/muokkaa/${kemikaali.kemikaali_id}`}>
          <button className="takaisin-btn">
            Muokkaa
            <img src={wrench} alt="edit" className="btn-icon" />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Kemikaalikortti;