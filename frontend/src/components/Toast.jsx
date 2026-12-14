import { useCallback, useState } from "react";
import Icon from "./Icon";
import { ToastContext } from "./toastContext";

export function ToastProvider({ children }) {
  const [viestit, setViestit] = useState([]);

  const nayta = useCallback((teksti, tyyppi = "success") => {
    const id = crypto.randomUUID();
    setViestit((v) => [...v, { id, teksti, tyyppi }]);
    setTimeout(() => setViestit((v) => v.filter((x) => x.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={nayta}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {viestit.map((v) => (
          <div key={v.id} className={`toast toast-${v.tyyppi}`}>
            <Icon name={v.tyyppi === "error" ? "alert" : "info"} />
            {v.teksti}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
