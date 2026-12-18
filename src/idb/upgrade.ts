import type { DBRecord, DBSchema, Indexes } from "./types";

export function upgrade<S extends DBSchema<any>>(
  db: IDBDatabase,
  oldVersion: number,
  newVersion: number,
  schema: S,
  tx: IDBTransaction,
) {
  if (newVersion <= oldVersion) {
    throw new Error(`New version must be greater than old version: ${oldVersion} -> ${newVersion}`);
  }

  try {
    warnDeleteOldStores(db, schema);
    ensureStores(db, schema, tx);
  } catch (error) {
    throw new Error(`Error upgrading database from version ${oldVersion} to ${newVersion}`, {
      cause: error,
    });
  }
}

function warnDeleteOldStores(db: IDBDatabase, schema: DBSchema) {
  const schemaStoreNames = new Set(Object.keys(schema));
  const existingStoreNames = Array.from(db.objectStoreNames);
  for (const storeName of existingStoreNames) {
    if (!schemaStoreNames.has(storeName)) {
      console.warn(`Would delete object store ${storeName}, but did not.`);
    }
  }
}

function ensureStores(db: IDBDatabase, schema: DBSchema, tx: IDBTransaction) {
  for (const [storeName, storeSchema] of Object.entries(schema)) {
    const store = db.objectStoreNames.contains(storeName)
      ? tx.objectStore(storeName)
      : db.createObjectStore(storeName, {
          keyPath: storeSchema.keyPath,
          autoIncrement: storeSchema.autoIncrement,
        });

    if (
      !sameKeyPath(store.keyPath, storeSchema.keyPath) ||
      store.autoIncrement !== (storeSchema.autoIncrement ?? false)
    ) {
      throw new Error(
        `Object store ${storeName} has incompatible keyPath or autoIncrement setting`,
      );
    }

    const indexes = storeSchema.indexes ?? {};
    deleteOldIndexes(store, indexes);
    ensureIndexes(store, indexes);
  }
}

function deleteOldIndexes(store: IDBObjectStore, indexes: Indexes<DBRecord>) {
  const schemaIndexNames = new Set(Object.keys(indexes));
  const existingIndexNames = Array.from(store.indexNames);
  for (const indexName of existingIndexNames) {
    if (!schemaIndexNames.has(indexName)) {
      store.deleteIndex(indexName);
    }
  }
}

function ensureIndexes(store: IDBObjectStore, indexes: Indexes<DBRecord>) {
  for (const [name, { keyPath, unique, multiEntry }] of Object.entries(indexes)) {
    if (store.indexNames.contains(name)) {
      const index = store.index(name);
      if (
        !sameKeyPath(index.keyPath, keyPath) ||
        index.unique !== unique ||
        index.multiEntry !== multiEntry
      ) {
        store.deleteIndex(name);
        store.createIndex(name, keyPath, { unique, multiEntry });
      }
      continue;
    }

    store.createIndex(name, keyPath, { unique, multiEntry });
  }
}

function sameKeyPath(left: string | string[] | null, right: string | string[]) {
  if (Array.isArray(left) && Array.isArray(right)) {
    return left.length === right.length && left.every((part, index) => part === right[index]);
  }
  return left === right;
}
