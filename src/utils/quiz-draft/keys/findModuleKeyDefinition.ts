import {
  RESULT_MODULE_KEYS,
  RESULT_MODULE_VALUE_DEFINITIONS,
} from "@/constants/results";
import type {
  ResultModuleKey,
  ResultModuleValueDefinition,
} from "@/types/results";

// The definition of a key of a result module, when the module's type reads
// the key: the results configuration's two tables say which keys a type
// reads and what each may hold. A type the tables do not know reads none.
export const findModuleKeyDefinition = (
  type: string,
  key: string,
): ResultModuleValueDefinition | undefined => {
  if (!Object.hasOwn(RESULT_MODULE_KEYS, type)) return undefined;

  const keys: readonly string[] =
    RESULT_MODULE_KEYS[type as keyof typeof RESULT_MODULE_KEYS];

  return keys.includes(key)
    ? RESULT_MODULE_VALUE_DEFINITIONS[key as ResultModuleKey]
    : undefined;
};
