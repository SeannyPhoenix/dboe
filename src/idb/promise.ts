export function awaitRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function storeCount(store: IDBObjectStore): Promise<number> {
  return awaitRequest(store.count());
}

export function storeGet<T>(store: IDBObjectStore, id: IDBValidKey): Promise<T | undefined> {
  return awaitRequest(store.get(id));
}

export function storeGetAll(store: IDBObjectStore): Promise<any[]> {
  return awaitRequest(store.getAll());
}

export function storeAdd(store: IDBObjectStore, record: any): Promise<IDBValidKey> {
  return awaitRequest(store.add(record));
}

export function storeAddNoError(store: IDBObjectStore, record: any): Promise<IDBValidKey | null> {
  return new Promise((resolve, reject) => {
    const request = store.add(record);
    request.onsuccess = () => resolve(request.result);
    request.onerror = (event) => {
      if (request.error?.name === "ConstraintError") {
        event.preventDefault(); // stop the transaction from aborting
        event.stopPropagation();
        resolve(null);
      } else {
        reject(request.error);
      }
    };
  });
}

export function storePut(store: IDBObjectStore, record: any): Promise<IDBValidKey> {
  return awaitRequest(store.put(record));
}

export function indexGetAll(index: IDBIndex, key: string): Promise<any[]> {
  return awaitRequest(index.getAll(key));
}
