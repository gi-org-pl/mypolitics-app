import { API_AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisDraft } from "@/types/quiz-draft";
import type { SurveyAxis, SurveyCategory } from "@/types/survey";

import { toConfig } from "./toConfig";
import { toCopies } from "./toCopies";

// One axis, read in every language, as an axis of the draft: the negative
// side is the start, the positive side the end. The category is the one of
// the axis's category id, or the one an old quiz names in the axis name,
// found among the quiz's categories by its name; the lead mark becomes
// `groupLead`.
export const toDraftAxis = (
  byLanguage: Readonly<Record<string, SurveyAxis>>,
  defaultLang: string,
  categories: readonly SurveyCategory[],
  position: number,
): AxisDraft => {
  const axis = byLanguage[defaultLang];
  const texts = (read: (each: SurveyAxis) => string | undefined) =>
    Object.fromEntries(
      Object.entries(byLanguage).map(([lang, each]) => [lang, read(each)]),
    );

  return {
    id: axis.id,
    kind: Object.hasOwn(API_AXIS_KINDS, axis.type)
      ? API_AXIS_KINDS[axis.type]
      : axis.type,
    position,
    categoryId:
      (axis.categoryId ??
        categories.find(
          ({ name }) => name !== undefined && name === axis.categoryName,
        )?.id) ||
      null,
    sides: {
      start: axis.negativeOrientationIds,
      end: axis.positiveOrientationIds,
    },
    config: toConfig({ groupLead: axis.isMain || undefined }),
    copies: [
      ...toCopies(
        "name",
        texts((each) => each.name),
      ),
      ...toCopies(
        "description",
        texts((each) => each.description),
      ),
    ],
  };
};
