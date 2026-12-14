import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const merkkikuvat = {
  GHS01: "/varoituskuvakkeet/rajahtava.jpg",
  GHS02: "/varoituskuvakkeet/syttyva.jpg",
  GHS03: "/varoituskuvakkeet/hapettava.jpg",
  GHS04: "/varoituskuvakkeet/painekaasu.jpg",
  GHS05: "/varoituskuvakkeet/syovyttava.jpg",
  GHS06: "/varoituskuvakkeet/myrkyllinen.jpg",
  GHS07: "/varoituskuvakkeet/haitallinen.jpg",
  GHS08: "/varoituskuvakkeet/vakavaterveysvaara.jpg",
  GHS09: "/varoituskuvakkeet/ymparisto.jpg",
};

function Kemikaalisivu() {
  const { id } = useParams();
  const [kemikaali, setKemikaali] = useState(null);
  const [merkit, setMerkit] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/kemikaali/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setKemikaali(data);
      });

    fetch(`http://127.0.0.1:8000/kemikaali/${id}/merkit`)
      .then((response) => response.json())
      .then((data) => {
        const merkitLista = Array.isArray(data) ? data : data ? [data] : [];
        setMerkit(merkitLista);
      });
  }, [id]);

  if (!kemikaali) {
    return <h1>Kemikaalia ei löytynyt</h1>;
  }

  return (
    <>
      <h1>{kemikaali.tuotenimi}</h1>

      <div className="ohje-sivu">
        <div className="ensiapu-box">
          <h2>Ensiapuohjeet</h2>
          <p>{kemikaali.ensiaputoimeet}</p>
        </div>

        {merkit.length > 0 && (
          <div className="varoitus-iso">
            {merkit.map((m, index) => {
              const kuva = merkkikuvat[m.symboli_koodi];

              return kuva ? (
                <img
                  key={index}
                  src={kuva}
                  alt={m.selite}
                  title={m.selite}
                  className="varoituskuva-iso"
                />
              ) : null;
            })}
          </div>
        )}

        <Link to="/">
          <button className="takaisin-btn">← Takaisin etusivulle</button>
        </Link>
      </div>
    </>
  );
}

export default Kemikaalisivu;