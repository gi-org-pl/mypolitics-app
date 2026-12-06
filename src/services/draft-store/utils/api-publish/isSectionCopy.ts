import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import { isCopyKind } from "@/utils/result-modules/values/isCopyKind";

// Whether a value of a result module goes among the API's copies: one held
// per language, or one under a key whose kind is a text - the split the app
// reads back (`toAppModule`, `toDraftModule`).
export const isSectionCopy = (key: string, value: unknown): boolean =>
  typeof value === "object" ||
  (Object.hasOwn(RESULT_MODULE_VALUE_DEFINITIONS, key) &&
    isCopyKind(
      RESULT_MODULE_VALUE_DEFINITIONS[
        key as keyof typeof RESULT_MODULE_VALUE_DEFINITIONS
      ],
    ));
