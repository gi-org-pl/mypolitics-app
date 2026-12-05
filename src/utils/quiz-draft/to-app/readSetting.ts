import type { ConfigPair } from "@/types/quiz-draft";

// A stored setting of one value type, or nothing - no default is applied, so
// what the app reads is what the quiz holds.
export const readSetting = <Value extends string | number | boolean>(
  config: readonly ConfigPair[],
  key: string,
  type: "string" | "number" | "boolean",
): Value | undefined => {
  const value = config.find((pair) => pair.key === key)?.value;

  return typeof value === type ? (value as Value) : undefined;
};
