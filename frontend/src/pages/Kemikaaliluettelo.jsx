import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Kemikaalikortti from "./Kemikaalikortti";

function Kemikaaliluettelo({ onkoYllapitaja, sessio }) {
  const [kemikaalit, setKemikaalit] = useState([]);
  const [haku, setHaku] = useState("");
  const [valitut, setValitut] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/kemikaali/")
      .then((res) => res.json())
      .then(async (data) => {
        const kemikaalitMerkeilla = await Promise.all(
          data.map(async (k) => {
            const res = await fetch(
              `http://127.0.0.1:8000/kemikaali/${k.kemikaali_id}/merkit`
            );

            const merkit = await res.json();

            return {
              ...k,
              merkit: merkit,
            };
          })
        );

        setKemikaalit(kemikaalitMerkeilla);
      });
  }, []);

  const suodatetut = kemikaalit.filter((k) =>
    k.tuotenimi.toLowerCase().includes(haku.toLowerCase())
  );

  // Yhden kemikaalin poisto
  const poistaYksi = async (id) => {
    if (!window.confirm("Poistetaanko kemikaali?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/kemikaali/${id}`,
        {
          method: "DELETE",
          headers: {
            "X-User-Role": sessio?.kayttaja?.rooli || "",
          },
        }
      );

      if (!response.ok) {
        const data = await response.json();

        throw new Error(
          data.detail || "Kemikaalin poisto epäonnistui."
        );
      }

      setKemikaalit(
        kemikaalit.filter(
          (k) => k.kemikaali_id !== id
        )
      );

      setValitut(
        valitut.filter((v) => v !== id)
      );

    } catch (error) {
      alert(error.message);
    }
  };

  // Monen kemikaalin poisto
  const poistaValitut = async () => {
    if (valitut.length === 0) {
      alert("Valitse poistettavat kemikaalit");
      return;
    }

    if (!window.confirm("Poistetaanko valitut kemikaalit?")) {
      return;
    }

    try {
      await Promise.all(
        valitut.map(async (id) => {
          const response = await fetch(
            `http://127.0.0.1:8000/kemikaali/${id}`,
            {
              method: "DELETE",
              headers: {
                "X-User-Role":
                  sessio?.kayttaja?.rooli || "",
              },
            }
          );

          if (!response.ok) {
            const data = await response.json();

            throw new Error(
              data.detail ||
                "Kemikaalien poisto epäonnistui."
            );
          }
        })
      );

      setKemikaalit(
        kemikaalit.filter(
          (k) => !valitut.includes(k.kemikaali_id)
        )
      );

      setValitut([]);

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <h1>Kemikaaliluettelo</h1>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Hae kemikaalia..."
          value={haku}
          onChange={(e) => setHaku(e.target.value)}
        />

        {onkoYllapitaja && (
          <Link to="/lisaakemikaali">
            <button className="lisaa-poista-btn">
              Lisää kemikaali
            </button>
          </Link>
        )}
      </div>

      {onkoYllapitaja ? (
        <>
          <label>
            <input
              type="checkbox"
              checked={
                valitut.length === suodatetut.length &&
                suodatetut.length > 0
              }
              onChange={(e) => {
                if (e.target.checked) {
                  setValitut(
                    suodatetut.map(
                      (k) => k.kemikaali_id
                    )
                  );
                } else {
                  setValitut([]);
                }
              }}
            />
            Valitse kaikki
          </label>

          <button
            className="poista_btn"
            onClick={poistaValitut}
            disabled={valitut.length === 0}
          >
            Poista valitut ({valitut.length})
          </button>
        </>
      ) : (
        <p className="oikeus-info">
          Vieraat ja tavalliset käyttäjät voivat
          vain tarkastella kemikaaleja.
        </p>
      )}

      <div className="kemikaaliluettelo">
        {suodatetut.length === 0 && (
          <p>Ei tuloksia</p>
        )}

        {suodatetut.map((k) => (
          <Kemikaalikortti
            key={k.kemikaali_id}
            kemikaali={k}
            valitut={valitut}
            setValitut={setValitut}
            onDelete={
              onkoYllapitaja
                ? poistaYksi
                : null
            }
          />
        ))}
      </div>
    </>
  );
}

export default Kemikaaliluettelo;