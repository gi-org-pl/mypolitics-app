import type { ApiSurveyFields } from "@/types/survey-publish";

// The survey's fields an owner may change on the API (`PATCH /survey/{id}`):
// the type and the visibility are an admin's. An image that is gone is sent
// as null, so the copy loses it too. The logo and the banner are an admin's
// as well: without `withImages` they are not sent at all, not even as null.
export const toEditableFields = (
  {
    title,
    description,
    averageFinishTime,
    logoUrl,
    imageUrl,
    supportedLanguages,
    defaultLanguage,
  }: ApiSurveyFields,
  withImages = true,
) => ({
  title,
  description,
  averageFinishTime,
  ...(withImages
    ? { logoUrl: logoUrl ?? null, imageUrl: imageUrl ?? null }
    : {}),
  supportedLanguages,
  defaultLanguage,
});
