import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import ConfirmDialog from "../components/ConfirmDialog";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import Pictograms from "../components/Pictograms";
import { useToast } from "../components/toastContext";

export default function Kemikaaliluettelo() {
  const [kemikaalit, setKemikaalit] = useState([]);
  const [haku, setHaku] = useState("");
  const [valitut, setValitut] = useState([]);
  const [poistettavat, setPoistettavat] = useState(null);
  const [tila, setTila] = useState("ladataan");
  const [virhe, setVirhe] = useState("");
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    api.haeKemikaalit()
      .then((data) => { setKemikaalit(data); setTila("valmis"); })
      .catch((err) => { setVirhe(err.message); setTila("virhe"); });
  }, []);

  const suodatetut = useMemo(() => {
    const h = haku.trim().toLowerCase();
    return kemikaalit.filter(
      (k) => k.tuotenimi.toLowerCase().includes(h) || (k.ainesosa || "").toLowerCase().includes(h)
    );
  }, [haku, kemikaalit]);

  const kaikkiValittu = suodatetut.length > 0 && suodatetut.every((k) => valitut.includes(k.kemikaali_id));

  const vaihdaValinta = (id) =>
    setValitut((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  const vaihdaKaikki = () =>
    setValitut(kaikkiValittu ? [] : suodatetut.map((k) => k.kemikaali_id));

  const poista = async () => {
    const idt = poistettavat;
    setPoistettavat(null);
    const tulokset = await Promise.allSettled(idt.map((id) => api.poistaKemikaali(id)));
    const onnistuneet = idt.filter((_, i) => tulokset[i].status === "fulfilled");

    setKemikaalit((k) => k.filter((x) => !onnistuneet.includes(x.kemikaali_id)));
    setValitut((v) => v.filter((x) => !onnistuneet.includes(x)));

    if (onnistuneet.length === idt.length) {
      toast(onnistuneet.length === 1 ? "Kemikaali poistettu." : `${onnistuneet.length} kemikaalia poistettu.`);
    } else {
      toast("Osa kemikaaleista jäi poistamatta.", "error");
    }
  };

  const poistettavanNimi =
    poistettavat?.length === 1
      ? kemikaalit.find((k) => k.kemikaali_id === poistettavat[0])?.tuotenimi
      : null;

  return (
    <>
      <PageHeader otsikko="Kemikaaliluettelo" kuvaus="Kaikki rekisteriin tallennetut kemikaalit.">
        <Link to="/kemikaalit/uusi" className="btn btn-primary"><Icon name="plus" /> Lisää kemikaali</Link>
      </PageHeader>

      <div className="card table-card">
        <div className="toolbar">
          <div className="search">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Hae nimellä tai ainesosalla…"
              value={haku}
              onChange={(e) => setHaku(e.target.value)}
              aria-label="Hae kemikaalia"
            />
          </div>
          <div className="toolbar-right">
            {valitut.length > 0 ? (
              <button className="btn btn-danger-outline" onClick={() => setPoistettavat(valitut)}>
                <Icon name="trash" /> Poista valitut ({valitut.length})
              </button>
            ) : (
              <span className="muted">{suodatetut.length} / {kemikaalit.length} kemikaalia</span>
            )}
          </div>
        </div>

        {tila === "virhe" && <div className="alert alert-error m-4">{virhe}</div>}

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th className="col-check">
                  <input type="checkbox" checked={kaikkiValittu} onChange={vaihdaKaikki} aria-label="Valitse kaikki" />
                </th>
                <th>Tuotenimi</th>
                <th className="hide-sm">Ainesosa</th>
                <th className="hide-md">CLP-luokitus</th>
                <th>Varoitusmerkit</th>
                <th className="col-actions"><span className="sr-only">Toiminnot</span></th>
              </tr>
            </thead>
            <tbody>
              {tila === "ladataan" && (
                <tr><td colSpan={6} className="table-empty">Ladataan…</td></tr>
              )}
              {tila === "valmis" && suodatetut.length === 0 && (
                <tr><td colSpan={6} className="table-empty">Ei hakua vastaavia kemikaaleja.</td></tr>
              )}
              {suodatetut.map((k) => (
                <tr
                  key={k.kemikaali_id}
                  className={valitut.includes(k.kemikaali_id) ? "selected" : ""}
                  onClick={() => navigate(`/kemikaali/${k.kemikaali_id}`)}
                >
                  <td className="col-check" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={valitut.includes(k.kemikaali_id)}
                      onChange={() => vaihdaValinta(k.kemikaali_id)}
                      aria-label={`Valitse ${k.tuotenimi}`}
                    />
                  </td>
                  <td className="cell-strong">{k.tuotenimi}</td>
                  <td className="hide-sm muted">{k.ainesosa || "–"}</td>
                  <td className="hide-md muted"><div className="cell-clamp">{k.clp_luokitus || "–"}</div></td>
                  <td><Pictograms merkit={k.merkit} /></td>
                  <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                    <Link to={`/kemikaali/${k.kemikaali_id}/muokkaa`} className="icon-btn" title="Muokkaa" aria-label={`Muokkaa: ${k.tuotenimi}`}>
                      <Icon name="edit" />
                    </Link>
                    <button className="icon-btn icon-btn-danger" title="Poista" aria-label={`Poista: ${k.tuotenimi}`} onClick={() => setPoistettavat([k.kemikaali_id])}>
                      <Icon name="trash" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        avoinna={Boolean(poistettavat)}
        otsikko={poistettavanNimi ? "Poistetaanko kemikaali?" : `Poistetaanko ${poistettavat?.length} kemikaalia?`}
        teksti={
          poistettavanNimi
            ? `”${poistettavanNimi}” ja sen varoitusmerkkitiedot poistetaan pysyvästi.`
            : "Valitut kemikaalit ja niiden varoitusmerkkitiedot poistetaan pysyvästi."
        }
        onVahvista={poista}
        onPeruuta={() => setPoistettavat(null)}
      />
    </>
  );
}
