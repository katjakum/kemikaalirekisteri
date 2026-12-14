import { NavLink, Outlet } from "react-router-dom";
import Icon from "./Icon";

const LINKIT = [
  { to: "/", nimi: "Etusivu", ikoni: "home", end: true },
  { to: "/kemikaalit", nimi: "Kemikaaliluettelo", ikoni: "list" },
  { to: "/ensiapu", nimi: "Toiminta ensiaputilanteessa", ikoni: "firstAid" },
  { to: "/tietoa", nimi: "Tietoa sovelluksesta", ikoni: "info" },
];

export default function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-logo"><Icon name="flask" size={22} /></span>
          <span className="brand-name">Kemikaalirekisteri</span>
        </div>

        <nav className="nav" aria-label="Päävalikko">
          {LINKIT.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
              <Icon name={l.ikoni} />
              <span>{l.nimi}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-emergency">
          <p className="sidebar-emergency-label">Hätätilanteessa</p>
          <a href="tel:112" className="sidebar-emergency-number"><Icon name="phone" size={16} /> 112</a>
          <p className="sidebar-emergency-small">Myrkytystietokeskus<br /><a href="tel:0800147111">0800 147 111</a></p>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
