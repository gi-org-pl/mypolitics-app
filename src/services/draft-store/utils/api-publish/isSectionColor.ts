import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";

// Whether a key of a result module holds a colour: the API takes a colour
// only as `#RRGGBB`.
export const isSectionColor = (key: string): boolean =>
  Object.hasOwn(RESULT_MODULE_VALUE_DEFINITIONS, key) &&
  RESULT_MODULE_VALUE_DEFINITIONS[
    key as keyof typeof RESULT_MODULE_VALUE_DEFINITIONS
  ].kind === "color";
