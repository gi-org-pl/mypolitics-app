import type { SurveyPayload } from "@/types/survey-publish";

// The payload without the survey's logo and banner: the API takes their
// addresses from admins only.
export const withoutImages = (payload: SurveyPayload): SurveyPayload => {
  const { logoUrl, imageUrl, ...fields } = payload.fields;

  return { ...payload, fields };
};
