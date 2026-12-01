import { openDB } from "idb";

const conectarDB = async () => {
  return await openDB("meu-app-Database", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("produtos")) {
        db.createObjectStore("produtos", {
          keyPath: "id",
          autoIncrement: true
        });
      }
    }
  });
};