import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import Icon from "../components/Icon";
import KemikaaliLomake from "../components/KemikaaliLomake";
import PageHeader from "../components/PageHeader";
import { useToast } from "../components/toastContext";

export default function LisaaKemikaali() {
  const navigate = useNavigate();
  const toast = useToast();

  const tallenna = async (tiedot) => {
    const uusi = await api.lisaaKemikaali(tiedot);
    toast(`${uusi.tuotenimi} lisätty rekisteriin.`);
    navigate(`/kemikaali/${uusi.kemikaali_id}`);
  };

  return (
    <>
      <PageHeader
        otsikko="Lisää kemikaali"
        kuvaus="Kirjaa kemikaalin tiedot käyttöturvatiedotteen pohjalta."
        ylateksti={<Link to="/kemikaalit" className="back-link"><Icon name="arrowLeft" size={16} /> Kemikaaliluettelo</Link>}
      />
      <KemikaaliLomake onTallenna={tallenna} tallennusteksti="Lisää kemikaali" peruutaLinkki="/kemikaalit" />
    </>
  );
}
