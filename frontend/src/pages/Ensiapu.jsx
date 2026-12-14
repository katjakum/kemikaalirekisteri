import React from "react";
import { Link } from "react-router-dom";

function Ensiapu() {
  return (
    <>
    <h1>Toiminta ensiaputilanteessa</h1>
    <div className="ohje-sivu">
      <h2>Välitön toiminta vaaratilanteessa</h2>
      <p>
        Ensimmäinen askel kemiallisen vaaran sattuessa on varmistaa oma ja muiden
        turvallisuus. Poistu välittömästi vaaralliselta alueelta ja varoita muita
        työntekijöitä. Jos mahdollista, sulje kemikaalivuotojen lähde tai eristä
        alue estääksesi vaaran leviämisen.
      </p>
      <p>
        Jos kemikaali on päässyt iholle tai silmiin, huuhtele runsaalla vedellä
        vähintään 15 minuutin ajan. Käytä hätäsuihkua tai silmänhuuhtelupistettä,
        jos sellainen on saatavilla. Hakeudu välittömästi ensiapuun ja ilmoita
        tapahtuneesta esimiehelle ja työsuojeluvaltuutetulle.
      </p>

      <h2>Ilmoittaminen ja dokumentointi</h2>
      <p>
        Ilmoita kemiallisesta vaaratilanteesta välittömästi esimiehellesi ja
        työsuojeluvaltuutetulle. On tärkeää, että kaikki vaaratilanteet
        dokumentoidaan asianmukaisesti.
      </p>
      <p>
        Dokumentointiin tulisi sisällyttää tiedot tapahtuman ajankohdasta,
        paikasta, osallisista henkilöistä ja kemikaalista sekä tehdyt toimenpiteet
        ja mahdolliset terveysvaikutukset.
      </p>

      <h2>Ensiapu ja jatkotoimenpiteet</h2>
      <p>
        Ensiapu on olennainen osa kemiallisen vaaran hallintaa. Työpaikalla tulisi
        olla selkeät ohjeet ensiavun antamisesta kemiallisten vaaratilanteiden
        varalta.
      </p>
      <p>
        Jatkotoimenpiteisiin kuuluu terveydenhuollon ammattilaisten konsultointi
        ja mahdollinen sairaalahoito. On tärkeää, että altistuneet henkilöt saavat
        asianmukaista hoitoa ja seurantaa.
      </p>

      <Link to="/">
        <button className="takaisin-btn">
          ← Takaisin etusivulle
        </button>
      </Link>
    </div>
    </>
  );
}

export default Ensiapu;