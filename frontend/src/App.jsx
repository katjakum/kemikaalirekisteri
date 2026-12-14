import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { ToastProvider } from "./components/Toast";
import EiLoytynyt from "./pages/EiLoytynyt";
import Ensiapu from "./pages/Ensiapu";
import Etusivu from "./pages/Etusivu";
import Kemikaaliluettelo from "./pages/Kemikaaliluettelo";
import Kemikaalisivu from "./pages/Kemikaalisivu";
import LisaaKemikaali from "./pages/LisaaKemikaali";
import MuokkaaKemikaali from "./pages/MuokkaaKemikaali";
import Tietoa from "./pages/Tietoa";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Etusivu />} />
            <Route path="kemikaalit" element={<Kemikaaliluettelo />} />
            <Route path="kemikaalit/uusi" element={<LisaaKemikaali />} />
            <Route path="kemikaali/:id" element={<Kemikaalisivu />} />
            <Route path="kemikaali/:id/muokkaa" element={<MuokkaaKemikaali />} />
            <Route path="ensiapu" element={<Ensiapu />} />
            <Route path="tietoa" element={<Tietoa />} />
            <Route path="*" element={<EiLoytynyt />} />
          </Route>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}
