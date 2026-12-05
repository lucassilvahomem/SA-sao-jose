import { useState } from "react";
import { Link } from "react-router-dom";
import { salvarProduto } from "../database/Database";

function CatalogarProduto() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");

  async function cadastrarProduto(e) {
    e.preventDefault();

    if (!nome.trim() || !preco.trim() || Number(preco) <= 0) {
      alert("Preencha os campos corretamente.");
      return;
    }

    try {
      await salvarProduto({
        nome: nome.trim(),
        preco: Number(preco)
      });

      alert("Produto cadastrado com sucesso!");

      setNome("");
      setPreco("");

    } catch (erro) {
      console.error(erro);
      alert("Erro ao cadastrar produto.");
    }
  }

  return (
    <main>
      <h1>Cadastrar produto</h1>

      <Link to="/">
        Ir para a pagina principal
      </Link>

      <form onSubmit={cadastrarProduto}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <button type="submit">
          Salvar produto
        </button>
      </form>
    </main>
  );
}

export default CatalogarProduto;