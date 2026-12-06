import type { QuizDraft } from "@/types/quiz-draft";
import type { ApiLanguage, ApiSurveyFields } from "@/types/survey-publish";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

import { readFilledText } from "./readFilledText";
import { toAverageFinishTime } from "./toAverageFinishTime";
import { toTranslatableText } from "./toTranslatableText";

// The survey's own fields. The API takes no empty description, so the title
// stands in for one; an image is sent only once it has an address - one
// still in the browser's store is not.
export const toSurveyFields = (
  draft: QuizDraft,
  languages: { default: ApiLanguage; supported: ApiLanguage[] },
): ApiSurveyFields => {
  const defaultLang = draft.languages.default;
  const title = (lang: string) =>
    readFilledText(draft.copies, "title", lang, defaultLang);
  const imageUrl = (key: string) => {
    const assetId = readConfig("quiz", draft.config, key);
    const uri = draft.assets.find(({ id }) => id === assetId)?.uri;

    return uri !== undefined && isHttpsAddress(uri) ? uri : undefined;
  };
  const logoUrl = imageUrl("image.logo");
  const bannerUrl = imageUrl("image.banner");

  return {
    title: toTranslatableText(draft.languages.supported, title),
    description: toTranslatableText(
      draft.languages.supported,
      (lang) =>
        readFilledText(draft.copies, "description", lang, defaultLang) ||
        title(lang),
    ),
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: toAverageFinishTime(draft),
    ...(logoUrl === undefined ? {} : { logoUrl }),
    ...(bannerUrl === undefined ? {} : { imageUrl: bannerUrl }),
    supportedLanguages: languages.supported,
    defaultLanguage: languages.default,
  };
};
