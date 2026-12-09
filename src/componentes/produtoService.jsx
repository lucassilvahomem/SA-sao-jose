import {salvarProduto, buscarProdutos, editarProduto, deletarProduto} from "../database/Database";

// Cadastrar produto
export async function cadastrarNovoProduto(produto) {
  return await salvarProduto(produto);
}

// Listar produtos
export async function listarProdutos() {
  return await buscarProdutos();
}

// Atualizar produto
export async function atualizarProduto(produto) {
  return await editarProduto(produto);
}

// Excluir produto
export async function removerProduto(id) {
  return await deletarProduto(id);
}
