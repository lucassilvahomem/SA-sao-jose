import { useState, useEffect } from "react";
import { salvarProduto, buscarProdutos } from "../database/Database.jsx";

function CatalogarProduto() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [produtos, setProdutos] = useState([]);

  // Carregar produtos salvos no banco
  useEffect(() => {
    async function carregarProdutos() {
      try {
        const dados = await buscarProdutos();
        setProdutos(dados);
      } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
      }
    }

    carregarProdutos();
  }, []);

  // Cadastrar produto
  async function cadastrarProduto(e) {
    e.preventDefault();

    if (!nome.trim() || !preco.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    try {
      const novoProduto = {
        nome,
        preco
      };

      await salvarProduto(novoProduto);

      // Atualizar a lista após salvar
      const dados = await buscarProdutos();
      setProdutos(dados);

      setNome("");
      setPreco("");

      alert("Produto cadastrado com sucesso!");
    } catch (erro) {
      console.error(erro);
      alert("Não foi possível cadastrar o produto.");
    }
  }

  return (
    <main>
      <h1>Cadastrar produto</h1>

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
          required
        />

        <button type="submit">
          Cadastrar
        </button>
      </form>

      <h2>Produtos cadastrados</h2>

      {produtos.map((produto) => (
        <div key={produto.id}>
          <h3>{produto.nome}</h3>
          <p>Preço: R$ {produto.preco}</p>
        </div>
      ))}
    </main>
  );
}

export default CatalogarProduto;