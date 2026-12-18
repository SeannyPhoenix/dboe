import binarytime from "@seannyphoenix/binarytime";
const { binaryTimeFromMsNumber, binaryTimeToString } = binarytime;

const ts = 0x01a265ff7714;

console.log(binaryTimeToString(binaryTimeFromMsNumber(ts)));
