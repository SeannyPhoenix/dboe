import { RawData } from "#dboe/record";

export type JSONStringify<T> = (data: T) => string;
export type JSONParse<T> = (json: string) => T;

export type JSONSerde<T> = {
  stringify: JSONStringify<T>;
  parse: JSONParse<T>;
};

export type RawEncoder<T> = (data: T) => RawData;
export type RawDecoder<T> = (raw: RawData) => T;

export type RawSerDe<T> = {
  encode: RawEncoder<T>;
  decode: RawDecoder<T>;
};

export type SerDe<T> = {
  json: JSONSerde<T>;
  raw: RawSerDe<T>;
};
