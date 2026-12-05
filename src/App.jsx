import { Route, BrowserRouter, Routes } from "react-router-dom";
import PaginaP from './pages/PaginaPrincipal.jsx';
import CatalogarProduto from './pages/CatalogarProduto.jsx';
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route  path="/" element = {< PaginaP />}/>
          <Route  path="/catalogarprodutos" element = {< CatalogarProduto />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
