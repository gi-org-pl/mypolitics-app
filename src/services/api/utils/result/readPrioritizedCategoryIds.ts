import { resultPrioritizedCategoryResponseSchema } from "@/services/api/schemas/result";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { parseItems } from "@/utils/zod/parseItems";

// The identifiers of the categories a result's taker prioritised, in the
// order sent. The list is read item by item, so that one bad item never costs
// the result its others; an identifier sent twice is kept once. An identifier
// that is not a category of the quiz is kept: the multiplier of a question
// matches categories by identifier and ignores it.
export const readPrioritizedCategoryIds = (categories: unknown): string[] =>
  uniqueBy(
    parseItems(categories, resultPrioritizedCategoryResponseSchema),
    (categoryId) => categoryId,
  );
