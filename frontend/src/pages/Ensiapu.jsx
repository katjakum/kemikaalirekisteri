import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";

const VAIHEET = [
  {
    otsikko: "1. Varmista turvallisuus",
    teksti: [
      "Varmista ensin oma ja muiden turvallisuus. Poistu vaaralliselta alueelta ja varoita muita työntekijöitä.",
      "Jos se on turvallista, sulje vuodon lähde tai eristä alue, jotta vaara ei leviä.",
    ],
  },
  {
    otsikko: "2. Anna ensiapua",
    teksti: [
      "Jos kemikaalia on joutunut iholle tai silmiin, huuhtele runsaalla vedellä vähintään 15 minuutin ajan. Käytä hätäsuihkua tai silmänhuuhtelupistettä, jos sellainen on saatavilla.",
      "Tarkista kemikaalikohtaiset ensiapuohjeet rekisteristä tai käyttöturvatiedotteesta ja hakeudu tarvittaessa ensiapuun.",
    ],
  },
  {
    otsikko: "3. Ilmoita tapahtuneesta",
    teksti: [
      "Ilmoita kemiallisesta vaaratilanteesta välittömästi esimiehellesi ja työsuojeluvaltuutetulle.",
    ],
  },
  {
    otsikko: "4. Dokumentoi",
    teksti: [
      "Kirjaa tapahtuman ajankohta, paikka, osalliset henkilöt ja kemikaali sekä tehdyt toimenpiteet ja mahdolliset terveysvaikutukset.",
    ],
  },
  {
    otsikko: "5. Jatkotoimenpiteet",
    teksti: [
      "Altistuneiden henkilöiden tulee saada asianmukaista hoitoa ja seurantaa. Konsultoi terveydenhuollon ammattilaisia tarvittaessa.",
    ],
  },
];

export default function Ensiapu() {
  return (
    <>
      <PageHeader
        otsikko="Toiminta ensiaputilanteessa"
        kuvaus="Yleiset toimintaohjeet kemiallisessa vaaratilanteessa."
      />

      <div className="emergency-banner">
        <Icon name="phone" size={28} />
        <div>
          <strong>Hätätilanteessa soita 112</strong>
          <span>Myrkytystietokeskus (24/7): <a href="tel:0800147111">0800 147 111</a></span>
        </div>
      </div>

      <div className="steps">
        {VAIHEET.map((v) => (
          <section key={v.otsikko} className="card step">
            <h2>{v.otsikko}</h2>
            {v.teksti.map((t) => <p key={t}>{t}</p>)}
          </section>
        ))}
      </div>
    </>
  );
}
