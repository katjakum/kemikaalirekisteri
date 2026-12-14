import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function EiLoytynyt() {
  return (
    <>
      <PageHeader otsikko="Sivua ei löytynyt" kuvaus="Etsimääsi sivua ei ole olemassa." />
      <Link to="/" className="btn btn-primary">Etusivulle</Link>
    </>
  );
}
