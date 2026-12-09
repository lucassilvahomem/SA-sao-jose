import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { listarProdutos } from "../componentes/produtoService";
import { adicionarAoCarrinho } from "../componentes/carrinhoService";

function PaginaP() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState("");

  // Carregar produtos
  useEffect(() => {
    async function carregarDados() {
      try {
        const dadosProdutos = await listarProdutos();
        setProdutos(dadosProdutos);
      } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        setMensagem("Não foi possível carregar os produtos.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  // Adicionar produto ao carrinho
  async function adicionarProduto(produto) {
    try {
      await adicionarAoCarrinho(produto);
      setMensagem(`${produto.nome} adicionado ao carrinho!`);
    } catch (erro) {
      console.error("Erro ao adicionar produto:", erro);
      setMensagem("Não foi possível adicionar o produto.");
    }
  }

  return (
    <main className="pagina-principal">
      <h1>Mercado pago</h1>

    <div className="botoes-navegacao">
      <Link to="/catalogar">
       <button type="button" >
        Cadastrar novo produto
       </button>
      </Link>

      <Link to="/carrinho">
       <button type="button" className="botao-carrinho">
        <img src="carrinho.svg" width="70" height="50" rx="100" fill="#244b78" alt="favicon.svg" />
        Ir para o carrinho
       </button>
      </Link>
    </div>

    <h2>Produtos disponíveis</h2>

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        produtos.map((produto) => (
          <div className="produto-card" key={produto.id}>
            <h3>{produto.nome}</h3>

            <img
              src={
                produto.imagem ||
                "https://placehold.co/400x300?text=Sem+imagem"
              }
              alt={produto.nome}
              width="200"
            />

            <p>
              Preço: R$ {Number(produto.preco).toFixed(2)}
            </p>

            <button
              type="button"
              onClick={() => adicionarProduto(produto)}
            >
              Adicionar ao carrinho
            </button>

          </div>
        ))
      )}

      {mensagem && (
        <p role="status">{mensagem}</p>
      )}
    </main>
  );
}

export default PaginaP;
