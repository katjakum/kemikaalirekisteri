const API_URL = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

async function pyynto(polku, asetukset = {}) {
  let vastaus;
  try {
    vastaus = await fetch(`${API_URL}${polku}`, {
      headers: { "Content-Type": "application/json" },
      ...asetukset,
    });
  } catch {
    throw new Error("Palvelimeen ei saatu yhteyttä. Tarkista, että backend on käynnissä.");
  }

  const data = await vastaus.json().catch(() => null);

  if (!vastaus.ok) {
    const detail = data?.detail;
    const viesti = Array.isArray(detail)
      ? "Tarkista lomakkeen tiedot."
      : detail || `Pyyntö epäonnistui (${vastaus.status}).`;
    throw new Error(viesti);
  }
  return data;
}

export const api = {
  haeKemikaalit: () => pyynto("/kemikaali/"),
  haeKemikaali: (id) => pyynto(`/kemikaali/${id}`),
  lisaaKemikaali: (tiedot) =>
    pyynto("/kemikaali/", { method: "POST", body: JSON.stringify(tiedot) }),
  muokkaaKemikaali: (id, tiedot) =>
    pyynto(`/kemikaali/${id}`, { method: "PUT", body: JSON.stringify(tiedot) }),
  poistaKemikaali: (id) => pyynto(`/kemikaali/${id}`, { method: "DELETE" }),
};
