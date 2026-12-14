import PageHeader from "../components/PageHeader";

export default function Tietoa() {
  return (
    <>
      <PageHeader otsikko="Tietoa sovelluksesta" />

      <div className="prose-grid">
        <section className="card prose">
          <h2>Sovelluksen tarkoitus</h2>
          <p>
            Kemikaalirekisteri helpottaa työpaikalla käytettävien kemikaalien hallintaa ja turvallista
            käyttöä. Rekisteriin kootaan kemikaalien keskeiset tiedot, kuten ainesosat, käyttötarkoitus,
            säilytys, CLP-luokitus, varoitusmerkit ja ensiapuohjeet.
          </p>
          <p>
            Tavoitteena on, että kemikaalien kanssa työskentelevä löytää tarvittavat tiedot nopeasti,
            esimerkiksi kun kemikaalia on joutunut silmiin.
          </p>

          <h2>Käyttö</h2>
          <ul>
            <li><strong>Etusivulla</strong> voit hakea kemikaalia ja avata sen ensiapuohjeet.</li>
            <li><strong>Kemikaaliluettelossa</strong> näet kaikki kemikaalit ja voit lisätä, muokata ja poistaa niitä.</li>
            <li><strong>Kemikaalin sivulla</strong> näet kaikki tiedot ja varoitusmerkit.</li>
          </ul>

          <h2>Turvallisuus</h2>
          <p>
            Sovelluksen tiedot eivät korvaa kemikaalin toimittajan käyttöturvatiedotetta. Käyttäjien
            vastuulla on noudattaa ohjeita ja käyttää tarvittavia suojavarusteita.
          </p>
        </section>

        <aside className="card prose">
          <h2>Tekninen toteutus</h2>
          <dl className="tech-list">
            <dt>Frontend</dt><dd>React, React Router, Vite</dd>
            <dt>Backend</dt><dd>Python, FastAPI, Pydantic</dd>
            <dt>Tietokanta</dt><dd>MySQL</dd>
            <dt>Rajapinta</dt><dd>REST, dokumentaatio osoitteessa <code>/docs</code></dd>
          </dl>
          <p className="muted">
            Sovellus on toteutettu alun perin Ohjelmistotuotanto II -kurssin projektityönä
            kuusihenkisessä tiimissä.
          </p>
        </aside>
      </div>
    </>
  );
}
