export type DBRecord = Record<string, unknown>;

type KeyPath<T extends DBRecord> = keyof T | (keyof T)[];

export type Index<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  unique: boolean;
  multiEntry: boolean;
};

export type Indexes<T extends DBRecord> = Record<string, Index<T>>;

export type Store<T extends DBRecord> = {
  keyPath: KeyPath<T>;
  autoIncrement?: boolean;
  indexes?: Indexes<T>;
  type: T;
  keytype?: IDBValidKey;
};

export type DBSchema<T extends DBRecord = DBRecord> = Record<string, Store<T>>;
