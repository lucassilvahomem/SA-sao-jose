import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listarCarrinho, excluirDoCarrinho, finalizarCompra } from "../componentes/carrinhoService";

function Carrinho() {
  const [carrinho, setCarrinho] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState("");

  // Carregar produtos do carrinho
  useEffect(() => {
    async function carregarDados() {
      try {
        const dados = await listarCarrinho();
        setCarrinho(dados);
      } catch (erro) {
        console.error("Erro ao carregar dados:", erro);
        setMensagem("Não foi possível carregar o carrinho.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  // Remover produto do carrinho
  async function removerProduto(id) {
    try {
      await excluirDoCarrinho(id);

      const dados = await listarCarrinho();
      setCarrinho(dados);

      setMensagem("Produto removido do carrinho!");
    } catch (erro) {
      console.error("Erro ao remover produto:", erro);
      setMensagem("Erro ao remover produto.");
    }
  }

  // Calcular valor total
  const valorTotal = carrinho.reduce(
    (total, produto) =>
      total +
      Number(produto.preco) *
      Number(produto.quantidade || 1),
    0
  );

  // Finalizar compra
  async function comprar() {
    if (carrinho.length === 0) {
      setMensagem("Seu carrinho está vazio!");
      return;
    }

    try {
      await finalizarCompra();

      setCarrinho([]);
      setMensagem("Compra realizada com sucesso!");
    } catch (erro) {
      console.error("Erro ao finalizar compra:", erro);
      setMensagem("Não foi possível finalizar a compra.");
    }
  }

  return (
    <section className="pagina-carrinho">
      <Link to="/">
        <button type="button">
          Voltar para as compras
        </button>
      </Link>

      <h2>Meu carrinho</h2>

      {carregando ? (
        <p>Carregando carrinho...</p>
      ) : carrinho.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        carrinho.map((produto) => (
          <div className="produto-card" key={produto.id}>
            <h3>{produto.nome}</h3>

            <img
              src={
                produto.imagem ||
                "https://placehold.co/400x300?text=Sem+imagem"
              }
              alt={produto.nome}
              width="120"
            />

            <p>
              Preço unitário: R$ {Number(produto.preco).toFixed(2)}
            </p>

            <p>
              Quantidade: {Number(produto.quantidade || 1)}
            </p>

            <p>
              Subtotal: R${" "}
              {(
                Number(produto.preco) *
                Number(produto.quantidade || 1)
              ).toFixed(2)}
            </p>

            <button
              type="button"
              onClick={() => removerProduto(produto.id)}
            >
              Remover
            </button>

          </div>
        ))
      )}

      <h3>
        Valor total: R$ {valorTotal.toFixed(2)}
      </h3>

      <button
        type="button"
        onClick={comprar}
        disabled={carregando || carrinho.length === 0}
      >
        Finalizar compra
      </button>

      {mensagem && (
        <p role="status">{mensagem}</p>
      )}
    </section>
  );
}

export default Carrinho;