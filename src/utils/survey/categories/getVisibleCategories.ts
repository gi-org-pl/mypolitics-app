import type { Survey, SurveyVisibleCategory } from "@/types/survey";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

// The categories category select offers: not hidden, with a name, and with at
// least one question of the quiz in them - a topic nothing is asked about
// would only be a pick that changes nothing. It is the one definition of
// "visible": the limit, the first phase and the picked categories that are
// kept all count these. A category with no question still counts for what
// the result draws by category, such as axis groups; those read the quiz's
// categories that are not hidden, not this list.
export const getVisibleCategories = (
  survey: Survey,
): SurveyVisibleCategory[] => {
  const askedIds = new Set(
    survey.questions.map(({ categoryId }) => categoryId),
  );

  return survey.categories.filter(
    (category): category is SurveyVisibleCategory =>
      !category.isHidden &&
      toTrimmedText(category.name) !== undefined &&
      askedIds.has(category.id),
  );
};
