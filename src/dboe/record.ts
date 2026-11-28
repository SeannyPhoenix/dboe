export type UUID = string;
export type BinaryTime = Uint8Array<ArrayBuffer>;
export type Data = Uint8Array<ArrayBuffer>;

export type Record = {
  id: UUID;
  timestamp: BinaryTime;
  entity: UUID;
  relationship: UUID;
  data: Data;
};
