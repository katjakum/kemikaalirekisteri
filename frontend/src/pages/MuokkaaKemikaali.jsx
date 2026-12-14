import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import Icon from "../components/Icon";
import KemikaaliLomake from "../components/KemikaaliLomake";
import PageHeader from "../components/PageHeader";
import { useToast } from "../components/toastContext";

export default function MuokkaaKemikaali() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [kemikaali, setKemikaali] = useState(null);
  const [virhe, setVirhe] = useState("");

  useEffect(() => {
    api.haeKemikaali(id).then(setKemikaali).catch((err) => setVirhe(err.message));
  }, [id]);

  const tallenna = async (tiedot) => {
    await api.muokkaaKemikaali(id, tiedot);
    toast("Muutokset tallennettu.");
    navigate(`/kemikaali/${id}`);
  };

  return (
    <>
      <PageHeader
        otsikko={kemikaali ? `Muokkaa: ${kemikaali.tuotenimi}` : "Muokkaa kemikaalia"}
        ylateksti={<Link to={`/kemikaali/${id}`} className="back-link"><Icon name="arrowLeft" size={16} /> Takaisin kemikaaliin</Link>}
      />
      {virhe && <div className="alert alert-error">{virhe}</div>}
      {kemikaali && (
        <KemikaaliLomake
          alkuarvot={kemikaali}
          onTallenna={tallenna}
          tallennusteksti="Tallenna muutokset"
          peruutaLinkki={`/kemikaali/${id}`}
        />
      )}
    </>
  );
}
