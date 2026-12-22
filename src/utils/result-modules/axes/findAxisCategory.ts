import type { SurveyAxis, SurveyCategory } from "@/types/survey";

// The category of the quiz an axis belongs to: the one with its category id,
// or for a quiz published before, which names the category only by its name,
// the first one with that name. An axis that names no category, or one the
// quiz does not have, belongs to none.
export const findAxisCategory = (
  { categoryId, categoryName }: Pick<SurveyAxis, "categoryId" | "categoryName">,
  categories: readonly SurveyCategory[],
): SurveyCategory | undefined => {
  if (categoryId !== undefined) {
    return categories.find(({ id }) => id === categoryId);
  }

  return categoryName === undefined
    ? undefined
    : categories.find(({ name }) => name === categoryName);
};
