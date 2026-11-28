type SerResult = {
  data: Uint8Array<ArrayBuffer>;
  length: number;
};

export interface Ser<T extends any> {
  serialize: (value: T) => SerResult;
}

type DeResult<T extends any> = {
  data: T;
  length: number;
};

export interface De<T extends any> {
  deserialize: (data: Uint8Array<ArrayBuffer>) => DeResult<T>;
}

export interface SerDe<T extends any> extends Ser<T>, De<T> {}
