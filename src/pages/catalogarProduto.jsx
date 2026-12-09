import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cadastrarNovoProduto, listarProdutos, atualizarProduto, removerProduto} from "../componentes/produtoService";
import { buscarImagemProduto } from "../componentes/imageService";

function CatalogarProduto() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [idEditando, setIdEditando] = useState(null);

  // Carregar produtos
  useEffect(() => {
    async function carregarProdutos() {
      try {
        const dados = await listarProdutos();
        setProdutos(dados);
      } catch (erro) {
        console.error("Erro ao buscar produtos:", erro);
      }
    }

    carregarProdutos();
  }, []);

  // Cadastrar ou editar produto
  async function cadastrarProduto(e) {
    e.preventDefault();

    if (!nome.trim() || !preco.trim() || Number(preco) <= 0) {
      alert("Preencha os campos corretamente.");
      return;
    }

    try {
      // Buscar imagem na API
      const imagem = await buscarImagemProduto(nome.trim());

      const produto = {
        nome: nome.trim(),
        preco: Number(preco),
        imagem: imagem
      };

      if (idEditando !== null) {
        // Editar produto
        const produtoAtualizado = {
          ...produto,
          id: idEditando
        };

        await atualizarProduto(produtoAtualizado);

        setProdutos((anteriores) =>
          anteriores.map((p) =>
            p.id === idEditando ? produtoAtualizado : p
          )
        );

        alert("Produto atualizado com sucesso!");

        setIdEditando(null);

      } else {
        // Cadastrar produto
        const novoId = await cadastrarNovoProduto(produto);

        setProdutos((anteriores) => [
          ...anteriores,
          { ...produto, id: novoId }
        ]);

        alert("Produto cadastrado com sucesso!");
      }

      setNome("");
      setPreco("");

    } catch (erro) {
      console.error("Erro ao salvar produto:", erro);
      alert("Erro ao salvar produto.");
    }
  }

  // Selecionar produto para edição
  function iniciarEdicao(produto) {
    setIdEditando(produto.id);
    setNome(produto.nome);
    setPreco(String(produto.preco));

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Cancelar edição
  function cancelarEdicao() {
    setIdEditando(null);
    setNome("");
    setPreco("");
  }

  // Excluir produto
  async function excluirProduto(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este produto?"
    );

    if (!confirmar) return;

    try {
      await removerProduto(id);

      setProdutos((anteriores) =>
        anteriores.filter((p) => p.id !== id)
      );

      if (idEditando === id) {
        cancelarEdicao();
      }

      alert("Produto excluído com sucesso!");

    } catch (erro) {
      console.error("Erro ao excluir produto:", erro);
      alert("Erro ao excluir produto.");
    }
  }

  return (
    <main>
      <h1>Catalogar produtos</h1>

      <Link to="/">
        Ir para a página principal
      </Link>

      <h2>
        {idEditando !== null
          ? "Editar produto"
          : "Cadastrar novo produto"}
      </h2>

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
          {idEditando !== null
            ? "Salvar alterações"
            : "Cadastrar produto"}
        </button>

        {idEditando !== null && (
          <button
            type="button"
            onClick={cancelarEdicao}
          >
            Cancelar edição
          </button>
        )}
      </form>

      <h2>Gerenciar produtos cadastrados</h2>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        produtos.map((produto) => (
          <div key={produto.id}>
            <h3>{produto.nome}</h3>

            <img
              src={
                produto.imagem ||
                "https://placehold.co/400x300?text=Sem+imagem"
              }
              alt={produto.nome}
              width="200"
              loading="lazy"
            />

            <p>
              Preço: R$ {Number(produto.preco).toFixed(2)}
            </p>

            <button
              type="button"
              onClick={() => iniciarEdicao(produto)}
            >
              Editar
            </button>

            <button
              type="button"
              onClick={() => excluirProduto(produto.id)}
            >
              Excluir
            </button>

          </div>
        ))
      )}
    </main>
  );
}

export default CatalogarProduto;
