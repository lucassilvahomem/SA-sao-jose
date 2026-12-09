import { salvarItemCarrinho, buscarItensCarrinho, removerItemCarrinho, limparCarrinho } from "../database/Database";

// Adicionar produto ao carrinho
export async function adicionarAoCarrinho(produto) {
  return await salvarItemCarrinho(produto);
}

// Listar produtos do carrinho
export async function listarCarrinho() {
  return await buscarItensCarrinho();
}

// Remover produto
export async function excluirDoCarrinho(id) {
  return await removerItemCarrinho(id);
}

// Finalizar compra e limpar carrinho
export async function finalizarCompra() {
  return await limparCarrinho();
}
