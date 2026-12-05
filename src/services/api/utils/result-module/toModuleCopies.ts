import { resultModuleCopySchema } from "@/services/api/schemas/resultModule";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { parseItems } from "@/utils/zod/parseItems";

// The texts of a record by key, as they were saved. The list is read pair by
// pair: one with no key, or with a value that is not a string, is skipped,
// and of two with the same key the first that can be read counts. Anything
// that is not a list holds no texts. No key is interpreted here.
export const toModuleCopies = (pairs: unknown): Record<string, string> =>
  Object.fromEntries(
    uniqueBy(parseItems(pairs, resultModuleCopySchema), ({ key }) => key).map(
      ({ key, value }) => [key, value],
    ),
  );
