import { HEADER_MODULE_TYPE } from "@/constants/results";
import type { QuizDraft, ResultModuleDraft } from "@/types/quiz-draft";
import type {
  ApiSectionRequest,
  TranslatableText,
} from "@/types/survey-publish";
import { isBlank } from "@/utils/text/isBlank";

import { isSectionColor } from "./isSectionColor";
import { isSectionCopy } from "./isSectionCopy";
import { readFilledText } from "./readFilledText";
import { toApiColor } from "./toApiColor";
import { toTranslatableText } from "./toTranslatableText";

// The API refuses this key on a header; the app adds its own name of the
// comparison when reading (`addCompareLabel`).
const HEADER_REFUSED_KEY = "label.compare";

// A result module as the API's result section, at `position`. Its values are
// split into config and copies as the app reads them back. A copy holds every
// language, filled from the default one; a copy with no text in any language
// is left out, and so is a colour the API cannot take.
export const toSectionRequest = (
  module: ResultModuleDraft,
  position: number,
  languages: QuizDraft["languages"],
): ApiSectionRequest => {
  const config: NonNullable<ApiSectionRequest["config"]> = [];
  const copies: { key: string; value: TranslatableText }[] = [];

  for (const { key, value } of module.values) {
    if (!isSectionCopy(key, value)) {
      const setting = isSectionColor(key) ? toApiColor(value) : value;

      if (setting !== undefined) config.push({ key, value: setting });
    } else if (
      !(module.type === HEADER_MODULE_TYPE && key === HEADER_REFUSED_KEY)
    ) {
      const texts =
        typeof value === "object"
          ? Object.entries(value).map(([lang, text]) => ({
              key,
              lang,
              value: text,
            }))
          : [{ key, lang: languages.default, value: String(value) }];
      const text = toTranslatableText(languages.supported, (lang) =>
        readFilledText(texts, key, lang, languages.default),
      );

      if (!Object.values(text).every(isBlank))
        copies.push({ key, value: text });
    }
  }

  return {
    type: module.type,
    position,
    column: module.column,
    orientationIds: module.orientationIds,
    axisIds: module.axisIds,
    config,
    copies,
  };
};
