import type { SurveyPayload } from "@/types/survey-publish";
import { isDeepEqual } from "@/utils/object/isDeepEqual";

// Whether the API copy cannot be brought up to date and a new survey has to
// be made: a change of languages would leave every text of the copy without
// the new language.
export const needsNewSurvey = (
  sent: SurveyPayload,
  next: SurveyPayload,
): boolean =>
  !isDeepEqual(
    sent.fields.supportedLanguages,
    next.fields.supportedLanguages,
  ) || sent.fields.defaultLanguage !== next.fields.defaultLanguage;
