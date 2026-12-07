import { openDB } from "idb";

const conectarDB = async () => {
  return await openDB("meu-app-Database", 2, {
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

// Salvar publicação
export const salvarFeed = async (titulo, conteudo) => {
  const db = await conectarDB();

  return await db.add("feeds", {
    titulo,
    conteudo
  });
};
