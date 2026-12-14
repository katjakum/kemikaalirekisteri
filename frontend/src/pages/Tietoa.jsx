import kemikaali from "/assets/kemikaali.svg";

function Tietoa() {
  return (
    <>
      <h1>Tietoa sovelluksesta</h1>

      <div className="ohje-sivu">
        <h2>Sovelluksen tarkoitus</h2>

        <p>
          Kemikaalirekisteri on sovellus, jonka tarkoituksena on
          helpottaa työpaikalla käytettävien kemikaalien hallintaa
          ja turvallista käyttöä.
        </p>

        <p>
          Rekisteriin kootaan keskeiset tiedot kemikaaleista,
          kuten käyttötarkoitus, ainesosat, säilytys sekä
          ensiapuohjeet.
        </p>

        <p>
          Sovelluksen avulla kemikaalien kanssa tekemisissä oleva
          löytää nopeasti tarvittavat tiedot esimerkiksi
          kemikaalin joutuessa silmiin.
        </p>

        <h2>Turvallisuus ja käyttö</h2>

        <p>
          Kemikaalien käsittelyyn liittyy aina riskejä, minkä vuoksi
          oikeanlaisten toimintatapojen hallitseminen on tärkeää.
        </p>

        <p>
          Tämä sovellus tarjoaa keskeiset turvallisuustiedot
          käyttäjille helposti.
        </p>

        <p>
          Käyttäjien vastuulla on noudattaa annettuja ohjeita ja
          käyttää tarvittavia suojavarusteita kemikaaleja
          käsiteltäessä.
        </p>

        <h2>Sovelluksen käyttö</h2>

        <p>
          Sovelluksen etusivulla voidaan tarkastella kemikaalin
          ensiapuohjeita.
        </p>

        <p>
          Kemikaaliluettelosta löytyvät kaikki rekisteriin
          tallennetut kemikaalit.
        </p>

        <p>
          Valitsemalla kemikaalin käyttäjä pääsee tarkastelemaan
          sen yksityiskohtaisia tietoja ja ohjeita.
        </p>

        <h2>Sovelluksesta yleisesti</h2>

        <p>
          Sovellus on toteutettu projektityönä osana kurssia.
        </p>

        <img
          src={kemikaali}
          alt="kemikaali"
          className="hero-image"
        />
      </div>
    </>
  );
}

export default Tietoa;