import { RESULT_MODULE_KEYS } from "@/constants/results";
import type { ResultModuleType } from "@/types/results";

// Whether a module type has a title the author writes: its keys hold one.
export const takesModuleTitle = (type: ResultModuleType): boolean =>
  Object.hasOwn(RESULT_MODULE_KEYS, type) &&
  (RESULT_MODULE_KEYS[type] as readonly string[]).includes("title");
