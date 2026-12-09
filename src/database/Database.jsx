import { openDB } from "idb";

const conectarDB = async () => {
  return await openDB("meu-app-Database", 3, {
    upgrade(db) {

      if (!db.objectStoreNames.contains("produtos")) {
        db.createObjectStore("produtos", {
          keyPath: "id",
          autoIncrement: true
        });
      }

      if (!db.objectStoreNames.contains("feeds")) {
        db.createObjectStore("feeds", {
          keyPath: "id",
          autoIncrement: true
        });
      }

      // Criar tabela do carrinho
      if (!db.objectStoreNames.contains("carrinho")) {
        db.createObjectStore("carrinho", {
          keyPath: "id"
        });
      }
    }
  });
};

// Salvar produto
export const salvarProduto = async (produto) => {
  const db = await conectarDB();
  return await db.add("produtos", produto);
};

// Buscar produtos
export const buscarProdutos = async () => {
  const db = await conectarDB();
  return await db.getAll("produtos");
};

// Editar produto
export const editarProduto = async (produto) => {
  const db = await conectarDB();
  return await db.put("produtos", produto);
};

// Deletar produto
export const deletarProduto = async (id) => {
  const db = await conectarDB();
  return await db.delete("produtos", id);
}; 

// Adicionar produto ao carrinho
export const salvarItemCarrinho = async (produto) => {
  const db = await conectarDB();

  const transacao = db.transaction("carrinho", "readwrite");
  const store = transacao.objectStore("carrinho");

  const itemExistente = await store.get(produto.id);

  if (itemExistente) {
    await store.put({
      ...itemExistente,
      quantidade: itemExistente.quantidade + 1
    });
  } else {
    await store.put({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem: produto.imagem,
      quantidade: 1
    });
  }

  await transacao.done;
};

// Buscar itens do carrinho
export const buscarItensCarrinho = async () => {
  const db = await conectarDB();
  return await db.getAll("carrinho");
};

// Remover produto do carrinho
export const removerItemCarrinho = async (id) => {
  const db = await conectarDB();
  return await db.delete("carrinho", id);
};

// Esvaziar carrinho
export const limparCarrinho = async () => {
  const db = await conectarDB();
  return await db.clear("carrinho");
};

// Salvar publicação
export const salvarFeed = async (titulo, conteudo) => {
  const db = await conectarDB();

  return await db.add("feeds", {
    titulo,
    conteudo
  });
};
