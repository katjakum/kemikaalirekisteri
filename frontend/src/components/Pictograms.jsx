import { GHS } from "../ghs";

export default function Pictograms({ merkit = [], koko = "sm" }) {
  if (!merkit.length) {
    return koko === "sm" ? <span className="muted">–</span> : null;
  }
  return (
    <div className={`pictograms pictograms-${koko}`}>
      {merkit.map((m) => {
        const tieto = GHS[m.symboli_koodi];
        if (!tieto) return null;
        const nimi = m.selite || tieto.nimi;
        return (
          <figure key={m.symboli_koodi} className="pictogram" title={`${m.symboli_koodi} – ${nimi}`}>
            <img src={tieto.kuva} alt={nimi} />
            {koko === "lg" && <figcaption>{nimi}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}
