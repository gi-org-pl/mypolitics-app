import type { ConfigPair, ConfigValue } from "@/types/quiz-draft";

// Settings from values that may be missing: a missing value is no setting.
export const toConfig = (
  values: Readonly<Record<string, ConfigValue | undefined>>,
): ConfigPair[] =>
  Object.entries(values).flatMap(([key, value]) =>
    value === undefined || value === "" ? [] : [{ key, value }],
  );
