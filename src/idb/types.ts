type DBFieldName = string;
export type DBRecord = Record<DBFieldName, unknown>;
type KeyPath<T extends DBRecord> = keyof T | (keyof T)[];

export type UniqueIndex<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  unique: true;
  multiEntry?: boolean;
};

export type MultiIndex<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  multiEntry?: boolean;
};

export type Store<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  autoIncrement?: boolean;
  uniqueIndexes?: {
    [indexName: string]: UniqueIndex<T>;
  };
  multiIndexes?: {
    [indexName: string]: MultiIndex<T>;
  };
  type: T;
  keytype?: IDBValidKey;
};

export type Index<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  unique: boolean;
  multiEntry?: boolean;
};

export type DBSchema<T extends DBRecord = DBRecord> = {
  [storeName: string]: Store<T>;
};
