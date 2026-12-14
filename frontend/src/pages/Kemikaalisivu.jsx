import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import ConfirmDialog from "../components/ConfirmDialog";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import Pictograms from "../components/Pictograms";
import { useToast } from "../components/toastContext";

const TIEDOT = [
  ["ainesosa", "Ainesosa"],
  ["kayttotarkoitus", "Käyttötarkoitus"],
  ["clp_luokitus", "CLP-luokitus"],
  ["sailytys", "Säilytys"],
  ["ufi", "UFI-koodi"],
  ["kayttoturvatiedote", "Käyttöturvatiedote"],
  ["ktt_versio", "KTT:n versiopäivä"],
];

const muotoile = (avain, arvo) => {
  if (!arvo) return <span className="muted">–</span>;
  if (avain === "ktt_versio") return new Date(arvo).toLocaleDateString("fi-FI");
  return arvo;
};

export default function Kemikaalisivu() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [kemikaali, setKemikaali] = useState(null);
  const [virhe, setVirhe] = useState("");
  const [vahvistaPoisto, setVahvistaPoisto] = useState(false);

  useEffect(() => {
    api.haeKemikaali(id).then(setKemikaali).catch((err) => setVirhe(err.message));
  }, [id]);

  const poista = async () => {
    setVahvistaPoisto(false);
    try {
      await api.poistaKemikaali(id);
      toast("Kemikaali poistettu.");
      navigate("/kemikaalit");
    } catch (err) {
      toast(err.message, "error");
    }
  };

  const takaisin = (
    <Link to="/kemikaalit" className="back-link"><Icon name="arrowLeft" size={16} /> Kemikaaliluettelo</Link>
  );

  if (virhe) {
    return (
      <>
        <PageHeader otsikko="Kemikaalia ei löytynyt" ylateksti={takaisin} />
        <div className="alert alert-error">{virhe}</div>
      </>
    );
  }
  if (!kemikaali) return <p className="muted">Ladataan…</p>;

  return (
    <>
      <PageHeader otsikko={kemikaali.tuotenimi} kuvaus={kemikaali.ainesosa} ylateksti={takaisin}>
        <Link to={`/kemikaali/${id}/muokkaa`} className="btn btn-secondary"><Icon name="edit" /> Muokkaa</Link>
        <button className="btn btn-danger-outline" onClick={() => setVahvistaPoisto(true)}><Icon name="trash" /> Poista</button>
      </PageHeader>

      <div className="detail-layout">
        <div className="detail-main">
          <section className="first-aid">
            <h2><Icon name="firstAid" size={20} /> Ensiapuohjeet</h2>
            <p>{kemikaali.ensiaputoimeet || "Ensiapuohjeita ei ole kirjattu. Katso käyttöturvatiedote."}</p>
            <p className="first-aid-emergency">
              Hätätilanteessa soita <a href="tel:112">112</a>. Myrkytystietokeskus: <a href="tel:0800147111">0800 147 111</a>
            </p>
          </section>

          <section className="card">
            <h2 className="card-title">Kemikaalin tiedot</h2>
            <dl className="details">
              {TIEDOT.map(([avain, otsikko]) => (
                <div key={avain} className="details-row">
                  <dt>{otsikko}</dt>
                  <dd>{muotoile(avain, kemikaali[avain])}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="card detail-side">
          <h2 className="card-title">Varoitusmerkit</h2>
          {kemikaali.merkit.length ? (
            <Pictograms merkit={kemikaali.merkit} koko="lg" />
          ) : (
            <p className="muted">Ei varoitusmerkkejä.</p>
          )}
        </aside>
      </div>

      <ConfirmDialog
        avoinna={vahvistaPoisto}
        otsikko="Poistetaanko kemikaali?"
        teksti={`”${kemikaali.tuotenimi}” ja sen varoitusmerkkitiedot poistetaan pysyvästi.`}
        onVahvista={poista}
        onPeruuta={() => setVahvistaPoisto(false)}
      />
    </>
  );
}
