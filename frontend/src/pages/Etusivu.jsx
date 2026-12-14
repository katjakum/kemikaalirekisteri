import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import kemikaali from "/assets/kemikaali.svg";

function Etusivu() {
  const [haku, setHaku] = useState("");
  const [kemikaalit, setKemikaalit] = useState([]);

  const MIN_HAKU_PITUUS = 3;

  useEffect(() => {
    fetch("http://127.0.0.1:8000/kemikaali/")
      .then((response) => response.json())
      .then((data) => {
        setKemikaalit(data);
      })
      .catch((error) => {
        console.error("Virhe kemikaalien haussa:", error);
      });
  }, []);

  const hakuAktiivinen = haku.trim().length >= MIN_HAKU_PITUUS;

  const suodatetutKemikaalit = hakuAktiivinen
    ? kemikaalit.filter((k) =>
        k.tuotenimi.toLowerCase().includes(haku.toLowerCase()),
      )
    : kemikaalit;

  return (
    
    <>
      <h1>Kemikaalirekisteri</h1>
    
      <p className="intro">
        Tervetuloa kemikaalirekisteriin!
        Valitse kemikaali nähdäksesi ensiapuohjeet.
      </p>
        <div className="row g-2">
          {suodatetutKemikaalit.length === 0 && <p>Ei tuloksia :((</p>}

          {!hakuAktiivinen && haku.length > 0 && (
            <p className="text-muted">
              Kirjoita vähintään {MIN_HAKU_PITUUS} kirjainta
            </p>
          )}

          {suodatetutKemikaalit.map((k) => (
            <div key={k.kemikaali_id} className="col-12 col-md-4">
              <Link
                to={`/kemikaali/${k.kemikaali_id}`}
                className="text-decoration-none"
              >
                <button className="custom-btn w-100">{k.tuotenimi}</button>
              </Link>
              
            </div>
            
          ))}
          
           
        </div>
          <>
              
            </>
            
    
    </>
    
  );
}

export default Etusivu;
