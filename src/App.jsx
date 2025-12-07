import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import AlunosPage from "./pages/AlunosPage";
import CursosPage from "./pages/CursosPage";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />
        <main style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<AlunosPage />} />
            <Route path="/alunos" element={<AlunosPage />} />
            <Route path="/cursos" element={<CursosPage />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </BrowserRouter>
  );
}
