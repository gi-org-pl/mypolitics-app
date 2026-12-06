import type { ApiSurveyFields } from "@/types/survey-publish";

// The survey's fields an owner may change on the API (`PATCH /survey/{id}`):
// the type and the visibility are an admin's. An image that is gone is sent
// as null, so the copy loses it too.
export const toEditableFields = ({
  title,
  description,
  averageFinishTime,
  logoUrl,
  imageUrl,
  supportedLanguages,
  defaultLanguage,
}: ApiSurveyFields) => ({
  title,
  description,
  averageFinishTime,
  logoUrl: logoUrl ?? null,
  imageUrl: imageUrl ?? null,
  supportedLanguages,
  defaultLanguage,
});
