import { useEffect, useRef } from "react";

export default function ConfirmDialog({ avoinna, otsikko, teksti, vahvistus = "Poista", onVahvista, onPeruuta }) {
  const peruutaRef = useRef(null);

  useEffect(() => {
    if (!avoinna) return;
    peruutaRef.current?.focus();
    const nappain = (e) => e.key === "Escape" && onPeruuta();
    window.addEventListener("keydown", nappain);
    return () => window.removeEventListener("keydown", nappain);
  }, [avoinna, onPeruuta]);

  if (!avoinna) return null;

  return (
    <div className="modal-backdrop" onClick={onPeruuta}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-otsikko" onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-otsikko">{otsikko}</h2>
        <p>{teksti}</p>
        <div className="modal-actions">
          <button ref={peruutaRef} className="btn btn-secondary" onClick={onPeruuta}>Peruuta</button>
          <button className="btn btn-danger" onClick={onVahvista}>{vahvistus}</button>
        </div>
      </div>
    </div>
  );
}
