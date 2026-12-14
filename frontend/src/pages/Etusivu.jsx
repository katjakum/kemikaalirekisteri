import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import Pictograms from "../components/Pictograms";

const laske = (kemikaalit, koodi) =>
  kemikaalit.filter((k) => k.merkit?.some((m) => m.symboli_koodi === koodi)).length;

export default function Etusivu() {
  const [kemikaalit, setKemikaalit] = useState([]);
  const [haku, setHaku] = useState("");
  const [tila, setTila] = useState("ladataan");
  const [virhe, setVirhe] = useState("");

  useEffect(() => {
    api.haeKemikaalit()
      .then((data) => { setKemikaalit(data); setTila("valmis"); })
      .catch((err) => { setVirhe(err.message); setTila("virhe"); });
  }, []);

  const suodatetut = useMemo(() => {
    const h = haku.trim().toLowerCase();
    if (!h) return kemikaalit;
    return kemikaalit.filter(
      (k) => k.tuotenimi.toLowerCase().includes(h) || (k.ainesosa || "").toLowerCase().includes(h)
    );
  }, [haku, kemikaalit]);

  return (
    <>
      <PageHeader
        otsikko="Kemikaalirekisteri"
        kuvaus="Löydä kemikaalin ensiapuohjeet, varoitusmerkit ja turvallisuustiedot nopeasti."
      />

      <div className="stats">
        <div className="stat"><span className="stat-value">{kemikaalit.length}</span><span className="stat-label">Kemikaalia rekisterissä</span></div>
        <div className="stat"><span className="stat-value">{laske(kemikaalit, "GHS05")}</span><span className="stat-label">Syövyttävää</span></div>
        <div className="stat"><span className="stat-value">{laske(kemikaalit, "GHS02")}</span><span className="stat-label">Syttyvää</span></div>
        <div className="stat"><span className="stat-value">{laske(kemikaalit, "GHS08")}</span><span className="stat-label">Vakava terveysvaara</span></div>
      </div>

      <div className="search search-lg">
        <Icon name="search" />
        <input
          type="search"
          placeholder="Hae kemikaalia nimellä tai ainesosalla…"
          value={haku}
          onChange={(e) => setHaku(e.target.value)}
          aria-label="Hae kemikaalia"
          autoFocus
        />
      </div>

      {tila === "ladataan" && <p className="muted">Ladataan kemikaaleja…</p>}
      {tila === "virhe" && <div className="alert alert-error">{virhe}</div>}
      {tila === "valmis" && suodatetut.length === 0 && (
        <div className="empty">Hakusanalla ”{haku}” ei löytynyt kemikaaleja.</div>
      )}

      <div className="chem-grid">
        {suodatetut.map((k) => (
          <Link key={k.kemikaali_id} to={`/kemikaali/${k.kemikaali_id}`} className="chem-card">
            <div className="chem-card-body">
              <h3>{k.tuotenimi}</h3>
              <p className="muted">{k.kayttotarkoitus || k.ainesosa || " "}</p>
            </div>
            <div className="chem-card-footer">
              <Pictograms merkit={k.merkit} />
              <span className="chem-card-link">Ensiapuohjeet <Icon name="chevronRight" size={16} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
