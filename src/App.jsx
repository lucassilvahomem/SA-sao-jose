import { BrowserRouter, Routes, Route } from "react-router-dom";
import PaginaP from "./pages/paginaPrincipal.jsx";
import CatalogarProduto from "./pages/catalogarProduto.jsx";
import Carrinho from "./pages/Carrinho.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaP />} />
        <Route path="/catalogar" element={<CatalogarProduto />} />
        <Route path="/carrinho" element={<Carrinho />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App