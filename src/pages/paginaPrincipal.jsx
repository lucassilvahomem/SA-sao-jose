import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { buscarProdutos } from "../database/Database";

function PaginaP() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        console.log("Buscando produtos...");

        const dados = await buscarProdutos();

        console.log("Produtos encontrados:", dados);

        setProdutos(dados);

      } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  return (
    <main>
      <h1>Nome do site</h1>

      <Link to="/catalogar">
        Cadastrar novo produto
      </Link>

      <h2>Produtos disponíveis</h2>

      {carregando ? (
        <p>Carregando produtos...</p>
      ) : produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        produtos.map((produto) => (
          <div key={produto.id}>
            <h3>{produto.nome}</h3>

            <p>
              Preço: R$ {Number(produto.preco).toFixed(2)}
            </p>
          </div>
        ))
      )}
    </main>
  );
}

export default PaginaP;