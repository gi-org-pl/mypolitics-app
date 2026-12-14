import { isRecord } from "./isRecord";

const sortKeys = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (!isRecord(value)) return value;

  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, sortKeys(value[key])]),
  );
};

// A value as JSON whose objects list their keys in alphabetical order, so
// two values with the same content give the same text whatever order their
// keys were written in. Arrays keep their order.
export const toStableJson = (value: unknown): string =>
  JSON.stringify(sortKeys(value)) ?? "";
